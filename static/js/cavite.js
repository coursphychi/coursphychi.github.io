/* cavite.js — onde entre deux plans métalliques (x = 0, x = a), puis paroi en z = L, puis paroi en z = 0.
   Longueurs en cm, fréquences en GHz.
   E = Re[F(z) e^{iφ}] sin(nπx/a) u_y, avec F = incidente e^{-gz} + réfléchie -e^{g(z-2L)}, où g = ik (propagation) ou g = κ (sous la coupure).
   B = rot(A u_y) avec A = Re[iF e^{iφ}] sin(nπx/a) / ω : les lignes de B sont les lignes de niveau de E pris un quart de période plus tard. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var racine = $('cavite'); if (!racine) return;

  var C = 29.9792458, L = 30, FMIN = 1, FMAX = 6.5, H = 5.4, NZ = 96, NX = 15;
  var ENCRE = '#26314D', GRIS = '#6B7690', ROSE = '#E11D48', BLEU = '#2A6BC4', OCRE = '#B86E0C', VIOLET = '#7350B5', VERT = '#2F7D4A';
  var POLICE = '"Averia Serif Libre", Georgia, serif';
  var S = { etape: 0, n: 1, a: 8, f: 3, onde: 'tot', B: true, joue: !matchMedia('(prefers-reduced-motion: reduce)').matches, phi: 0.6, lacet: -0.36, tangage: 0.5 };

  /* ------------------------------------------------------------ physique */
  function coupure(n) { return n * C / (2 * S.a); }
  function mode(p) { return C / 2 * Math.sqrt(S.n * S.n / (S.a * S.a) + p * p / (L * L)); }
  function etat() {
    var w = 2 * Math.PI * S.f / C, q = S.n * Math.PI / S.a, k2 = w * w - q * q, o = { prop: k2 > 0, k: Math.sqrt(Math.abs(k2)), fc: coupure(S.n) };
    o.p = Math.round(o.k * L / Math.PI);
    o.permis = o.prop && o.p > 0 && Math.abs(S.f - mode(o.p)) < 1e-6;
    o.interdit = S.etape === 2 && !o.permis;
    return o;
  }
  /* amplitude complexe [Re, Im] de l'onde demandée en z */
  function F(o, z, onde) {
    var r = 0, i = 0, u;
    if (onde !== 'ref') { if (o.prop) { r += Math.cos(o.k * z); i -= Math.sin(o.k * z); } else r += Math.exp(-o.k * z); }
    if (onde !== 'inc') { u = z - 2 * L; if (o.prop) { r -= Math.cos(o.k * u); i -= Math.sin(o.k * u); } else r -= Math.exp(o.k * u); }
    return [r, i];
  }
  function ondeVue() { return S.etape === 0 ? 'inc' : S.etape === 2 ? 'tot' : S.onde; }
  function val(c, phi) { return c[0] * Math.cos(phi) - c[1] * Math.sin(phi); }

  /* ------------------------------------------------------------ dessin : outils */
  function prepare(cv) {
    var w = cv.clientWidth, h = cv.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    var g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = g.lineCap = 'round';
    return { g: g, w: w, h: h };
  }
  /* texte avec italique et indice : [_] marque l'indice, ex. « f_c » */
  function texte(g, s, x, y, couleur, ancre, taille, gras) {
    taille = taille || 15; var m = s.split('_'), st = (gras ? '700 ' : '');
    g.font = 'italic ' + st + taille + 'px ' + POLICE; var w = g.measureText(m[0]).width, w2 = 0;
    if (m[1]) { g.font = 'italic ' + st + taille * .72 + 'px ' + POLICE; w2 = g.measureText(m[1]).width; }
    x -= ancre === 'c' ? (w + w2) / 2 : ancre === 'd' ? w + w2 : 0;
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = couleur; g.lineWidth = 4; g.strokeStyle = 'rgba(252,252,250,.85)';
    if (m[1]) { g.strokeText(m[1], x + w, y + taille * .28); g.fillText(m[1], x + w, y + taille * .28); }
    g.font = 'italic ' + st + taille + 'px ' + POLICE; g.strokeText(m[0], x, y); g.fillText(m[0], x, y);
  }
  function droit(g, s, x, y, couleur, ancre, taille) {
    g.font = (taille || 14) + 'px ' + POLICE; g.textAlign = ancre === 'c' ? 'center' : ancre === 'd' ? 'right' : 'left'; g.textBaseline = 'middle';
    g.lineWidth = 4; g.strokeStyle = 'rgba(252,252,250,.85)'; g.strokeText(s, x, y); g.fillStyle = couleur; g.fillText(s, x, y);
  }
  function trait(g, pts, couleur, ep, tirets) {
    g.beginPath(); pts.forEach(function (p, i) { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); });
    g.setLineDash(tirets || []); g.strokeStyle = couleur; g.lineWidth = ep; g.stroke(); g.setLineDash([]);
  }
  function pointe(g, x, y, dx, dy, t, couleur) {
    var n = Math.hypot(dx, dy); if (n < 1e-6) return; dx /= n; dy /= n;
    g.beginPath(); g.moveTo(x + dx * t * .5, y + dy * t * .5); g.lineTo(x - dx * t * .5 - dy * t * .42, y - dy * t * .5 + dx * t * .42); g.lineTo(x - dx * t * .5 + dy * t * .42, y - dy * t * .5 - dx * t * .42); g.closePath(); g.fillStyle = couleur; g.fill();
  }
  function fleche(g, a, b, couleur, ep, t) { trait(g, [a, b], couleur, ep); pointe(g, b[0], b[1], b[0] - a[0], b[1] - a[1], t, couleur); }
  function poly(g, pts, fond, bord, ep) {
    g.beginPath(); pts.forEach(function (p, i) { i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath();
    if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1; g.stroke(); }
  }
  /* teinte du champ : rose pour E > 0, bleu-vert pour E < 0, gris si la fréquence est interdite */
  function teinte(v, gris, ombre, al) {
    var t = Math.min(1, Math.abs(v)), c = gris ? [120, 128, 146] : v > 0 ? [225, 29, 72] : [20, 133, 140], p = [238, 241, 246], m = Math.pow(t, .8) * .86;
    var r = [0, 1, 2].map(function (i) { return Math.round((p[i] + (c[i] - p[i]) * m) * ombre); });
    return 'rgba(' + r[0] + ',' + r[1] + ',' + r[2] + ',' + al + ')';
  }

  /* ------------------------------------------------------------ vue en perspective : z vers la droite, y vers le haut, x vers le fond */
  function scene(o) {
    var P = prepare($('cv-3d')), g = P.g, a = S.a, n = S.n, onde = ondeVue();
    var cy = Math.cos(S.lacet), sy = Math.sin(S.lacet), ct = Math.cos(S.tangage), st = Math.sin(S.tangage);
    var ech = 1, foc = 95, ox = 0, oy = 0;
    function proj(x, y, z) {
      var X = z - L / 2, D = x - a / 2, X1 = cy * X + sy * D, D1 = -sy * X + cy * D, Y1 = ct * y + st * D1, prof = ct * D1 - st * y, s = foc / (foc + prof) * ech;
      return [ox + X1 * s, oy - Y1 * s];
    }
    /* cadrage : la boîte et l'axe z remplissent la vue */
    var bx = [], by = [], petit = P.w < 520;
    [0, a].forEach(function (x) { [-H, H].forEach(function (y) { [0, L].forEach(function (z) { var c = proj(x, y, z); bx.push(c[0]); by.push(c[1]); }); }); });
    var bz = proj(0, -H, L + 4.5); bx.push(bz[0]); by.push(bz[1]);
    var gx = Math.min.apply(null, bx), dx = Math.max.apply(null, bx), hy = Math.min.apply(null, by), ly = Math.max.apply(null, by), e0 = Math.min((P.w - (petit ? 20 : 70)) / (dx - gx), (P.h - 50) / (ly - hy));
    ox = P.w / 2 - e0 * (gx + dx) / 2; oy = P.h / 2 - e0 * (hy + ly) / 2 - 2; ech = e0;
    function face(q) { return q.map(function (c) { return proj(c[0], c[1], c[2]); }); }
    var max = onde === 'tot' ? 2 : 1, hE = (H - .9) / (S.etape === 0 ? 1.25 : 2);
    var METAL = 'rgba(120,140,178,.20)', BORD = 'rgba(38,49,77,.75)';
    var pan = { x0: face([[0, -H, 0], [0, -H, L], [0, H, L], [0, H, 0]]), xa: face([[a, -H, 0], [a, -H, L], [a, H, L], [a, H, 0]]), z0: face([[0, -H, 0], [a, -H, 0], [a, H, 0], [0, H, 0]]), zL: face([[0, -H, L], [a, -H, L], [a, H, L], [0, H, L]]) };
    var zLavant = sy > .18, z0avant = sy < -.18;    /* paroi située entre l'œil et l'onde */
    function paroi(k, avant) { poly(g, pan[k], avant ? 'rgba(120,140,178,.10)' : METAL, BORD, 1.4); }

    paroi('xa', false);
    if (S.etape > 0 && !zLavant) paroi('zL', false);
    if (S.etape > 1 && !z0avant) paroi('z0', false);

    /* lignes de B dans un plan y = cte, dessinées au pied des plans */
    if (S.B) lignesB(g, o, onde, proj);

    /* repère */
    fleche(g, proj(0, -H, 0), proj(0, -H, L + 3.2), ENCRE, 1.3, 9); var q = proj(0, -H, L + 4.3); texte(g, 'z', q[0], q[1], ENCRE, 'c', 17);
    q = proj(-1.5, -H, 0); droit(g, '0', q[0], q[1] + 5, ENCRE, 'c', 14); q = proj(-1.5, -H, L); texte(g, 'L', q[0], q[1] + 5, ENCRE, 'c', 15);
    q = proj(a, H, L / 2); droit(g, 'x = a', q[0], q[1] - 12, ENCRE, 'c', 14);

    /* surface y = E(x, z) */
    var Ez = [], i, j, z, bord;
    for (j = 0; j <= NZ; j++) { z = L * j / NZ; Ez.push(val(F(o, z, onde), S.phi)); }
    var sx = [], pts = [];
    for (i = 0; i <= NX * n; i++) sx.push(Math.sin(n * Math.PI * i / (NX * n)));
    for (i = 0; i < sx.length; i++) { pts.push([]); for (j = 0; j <= NZ; j++) pts[i].push(proj(a * i / (NX * n), hE * sx[i] * Ez[j], L * j / NZ)); }
    function voile(j) {     /* les bords ouverts s'estompent */
      var u = (j + .5) / NZ, v = 1; if (S.etape < 2) v = Math.min(v, u / .07); if (S.etape < 1) v = Math.min(v, (1 - u) / .07); return Math.max(0, Math.min(1, v));
    }
    for (i = sx.length - 2; i >= 0; i--) for (var m = 0; m < NZ; m++) {
      j = sy > 0 ? NZ - 1 - m : m; bord = voile(j); if (!bord) continue;
      var s = (sx[i] + sx[i + 1]) / 2, e = s * (Ez[j] + Ez[j + 1]) / 2, pente = s * (Ez[j + 1] - Ez[j]) * hE / (L / NZ), omb = 1 - .13 * Math.max(-1, Math.min(1, pente / 2.2));
      var col = teinte(e / (S.etape === 0 ? 1 : 1.7), o.interdit, Math.min(1.06, omb), .86 * bord);
      poly(g, [pts[i][j], pts[i + 1][j], pts[i + 1][j + 1], pts[i][j + 1]], col, col, .6);
    }
    /* quelques génératrices à l'encre, et le vecteur E sur chaque premier ventre */
    var ligne = [], xm = a / (2 * n), noir = o.interdit ? 'rgba(80,88,106,.55)' : 'rgba(150,18,52,.8)';
    for (var l = 0; l < n; l++) { ligne = pts[Math.round((l + .5) * NX)].slice(S.etape < 2 ? 4 : 0, S.etape < 1 ? NZ - 3 : NZ + 1); trait(g, ligne, 'rgba(38,49,77,.45)', 1); }
    trait(g, [proj(xm, 0, 0), proj(xm, 0, L)], 'rgba(38,49,77,.35)', 1, [2, 5]);
    for (j = 4; j < NZ - 2; j += 4) { e = hE * Ez[j] * sx[Math.floor(NX / 2)]; if (Math.abs(e) > .5) fleche(g, proj(xm, 0, L * j / NZ), proj(xm, e, L * j / NZ), noir, 1.5, 7); }

    if (S.etape > 0 && zLavant) paroi('zL', true);
    if (S.etape > 1 && z0avant) paroi('z0', true);
    paroi('x0', true);
    if (o.interdit) {        /* champ résiduel sur la paroi z = 0 */
      var am = Math.hypot.apply(null, F(o, 0, 'tot')), haut = [], bas = [];
      for (i = 0; i < sx.length; i++) { haut.push(proj(a * i / (NX * n), hE * am * sx[i], 0)); bas.unshift(proj(a * i / (NX * n), -hE * am * sx[i], 0)); }
      poly(g, haut.concat(bas), 'rgba(196,74,56,.38)', '#C44A38', 2);
    }
    q = proj(0, H, L / 2); droit(g, 'x = 0', q[0], q[1] + 13, ENCRE, 'c', 14);
    legende(g, P, o);
  }
  function legende(g, P, o) {
    var x = 10, y = 14; trait(g, [[x, y], [x + 20, y]], o.interdit ? GRIS : ROSE, 2); pointe(g, x + 21, y, 1, 0, 8, o.interdit ? GRIS : ROSE); texte(g, 'E', x + 34, y, ENCRE, 'g', 16);
    if (S.B) { trait(g, [[x + 62, y], [x + 82, y]], BLEU, 1.6); pointe(g, x + 73, y, 1, 0, 8, BLEU); texte(g, 'B', x + 92, y, ENCRE, 'g', 16); }
  }
  function lignesB(g, o, onde, proj) {
    var n = S.n, a = S.a, mz = 120, mx = 10 * n, A = [], i, j, c, x, z, niveaux = onde === 'tot' && S.etape ? [.25, .75, 1.25, 1.75] : [.2, .5, .8], coul = o.interdit ? 'rgba(107,118,144,.7)' : BLEU;
    for (j = 0; j <= mz; j++) { c = val(F(o, L * j / mz, onde), S.phi + Math.PI / 2); A.push([]); for (i = 0; i <= mx; i++) A[j].push(c * Math.sin(n * Math.PI * i / mx)); }
    var fl = []; g.beginPath();
    niveaux.concat(niveaux.map(function (v) { return -v; })).forEach(function (v) {
      for (j = 0; j < mz; j++) for (i = 0; i < mx; i++) {
        var q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], w = q.map(function (e) { return A[e[1]][e[0]] - v; }), pts = [];
        for (var k = 0; k < 4; k++) { var u = w[k], t = w[(k + 1) % 4]; if ((u > 0) !== (t > 0)) { var r = u / (u - t), e1 = q[k], e2 = q[(k + 1) % 4]; pts.push([e1[0] + r * (e2[0] - e1[0]), e1[1] + r * (e2[1] - e1[1])]); } }
        for (k = 0; k + 1 < pts.length; k += 2) {
          var p1 = proj(a * pts[k][0] / mx, -H, L * pts[k][1] / mz), p2 = proj(a * pts[k + 1][0] / mx, -H, L * pts[k + 1][1] / mz); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]);
          var xi = Math.min(pts[k][0], pts[k + 1][0]), xs = Math.max(pts[k][0], pts[k + 1][0]);
          if (Math.abs(v) === niveaux[1] && i % 10 === 5 && xi <= i + .5 && xs > i + .5) {
            var s = A[j + 1][i] - A[j][i] > 0 ? -1 : 1, mzz = L * (pts[k][1] + pts[k + 1][1]) / 2 / mz, xx = a * (i + .5) / mx, d1 = proj(xx, -H, mzz), d2 = proj(xx + s * .4, -H, mzz); fl.push([d1, d2]);   /* B_x = -∂A/∂z */
          }
        }
      }
    });
    g.strokeStyle = coul; g.lineWidth = 1.25; g.stroke();
    fl.forEach(function (e) { pointe(g, e[0][0], e[0][1], e[1][0] - e[0][0], e[1][1] - e[0][1], 8, coul); });
  }

  /* ------------------------------------------------------------ champ le long de z */
  function axe(o) {
    var P = prepare($('cv-axe')), g = P.g, x0 = 26, x1 = P.w - 30, my = P.h / 2 + 2, ech = (P.h / 2 - 30) / (S.etape ? 2 : 1.25), X = function (z) { return x0 + (x1 - x0) * z / L; }, N = 240, j;
    function courbe(onde) { var p = []; for (j = 0; j <= N; j++) p.push([X(L * j / N), my - ech * val(F(o, L * j / N, onde), S.phi)]); return p; }
    function mur(x, sens) { g.fillStyle = 'rgba(120,140,178,.28)'; g.fillRect(sens > 0 ? x : x - 11, 16, 11, P.h - 32); trait(g, [[x, 16], [x, P.h - 16]], ENCRE, 1.8); }
    var tot = S.etape ? 'tot' : 'inc', h = [], b = [];
    for (j = 0; j <= N; j++) { var m = Math.hypot.apply(null, F(o, L * j / N, tot)); h.push([X(L * j / N), my - ech * m]); b.unshift([X(L * j / N), my + ech * m]); }
    poly(g, h.concat(b), o.interdit ? 'rgba(107,118,144,.13)' : 'rgba(225,29,72,.10)');
    fleche(g, [x0 - 14, my], [P.w - 6, my], ENCRE, 1.2, 8); texte(g, 'z', P.w - 8, my + 15, ENCRE, 'c', 16);
    if (S.etape > 0) mur(X(L), 1); if (S.etape > 1) mur(X(0), -1);
    if (S.etape === 1 || S.etape === 2) { trait(g, courbe('inc'), OCRE, 1.6, [6, 5]); trait(g, courbe('ref'), VIOLET, 1.6, [2, 5]); }
    trait(g, courbe(tot), o.interdit ? GRIS : ROSE, 2.6);
    var y = P.h - 12;
    if (S.etape) { droit(g, 'incidente', x0 + 4, 9, OCRE, 'g', 14); droit(g, 'réfléchie', x0 + 78, 9, VIOLET, 'g', 14); droit(g, 'somme', x0 + 152, 9, o.interdit ? GRIS : ROSE, 'g', 14); }
    if (o.prop) {
      var lg = 2 * Math.PI / o.k, d = S.etape ? lg / 2 : lg, zb = S.etape ? L : L * .5 + d / 2, za = zb - d;
      if (S.etape) for (var z = L; z > -1e-6; z -= d) { g.beginPath(); g.arc(X(z), my, 4, 0, 7); g.fillStyle = '#FCFCFA'; g.fill(); g.strokeStyle = ENCRE; g.lineWidth = 1.5; g.stroke(); }
      if (za > 0) { fleche(g, [X((za + zb) / 2), y], [X(za) + 4, y], GRIS, 1.3, 7); fleche(g, [X((za + zb) / 2), y], [X(zb) - 4, y], GRIS, 1.3, 7); texte(g, S.etape ? 'π/k' : '2π/k', X((za + zb) / 2), y - 1, ENCRE, 'c', 15); }
    } else { var dl = 1 / o.k; if (dl < L) { fleche(g, [X(0), y], [X(dl), y], GRIS, 1.3, 7); texte(g, '1/κ', X(dl) + 8, y, ENCRE, 'g', 15); } }
    if (o.interdit) { var r = Math.hypot.apply(null, F(o, 0, 'tot')) * ech; trait(g, [[X(0), my - r], [X(0), my + r]], '#C44A38', 5); }
  }

  /* ------------------------------------------------------------ f(k) */
  var KM = 2 * Math.PI * FMAX / C, D = {};
  function dispersion(o) {
    var P = prepare($('cv-disp')), g = P.g, x0 = 46, x1 = P.w - 22, y0 = P.h - 30, y1 = 20, X = function (k) { return x0 + (x1 - x0) * k / KM; }, Y = function (f) { return y0 - (y0 - y1) * f / FMAX; }, k, p, n;
    D = { y0: y0, y1: y1 };
    if (Y(o.fc) > y1) { g.fillStyle = 'rgba(107,118,144,.10)'; g.fillRect(x0, Math.max(y1, Y(o.fc)), x1 - x0, y0 - Math.max(y1, Y(o.fc))); }
    fleche(g, [x0, y0], [x1 + 14, y0], ENCRE, 1.2, 8); fleche(g, [x0, y0], [x0, y1 - 12], ENCRE, 1.2, 8); texte(g, 'k', x1 + 10, y0 + 15, ENCRE, 'c', 16); texte(g, 'f', x0 - 14, y1 - 8, ENCRE, 'c', 16);
    trait(g, [[X(0), Y(0)], [X(KM), Y(FMAX)]], GRIS, 1.1, [4, 5]); texte(g, 'f = ck/2π', X(KM * .56), Y(FMAX * .56) + 22, GRIS, 'g', 14);
    if (S.etape === 2) for (p = 1; p * Math.PI / L < KM; p++) { k = p * Math.PI / L; if (mode(p) > FMAX) break; trait(g, [[X(k), y0], [X(k), Y(mode(p))], [x0, Y(mode(p))]], 'rgba(47,125,74,.32)', 1); }
    for (n = 1; n <= 3; n++) { if (coupure(n) > FMAX) continue; var c = []; for (k = 0; k <= KM; k += KM / 90) { var f = C / 2 * Math.sqrt(n * n / (S.a * S.a) + k * k / Math.PI / Math.PI); if (f > FMAX) break; c.push([X(k), Y(f)]); }
      trait(g, c, n === S.n ? BLEU : 'rgba(42,107,196,.28)', n === S.n ? 2.6 : 1.4); }
    if (o.fc < FMAX) texte(g, 'f_c', x0 - 8, Y(o.fc), BLEU, 'd', 16, true);
    if (S.etape === 2) for (p = 1; p * Math.PI / L < KM; p++) { if (mode(p) > FMAX) break; g.beginPath(); g.arc(X(p * Math.PI / L), Y(mode(p)), 4, 0, 7); g.fillStyle = VERT; g.fill(); }
    if (S.etape === 2) { droit(g, 'π/L', X(Math.PI / L), y0 + 15, VERT, 'c', 13); droit(g, '2π/L', X(2 * Math.PI / L) + 9, y0 + 15, VERT, 'c', 13); }
    var kx = o.prop ? X(o.k) : x0; if (kx > x0) trait(g, [[kx, y0], [kx, Y(S.f)], [x0, Y(S.f)]], 'rgba(225,29,72,.55)', 1.2, [3, 4]);
    g.beginPath(); g.arc(kx, Y(S.f), 7.5, 0, 7); g.fillStyle = o.interdit || !o.prop ? '#FCFCFA' : ROSE; g.fill(); g.strokeStyle = o.interdit ? '#C44A38' : ROSE; g.lineWidth = 2.6; g.stroke();
  }

  /* ------------------------------------------------------------ textes et réglages */
  function nb(x, d) { return x.toFixed(d).replace('.', ','); }
  function dit(o) {
    var n = S.n, b, t, c = BLEU, plusieurs = n > 1;
    if (S.etape === 2 && o.permis) { b = 'n = ' + n + ', p = ' + o.p; c = VERT; t = (o.p > 1 ? o.p + ' demi-longueurs d’onde tiennent' : 'Une demi-longueur d’onde tient') + ' exactement entre z = 0 et z = L : le champ s’annule sur les quatre parois.'; }
    else if (!o.prop) { c = '#C44A38'; t = S.etape === 2 ? 'Sous la coupure, le champ ne peut pas s’annuler à la fois en z = 0 et en z = L.' : (plusieurs ? n + ' demi-longueurs d’onde ne tiennent plus' : 'Une demi-longueur d’onde ne tient plus') + ' entre les deux plans : le champ oscille sur place et s’éteint le long de z.'; }
    else if (S.etape === 2) { b = 'Fréquence interdite'; c = '#C44A38'; t = 'La somme s’annule en z = L, mais pas en z = 0 où le métal l’impose aussi.'; }
    else if (S.etape === 1) { b = 'Stationnaire'; t = 'En z = L, l’onde réfléchie compense l’onde incidente à chaque instant. Dans la somme, les nœuds et les ventres restent en place.'; if (S.onde !== 'tot') { b = 'Progressive'; t = S.onde === 'inc' ? 'L’onde incidente seule avance vers la paroi : elle n’y est pas nulle.' : 'L’onde réfléchie seule repart vers les z décroissants, avec le même profil entre les plans.'; } }
    else { b = 'Progressive'; t = 'Le champ reste nul sur les deux plans : le profil en x est figé et l’ensemble glisse le long de z.'; }
    if (!o.prop) $('cv-badge').innerHTML = '<i>f</i> &lt; <i>f</i><sub>c</sub>'; else $('cv-badge').textContent = b;
    $('cv-badge').style.setProperty('--etat', c); if ($('cv-phrase').textContent !== t) $('cv-phrase').textContent = t;
    $('cv-fo').textContent = nb(S.f, 2) + ' GHz'; $('cv-ao').textContent = nb(S.a, 1) + ' cm'; $('cv-f').value = S.f; $('cv-a').value = S.a;
    $('cv-ondes').hidden = S.etape !== 1; $('cv-modes').hidden = S.etape !== 2;
    presse('[data-etape]', 'etape', S.etape); presse('[data-n]', 'n', n); presse('[data-onde]', 'onde', S.onde);
    $('cv-B').setAttribute('aria-pressed', S.B); $('cv-pause').textContent = S.joue ? 'pause' : 'lecture';
    if (S.etape === 2) { racine.querySelector('[data-mode="1"]').disabled = voisin(1) === null; racine.querySelector('[data-mode="-1"]').disabled = voisin(-1) === null; }
  }
  function presse(sel, cle, v) { racine.querySelectorAll(sel).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[cle] === String(v)); }); }
  function voisin(sens) {
    var r = null, p, f; for (p = 1; p < 40; p++) { f = mode(p); if (f < FMIN || f > FMAX) continue; if (sens > 0 && f > S.f + 1e-6) return f; if (sens < 0 && f < S.f - 1e-6) r = f; } return r;
  }
  function regleF(f) {       /* dans la cavité, la fréquence s'accroche aux valeurs permises toutes proches */
    S.f = Math.max(FMIN, Math.min(FMAX, f)); if (S.etape === 2) for (var p = 1; p < 40; p++) if (mode(p) <= FMAX && Math.abs(mode(p) - S.f) < .025) S.f = mode(p);
  }
  function change(fait) {    /* a ou n change : un mode permis le reste */
    var o = etat(), p = S.etape === 2 && o.permis ? o.p : 0; fait(); if (p) { while (p > 1 && mode(p) > FMAX) p--; if (mode(p) <= FMAX) S.f = mode(p); } maj();
  }
  function maj() { dit(etat()); dessine(); }
  function dessine() { var o = etat(); scene(o); axe(o); dispersion(o); }

  $('cv-f').addEventListener('input', function () { regleF(+this.value); maj(); });
  $('cv-a').addEventListener('input', function () { var v = +this.value; change(function () { S.a = v; }); });
  racine.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.etape) { S.etape = +d.etape; S.onde = 'tot'; maj(); }
    else if (d.n) change(function () { S.n = +d.n; });
    else if (d.onde) { S.onde = d.onde; maj(); }
    else if (d.mode) { var f = voisin(+d.mode); if (f !== null) S.f = f; maj(); }
    else if (b.id === 'cv-B') { S.B = !S.B; maj(); }
    else if (b.id === 'cv-pause') { S.joue = !S.joue; maj(); }
  });
  function glisse(cv, debut, bouge) {
    var actif = false; cv.addEventListener('pointerdown', function (e) { actif = true; cv.setPointerCapture(e.pointerId); debut(e); });
    cv.addEventListener('pointermove', function (e) { if (actif) bouge(e); }); ['pointerup', 'pointercancel'].forEach(function (t) { cv.addEventListener(t, function () { actif = false; }); });
  }
  var der;
  glisse($('cv-3d'), function (e) { der = [e.clientX, e.clientY]; }, function (e) {
    S.lacet = Math.max(-.85, Math.min(.85, S.lacet - (e.clientX - der[0]) * .006)); S.tangage = Math.max(.12, Math.min(1.35, S.tangage + (e.clientY - der[1]) * .006)); der = [e.clientX, e.clientY]; dessine();
  });
  function versF(e) { var r = $('cv-disp').getBoundingClientRect(); regleF((D.y0 - (e.clientY - r.top)) / (D.y0 - D.y1) * FMAX); maj(); }
  glisse($('cv-disp'), versF, versF);

  var avant = 0;
  function boucle(t) {
    var dt = Math.min(.05, (t - avant) / 1000); avant = t;
    if (S.joue && !document.hidden) { S.phi = (S.phi + 2 * Math.PI * .1 * S.f * dt) % (2 * Math.PI); dessine(); }
    requestAnimationFrame(boucle);
  }
  new ResizeObserver(dessine).observe(racine);
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('italic 15px "Averia Serif Libre"'), document.fonts.load('700 15px "Averia Serif Libre"')]).then(dessine, dessine);
  maj(); requestAnimationFrame(boucle);
})();
