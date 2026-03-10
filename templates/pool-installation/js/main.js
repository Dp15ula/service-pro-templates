/**
 * Crystal Clear Pools — main.js
 * Service Pro Templates | bizScAIle Platform
 * ─────────────────────────────────────────────
 * Features:
 *   - Sticky nav with transparent → solid transition
 *   - Mobile hamburger menu
 *   - Scroll-triggered fade-in animations (IntersectionObserver)
 *   - Animated number counter for Trust Bar
 *   - Smooth scroll for anchor links
 *   - Contact form validation
 *   - Gallery lightbox-style hover enhancement
 * ─────────────────────────────────────────────
 */

'use strict';

/* ── Sticky Navigation ──────────────────────────────────────── */
(function initStickyNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  function onScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on init
})();


/* ── Mobile Hamburger Menu ──────────────────────────────────── */
(function initMobileMenu() {
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');
  const mobileLinks = document.querySelectorAll('.nav__mobile-link');
  const body = document.body;

  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    hamburger.classList.add('active');
    mobileMenu.classList.add('open');
    body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });
})();


/* ── Scroll-Triggered Animations ───────────────────────────── */
(function initScrollAnimations() {
  const animationClasses = ['.fade-in', '.fade-in-left', '.fade-in-right'];
  const targets = document.querySelectorAll(animationClasses.join(', '));

  if (!targets.length) return;

  // If user prefers reduced motion, just show everything immediately
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // fire once
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  targets.forEach(el => observer.observe(el));
})();


/* ── Animated Number Counter ────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.round(easeOutCubic(progress) * target);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
})();


/* ── Smooth Scroll for Anchor Links ────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;

      e.preventDefault();

      const navHeight = document.querySelector('.nav')?.offsetHeight || 70;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    });
  });
})();


/* ── Hero Scroll Indicator ─────────────────────────────────── */
(function initHeroScroll() {
  const scrollIndicator = document.querySelector('.hero__scroll');
  if (!scrollIndicator) return;

  scrollIndicator.addEventListener('click', () => {
    const trustBar = document.querySelector('#trust-bar');
    if (trustBar) {
      const navHeight = document.querySelector('.nav')?.offsetHeight || 70;
      const pos = trustBar.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  });
})();


/* ── Contact Form Validation ────────────────────────────────── */
(function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const rules = {
    'contact-name':    { required: true, minLength: 2, label: 'Full name' },
    'contact-phone':   { required: true, pattern: /^[\d\s\-\+\(\)]{7,}$/, label: 'Phone number' },
    'contact-email':   { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, label: 'Email address' },
    'contact-service': { required: true, label: 'Service' },
    'contact-message': { required: false, label: 'Message' },
  };

  function getField(id) { return form.querySelector(`#${id}`); }

  function showError(field, message) {
    clearError(field);
    field.style.borderColor = '#E53E3E';
    field.style.boxShadow = '0 0 0 3px rgba(229,62,62,0.12)';
    const err = document.createElement('span');
    err.className = 'form-error';
    err.style.cssText = 'display:block;color:#E53E3E;font-size:0.775rem;font-weight:600;margin-top:5px;';
    err.textContent = message;
    field.parentNode.appendChild(err);
  }

  function clearError(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';
    const existing = field.parentNode.querySelector('.form-error');
    if (existing) existing.remove();
  }

  function showSuccess(field) {
    field.style.borderColor = '#38A169';
    field.style.boxShadow = '0 0 0 3px rgba(56,161,105,0.12)';
  }

  function validateField(id) {
    const rule = rules[id];
    if (!rule) return true;
    const field = getField(id);
    if (!field) return true;

    const val = field.value.trim();

    if (rule.required && !val) {
      showError(field, `${rule.label} is required.`);
      return false;
    }

    if (val && rule.minLength && val.length < rule.minLength) {
      showError(field, `${rule.label} must be at least ${rule.minLength} characters.`);
      return false;
    }

    if (val && rule.pattern && !rule.pattern.test(val)) {
      showError(field, `Please enter a valid ${rule.label.toLowerCase()}.`);
      return false;
    }

    clearError(field);
    if (val) showSuccess(field);
    return true;
  }

  // Live validation on blur
  Object.keys(rules).forEach(id => {
    const field = getField(id);
    if (field) {
      field.addEventListener('blur', () => validateField(id));
      field.addEventListener('input', () => {
        if (field.style.borderColor === 'rgb(229, 62, 62)') {
          validateField(id);
        }
      });
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let valid = true;
    Object.keys(rules).forEach(id => {
      if (!validateField(id)) valid = false;
    });

    if (!valid) return;

    // Simulate form submission
    const btn = form.querySelector('.form-submit-btn');
    const originalText = btn.textContent;

    btn.disabled = true;
    btn.textContent = 'Sending…';
    btn.style.opacity = '0.7';

    setTimeout(() => {
      btn.textContent = '✓ Request Sent!';
      btn.style.opacity = '1';
      btn.style.background = 'linear-gradient(135deg, #38A169, #2F855A)';

      // Show success message
      const successMsg = form.querySelector('.form-success-msg');
      if (successMsg) successMsg.style.display = 'block';

      // Reset after 4 seconds
      setTimeout(() => {
        form.reset();
        Object.keys(rules).forEach(id => {
          const field = getField(id);
          if (field) {
            field.style.borderColor = '';
            field.style.boxShadow = '';
          }
        });
        btn.disabled = false;
        btn.textContent = originalText;
        btn.style.background = '';
        if (successMsg) successMsg.style.display = 'none';
      }, 4000);
    }, 1500);
  });
})();


/* ── Sticky Header: hide on scroll down, show on scroll up ─── */
(function initSmartNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let lastScroll = 0;
  const HIDE_THRESHOLD = 300; // only hide after scrolling past hero

  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if (current < HIDE_THRESHOLD) {
      nav.style.transform = 'translateY(0)';
      return;
    }

    if (current > lastScroll && current > HIDE_THRESHOLD) {
      // Scrolling down
      nav.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling up
      nav.style.transform = 'translateY(0)';
    }

    lastScroll = current;
  }, { passive: true });
})();


/* ── Stagger animation trigger ──────────────────────────────── */
(function initStagger() {
  const staggerParents = document.querySelectorAll('.stagger-children');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 100);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  staggerParents.forEach(el => observer.observe(el));
})();


/* ── Pool water ripple effect on hero click ─────────────────── */
(function initHeroRipple() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  hero.addEventListener('click', function (e) {
    const ripple = document.createElement('div');
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ripple.style.cssText = `
      position: absolute;
      left: ${x}px;
      top: ${y}px;
      width: 4px;
      height: 4px;
      background: rgba(255,255,255,0.6);
      border-radius: 50%;
      transform: translate(-50%, -50%) scale(0);
      animation: clickRipple 0.8s ease-out forwards;
      pointer-events: none;
      z-index: 10;
    `;

    // Add keyframe dynamically
    if (!document.querySelector('#ripple-keyframe')) {
      const style = document.createElement('style');
      style.id = 'ripple-keyframe';
      style.textContent = `
        @keyframes clickRipple {
          to { transform: translate(-50%, -50%) scale(200); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    hero.querySelector('.hero__bg').appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);
  });
})();


/* ── Observe nav sections for active link highlighting ──────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.remove('active'));
          const active = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    {
      threshold: 0.4,
      rootMargin: '-70px 0px -60% 0px',
    }
  );

  sections.forEach(s => observer.observe(s));
})();


/* ── Console Easter Egg ─────────────────────────────────────── */
console.log(`
%c🏊 Crystal Clear Pools %c
%cBuilt with Service Pro Templates | bizScAIle Platform
Made in Pittsburgh, PA 🏙️
`,
  'color: #0077B6; font-size: 18px; font-weight: bold;',
  '',
  'color: #48CAE4; font-size: 12px;'
);
