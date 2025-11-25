const navLinks = document.querySelector('.nav-links');
const toggle = document.querySelector('.menu-toggle');
const yearEl = document.querySelector('#year');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

