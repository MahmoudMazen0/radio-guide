/* radio3d-loader.js — lazy-loads the interactive 3D radio (Three.js from CDN)
   only when its section nears the viewport or the load button is pressed.
   Until then the photo poster shows; on any failure the poster stays. */
(function () {
  var root = document.getElementById('radio3d');
  if (!root) return;
  var btn = root.querySelector('#r3d-load');
  var status = root.querySelector('#r3d-status');
  var started = false;
  var hint = root.querySelector('#r3d-hint');
  var play = root.querySelector('#r3d-play');
  function dismiss() {
    root.classList.add('is-played');
    if (hint) hint.classList.add('is-hidden');
  }

  function start() {
    if (started) return;
    started = true;
    if (btn) btn.hidden = true;
    import('./radio3d.js').then(function (mod) {
      return mod.mountRadio3d(root);
    }).then(function () {
      root.classList.add('is-ready');
    }).catch(function () {
      started = false;
      root.classList.remove('is-ready');
      root.classList.add('is-fallback');
      if (status) status.textContent = '3D could not load here — the photo above is the radio.';
      if (btn) { btn.hidden = false; btn.textContent = 'Try loading the 3D radio again'; }
    });
  }

  if (btn) btn.addEventListener('click', start);
  if (play) play.addEventListener('click', function () { setTimeout(dismiss, 0); });
  root.addEventListener('pointerdown', function () { dismiss(); }, { passive: true });
  setTimeout(function () { if (hint) hint.classList.add('is-hidden'); }, 10000);
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { start(); obs.disconnect(); }
    }, { rootMargin: '400px' });
    obs.observe(root);
  }
})();
