/* sim-electron.js — électron face à un puits ou une barrière |x| < a (fiche-quantique, S10 et S11).
   Longueurs en nm, énergies en eV.  φ'' = -(E - V)/K φ, K = ħ²/2m.  Dans la zone centrale, q² = (E - V)/K peut être négatif :
   on n'utilise que cos(qx) et sin(qx)/q, réels dans les deux cas. */
window.Sim && Sim.page('electron', function () {
  'use strict';
  var K = .0381, PI = Math.PI, EM = 32, S = { etape: 0, type: 'puits', E: 4, V: 8.7, a: .1, onde: 'tot' }, th = 0, tp = 0, pq = null;
  var cam = { lacet: -.32, tangage: .42, min: -.2, max: 1.3, limite: 1.2, foc: 12 };
  function U() { return S.type === 'puits' ? -S.V : S.V; }
  function cs(q2, x) { var r = Math.sqrt(Math.abs(q2)); if (r * Math.abs(x) < 1e-5) return [1, x]; return q2 > 0 ? [Math.cos(r * x), Math.sin(r * x) / r] : [Math.cosh(r * x), Math.sinh(r * x) / r]; }
  /* état stationnaire d'énergie E : t, r complexes pour une onde incidente d'amplitude 1 */
  function etat(k) {
    var q2 = k * k - U() / K, c = cs(q2, 2 * S.a), re = c[0], im = -(k * k + q2) / (2 * k) * c[1], n = re * re + im * im, p = -2 * k * S.a, x = Math.cos(p), y = Math.sin(p);
    var F = [(x * re + y * im) / n, (y * re - x * im) / n], m = c[1] * (q2 - k * k) / (2 * k);
    return { k: k, q2: q2, F: F, B: [-m * F[1], m * F[0]], T: F[0] * F[0] + F[1] * F[1] };
  }
  function phi(s, x) {
    var a = S.a, k = s.k, c, d; if (x < -a) { c = Math.cos(k * x); d = Math.sin(k * x); return [c + s.B[0] * c + s.B[1] * d, d - s.B[0] * d + s.B[1] * c]; }
    if (x > a) { c = Math.cos(k * x); d = Math.sin(k * x); return [s.F[0] * c - s.F[1] * d, s.F[0] * d + s.F[1] * c]; }
    c = Math.cos(k * a); d = Math.sin(k * a); var v = [s.F[0] * c - s.F[1] * d, s.F[0] * d + s.F[1] * c], w = [-k * v[1], k * v[0]], u = cs(s.q2, x - a); return [v[0] * u[0] + w[0] * u[1], v[1] * u[0] + w[1] * u[1]];
  }
  function T(E) { return etat(Math.sqrt(E / K)).T; }
  function k0() { return Math.sqrt(S.E / K); }
  function sx() { return Math.max(.3, 3.4 / k0()); }
  function portee() { return S.etape ? 5.4 * sx() : Sim.borne(9 / k0(), .7, 2.2); }
  /* paquet d'ondes : somme d'états stationnaires, poids gaussien */
  function paquet() {
    var n = 440, M = 64, R = portee(), s = sx(), sk = 1 / (2 * s), x0 = -2.9 * s, o = { n: n, M: M, re: [], im: [], w: [], E: [], x: [] }, i, j;
    for (i = 0; i <= n; i++) o.x.push(-R + 2 * R * i / n);
    var tot = 0; for (j = 0; j < M; j++) { var k = k0() + sk * 3 * (2 * j / (M - 1) - 1); if (k < .02) k = .02; var e = etat(k), g = Math.exp(-Math.pow((k - k0()) / (2 * sk), 2)); tot += g; o.w.push([g, -k * x0]); o.E.push(k * k); var A = new Float32Array(n + 1), B = new Float32Array(n + 1); for (i = 0; i <= n; i++) { var p = phi(e, o.x[i]); A[i] = p[0]; B[i] = p[1]; } o.re.push(A); o.im.push(B); }
    o.norme = 1 / tot; o.vit = 5.8 * s / 5.5 / (2 * k0()); return o;
  }
  function ondePaquet() {
    if (!pq) pq = paquet(); var A = new Float32Array(pq.n + 1), B = new Float32Array(pq.n + 1), t = tp * pq.vit; for (var j = 0; j < pq.M; j++) { var f = pq.w[j][1] - (pq.E[j] - k0() * k0()) * t - th * .6, c = Math.cos(f) * pq.w[j][0] * pq.norme, d = Math.sin(f) * pq.w[j][0] * pq.norme, r = pq.re[j], m = pq.im[j]; for (var i = 0; i <= pq.n; i++) { A[i] += c * r[i] - d * m[i]; B[i] += c * m[i] + d * r[i]; } }
    var g = 0, h = 0; for (i = 0; i <= pq.n; i++) { var v = A[i] * A[i] + B[i] * B[i]; h += v; if (pq.x[i] > 0) g += v; } return { x: pq.x, re: A, im: B, droite: g / h };
  }
  function stationnaire(s) { var n = 440, R = portee(), o = { x: [], re: [], im: [] }, c = Math.cos(th), d = Math.sin(th); for (var i = 0; i <= n; i++) { var x = -R + 2 * R * i / n, p = phi(s, x); o.x.push(x); o.re.push(p[0] * c + p[1] * d); o.im.push(p[1] * c - p[0] * d); } return o; }

  var R2, onde;
  var sim = Sim({
    etat: S, camera: cam, aria: 'Fonction d’onde complexe de l’électron le long de l’axe, en perspective',
    etapes: ['Énergie bien définie', 'Paquet d’ondes'],
    reglages: [
      { type: 'choix', cle: 'type', nom: 'L’atome est', options: [['puits', 'un puits'], ['barriere', 'une barrière']] },
      { type: 'curseur', cle: 'E', nom: 'Énergie <i>E</i>', min: .05, max: EM, pas: .05, dit: function () { return Sim.nb(S.E, 2) + ' eV'; } },
      { type: 'curseur', cle: 'V', nom: '<i>V</i><sub>0</sub>', min: 0, max: 20, pas: .1, dit: function () { return Sim.nb(S.V, 1) + ' eV'; } },
      { type: 'curseur', cle: 'a', nom: 'Largeur 2<i>a</i>', min: .04, max: .25, pas: .005, dit: function () { return Sim.nb(2 * S.a, 2) + ' nm'; } },
      { type: 'choix', cle: 'onde', nom: 'Onde', options: [['tot', 'totale'], ['sep', 'incidente et réfléchie']], si: function () { return S.etape === 0; } },
      { type: 'boutons', nom: '', boutons: [['hélium : <i>E</i> = 0,7 eV', function () { S.type = 'puits'; S.V = 8.7; S.a = .1; S.E = .7; pq = null; tp = 0; }]], si: function () { return S.type === 'puits'; } }
    ],
    graphes: [
      { titre: 'Probabilité de présence et énergie potentielle', aria: 'Densité de probabilité et potentiel en fonction de x' },
      { titre: 'Transmission selon l’énergie : glisser le point', aria: 'Coefficient de transmission en fonction de l’énergie', curseur: 'ew-resize', tire: function (x) { var e = R2.x(x); S.E = Sim.borne(e * e, .05, EM); pq = null; tp = 0; } }
    ],
    note: 'La fonction d’onde est complexe : sa partie réelle est portée vers le haut, sa partie imaginaire vers le fond, et <i>|ψ|</i> est la distance à l’axe. La vue se tourne à la souris ou au doigt.',
    change: function (cle) { pq = null; tp = 0; if (cle === 'type') { if (S.type === 'barriere') { S.V = 10; S.E = 6; } else { S.V = 8.7; S.E = 4; } } if (cle === 'etape') S.onde = 'tot'; },
    avance: function (dt) { th = (th + 2.4 * dt) % (2 * PI * 5); if (S.etape) { tp += dt; if (tp > 6.6) tp = 0; } },
    dit: function () {
      var s = etat(k0()), n = Math.round(2 * S.a * Math.sqrt(Math.max(0, s.q2)) / PI), b = '<i>T</i> = ' + (s.T < .01 ? Sim.nb(s.T * 100, 2) + ' %' : Sim.nb(s.T * 100, 0) + ' %');
      if (S.etape) return { badge: b, couleur: Sim.VIOLET, phrase: S.type === 'barriere' && S.E < S.V ? 'Le paquet se partage : une petite partie se retrouve de l’autre côté de la barrière, le reste repart. L’électron, lui, sera trouvé d’un seul côté.' : 'Le paquet se partage en une partie transmise et une partie réfléchie. L’électron, lui, sera trouvé d’un seul côté.' };
      if (s.T > .995 && n > 0 && S.V > 0) return { badge: b, couleur: Sim.VERT, phrase: (n > 1 ? n + ' demi-longueurs d’onde tiennent' : 'Une demi-longueur d’onde tient') + ' dans l’atome : les ondes réfléchies sur ses deux bords se détruisent. À gauche, l’hélice garde un rayon constant : l’atome est transparent.' };
      if (S.type === 'puits') return { badge: b, couleur: Sim.BLEU, phrase: 'Une partie de l’onde se réfléchit, alors que le puits attire l’électron. À gauche, les ondes incidente et réfléchie interfèrent et l’hélice s’aplatit.' };
      return S.E < S.V ? { badge: b, couleur: Sim.OCRE, phrase: 'Un électron classique rebondirait toujours. L’onde décroît dans la barrière sur 1/<i>k</i><sub>2</sub> = ' + Sim.nb(1 / Math.sqrt(Math.max(1e-6, -s.q2)), 2) + ' nm : il en reste un peu de l’autre côté.' }
        : { badge: b, couleur: Sim.BLEU, phrase: 'L’énergie dépasse la barrière, et pourtant une partie de l’onde se réfléchit.' };
    },
    dessine: function (P, G) { var s = etat(k0()); onde = S.etape ? ondePaquet() : stationnaire(s); scene(P, s); densite(G[0], s); transmission(G[1]); }
  });

  function scene(P, s) {
    var g = P.g, R = portee(), LX = 2.4, h = .42, q = Sim.camera(P, cam, [[-LX, -.85, 0], [LX, -.85, 0], [-LX, .95, 0], [LX, .95, 0], [LX * 1.04, 0, 0]], 18), aa = S.a / R * LX, i;
    function X(x) { return x / R * LX; }
    var c = U() < 0 ? '42,107,196' : '196,74,56', y = .82, z = .62;
    function boite(faces, al) { faces.forEach(function (f) { Sim.poly(g, f.map(function (e) { return q(e[0] * aa, e[1] * y, e[2] * z); }), 'rgba(' + c + ',' + al + ')', 'rgba(' + c + ',.45)', 1); }); }
    var ps = cam.lacet > 0 ? 1 : -1; if (S.V > 0) boite([[[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[ps, -1, -1], [ps, 1, -1], [ps, 1, 1], [ps, -1, 1]]], .10);
    Sim.fleche(g, q(-LX, 0, 0), q(LX * 1.03, 0, 0), Sim.ENCRE, 1.2, 8); var e = q(LX * 1.05, 0, 0); Sim.texte(g, 'x', e[0] + 8, e[1], Sim.ENCRE, 'c', 16);
    var o0 = q(-LX, 0, 0), a1 = q(-LX, .55, 0), a2 = q(-LX, 0, .55); Sim.fleche(g, o0, a1, Sim.GRIS, 1.2, 7); Sim.fleche(g, o0, a2, Sim.GRIS, 1.2, 7); Sim.texte(g, 'Re ψ', a1[0], a1[1] - 11, Sim.GRIS, 'c', 14); Sim.texte(g, 'Im ψ', a2[0] - 6, a2[1] - 9, Sim.GRIS, 'c', 14);
    function helice(re, im, xs, coul, ep, voile) {
      var n = xs.length, ax = [], p = []; for (i = 0; i < n; i++) { ax.push(q(X(xs[i]), 0, 0)); p.push(q(X(xs[i]), h * re[i], h * im[i])); }
      [1, -1].forEach(function (cote) { for (i = 0; i + 1 < n; i++) if ((im[i] >= 0 ? 1 : -1) === cote) { if (voile) Sim.poly(g, [ax[i], p[i], p[i + 1], ax[i + 1]], 'rgba(' + voile + ',' + (cote > 0 ? .13 : .2) + ')'); g.globalAlpha = cote > 0 ? .55 : 1; Sim.trait(g, [p[i], p[i + 1]], coul, cote > 0 ? ep * .7 : ep); g.globalAlpha = 1; } });
    }
    if (S.etape || S.onde === 'tot') helice(onde.re, onde.im, onde.x, Sim.VIOLET, 3, '115,80,181');
    else {
      var xs = [], r1 = [], i1 = [], r2 = [], i2 = [], n; for (n = 0; n <= 220; n++) { var x = -R + (R - S.a) * n / 220, f = s.k * x - th, b = -s.k * x - th; xs.push(x); r1.push(Math.cos(f)); i1.push(Math.sin(f)); r2.push(s.B[0] * Math.cos(b) - s.B[1] * Math.sin(b)); i2.push(s.B[0] * Math.sin(b) + s.B[1] * Math.cos(b)); }
      helice(r2, i2, xs, Sim.ROUGE, 2.4, '196,74,56'); helice(r1, i1, xs, Sim.OCRE, 2.4); var d = onde.x.map(function (v, j) { return j; }).filter(function (j) { return onde.x[j] >= -S.a; }); helice(d.map(function (j) { return onde.re[j]; }), d.map(function (j) { return onde.im[j]; }), d.map(function (j) { return onde.x[j]; }), Sim.VIOLET, 3, '115,80,181');
      Sim.droit(g, 'incidente', 10, 13, Sim.OCRE, 'g', 15); Sim.droit(g, 'réfléchie', 84, 13, Sim.ROUGE, 'g', 15); Sim.droit(g, 'transmise', 156, 13, Sim.VIOLET, 'g', 15);
    }
    if (S.V > 0) { boite([[[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]]], .05); var l = q(0, y + .07, z); Sim.droit(g, U() < 0 ? 'puits' : 'barrière', l[0], l[1] - 6, 'rgb(' + c + ')', 'c', 15); }
    if (S.etape) { Sim.droit(g, 'à gauche ' + Math.round(100 * (1 - onde.droite)) + ' %', P.w * .24, P.h - 14, Sim.ENCRE, 'c', 15); Sim.droit(g, 'à droite ' + Math.round(100 * onde.droite) + ' %', P.w * .78, P.h - 14, Sim.ENCRE, 'c', 15); }
  }
  function densite(P, s) {
    var g = P.g, R = portee(), u = U(), lo = Math.min(0, u) - 1.5, hi = Math.max(S.E + 1, Math.max(u, 0) + 1, 6), H = (hi - lo) * .75; hi = Math.max(hi, S.E + H * 1.05); var r = Sim.repere(P, -R, R, lo, hi, [14, 24, 26, 44]);
    var v = [[r.X(-R), r.Y(0)], [r.X(-S.a), r.Y(0)], [r.X(-S.a), r.Y(u)], [r.X(S.a), r.Y(u)], [r.X(S.a), r.Y(0)], [r.X(R), r.Y(0)]]; Sim.poly(g, v.concat([[r.x1, r.y0], [r.x0, r.y0]]), 'rgba(120,140,178,.18)'); Sim.trait(g, v, Sim.ENCRE, 2);
    var p = onde.x.map(function (x, i) { return [r.X(x), r.Y(S.E + H * Math.min(1.02, (onde.re[i] * onde.re[i] + onde.im[i] * onde.im[i]) / 4 * (S.etape ? 2 : 1)))]; });
    Sim.poly(g, p.concat([[r.x1, r.Y(S.E)], [r.x0, r.Y(S.E)]]), 'rgba(115,80,181,.20)'); Sim.trait(g, p, Sim.VIOLET, 2.2); Sim.trait(g, [[r.x0, r.Y(S.E)], [r.x1, r.Y(S.E)]], Sim.ROSE, 1.4, [6, 4]);
    Sim.texte(g, 'E', r.x0 - 8, r.Y(S.E), Sim.ROSE, 'd', 16, true); if (Math.abs(r.Y(0) - r.Y(S.E)) > 15) Sim.droit(g, '0', r.x0 - 8, r.Y(0), Sim.GRIS, 'd', 13); if (S.V > 0 && Math.abs(r.Y(u) - r.Y(S.E)) > 15 && Math.abs(r.Y(u) - r.Y(0)) > 15) Sim.texte(g, u < 0 ? '−V_0' : 'V_0', r.x0 - 4, r.Y(u), Sim.GRIS, 'd', 14);
    Sim.texte(g, '|ψ|²', r.x1 - 4, r.Y(S.E) - 14, Sim.VIOLET, 'd', 15); Sim.texte(g, 'x', r.x1 + 12, r.y0 + 10, Sim.ENCRE, 'c', 16); Sim.droit(g, Sim.nb(-R, 1) + ' nm', r.x0, r.y0 + 13, Sim.GRIS, 'g', 13); Sim.droit(g, Sim.nb(R, 1) + ' nm', r.x1, r.y0 + 13, Sim.GRIS, 'd', 13);
  }
  function transmission(P) {
    var g = P.g, m = Math.sqrt(EM), R = R2 = Sim.repere(P, 0, m, 0, 1, [22, 26, 32, 40]);
    if (S.type === 'barriere' && S.V > 0) { Sim.trait(g, [[R.X(0), R.Y(0)], [R.X(Math.sqrt(S.V)), R.Y(0)], [R.X(Math.sqrt(S.V)), R.Y(1)], [R.X(m), R.Y(1)]], Sim.GRIS, 1.5, [5, 5]); Sim.droit(g, 'particule classique', R.X(Math.sqrt(S.V)) - 8, R.Y(.93), Sim.GRIS, 'd', 13); Sim.texte(g, 'V_0', R.X(Math.sqrt(S.V)), R.y0 + 15, Sim.ROUGE, 'c', 14); }
    else Sim.trait(g, [[R.X(0), R.Y(1)], [R.X(m), R.Y(1)]], 'rgba(107,118,144,.5)', 1, [3, 4]);
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 14, R.y0], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 12], Sim.ENCRE, 1.2, 8); Sim.texte(g, 'T', R.x0 - 8, R.y1 - 10, Sim.ENCRE, 'd', 16); Sim.droit(g, '1', R.x0 - 8, R.Y(1) + 8, Sim.GRIS, 'd', 13); Sim.texte(g, 'E', R.x1 + 12, R.y0 - 14, Sim.ENCRE, 'c', 16);
    [1, 5, 10, 20, 30].forEach(function (e) { var x = R.X(Math.sqrt(e)); Sim.trait(g, [[x, R.y0 - 3], [x, R.y0 + 3]], Sim.ENCRE, 1); if (S.type === 'puits' || Math.abs(Math.sqrt(e) - Math.sqrt(S.V)) > .45) Sim.droit(g, e + (e === 30 ? ' eV' : ''), x, R.y0 + 15, Sim.GRIS, 'c', 13); });
    Sim.courbe(g, R, function (x) { return T(Math.max(1e-4, x * x)); }, 0, m, Sim.VIOLET, 2.6, null, 320);
    if (S.V > 0) for (var n = 1; n < 9; n++) { var E = K * Math.pow(n * PI / (2 * S.a), 2) + U(); if (E > .02 && E < EM) Sim.rond(g, R.X(Math.sqrt(E)), R.Y(1), 4, Sim.VERT); }
    Sim.trait(g, [[R.X(Math.sqrt(S.E)), R.y0], [R.X(Math.sqrt(S.E)), R.Y(T(S.E))]], 'rgba(225,29,72,.5)', 1.2, [3, 4]); Sim.rond(g, R.X(Math.sqrt(S.E)), R.Y(T(S.E)), 7, Sim.ROSE);
  }
  sim.maj();
});
