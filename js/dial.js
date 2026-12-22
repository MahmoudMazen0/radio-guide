/* dial.js — moves the roadmap needle across the frequency ruler as the
   reader scrolls (scroll = tuning). No-op without the roadmap elements. */
(function () {
  var ruler = document.querySelector('.roadmap__ruler');
  var needle = document.getElementById('dial-needle');
  if (!ruler || !needle) return;
  function upd() {
    var r = ruler.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var p = (vh * 0.75 - r.top) / (r.height + vh * 0.5);
    p = Math.max(0, Math.min(1, p));
    needle.style.left = (p * 100).toFixed(1) + '%';
  }
  window.addEventListener('scroll', upd, { passive: true });
  window.addEventListener('resize', upd);
  upd();
})();
