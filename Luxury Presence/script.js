// ============================================
// Mobile Menu Toggle
// ============================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  const isClickInsideNav = navMenu.contains(e.target) || mobileMenuToggle.contains(e.target);
  if (!isClickInsideNav && navMenu.classList.contains('active')) {
    mobileMenuToggle.classList.remove('active');
    navMenu.classList.remove('active');
  }
});

// ============================================
// Scroll Animations
// ============================================
const sections = document.querySelectorAll('.section');
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, observerOptions);

sections.forEach(section => {
  observer.observe(section);
});

// ============================================
// Smooth Scrolling for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const href = this.getAttribute('href');
    
    // If clicking logo or Home link, scroll to top
    if (href === '#' || href === '') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }
    
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// Search Form Handler
// ============================================
const searchButton = document.querySelector('.search-button');
const searchForm = document.querySelector('.search-form');

if (searchButton && searchForm) {
  searchButton.addEventListener('click', (e) => {
    e.preventDefault();
    const location = document.getElementById('location').value;
    const type = document.getElementById('type').value;
    const price = document.getElementById('price').value;

    // Simple validation
    if (!location.trim()) {
      alert('Please enter a location to search.');
      return;
    }

    // Demo search functionality
    const searchParams = {
      location: location || 'Any location',
      type: type || 'Any type',
      price: price || 'Any price'
    };

    alert(`Search Demo\n\nLocation: ${searchParams.location}\nType: ${searchParams.type}\nPrice: ${searchParams.price}\n\nThis is a demo. In a real application, this would search the database.`);
  });
}

// ============================================
// Navbar Scroll Effect
// ============================================
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }

  lastScroll = currentScroll;
});

// ============================================
// Featured Homes Carousel + Lightbox
// ============================================
const carousel = document.querySelector('.carousel');
const track = document.querySelector('.carousel-track');
const slides = Array.from(document.querySelectorAll('.carousel-slide'));
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxCaption = document.querySelector('.lightbox-caption');

let currentIndex = 0;
let startX = 0;
let isSwiping = false;

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function updateCarousel() {
  if (!track) return;
  currentIndex = clamp(currentIndex, 0, slides.length - 1);
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  if (prevBtn) prevBtn.disabled = currentIndex === 0;
  if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;
}

function openLightbox(imgEl, titleText) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  lightboxImg.src = imgEl.currentSrc || imgEl.src;
  lightboxImg.alt = imgEl.alt || titleText || 'Featured home';
  lightboxCaption.textContent = titleText || '';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lightboxImg) lightboxImg.src = '';
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    currentIndex -= 1;
    updateCarousel();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    currentIndex += 1;
    updateCarousel();
  });
}

slides.forEach((slide, idx) => {
  slide.addEventListener('click', () => {
    const img = slide.querySelector('img');
    const title = slide.querySelector('figcaption')?.textContent || slide.dataset.title || '';
    if (img) openLightbox(img, title);
  });

  // Keyboard navigation support when focused
  slide.setAttribute('tabindex', '0');
  slide.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const img = slide.querySelector('img');
      const title = slide.querySelector('figcaption')?.textContent || slide.dataset.title || '';
      if (img) openLightbox(img, title);
    }
    if (e.key === 'ArrowLeft') {
      currentIndex = idx - 1;
      updateCarousel();
    }
    if (e.key === 'ArrowRight') {
      currentIndex = idx + 1;
      updateCarousel();
    }
  });
});

// Swipe support (mobile)
if (carousel) {
  carousel.addEventListener('touchstart', (e) => {
    if (!e.touches?.length) return;
    startX = e.touches[0].clientX;
    isSwiping = true;
  }, { passive: true });

  carousel.addEventListener('touchmove', (e) => {
    if (!isSwiping || !e.touches?.length) return;
    const dx = e.touches[0].clientX - startX;
    // Prevent vertical scroll lock; just record movement.
    if (Math.abs(dx) > 10) {
      // no-op
    }
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    if (!isSwiping) return;
    isSwiping = false;
    const endX = e.changedTouches?.[0]?.clientX ?? startX;
    const dx = endX - startX;
    const threshold = 40;
    if (dx > threshold) currentIndex -= 1;
    if (dx < -threshold) currentIndex += 1;
    updateCarousel();
  });
}

// Lightbox close
document.addEventListener('click', (e) => {
  const closeTarget = e.target?.closest?.('[data-close=\"true\"]');
  if (closeTarget) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft' && !lightbox?.classList.contains('open')) {
    currentIndex -= 1;
    updateCarousel();
  }
  if (e.key === 'ArrowRight' && !lightbox?.classList.contains('open')) {
    currentIndex += 1;
    updateCarousel();
  }
});

updateCarousel();

// ============================================
// Form Input Enhancements
// ============================================
const formInputs = document.querySelectorAll('input, select');

formInputs.forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.classList.add('focused');
  });

  input.addEventListener('blur', function() {
    this.parentElement.classList.remove('focused');
  });
});

// ============================================
// Map Scroll Prevention - Prevent wheel zoom but allow other interactions
// ============================================
const mapContainer = document.querySelector('.map-container');
const mapEmbed = document.querySelector('.map-embed');

if (mapContainer && mapEmbed) {
  let isMapHovered = false;
  let isMapInteracting = false;

  // Track when mouse enters the map area
  mapContainer.addEventListener('mouseenter', function() {
    isMapHovered = true;
  });

  mapContainer.addEventListener('mouseleave', function() {
    isMapHovered = false;
    isMapInteracting = false;
  });

  // Track when user is actively interacting (clicking/dragging)
  mapContainer.addEventListener('mousedown', function() {
    isMapInteracting = true;
  });

  mapContainer.addEventListener('mouseup', function() {
    // Keep interaction state briefly to allow for drag operations
    setTimeout(() => {
      if (!isMapHovered) {
        isMapInteracting = false;
      }
    }, 100);
  });

  // Prevent wheel events from zooming the map when just scrolling the page
  mapContainer.addEventListener('wheel', function(e) {
    // Only prevent zoom if user is not actively interacting with the map
    if (!isMapInteracting) {
      e.preventDefault();
      e.stopPropagation();
      // Allow page to scroll instead
      window.scrollBy({
        top: e.deltaY,
        behavior: 'auto'
      });
    }
    // If user is interacting (clicked/dragging), allow normal map zoom
  }, { passive: false });

  // Also prevent touch events from zooming when scrolling on mobile
  let touchStartY = 0;
  mapContainer.addEventListener('touchstart', function(e) {
    touchStartY = e.touches[0].clientY;
    isMapInteracting = true;
  }, { passive: true });

  mapContainer.addEventListener('touchmove', function(e) {
    const touchY = e.touches[0].clientY;
    const deltaY = Math.abs(touchY - touchStartY);
    
    // If it's a vertical scroll gesture (not a map pan), prevent it
    if (deltaY > 10 && !isMapInteracting) {
      // This is likely a page scroll, not a map interaction
    }
  }, { passive: true });
}
