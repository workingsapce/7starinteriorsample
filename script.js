const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');
const backToTop = document.getElementById('backToTop');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('galleryLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = document.getElementById('closeLightbox');
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialDots = document.querySelectorAll('.dot');
let testimonialIndex = 0;

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealElements.forEach(el => revealObserver.observe(el));

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const src = item.getAttribute('data-src');
    lightboxImage.src = src;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

const closeLightboxFn = () => {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
};

if (closeLightbox) {
  closeLightbox.addEventListener('click', closeLightboxFn);
}

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightboxFn();
  }
});

const showTestimonial = (index) => {
  testimonialSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === index);
  });
  testimonialDots.forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === index);
  });
};

testimonialDots.forEach((dot, dotIndex) => {
  dot.addEventListener('click', () => {
    testimonialIndex = dotIndex;
    showTestimonial(testimonialIndex);
  });
});

const nextTestimonial = () => {
  testimonialIndex = (testimonialIndex + 1) % testimonialSlides.length;
  showTestimonial(testimonialIndex);
};

let testimonialInterval = setInterval(nextTestimonial, 6000);

const testimonialSection = document.querySelector('.testimonials-section');
if (testimonialSection) {
  testimonialSection.addEventListener('mouseenter', () => clearInterval(testimonialInterval));
  testimonialSection.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(nextTestimonial, 6000);
  });
}
