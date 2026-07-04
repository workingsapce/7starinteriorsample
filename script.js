document.addEventListener('DOMContentLoaded', () => {
  
  /* --- 1. STICKY HEADER & ACTIVE NAV LINKS --- */
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  // Update header height on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Set active link based on current page URL
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  /* --- 2. MOBILE MENU HAMBURGER --- */
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-links');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  /* --- 3. SCROLL REVEAL ANIMATIONS (Intersection Observer) --- */
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Reveal only once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(element => {
      element.classList.add('active');
    });
  }

  /* --- 4. PORTFOLIO FILTER & LIGHTBOX MODAL (projects.html) --- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  
  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Toggle active button class
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // Lightbox Modal Logic
  const lightboxModal = document.getElementById('lightbox-modal');
  const closeLightboxBtn = document.getElementById('close-lightbox');
  
  if (lightboxModal && portfolioItems.length > 0) {
    const modalImg = lightboxModal.querySelector('.lightbox-image-container img');
    const modalTitle = lightboxModal.querySelector('.lightbox-details h3');
    const modalCat = lightboxModal.querySelector('.lightbox-category');
    const modalDesc = lightboxModal.querySelector('.lightbox-details p');
    
    // Meta fields
    const metaClient = document.getElementById('meta-client');
    const metaLocation = document.getElementById('meta-location');
    const metaYear = document.getElementById('meta-year');

    portfolioItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').getAttribute('src');
        const titleText = item.querySelector('.portfolio-overlay h3').innerText;
        const categoryText = item.querySelector('.portfolio-overlay p').innerText;
        
        // Detailed information can be read from custom data attributes
        const descText = item.getAttribute('data-desc') || 'A custom designed luxury space curated specifically to reflect our clients lifestyle and high aesthetic standards.';
        const clientVal = item.getAttribute('data-client') || 'Private Client';
        const locationVal = item.getAttribute('data-location') || 'Mumbai, India';
        const yearVal = item.getAttribute('data-year') || '2025';

        // Set content
        modalImg.setAttribute('src', imgSrc);
        modalTitle.innerText = titleText;
        modalCat.innerText = categoryText;
        modalDesc.innerText = descText;
        
        if (metaClient) metaClient.innerText = clientVal;
        if (metaLocation) metaLocation.innerText = locationVal;
        if (metaYear) metaYear.innerText = yearVal;

        // Open modal
        lightboxModal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Stop page scroll
      });
    });

    const closeModal = () => {
      lightboxModal.style.display = 'none';
      document.body.style.overflow = 'auto'; // Restore scroll
    };

    if (closeLightboxBtn) {
      closeLightboxBtn.addEventListener('click', closeModal);
    }

    // Close on click outside the modal content box
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeModal();
      }
    });
  }

  /* --- 5. TESTIMONIALS SLIDER (testimonials.html / index.html) --- */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slider-dot');
  let currentSlide = 0;
  let slideInterval;

  if (slides.length > 0) {
    const showSlide = (n) => {
      slides.forEach(slide => slide.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));
      
      currentSlide = (n + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
      }
    };

    const nextSlide = () => {
      showSlide(currentSlide + 1);
    };

    const startSlideShow = () => {
      slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    };

    const stopSlideShow = () => {
      clearInterval(slideInterval);
    };

    // Dot click controls
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        stopSlideShow();
        showSlide(index);
        startSlideShow();
      });
    });

    // Start auto slider
    startSlideShow();
  }

  /* --- 6. DYNAMIC FORM VALIDATIONS --- */
  // Function to validate field inputs
  const validateField = (input, rules) => {
    const group = input.closest('.form-group');
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';

    if (rules.required && value === '') {
      isValid = false;
      errorMessage = 'This field is required';
    } else if (rules.email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
    } else if (rules.minLength && value.length < rules.minLength) {
      isValid = false;
      errorMessage = `Must be at least ${rules.minLength} characters`;
    }

    if (group) {
      const errorDiv = group.querySelector('.error-message');
      if (!isValid) {
        group.classList.add('error');
        if (errorDiv) errorDiv.innerText = errorMessage;
      } else {
        group.classList.remove('error');
        if (errorDiv) errorDiv.innerText = '';
      }
    }

    return isValid;
  };

  // Contact Form Submission (contact.html)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const serviceInput = document.getElementById('service');
    const messageInput = document.getElementById('message');
    const successMsg = document.getElementById('formSuccess');

    // Dynamic blur validation
    if (nameInput) nameInput.addEventListener('blur', () => validateField(nameInput, { required: true, minLength: 3 }));
    if (emailInput) emailInput.addEventListener('blur', () => validateField(emailInput, { required: true, email: true }));
    if (messageInput) messageInput.addEventListener('blur', () => validateField(messageInput, { required: true, minLength: 10 }));

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateField(nameInput, { required: true, minLength: 3 });
      const isEmailValid = validateField(emailInput, { required: true, email: true });
      const isMessageValid = validateField(messageInput, { required: true, minLength: 10 });

      if (isNameValid && isEmailValid && isMessageValid) {
        // Form is valid! Simulating submission
        if (successMsg) {
          successMsg.style.display = 'block';
          successMsg.innerText = `Thank you, ${nameInput.value.trim()}! Your inquiry has been received. Our interior design consultants will contact you shortly.`;
        }
        contactForm.reset();
        
        // Auto scroll to success message
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Hide success message after 7 seconds
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 7000);
      }
    });
  }

  // Review Form Submission (testimonials.html)
  const reviewForm = document.getElementById('reviewForm');
  if (reviewForm) {
    const revNameInput = document.getElementById('revName');
    const revProjInput = document.getElementById('revProject');
    const revCommentInput = document.getElementById('revComment');
    const revRatingInput = document.getElementById('revRating');
    const reviewSuccess = document.getElementById('reviewSuccess');

    if (revNameInput) revNameInput.addEventListener('blur', () => validateField(revNameInput, { required: true, minLength: 3 }));
    if (revProjInput) revProjInput.addEventListener('blur', () => validateField(revProjInput, { required: true }));
    if (revCommentInput) revCommentInput.addEventListener('blur', () => validateField(revCommentInput, { required: true, minLength: 10 }));

    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateField(revNameInput, { required: true, minLength: 3 });
      const isProjectValid = validateField(revProjInput, { required: true });
      const isCommentValid = validateField(revCommentInput, { required: true, minLength: 10 });

      if (isNameValid && isProjectValid && isCommentValid) {
        // Valid! Simulating new review addition to the UI
        if (reviewSuccess) {
          reviewSuccess.style.display = 'block';
          reviewSuccess.innerText = `Thank you, ${revNameInput.value.trim()}! Your review has been submitted for approval.`;
        }
        
        // Form resetting
        reviewForm.reset();
        reviewSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

        setTimeout(() => {
          reviewSuccess.style.display = 'none';
        }, 7000);
      }
    });
  }
});
