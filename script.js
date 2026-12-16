const yearElement = document.getElementById('year');
const toggleButton = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (toggleButton && nav) {
  toggleButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      nav.classList.remove('open');
      toggleButton.setAttribute('aria-expanded', 'false');
    });
  });
}
