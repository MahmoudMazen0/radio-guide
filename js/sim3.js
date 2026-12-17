/* ============================================================
   M3 · audio-board gain calculator (LM386 hand model)
   Plain JS, no dependencies. No-op without the widget.
   Model: Vheader = Vgen * 10/(10000+10)   (test divider)
          Vpin2   = Vheader * volume * 50k/(10k+50k)
          Vspeaker = Vpin2 * chipGain
   chipGain = 200 with the 10 uF across pins 1-8, 20 without.
   Volume fraction is a wiper-position approximation. Not bench data.
   ============================================================ */
(function () {
  'use strict';

  var genEl = document.getElementById('au_gen');
  if (!genEl) return;
  var volEl = document.getElementById('au_vol');

  function $(id) { return document.getElementById(id); }
  var out = {
    genOut: $('au_gen_out'), volOut: $('au_vol_out'),
    board: $('au_board'), pin: $('au_pin'), spk: $('au_spk'),
    gain: $('au_gain'), db: $('au_db'), pow: $('au_pow'),
    story: $('au_story'), status: $('au_status')
  };

  var chipGain = 200;

  function fillTrack(el) {
    var min = parseFloat(el.min), max = parseFloat(el.max), v = parseFloat(el.value);
    if (isNaN(min) || isNaN(max) || isNaN(v) || max === min) return;
    el.style.setProperty('--pct', ((v - min) / (max - min) * 100) + '%');
  }

  function update() {
    var gen = parseFloat(genEl.value), vol = parseFloat(volEl.value);
    fillTrack(genEl); fillTrack(volEl);
    if (!isFinite(gen) || !isFinite(vol)) return;

    var vHeader = gen * 10 / 10010;                       /* volts */
    var vPin2 = vHeader * (vol / 100) * 50 / 60;
    var vSpk = vPin2 * chipGain;
    var gainHs = (vHeader > 0) ? (vSpk / vHeader) : 0;
    var db = gainHs > 0 ? 20 * Math.log(Math.max(gainHs, 1e-12)) / Math.LN10 : NaN;
    var powMw = (vSpk * vSpk) / (2 * 8) * 1000;

    if (out.genOut) out.genOut.textContent = gen.toFixed(2) + ' V';
    if (out.volOut) out.volOut.textContent = Math.round(vol) + ' %';
    if (out.board) out.board.textContent = (vHeader * 1000).toFixed(2) + ' mV';
    if (out.pin) out.pin.textContent = (vPin2 * 1000).toFixed(2) + ' mV';
    if (out.spk) out.spk.textContent = vSpk.toFixed(3) + ' V';
    if (out.gain) out.gain.textContent = gainHs > 0 ? Math.round(gainHs) : '—';
    if (out.db) out.db.textContent = isFinite(db) ? db.toFixed(1) + ' dB' : '—';
    if (out.pow) out.pow.textContent = powMw.toFixed(2) + ' mW';

    var isHand = Math.abs(gen - 1) < 0.03 && Math.abs(vol - 100) < 1 && chipGain === 200;
    if (out.status) {
      out.status.textContent = isHand
        ? 'Lab hand point: 1 V generator, volume fully up, gain cap fitted.'
        : chipGain === 200
          ? 'LM386 gain 200 (10 µF across pins 1–8 fitted).'
          : 'LM386 gain 20 (gain capacitor removed).';
    }

    if (out.story) {
      if (isHand) {
        out.story.innerHTML = '<b>Lab hand point (Table 5).</b> The divider delivers <span class="hi">1.00 mV</span> ' +
          'to the header; the 10 kΩ + 50 kΩ share leaves <span class="hi">0.83 mV</span> at pin 2; ' +
          '×200 gives <span class="hi">0.167 V</span> at the speaker. Header→speaker gain <span class="hi">167 (44.4 dB)</span>; ' +
          'the chip alone is 200 (46.0 dB) from pin 2.';
      } else if (chipGain === 20) {
        out.story.innerHTML = '<b>Without the gain capacitor</b> the LM386 gain falls to 20 and the speaker drops ' +
          'tenfold to <span class="hi">' + vSpk.toFixed(3) + ' V</span>. Fitting the 10 µF across pins 1–8 ' +
          '(stripe on pin 8) is the single easiest ×10 in this milestone.';
      } else if (vol < 100) {
        out.story.innerHTML = 'Volume at <span class="hi">' + Math.round(vol) + ' %</span>: the speaker follows the wiper down to ' +
          '<span class="hi">' + vSpk.toFixed(3) + ' V</span>. In the Table 5 test the control is fully up, ' +
          'so any shortfall there is the first thing to check before blaming the chip.';
      } else {
        out.story.innerHTML = 'Generator <span class="hi">' + gen.toFixed(2) + ' V</span> → <span class="hi">' +
          (vHeader * 1000).toFixed(2) + ' mV</span> at the header → <span class="hi">' + vSpk.toFixed(3) +
          ' V</span> at the speaker. The ×1000 test divider is deliberate: it stands in for the ~1 mV a station gives board 1′.';
      }
    }
  }

  function setChipGain(g) { chipGain = g; update(); }
  function presetHand() { genEl.value = '1'; volEl.value = '100'; chipGain = 200; update(); }

  genEl.addEventListener('input', update);
  volEl.addEventListener('input', update);
  var bHand = $('au_preset_hand'), bNoCap = $('au_preset_nocap');
  if (bHand) bHand.addEventListener('click', presetHand);
  if (bNoCap) bNoCap.addEventListener('click', function () { setChipGain(20); });
  update();
})();
