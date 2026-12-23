/* ============================================================
   M2 · bias calculator — hand model for one CE stage, x2
   Plain JS, no dependencies. No-op on pages without the widget.
   Model: VR = RC(IC+IB) + RF·IB + VBE, RC=2k, RF=100k,
          VBE=0.7 V, VT=25 mV. NOT a Qucs-S run.
   ============================================================ */
(function () {
  'use strict';

  var vrEl = document.getElementById('bias_vr');
  if (!vrEl) return; /* page without the widget */
  var betaEl = document.getElementById('bias_beta');

  function $(id) { return document.getElementById(id); }
  var out = {
    vrOut: $('bias_vr_out'), betaOut: $('bias_beta_out'),
    ib: $('bias_ib'), ic: $('bias_ic'), itot: $('bias_itot'),
    vc: $('bias_vc'), gm: $('bias_gm'), a1: $('bias_a1'), a2: $('bias_a2'),
    story: $('bias_story'), status: $('bias_status')
  };

  var RC = 2000, RF = 100000, VBE = 0.7, VT = 0.025;

  function fillTrack(el) {
    var min = parseFloat(el.min), max = parseFloat(el.max), v = parseFloat(el.value);
    if (isNaN(min) || isNaN(max) || isNaN(v) || max === min) return;
    var pct = (v - min) / (max - min) * 100;
    el.style.setProperty('--pct', pct + '%');
  }

  function num(v, digits, unit) {
    if (!isFinite(v)) return '—';
    return v.toFixed(digits) + (unit ? ' ' + unit : '');
  }

  function update() {
    var VR = parseFloat(vrEl.value), beta = parseFloat(betaEl.value);
    fillTrack(vrEl); fillTrack(betaEl);
    if (!isFinite(VR) || !isFinite(beta)) return;

    var IB = (VR - VBE) / ((beta + 1) * RC + RF);
    var IC = beta * IB;
    var Itot = 2 * (IC + IB);
    var VC = VBE + RF * IB;
    var gm = IC / VT;
    var A1 = gm * RC;
    var A2 = A1 * A1;

    if (out.vrOut) out.vrOut.textContent = VR.toFixed(2) + ' V';
    if (out.betaOut) out.betaOut.textContent = String(Math.round(beta));
    if (out.ib) out.ib.textContent = num(IB * 1e6, 1, 'µA');
    if (out.ic) out.ic.textContent = num(IC * 1e3, 2, 'mA');
    if (out.itot) out.itot.textContent = num(Itot * 1e3, 2, 'mA');
    if (out.vc) out.vc.textContent = num(VC, 2, 'V');
    if (out.gm) out.gm.textContent = num(gm * 1e3, 1, 'mS');
    if (out.a1) out.a1.textContent = isFinite(A1) ? Math.round(A1) : '—';
    if (out.a2) out.a2.textContent = isFinite(A2) ? Math.round(A2).toLocaleString('en-GB') : '—';

    var isLab = Math.abs(VR - 3.9) < 0.03 && Math.abs(beta - 100) < 3;
    var isBenchLike = VR <= 3.62 && beta >= 350;

    if (out.status) {
      out.status.textContent = isLab
        ? 'Lab point: VR = 3.90 V, β = 100 → VC = 1.76 V.'
        : 'VR = ' + VR.toFixed(2) + ' V, β = ' + Math.round(beta) + ' → VC = ' + VC.toFixed(2) + ' V.';
    }

    if (out.story) {
      if (isLab) {
        out.story.innerHTML = '<b>Lab hand point.</b> Each stage draws <span class="hi">' +
          (IC * 1e3).toFixed(2) + ' mA</span> (board total <span class="hi">' + (Itot * 1e3).toFixed(2) +
          ' mA</span>) and sits at <span class="hi">' + VC.toFixed(2) + ' V</span>. ' +
          'The bench instead read 2.55 mA total but V<sub>C1</sub> = 0.98 V — a higher current at a much lower collector voltage. ' +
          'very different voltage. That is the β story in §6.';
      } else if (isBenchLike) {
        out.story.innerHTML = '<b>Bench-like region.</b> At the bench rail of 3.52 V, ' +
          'β ≈ 450 lands on VC = <span class="hi">' + VC.toFixed(2) + ' V</span>, the bench V<sub>C1</sub>. ' +
          'Notice the current moves much less than it would in an unfed-back stage, but still noticeably: the feedback resistor holds IC while β moves VC. ' +
          '<span class="ok">This is an inference from the hand model, not a transistor bench reading.</span>';
      } else {
        out.story.innerHTML = 'At VR = <span class="hi">' + VR.toFixed(2) + ' V</span> and β = <span class="hi">' +
          Math.round(beta) + '</span>, VC = <span class="hi">' + VC.toFixed(2) + ' V</span> per stage. ' +
          'Raise β and VC falls toward VBE; raise the rail and everything climbs. ' +
          'One stage alone could give |gmRC| ≈ ' + Math.round(A1) + ' — the joined, feedback-loaded board gives far less (Table 5).';
      }
    }
  }

  function setPreset(vr, beta) {
    vrEl.value = String(vr);
    betaEl.value = String(beta);
    update();
  }

  vrEl.addEventListener('input', update);
  betaEl.addEventListener('input', update);
  var labBtn = $('bias_lab'), benchBtn = $('bias_bench');
  if (labBtn) labBtn.addEventListener('click', function () { setPreset(3.9, 100); });
  if (benchBtn) benchBtn.addEventListener('click', function () { setPreset(3.52, 450); });
  update();
})();
