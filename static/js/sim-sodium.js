/* sim-sodium.js — Michelson en lame d'air éclairé par le doublet du sodium (fiche-michelson, S5).
   Épaisseurs en µm. I(i) = Σ 2 I0 [1 + cos(4π e cos i / λ)].  Les franges au centre défilent bien plus vite que le contraste ne varie :
   la phase au centre (S.fin, en interfranges λm/2) avance donc à part, ce qui revient à déplacer e de moins de λm/2. */
(function () {
  'use strict'; if (!window.Sim) return;
  var LM = .5893, EMAX = 3000, S = { etape: 0, e: 250, d: .6, vis: 'lente', fin: 0 }, IMAX = .082, PI = Math.PI;
  function l1() { return LM - S.d / 2000; } function l2() { return LM + S.d / 2000; }
  function per() { return LM * LM / (2 * S.d / 1000); }                    /* écart entre deux brouillages */
  function reel() { return (Math.round(S.e / (LM / 2)) + S.fin) * LM / 2; }  /* épaisseur réellement affichée */
  function dp() { return 2 * reel() * (1 / l1() - 1 / l2()); }
  function contraste() { return Math.abs(Math.cos(PI * dp())); }
  function brouille(s) { var p = per(), m = S.e / p - .5, k = s > 0 ? Math.floor(m + 1.001) : Math.ceil(m - 1.001); S.e = Sim.borne((Math.max(0, k) + .5) * p, 0, EMAX); }
  function mm(x) { return Sim.nb(x / 1000, 3) + ' mm'; }

  var R1, tampon = document.createElement('canvas'), N = 420, img, ctx, rayon, dessous = [];
  tampon.width = tampon.height = N; ctx = tampon.getContext('2d'); img = ctx.createImageData(N, N); rayon = new Float32Array(N * N);
  for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) rayon[y * N + x] = Math.hypot(x - N / 2 + .5, y - N / 2 + .5) / (N / 2);

  var LUT = 1400, A = new Float32Array(LUT), B = new Float32Array(LUT);

  var sim = Sim({
    etat: S, aria: 'Anneaux d’interférence : à gauche chaque radiation seule, à droite ce que l’on voit',
    etapes: ['Une seule radiation', 'Les deux radiations'],
    reglages: [
      { type: 'curseur', cle: 'e', nom: 'Épaisseur <i>e</i>', min: 0, max: EMAX, pas: 1, dit: function () { return mm(S.e); } },
      { type: 'curseur', cle: 'd', nom: 'Écart du doublet <i>Δλ</i>', min: .2, max: 1.5, pas: .01, dit: function () { return Sim.nb(S.d, 2) + ' nm'; }, si: function () { return S.etape === 1; } },
      { type: 'choix', cle: 'vis', nom: 'Miroir', options: [['fixe', 'fixe'], ['lente', 'lent'], ['rapide', 'rapide']] },
      { type: 'boutons', nom: 'Brouillage', boutons: [['précédent', function () { brouille(-1); S.vis = 'lente'; }], ['suivant', function () { brouille(1); S.vis = 'lente'; }]], si: function () { return S.etape === 1; } }
    ],
    graphes: [
      { titre: 'Intensité au centre quand on déplace le miroir', aria: 'Enveloppe de l’intensité au centre en fonction de l’épaisseur', curseur: 'ew-resize', tire: function (x) { S.e = Sim.borne(R1.x(x), 0, EMAX); } },
      { titre: 'La même, grossie autour de <i>e</i>', aria: 'Intensité de chaque radiation et somme sur quelques franges' }
    ],
    note: 'En mode lent, environ une frange défile au centre par seconde. En mode rapide, il en passerait des centaines : seule l’évolution du contraste est fidèle.',
    avance: function (dt) {
      if (S.vis === 'lente') { S.fin += dt * .8; if (S.fin >= .5) { S.fin -= 1; S.e = Math.min(EMAX, S.e + LM / 2); } }
      if (S.vis === 'rapide') { S.e += dt * 70; S.fin += dt * .8; if (S.fin >= .5) S.fin -= 1; if (S.e >= EMAX) S.e = 0; majCurseur(); }
    },
    dit: function () {
      if (S.etape === 0) return { badge: 'Contraste 1', couleur: Sim.VERT, phrase: 'Une radiation seule donne des anneaux bien contrastés à toute épaisseur. Quand <i>e</i> augmente, ils naissent au centre et se resserrent.' };
      var c = contraste(), a = 'contraste ' + Sim.nb(c, 1); a = a.charAt(0).toUpperCase() + a.slice(1);
      return c < .12 ? { badge: 'Brouillage', couleur: Sim.ROUGE, phrase: 'Les anneaux brillants d’une radiation tombent sur les anneaux sombres de l’autre : la somme est presque uniforme.' }
        : c > .88 ? { badge: a, couleur: Sim.VERT, phrase: 'Les deux systèmes d’anneaux coïncident et se renforcent.' }
          : { badge: a, couleur: Sim.OCRE, phrase: 'Les deux systèmes d’anneaux sont décalés d’une fraction d’anneau : les zones sombres se remplissent.' };
    },
    dessine: function (P, G) { scene(P); enveloppe(G[0]); zoom(G[1]); }
  });
  var curseur = document.querySelector('#sim input[type=range]'), sortie = document.querySelector('#sim output');
  function majCurseur() { if (!curseur) return; curseur.value = S.e; sortie.innerHTML = mm(S.e); }

  function tables() { var e = reel(); for (var k = 0; k < LUT; k++) { var c = Math.cos(IMAX * k / (LUT - 1)); A[k] = .5 + .5 * Math.cos(4 * PI * e * c / l1()); B[k] = .5 + .5 * Math.cos(4 * PI * e * c / l2()); } }
  /* mode 0 : λ1 seule ; 1 : moitié λ1, moitié λ2 ; 2 : somme */
  function disque(g, cx, cy, r, mode) {
    var d = img.data; for (var i = 0; i < N * N; i++) {
      var u = rayon[i], j = i * 4; if (u >= 1) { d[j + 3] = 0; continue; }
      var k = Math.round(u * (LUT - 1)), v, cr = 255, cg = 186, cb = 40; if (mode === 2) v = (A[k] + B[k]) / 2; else if (mode === 0 || i % N < N / 2) v = A[k]; else { v = B[k]; cg = 128; cb = 60; }
      v = Math.pow(v, .85); d[j] = 40 + (cr - 40) * v; d[j + 1] = 32 + (cg - 32) * v; d[j + 2] = 38 + (cb - 38) * v; d[j + 3] = u > .985 ? 255 * (1 - u) / .015 : 255;
    }
    ctx.putImageData(img, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(tampon, cx - r, cy - r, 2 * r, 2 * r);
  }
  function scene(P) {
    var g = P.g; tables();
    if (S.etape === 0) { disque(g, P.w / 2, P.h / 2 + 4, P.h / 2 - 16, 0); return; }
    var r = Math.min(P.h / 2 - 26, P.w / 4 - 12), x1 = P.w / 2 - r - Math.min(40, P.w * .04) , x2 = P.w / 2 + r + Math.min(40, P.w * .04), cy = P.h / 2 + 12;
    disque(g, x1, cy, r, 1); disque(g, x2, cy, r, 2); Sim.trait(g, [[x1, cy - r - 4], [x1, cy + r + 4]], '#FCFCFA', 3);
    Sim.texte(g, 'λ_1', x1 - r / 2, cy - r - 12, Sim.OCRE, 'c', 17); Sim.texte(g, 'λ_2', x1 + r / 2, cy - r - 12, Sim.ROUGE, 'c', 17); Sim.droit(g, 'ce que l’on voit', x2, cy - r - 12, Sim.ENCRE, 'c', 15);
  }
  function enveloppe(P) {
    var g = P.g, R = R1 = Sim.repere(P, 0, EMAX, 0, 1, [22, 22, 32, 26]), h = [], b = [], i, e, c;
    for (i = 0; i <= 300; i++) { e = EMAX * i / 300; c = S.etape ? Math.cos(2 * PI * e * (1 / l1() - 1 / l2())) : 1; c = Math.abs(c); h.push([R.X(e), R.Y(.5 + .5 * c)]); b.unshift([R.X(e), R.Y(.5 - .5 * c)]); }
    Sim.poly(g, h.concat(b), 'rgba(224,150,30,.32)', 'rgba(184,110,12,.8)', 1.4);
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 12, R.y0], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 10], Sim.ENCRE, 1.2, 8); Sim.texte(g, 'I', R.x0 - 12, R.y1 - 4, Sim.ENCRE, 'c', 16); Sim.texte(g, 'e', R.x1 + 10, R.y0 + 14, Sim.ENCRE, 'c', 16);
    [1000, 2000, 3000].forEach(function (v) { Sim.droit(g, v / 1000 + ' mm', R.X(v) - (v === 3000 ? 14 : 0), R.y0 + 14, Sim.GRIS, 'c', 13); });
    if (S.etape) { var p = per(), k = 0; for (e = p / 2; e < EMAX; e += p) { Sim.rond(g, R.X(e), R.Y(.5), 3.5, '#FCFCFA', Sim.ROUGE, 1.8); k++; }
      if (R.X(p * 1.5) < R.x1) { var y = R.y1 - 6; Sim.trait(g, [[R.X(p / 2), y], [R.X(1.5 * p), y]], Sim.GRIS, 1.2); [p / 2, 1.5 * p].forEach(function (v) { Sim.trait(g, [[R.X(v), y - 4], [R.X(v), y + 4]], Sim.GRIS, 1.2); }); Sim.droit(g, 'λ²/2Δλ = ' + Sim.nb(p / 1000, 2) + ' mm', R.X(1.5 * p) + 8, y, Sim.GRIS, 'g', 13); } }
    Sim.trait(g, [[R.X(S.e), R.y1], [R.X(S.e), R.y0]], Sim.ROSE, 2); Sim.rond(g, R.X(S.e), R.y0, 6, Sim.ROSE);
  }
  function zoom(P) {
    var g = P.g, e0 = reel(), D = 2.2 * LM / 2, R = Sim.repere(P, e0 - D, e0 + D, 0, 1, [22, 18, 24, 20]);
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 10, R.y0], Sim.ENCRE, 1.2, 8); Sim.texte(g, 'e', R.x1 + 6, R.y0 + 13, Sim.ENCRE, 'c', 16);
    function f(l) { return function (e) { return .5 + .5 * Math.cos(4 * PI * e / l); }; } var a = f(l1()), b = f(l2());
    if (S.etape) { Sim.courbe(g, R, a, e0 - D, e0 + D, Sim.OCRE, 1.6, [6, 5]); Sim.courbe(g, R, b, e0 - D, e0 + D, Sim.ROUGE, 1.6, [2, 5]); Sim.courbe(g, R, function (e) { return (a(e) + b(e)) / 2; }, e0 - D, e0 + D, Sim.ENCRE, 2.8); Sim.texte(g, 'λ_1', R.x0, 9, Sim.OCRE, 'g', 15); Sim.texte(g, 'λ_2', R.x0 + 34, 9, Sim.ROUGE, 'g', 15); Sim.droit(g, 'moyenne', R.x0 + 70, 9, Sim.ENCRE, 'g', 14); }
    else Sim.courbe(g, R, a, e0 - D, e0 + D, Sim.OCRE, 2.8);
    Sim.trait(g, [[R.X(e0), R.y1], [R.X(e0), R.y0]], 'rgba(225,29,72,.6)', 1.4); Sim.rond(g, R.X(e0), R.Y(S.etape ? (a(e0) + b(e0)) / 2 : a(e0)), 6, Sim.ROSE);
    var y = R.y0 + 13, u = LM / 2; Sim.trait(g, [[R.X(e0), y], [R.X(e0 + u), y]], Sim.GRIS, 1.3); [e0, e0 + u].forEach(function (v) { Sim.trait(g, [[R.X(v), y - 4], [R.X(v), y + 4]], Sim.GRIS, 1.3); }); Sim.texte(g, 'λ/2 = 0,29 µm', R.X(e0) - 8, y, Sim.GRIS, 'd', 13);
  }
  sim.maj();
})();
