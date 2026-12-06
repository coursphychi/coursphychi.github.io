/* Cycle des quintes : animation autonome (canvas + Web Audio) pour la page « Son et musique ».
   Se place avec  <div id="quintes"></div>  (page_js = ["js/quintes.js"]). Aucune dépendance. */
(function () {
  'use strict';
  function init() {
    var root = document.getElementById('quintes'); if (!root) return;
    var TAU = Math.PI * 2, F0 = 349.23; // Fa3
    var NAMES = ['Fa', 'Do', 'Sol', 'Ré', 'La', 'Mi', 'Si', 'Fa♯', 'Do♯', 'Sol♯', 'Ré♯', 'La♯', 'Mi♯'];
    var COL = { penta: '#ffd166', dia: '#38f0c4', chro: '#a794ff', comma: '#ff6fb5', ink: '#eef1ff', mut: '#a9b2d6', blue: '#5cc8ff' };
    // rapports pythagoriciens : 3^k / 2^m ramené dans [1, 2[
    var NODE = (function () { var a = [], k, num = 1, den = 1; for (k = 0; k <= 12; k++) { if (k) { num *= 3; while (num / den >= 2) den *= 2; } a.push({ k: k, num: num, den: den, r: num / den, cents: 1200 * Math.log(num / den) / Math.LN2 }); } return a; })();
    function grp(k) { return k < 5 ? 'penta' : k < 7 ? 'dia' : k < 12 ? 'chro' : 'comma'; }
    function fmtFr(v, d) { return v.toFixed(d).replace('.', ','); }

    var state = { n: 0, view: 'quintes', anim: 1, auto: false, sound: true, lastAuto: 0 };
    root.className = 'qt';
    root.innerHTML = '<div class="qt-wrap"><canvas class="qt-cv"></canvas><div class="qt-side"><div class="qt-row" id="qt-views"></div><div class="qt-row" id="qt-btns"></div><div class="qt-row" id="qt-quick"></div><label class="qt-sl"><span>nombre de quintes</span><input type="range" min="0" max="12" step="1" value="0"><output>0</output></label><div class="qt-msg"></div><table class="qt-tab"><thead><tr><th>#</th><th>note</th><th>rapport</th><th>valeur</th></tr></thead><tbody></tbody></table></div></div>';
    var cv = root.querySelector('canvas'), g = cv.getContext('2d'), msg = root.querySelector('.qt-msg'), tb = root.querySelector('tbody');
    var sl = root.querySelector('input'), out = root.querySelector('output');
    function mk(parent, cls, text, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.addEventListener('click', fn); document.getElementById(parent) ? document.getElementById(parent).appendChild(b) : root.querySelector('#' + parent).appendChild(b); return b; }
    var vq = mk('qt-views', 'qt-chip on', 'Cercle des quintes', function () { setView('quintes'); });
    var vh = mk('qt-views', 'qt-chip', 'Cercle des hauteurs', function () { setView('hauteurs'); });
    function setView(v) { state.view = v; vq.classList.toggle('on', v === 'quintes'); vh.classList.toggle('on', v === 'hauteurs'); }
    mk('qt-btns', 'qt-btn main', '＋ Quinte suivante', function () { step(); });
    var bauto = mk('qt-btns', 'qt-btn', '▶ Lecture automatique', function () { state.auto = !state.auto; bauto.textContent = state.auto ? '⏸ Pause' : '▶ Lecture automatique'; if (state.auto && state.n >= 12) go(0); state.lastAuto = 0; });
    mk('qt-btns', 'qt-btn', '↺ Recommencer', function () { state.auto = false; bauto.textContent = '▶ Lecture automatique'; go(0); });
    var bsn = mk('qt-btns', 'qt-btn on', '🔊 Son', function () { state.sound = !state.sound; bsn.classList.toggle('on', state.sound); });
    mk('qt-quick', 'qt-chip', '5 : pentatonique', function () { go(4); });
    mk('qt-quick', 'qt-chip', '7 : diatonique', function () { go(6); });
    mk('qt-quick', 'qt-chip', '12 : chromatique', function () { go(11); });
    mk('qt-quick', 'qt-chip', '♪ Jouer la gamme', function () { playScale(); });

    // ------------------------------------------------------------ son
    var ctx = null, outG = null;
    function audio() { if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); outG = ctx.createGain(); outG.gain.value = .3; var cp = ctx.createDynamicsCompressor(); outG.connect(cp); cp.connect(ctx.destination); } if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    function note(f, at, dur) {
      var c = audio(); if (!c) return; var t = (at || 0) + c.currentTime, e = c.createGain(); e.connect(outG);
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + .01); e.gain.exponentialRampToValueAtTime(.001, t + (dur || 1.1));
      [1, .4, .18, .08].forEach(function (a, i) { var o = c.createOscillator(), ga = c.createGain(); o.frequency.value = f * (i + 1); ga.gain.value = a / 1.7; o.connect(ga); ga.connect(e); o.start(t); o.stop(t + (dur || 1.1) + .05); });
    }
    function playScale() { var ks = []; for (var k = 0; k <= state.n && k < 12; k++) ks.push(NODE[k]); ks.sort(function (a, b) { return a.r - b.r; }); ks.forEach(function (nd, i) { note(F0 * nd.r, i * .42, .9); }); note(F0 * 2, ks.length * .42, 1.2); }

    // ------------------------------------------------------------ état
    function go(n) { state.n = Math.max(0, Math.min(12, n)); state.anim = 1; sync(); if (state.sound && state.n > 0 && !state.auto) note(F0 * NODE[state.n].r); }
    function step() { if (state.n >= 12) { go(0); return; } state.n++; state.anim = 0; sync(); if (state.sound) note(F0 * NODE[state.n].r); }
    sl.addEventListener('input', function () { go(+sl.value); });
    function sync() {
      sl.value = state.n; out.textContent = state.n;
      var rows = ''; for (var k = 0; k <= state.n; k++) { var nd = NODE[k]; rows += '<tr class="' + (k === state.n ? 'cur ' : '') + 'g-' + grp(k) + '"><td>' + k + '</td><td>' + NAMES[k] + '</td><td>' + (k ? nd.num + ' / ' + nd.den : '1') + '</td><td>' + fmtFr(nd.r, 4) + '</td></tr>'; }
      tb.innerHTML = rows;
      var n = state.n, m;
      if (n === 0) m = 'Point de départ : un <b>Fa</b>. On monte d’une <b>quinte</b> : on multiplie la fréquence par <b>3/2</b> ; si on sort de l’octave, on divise par 2.';
      else if (n < 4) m = 'Quinte n° ' + n + ' : <b>' + NAMES[n] + '</b>, rapport <b>' + NODE[n].num + '/' + NODE[n].den + '</b> = ' + fmtFr(NODE[n].r, 3) + '.';
      else if (n === 4) m = '5 notes : la <b>gamme pentatonique</b> (Fa, Do, Sol, Ré, La).';
      else if (n === 6) m = '7 notes : la <b>gamme diatonique</b> (touches blanches du piano) : 5 tons et 2 demi-tons.';
      else if (n === 11) m = '12 notes : la <b>gamme chromatique</b> (toutes les touches du piano). Encore une quinte pour « boucler »…';
      else if (n === 12) m = 'La 12<sup>e</sup> quinte retombe presque sur le Fa de départ, mais pas exactement : 3<sup>12</sup>/2<sup>19</sup> ≈ 1,0136. L’écart est le <b>comma pythagoricien</b> (≈ 23,5 cents). Le cycle ne se referme pas.';
      else m = 'Quinte n° ' + n + ' : <b>' + NAMES[n] + '</b>, rapport ' + NODE[n].num + '/' + NODE[n].den + '.';
      msg.innerHTML = m;
    }

    // ------------------------------------------------------------ dessin
    var S0 = 520, dpr = 1;
    function fit() { var w = Math.min(520, cv.parentElement.clientWidth * (window.innerWidth > 820 ? .55 : 1)); w = Math.max(280, w); dpr = window.devicePixelRatio || 1; if (cv.width !== Math.round(w * dpr)) { cv.style.width = w + 'px'; cv.style.height = w + 'px'; cv.width = cv.height = Math.round(w * dpr); } g.setTransform(cv.width / S0, 0, 0, cv.height / S0, 0, 0); }
    function ang(i, mode) { return mode === 'quintes' ? -Math.PI / 2 + i * TAU / 12 : -Math.PI / 2 + TAU * Math.log(NODE[i].r) / Math.LN2; }
    function text(s, x, y, col, size, al, w) { g.font = (w || 600) + ' ' + size + 'px Outfit, sans-serif'; g.fillStyle = col; g.textAlign = al || 'center'; g.fillText(s, x, y); }
    function dot(x, y, r, col) { g.save(); g.shadowColor = col; g.shadowBlur = r * 1.4; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
    function arc(cx, cy, R, a0, a1, col, lw, head) {
      g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, R, a0, a1, false); g.stroke();
      if (head) { var x = cx + R * Math.cos(a1), y = cy + R * Math.sin(a1), tg = a1 + Math.PI / 2; g.fillStyle = col; g.beginPath(); g.moveTo(x + 8 * Math.cos(tg), y + 8 * Math.sin(tg)); g.lineTo(x + 6 * Math.cos(tg + 2.5), y + 6 * Math.sin(tg + 2.5)); g.lineTo(x + 6 * Math.cos(tg - 2.5), y + 6 * Math.sin(tg - 2.5)); g.fill(); }
      g.restore();
    }
    var tPrev = 0;
    function frame(ms) {
      requestAnimationFrame(frame); var dt = Math.min(.1, (ms - tPrev) / 1000); tPrev = ms; if (!cv.offsetParent) return;
      if (state.anim < 1) state.anim = Math.min(1, state.anim + dt / .7);
      if (state.auto && state.anim >= 1) { state.lastAuto += dt; if (state.lastAuto > .55) { state.lastAuto = 0; if (state.n >= 12) { state.auto = false; bauto.textContent = '▶ Lecture automatique'; } else step(); } }
      fit(); g.clearRect(0, 0, S0, S0);
      var cx = S0 / 2, cy = S0 / 2, R = 170, mode = state.view, n = state.n, k, i;
      g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
      if (mode === 'hauteurs') { for (i = 0; i < 12; i++) { var a = -Math.PI / 2 + i * TAU / 12; g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx + (R - 9) * Math.cos(a), cy + (R - 9) * Math.sin(a)); g.lineTo(cx + (R + 9) * Math.cos(a), cy + (R + 9) * Math.sin(a)); g.stroke(); } }
      // flèches (quinte k-1 -> k)
      for (k = 1; k <= n; k++) {
        var f = k === n ? state.anim : 1, a0 = ang(k - 1, mode), a1 = ang(k, mode);
        if (mode === 'quintes') arc(cx, cy, R, a0 + .24, a0 + .24 + (a1 - a0 - .48) * f, grp(k) === 'comma' ? COL.comma : COL.blue, 2.4, f >= 1);
        else { var p0 = [cx + R * Math.cos(a0), cy + R * Math.sin(a0)], p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)]; g.strokeStyle = k === n ? 'rgba(92,200,255,.85)' : 'rgba(92,200,255,.35)'; g.lineWidth = k === n ? 2.4 : 1.3; g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p0[0] + (p1[0] - p0[0]) * f, p0[1] + (p1[1] - p0[1]) * f); g.stroke(); }
      }
      // comma (cercle des hauteurs)
      if (mode === 'hauteurs' && n === 12) { var c0 = ang(0, mode), c1 = ang(12, mode); g.save(); g.strokeStyle = COL.comma; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, R + 16, c0, c1, false); g.stroke(); g.restore(); var am = (c0 + c1) / 2; text('comma', cx + (R + 42) * Math.cos(am), cy + (R + 42) * Math.sin(am) + 4, COL.comma, 14, 'center', 800); }
      // notes
      for (k = 0; k <= n; k++) {
        var al = k === n ? state.anim : 1; if (al <= 0) continue; var a2 = ang(k, mode), col = COL[grp(k)];
        var rr = mode === 'quintes' ? 21 : 13, off = (mode === 'quintes' && k === 12) ? 0 : 0, px = cx + R * Math.cos(a2), py = cy + R * Math.sin(a2);
        g.globalAlpha = al; if (mode === 'quintes' && k === 12) { px = cx + (R + 0) * Math.cos(a2); py = cy + R * Math.sin(a2); }
        if (!(mode === 'quintes' && k === 12)) dot(px, py, rr * (.6 + .4 * al), col);
        else { g.strokeStyle = COL.comma; g.lineWidth = 3; g.setLineDash([4, 4]); g.beginPath(); g.arc(px, py, 27, 0, TAU); g.stroke(); g.setLineDash([]); }
        if (mode === 'quintes') { if (k < 12) text(NAMES[k], px, py + 5, '#06102a', 14, 'center', 800); text(k < 12 ? (k ? NODE[k].num + '/' + NODE[k].den : '1') : '531441/524288 ≈ 1', cx + (R + (k === 12 ? 52 : 46)) * Math.cos(a2) + (k === 12 ? 36 : 0), cy + (R + (k === 12 ? 52 : 46)) * Math.sin(a2) + 4, k === 12 ? COL.comma : COL.mut, k >= 8 && k < 12 ? 10 : 11, 'center', 600); if (k === 12) text('Mi♯', cx + (R - 34) * Math.cos(a2), cy + (R - 34) * Math.sin(a2) + 4, COL.comma, 13, 'center', 800); }
        else { var lr = R - 30 - (k === 12 ? 16 : 0); text(NAMES[k], cx + lr * Math.cos(a2), cy + lr * Math.sin(a2) + 4, col, 13, 'center', 800); }
        g.globalAlpha = 1;
      }
      // centre
      var ln = mode === 'quintes' ? ['Cercle des quintes', 'chaque pas : × 3/2', '(÷ 2 pour rester dans l’octave)'] : ['Cercle des hauteurs', 'angle = 360° × log₂(f / f₀)', 'octave = tour complet'];
      text(ln[0], cx, cy - 18, COL.ink, 16, 'center', 800); text(ln[1], cx, cy + 6, COL.mut, 13, 'center', 600); text(ln[2], cx, cy + 24, COL.mut, 12, 'center', 500);
      if (n >= 12 && mode === 'hauteurs') text('12 quintes = 7 octaves + comma', cx, cy + 52, COL.comma, 13, 'center', 800);
      if (mode === 'hauteurs') text('graduations : 12 demi-tons égaux', cx, S0 - 12, COL.mut, 11, 'center', 500);
    }
    sync(); requestAnimationFrame(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
