/* ═══════════════════════════════════════════
   KNOTENT — script.js
   Handles: scroll reveal, nav active state,
   typewriter tagline, mobile menu, form UX
═══════════════════════════════════════════ */

'use strict';

// ── DOM READY ──
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNavScroll();
  initMobileNav();
  initTypewriter();
  initFormHandler();
  initWordEntrance();
});

/* ─────────────────────────────────────────
   SCROLL REVEAL
   Observes .reveal elements and toggles
   .visible when they enter the viewport
───────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings inside same parent
          const siblings = Array.from(
            entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')
          );
          const delay = siblings.indexOf(entry.target) * 80;

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────
   NAV — Active link highlight on scroll
───────────────────────────────────────── */
function initNavScroll() {
  const navbar  = document.getElementById('navbar');
  const links   = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = Array.from(document.querySelectorAll('section[id], footer[id]'));

  const updateActive = () => {
    // Sticky shadow
    if (window.scrollY > 10) {
      navbar.style.boxShadow = '0 2px 24px rgba(0,0,0,0.5)';
    } else {
      navbar.style.boxShadow = 'none';
    }

    // Active link
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}

/* ─────────────────────────────────────────
   MOBILE NAV TOGGLE
───────────────────────────────────────── */
function initMobileNav() {
  const toggle   = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links    = navLinks.querySelectorAll('a');

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    // Animate hamburger → X
    const spans = toggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = toggle.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

/* ─────────────────────────────────────────
   TYPEWRITER — hero tagline
───────────────────────────────────────── */
function initTypewriter() {
  const el = document.getElementById('tagline');
  if (!el) return;

  const phrases = [
    'Tying Brands to the Spotlight.',
    'Your Story. Our Strategy.',
    'Where Creativity Meets Conversion.',
    'Social Media, Elevated.',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let deleting    = false;
  const SPEED_TYPE = 55;
  const SPEED_DEL  = 28;
  const PAUSE      = 2200;

  const type = () => {
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      el.textContent = phrase.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === phrase.length) {
        deleting = true;
        setTimeout(type, PAUSE);
        return;
      }
    } else {
      el.textContent = phrase.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(type, deleting ? SPEED_DEL : SPEED_TYPE);
  };

  // Start after a short delay
  setTimeout(type, 800);
}

/* ─────────────────────────────────────────
   HERO WORDS — staggered entrance
───────────────────────────────────────── */
function initWordEntrance() {
  const words = document.querySelectorAll('.hero-title .word');
  words.forEach((word, i) => {
    word.style.opacity   = '0';
    word.style.transform = 'translateY(24px)';
    word.style.transition = `opacity 0.6s ease ${i * 0.1 + 0.2}s, transform 0.6s ease ${i * 0.1 + 0.2}s`;
    setTimeout(() => {
      word.style.opacity   = '1';
      word.style.transform = 'translateY(0)';
    }, 50);
  });

  // Stats entrance
  const stats = document.querySelectorAll('.hero-stat');
  stats.forEach((stat, i) => {
    stat.style.opacity   = '0';
    stat.style.transform = 'translateX(20px)';
    stat.style.transition = `opacity 0.6s ease ${i * 0.15 + 0.5}s, transform 0.6s ease ${i * 0.15 + 0.5}s`;
    setTimeout(() => {
      stat.style.opacity   = '1';
      stat.style.transform = 'translateX(0)';
    }, 50);
  });
}

/* ─────────────────────────────────────────
   CONTACT FORM — validation & submission UX
───────────────────────────────────────── */
function initFormHandler() {
  const btn  = document.getElementById('submitBtn');
  const note = document.getElementById('formNote');
  if (!btn) return;

  const fields = {
    fname:   document.getElementById('fname'),
    lname:   document.getElementById('lname'),
    email:   document.getElementById('email'),
    brand:   document.getElementById('brand'),
    service: document.getElementById('service'),
    message: document.getElementById('message'),
  };

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const validate = () => {
    const errors = [];
    if (!fields.fname.value.trim())  errors.push('First name');
    if (!fields.lname.value.trim())  errors.push('Last name');
    if (!isValidEmail(fields.email.value)) errors.push('Valid email');
    if (!fields.brand.value.trim()) errors.push('Brand name');
    if (!fields.service.value)      errors.push('Service selection');
    if (!fields.message.value.trim()) errors.push('Message');
    return errors;
  };

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    note.style.color = '#F50616';
    const errors = validate();

    if (errors.length > 0) {
      note.textContent = `Please fill in: ${errors.join(', ')}.`;
      // Shake the button
      btn.style.transform = 'translateX(-6px)';
      setTimeout(() => btn.style.transform = 'translateX(6px)', 80);
      setTimeout(() => btn.style.transform = 'translateX(-4px)', 160);
      setTimeout(() => btn.style.transform = 'translateX(0)', 240);
      return;
    }

    // Simulate sending
    btn.textContent = 'Sending…';
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.7';

    setTimeout(() => {
      btn.textContent       = '✓ Message Sent!';
      btn.style.background  = '#1a7a38';
      btn.style.opacity     = '1';
      note.style.color      = '#4caf50';
      note.textContent      = 'Thank you! A KNOTENT strategist will reach out within 24 hours.';

      // Reset fields
      Object.values(fields).forEach(f => { f.value = ''; });

      setTimeout(() => {
        btn.textContent       = 'Send Message →';
        btn.style.background  = '';
        btn.style.pointerEvents = '';
        note.textContent      = '';
      }, 5000);
    }, 1800);
  });

  // Live field highlight on input
  Object.values(fields).forEach(field => {
    field.addEventListener('input', () => {
      if (note.textContent) note.textContent = '';
    });
  });
}

/* ─────────────────────────────────────────
   STAT COUNTER — animate numbers on scroll
───────────────────────────────────────── */
(function initCounters() {
  const counters = [
    { el: null, target: 200, suffix: '+' },
    { el: null, target: 80, suffix: '+' },
    { el: null, target: 12, suffix: 'M' },
  ];

  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach((el, i) => {
    if (counters[i]) counters[i].el = el;
  });

  const animate = (counter) => {
    const { el, target, suffix } = counter;
    if (!el) return;

    let current = 0;
    const step  = target / 60;
    const tick  = () => {
      current += step;
      if (current >= target) {
        el.innerHTML = `${target}<span class="red">${suffix}</span>`;
        return;
      }
      el.innerHTML = `${Math.floor(current)}<span class="red">${suffix}</span>`;
      requestAnimationFrame(tick);
    };
    tick();
  };

  // Trigger when hero-white enters view
  const heroWhite = document.querySelector('.hero-white');
  if (!heroWhite) return;

  let animated = false;
  const obs = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !animated) {
      animated = true;
      counters.forEach(animate);
    }
  }, { threshold: 0.4 });

  obs.observe(heroWhite);
})();
