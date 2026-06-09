// Burger-menu ***
const menuBtn    = document.getElementById('menuBtn');
const closeBtn   = document.getElementById('closeBtn');
const navOverlay = document.getElementById('navOverlay');

function openMenu() {
  navOverlay.classList.add('open');
  menuBtn.classList.add('open');
  menuBtn.setAttribute('aria-label', 'Luk menu');
}

function closeMenu() {
  navOverlay.classList.remove('open');
  menuBtn.classList.remove('open');
  menuBtn.setAttribute('aria-label', 'Åbn menu');
}

function toggleMenu() {
  navOverlay.classList.contains('open') ? closeMenu() : openMenu();
}

menuBtn.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', closeMenu);

document.addEventListener('click', function(e) {
  if (navOverlay.classList.contains('open') &&
      !navOverlay.contains(e.target) &&
      !menuBtn.contains(e.target)) {
    closeMenu();
  }
});