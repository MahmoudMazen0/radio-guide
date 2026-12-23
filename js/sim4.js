/* ============================================================
   M4 · signal-meter calculator (hand model)
   Plain JS, no dependencies. No-op without the widget.
   v<sub>M</sub> = 11*LEVEL - 10*V<sub>Z</sub> ; thresholds T1..T4 from the 149k ladder
   on 6 V: 0.403, 0.805, 1.691, 3.262 V. LEDk lit when v<sub>M</sub> > Tk.
   ============================================================ */
(function () {
  'use strict';

  var levelEl = document.getElementById('m4_level');
  if (!levelEl) return;
  var vzEl = document.getElementById('m4_vz');

  function $(id) { return document.getElementById(id); }
  var out = {
    levelOut: $('m4_level_out'), vzOut: $('m4_vz_out'),
    rise: $('m4_rise'), vm: $('m4_vm'), leds: $('m4_leds'), next: $('m4_next'),
    story: $('m4_story'), status: $('m4_status')
  };

  var T = [0.403, 0.805, 1.691, 3.262];
  var REST = 1.06;

  function fillTrack(el) {
    var min = parseFloat(el.min), max = parseFloat(el.max), v = parseFloat(el.value);
    if (isNaN(min) || isNaN(max) || isNaN(v) || max === min) return;
    el.style.setProperty('--pct', ((v - min) / (max - min) * 100) + '%');
  }

  function update() {
    var level = parseFloat(levelEl.value), vz = parseFloat(vzEl.value);
    fillTrack(levelEl); fillTrack(vzEl);
    if (!isFinite(level) || !isFinite(vz)) return;

    var vm = 11 * level - 10 * vz;
    var riseMv = (level - REST) * 1000;
    var lit = 0;
    for (var i = 0; i < T.length; i++) if (vm > T[i]) lit++;

    if (out.levelOut) out.levelOut.textContent = level.toFixed(2) + ' V';
    if (out.vzOut) out.vzOut.textContent = vz.toFixed(3) + ' V';
    if (out.rise) out.rise.textContent = (riseMv >= 0 ? '+' : '') + Math.round(riseMv) + ' mV';
    if (out.vm) out.vm.textContent = vm.toFixed(2) + ' V';
    if (out.leds) out.leds.textContent = lit + ' / 4';

    var nextText = 'All lit';
    if (lit < 4) {
      var needMv = (T[lit] - vm) / 11 * 1000;
      nextText = 'LED' + (lit + 1) + ' at +' + Math.round(needMv) + ' mV';
    }
    if (out.next) out.next.textContent = nextText;

    var isRest = Math.abs(level - REST) < 0.006 && Math.abs(vz - 1.146) < 0.01;
    if (out.status) {
      out.status.textContent = isRest
        ? 'Rest: LEVEL = 1.06 V, V<sub>Z</sub> = 1.146 V → v<sub>M</sub> = 0.20 V, no LED.'
        : 'LEVEL = ' + level.toFixed(2) + ' V, V<sub>Z</sub> = ' + vz.toFixed(3) + ' V → v<sub>M</sub> = ' + vm.toFixed(2) + ' V.';
    }

    if (out.story) {
      if (isRest) {
        out.story.innerHTML = '<b>Design rest point.</b> v<sub>M</sub> = <span class="hi">0.20 V</span> sits below T1 = 0.403 V, ' +
          'so all four LEDs are out. A LEVEL rise of <span class="hi">18 mV</span> lights LED<sub>1</sub>, 55 mV LED<sub>2</sub>, ' +
          '136 mV LED<sub>3</sub> and 278 mV LED<sub>4</sub> (Table 5, hand).';
      } else if (level <= 0.85 && vz <= 0.86) {
        out.story.innerHTML = '<b>Our M2 bench rest was 0.55 V, not the 1.06 V design value.</b> ' +
          'The zero pot stops at V<sub>Z</sub> = 0.849 V, so v<sub>M</sub> cannot reach 0.20 V at that rest — it sits near ' +
          '<span class="hi">' + vm.toFixed(2) + ' V</span>. In the radio, zero between stations until LED<sub>1</sub> ' +
          'just goes out (§5) instead of chasing 0.20 V exactly.';
      } else if (lit === 0) {
        out.story.innerHTML = '<b>No LED yet.</b> v<sub>M</sub> = <span class="hi">' + vm.toFixed(2) + ' V</span> is below T1; ' +
          'LED<sub>1</sub> needs a further LEVEL rise of about <span class="hi">' + Math.round((T[0] - vm) / 11 * 1000) +
          ' mV</span>. Equivalent rest rise from 1.06 V: <span class="hi">' + Math.round(riseMv) + ' mV</span>.';
      } else if (lit === 4) {
        out.story.innerHTML = '<b>Full scale: all four LEDs.</b> v<sub>M</sub> = <span class="hi">' + vm.toFixed(2) +
          ' V</span> is above T4 = 3.262 V. Turning the coil for the most LEDs (Measure step 3) is ' +
          'searching for the LEVEL maximum — the ferrite/coil direction matters as much as tuning.';
      } else {
        out.story.innerHTML = '<b>' + lit + ' LED' + (lit === 1 ? '' : 's') + ' lit.</b> v<sub>M</sub> = <span class="hi">' +
          vm.toFixed(2) + ' V</span>; LED' + (lit + 1) + ' lights after roughly another <span class="hi">' +
          Math.round((T[lit] - vm) / 11 * 1000) + ' mV</span> of LEVEL. Give the 100 kΩ·1 µF smoothing ' +
          '(τ = 0.1 s) a second to settle before reading.';
      }
    }
  }

  function set(level, vz) {
    levelEl.value = String(level);
    vzEl.value = String(vz);
    update();
  }

  levelEl.addEventListener('input', update);
  vzEl.addEventListener('input', update);
  var bRest = $('m4_rest'), bWeak = $('m4_weak'), bStrong = $('m4_strong');
  if (bRest) bRest.addEventListener('click', function () { set(1.06, 1.146); });
  if (bWeak) bWeak.addEventListener('click', function () { set(1.09, 1.146); });
  if (bStrong) bStrong.addEventListener('click', function () { set(1.36, 1.146); });
  update();
})();
