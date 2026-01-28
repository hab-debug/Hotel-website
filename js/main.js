/* =====================
   SCROLL REVEAL CONFIG
===================== */
const sr = ScrollReveal({
  origin: 'bottom',
  distance: '60px',
  duration: 1200,
  delay: 200,
  reset: false
});

sr.reveal('.nav__logo', { origin: 'left' });
sr.reveal('.nav__list li', { interval: 100 });


/* =====================
   MOBILE NAV TOGGLE
===================== */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

/* =====================
   HERO ANIMATIONS
===================== */
sr.reveal('.hero__subtitle', { delay: 300 });
sr.reveal('.hero__title', { delay: 400 });
sr.reveal('.hero__description', { delay: 500 });
sr.reveal('.booking', { origin: 'right', delay: 600 });

/* =====================
   ROOMS ANIMATIONS
===================== */
sr.reveal('.section__header', { delay: 200 });
sr.reveal('.room', { interval: 200 });

/* =====================
   ABOUT ANIMATIONS
===================== */
sr.reveal('.about__images', { origin: 'left' });
sr.reveal('.about__content', { origin: 'right', delay: 300 });
sr.reveal('.about__stats li', { interval: 200, delay: 400 });

/* =====================
   SERVICES ANIMATIONS
===================== */
sr.reveal('.service', { interval: 200 });

/* =====================
   GALLERY ANIMATIONS
===================== */
sr.reveal('.gallery__item', { interval: 150 });

/* =====================
   TESTIMONIALS ANIMATIONS
===================== */
sr.reveal('.testimonial', { interval: 200 });

/* =====================
   OFFERS ANIMATIONS
===================== */
sr.reveal('.offer', { interval: 200 });

/* =====================
   CONTACT ANIMATIONS
===================== */
sr.reveal('.contact__form', { origin: 'left' });
sr.reveal('.contact__cta', { origin: 'right', delay: 300 });

/* =====================
   FOOTER ANIMATIONS
===================== */
sr.reveal('.footer__brand', { origin: 'left' });
sr.reveal('.footer__links', { origin: 'left', delay: 200 });
sr.reveal('.footer__contact', { origin: 'right', delay: 200 });
sr.reveal('.footer__newsletter', { origin: 'right', delay: 400 });
