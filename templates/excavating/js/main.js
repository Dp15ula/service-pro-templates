/**
 * Golden Arm Excavating — Main JavaScript
 * Service Pro Templates · bizScAIle Platform
 *
 * Features:
 * - Sticky nav with scroll class
 * - Mobile hamburger menu
 * - Scroll-triggered fade-in animations (IntersectionObserver)
 * - Animated counter numbers
 * - Form validation + submission feedback
 * - Testimonial carousel (mobile)
 * - Smooth scroll for anchor links
 */

(function () {
  'use strict';

  /* ============================================================
     Utility
     ============================================================ */
  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.from((ctx || document).querySelectorAll(sel));
  }

  function onReady(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  /* ============================================================
     Sticky Navigation
     ============================================================ */
  function initNav() {
    const nav = $('.nav');
    if (!nav) return;

    let lastScroll = 0;

    function handleScroll() {
      const current = window.scrollY;

      // Add/remove scrolled class
      if (current > 60) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }

      lastScroll = current;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run on init
  }

  /* ============================================================
     Mobile Hamburger Menu
     ============================================================ */
  function initMobileMenu() {
    const hamburger = $('.nav__hamburger');
    const mobileMenu = $('.nav__mobile');
    const mobileLinks = $$('.nav__mobile-link');
    const body = document.body;

    if (!hamburger || !mobileMenu) return;

    function openMenu() {
      hamburger.classList.add('active');
      mobileMenu.classList.add('open');
      body.style.overflow = 'hidden';
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', 'Close navigation menu');
    }

    function closeMenu() {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open navigation menu');
    }

    function toggleMenu() {
      if (hamburger.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    hamburger.addEventListener('click', toggleMenu);

    // Close on link click
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && hamburger.classList.contains('active')) {
        closeMenu();
      }
    });

    // Close on outside click
    mobileMenu.addEventListener('click', function (e) {
      if (e.target === mobileMenu) {
        closeMenu();
      }
    });
  }

  /* ============================================================
     Scroll Reveal (IntersectionObserver)
     ============================================================ */
  function initScrollReveal() {
    const elements = $$('.fade-in, .fade-in-left, .fade-in-right');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: show all immediately
      elements.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     Animated Counters
     ============================================================ */
  function animateCounter(el, target, suffix, duration) {
    suffix = suffix || '';
    duration = duration || 2000;

    var start = 0;
    var startTime = null;
    var isDecimal = target % 1 !== 0;

    function easeOut(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var easedProgress = easeOut(progress);
      var current = start + (target - start) * easedProgress;

      el.textContent = isDecimal
        ? current.toFixed(1) + suffix
        : Math.floor(current) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  function initCounters() {
    var counters = $$('[data-count]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(function (el) {
        var target = parseFloat(el.dataset.count);
        var suffix = el.dataset.suffix || '';
        el.textContent = target + suffix;
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var target = parseFloat(el.dataset.count);
            var suffix = el.dataset.suffix || '';
            animateCounter(el, target, suffix, 2200);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     Smooth Scroll
     ============================================================ */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = anchor.getAttribute('href');
        if (href === '#') return;

        var target = $(href);
        if (!target) return;

        e.preventDefault();

        var navHeight = ($('.nav') || { offsetHeight: 0 }).offsetHeight;
        var targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

        window.scrollTo({
          top: targetTop,
          behavior: 'smooth',
        });
      });
    });
  }

  /* ============================================================
     Contact Form Validation + Submission
     ============================================================ */
  function initContactForm() {
    var form = $('#contact-form');
    if (!form) return;

    var submitBtn = form.querySelector('.form__submit');
    var btnText = submitBtn ? submitBtn.innerHTML : '';

    function showError(input, message) {
      clearError(input);
      input.style.borderColor = '#E74C3C';
      var err = document.createElement('span');
      err.className = 'form__error';
      err.style.cssText =
        'display:block;color:#E74C3C;font-size:0.75rem;font-weight:600;margin-top:6px;';
      err.textContent = message;
      input.parentNode.appendChild(err);
    }

    function clearError(input) {
      input.style.borderColor = '';
      var err = input.parentNode.querySelector('.form__error');
      if (err) err.remove();
    }

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validatePhone(phone) {
      return /^[\d\s\-\(\)\+]{7,}$/.test(phone);
    }

    // Real-time validation
    var inputs = form.querySelectorAll('.form__input, .form__select, .form__textarea');
    inputs.forEach(function (input) {
      input.addEventListener('blur', function () {
        validateField(input);
      });
      input.addEventListener('input', function () {
        clearError(input);
        input.style.borderColor = '';
      });
    });

    function validateField(field) {
      var val = field.value.trim();
      var name = field.name;

      if (field.required && !val) {
        showError(field, 'This field is required.');
        return false;
      }

      if (name === 'email' && val && !validateEmail(val)) {
        showError(field, 'Please enter a valid email address.');
        return false;
      }

      if (name === 'phone' && val && !validatePhone(val)) {
        showError(field, 'Please enter a valid phone number.');
        return false;
      }

      // Success state
      if (val) {
        field.style.borderColor = '#27AE60';
      }

      return true;
    }

    function validateAll() {
      var isValid = true;
      var requiredFields = form.querySelectorAll('[required]');
      requiredFields.forEach(function (field) {
        if (!validateField(field)) {
          isValid = false;
        }
      });
      return isValid;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validateAll()) {
        // Scroll to first error
        var firstError = form.querySelector('.form__error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      // Simulate submission
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '⏳ Sending your request...';
        submitBtn.style.opacity = '0.75';
      }

      setTimeout(function () {
        // Show success
        form.innerHTML = `
          <div style="text-align:center;padding:48px 24px;">
            <div style="font-size:64px;margin-bottom:16px;">✅</div>
            <h3 style="font-size:1.5rem;font-weight:800;color:var(--secondary);margin-bottom:12px;">
              Request Received!
            </h3>
            <p style="color:var(--gray-500);line-height:1.7;max-width:360px;margin:0 auto 24px;">
              Thank you for reaching out to Golden Arm Excavating. 
              We'll contact you within <strong>2 business hours</strong> to discuss your project.
            </p>
            <a href="tel:+14125550123" style="display:inline-flex;align-items:center;gap:8px;
               background:linear-gradient(135deg,var(--primary),var(--primary-dark));
               color:var(--secondary-dark);font-weight:800;padding:14px 32px;
               border-radius:9999px;font-size:1rem;">
              📞 Call Now for Faster Service
            </a>
          </div>
        `;
      }, 1800);
    });
  }

  /* ============================================================
     Testimonial Carousel (Mobile Swipe)
     ============================================================ */
  function initTestimonialCarousel() {
    var grid = $('.testimonials__grid');
    if (!grid) return;

    // Only activate on mobile
    function setupCarousel() {
      if (window.innerWidth > 768) return;

      var cards = $$('.testimonial-card', grid);
      if (cards.length < 2) return;

      var currentIdx = 0;
      var startX = 0;
      var isDragging = false;
      var dragDelta = 0;

      grid.style.overflow = 'hidden';
      grid.style.display = 'block';
      grid.style.position = 'relative';

      cards.forEach(function (card, i) {
        card.style.display = i === 0 ? 'block' : 'none';
        card.style.transition = 'opacity 0.4s ease';
      });

      function showCard(idx) {
        cards.forEach(function (c) {
          c.style.display = 'none';
          c.style.opacity = '0';
        });
        currentIdx = (idx + cards.length) % cards.length;
        cards[currentIdx].style.display = 'block';
        setTimeout(function () {
          cards[currentIdx].style.opacity = '1';
        }, 10);
      }

      // Add nav dots
      var dots = document.createElement('div');
      dots.style.cssText =
        'display:flex;justify-content:center;gap:8px;margin-top:20px;';

      cards.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.style.cssText =
          'width:8px;height:8px;border-radius:50%;background:' +
          (i === 0 ? 'var(--primary)' : 'var(--gray-300)') +
          ';border:none;cursor:pointer;transition:background 0.3s;padding:0;';
        dot.setAttribute('aria-label', 'Go to review ' + (i + 1));
        dot.addEventListener('click', function () {
          showCard(i);
          updateDots();
        });
        dots.appendChild(dot);
      });

      function updateDots() {
        $$('button', dots).forEach(function (d, i) {
          d.style.background =
            i === currentIdx ? 'var(--primary)' : 'var(--gray-300)';
        });
      }

      grid.parentNode.insertBefore(dots, grid.nextSibling);

      // Touch swipe
      grid.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
        isDragging = true;
      }, { passive: true });

      grid.addEventListener('touchmove', function (e) {
        if (!isDragging) return;
        dragDelta = e.touches[0].clientX - startX;
      }, { passive: true });

      grid.addEventListener('touchend', function () {
        if (!isDragging) return;
        isDragging = false;

        if (Math.abs(dragDelta) > 50) {
          if (dragDelta < 0) {
            showCard(currentIdx + 1);
          } else {
            showCard(currentIdx - 1);
          }
          updateDots();
        }
        dragDelta = 0;
      });

      // Auto-advance every 5 seconds
      var interval = setInterval(function () {
        showCard(currentIdx + 1);
        updateDots();
      }, 5000);

      // Pause on interaction
      grid.addEventListener('touchstart', function () {
        clearInterval(interval);
      }, { passive: true });
    }

    setupCarousel();
  }

  /* ============================================================
     Floating Call Button Visibility
     ============================================================ */
  function initFloatCall() {
    var floatBtn = $('.float-call');
    if (!floatBtn) return;

    var contactSection = $('#contact');
    var heroSection = $('.hero');

    window.addEventListener('scroll', function () {
      var scrollY = window.scrollY;
      var showThreshold = heroSection ? heroSection.offsetHeight * 0.5 : 400;

      // Hide near contact section
      var hideNear = false;
      if (contactSection) {
        var rect = contactSection.getBoundingClientRect();
        hideNear = rect.top < window.innerHeight && rect.bottom > 0;
      }

      if (scrollY > showThreshold && !hideNear) {
        floatBtn.style.display = 'block';
      } else {
        floatBtn.style.display = 'none';
      }
    }, { passive: true });
  }

  /* ============================================================
     Gallery Lightbox (simple)
     ============================================================ */
  function initGallery() {
    var items = $$('.gallery__item');
    items.forEach(function (item) {
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-label', 'View project image');

      function openLightbox() {
        var label = item.querySelector('.gallery__item-label');
        var labelText = label ? label.textContent : 'Project Image';

        var overlay = document.createElement('div');
        overlay.style.cssText =
          'position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:999;' +
          'display:flex;align-items:center;justify-content:center;cursor:pointer;' +
          'backdrop-filter:blur(8px);';

        overlay.innerHTML =
          '<div style="text-align:center;color:white;max-width:600px;padding:24px;">' +
          '<div style="font-size:80px;margin-bottom:20px;">🏗️</div>' +
          '<p style="font-size:1.25rem;font-weight:700;margin-bottom:8px;">' + labelText + '</p>' +
          '<p style="font-size:0.875rem;opacity:0.6;">Click anywhere to close</p>' +
          '</div>';

        overlay.addEventListener('click', function () {
          document.body.removeChild(overlay);
          document.body.style.overflow = '';
        });

        document.addEventListener('keydown', function escHandler(e) {
          if (e.key === 'Escape') {
            if (document.body.contains(overlay)) {
              document.body.removeChild(overlay);
              document.body.style.overflow = '';
            }
            document.removeEventListener('keydown', escHandler);
          }
        });

        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
      }

      item.addEventListener('click', openLightbox);
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox();
        }
      });
    });
  }

  /* ============================================================
     Active Nav Link Highlighting
     ============================================================ */
  function initActiveNav() {
    var sections = $$('section[id], div[id]');
    var navLinks = $$('.nav__link[href^="#"]');

    if (!sections.length || !navLinks.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
              var href = link.getAttribute('href').slice(1);
              if (href === entry.target.id) {
                link.style.color = 'var(--primary)';
              } else {
                link.style.color = '';
              }
            });
          }
        });
      },
      {
        threshold: 0.4,
        rootMargin: '-80px 0px -80px 0px',
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ============================================================
     Initialize Everything
     ============================================================ */
  onReady(function () {
    initNav();
    initMobileMenu();
    initScrollReveal();
    initCounters();
    initSmoothScroll();
    initContactForm();
    initTestimonialCarousel();
    initFloatCall();
    initGallery();
    initActiveNav();

    // Log template init
    console.log(
      '%c⚒️ Golden Arm Excavating%c — Service Pro Templates / bizScAIle',
      'font-weight:800;color:#D4A017;font-size:14px;',
      'color:#6B7280;font-size:12px;'
    );
  });
})();
