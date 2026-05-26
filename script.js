/**
 * InAmigos NGO Awareness Webpage - Interactive Script
 * Features:
 *  - Responsive mobile navigation toggle
 *  - Sticky header styling on scroll
 *  - Announcement bar close button
 *  - Scroll-spy active link highlighters
 *  - Filterable initiatives grid with transitions
 *  - Viewport-triggered animated counters for impact statistics
 *  - Full form validation and success handling
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // EmailJS Setup - Register free at emailjs.com
  // ==========================================
  const EMAILJS_PUBLIC_KEY = "xoe1dHmscyPQH1WGb"; // Replace with your Public Key
  const EMAILJS_SERVICE_ID = "service_w5hvqf7";   // Replace with your Service ID
  const EMAILJS_TEMPLATE_ID = "template_z9gozc7"; // Replace with your Template ID

  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  // ==========================================
  // 1. Navigation & Header Interactions
  // ==========================================
  const header = document.getElementById('header');
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const announcementBar = document.getElementById('announcementBar');
  const closeBarBtn = document.getElementById('closeBarBtn');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (menuToggleBtn && navMenu) {
    menuToggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      navMenu.classList.toggle('open');
      menuToggleBtn.classList.toggle('open');
      menuToggleBtn.setAttribute('aria-expanded', !isOpen);
    });
  }

  // Close mobile menu when clicking nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggleBtn.classList.remove('open');
      menuToggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close Announcement Bar
  if (closeBarBtn && announcementBar) {
    closeBarBtn.addEventListener('click', () => {
      announcementBar.style.marginTop = `-${announcementBar.offsetHeight}px`;
      announcementBar.style.opacity = '0';
      setTimeout(() => {
        announcementBar.style.display = 'none';
      }, 300);
    });
  }

  // Active navigation link highlighting (Scroll Spy)
  const sections = document.querySelectorAll('section');
  const scrollSpyOptions = {
    threshold: 0.3,
    rootMargin: '-80px 0px 0px 0px' // adjust for sticky header
  };

  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, scrollSpyOptions);

  sections.forEach(section => {
    scrollSpyObserver.observe(section);
  });


  // ==========================================
  // 2. Filter Projects/Initiatives
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active classes on buttons
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          // Show matching card
          card.classList.remove('fade-out');
          card.style.display = 'flex';
          setTimeout(() => {
            card.classList.add('fade-in');
          }, 50);
        } else {
          // Hide non-matching card
          card.classList.remove('fade-in');
          card.classList.add('fade-out');
          // Wait for transition before display:none
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  // ==========================================
  // 3. Impact Stats Animated Counter
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-number');
  let animationTriggered = false;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds
      const stepTime = 30; // ms per update
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          clearInterval(timer);
          stat.textContent = target.toLocaleString() + '+';
        } else {
          stat.textContent = Math.floor(current).toLocaleString();
        }
      }, stepTime);
    });
  };

  const statsSection = document.getElementById('impact');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animationTriggered) {
          animateCounters();
          animationTriggered = true;
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    statsObserver.observe(statsSection);
  }


  // ==========================================
  // 4. Volunteer Form Validation & Submission
  // ==========================================
  const form = document.getElementById('volunteerRegistrationForm');
  const formSuccess = document.getElementById('formSuccessMessage');
  const resetFormBtn = document.getElementById('resetFormBtn');
  const userEmailPlaceholder = document.getElementById('userEmailPlaceholder');

  // Input elements
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('emailAddress');
  const phoneInput = document.getElementById('phoneNumber');
  const projectInput = document.getElementById('projectInterest');

  // Regular Expressions
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10}$/;

  const validateInput = (inputEl, errorElId, validationFn) => {
    const isValid = validationFn(inputEl.value);
    const parentGroup = inputEl.closest('.form-group');
    if (isValid) {
      parentGroup.classList.remove('invalid');
    } else {
      parentGroup.classList.add('invalid');
    }
    return isValid;
  };

  // Helper validation callbacks
  const isNameValid = (val) => val.trim().length >= 3;
  const isEmailValid = (val) => emailRegex.test(val.trim());
  const isPhoneValid = (val) => phoneRegex.test(val.replace(/\s+/g, ''));
  const isProjectValid = (val) => val !== '';

  // Real-time validation listeners on blur
  fullNameInput.addEventListener('blur', () => validateInput(fullNameInput, 'nameError', isNameValid));
  emailInput.addEventListener('blur', () => validateInput(emailInput, 'emailError', isEmailValid));
  phoneInput.addEventListener('blur', () => validateInput(phoneInput, 'phoneError', isPhoneValid));
  projectInput.addEventListener('change', () => validateInput(projectInput, 'projectError', isProjectValid));

  const showSuccessState = () => {
    userEmailPlaceholder.textContent = emailInput.value.trim();
    form.style.display = 'none';
    formSuccess.style.display = 'flex';
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Trigger all validations
      const isNameOk = validateInput(fullNameInput, 'nameError', isNameValid);
      const isEmailOk = validateInput(emailInput, 'emailError', isEmailValid);
      const isPhoneOk = validateInput(phoneInput, 'phoneError', isPhoneValid);
      const isProjectOk = validateInput(projectInput, 'projectError', isProjectValid);

      if (isNameOk && isEmailOk && isPhoneOk && isProjectOk) {
        const submitBtn = document.getElementById('submitFormBtn');
        const originalBtnText = submitBtn.innerHTML;
        
        // Disable button & show spinner state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing Application...';

        // Check if EmailJS is configured
        if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
          emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
            .then(() => {
              showSuccessState();
            }, (error) => {
              console.error("EmailJS Error:", error);
              alert("EmailJS Failed to send. Fallback to client-side mockup success state.");
              showSuccessState();
            })
            .finally(() => {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnText;
            });
        } else {
          // Simulation mode (Local mock)
          setTimeout(() => {
            showSuccessState();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }, 1500); // Simulated delay
        }
      }
    });
  }

  // Reset form to register another user
  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      
      // Clean invalid states
      const formGroups = form.querySelectorAll('.form-group');
      formGroups.forEach(g => g.classList.remove('invalid'));

      // Toggle visibilities
      formSuccess.style.display = 'none';
      form.style.display = 'flex';
    });
  }


  // ==========================================
  // 5. Newsletter Signup Handler
  // ==========================================
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterSuccess = document.getElementById('newsletterSuccess');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const input = newsletterForm.querySelector('input');
      const submitBtn = newsletterForm.querySelector('button');
      
      if (input && input.value.trim() !== '') {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i>';
        
        setTimeout(() => {
          newsletterForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fa-solid fa-envelope"></i>';
          
          if (newsletterSuccess) {
            newsletterSuccess.style.display = 'block';
            setTimeout(() => {
              newsletterSuccess.style.opacity = '0';
              setTimeout(() => {
                newsletterSuccess.style.display = 'none';
                newsletterSuccess.style.opacity = '1';
              }, 400);
            }, 3000);
          }
        }, 1000);
      }
    });
  }
});
