const header = document.querySelector('.site-header');
const topButton = document.querySelector('.scroll-top');
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const cursorGlow = document.querySelector('.cursor-glow');
const testimonialGrid = document.querySelector('.testimonial-grid');
const sliderButtons = document.querySelectorAll('.slider-buttons button');

function updateScrollState() {
  const hasScrolled = window.scrollY > 18;
  header.classList.toggle('is-sticky', hasScrolled);
  topButton.classList.toggle('visible', window.scrollY > 550);
}

window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navLinks.classList.toggle('open', !expanded);
});

document.addEventListener('click', (event) => {
  if (!navLinks?.classList.contains('open')) return;
  if (!event.target.closest('.nav-links, .menu-toggle')) {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks?.classList.contains('open')) {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.focus();
  }
});

document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

sliderButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    if (!testimonialGrid) return;
    const amount = testimonialGrid.querySelector('.testimonial')?.getBoundingClientRect().width || 280;
    testimonialGrid.scrollBy({ left: (index === 0 ? -1 : 1) * (amount + 9), behavior: 'smooth' });
  });
});

if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    cursorGlow.style.transform = `translate3d(${event.clientX - 130}px, ${event.clientY - 130}px, 0)`;
  }, { passive: true });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('in-view'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
