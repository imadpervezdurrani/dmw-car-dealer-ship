/* ==========================================
   BMW APEX - MAIN SCRIPT CONTEXT & INTERACTIONS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. PRELOADER ---
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
      setTimeout(() => preloader.remove(), 600);
    });
    // Fallback if window load is slow
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 2500);
  }

  // --- 2. STICKY NAVBAR ---
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- 3. MOBILE MENU TOGGLE ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu on clicking any link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // --- 4. DARK/LIGHT MODE TOGGLE ---
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  // Apply saved theme
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
  }
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const currentTheme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
      localStorage.setItem('theme', currentTheme);
    });
  }

  // --- 5. ACTIVE MENU ITEM ON SCROLL ---
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${sectionId}`) {
            item.classList.add('active');
          }
        });
      }
    });
  });

  // --- 6. BACK TO TOP BUTTON ---
  const backToTopBtn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });
  
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 7. FAQ ACCORDION ---
  const faqHeaders = document.querySelectorAll('.faq-header');
  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close all first
      document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
      });
      
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // --- 8. STATS COUNTER ANIMATION ---
  const statsSection = document.querySelector('.about-stats');
  const statNumbers = document.querySelectorAll('.stat-number');
  let countStarted = false;

  const countUp = (element) => {
    const target = +element.getAttribute('data-target');
    const duration = 2000; // 2 seconds
    const stepTime = Math.abs(Math.floor(duration / target));
    let current = 0;
    
    const timer = setInterval(() => {
      current += 1;
      // If target is massive (e.g. 980), step up by larger values to avoid timing lag
      if (target > 100) {
        current += Math.ceil(target / 100);
      }
      
      if (current >= target) {
        element.textContent = target + (element.getAttribute('data-suffix') || '');
        clearInterval(timer);
      } else {
        element.textContent = current + (element.getAttribute('data-suffix') || '');
      }
    }, Math.max(stepTime, 15));
  };

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countStarted) {
        statNumbers.forEach(num => countUp(num));
        countStarted = true;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // --- 9. SCROLL REVEAL ANIMATIONS ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Add slightly delayed animation trigger
        setTimeout(() => {
          entry.target.classList.add('active');
        }, idx * 100 % 300); 
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- 10. TESTIMONIALS SLIDER ---
  const testimonialContainer = document.querySelector('.testimonial-container');
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const testDotsContainer = document.querySelector('.testimonial-dots');
  
  if (testimonialContainer && testimonialSlides.length > 0) {
    let testIndex = 0;
    
    // Create dots
    testimonialSlides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('testimonial-dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        testIndex = i;
        updateTestimonials();
      });
      testDotsContainer.appendChild(dot);
    });
    
    const testDots = document.querySelectorAll('.testimonial-dot');
    
    function updateTestimonials() {
      testimonialContainer.style.transform = `translateX(-${testIndex * 100}%)`;
      testDots.forEach((d, idx) => {
        d.classList.toggle('active', idx === testIndex);
      });
    }
    
    // Auto transition testimonials
    setInterval(() => {
      testIndex = (testIndex + 1) % testimonialSlides.length;
      updateTestimonials();
    }, 7000);
  }

  // --- 11. FORM SUBMISSIONS WITH PREMIUM FEEDBACK ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending Message...';
      submitBtn.disabled = true;
      
      // Simulate sending
      setTimeout(() => {
        showFeedbackModal('Message Received!', 'Thank you for reaching out to BMW Apex. A Client Advisor will contact you shortly.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Remove floating active states
        contactForm.querySelectorAll('.form-group label').forEach(lbl => {
          lbl.style.top = '';
        });
      }, 1500);
    });
  }

  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const submitBtn = form.querySelector('button');
      
      if (input.value) {
        submitBtn.disabled = true;
        setTimeout(() => {
          showFeedbackModal('Successfully Subscribed!', `Thank you for joining. Exclusive BMW Apex updates will be sent to ${input.value}.`);
          form.reset();
          submitBtn.disabled = false;
        }, 1200);
      }
    });
  });

  // Modal alert creator
  function showFeedbackModal(title, message) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0,0,0,0.85);
      backdrop-filter: blur(10px);
      z-index: 9999;
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 0;
      transition: opacity 0.4s ease;
    `;
    
    const card = document.createElement('div');
    card.classList.add('glass-card');
    card.style.cssText = `
      padding: 3rem;
      max-width: 450px;
      text-align: center;
      transform: scale(0.9);
      transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
    `;
    
    card.innerHTML = `
      <div style="width: 60px; height: 60px; border-radius: 50%; background: var(--accent-primary); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; color:#fff;">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <h3 style="font-family: var(--font-heading); font-size: 1.75rem; margin-bottom: 1rem; color: var(--text-primary);">${title}</h3>
      <p style="color: var(--text-secondary); margin-bottom: 2rem; font-size: 0.95rem;">${message}</p>
      <button class="btn btn-primary" style="width: 100%;">Close</button>
    `;
    
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    
    // Animate in
    setTimeout(() => {
      overlay.style.opacity = '1';
      card.style.transform = 'scale(1)';
    }, 10);
    
    const closeBtn = card.querySelector('button');
    const closeModal = () => {
      overlay.style.opacity = '0';
      card.style.transform = 'scale(0.9)';
      setTimeout(() => overlay.remove(), 400);
    };
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }
});
