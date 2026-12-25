/* sim-superposition.js — superposition d'états dans un puits infini (fiche-quantique, S2).
   x en unités de a, temps tel que E1/ħ = 1, donc En/ħ = n².  ψ = Σ cn √2 sin(nπx) exp(-i n² t).  Valeurs affichées : électron, a = 1 nm. */
window.Sim && Sim.page('superposition', function () {
  'use strict';
  var PI = Math.PI, E1 = .376, H = 4.136, NX = 240, S = { etape: 0, n: 1, m: 2, p: 50, comp: true }, t = 0, LX = 2.1, paq = null, tapis = document.createElement('canvas'), tapisOk = false;
  var cam = { lacet: -.36, tangage: .38, min: -.1, max: 1.3, limite: 1.2, foc: 12 };
  var SIN = []; for (var n = 0; n <= 44; n++) { SIN.push(new Float32Array(NX + 1)); for (var i = 0; i <= NX; i++) SIN[n][i] = Math.SQRT2 * Math.sin(n * PI * i / NX); }
  /* états occupés : [n, Re c, Im c] */
  function etats() {
    if (S.etape === 0) return [[S.n, 1, 0]]; if (S.etape === 1) return [[1, Math.sqrt(1 - S.p / 100), 0], [S.m, Math.sqrt(S.p / 100), 0]].filter(function (c) { return c[1] > 1e-6; });
    if (paq) return paq; paq = []; var s2 = 0, x0 = .3, sg = .1, k0 = 10 * PI; for (var n = 1; n <= 44; n++) { var a = 0, b = 0; for (var i = 0; i <= NX; i++) { var x = i / NX, w = Math.exp(-(x - x0) * (x - x0) / (4 * sg * sg)) * SIN[n][i]; a += w * Math.cos(k0 * x); b += w * Math.sin(k0 * x); } paq.push([n, a, b]); s2 += a * a + b * b; }
    paq.forEach(function (c) { c[1] /= Math.sqrt(s2); c[2] /= Math.sqrt(s2); }); paq = paq.filter(function (c) { return c[1] * c[1] + c[2] * c[2] > 1e-6; }); return paq;
  }
  function psi(L, t) { var A = new Float32Array(NX + 1), B = new Float32Array(NX + 1); L.forEach(function (c) { var f = c[0] * c[0] * t, o = Math.cos(f), s = Math.sin(f), a = c[1] * o + c[2] * s, b = c[2] * o - c[1] * s, u = SIN[c[0]]; for (var i = 0; i <= NX; i++) { A[i] += a * u[i]; B[i] += b * u[i]; } }); return { re: A, im: B }; }
  function rho(o) { return Array.from(o.re, function (a, i) { return a * a + o.im[i] * o.im[i]; }); }
  function moyenne(r) { var s = 0, q = 0; r.forEach(function (v, i) { s += v * i / NX; q += v; }); return s / q; }
  function periode() { return 2 * PI / (S.m * S.m - 1); }
  function stat() { var m = 0, q = 0; etats().forEach(function (c) { var p = c[1] * c[1] + c[2] * c[2], e = c[0] * c[0]; m += p * e; q += p * e * e; }); return { E: m, d: Math.sqrt(Math.max(0, q - m * m)) }; }
  var FS = H / E1 / (2 * PI);      /* 1 unité de temps en fs : h/E1 = 2π unités */
  function fs(u) { return Sim.nb(u * FS, u * FS < 3 ? 2 : 1) + ' fs'; }

  var R1, onde;
  var sim = Sim({
    etat: S, camera: cam, aria: 'Fonction d’onde complexe dans un puits infini, en perspective',
    etapes: ['Un état stationnaire', 'Deux états superposés', 'Un paquet d’ondes'],
    reglages: [
      { type: 'choix', cle: 'n', nom: 'État <i>n</i> =', options: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], si: function () { return S.etape === 0; } },
      { type: 'choix', cle: 'm', nom: 'État 1 avec l’état', options: [[2, '2'], [3, '3'], [4, '4']], si: function () { return S.etape === 1; } },
      { type: 'curseur', cle: 'p', nom: 'Part du second état', min: 0, max: 100, pas: 1, dit: function () { return S.p + ' %'; }, si: function () { return S.etape === 1; } },
      { type: 'bascule', cle: 'comp', nom: 'les deux états', si: function () { return S.etape === 1; } },
      { type: 'boutons', cle: 'aller', nom: 'Aller à', boutons: [['<i>t</i> = 0', function () { t = 0; }], ['<i>T</i>/4', function () { t = periode() / 4; S.joue = false; }], ['<i>T</i>/2', function () { t = periode() / 2; S.joue = false; }]], si: function () { return S.etape === 1; } },
      { type: 'boutons', nom: '', boutons: [['relancer', function () { t = 0; }]], si: function () { return S.etape === 2; } }
    ],
    graphes: [
      { titre: function () { return S.etape === 2 ? 'Densité au fil du temps : glisser l’instant' : 'Densité de probabilité'; }, aria: 'Densité de probabilité dans le puits', curseur: 'ns-resize', libre: function () { return S.etape < 2; }, tire: function (x, y) { if (S.etape === 2) t = Sim.borne(R1.y(y), 0, 2 * PI); } },
      { titre: 'Résultats possibles d’une mesure d’énergie', aria: 'Probabilités des niveaux d’énergie' }
    ],
    note: 'La partie réelle de <i>ψ</i> est portée vers le haut, sa partie imaginaire vers le fond. Valeurs pour un électron dans un puits de 1 nm. La vue se tourne à la souris ou au doigt.',
    change: function (cle) { if (cle !== 'comp' && cle !== 'p') t = 0; },
    avance: function (dt) { t += dt * [.9, S.m === 2 ? .75 : S.m === 3 ? .32 : .18, .11][S.etape]; if (S.etape === 2 && t > 2 * PI) t = 0; },
    dit: function () {
      var s = stat();
      if (S.etape === 0) return { badge: 'Densité fixe', couleur: Sim.BLEU, phrase: '<i>ψ</i> tourne comme une corde à sauter, d’autant plus vite que l’énergie est grande. Sa distance à l’axe ne change pas : rien d’observable ne bouge.' };
      if (S.etape === 1) { if (S.p < 1 || S.p > 99) return { badge: 'Densité fixe', couleur: Sim.BLEU, phrase: 'Un seul état présent : la densité ne bouge plus.' }; return { badge: '<i>T</i> = ' + fs(periode()), couleur: Sim.VERT, phrase: 'Les deux états tournent à des vitesses différentes : tantôt ils s’ajoutent à gauche, tantôt à droite' + (S.m === 3 ? ' (ici, au centre puis sur les bords)' : '') + '. Tout revient quand le plus rapide a pris un tour d’avance : <i>T</i> = <i>h</i>/(<i>E</i><sub>' + S.m + '</sub> − <i>E</i><sub>1</sub>), et Δ<i>E</i> × <i>T</i> = ' + Sim.nb(Math.sqrt(S.p * (100 - S.p)) / 100, 2) + ' <i>h</i>.' }; }
      var u = t / (2 * PI); return { badge: '<i>t</i> = ' + fs(t), couleur: Sim.VIOLET, phrase: u < .06 ? 'Beaucoup d’états ensemble : une bosse étroite se forme, file vers la paroi et rebondit.' : Math.abs(u - .5) < .02 ? 'À mi-parcours, tous les états se retrouvent accordés : la bosse se reforme, en miroir.' : u > .98 ? 'Après <i>h</i>/<i>E</i><sub>1</sub>, chaque état a fait un nombre entier de tours : tout recommence.' : Math.abs(u - .25) < .015 || Math.abs(u - .75) < .015 ? 'Au quart du parcours, la bosse se reforme en deux exemplaires.' : 'Chaque état tourne à son rythme : la bosse s’étale et se brouille. Le désordre n’est qu’apparent.' };
    },
    dessine: function (P, G) { var L = etats(); onde = psi(L, t); scene(P, L); S.etape === 2 ? carte(G[0]) : densite(G[0], L); niveaux(G[1], L); }
  });

  function X(i) { return -LX + 2 * LX * i / NX; }
  function scene(P, L) {
    var g = P.g, h = S.etape === 2 ? .27 : .36, q = Sim.camera(P, cam, [[-LX, -.85, 0], [LX, -.85, 0], [-LX, .9, 0], [LX, .9, 0], [LX, .85, .72], [LX, -.85, -.72], [LX, .85, -.72], [LX, -.85, .72], [-LX, .85, .72], [-LX, -.85, -.72], [-LX, .85, -.72], [-LX, -.85, .72]], 18), xs = [], i; for (i = 0; i <= NX; i++) xs.push(X(i));
    function paroi(x) { Sim.poly(g, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (e) { return q(x, .85 * e[1], .72 * e[0]); }), 'rgba(120,140,178,.20)', 'rgba(107,118,144,.7)', 1.3); }
    var d = cam.lacet < 0 ? LX : -LX; paroi(d); Sim.trait(g, [q(-LX, 0, 0), q(LX, 0, 0)], Sim.ENCRE, 1.2);
    function trace(o, c, ep, voile, ray) { Sim.ruban(g, q, xs, Array.from(o.re, function (v) { return h * v; }), Array.from(o.im, function (v) { return h * v; }), c, ep, voile, ray); }
    var deux = S.etape === 1 && S.comp && L.length === 2; if (deux) { trace(psi([L[0]], t), Sim.OCRE, 2, '184,110,12'); trace(psi([L[1]], t), Sim.SARCELLE, 2, '20,133,140'); } trace(onde, Sim.VIOLET, 3.4, deux ? null : '115,80,181', deux ? 0 : 8);
    paroi(-d); var a = q(-LX, 0, 0), b = q(LX, 0, 0); Sim.droit(g, '0', a[0] - 10, a[1] + 12, Sim.ENCRE, 'c', 15); Sim.texte(g, 'a', b[0] + 10, b[1] + 12, Sim.ENCRE, 'c', 17);
    if (deux) [['état 1', Sim.OCRE], ['état ' + S.m, Sim.SARCELLE], ['somme', Sim.VIOLET]].forEach(function (l, j) { Sim.droit(g, l[0], 8 + 60 * j, 13, l[1], 'g', 15); });
  }
  function cadre(P, R) { var g = P.g; Sim.trait(g, [[R.x0, R.y1 - 6], [R.x0, R.y0], [R.x1, R.y0], [R.x1, R.y1 - 6]], Sim.ENCRE, 2); Sim.droit(g, '0', R.x0, R.y0 + 14, Sim.GRIS, 'c', 14); Sim.texte(g, 'a', R.x1, R.y0 + 13, Sim.GRIS, 'c', 16); Sim.texte(g, 'x', R.X(.75), R.y0 + 14, Sim.ENCRE, 'c', 16); }
  function densite(P, L) {
    var g = P.g, R = R1 = Sim.repere(P, 0, 1, 0, 3.9, [22, 26, 28, 30]), r = rho(onde), p = r.map(function (v, i) { return [R.X(i / NX), R.Y(v)]; }), c;
    if (S.etape === 1 && L.length === 2) [0, .25, .5].forEach(function (u, j) { Sim.trait(g, rho(psi(L, u * periode())).map(function (v, i) { return [R.X(i / NX), R.Y(v)]; }), Sim.GRIS, 1.1, [[6, 4], [2, 4], [9, 3, 2, 3]][j]); });
    Sim.poly(g, p.concat([[R.x1, R.y0], [R.x0, R.y0]]), 'rgba(115,80,181,.20)'); Sim.trait(g, p, Sim.VIOLET, 2.8); cadre(P, R); c = moyenne(r); Sim.trait(g, [[R.X(c), R.y0], [R.X(c), R.y1 + 4]], Sim.ROSE, 1.4, [4, 4]); Sim.pointe(g, R.X(c), R.y0 + 5, 0, -1, 11, Sim.ROSE); Sim.droit(g, 'position moyenne', R.X(c), R.y1 - 7, Sim.ROSE, 'c', 14);
    if (S.etape === 1 && L.length === 2 && S.m === 2) { Sim.droit(g, 't = 0', R.X(.1), R.Y(3.1), Sim.GRIS, 'c', 13); Sim.droit(g, 't = T/2', R.X(.9), R.Y(3.1), Sim.GRIS, 'c', 13); }
  }
  function carte(P) {
    var g = P.g, R = R1 = Sim.repere(P, 0, 1, 0, 2 * PI, [16, 26, 28, 64]), W = 160, Q = 420, i, j; if (!tapisOk) { tapisOk = true; tapis.width = W; tapis.height = Q; var c = tapis.getContext('2d'), im = c.createImageData(W, Q), L = etats(); for (j = 0; j < Q; j++) { var o = psi(L, 2 * PI * (1 - (j + .5) / Q)); for (i = 0; i < W; i++) { var k = Math.round((i + .5) / W * NX), v = (o.re[k] * o.re[k] + o.im[k] * o.im[k]) / 4.2, z = 4 * (j * W + i); im.data[z] = 90; im.data[z + 1] = 55; im.data[z + 2] = 165; im.data[z + 3] = 255 * Math.min(1, Math.pow(v, .8)); } } c.putImageData(im, 0, 0); }
    g.drawImage(tapis, R.x0, R.y1, R.x1 - R.x0, R.y0 - R.y1); cadre(P, R); [[0, '0'], [PI, 'h/2E₁'], [2 * PI, 'h/E₁']].forEach(function (e) { Sim.droit(g, e[1], R.x0 - 7, R.Y(e[0]) + (e[0] ? 0 : -2), Sim.GRIS, 'd', 13); }); Sim.texte(g, 't', R.x0 - 30, R.Y(PI * 1.5), Sim.ENCRE, 'c', 16);
    var y = R.Y(t), m = R.X(moyenne(rho(onde))); Sim.trait(g, [[R.x0, y], [R.x1, y]], Sim.ROSE, 2); Sim.rond(g, m, y, 6, Sim.ROSE);
  }
  function niveaux(P, L) {
    var g = P.g, haut = S.etape === 2 ? 270 : 17.5, R = Sim.repere(P, 0, S.etape === 2 ? .3 : 1, 0, haut, [18, 46, 20, 52]), s = stat(), nm = S.etape === 2 ? 16 : 4, i;
    if (s.d > 0) Sim.poly(g, [[R.x0, R.Y(s.E - s.d)], [R.x1, R.Y(s.E - s.d)], [R.x1, R.Y(s.E + s.d)], [R.x0, R.Y(s.E + s.d)]], 'rgba(225,29,72,.09)');
    for (i = 1; i <= nm; i++) { var y = R.Y(i * i), c = L.filter(function (e) { return e[0] === i; })[0], p = c ? c[1] * c[1] + c[2] * c[2] : 0, k = S.etape === 2 ? Sim.VIOLET : S.etape === 0 ? Sim.VIOLET : i === 1 ? Sim.OCRE : Sim.SARCELLE; Sim.trait(g, [[R.x0, y], [R.x1, y]], 'rgba(107,118,144,.35)', 1); if (p > .0005) Sim.trait(g, [[R.x0, y], [R.X(p), y]], k, S.etape === 2 ? 5 : 9); if (S.etape < 2) { Sim.texte(g, 'E_' + i, R.x0 - 7, y, Sim.ENCRE, 'd', 15); Sim.droit(g, Sim.nb(i * i * E1, 2) + ' eV', R.x1 + 44, y, Sim.GRIS, 'd', 12); if (p > .005) Sim.droit(g, Math.round(100 * p) + ' %', Math.min(R.X(p) + 9, R.x1 - 38), y - (p > .88 ? 13 : 0), k, 'g', 14); } else if (i % 2 === 0 && i > 5) Sim.texte(g, 'E_' + i, R.x0 - 7, y, Sim.ENCRE, 'd', 14); }
    Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 10], Sim.ENCRE, 1.2, 8); Sim.trait(g, [[R.x0, R.Y(s.E)], [R.x1, R.Y(s.E)]], Sim.ROSE, 1.4, [5, 4]); if (s.d > 0) Sim.droit(g, S.etape === 2 ? 'énergie moyenne ± ΔE' : 'moyenne ± ΔE', R.x1, S.etape === 2 ? R.Y(s.E + s.d) - 9 : R.Y(s.E) - 1, Sim.ROSE, 'd', 13);
  }
  sim.maj();
});
