/* theme.js — the site runs in a single theme: the warm dark "radio" mode
   (the boxed radio's black/amber look). The light and dark modes and the
   toggle button were removed; this script pins data-theme="radio". */
(function () {
  document.documentElement.setAttribute('data-theme', 'radio');

  /* mobile nav: fade the right edge while more links remain off-screen */
  function updNav() {
    var n = document.querySelector('.nav__links');
    if (!n) return;
    var max = n.scrollWidth - n.clientWidth;
    n.classList.toggle('nav-overflow', max > 4 && n.scrollLeft < max - 4);
  }
  window.addEventListener('resize', updNav);
  var navLinks = document.querySelector('.nav__links');
  if (navLinks) navLinks.addEventListener('scroll', updNav, { passive: true });
  updNav();
})();
