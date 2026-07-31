// ---------------------------------------------------------
// Nav background on scroll
// ---------------------------------------------------------
const nav = document.getElementById('nav');
const onScroll = () => {
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------------------------------------------------------
// Hero polaroids: "develop" shortly after page load
// ---------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.develop-on-load').forEach((el, i) => {
    setTimeout(() => el.classList.add('developed'), 500 + i * 350);
  });
});

// ---------------------------------------------------------
// Scroll-triggered reveals: feature photos "develop" into view,
// how-it-works steps fade/slide up
// ---------------------------------------------------------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('developed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.35 });

document.querySelectorAll('.reveal-photo').forEach((el) => revealObserver.observe(el));

const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in-view'), i * 120);
      stepObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.step').forEach((el) => stepObserver.observe(el));

// ---------------------------------------------------------
// Smooth-scroll for in-page nav links (fallback for older browsers;
// CSS scroll-behavior already handles modern ones)
// ---------------------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});