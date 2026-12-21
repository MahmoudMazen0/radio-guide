/* theme.js — light/dark/radio toggle + prefers-color-scheme detection.
   Cycle: light -> dark -> radio -> light. The radio theme is an
   ADDITIVE variant (warm dark, amber neon — the boxed radio's look);
   removing its CSS block + this cycle step fully reverts. */
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('radio-theme'); } catch (e) {}
  if (saved === 'dark' || saved === 'light' || saved === 'radio') root.setAttribute('data-theme', saved);
  else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) root.setAttribute('data-theme', 'dark');

  function current() {
    var t = root.getAttribute('data-theme');
    return (t === 'dark' || t === 'radio') ? t : 'light';
  }

  window.__toggleTheme = function () {
    var cur = current();
    var next = cur === 'light' ? 'dark' : (cur === 'dark' ? 'radio' : 'light');
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('radio-theme', next); } catch (e) {}
    syncToggleIcon();
  };
  function syncToggleIcon() {
    var cur = current();
    var icon = cur === 'radio' ? '◉' : (cur === 'dark' ? '☀' : '◐');
    var label = cur === 'radio' ? 'Switch to light mode'
              : (cur === 'dark' ? 'Switch to radio theme' : 'Switch to dark mode');
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.textContent = icon;
      b.setAttribute('aria-label', label);
      b.title = label;
    });
  }
  syncToggleIcon();
})();
