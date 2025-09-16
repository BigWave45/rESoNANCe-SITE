// Year
document.getElementById('year').textContent = new Date().getFullYear();
// Elevate header on scroll
const header = document.querySelector('[data-elevate]');
document.addEventListener('scroll', () => {
  if (window.scrollY > 10) header.classList.add('elevated'); else header.classList.remove('elevated');
}, { passive: true });
// Burger menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
// Scroll reveal
const io = new IntersectionObserver((entries) => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
