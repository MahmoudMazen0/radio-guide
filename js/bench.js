/* bench.js — Bench/Schematic tab switch for the M1 tank bench block. */
window.__benchTab = function (name) {
  var b = document.getElementById('bench-panel');
  var s = document.getElementById('schematic-panel');
  if (!b || !s) return;
  var bench = name === 'bench';
  b.hidden = !bench;
  s.hidden = bench;
  document.querySelectorAll('[data-bench-tab]').forEach(function (btn) {
    btn.classList.toggle('is-active', btn.getAttribute('data-bench-tab') === name);
  });
};
