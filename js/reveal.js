/* reveal.js — fade/slide figures and stat strips in on scroll.
   Plain JS, no dependencies. Adds .rv-on to <html> BEFORE hiding
   anything; with JS off (or if this file fails) content stays visible.
   Respects prefers-reduced-motion via CSS. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('rv-on');

  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < els.length; i++) els[i].classList.add('is-visible');
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  els.forEach(function (el) { io.observe(el); });
})();
