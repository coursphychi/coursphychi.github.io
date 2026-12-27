/* ==================================================================
   tspe-labs.js — animations complémentaires des cours de terminale
   Une animation = un bloc <div class="nt-lab" data-tl="lab-xxx"> (raccourci Hugo « anim ») et une définition def('lab-xxx', {…}) ci-dessous :
     r    : réglages — curseur { k, nom, min, max, pas, v, f } ; choix { k, choix: [[valeur, texte], …], v }
     b    : boutons  — { k, nom, fn }          sortie(p) : valeurs affichées (HTML)     msg(p) : phrase de commentaire (HTML)
     dessin(c, w, h, p, t) : tracé dans le canvas ; t : temps en secondes (si anime: true)
   ================================================================== */
(function () {
  'use strict';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var N = '#1E293B', G = '#64748B', GC = '#CBD5E1', B = '#2A6BC4', R = '#E11D48', V = '#059669', O = '#D97706', P = '#7C3AED', T = '#0E7490', M = '#DB2777';
  var defs = {};
  function def(id, d) { defs[id] = d; }
  /* --- écriture des nombres --- */
  function sig(x, n) {   /* n chiffres significatifs, écriture française, puissance de 10 si besoin */
    if (!isFinite(x)) { return '∞'; } if (x === 0) { return '0'; } n = n || 2; var a = Math.abs(x), e = Math.floor(Math.log10(a));
    if (+(a / Math.pow(10, e)).toFixed(n - 1) >= 10) { e++; }
    if (e >= 5 || e < -2) { return (x / Math.pow(10, e)).toFixed(n - 1).replace('.', ',').replace('-', '\u2212') + '\u00a0×\u00a010<sup>' + String(e).replace('-', '\u2212') + '</sup>'; }
    var d = Math.max(0, n - 1 - e), s = (+x.toPrecision(Math.max(n, e + 1 > n ? n : n))).toFixed(d); s = s.split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); return s.join(',').replace('-', '\u2212');
  }
  function fx(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var I = function (s) { return '<i>' + s + '</i>'; };
  /* --- dessin --- */
  function txt(c, s, x, y, col, px, al, gras) { c.save(); c.font = (gras ? '700 ' : '') + (px || 13) + 'px system-ui, sans-serif'; c.textAlign = al || 'left'; c.lineJoin = 'round'; c.lineWidth = 4; c.strokeStyle = 'rgba(248,250,252,.95)'; c.strokeText(s, x, y); c.fillStyle = col || N; c.fillText(s, x, y); c.restore(); }
  function seg(c, a, b, x, y, col, l, d) { c.save(); c.strokeStyle = col || N; c.lineWidth = l || 1.5; if (d) { c.setLineDash(d); } c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); c.restore(); }
  function fleche(c, a, b, x, y, col, l) { var A = Math.atan2(y - b, x - a), L = Math.hypot(x - a, y - b), t = Math.min(11, L * 0.6); if (L < 1.5) { return; } c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = l || 3; c.beginPath(); c.moveTo(a, b); c.lineTo(x - t * 0.8 * Math.cos(A), y - t * 0.8 * Math.sin(A)); c.stroke(); c.beginPath(); c.moveTo(x, y); c.lineTo(x - t * Math.cos(A - 0.42), y - t * Math.sin(A - 0.42)); c.lineTo(x - t * Math.cos(A + 0.42), y - t * Math.sin(A + 0.42)); c.closePath(); c.fill(); c.restore(); }
  function rond(c, x, y, r, col, bord) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); if (bord) { c.strokeStyle = bord; c.lineWidth = 1.5; c.stroke(); } }
  function boite(c, x, y, w, h, r, col, bord) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); if (col) { c.fillStyle = col; c.fill(); } if (bord) { c.strokeStyle = bord; c.lineWidth = 1.5; c.stroke(); } }
  /* repère : renvoie les fonctions de conversion ; gx, gy : [valeur, texte] des graduations */
  function repere(c, x, y, w, h, xm, xM, ym, yM, gx, gy, nx, ny) {
    var X = function (v) { return x + (v - xm) / (xM - xm) * w; }, Y = function (v) { return y + h - (v - ym) / (yM - ym) * h; };
    gx.forEach(function (g) { seg(c, X(g[0]), y, X(g[0]), y + h, '#E8EDF4', 1); txt(c, g[1], X(g[0]), y + h + 16, G, 11.5, 'center'); });
    gy.forEach(function (g) { seg(c, x, Y(g[0]), x + w, Y(g[0]), '#E8EDF4', 1); txt(c, g[1], x - 6, Y(g[0]) + 4, G, 11.5, 'right'); });
    seg(c, x, y + h, x + w + 8, y + h, N, 1.6); seg(c, x, y + h, x, y - 8, N, 1.6);
    if (nx) { txt(c, nx, x + w, y + h + 32, N, 12.5, 'right', 1); } if (ny) { txt(c, ny, x + 6, y - 4, N, 12.5, 'left', 1); }
    return { X: X, Y: Y, courbe: function (f, col, l, d, a, b) { a = a === undefined ? xm : a; b = b === undefined ? xM : b; c.save(); c.beginPath(); c.rect(x - 1, y - 2, w + 3, h + 4); c.clip(); c.strokeStyle = col; c.lineWidth = l || 2.5; if (d) { c.setLineDash(d); } c.beginPath(); for (var i = 0; i <= 240; i++) { var u = a + (b - a) * i / 240, v = Y(f(u)); if (i) { c.lineTo(X(u), v); } else { c.moveTo(X(u), v); } } c.stroke(); c.restore(); } };
  }
  function el(t, cl, h) { var e = document.createElement(t); if (cl) { e.className = cl; } if (h) { e.innerHTML = h; } return e; }

  /* --- construction et boucle --- */
  function monter(root, d) {
    var corps = root.querySelector('.tl-corps'), msg = root.querySelector('.nt-msg'), p = {}, cv = el('canvas', 'tl' + (d.glisser ? ' tl-drag nt-drag' : '')), lire, maj = [], t = 0, dernier = null, vis = false, pause = false, dims = null;
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', root.querySelector('.nt-lab-title').textContent + '. ' + (d.alt || ''));
    corps.appendChild(cv);
    var rs = el('div', 'nt-ctrls'), sg = [];
    (d.r || []).forEach(function (r) {
      p[r.k] = r.v;
      if (r.cache) { return; }
      if (r.choix) {
        var bx = el('div', 'nt-seg'); bx.style.justifyContent = 'center'; bx.style.margin = '0.7em 0 0.2em';
        r.choix.forEach(function (o) { var l = el('label'), i = el('input'); i.type = 'radio'; i.name = root.id + '-' + r.k; i.value = o[0]; i.checked = o[0] === r.v; l.appendChild(i); l.appendChild(el('span', '', o[1])); bx.appendChild(l); i.addEventListener('change', function () { p[r.k] = o[0]; if (r.fn) { r.fn(p, o[0]); } t = d.remise ? 0 : t; tout(); }); maj.push(function () { i.checked = p[r.k] === o[0]; }); });
        sg.push(bx); return;
      }
      var L = el('label', 'nt-ctrl', r.nom + '&nbsp;: '), v = el('b'), i = el('input'); i.type = 'range'; i.min = r.min; i.max = r.max; i.step = r.pas; i.value = r.v; L.appendChild(v); L.appendChild(i); rs.appendChild(L);
      i.addEventListener('input', function () { p[r.k] = +i.value; if (r.fn) { r.fn(p, p[r.k]); } if (d.remise && !r.libre) { t = 0; } tout(); });
      maj.push(function () { i.value = p[r.k]; v.innerHTML = r.f ? r.f(p[r.k]) : p[r.k]; });
    });
    sg.forEach(function (s) { corps.appendChild(s); }); if (rs.children.length) { corps.appendChild(rs); }
    if (d.sortie) { lire = el('div', 'nt-read'); lire.setAttribute('aria-live', 'off'); corps.appendChild(lire); }
    if (d.b || d.anime) {
      var bs = el('div', 'nt-btns');
      (d.b || []).forEach(function (b) { var x = el('button', 'nt-btn', b.nom); x.type = 'button'; x.addEventListener('click', function () { var r = b.fn(p); if (r === 0) { t = 0; } if (b.bascule) { x.setAttribute('aria-pressed', p[b.bascule] ? 'true' : 'false'); } tout(); }); bs.appendChild(x); });
      if (d.anime) { var mv = '<i class="fa-solid fa-play"></i>&nbsp; ' + (d.arret || 'Reprendre'), pz = el('button', 'nt-btn', '<i class="fa-solid fa-pause"></i>&nbsp; Pause'); if (d.arret) { pause = true; pz.innerHTML = mv; } pz.type = 'button'; pz.addEventListener('click', function () { pause = !pause; pz.innerHTML = pause ? mv : '<i class="fa-solid fa-pause"></i>&nbsp; Pause'; dernier = null; if (!pause) { boucle(); } }); bs.appendChild(pz); }
      corps.appendChild(bs);
    }
    function taille() { var dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight; if (!w) { return; } cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); dims = { c: c, w: w, h: h }; }
    function tracer() { if (!dims) { taille(); } if (!dims) { return; } dims.c.clearRect(0, 0, dims.w, dims.h); d.dessin(dims.c, dims.w, dims.h, p, t); }
    function tout() { maj.forEach(function (f) { f(); }); if (lire) { lire.innerHTML = d.sortie(p).map(function (s) { return '<span>' + s + '</span>'; }).join(''); } if (d.msg) { msg.innerHTML = d.msg(p); } tracer(); }
    function boucle(n) { if (!d.anime || pause || !vis) { dernier = null; return; } if (n && dernier) { t += Math.min(0.05, (n - dernier) / 1000); tracer(); } dernier = n || null; requestAnimationFrame(boucle); }
    if (d.glisser) {
      var act = false, pos = function (e, debut) { var r = cv.getBoundingClientRect(), k = cv.clientWidth / r.width; d.glisser(p, (e.clientX - r.left) * k, (e.clientY - r.top) * k, dims.w, dims.h, debut); tout(); };
      cv.addEventListener('pointerdown', function (e) { act = true; cv.setPointerCapture(e.pointerId); pos(e, true); }); cv.addEventListener('pointermove', function (e) { if (act) { pos(e); } }); cv.addEventListener('pointerup', function () { act = false; });
    }
    var tr; window.addEventListener('resize', function () { clearTimeout(tr); tr = setTimeout(function () { taille(); tracer(); }, 150); });
    /* une animation placée dans un cadre replié n'a pas encore de dimensions : elle est tracée à son ouverture */
    if (window.IntersectionObserver) { new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (vis) { taille(); tracer(); if (RM && !root._vu && !d.arret) { pause = false; } root._vu = 1; boucle(); } }).observe(cv); } else { vis = true; boucle(); }
    taille(); tout();
  }

  function sans(n) { return !!window.SANS && window.SANS(n); }                             /* notion pas encore vue dans la présentation : voir scene.js */

  /* ================= Superposition : deux ondes se croisent ================= */
  def('lab-croise', {
    anime: true, remise: true, alt: 'Deux perturbations avancent l\u2019une vers l\u2019autre sur une corde, se superposent, puis repartent inchangées',
    r: [{ k: 's', v: 1, choix: [[1, 'même côté'], [-1, 'côtés opposés']] }, { k: 'a', nom: 'Amplitude de l\u2019onde 2', min: 0.3, max: 1, pas: 0.05, v: 0.7, f: function (v) { return fx(v, 2) + ' × onde 1'; } }],
    msg: function () { return 'Au croisement, les amplitudes <b>s\u2019additionnent</b>. Ensuite, chaque onde continue comme si l\u2019autre n\u2019avait jamais existé.'; },
    dessin: function (c, w, h, p, t) {
      var u = (t % 8) / 8, x1 = -6 + 12 * u, x2 = 6 - 12 * u, X = function (x) { return w / 2 + x * (w - 110) / 12; }, k = h * 0.17;
      var f1 = function (x) { return Math.exp(-(x - x1) * (x - x1) / 0.55); }, f2 = function (x) { return p.s * p.a * Math.exp(-(x - x2) * (x - x2) / 0.3); };
      function ligne(f, y, col, l, d) { c.save(); c.strokeStyle = col; c.lineWidth = l; c.lineJoin = 'round'; if (d) { c.setLineDash(d); } c.beginPath(); for (var i = 0; i <= 300; i++) { var x = -6 + i * 0.04; if (i) { c.lineTo(X(x), y - f(x) * k); } else { c.moveTo(X(x), y - f(x) * k); } } c.stroke(); c.restore(); }
      [[f1, 0.2, B, 'onde 1 seule', x1, 1], [f2, 0.43, R, 'onde 2 seule', x2, -1]].forEach(function (q) { ligne(q[0], h * q[1], q[2], 2.4); txt(c, q[3], 10, h * q[1] - 10, q[2], 13, 'left', 1); if (Math.abs(q[4]) < 5) { fleche(c, X(q[4]) + q[5] * 26, h * q[1] - 12, X(q[4]) + q[5] * 62, h * q[1] - 12, q[2], 2); } });
      var y = h * 0.82; ligne(f1, y, B, 1.6, [5, 4]); ligne(f2, y, R, 1.6, [5, 4]); ligne(function (x) { return f1(x) + f2(x); }, y, V, 4); txt(c, 'sur la corde : la somme', 10, y + 24, V, 13, 'left', 1);
    }
  });

  /* ================= Deux réseaux d'anneaux concentriques superposés ================= */
  /* positions en rayons de disque, par rapport au milieu du dessin ; l : longueur d'onde (un anneau clair + un sombre), en centièmes de rayon */
  function anneaux(p, w, h) { var R = Math.min(h * 0.45, w * 0.36); return { R: R, l: p.l * R / 100, A: [w / 2 + p.ax * R, h / 2 + p.ay * R], B: [w / 2 + p.bx * R, h / 2 + p.by * R], d: Math.hypot(p.bx - p.ax, p.by - p.ay) * 100 / p.l }; }
  function ecarter(p, n) { var d = Math.hypot(p.bx - p.ax, p.by - p.ay), u = d > 0.001 ? [(p.bx - p.ax) / d, (p.by - p.ay) / d] : [1, 0], m = [(p.ax + p.bx) / 2, (p.ay + p.by) / 2], e = n * p.l / 200; p.ax = m[0] - u[0] * e; p.ay = m[1] - u[1] * e; p.bx = m[0] + u[0] * e; p.by = m[1] + u[1] * e; }
  def('lab-anneaux', {
    anime: true, arret: 'Faire avancer les ondes', alt: 'Deux réseaux d\u2019anneaux concentriques décalés : leur superposition fait apparaître des bandes claires et sombres en forme d\u2019hyperboles',
    r: [{ k: 'ax', v: -0.06, cache: 1 }, { k: 'ay', v: 0, cache: 1 }, { k: 'bx', v: 0.06, cache: 1 }, { k: 'by', v: 0, cache: 1 }, { k: 'l', nom: 'Longueur d\u2019onde', min: 2.4, max: 8, pas: 0.1, v: 3, libre: 1, f: function (v) { return fx(v / 2, 1) + ' cm'; } }],
    b: [{ nom: 'Hyperboles', bascule: 'hy', fn: function (p) { p.hy = !p.hy; } }].concat([[0, 'Centres confondus'], [4, '4 λ'], [10, '10 λ']].map(function (q) { return { nom: q[1], fn: function (p) { ecarter(p, q[0]); p.ax -= (p.ax + p.bx) / 2; p.bx = -p.ax; p.ay -= (p.ay + p.by) / 2; p.by = -p.ay; } }; })),
    glisser: function (p, x, y, w, h, debut) {
      var g = anneaux(p, w, h); if (debut) { p.pris = Math.hypot(x - g.A[0], y - g.A[1]) < Math.hypot(x - g.B[0], y - g.B[1]) ? 'a' : 'b'; var C = p.pris === 'a' ? g.A : g.B; p.dx = x - C[0]; p.dy = y - C[1]; }
      var X = Math.max(-0.95, Math.min(0.95, (x - p.dx - w / 2) / g.R)), Y = Math.max(-0.5, Math.min(0.5, (y - p.dy - h / 2) / g.R)); p[p.pris + 'x'] = X; p[p.pris + 'y'] = Y;
    },
    sortie: function (p) { return ['distance entre les centres&nbsp;: <b>' + fx(anneaux(p, 900, 420).d, 1) + ' longueurs d\u2019onde</b>']; },
    msg: function (p) { return anneaux(p, 900, 420).d < 0.3 ? 'Les deux réseaux coïncident. <b>Faites glisser</b> l\u2019un des deux disques.' : 'Un anneau clair représente une crête, un anneau sombre un creux. Là où <b>crête et crête</b> se superposent, la bande reste <b>claire</b>&nbsp;; là où <b>crête et creux</b> se superposent, elle est <b>sombre</b>.'; },
    dessin: function (c, w, h, p, t) {
      var g = anneaux(p, w, h), ph = (t * 0.7) % 1, noir = /[?&]scene=sombre/.test(location.search), n, k;
      function disque(x, S, clair) {                                                       /* anneaux clairs (ou sombres), qui s'effacent près du bord */
        for (n = -1; n * g.l < g.R; n++) {
          var r0 = (n + ph + (clair ? 0 : 0.5)) * g.l, r1 = Math.min(g.R, r0 + g.l / 2); r0 = Math.max(0, r0); if (r1 <= r0) { continue; }
          x.globalAlpha = Math.max(0, Math.min(1, (g.R - r0) / (0.22 * g.R))); x.lineWidth = r1 - r0; x.beginPath(); x.arc(S[0], S[1], (r0 + r1) / 2, 0, 7); x.stroke();
        }
        x.globalAlpha = 1;
      }
      if (!noir) { c.save(); c.strokeStyle = '#111'; disque(c, g.A); disque(c, g.B); c.restore(); }
      else {                                                                               /* sur fond sombre : ce qui reste clair est ce qu'aucun des deux réseaux ne cache */
        var q = c.canvas; [[g.A, g.B], [g.B, g.A]].forEach(function (z) {
          var o = document.createElement('canvas'), x = o.getContext('2d'); o.width = q.width; o.height = q.height; x.scale(q.width / w, q.height / h);
          x.strokeStyle = '#fff'; disque(x, z[0], true); x.globalCompositeOperation = 'destination-out'; disque(x, z[1]); c.drawImage(o, 0, 0, w, h);
        });
      }
      if (p.hy && g.d > 0.3) {                                                             /* d1 − d2 = k λ */
        var e = g.d * g.l / 2, an = Math.atan2(g.B[1] - g.A[1], g.B[0] - g.A[0]); c.save(); c.beginPath(); c.arc(g.A[0], g.A[1], g.R * 0.93, 0, 7); c.clip(); c.beginPath(); c.arc(g.B[0], g.B[1], g.R * 0.93, 0, 7); c.clip(); c.translate((g.A[0] + g.B[0]) / 2, (g.A[1] + g.B[1]) / 2); c.rotate(an); c.strokeStyle = O; c.lineWidth = 3;
        for (k = -Math.floor(g.d - 0.02); k <= g.d - 0.02; k++) { var a = k * g.l / 2, b = Math.sqrt(Math.max(0, e * e - a * a)); c.beginPath(); for (n = -60; n <= 60; n++) { var y = n / 60 * g.R * 1.1, X = a * Math.sqrt(1 + y * y / (b * b)); if (n > -60) { c.lineTo(X, y); } else { c.moveTo(X, y); } } c.stroke(); }
        c.restore();
      }
      rond(c, g.A[0], g.A[1], 5.5, B, '#fff'); rond(c, g.B[0], g.B[1], 5.5, R, '#fff');
    }
  });

  /* ================= Deux chemins jusqu'au point M ================= */
  function chemins(p, w, h) {
    var S1 = [w * 0.1, h * 0.17], S2 = [w * 0.1, h * 0.43], M = [p.mx * w, p.my * h], l = p.l * w / 900, d1 = Math.hypot(M[0] - S1[0], M[1] - S1[1]), d2 = Math.hypot(M[0] - S2[0], M[1] - S2[1]);
    return { S1: S1, S2: S2, M: M, l: l, d1: d1, d2: d2, q: (d2 - d1) / l };
  }
  def('lab-chemins', {
    anime: true, alt: 'Deux sources en phase, les ondes qu\u2019elles envoient vers le point M, et le signal reçu en M',
    r: [{ k: 'mx', v: 0.56, cache: 1 }, { k: 'my', v: 0.56, cache: 1 }, { k: 'l', nom: 'Longueur d\u2019onde ' + I('λ'), min: 30, max: 90, pas: 1, v: 56, libre: 1, f: function (v) { return fx(v / 10, 1) + ' cm'; } }],
    b: [{ nom: 'M sur la médiatrice', fn: function (p) { p.mx = 0.75; p.my = 0.3; } }],
    glisser: function (p, x, y, w, h) { p.mx = Math.max(0.35, Math.min(0.97, x / w)); p.my = Math.max(0.05, Math.min(0.56, y / h)); },
    sortie: function (p) { var g = chemins(p, 900, 420); return ['différence de marche ' + I('δ') + ' = ' + I('d') + '<sub>2</sub> − ' + I('d') + '<sub>1</sub> = <b>' + fx(g.q, 2) + ' ' + I('λ') + '</b>']; },
    msg: function (p) { var q = Math.abs(chemins(p, 900, 420).q), r = Math.abs(q - Math.round(q)); return r < 0.09 ? '<b>Interférence constructive</b>&nbsp;: les deux ondes arrivent en phase, la différence de marche est un nombre entier de longueurs d\u2019onde.' : r > 0.41 ? '<b>Interférence destructive</b>&nbsp;: elles arrivent en opposition de phase, M reste immobile.' : 'Cas intermédiaire. Déplacez M pour que le morceau orange contienne un nombre entier, ou demi-entier, de longueurs d\u2019onde.'; },
    dessin: function (c, w, h, p, t) {
      var g = chemins(p, w, h), ref = chemins(p, 900, 420), T = 2, ph = 2 * Math.PI * t / T, fz = ref.q * 2 * Math.PI;
      function onde(S, d, col, extra) {
        var a = Math.atan2(g.M[1] - S[1], g.M[0] - S[0]), n = Math.round(d); c.save(); c.translate(S[0], S[1]); c.rotate(a);
        seg(c, 0, 0, d, 0, GC, 1); if (extra > 1) { c.strokeStyle = O; c.globalAlpha = 0.45; c.lineWidth = 22; c.beginPath(); c.moveTo(d - extra, 0); c.lineTo(d, 0); c.stroke(); c.globalAlpha = 1; }
        c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); for (var i = 0; i <= n; i += 2) { var y = -9 * Math.cos(ph - 2 * Math.PI * i / g.l); if (i) { c.lineTo(i, y); } else { c.moveTo(i, y); } } c.stroke(); c.restore();
      }
      onde(g.S1, g.d1, B, g.d1 - g.d2); onde(g.S2, g.d2, R, g.d2 - g.d1);
      [[g.S1, 'S₁', B], [g.S2, 'S₂', R]].forEach(function (q) { rond(c, q[0][0], q[0][1], 7, q[2]); txt(c, q[1], q[0][0] - 14, q[0][1] + 5, q[2], 16, 'right', 1); });
      rond(c, g.M[0], g.M[1], 8, V, '#fff'); txt(c, 'M', g.M[0] + 14, g.M[1] + 6, V, 17, 'left', 1);
      /* signaux reçus en M au cours du temps */
      var y0 = h * 0.8, k = h * 0.072, xa = w * 0.1, xb = w * 0.97, f1 = 2 * Math.PI * g.d1 / g.l;
      function sig2(f, col, l, d) { c.save(); c.strokeStyle = col; c.lineWidth = l; if (d) { c.setLineDash(d); } c.beginPath(); for (var x = xa; x <= xb; x += 2) { var s = ph - f1 - (xb - x) / (w * 0.12) * 2 * Math.PI, y = y0 - k * f(s); if (x > xa) { c.lineTo(x, y); } else { c.moveTo(x, y); } } c.stroke(); c.restore(); }
      seg(c, xa, y0, xb, y0, GC, 1); sig2(Math.cos, B, 1.8, [6, 4]); sig2(function (s) { return Math.cos(s - fz); }, R, 1.8, [6, 4]); sig2(function (s) { return Math.cos(s) + Math.cos(s - fz); }, V, 3.6);
      txt(c, 'reçu en M', xa - 8, y0 - 6, V, 13, 'right', 1); txt(c, '(somme)', xa - 8, y0 + 12, V, 12, 'right');
    }
  });

  /* ================= L'énergie s'étale : loi en 1/d² ================= */
  def('lab-cone', {
    alt: 'Une source éclaire un carreau à la distance 1, quatre carreaux à la distance 2, neuf à la distance 3',
    r: [{ k: 'd', nom: 'Distance à la source ' + I('d'), min: 1, max: 3, pas: 0.05, v: 1, f: function (v) { return fx(v, 2).replace(/,?0+$/, '') + ' × ' + I('d') + '<sub>0</sub>'; } }],
    b: [1, 2, 3].map(function (n) { return { nom: I('d') + ' = ' + (n > 1 ? n + ' ' : '') + I('d') + '<sub>0</sub>', fn: function (p) { p.d = n; } }; }),
    sortie: function (p) { if (p.d < 1.001) { return ['référence&nbsp;: une surface, une intensité ' + I('I') + '<sub>0</sub>']; } return ['surface traversée&nbsp;: <b>× ' + sig(p.d * p.d, 2) + '</b>', 'intensité sonore&nbsp;: <b>÷ ' + sig(p.d * p.d, 2) + '</b>', 'niveau sonore&nbsp;: <b>−' + sig(20 * Math.log10(p.d), 2) + ' dB</b>']; },
    msg: function () { return 'La même énergie (les points) se répartit sur une surface deux fois plus haute <b>et</b> deux fois plus large&nbsp;: quatre fois plus grande.'; },
    dessin: function (c, w, h, p) {
      var s = Math.min(h * 0.225, w * 0.12), x0 = w * 0.08, y0 = h * 0.5, u = (w * 0.76) / 3, kx = 0.42, ky = 0.3;
      var pt = function (d, a, b) { return [x0 + d * u + a * d * s * kx, y0 + b * d * s - a * d * s * ky]; };   /* a, b entre −½ et ½ */
      var quad = function (d) { return [pt(d, -0.5, -0.5), pt(d, 0.5, -0.5), pt(d, 0.5, 0.5), pt(d, -0.5, 0.5)]; };
      function trace(L, fond, col, l, dash) { c.save(); c.beginPath(); L.forEach(function (q, i) { if (i) { c.lineTo(q[0], q[1]); } else { c.moveTo(q[0], q[1]); } }); c.closePath(); if (fond) { c.fillStyle = fond; c.fill(); } c.strokeStyle = col; c.lineWidth = l; if (dash) { c.setLineDash(dash); } c.stroke(); c.restore(); }
      quad(3).forEach(function (q) { seg(c, x0, y0, q[0], q[1], '#94A3B8', 1.2, [4, 5]); });
      [1, 2, 3].forEach(function (d) { trace(quad(d), null, '#94A3B8', 1.4, [5, 5]); if (d < 3) { txt(c, (d > 1 ? d + ' ' : '') + 'd₀', pt(d, 0, 0.5)[0], h - 8, G, 15, 'center', 1); } else { txt(c, '3 d₀', pt(3, 0.5, 0.5)[0] + 26, h - 8, G, 15, 'center', 1); } });
      trace(quad(p.d), 'rgba(42,107,196,.35)', B, 3);
      var n = Math.round(p.d), i; if (Math.abs(p.d - n) < 0.03 && n > 1) { for (i = 1; i < n; i++) { var e = i / n - 0.5, a1 = pt(p.d, e, -0.5), a2 = pt(p.d, e, 0.5), b1 = pt(p.d, -0.5, e), b2 = pt(p.d, 0.5, e); seg(c, a1[0], a1[1], a2[0], a2[1], B, 2); seg(c, b1[0], b1[1], b2[0], b2[1], B, 2); } }
      for (i = 0; i < 36; i++) { var q = pt(p.d, (i % 6 + 0.5) / 6 - 0.5, (Math.floor(i / 6) + 0.5) / 6 - 0.5); rond(c, q[0], q[1], 2.2 + 0.7 * p.d, O); }
      rond(c, x0, y0, 12, R); txt(c, 'source', x0, y0 + 32, R, 14, 'center', 1);
    }
  });

  /* ================= Circuit RC : influence de τ ================= */
  def('lab-rctau', {
    alt: 'Tension du condensateur au cours du temps, à échelle fixe, pour la charge ou la décharge',
    r: [{ k: 'm', v: 'c', choix: [['c', 'charge'], ['d', 'décharge']] }, { k: 'ta', nom: 'Constante de temps ' + I('τ'), min: 0.5, max: 8, pas: 0.1, v: 2, f: function (v) { return fx(v, 1) + ' ms'; } }, { k: 'E', nom: 'Tension ' + I('E'), min: 2, max: 10, pas: 0.5, v: 8, f: function (v) { return fx(v, 1) + ' V'; } }],
    sortie: function (p) { if (sans('p63')) { return [I('τ') + ' = <b>' + fx(p.ta, 1) + ' ms</b>']; } return ['à ' + I('t') + ' = ' + I('τ') + '&nbsp;: <b>' + (p.m === 'c' ? '63' : '37') + ' % de ' + I('E') + '</b>, soit <b>' + fx(p.E * (p.m === 'c' ? 0.632 : 0.368), 1) + ' V</b>', '5' + I('τ') + ' = <b>' + fx(5 * p.ta, 1) + ' ms</b>']; },
    msg: function () { return 'Plus τ est grand, plus l\u2019évolution est lente. Changer ' + I('E') + ' change la hauteur, pas la durée.'; },
    dessin: function (c, w, h, p) {
      var ch = p.m === 'c', f = function (t) { return p.E * (ch ? 1 - Math.exp(-t / p.ta) : Math.exp(-t / p.ta)); }, fin = ch ? p.E : 0, gx = [], gy = [], i;
      for (i = 0; i <= 40; i += 5) { gx.push([i, String(i)]); } for (i = 0; i <= 10; i += 2) { gy.push([i, String(i)]); }
      var rp = repere(c, 50, 34, w - 84, h - 84, 0, 40, 0, 11, gx, gy, 't (ms)', 'uC (V)'), x5 = rp.X(Math.min(40, 5 * p.ta));
      c.fillStyle = 'rgba(5,150,105,.14)'; c.fillRect(x5, rp.Y(11), rp.X(40) - x5, rp.Y(0) - rp.Y(11)); if (5 * p.ta < 31) { txt(c, 'régime permanent', (x5 + rp.X(40)) / 2, rp.Y(10.2), V, 13, 'center', 1); }
      if (5 * p.ta > 8) { txt(c, 'régime transitoire', (rp.X(0) + x5) / 2, rp.Y(10.2), G, 13, 'center', 1); }
      seg(c, rp.X(0), rp.Y(fin), rp.X(40), rp.Y(fin), G, 1.5, [6, 5]); seg(c, rp.X(0), rp.Y(p.E - fin), rp.X(p.ta), rp.Y(fin), P, 2.2, [6, 4]); rp.courbe(f, M, 3.6);
      seg(c, rp.X(p.ta), rp.Y(fin), rp.X(p.ta), rp.Y(0), P, 1.6, [4, 4]); if (!sans('p63')) { seg(c, rp.X(0), rp.Y(f(p.ta)), rp.X(p.ta), rp.Y(f(p.ta)), O, 1.6, [4, 4]); rond(c, rp.X(p.ta), rp.Y(f(p.ta)), 5.5, O, '#fff'); }
      txt(c, 'τ', rp.X(p.ta), rp.Y(0) - 8, P, 17, 'left', 1); if (!sans('p63')) { txt(c, ch ? '63 % de E' : '37 % de E', rp.X(p.ta) + 10, rp.Y(f(p.ta)) + (ch ? 18 : -8), O, 13, 'left', 1); }
    }
  });

  /* ================= Température de surface : effet de serre et albédo ================= */
  function tTerre(a, A) { return Math.pow(340.4 * 2 * (1 - A) / (5.67e-8 * (2 - a)), 0.25) - 273.15; }
  def('lab-influence', {
    alt: 'Température moyenne de surface en fonction de l\u2019absorption de l\u2019atmosphère ou de l\u2019albédo',
    r: [{ k: 'x', v: 'a', choix: [['a', 'effet de serre ' + I('α')], ['A', 'albédo ' + I('A')]] }, { k: 'a', nom: 'Part de l\u2019infrarouge absorbée ' + I('α'), min: 0, max: 100, pas: 1, v: 80, f: function (v) { return v + ' %'; } }, { k: 'A', nom: 'Albédo ' + I('A'), min: 0, max: 90, pas: 1, v: 30, f: function (v) { return v + ' %'; } }],
    b: [{ nom: 'Terre actuelle', fn: function (p) { p.a = 80; p.A = 30; } }],
    sortie: function (p) { return ['température moyenne de surface&nbsp;: <b>' + fx(tTerre(p.a / 100, p.A / 100), 0) + ' °C</b>']; },
    msg: function (p) { return p.x === 'a' ? 'Plus l\u2019atmosphère absorbe l\u2019infrarouge, plus la surface se réchauffe. Sans effet de serre, avec l\u2019albédo actuel, il ferait −18 °C.' : 'Plus la planète réfléchit la lumière, plus elle se refroidit&nbsp;: la glace qui fond, elle, fait baisser l\u2019albédo.'; },
    dessin: function (c, w, h, p) {
      var sa = p.x === 'a', f = function (x) { return sa ? tTerre(x / 100, p.A / 100) : tTerre(p.a / 100, x / 100); }, gx = [], gy = [], i, x = sa ? p.a : p.A, y = f(x);
      for (i = 0; i <= 100; i += 10) { gx.push([i, i + ' %']); } for (i = -80; i <= 60; i += 20) { gy.push([i, String(i).replace('-', '−')]); }
      var rp = repere(c, 58, 32, w - 96, h - 82, 0, 100, -100, 70, gx, gy, sa ? 'part de l\u2019infrarouge absorbée α' : 'albédo A', 'température (°C)');
      seg(c, rp.X(0), rp.Y(0), rp.X(100), rp.Y(0), T, 1.6, [6, 5]); txt(c, 'l\u2019eau gèle', rp.X(100) - 4, rp.Y(0) + 17, T, 12.5, 'right', 1);
      rp.courbe(f, R, 3.6, null, 0, sa ? 100 : 99.4); seg(c, rp.X(x), rp.Y(-100), rp.X(x), rp.Y(Math.max(-100, y)), O, 1.8, [5, 4]); seg(c, rp.X(0), rp.Y(Math.max(-100, y)), rp.X(x), rp.Y(Math.max(-100, y)), O, 1.8, [5, 4]);
      if (y > -100) { rond(c, rp.X(x), rp.Y(y), 7, O, '#fff'); txt(c, fx(y, 0) + ' °C', rp.X(x) + (x > 85 ? -12 : 12), rp.Y(y) - 12, O, 17, x > 85 ? 'right' : 'left', 1); }
    }
  });

  /* ================= Un mouvement dans l'espace ================= */
  def('lab-espace', {
    anime: true, alt: 'Une trajectoire dans l\u2019espace, le vecteur position et ses coordonnées, puis les vecteurs vitesse et accélération',
    r: [{ k: 'q', v: 0, choix: [[0, 'position'], [1, '+ vitesse'], [2, '+ accélération']] }, { k: 'az', nom: 'Tourner la vue', min: -180, max: 180, pas: 1, v: 28, libre: 1, f: function (v) { return v + '°'; } }],
    msg: function (p) { return ['Les coordonnées de M sont les valeurs lues sur les trois axes&nbsp;: une seule position, trois nombres.', 'Le vecteur vitesse est porté par la <b>tangente</b> à la trajectoire.', 'Le vecteur accélération pointe vers l\u2019<b>intérieur</b> du virage.'][p.q]; },
    dessin: function (c, w, h, p, t) {
      var W0 = 2 * Math.PI / 14, az = p.az * Math.PI / 180, el0 = 0.42, k = Math.min(h / 6.4, w / 12), cx = w * 0.5, cy = h * 0.68;
      var r = function (s) { return [2.7 * Math.cos(W0 * s) + 0.5, 2.3 * Math.sin(W0 * s) + 0.4, 1.9 + 0.8 * Math.sin(2 * W0 * s + 0.6)]; };
      var pr = function (q) { var X = q[0] * Math.cos(az) - q[1] * Math.sin(az), Y = q[0] * Math.sin(az) + q[1] * Math.cos(az); return [cx + k * Y, cy + k * (X * Math.sin(el0) - q[2] * Math.cos(el0))]; };
      var L = function (a, b, col, l, d) { a = pr(a); b = pr(b); seg(c, a[0], a[1], b[0], b[1], col, l, d); }, F = function (a, b, col, l) { a = pr(a); b = pr(b); fleche(c, a[0], a[1], b[0], b[1], col, l); }, E = function (s, q, col, dx, dy, px) { q = pr(q); txt(c, s, q[0] + (dx || 0), q[1] + (dy || 0), col, px || 15, 'center', 1); };
      var i; for (i = -4; i <= 4; i++) { L([i, -4, 0], [i, 4, 0], '#E8EDF4', 1); L([-4, i, 0], [4, i, 0], '#E8EDF4', 1); }
      F([0, 0, 0], [4.4, 0, 0], N, 2); F([0, 0, 0], [0, 4.4, 0], N, 2); F([0, 0, 0], [0, 0, 3.9], N, 2); E('x', [4.7, 0, 0], N); E('y', [0, 4.7, 0], N, 0, 5); E('z', [0, 0, 4.1], N); E('O', [0, 0, 0], N, -13, 15);
      c.save(); c.lineWidth = 2; c.beginPath(); for (i = 0; i <= 140; i++) { var z = r(i * 0.1), q = pr([z[0], z[1], 0]); if (i) { c.lineTo(q[0], q[1]); } else { c.moveTo(q[0], q[1]); } } c.strokeStyle = '#94A3B8'; c.setLineDash([4, 5]); c.stroke(); c.setLineDash([]); c.lineWidth = 3; c.strokeStyle = B; c.beginPath(); for (i = 0; i <= 140; i++) { q = pr(r(i * 0.1)); if (i) { c.lineTo(q[0], q[1]); } else { c.moveTo(q[0], q[1]); } } c.stroke(); c.restore();
      var m = r(t), H = [m[0], m[1], 0], e = 0.01, m1 = r(t - e), m2 = r(t + e), v = [0, 1, 2].map(function (j) { return (m2[j] - m1[j]) / (2 * e); }), a = [0, 1, 2].map(function (j) { return (m2[j] - 2 * m[j] + m1[j]) / (e * e); });
      L(m, H, G, 1.4, [4, 4]); L(H, [m[0], 0, 0], G, 1.4, [4, 4]); L(H, [0, m[1], 0], G, 1.4, [4, 4]); L([0, 0, 0], H, G, 1.2, [2, 4]); L(m, [0, 0, m[2]], G, 1.4, [4, 4]);
      L([0, 0, 0], [m[0], 0, 0], R, 5); L([0, 0, 0], [0, m[1], 0], V, 5); L([0, 0, 0], [0, 0, m[2]], P, 5);
      E('x(t)', [m[0], 0, 0], R, 0, 20, 14); E('y(t)', [0, m[1], 0], V, 0, 20, 14); E('z(t)', [0, 0, m[2]], P, -26, 4, 14);
      F([0, 0, 0], m, N, 3); if (p.q > 0) { var kv = 1.35; F(m, [m[0] + v[0] * kv, m[1] + v[1] * kv, m[2] + v[2] * kv], O, 4); E('v', [m[0] + v[0] * kv, m[1] + v[1] * kv, m[2] + v[2] * kv], O, 12, -6, 17); }
      if (p.q > 1) { var ka = 3.2; F(m, [m[0] + a[0] * ka, m[1] + a[1] * ka, m[2] + a[2] * ka], T, 4); E('a', [m[0] + a[0] * ka, m[1] + a[1] * ka, m[2] + a[2] * ka], T, 12, -4, 17); }
      q = pr(m); rond(c, q[0], q[1], 7.5, B, '#fff'); txt(c, 'M', q[0] + 6, q[1] - 13, B, 17, 'left', 1);
    }
  });

  /* ================= Condensateur plan : un capteur ================= */
  var ISO = { air: ['air', 1, '#F1F5F9'], film: ['plastique', 3, '#FDE68A'], papier: ['papier', 3.5, '#E7DCC8'], eau: ['eau', 80, '#BFDBFE'] };
  function capa(p) { return 8.85e-12 * ISO[p.iso][1] * p.S * 1e-4 / (p.e * 1e-6); }
  def('lab-capteur', {
    alt: 'Deux armatures séparées par un isolant, et la courbe de charge correspondante',
    r: [{ k: 'iso', v: 'film', choix: [['air', 'air'], ['film', 'film plastique'], ['papier', 'papier'], ['eau', 'eau']] },
      { k: 'e', nom: 'Épaisseur ' + I('e') + ' de l\u2019isolant', min: 5, max: 100, pas: 1, v: 40, f: function (v) { return v + ' µm'; } },
      { k: 'S', nom: 'Surface ' + I('S') + ' en regard', min: 50, max: 600, pas: 10, v: 400, f: function (v) { return v + ' cm²'; } }],
    sortie: function (p) { var C = capa(p); return [I('C') + ' = <b>' + sig(C * 1e9, 3) + ' nF</b>', 'τ = ' + I('RC') + ' = <b>' + sig(C * 1e4 * 1e6, 3) + ' µs</b> (avec ' + I('R') + ' = 10 kΩ)']; },
    msg: function (p) { return p.iso === 'eau' ? 'L\u2019eau multiplie la capacité par 80 par rapport à l\u2019air&nbsp;: c\u2019est le principe des capteurs d\u2019humidité et de niveau.' : (p.e < 15 ? 'Armatures très proches&nbsp;: les charges opposées s\u2019attirent fortement, on peut en accumuler beaucoup.' : 'Changez l\u2019épaisseur&nbsp;: la courbe de charge s\u2019étire ou se resserre. Mesurer τ, c\u2019est mesurer ' + I('e') + '.'); },
    dessin: function (c, w, h, p) {
      var C = capa(p), tau = C * 1e4 * 1e6, w1 = w * 0.4, cx = w1 / 2, L = 50 + p.S / 600 * (w1 - 90), ep = 14 + p.e / 100 * 90, y1 = h / 2 - ep / 2, y2 = h / 2 + ep / 2;
      c.fillStyle = ISO[p.iso][2]; c.fillRect(cx - L / 2, y1, L, ep);
      boite(c, cx - L / 2, y1 - 9, L, 9, 2, '#94A3B8', N); boite(c, cx - L / 2, y2, L, 9, 2, '#94A3B8', N);
      seg(c, cx, y1 - 9, cx, 34, N, 2); seg(c, cx, y2 + 9, cx, h - 34, N, 2);
      var n = Math.max(1, Math.min(16, Math.round(Math.sqrt(C * 1e9) * 2.6))), i; for (i = 0; i < n; i++) { var x = cx - L / 2 + L * (i + 0.5) / n; txt(c, '+', x, y1 - 13, R, 14, 'center', 1); txt(c, '\u2212', x, y2 + 23, B, 14, 'center', 1); }
      fleche(c, cx + L / 2 + 13, y1, cx + L / 2 + 13, y2, O, 1.8); fleche(c, cx + L / 2 + 13, y2, cx + L / 2 + 13, y1, O, 1.8); txt(c, 'e', cx + L / 2 + 20, h / 2 + 4, O, 14, 'left', 1);
      txt(c, ISO[p.iso][0], cx, h / 2 + 5, N, 13, 'center');
      var tM = p.iso === 'eau' ? 20000 : 500, rp = repere(c, w1 + 50, 34, w - w1 - 76, h - 82, 0, tM, 0, 1.1, [0, 1, 2, 3, 4, 5].map(function (k) { return [k * tM / 5, k * tM / 5]; }), [[0, '0'], [0.63, '0,63 E'], [1, 'E']], 't (µs)', 'tension uC');
      rp.courbe(function (t) { return 1 - Math.exp(-t / tau); }, M, 3);
      if (tau < tM) { seg(c, rp.X(0), rp.Y(0.632), rp.X(tau), rp.Y(0.632), O, 1.6, [5, 4]); seg(c, rp.X(tau), rp.Y(0.632), rp.X(tau), rp.Y(0), O, 1.6, [5, 4]); rond(c, rp.X(tau), rp.Y(0.632), 5, O, '#fff'); txt(c, 'τ', rp.X(tau) + 6, rp.Y(0) - 8, O, 16, 'left', 1); }
    }
  });

  /* ================= Bille dans un fluide visqueux ================= */
  var FL = { eau: ['eau', 1e-3, 1000, '#DBEAFE'], huile: ['huile', 0.3, 920, '#FEF3C7'], gly: ['glycérol', 1.4, 1260, '#EDE9FE'] };
  function visc(p) { var f = FL[p.f], r = p.r * 1e-3, V0 = 4 / 3 * Math.PI * r * r * r, m = p.rho * V0; return { P: m * 9.81, A: f[2] * V0 * 9.81, m: m, k: 6 * Math.PI * f[1] * r, vl: (p.rho - f[2]) * V0 * 9.81 / (6 * Math.PI * f[1] * r), tau: m / (6 * Math.PI * f[1] * r) }; }
  def('lab-visco', {
    anime: true, remise: true, alt: 'Une bille tombe dans un tube ; les vecteurs forces et la courbe de vitesse évoluent ensemble',
    r: [{ k: 'f', v: 'gly', choix: [['huile', 'huile'], ['gly', 'glycérol']] }, { k: 'rho', v: 7800, choix: [[7800, 'bille d\u2019acier'], [2500, 'bille de verre']] },
      { k: 'r', nom: 'Rayon de la bille', min: 0.5, max: 2.5, pas: 0.1, v: 1.5, f: function (v) { return fx(v, 1) + ' mm'; } }],
    b: [{ nom: '<i class="fa-solid fa-arrow-down"></i>&nbsp; Relâcher la bille', fn: function () { return 0; } }],
    sortie: function (p) { var q = visc(p); return ['vitesse limite&nbsp;: <b>' + sig(q.vl * 1e3, 2) + ' mm·s<sup>−1</sup></b>'].concat(sans('tau') ? [] : ['temps caractéristique&nbsp;: <b>' + sig(q.tau * 1e3, 2) + ' ms</b>']); },
    msg: function () { return 'Le poids et la poussée d\u2019Archimède ne changent pas&nbsp;; le frottement, lui, grandit avec la vitesse… jusqu\u2019à ce que la somme des trois forces soit nulle.'; },
    dessin: function (c, w, h, p, t) {
      var q = visc(p), u = Math.min(t, 7), fr = 1 - Math.exp(-u), wt = Math.max(70, w * 0.13), xt = w * 0.17, f = FL[p.f], y0 = 40, H = h - 60;
      boite(c, xt - wt / 2, y0 - 14, wt, H + 24, 10, f[3], G);
      var pos = (u - 1 + Math.exp(-u)) / 6, y = y0 + 42 + Math.min(1, pos) * (H - 90), rb = 7 + p.r * 5; rond(c, xt, y, rb, p.rho > 5000 ? '#64748B' : '#A5B4FC', N);
      var ech = 82 / q.P, dx = wt / 2 + 34, ox = xt + dx;
      txt(c, 'forces', ox + 24, 26, G, 12, 'center'); rond(c, ox + 24, h * 0.5, 4, N);
      fleche(c, ox + 12, h * 0.5, ox + 12, h * 0.5 + q.P * ech, N, 4); txt(c, 'P', ox - 6, h * 0.5 + q.P * ech, N, 15, 'left', 1);
      fleche(c, ox + 24, h * 0.5, ox + 24, h * 0.5 - q.A * ech, T, 4); txt(c, 'Π', ox + 6, h * 0.5 - q.A * ech - 2, T, 15, 'left', 1);
      var fv = (q.P - q.A) * fr; fleche(c, ox + 38, h * 0.5, ox + 38, h * 0.5 - fv * ech, R, 4); if (fr > 0.06) { txt(c, 'f', ox + 45, h * 0.5 - fv * ech + 6, R, 15, 'left', 1); }
      var res = (q.P - q.A) * (1 - fr); fleche(c, ox + 74, h * 0.5, ox + 74, h * 0.5 + res * ech, V, 5); txt(c, 'somme', ox + 74, h * 0.5 - 10, V, 12, 'center', 1); if (res * ech < 2) { txt(c, '= 0', ox + 74, h * 0.5 + 16, V, 13, 'center', 1); }
      var x1 = ox + 142, tm = q.tau * 1e3, rp = repere(c, x1, 40, w - x1 - 24, h - 90, 0, 7, 0, 1.15, [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return [k, sans('tau') ? sig(k * tm, 2).replace(/<[^>]*>/g, '') : k ? k + 'τ' : '0']; }), sans('tau') ? [[0, '0'], [1, 'vlim']] : [[0, '0'], [0.63, '63 %'], [1, 'vlim']], sans('tau') ? 't (ms)' : 't', 'vitesse');
      seg(c, rp.X(0), rp.Y(1), rp.X(7), rp.Y(1), G, 1.4, [6, 5]); if (!sans('tau')) { seg(c, rp.X(0), rp.Y(0), rp.X(1.12), rp.Y(1.12), V, 1.6, [4, 4]); } rp.courbe(function (s) { return 1 - Math.exp(-s); }, O, 3, null, 0, u); rond(c, rp.X(u), rp.Y(fr), 5, O, '#fff');
      txt(c, 'ralenti ' + sig(1000 / tm, 1).replace(/<[^>]*>/g, '') + ' fois', rp.X(7), rp.Y(0.12), G, 12, 'right');
    }
  });

  /* ================= Pouvoir séparateur ================= */
  var OBJ = { sat: ['Saturne et ses anneaux', 2.8e8, 1.3e12], avion: ['un avion de 37 m', 37, 1e4], pale: ['une éolienne vue de loin', 3, 1.3e4], lune: ['un cratère lunaire de 90 km', 9e4, 3.84e8], hub: ['un hublot de 30 cm', 0.3, 1e4] };
  var EPS = 3e-4;
  def('lab-separ', {
    alt: 'Deux points lumineux vus à l\u2019œil nu et à travers une lunette', r: [{ k: 'o', v: 'sat', choix: [['sat', 'Saturne'], ['lune', 'cratère de la Lune'], ['avion', 'avion à 10 km'], ['hub', 'hublot à 10 km'], ['pale', 'pale d\u2019éolienne']] },
      { k: 'G', nom: 'Grossissement ' + I('G') + ' de la lunette', min: 1, max: 150, pas: 1, v: 1, f: function (v) { return v === 1 ? '1 (œil nu)' : v; } }],
    sortie: function (p) { var o = OBJ[p.o], a = o[1] / o[2]; return ['θ = <i>d</i>/<i>D</i> = <b>' + sig(a, 2) + ' rad</b>', 'θ′ = <i>G</i> θ = <b>' + sig(a * p.G, 2) + ' rad</b>', 'œil&nbsp;: <b>ε = 3 × 10<sup>−4</sup> rad</b>']; },
    msg: function (p) { var a = OBJ[p.o][1] / OBJ[p.o][2] * p.G; return a > 1.0001 * EPS ? '✅ θ′ &gt; ε&nbsp;: les deux extrémités sont vues séparées, on distingue le détail.' : '❌ θ′ &lt; ε&nbsp;: les deux extrémités se confondent en un seul point. Grossissement minimal&nbsp;: ' + sig(EPS / (a / p.G), 2) + '.'; },
    dessin: function (c, w, h, p) {
      var o = OBJ[p.o], a = o[1] / o[2] * p.G, r = Math.min(h * 0.4, w * 0.21), cx = w * 0.25, cy = h * 0.5;
      c.save(); rond(c, cx, cy, r + 6, '#1E293B'); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip(); c.fillStyle = '#050A1A'; c.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      var s = r / 7.5, d = Math.min(a / EPS, 14) * s / 1, k; c.globalCompositeOperation = 'lighter';
      [-1, 1].forEach(function (q) { var x = cx + q * d / 2, g = c.createRadialGradient(x, cy, 0, x, cy, s * 0.95); g.addColorStop(0, 'rgba(255,244,214,.98)'); g.addColorStop(0.45, 'rgba(255,214,120,.55)'); g.addColorStop(1, 'rgba(255,190,80,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, cy, s * 0.95, 0, 7); c.fill(); }); c.restore();
      txt(c, p.G === 1 ? 'à l\u2019œil nu' : 'dans la lunette (× ' + p.G + ')', cx, cy + r + 26, N, 13, 'center', 1);
      /* échelle logarithmique des angles */
      var x0 = w * 0.52, x1 = w - 30, X = function (v) { return x0 + (Math.log10(v) + 5) / 4 * (x1 - x0); }, y = h * 0.56; c.fillStyle = '#FFE4E6'; c.fillRect(x0, y - 26, X(EPS) - x0, 26); c.fillStyle = '#DCFCE7'; c.fillRect(X(EPS), y - 26, x1 - X(EPS), 26);
      txt(c, 'confondus', (x0 + X(EPS)) / 2, y - 8, '#9F1239', 12, 'center', 1); txt(c, 'séparés', (x1 + X(EPS)) / 2, y - 8, '#166534', 12, 'center', 1); seg(c, x0, y, x1, y, N, 1.6);
      for (k = -5; k <= -1; k++) { seg(c, X(Math.pow(10, k)), y - 4, X(Math.pow(10, k)), y + 4, N, 1.4); txt(c, '10' + { '-5': '⁻⁵', '-4': '⁻⁴', '-3': '⁻³', '-2': '⁻²', '-1': '⁻¹' }[k], X(Math.pow(10, k)), y + 20, G, 12, 'center'); }
      seg(c, X(EPS), y - 34, X(EPS), y + 6, R, 2.4); txt(c, 'ε', X(EPS), y - 40, R, 15, 'center', 1); txt(c, 'angle (rad)', x1, y + 40, G, 12, 'right');
      var th = Math.max(1.1e-5, Math.min(0.095, o[1] / o[2])), tp = Math.max(1.1e-5, Math.min(0.095, a)); fleche(c, X(th), y + 62, X(th), y + 26, B, 2.6); txt(c, 'θ', X(th), y + 78, B, 15, 'center', 1);
      if (p.G > 1) { fleche(c, X(tp), y - 86, X(tp), y - 30, M, 2.6); txt(c, 'θ′', X(tp), y - 92, M, 15, 'center', 1); }
    }
  });

  /* ================= Diacide : distribution et prédominance ================= */
  var DIA = { co2: [6.4, 10.3, 'CO₂,H₂O', 'HCO₃⁻', 'CO₃²⁻'], so2: [1.8, 7.2, 'H₂SO₃', 'HSO₃⁻', 'SO₃²⁻'], tar: [3.0, 4.4, 'H₂T', 'HT⁻', 'T²⁻'], aza: [4.5, 5.5, 'H₂A', 'HA⁻', 'A²⁻'] };
  function pd(p, pH) { var a = Math.pow(10, pH - p.k1), b = a * Math.pow(10, pH - p.k2), s = 1 + a + b; return [1 / s, a / s, b / s]; }
  def('lab-diacide', {
    alt: 'Diagramme de distribution des trois formes d\u2019un diacide, et diagramme de prédominance aligné dessous', glisser: function (p, x, y, w) { p.pH = Math.max(0, Math.min(14, (x - 50) / (w - 76) * 14)); },
    r: [{ k: 'd', v: 'co2', choix: [['co2', 'acide carbonique'], ['so2', 'acide sulfureux'], ['tar', 'acide tartrique'], ['aza', 'acide azélaïque']], fn: function (p, v) { p.k1 = DIA[v][0]; p.k2 = DIA[v][1]; } }, { k: 'pH', nom: 'pH', min: 0, max: 14, pas: 0.1, v: 8, f: function (v) { return fx(v, 1); } }],
    sortie: function (p) { p.k1 = DIA[p.d][0]; p.k2 = DIA[p.d][1]; var q = pd(p, p.pH), D = DIA[p.d]; return [0, 1, 2].map(function (i) { return D[2 + i] + '&nbsp;: <b>' + (q[i] < 0.001 ? '&lt; 0,1' : fx(q[i] * 100, q[i] > 0.1 ? 0 : 1)) + ' %</b>'; }); },
    msg: function (p) { var D = DIA[p.d], i = p.pH < D[0] ? 0 : (p.pH < D[1] ? 1 : 2); return 'À pH = ' + fx(p.pH, 1) + ', l\u2019espèce prédominante est <b>' + D[2 + i] + '</b>. ' + (D[1] - D[0] < 2 ? 'Ici les deux p<i>K</i><sub>A</sub> sont proches&nbsp;: la forme intermédiaire n\u2019atteint jamais 100 %.' : 'Chaque croisement se fait à pH = p<i>K</i><sub>A</sub>, pour 50 %.'); },
    dessin: function (c, w, h, p) {
      var D = DIA[p.d], co = [R, P, B], hh = h - 142, rp = repere(c, 50, 26, w - 76, hh, 0, 14, 0, 1.02, [0, 2, 4, 6, 8, 10, 12, 14].map(function (v) { return [v, v]; }), [[0, '0'], [0.5, '50 %'], [1, '100 %']], '', '');
      [0, 1, 2].forEach(function (i) { rp.courbe(function (x) { return pd(p, x)[i]; }, co[i], 3); });
      [[0, D[0]], [D[0], D[1]], [D[1], 14]].forEach(function (z, i) { var a = rp.X(z[0]), b = rp.X(z[1]), y = 26 + hh + 38; c.fillStyle = ['#FFE4E6', '#EDE9FE', '#DBEAFE'][i]; c.fillRect(a, y, b - a, 34); txt(c, D[2 + i], (a + b) / 2, y + 22, co[i], b - a < 60 ? 11 : 14, 'center', 1); });
      [D[0], D[1]].forEach(function (k, i) { seg(c, rp.X(k), rp.Y(0.5), rp.X(k), 26 + hh + 80, G, 1.4, [4, 4]); rond(c, rp.X(k), rp.Y(pd(p, k)[i]), 4, '#fff', N); txt(c, 'pKA' + (i + 1) + ' = ' + fx(k, 1), rp.X(k) + (i ? 4 : -4), 26 + hh + 96, N, 12, i ? 'left' : 'right', 1); });
      seg(c, rp.X(p.pH), 18, rp.X(p.pH), 26 + hh + 72, O, 2.4); var q = pd(p, p.pH); [0, 1, 2].forEach(function (i) { rond(c, rp.X(p.pH), rp.Y(q[i]), 5, co[i], '#fff'); }); txt(c, 'pH', rp.X(p.pH), 14, O, 13, 'center', 1);
    }
  });

  /* ================= Additionner deux niveaux sonores ================= */
  def('lab-niveaux', {
    alt: 'Les intensités de deux sources s\u2019additionnent, pas leurs niveaux', r: [{ k: 'a', nom: 'Source A, seule', min: 60, max: 100, pas: 1, v: 83, f: function (v) { return v + ' dB'; } }, { k: 'b', nom: 'Source B, seule', min: 60, max: 100, pas: 1, v: 80, f: function (v) { return v + ' dB'; } }],
    sortie: function (p) { var Ia = Math.pow(10, p.a / 10 - 12), Ib = Math.pow(10, p.b / 10 - 12); return ['<i>I</i><sub>A</sub> = <b>' + sig(Ia, 2) + '</b> W·m<sup>−2</sup>', '<i>I</i><sub>B</sub> = <b>' + sig(Ib, 2) + '</b> W·m<sup>−2</sup>', '<i>I</i><sub>A</sub> + <i>I</i><sub>B</sub> donne <b><i>L</i> = ' + fx(10 * Math.log10((Ia + Ib) * 1e12), 1) + ' dB</b>']; },
    msg: function (p) { var d = Math.abs(p.a - p.b); return d === 0 ? 'Deux sources de même niveau&nbsp;: + 3 dB.' : (d >= 10 ? 'Écart d\u2019au moins 10 dB&nbsp;: la source la plus faible n\u2019ajoute presque rien. On dit qu\u2019elle est <b>masquée</b>.' : 'Le niveau total dépasse le plus fort des deux, mais de moins de 3 dB.'); },
    dessin: function (c, w, h, p) {
      var Ia = Math.pow(10, p.a / 10), Ib = Math.pow(10, p.b / 10), S = Ia + Ib, L = 10 * Math.log10(S), xm = 40, W = w - 80, y = 58;
      txt(c, 'Les intensités s\u2019additionnent…', xm, 34, N, 14, 'left', 1); c.fillStyle = B; c.fillRect(xm, y, W * Ia / S, 34); c.fillStyle = O; c.fillRect(xm + W * Ia / S, y, W * Ib / S, 34);
      if (Ia / S > 0.08) { txt(c, 'A', xm + W * Ia / S / 2, y + 22, B, 14, 'center', 1); } if (Ib / S > 0.08) { txt(c, 'B', xm + W * (Ia / S + Ib / S / 2), y + 22, O, 14, 'center', 1); }
      var Y0 = 132, X = function (l) { return xm + (l - 60) / 45 * W; }; txt(c, '… pas les niveaux', xm, Y0, N, 14, 'left', 1);
      [[p.a, B, 'A seule'], [p.b, O, 'B seule'], [L, M, 'A et B']].forEach(function (z, i) { var yy = Y0 + 18 + i * 36; c.fillStyle = z[1]; c.globalAlpha = 0.85; c.fillRect(xm, yy, X(z[0]) - xm, 24); c.globalAlpha = 1; txt(c, z[2] + ' : ' + fx(z[0], i === 2 ? 1 : 0) + ' dB', xm + 8, yy + 17, N, 13, 'left', 1); });
      var ya = Y0 + 132; seg(c, xm, ya, xm + W, ya, N, 1.5); [60, 70, 80, 90, 100].forEach(function (l) { seg(c, X(l), ya - 4, X(l), ya + 4, N); txt(c, l + ' dB', X(l), ya + 19, G, 12, 'center'); }); seg(c, X(L), Y0 + 10, X(L), ya, M, 1.6, [5, 4]);
    }
  });

  /* ================= Isochrone rubidium-strontium ================= */
  var LR = 1.42e-11, X0 = [0.12, 0.3, 0.52, 0.74, 0.98, 1.2];
  def('lab-isochrone', {
    alt: 'Six minéraux d\u2019une même roche : les points restent alignés, et la droite pivote au cours du temps', r: [{ k: 't', nom: 'Âge de la roche', min: 0, max: 5, pas: 0.05, v: 0, f: function (v) { return fx(v, 2) + ' milliards d\u2019années'; } }],
    b: [{ nom: 'Roche d\u2019Apollo 17', fn: function (p) { p.t = 4.43; } }, { nom: 'Météorite', fn: function (p) { p.t = 4.55; } }, { nom: 'Zéro', fn: function (p) { p.t = 0; } }],
    sortie: function (p) { var a = Math.exp(LR * p.t * 1e9) - 1; return ['pente = e<sup>λ<i>t</i></sup> − 1 = <b>' + fx(a, 4) + '</b>', '<i>t</i> = ln(1 + pente)/λ = <b>' + fx(p.t, 2) + ' Ga</b>']; },
    msg: function () { return 'Un noyau de rubidium perdu, c\u2019est un noyau de strontium gagné&nbsp;: chaque point recule et monte d\u2019autant. (L\u2019axe vertical est très dilaté.)'; },
    dessin: function (c, w, h, p) {
      var y0 = 0.699, a = Math.exp(LR * p.t * 1e9) - 1, d = Math.exp(-LR * p.t * 1e9), rp = repere(c, 76, 34, w - 110, h - 88, 0, 1.3, 0.69, 0.79, [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2].map(function (v) { return [v, fx(v, 1)]; }), [[0.70, '0,70'], [0.72, '0,72'], [0.74, '0,74'], [0.76, '0,76'], [0.78, '0,78']], '⁸⁷Rb / ⁸⁶Sr', '⁸⁷Sr / ⁸⁶Sr');
      seg(c, rp.X(0), rp.Y(y0), rp.X(1.3), rp.Y(y0), GC, 2, [6, 5]); txt(c, 'à la cristallisation', rp.X(1.28), rp.Y(y0) + 18, G, 12, 'right'); rp.courbe(function (x) { return y0 + a * x; }, V, 2.6);
      X0.forEach(function (x) { rond(c, rp.X(x), rp.Y(y0), 5, '#fff', GC); if (p.t > 0) { fleche(c, rp.X(x), rp.Y(y0), rp.X(x * d), rp.Y(y0 + x * (1 - d)) + 6, '#94A3B8', 1.4); } rond(c, rp.X(x * d), rp.Y(y0 + x * (1 - d)), 6.5, P, '#fff'); });
      rond(c, rp.X(0), rp.Y(y0), 5, V, '#fff'); if (p.t > 0.4) { txt(c, 'isochrone', rp.X(0.62), rp.Y(y0 + a * 0.62) - 14, V, 13, 'right', 1); }
    }
  });

  /* ================= Cyclotron ================= */
  def('lab-cyclo', {
    anime: true, remise: true, alt: 'Un proton décrit des demi-cercles de plus en plus grands dans les deux demi-cylindres du cyclotron',
    r: [{ k: 'U', nom: 'Tension accélératrice ' + I('U'), min: 20, max: 100, pas: 5, v: 50, f: function (v) { return v + ' kV'; } }, { k: 'B', nom: 'Champ magnétique ' + I('B'), min: 0.8, max: 1.8, pas: 0.1, v: 1.2, f: function (v) { return fx(v, 1) + ' T'; } }],
    b: [{ nom: '<i class="fa-solid fa-play"></i>&nbsp; Injecter un proton', fn: function () { return 0; } }],
    sortie: function (p) { var e = 1.6e-19, m = 1.67e-27, Rm = 0.5, v = e * p.B * Rm / m, E = 0.5 * m * v * v / e; return ['demi-tour&nbsp;: <b>' + sig(Math.PI * m / (e * p.B) * 1e9, 3) + ' ns</b>, toujours', 'à la sortie (rayon 50 cm)&nbsp;: <b>' + sig(E / 1e6, 2) + ' MeV</b>', 'après <b>' + Math.round(E / (2 * p.U * 1e3)) + '</b> tours']; },
    msg: function () { return 'Dans l\u2019intervalle, le champ électrique accélère le proton. Dans les demi-cylindres, la force magnétique, perpendiculaire à la vitesse, le fait seulement tourner.'; },
    dessin: function (c, w, h, p, t) {
      var cx = w / 2, cy = h / 2, Rx = h * 0.44, k = 0.095 * Math.sqrt(p.U / 50) * 1.2 / p.B * Rx * 1.9, gap = 12, n, T0 = 0.55, i = Math.floor(t / T0), fr = t / T0 - i, r = function (j) { return k * Math.sqrt(j + 0.5); }, max = 0; while (r(max) < Rx - 6) { max++; }
      [[-1, '#E0F2FE'], [1, '#FCE7F3']].forEach(function (s) { c.beginPath(); c.arc(cx + s[0] * gap, cy, Rx + 4, -Math.PI / 2, Math.PI / 2, s[0] < 0); c.closePath(); c.fillStyle = s[1]; c.fill(); c.strokeStyle = G; c.lineWidth = 1.5; c.stroke(); });
      for (var a = 0; a < 5; a++) { for (var b = 0; b < 4; b++) { [-1, 1].forEach(function (s) { var X = cx + s * (gap + 26 + a * 38), Y = cy - 57 * 1.5 + b * 57; if (Math.hypot(X - cx, Y - cy) < Rx - 8) { seg(c, X - 3.5, Y - 3.5, X + 3.5, Y + 3.5, '#94A3B8', 1.3); seg(c, X + 3.5, Y - 3.5, X - 3.5, Y + 3.5, '#94A3B8', 1.3); } }); } }
      /* centre du j-ième demi-cercle, départ en haut ou en bas : trajectoire continue */
      var y = cy, pts = [], j, tot = Math.min(i, max); y = cy + r(0) * 0.5;
      function demi(j, f) { var s = j % 2 ? -1 : 1, rj = r(j), yc = y + (j % 2 ? 1 : -1) * rj, A0 = j % 2 ? -Math.PI / 2 : Math.PI / 2, st = Math.max(2, Math.ceil(40 * f)), q; for (q = 0; q <= st; q++) { var an = A0 - Math.PI * f * q / st; pts.push([cx + s * gap + (j % 2 ? rj * Math.cos(an) : rj * Math.cos(an)), yc + rj * Math.sin(an)]); } y = yc + (j % 2 ? 1 : -1) * rj; }
      for (j = 0; j < tot; j++) { demi(j, 1); } if (i < max) { demi(i, fr); }
      c.save(); c.strokeStyle = B; c.lineWidth = 2; c.beginPath(); pts.forEach(function (q, n) { if (n) { c.lineTo(q[0], q[1]); } else { c.moveTo(q[0], q[1]); } }); if (i >= max) { var f = pts[pts.length - 1], s = max % 2 ? 1 : -1; c.lineTo(f[0] + s * w * 0.5, f[1]); } c.stroke(); c.restore();
      var z = pts[pts.length - 1]; if (i < max && z) { rond(c, z[0], z[1], 7, R, '#fff'); }
      var sens = i % 2 ? 1 : -1, ye = cy + Rx + 16; if (i < max) { fleche(c, cx - sens * 14, cy - Rx - 12, cx + sens * 14, cy - Rx - 12, O, 3); } txt(c, 'E', cx + 24, cy - Rx - 7, O, 14, 'left', 1); txt(c, '× : B, vers l\u2019arrière', cx + Rx + 24, cy + 4, G, 12, 'left'); if (i >= max) { txt(c, 'sortie du faisceau', cx - Rx - 20, 26, B, 13, 'right', 1); }
    }
  });

  /* ================= Écoulement de Poiseuille ================= */
  def('lab-pois', {
    anime: true, alt: 'Profil parabolique des vitesses dans un vaisseau dont le rayon varie', r: [{ k: 'x', nom: 'Rayon du vaisseau', min: 40, max: 120, pas: 1, v: 100, f: function (v) { return v + ' % de la normale'; } }],
    sortie: function (p) { var k = p.x / 100, D = Math.pow(k, 4); return ['à pression égale, débit × <b>' + sig(D, 2) + '</b>', 'pour garder le même débit, Δ<i>P</i> × <b>' + sig(1 / D, 2) + '</b>']; },
    msg: function (p) { return p.x < 85 ? 'Le débit varie comme le rayon <b>à la puissance 4</b>&nbsp;: 20 % de rayon en moins, et le débit est déjà réduit de plus de moitié.' : 'Le fluide colle aux parois (vitesse nulle) et file au centre.'; },
    dessin: function (c, w, h, p, t) {
      var k = p.x / 100, cy = h / 2, Rr = h * 0.36 * k, v0 = 130 * k * k, x0 = 20, W = w - 40, i, g = c.createLinearGradient(0, cy - Rr, 0, cy + Rr); g.addColorStop(0, '#FECDD3'); g.addColorStop(0.5, '#FFF1F2'); g.addColorStop(1, '#FECDD3');
      c.fillStyle = '#F5B5A8'; c.fillRect(x0, cy - Rr - 12, W, 12); c.fillRect(x0, cy + Rr, W, 12); c.fillStyle = g; c.fillRect(x0, cy - Rr, W, 2 * Rr);
      seg(c, x0, cy - h * 0.36, x0 + W, cy - h * 0.36, G, 1.2, [5, 5]); seg(c, x0, cy + h * 0.36, x0 + W, cy + h * 0.36, G, 1.2, [5, 5]);
      c.save(); c.beginPath(); c.rect(x0, cy - Rr, W, 2 * Rr); c.clip(); for (i = 0; i < 90; i++) { var u = ((i * 0.6180339) % 1) * 2 - 1, y = cy + u * (Rr - 5), v = v0 * (1 - u * u), x = x0 + ((i * 97.3 + v * t) % W); rond(c, x, y, 4.2, '#E11D48'); rond(c, x, y, 1.7, '#FDA4AF'); } c.restore();
      var xa = x0 + W * 0.42; c.save(); c.strokeStyle = B; c.lineWidth = 2.6; c.beginPath(); for (i = 0; i <= 60; i++) { var q = i / 30 - 1, X = xa + v0 * (1 - q * q), Y = cy + q * Rr; if (i) { c.lineTo(X, Y); } else { c.moveTo(X, Y); } } c.stroke(); c.restore(); seg(c, xa, cy - Rr, xa, cy + Rr, B, 1.2);
      [-0.8, -0.5, -0.2, 0.2, 0.5, 0.8].forEach(function (q) { fleche(c, xa, cy + q * Rr, xa + v0 * (1 - q * q), cy + q * Rr, B, 2.2); });
    }
  });

  /* ================= Énergie d'activation ================= */
  def('lab-boltz', {
    alt: 'Répartition des énergies des chocs ; la zone colorée est la proportion de chocs assez énergétiques', r: [{ k: 'T', nom: 'Température', min: 270, max: 400, pas: 1, v: 298, f: function (v) { return v + ' K (' + (v - 273) + ' °C)'; } }, { k: 'E', nom: 'Énergie d\u2019activation ' + I('E') + '<sub>a</sub>', min: 5, max: 60, pas: 1, v: 12, f: function (v) { return v + ' kJ·mol<sup>−1</sup>'; } }],
    b: [{ nom: '+ 10 °C', fn: function (p) { p.T = Math.min(400, p.T + 10); } }, { nom: 'Catalyseur&nbsp;: ' + I('E') + '<sub>a</sub> − 4', fn: function (p) { p.E = Math.max(5, p.E - 4); } }, { nom: 'Départ', fn: function (p) { p.T = 298; p.E = 12; } }],
    sortie: function (p) { return ['proportion de chocs efficaces ≈ e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup> = <b>' + sig(Math.exp(-p.E * 1e3 / 8.314 / p.T), 2) + '</b>', 'par rapport à 25 °C&nbsp;: <b>× ' + sig(Math.exp(p.E * 1e3 / 8.314 * (1 / 298 - 1 / p.T)), 2) + '</b>']; },
    msg: function (p) { return p.E > 40 ? 'La zone colorée est devenue invisible, et pourtant c\u2019est le cas courant&nbsp;: vers 50 kJ·mol<sup>−1</sup>, seul un choc sur quelques centaines de millions est efficace, et 10 °C de plus doublent la vitesse.' : 'Chauffer aplatit la courbe vers la droite&nbsp;; un catalyseur, lui, déplace la barrière. Dans les deux cas, la zone colorée grandit.'; },
    dessin: function (c, w, h, p) {
      var f = function (E, T) { var k = 8.314e-3 * T; return E / (k * k) * Math.exp(-E / k); }, rp = repere(c, 46, 34, w - 76, h - 82, 0, 40, 0, 0.17, [0, 10, 20, 30, 40].map(function (v) { return [v, v]; }), [], 'énergie du choc (kJ/mol)', 'proportion de chocs');
      c.save(); c.beginPath(); c.moveTo(rp.X(Math.min(40, p.E)), rp.Y(0)); for (var e = Math.min(40, p.E); e <= 40; e += 0.25) { c.lineTo(rp.X(e), rp.Y(f(e, p.T))); } c.lineTo(rp.X(40), rp.Y(0)); c.closePath(); c.fillStyle = 'rgba(217,119,6,.45)'; c.fill(); c.restore();
      if (p.T !== 298) { rp.courbe(function (x) { return f(x, 298); }, '#94A3B8', 1.8, [5, 4]); txt(c, '25 °C', rp.X(1.2), rp.Y(0.158), G, 12); } rp.courbe(function (x) { return f(x, p.T); }, B, 3);
      if (p.E <= 40) { seg(c, rp.X(p.E), rp.Y(0), rp.X(p.E), 44, R, 2.4); txt(c, 'Ea', rp.X(p.E) + 6, 56, R, 15, 'left', 1); fleche(c, rp.X(p.E) + 4, 74, rp.X(p.E) + 54, 74, R, 2); txt(c, 'chocs efficaces', rp.X(p.E) + 8, 94, R, 12); } else { txt(c, 'Ea est hors du graphique →', w - 34, 56, R, 13, 'right', 1); }
    }
  });

  /* ================= Circuit RC : filtre ================= */
  def('lab-filtre', {
    alt: 'Tension créneau appliquée au circuit RC et tension aux bornes du condensateur', r: [{ k: 'f', nom: 'Fréquence du signal', min: 1, max: 3.6, pas: 0.05, v: 1.7, f: function (v) { return sig(Math.pow(10, v), 2) + ' Hz'; } }, { k: 'ta', nom: 'Constante de temps τ', min: 0.2, max: 5, pas: 0.1, v: 1, f: function (v) { return fx(v, 1) + ' ms'; } }],
    sortie: function (p) { var T = 1000 / Math.pow(10, p.f); return ['demi-période&nbsp;: <b>' + sig(T / 2 / p.ta, 2) + ' τ</b>'].concat(sans('fc') ? [] : ['fréquence de coupure 1/(2πτ) = <b>' + sig(1000 / (2 * Math.PI * p.ta), 2) + ' Hz</b>']); },
    msg: function (p) { var r = 500 / Math.pow(10, p.f) / p.ta; return r > 5 ? 'Signal lent&nbsp;: le condensateur a le temps de se charger, la sortie suit l\u2019entrée.' : (r < 0.5 ? 'Signal rapide&nbsp;: le condensateur n\u2019a pas le temps de réagir. La sortie est presque continue&nbsp;: les hautes fréquences sont <b>filtrées</b>.' : 'Entre les deux&nbsp;: on reconnaît les morceaux d\u2019exponentielles de la charge et de la décharge.'); },
    dessin: function (c, w, h, p) {
      var T = 1000 / Math.pow(10, p.f), n = 3, x = Math.exp(-T / 2 / p.ta), hi = 1 / (1 + x), lo = x / (1 + x), rp = repere(c, 50, 34, w - 76, h - 82, 0, n * T, -0.05, 1.12, [0, 1, 2, 3].map(function (k) { return [k * T, k ? k + ' T' : '0']; }), [[0, '0'], [1, 'E']], 't', 'tensions');
      c.save(); c.strokeStyle = '#94A3B8'; c.lineWidth = 2; c.beginPath(); for (var k = 0; k < n; k++) { [[k, 0], [k, 1], [k + 0.5, 1], [k + 0.5, 0], [k + 1, 0]].forEach(function (q, i) { if (k + i) { c.lineTo(rp.X(q[0] * T), rp.Y(q[1])); } else { c.moveTo(rp.X(0), rp.Y(0)); } }); } c.stroke(); c.restore();
      rp.courbe(function (t) { var u = t % T; return u < T / 2 ? 1 - (1 - lo) * Math.exp(-u / p.ta) : hi * Math.exp(-(u - T / 2) / p.ta); }, M, 3, null, 0, n * T * 0.99999); txt(c, 'entrée', rp.X(0.03 * T), rp.Y(1) - 7, G, 12.5, 'left', 1); txt(c, 'sortie uC', rp.X(2.98 * T), rp.Y(lo) - 10 - (lo > 0.3 ? 14 : 0), M, 13, 'right', 1);
    }
  });

  /* ================= Une même équation différentielle ================= */
  var EQ = { rc: ['charge d\u2019un condensateur', 'u<sub>C</sub>', 0, 1, 'τ = <i>RC</i>', 'uC', '0', 'E'], dec: ['décharge', 'u<sub>C</sub>', 1, 0, 'τ = <i>RC</i>', 'uC', 'E', '0'], th: ['refroidissement', 'T', 1, 0.25, 'τ = <i>mc</i>/(<i>hS</i>)', 'T', 'T0', 'Text'], nu: ['radioactivité', 'N', 1, 0, 'τ = 1/λ', 'N', 'N0', '0'], ci: ['cinétique d\u2019ordre 1', '[A]', 1, 0, 'τ = 1/<i>k</i>', '[A]', '[A]0', '0'], bi: ['bille dans un fluide', 'v', 0, 1, 'τ = <i>m/k</i>', 'v', '0', 'vlim'] };
  def('lab-equadiff', {
    alt: 'La même courbe exponentielle, avec les noms des grandeurs de chaque chapitre', r: [{ k: 'q', v: 'rc', choix: Object.keys(EQ).map(function (k) { return [k, EQ[k][0]]; }) }, { k: 'ta', nom: 'Temps caractéristique τ', min: 0.4, max: 3, pas: 0.1, v: 1.2, f: function (v) { return fx(v, 1) + ' unité de temps'; } }],
    sortie: function (p) { var e = EQ[p.q], y = '<i>' + e[1] + '</i>', nul = e[3] === 0; return ['<b>d' + y + '/d<i>t</i> + ' + y + '/τ = ' + (nul ? '0' : '<i>' + e[7].replace('Text', 'T<sub>ext</sub>').replace('vlim', 'v<sub>lim</sub>') + '</i>/τ') + '</b>', '<b>' + e[4] + '</b>']; },
    msg: function (p) { var e = EQ[p.q]; return 'Valeur de départ, valeur finale, et entre les deux un écart qui fond&nbsp;: divisé par e (soit ' + 'encore 37 %) à chaque durée τ, par 2 à chaque durée τ ln 2.'; },
    dessin: function (c, w, h, p) {
      var e = EQ[p.q], a = e[2], b = e[3], f = function (t) { return b + (a - b) * Math.exp(-t / p.ta); }, gy = [[a, e[6]], [b, e[7]]], rp = repere(c, 58, 36, w - 90, h - 84, 0, 8, 0, 1.12, [[0, '0'], [p.ta, 'τ'], [2 * p.ta, '2τ'], [5 * p.ta <= 8 ? 5 * p.ta : 99, '5τ']].filter(function (g) { return g[0] <= 8; }), gy, 't', e[5]);
      c.save(); c.fillStyle = 'rgba(217,119,6,.13)'; c.beginPath(); c.moveTo(rp.X(0), rp.Y(b)); for (var t = 0; t <= 8; t += 0.1) { c.lineTo(rp.X(t), rp.Y(f(t))); } c.lineTo(rp.X(8), rp.Y(b)); c.closePath(); c.fill(); c.restore();
      seg(c, rp.X(0), rp.Y(b), rp.X(8), rp.Y(b), G, 1.6, [6, 5]); seg(c, rp.X(0), rp.Y(a), rp.X(p.ta), rp.Y(b), V, 2, [5, 4]); rp.courbe(f, B, 3.2);
      [1, 2, 3, 4].forEach(function (n) { var x = n * p.ta; if (x <= 8) { seg(c, rp.X(x), rp.Y(b), rp.X(x), rp.Y(f(x)), O, 2.4); } }); seg(c, rp.X(0), rp.Y(b), rp.X(0), rp.Y(a), O, 3); rond(c, rp.X(p.ta), rp.Y(f(p.ta)), 5.5, O, '#fff'); txt(c, '63 % du chemin', rp.X(p.ta) + 10, rp.Y(f(p.ta)) + (a > b ? -8 : 18), O, 13, 'left', 1); txt(c, 'tangente à l\u2019origine', rp.X(p.ta * 0.5) + 14, rp.Y((a + b) / 2) + (a > b ? -46 : 52), V, 12);
    }
  });

  /* ================= Constante d'équilibre et taux d'avancement ================= */
  def('lab-tauk', {
    alt: 'Taux d\u2019avancement final en fonction de la constante d\u2019équilibre', r: [{ k: 'k', nom: 'Constante d\u2019équilibre ' + I('K'), min: -6, max: 8, pas: 0.1, v: 0.6, f: function (v) { return sig(Math.pow(10, v), 2); } }],
    b: [{ nom: 'estérification (4)', fn: function (p) { p.k = 0.6; } }, { nom: 'K = 10<sup>4</sup>', fn: function (p) { p.k = 4; } }, { nom: 'K = 10<sup>−4</sup>', fn: function (p) { p.k = -4; } }],
    sortie: function (p) { var s = Math.pow(10, p.k / 2); return ['τ = √<i>K</i>/(1 + √<i>K</i>) = <b>' + (s > 1e4 ? '&gt; 99,99' : fx(100 * s / (1 + s), s > 30 ? 2 : (s < 0.03 ? 3 : 1))) + ' %</b>']; },
    msg: function (p) { return p.k >= 4 ? 'Transformation quasi totale&nbsp;: c\u2019est ce qu\u2019on exige de la réaction support d\u2019un titrage.' : (p.k <= -4 ? 'Transformation très limitée&nbsp;: il reste presque tous les réactifs.' : 'Transformation limitée&nbsp;: réactifs et produits coexistent. Avec <i>K</i> = 4, on trouve τ = 67 %, le rendement classique d\u2019une estérification.'); },
    dessin: function (c, w, h, p) {
      var f = function (k) { var s = Math.pow(10, k / 2); return s / (1 + s); }, rp = repere(c, 54, 32, w * 0.62 - 54, h - 80, -6, 8, 0, 1.04, [-6, -4, -2, 0, 2, 4, 6, 8].map(function (v) { return [v, v]; }), [[0, '0'], [0.5, '50 %'], [1, '100 %']], 'log K', 'taux d\u2019avancement final τ');
      c.fillStyle = 'rgba(5,150,105,.09)'; c.fillRect(rp.X(4), 32, rp.X(8) - rp.X(4), h - 80); rp.courbe(f, B, 3); seg(c, rp.X(p.k), rp.Y(0), rp.X(p.k), rp.Y(f(p.k)), O, 1.6, [5, 4]); rond(c, rp.X(p.k), rp.Y(f(p.k)), 6, O, '#fff');
      var x0 = w * 0.7, s = Math.min(24, (w * 0.27) / 8), n = 0, y0 = h / 2 - 5 * s / 1.1, nb = Math.round(f(p.k) * 40); for (var i = 0; i < 40; i++) { rond(c, x0 + (i % 5) * s * 1.25 + s / 2, y0 + Math.floor(i / 5) * s * 1.12 + s / 2, s * 0.42, i < 40 - nb ? '#F59E0B' : '#3B82F6'); } txt(c, 'réactifs', x0, y0 - 10, O, 13, 'left', 1); txt(c, 'produits', x0, y0 + 8 * s * 1.12 + 18, B, 13, 'left', 1);
    }
  });

  /* ================= Hodographe ================= */
  function kepler(M, e) { var E = M, i; for (i = 0; i < 8; i++) { E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); } return E; }
  function hodo(ell) {
    return {
      anime: true, alt: 'À gauche la trajectoire et le vecteur vitesse, à droite le même vecteur vitesse dessiné depuis un point fixe',
      r: ell ? [{ k: 'e', nom: 'Excentricité de l\u2019orbite', min: 0, max: 0.75, pas: 0.01, v: 0.5, f: function (v) { return fx(v, 2); } }] : [{ k: 'n', nom: 'Vitesse sur le cercle', min: 0.5, max: 1.5, pas: 0.05, v: 1, f: function (v) { return '× ' + fx(v, 2); } }],
      sortie: ell ? undefined : function (p) { return ['norme de la vitesse&nbsp;: <b>× ' + fx(p.n, 2) + '</b>', 'norme de l\u2019accélération&nbsp;: <b>× ' + fx(p.n * p.n, 2) + '</b>']; },
      msg: function () { return ell ? 'Sur l\u2019ellipse, la vitesse change en norme et en direction. Mais la pointe du vecteur vitesse, elle, décrit toujours un <b>cercle</b>&nbsp;!' : 'La pointe du vecteur vitesse décrit elle aussi un cercle. L\u2019accélération est la «&nbsp;vitesse de cette pointe&nbsp;»&nbsp;: vitesse deux fois plus grande, cercle deux fois plus grand <b>et</b> parcouru deux fois plus vite, donc accélération quatre fois plus grande.'; },
      dessin: function (c, w, h, p, t) {
        var e = ell ? p.e : 0, n = ell ? 1 : p.n, om = 0.9, A = kepler((om * n * t) % (2 * Math.PI), e), a = Math.min(h * 0.36, w * 0.19), b = a * Math.sqrt(1 - e * e), cx = w * 0.25, cy = h * 0.5, x = a * Math.cos(A), y = b * Math.sin(A), q = 1 / (1 - e * Math.cos(A)), vx = -Math.sin(A) * q, vy = Math.sqrt(1 - e * e) * Math.cos(A) * q, s = h * 0.2 * (ell ? 0.8 : 0.95) * n * (ell ? 1 : 1), cx2 = w * 0.74, cy2 = cy, r3 = Math.pow(1 - e * Math.cos(A), 3), ax = -(Math.cos(A) - e) / r3, ay = -Math.sqrt(1 - e * e) * Math.sin(A) / r3;
        c.strokeStyle = GC; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, a, b, 0, 0, 7); c.stroke(); rond(c, cx + a * e, cy, ell ? 9 : 3, ell ? '#F59E0B' : N);
        var X = cx + x, Y = cy - y; fleche(c, X, Y, X + vx * s, Y - vy * s, O, 3.4); var sa = ell ? Math.min(34, 34 * Math.hypot(ax, ay)) / Math.hypot(ax, ay) : 38 * n * n; fleche(c, X, Y, X + ax * sa, Y - ay * sa, V, 3); rond(c, X, Y, 7, B, '#fff');
        txt(c, 'trajectoire', cx, 24, N, 13, 'center', 1); txt(c, 'v', X + vx * s * 1.12, Y - vy * s * 1.12 + 5, O, 15, 'center', 1); txt(c, 'a', X + ax * sa * 1.3, Y - ay * sa * 1.3 + 5, V, 15, 'center', 1);
        c.strokeStyle = '#FCD9A8'; c.lineWidth = 2; c.beginPath(); for (var i = 0; i <= 90; i++) { var E = i / 90 * 2 * Math.PI, k = 1 / (1 - e * Math.cos(E)), hx = cx2 - Math.sin(E) * k * s, hy = cy2 - Math.sqrt(1 - e * e) * Math.cos(E) * k * s; if (i) { c.lineTo(hx, hy); } else { c.moveTo(hx, hy); } } c.stroke();
        rond(c, cx2, cy2, 4, N); fleche(c, cx2, cy2, cx2 + vx * s, cy2 - vy * s, O, 3.4); fleche(c, cx2 + vx * s, cy2 - vy * s, cx2 + vx * s + ax * sa, cy2 - vy * s - ay * sa, V, 3); txt(c, 'v, ramené au même point', cx2, 24, N, 13, 'center', 1);
      }
    };
  }
  def('lab-hodo', hodo(false)); def('lab-hodok', hodo(true));

  function lancer() { Array.prototype.forEach.call(document.querySelectorAll('[data-tl]'), function (root) { var d = defs[root.getAttribute('data-tl')]; if (d) { monter(root, d); } }); }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', lancer); } else { lancer(); }
})();
