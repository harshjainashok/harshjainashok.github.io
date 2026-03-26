/* ============================================
   HARSH JAIN ASHOK — PORTFOLIO JS v2
   GSAP + ScrollTrigger + Lenis
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // --- Lenis Smooth Scroll ---
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // --- Navigation scroll effect ---
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // --- Mobile nav toggle ---
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.nav-mobile');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Hero word-by-word reveal ---
  const heroHeading = document.querySelector('.hero h1');
  if (heroHeading) {
    const words = heroHeading.querySelectorAll('.word');
    gsap.to(words, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.3,
    });
  }

  // Hero secondary elements
  gsap.from('.hero-tagline', { opacity: 0, y: 20, duration: 0.7, delay: 0.1, ease: 'power3.out' });
  gsap.from('.hero-desc', { opacity: 0, y: 20, duration: 0.7, delay: 1.0, ease: 'power3.out' });
  gsap.from('.hero-ctas', { opacity: 0, y: 20, duration: 0.7, delay: 1.2, ease: 'power3.out' });
  gsap.from('.hero-image-frame', { opacity: 0, scale: 0.95, duration: 1.0, delay: 0.5, ease: 'power3.out' });
  gsap.from('.scroll-indicator', { opacity: 0, duration: 0.6, delay: 1.5 });

  // --- Logos bar stagger ---
  gsap.from('.logo-item', {
    scrollTrigger: { trigger: '.logos-bar', start: 'top 85%' },
    opacity: 0,
    y: 15,
    duration: 0.5,
    stagger: 0.08,
    ease: 'power3.out',
  });

  // Counter animations
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseFloat(el.dataset.value);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';

    gsap.from(el, {
      textContent: 0,
      duration: 2,
      ease: 'power1.out',
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
      },
      onUpdate: function () {
        el.textContent = prefix + Math.round(parseFloat(el.textContent)) + suffix;
      },
      onComplete: function () {
        el.textContent = prefix + target + suffix;
      }
    });
  });

  // --- Section headers ---
  document.querySelectorAll('.section-header').forEach(header => {
    gsap.from(header.children, {
      scrollTrigger: { trigger: header, start: 'top 85%' },
      opacity: 0,
      y: 25,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power3.out',
    });
  });

  // --- About ---
  gsap.from('.about-text > *', {
    scrollTrigger: { trigger: '.about-text', start: 'top 80%' },
    opacity: 0,
    y: 30,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power3.out',
  });

  // Timeline entries
  document.querySelectorAll('.timeline-entry').forEach((entry, i) => {
    gsap.from(entry, {
      scrollTrigger: { trigger: entry, start: 'top 85%' },
      opacity: 0,
      y: 50,
      duration: 0.7,
      delay: i * 0.05,
      ease: 'power3.out',
    });
  });

  // --- Project card scroll animations ---
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 88%' },
      opacity: 0,
      y: 40,
      duration: 0.7,
      delay: (i % 2) * 0.1,
      ease: 'power3.out',
    });
  });

  // --- Case study expand/collapse ---
  document.querySelectorAll('.project-expand-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const caseStudy = btn.closest('.project-card').querySelector('.project-case-study');
      const isOpen = caseStudy.classList.contains('open');
      caseStudy.classList.toggle('open');
      btn.textContent = isOpen ? '+ Case Study' : '- Close';
    });
  });

  // --- Skills pills ---
  gsap.from('.skill-pill', {
    scrollTrigger: { trigger: '.skills-categories', start: 'top 80%' },
    opacity: 0,
    y: 20,
    duration: 0.4,
    stagger: 0.03,
    ease: 'power3.out',
  });

  // --- Education cards ---
  gsap.from('.edu-card', {
    scrollTrigger: { trigger: '.education-grid', start: 'top 80%' },
    opacity: 0,
    scale: 0.95,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power3.out',
  });

  // --- Contact ---
  gsap.from('.contact > .container > *', {
    scrollTrigger: { trigger: '.contact', start: 'top 80%' },
    opacity: 0,
    y: 30,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out',
  });

  // --- Smooth scroll to anchors ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        lenis.scrollTo(target, { offset: -80 });
      }
    });
  });
});
