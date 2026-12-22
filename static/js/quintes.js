/* Cycle des quintes : animation autonome (canvas + Web Audio) pour la page « Son et musique ».
   Se place avec  <div id="quintes"></div>  (page_js = ["js/quintes.js"]). Aucune dépendance.
   Deux cercles synchronisés montrent les mêmes notes, rangées de deux façons :
     - cercle des quintes  : un cran = une quinte (grand saut à l'oreille) ;
     - cercle des hauteurs : un cran = un demi-ton (petit écart à l'oreille), un tour = une octave.
   Deux lectures : enchaîner les quintes (×3/2, puis ÷2 si on dépasse l'octave) ou jouer du grave à l'aigu. */
(function () {
  'use strict';
  function init() {
    var root = document.getElementById('quintes'); if (!root) return;
    var TAU = Math.PI * 2, F0 = 349.23; // Fa3
    var NAMES = ['Fa', 'Do', 'Sol', 'Ré', 'La', 'Mi', 'Si', 'Fa♯', 'Do♯', 'Sol♯', 'Ré♯', 'La♯', 'Mi♯'];
    var COL = { penta: '#ffd166', dia: '#38f0c4', chro: '#a794ff', comma: '#ff6fb5', ink: '#eef1ff', mut: '#a9b2d6', blue: '#5cc8ff' };
    // rapports pythagoriciens : 3^k / 2^m ramené dans [1, 2[
    var NODE = (function () { var a = [], k, num = 1, den = 1; for (k = 0; k <= 12; k++) { if (k) { num *= 3; while (num / den >= 2) den *= 2; } a.push({ num: num, den: den, r: num / den, tour: Math.log(num / den) / Math.LN2 }); } return a; })();
    function grp(k) { return k < 5 ? 'penta' : k < 7 ? 'dia' : k < 12 ? 'chro' : 'comma'; }
    function fmtFr(v, d) { return v.toFixed(d).replace('.', ','); }
    function frac(a, b) { return b === 1 ? String(a) : a + '/' + b; }
    function nom(k) { return '<b style="color:' + COL[grp(k)] + '">' + NAMES[k] + '</b>'; }

    // n : nombre de quintes empilées ; run : lecture en cours ; mv : déplacement en cours
    var n = 0, run = null, sound = true, mv = repos(0);
    function repos(k) { return { kind: '', from: k, to: k, t: 9, dep: 0, arr: 0, fold: 0, fin: 0 }; }

    root.className = 'qt';
    root.innerHTML =
      '<div class="qt-duo">' +
      '<div class="qt-fig"><div class="qt-leg"><b>Cercle des quintes</b>rangement par ordre de construction</div><canvas class="qt-cv" role="img" aria-label="Notes rangées de quinte en quinte"></canvas></div>' +
      '<div class="qt-fig"><div class="qt-leg"><b>Cercle des hauteurs</b>rangement du grave à l’aigu</div><canvas class="qt-cv" role="img" aria-label="Notes rangées par hauteur"></canvas></div></div>' +
      '<div class="qt-msg"></div><div class="qt-row qt-a"></div><div class="qt-row qt-b"></div>' +
      '<label class="qt-sl"><span>nombre de quintes</span><input type="range" min="0" max="12" step="1" value="0"><output>0</output></label>' +
      '<details class="qt-det"><summary>Rapports de fréquences</summary><table class="qt-tab"><thead><tr><th>quintes</th><th>note</th><th>rapport f / f<sub>Fa</sub></th><th>valeur</th></tr></thead><tbody></tbody></table></details>';
    var cvs = root.querySelectorAll('canvas'), msg = root.querySelector('.qt-msg'), tb = root.querySelector('tbody'), sl = root.querySelector('input'), out = root.querySelector('output');
    function mk(row, cls, text, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.addEventListener('click', fn); root.querySelector(row).appendChild(b); return b; }
    var LQ = '▶ Enchaîner les quintes', LH = '▶ Jouer du grave à l’aigu';
    var bq = mk('.qt-a', 'main', LQ, function () { if (run && run.kind === 'q') stop(); else playQ(); });
    var bh = mk('.qt-a', 'main haut', LH, function () { if (run && run.kind === 'h') stop(); else playH(); });
    mk('.qt-a', '', '＋ Une quinte', function () { stop(); if (n >= 12) go(0); else quinte(true); });
    mk('.qt-b', 'g-penta', '5 notes : pentatonique', function () { go(4); });
    mk('.qt-b', 'g-dia', '7 notes : diatonique', function () { go(6); });
    mk('.qt-b', 'g-chro', '12 notes : chromatique', function () { go(11); });
    mk('.qt-b', '', '↺ Recommencer', function () { go(0); });
    var bsn = mk('.qt-a', 'on', '🔊 Son', function () { sound = !sound; bsn.classList.toggle('on', sound); bsn.textContent = sound ? '🔊 Son' : '🔇 Son'; if (!sound) hush(); });

    // ------------------------------------------------------------ son
    var ctx = null, outG = null, bus = null;
    function audio() { if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); outG = ctx.createGain(); outG.gain.value = .3; var cp = ctx.createDynamicsCompressor(); outG.connect(cp); cp.connect(ctx.destination); } if (ctx.state === 'suspended') ctx.resume(); if (!bus) { bus = ctx.createGain(); bus.connect(outG); } return ctx; }
    function hush() { if (bus) { bus.gain.setTargetAtTime(0, ctx.currentTime, .02); bus = null; } }
    function note(r, at, dur) {
      if (!sound) return; var c = audio(); if (!c) return; var t = (at || 0) + c.currentTime + .01, e = c.createGain(); e.connect(bus);
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + .01); e.gain.exponentialRampToValueAtTime(.001, t + dur);
      [1, .4, .18, .08].forEach(function (a, i) { var o = c.createOscillator(), ga = c.createGain(); o.frequency.value = F0 * r * (i + 1); ga.gain.value = a / 1.7; o.connect(ga); ga.connect(e); o.start(t); o.stop(t + dur + .05); });
    }

    // ------------------------------------------------------------ lectures
    function labels() { bq.textContent = run && run.kind === 'q' ? '⏸ Pause' : LQ; bh.textContent = run && run.kind === 'h' ? '■ Arrêter' : LH; }
    function stop() { run = null; hush(); mv = repos(n); labels(); }
    function go(k) { stop(); n = k; mv = repos(n); sync(); }
    // une quinte de plus : ×3/2, puis ÷2 si la note sort de l'octave. avecDepart : on réentend d'abord la note de départ
    function quinte(avecDepart) {
      var a = NODE[n], raw = a.r * 1.5, d = avecDepart ? .5 : 0; n++;
      mv = { kind: 'q', from: n - 1, to: n, t: 0, dep: d, arr: d + .4, fold: raw >= 2 ? d + 1 : 0, fin: d + 1.6 };
      if (avecDepart) note(a.r, 0, .6);
      note(raw, d + .3, raw >= 2 ? .75 : 1.2); if (raw >= 2) note(raw / 2, d + 1, 1);
      sync();
    }
    function playQ() { stop(); if (n >= 12) n = 0; run = { kind: 'q' }; mv = repos(n); mv.t = 0; mv.fin = .8; note(NODE[n].r, 0, .9); labels(); sync(); }
    function playH() {
      stop(); if (n < 2) n = 4; var l = []; for (var k = 0; k <= Math.min(n, 11); k++) l.push(k);
      l.sort(function (x, y) { return NODE[x].r - NODE[y].r; }); l.push(0); run = { kind: 'h', l: l, i: 0 }; labels(); pasH();
    }
    function pasH() {
      var i = run.i, k = run.l[i], oct = i === run.l.length - 1; note(oct ? 2 : NODE[k].r, 0, oct ? 1.3 : .9);
      mv = { kind: 'h', from: i ? run.l[i - 1] : k, to: k, oct: oct, t: 0, dep: 0, arr: i ? .16 : 0, fold: 0, fin: oct ? 1.3 : .62 }; sync();
    }
    function suite() { if (!run) return; if (run.kind === 'q') { if (n >= 12) { run = null; labels(); } else quinte(false); } else if (++run.i < run.l.length) pasH(); else { run = null; mv = repos(n); labels(); sync(); } }
    sl.addEventListener('input', function () { go(+sl.value); note(NODE[n].r, 0, 1); });

    // ------------------------------------------------------------ textes
    function sync() {
      sl.value = n; out.textContent = n;
      var rows = ''; for (var k = 0; k <= 12; k++) { var nd = NODE[k]; rows += '<tr class="' + (k === mv.to ? 'cur ' : '') + (k > n ? 'non ' : '') + 'g-' + grp(k) + '"><td>' + k + '</td><td>' + NAMES[k] + '</td><td>' + frac(nd.num, nd.den) + '</td><td>' + fmtFr(nd.r, 4) + '</td></tr>'; }
      tb.innerHTML = rows; msg.innerHTML = '<p>' + pas() + '</p><p>' + etape() + '</p>';
    }
    function pas() {
      if (mv.kind === 'h') {
        if (mv.from === mv.to && !mv.oct) return 'Départ : ' + nom(0) + '. On joue les notes <b>du grave à l’aigu</b>.';
        var e = Math.round(12 * ((mv.oct ? 1 : NODE[mv.to].tour) - NODE[mv.from].tour)), q = Math.abs(mv.to - mv.from);
        return nom(mv.from) + ' → ' + nom(mv.to) + (mv.oct ? ' (à l’octave)' : '') + ' : on monte de <b>' + (e === 1 ? 'un demi-ton' : e === 2 ? 'un ton' : e === 3 ? 'un ton et demi' : e + ' demi-tons') + '</b>. Notes <b>voisines</b> sur le cercle des hauteurs, mais séparées de <b>' + q + ' quinte' + (q > 1 ? 's' : '') + '</b>.';
      }
      if (!n) return 'Départ : ' + nom(0) + '. Monter d’une quinte, c’est multiplier la fréquence par <b>3/2</b>.';
      var a = NODE[n - 1], b = NODE[n], f = a.r * 1.5 >= 2, gr = n > 7;
      return nom(n - 1) + ' → ' + nom(n) + ' : <b>un seul cran</b> sur le cercle des quintes, mais un <b>grand saut</b> à l’oreille (× 3/2). ' + (f ? 'On dépasse l’octave' + (gr ? '' : ' (' + frac(a.num * 3, a.den * 2) + ' &gt; 2)') + ' : on <b>divise par 2</b> et on entend la même note une octave plus bas' + (gr ? '.' : ' (' + frac(b.num, b.den) + ').') : 'On reste dans l’octave' + (gr ? '.' : ' (' + frac(b.num, b.den) + ').'));
    }
    function etape() {
      if (n === 4) return '5 notes : la <b>gamme pentatonique</b>.';
      if (n === 6) return '7 notes : la <b>gamme diatonique</b> (les touches blanches du piano).';
      if (n === 11) return '12 notes : la <b>gamme chromatique</b> (toutes les touches du piano). Encore une quinte pour « boucler »…';
      if (n === 12) return 'Le cycle <b>ne se referme pas</b> : 12 quintes dépassent un peu 7 octaves (3<sup>12</sup>/2<sup>19</sup> ≈ 1,0136). Cet écart est le <b>comma pythagoricien</b>, environ un quart de demi-ton.';
      return n ? (n + 1) + ' notes construites.' : '';
    }

    // ------------------------------------------------------------ dessin
    var S0 = 400, C = S0 / 2, R = 126, g;
    function fit(cv) { var w = Math.max(240, Math.min(400, cv.parentElement.clientWidth)), d = window.devicePixelRatio || 1; if (cv.width !== Math.round(w * d)) { cv.style.width = cv.style.height = w + 'px'; cv.width = cv.height = Math.round(w * d); } g = cv.getContext('2d'); g.setTransform(cv.width / S0, 0, 0, cv.height / S0, 0, 0); g.clearRect(0, 0, S0, S0); }
    function ang(k, h) { return -TAU / 4 + TAU * (h ? NODE[k].tour : k / 12); }
    function text(s, x, y, col, size, w) { g.font = (w || 600) + ' ' + size + 'px Outfit, sans-serif'; g.fillStyle = col; g.textAlign = 'center'; g.fillText(s, x, y); }
    function cercle(x, y, r, col, lw) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); }
    function fleche(r, a0, da, col, lw, tete) {
      if (Math.abs(da) < .02) return; var s = da > 0 ? 1 : -1, a1 = a0 + da, x = C + r * Math.cos(a1), y = C + r * Math.sin(a1), tg = a1 + s * TAU / 4;
      g.strokeStyle = g.fillStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.arc(C, C, r, a0, a1, da < 0); g.stroke();
      if (tete) { g.beginPath(); g.moveTo(x + 10 * Math.cos(tg), y + 10 * Math.sin(tg)); g.lineTo(x + 8 * Math.cos(tg + 2.2), y + 8 * Math.sin(tg + 2.2)); g.lineTo(x + 8 * Math.cos(tg - 2.2), y + 8 * Math.sin(tg - 2.2)); g.fill(); }
    }
    function dessine(h) {
      fit(cvs[h ? 1 : 0]); var k, a, u = mv.arr > mv.dep ? Math.max(0, Math.min(1, (mv.t - mv.dep) / (mv.arr - mv.dep))) : 1; u = u * u * (3 - 2 * u);
      cercle(C, C, R, 'rgba(255,255,255,.2)', 1.5);
      for (k = 0; k < 12; k++) { a = -TAU / 4 + k * TAU / 12; g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(C + (R - 7) * Math.cos(a), C + (R - 7) * Math.sin(a)); g.lineTo(C + (R + 7) * Math.cos(a), C + (R + 7) * Math.sin(a)); g.stroke(); }
      if (h && n === 12 && u === 1) { g.strokeStyle = COL.comma; g.lineWidth = 8; g.lineCap = 'butt'; g.beginPath(); g.arc(C, C, R + 27, ang(0, 1), ang(12, 1)); g.stroke(); text('comma', C + 62, C - R - 14, COL.comma, 14, 800); }
      // notes ; la 12e quinte (Mi♯) retombe à côté du Fa : elle est dessinée à l'intérieur du cercle
      var hot = u >= 1 ? mv.to : u <= 0 ? mv.from : -1;
      for (k = 0; k <= n; k++) {
        var al = mv.kind === 'q' && k === n ? u : 1; if (al <= 0) continue; a = ang(k, h); var rr = k === 12 ? R - 44 : R, x = C + rr * Math.cos(a), y = C + rr * Math.sin(a), col = COL[grp(k)];
        g.globalAlpha = al; g.save(); g.shadowColor = col; g.shadowBlur = k === hot ? 34 : 12; g.fillStyle = col; g.beginPath(); g.arc(x, y, k === hot ? 23 : 19, 0, TAU); g.fill(); g.restore();
        text(NAMES[k], x, y + 5, '#06102a', NAMES[k].length > 3 ? 13.5 : 15, 800); if (k === hot) cercle(x, y, 25.5, '#fff', 2.5); g.globalAlpha = 1;
      }
      // trajet de la note précédente à la note jouée, à l'extérieur du cercle
      if (mv.kind && (mv.from !== mv.to)) {
        var da = mv.kind === 'q' ? TAU * (h ? Math.log(1.5) / Math.LN2 : 1 / 12) : h ? TAU * ((mv.oct ? 1 : NODE[mv.to].tour) - NODE[mv.from].tour) : TAU * (mv.to - mv.from) / 12;
        fleche(R + 38, ang(mv.from, h), da * u, COL.blue, 4, u > .3);
      }
      if (h && mv.kind === 'q' && mv.fold && u === 1) { g.globalAlpha = mv.t >= mv.fold ? 1 : .55; text(mv.t >= mv.fold ? '÷ 2 : une octave plus bas' : 'octave dépassée', C, 18, COL.penta, 15, 800); g.globalAlpha = 1; }
      var L = h ? ['1 cran = 1 demi-ton', 'petit écart à l’oreille', '1 tour = 1 octave'] : ['1 cran = 1 quinte', 'grand saut à l’oreille', ''];
      text(L[0], C, C - 4, COL.ink, 16, 800); text(L[1], C, C + 17, COL.mut, 14, 600); text(L[2], C, C + 36, COL.mut, 13, 500);
    }
    var tPrev = 0;
    function frame(ms) {
      requestAnimationFrame(frame); var dt = Math.min(.1, (ms - tPrev) / 1000); tPrev = ms; if (!cvs[0].offsetParent) return;
      mv.t += dt; if (run && mv.t >= mv.fin) suite();
      dessine(0); dessine(1);
    }
    sync(); requestAnimationFrame(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
