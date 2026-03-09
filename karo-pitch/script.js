const navbar = document.getElementById('navbar');
const menuButton = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');

function handleScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

function closeMobileMenu() {
  mobileMenu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuIcon.innerHTML = '&#9776;';
}

function toggleMobileMenu() {
  const isOpen = !mobileMenu.hidden;
  mobileMenu.hidden = isOpen;
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuIcon.innerHTML = isOpen ? '&#9776;' : '&#10005;';
}

window.addEventListener('scroll', handleScroll);
menuButton.addEventListener('click', toggleMobileMenu);

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    closeMobileMenu();
  }
});

handleScroll();
