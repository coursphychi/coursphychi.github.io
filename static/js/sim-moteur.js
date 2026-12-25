/* sim-moteur.js — moteur asynchrone (fiche-induction, S3).
   Unités : φ0 = BNS = 1, L = 1, Ω' = 1. r = R/(LΩ').  δ = β - α, angle de n vers B.  L di/dt + R i = φ0 δ' sin δ ;  Γ = φ0 i sin δ
   Moteur chargé : la vitesse suit le couple moyen (rotor de grande inertie). */
window.Sim && Sim.page('moteur', function () {
  'use strict';
  var S = { etape: 0, W: .5, r: .25, C: .06, ref: 'sol', a: 0, b: .9, i: 0 }, PI = Math.PI, VITE = 1.7, J = 1.8, hist = [], t = 0;
  var cam = { lacet: .35, tangage: .42, min: .05, max: 1.45 };
  function couple(W) { var w = 1 - W; return .5 * S.r * w / (S.r * S.r + w * w); }
  function pas(h) {
    var d = S.b - S.a, w = 1 - S.W; S.i += h * (w * Math.sin(d) - S.r * S.i); var G = S.i * Math.sin(d);
    if (S.etape === 1) { var A = couple(S.W) - S.C; if (S.W <= 0 && A < 0) S.W = 0; else S.W = Math.max(0, S.W + h * A / J); }
    S.a += h * S.W; S.b += h; t += h; return G;
  }
  function relance() { S.W = 0; S.i = 0; hist = []; }
  function fmt(x) { return Sim.nb(x, 2) + ' <i>Ω</i>′'; }

  var R1;
  var sim = Sim({
    etat: S, cote: true, camera: cam, aria: 'Bobine plate tournant autour d’un axe vertical dans un champ magnétique horizontal tournant',
    etapes: ['Vitesse imposée', 'Moteur chargé'],
    reglages: [
      { type: 'curseur', cle: 'W', nom: 'Vitesse de la bobine <i>Ω</i>', min: 0, max: 2, pas: .01, dit: function () { return fmt(S.W); }, si: function () { return S.etape === 0; } },
      { type: 'curseur', cle: 'C', nom: 'Couple de la charge', min: 0, max: .3, pas: .005, dit: function () { return Sim.nb(S.C * 4, 2) + ' <i>Γ</i><sub>max</sub>'; }, si: function () { return S.etape === 1; } },
      { type: 'curseur', cle: 'r', nom: 'Résistance <i>R</i>/<i>L</i>', min: .05, max: 1, pas: .01, dit: function () { return fmt(S.r); } },
      { type: 'choix', cle: 'ref', nom: 'Vu depuis', options: [['sol', 'le sol'], ['bobine', 'la bobine']] },
      { type: 'boutons', nom: '', boutons: [['redémarrer à l’arrêt', relance]], si: function () { return S.etape === 1; } }
    ],
    graphes: [
      { titre: 'Couple moyen selon la vitesse', aria: 'Couple moyen en fonction de la vitesse de rotation', curseur: 'move', tire: function (x, y) { if (S.etape === 0) S.W = Sim.borne(R1.x(x), 0, 2); else S.C = Sim.borne(R1.y(y), 0, .3); } },
      { titre: 'Courant et couple au cours du temps', aria: 'Courant et couple en fonction du temps' }
    ],
    note: 'La vue se tourne à la souris ou au doigt. Sur le premier graphe, on glisse la vitesse imposée ou le couple de la charge. Le rotor chargé est supposé assez lourd pour ne sentir que le couple moyen.',
    change: function (cle) { if (cle === 'etape') relance(); if (cle === 'etape' && S.etape === 0) S.W = .5; },
    avance: function (dt) { var G = 0, n = 8; for (var k = 0; k < n; k++) G = pas(dt * VITE / n); hist.push([t, S.i, G]); while (hist.length && hist[0][0] < t - 26) hist.shift(); S.a %= 2 * PI * 1000; },
    dit: function () {
      if (S.etape === 1) {
        if (S.C > .25) return { badge: 'Décrochage', couleur: Sim.ROUGE, phrase: 'La charge demande plus que le couple maximal : la bobine ralentit et s’arrête.' };
        if (S.W < .02 && couple(0) < S.C) return { badge: 'Ne démarre pas', couleur: Sim.ROUGE, phrase: 'À l’arrêt, le couple moyen est inférieur à celui de la charge. Une résistance plus grande renforce le couple de démarrage.' };
        var s = 1 - S.r; return S.W > s ? { badge: 'Régime stable', couleur: Sim.VERT, phrase: 'La bobine tourne un peu moins vite que le champ. Si la charge augmente, elle ralentit, le flux varie plus vite et le couple augmente.' }
          : { badge: 'Démarrage', couleur: Sim.BLEU, phrase: 'Le champ balaie la bobine : le courant induit la met en rotation dans le sens du champ.' };
      }
      var w = 1 - S.W; if (Math.abs(w) < .015) return { badge: 'Synchronisme', couleur: Sim.BLEU, phrase: 'La bobine suit le champ : le flux ne varie plus, il n’y a ni courant ni couple.' };
      return w > 0 ? { badge: 'Moteur', couleur: Sim.VERT, phrase: 'Le champ dépasse la bobine. Le courant induit s’oppose à cette variation de flux : le couple entraîne la bobine avec le champ.' }
        : { badge: 'Génératrice', couleur: Sim.OCRE, phrase: 'La bobine dépasse le champ : le couple moyen la freine, et c’est elle qui fournit de l’énergie au circuit.' };
    },
    dessine: function (P, G) { scene(P); caract(G[0]); temps(G[1]); }
  });

  function scene(P) {
    var g = P.g, z = S.ref === 'bobine' ? S.a : 0, al = S.a - z, be = S.b - z, i, k;
    var q = Sim.camera(P, cam, [[-1.5, -1.1, 0], [1.5, -1.1, 0], [0, -1.1, 1.5], [0, -1.1, -1.5], [0, 1.45, 0], [-1.2, 1, 0], [1.2, 1, 0]], 12);
    function au(r, a, y) { return q(r * Math.cos(a), y, r * Math.sin(a)); }
    var d = []; for (i = 0; i < 72; i++) d.push(au(1.5, i * PI / 36, -1.1)); Sim.poly(g, d, 'rgba(120,140,178,.13)', 'rgba(38,49,77,.35)', 1);
    /* champ uniforme tournant */
    for (k = -3; k <= 3; k++) { var o = k * .42, l = Math.sqrt(Math.max(.1, 2.1 - o * o)), cx = -o * Math.sin(be), cz = o * Math.cos(be);
      Sim.fleche(g, q(cx - l * Math.cos(be), -1.1, cz - l * Math.sin(be)), q(cx + l * Math.cos(be), -1.1, cz + l * Math.sin(be)), 'rgba(42,107,196,.55)', 1.6, 9); }
    var B = au(1.42, be, 0), O = q(0, 0, 0);
    /* bobine : côté +w (w = uz ∧ n), courant positif montant de ce côté */
    var L = .78, H = .82, w = [-Math.sin(al), Math.cos(al)]; function co(s, y) { return q(s * L * w[0], y * H, s * L * w[1]); }
    var c = [co(1, -1), co(1, 1), co(-1, 1), co(-1, -1)], ci = Math.min(1, Math.abs(S.i) / .8), sg = S.i >= 0 ? 1 : -1;
    var devant = au(1, al, 0)[2] > 0;
    function lesB() { Sim.fleche(g, O, B, Sim.BLEU, 3.4, 14); Sim.texte(g, 'B', au(1.58, be, .05)[0], au(1.58, be, .05)[1], Sim.BLEU, 'c', 18, true); }
    function axes() { Sim.trait(g, [q(0, -1.1, 0), q(0, 1.12, 0)], Sim.ENCRE, 1.3); }
    axes();
    Sim.poly(g, c, 'rgba(184,110,12,' + (.10 + .28 * ci) + ')'); g.lineJoin = 'round'; Sim.poly(g, c, null, '#8A5208', 6); Sim.poly(g, c, null, '#E0A24A', 2.5);
    if (ci > .03) for (i = 0; i < 4; i++) { var p = c[i], r = c[(i + 1) % 4], mx = (p[0] + r[0]) / 2, my = (p[1] + r[1]) / 2; Sim.pointe(g, mx, my, sg * (r[0] - p[0]), sg * (r[1] - p[1]), 8 + 13 * ci, Sim.OCRE); }
    var n = au(1.0, al, 0); Sim.trait(g, [O, n], 'rgba(38,49,77,.55)', 1.2, [4, 4]); Sim.texte(g, 'n', au(1.12, al, -.2)[0], au(1.12, al, -.2)[1], Sim.ENCRE, 'c', 16);
    /* forces de Laplace sur les deux côtés verticaux */
    var f = S.i * .75; [1, -1].forEach(function (s) { var a = [s * L * w[0], s * L * w[1]]; Sim.fleche(g, q(a[0], .42, a[1]), q(a[0] - s * f * Math.sin(be), .42, a[1] + s * f * Math.cos(be)), Sim.ROSE, 2.6, 11); });
    lesB();
    var m = au(Math.abs(S.i) * 1.0, S.i >= 0 ? al : al + PI, 0); Sim.fleche(g, O, m, Sim.VIOLET, 3, 12); if (Math.abs(S.i) > .22) Sim.texte(g, 'M', m[0], m[1] - 13, Sim.VIOLET, 'c', 16, true);
    /* couple : arc autour de l'axe */
    var G = S.i * Math.sin(S.b - S.a), an = Sim.borne(G * 5.5, -4.6, 4.6), ar = []; if (Math.abs(an) > .15) { for (i = 0; i <= 24; i++) ar.push(au(.3, .4 + an * i / 24, 1.18)); Sim.trait(g, ar, Sim.VERT, 3); Sim.pointe(g, ar[24][0], ar[24][1], ar[24][0] - ar[23][0], ar[24][1] - ar[23][1], 12, Sim.VERT); }
    Sim.texte(g, 'Γ', q(.46, 1.2, 0)[0], q(.46, 1.2, 0)[1], Sim.VERT, 'g', 18, true);
    var x = 10, y = 14; [['champ', Sim.BLEU], ['courant', Sim.OCRE], ['forces', Sim.ROSE], ['moment', Sim.VIOLET], ['couple', Sim.VERT]].forEach(function (e) { Sim.droit(g, e[0], x, y, e[1], 'g', 14); x += g.measureText(e[0]).width + 14; });
  }
  function caract(P) {
    var g = P.g, R = R1 = Sim.repere(P, 0, 2, -.3, .32, [16, 24, 24, 40]), i;
    Sim.poly(g, [[R.X(0), R.Y(0)], [R.X(1), R.Y(0)], [R.X(1), R.y1], [R.X(0), R.y1]], 'rgba(47,125,74,.07)'); Sim.poly(g, [[R.X(1), R.Y(0)], [R.X(2), R.Y(0)], [R.X(2), R.y0], [R.X(1), R.y0]], 'rgba(184,110,12,.08)');
    Sim.fleche(g, [R.x0, R.Y(0)], [R.x1 + 14, R.Y(0)], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 8], Sim.ENCRE, 1.2, 8); Sim.texte(g, 'Ω', R.x1 + 8, R.Y(0) + 15, Sim.ENCRE, 'c', 16); Sim.texte(g, '⟨Γ⟩', R.x0 - 6, R.y1 + 2, Sim.ENCRE, 'd', 15);
    Sim.trait(g, [[R.X(1), R.y1], [R.X(1), R.y0]], 'rgba(107,118,144,.5)', 1, [3, 4]); Sim.texte(g, 'Ω′', R.X(1) + 12, R.Y(0) + 15, Sim.GRIS, 'c', 15); Sim.droit(g, 'moteur', R.X(.12), R.y1 + 6, Sim.VERT, 'g', 14); Sim.droit(g, 'génératrice', R.X(1.96), R.y0 - 4, Sim.OCRE, 'd', 14);
    Sim.courbe(g, R, couple, 0, 2, Sim.BLEU, 2.6, null, 260);
    if (S.r < 1) { var xm = 1 - S.r; Sim.trait(g, [[R.X(xm), R.Y(.25)], [R.X(xm), R.Y(0)]], 'rgba(42,107,196,.4)', 1, [3, 4]); Sim.droit(g, 'Ω′ − R/L', R.X(xm), R.Y(0) + (S.r > .3 ? 15 : -10), Sim.BLEU, S.r > .3 ? 'c' : 'd', 13); }
    if (S.etape === 1) {
      Sim.trait(g, [[R.x0, R.Y(S.C)], [R.x1, R.Y(S.C)]], Sim.ROUGE, 1.8, [6, 4]); Sim.droit(g, 'charge', R.x1, R.Y(S.C) - 11, Sim.ROUGE, 'd', 14);
      var D = .0625 - S.C * S.C; if (S.C > 0 && D >= 0) [1, -1].forEach(function (s) { var w = S.r * (.25 + s * Math.sqrt(D)) / S.C; if (w >= 0 && w <= 1) Sim.rond(g, R.X(1 - w), R.Y(S.C), 4.5, '#FCFCFA', s < 0 ? Sim.VERT : Sim.ROUGE, 2); });
    }
    Sim.rond(g, R.X(S.W), R.Y(couple(S.W)), 7, Sim.ROSE);
  }
  function temps(P) {
    var g = P.g, T = 24, R = Sim.repere(P, t - T, t, -1, 1, [22, 14, 16, 20]);
    Sim.fleche(g, [R.x0, R.Y(0)], [R.x1 + 8, R.Y(0)], Sim.ENCRE, 1.1, 7); Sim.texte(g, 't', R.x1 + 4, R.Y(0) + 14, Sim.ENCRE, 'c', 15);
    var h = hist.filter(function (e) { return e[0] > t - T; }); if (h.length > 1) {
      Sim.poly(g, h.map(function (e) { return [R.X(e[0]), R.Y(Sim.borne(e[2] * .95, -1, 1))]; }).concat([[R.X(h[h.length - 1][0]), R.Y(0)], [R.X(h[0][0]), R.Y(0)]]), 'rgba(47,125,74,.15)');
      Sim.trait(g, h.map(function (e) { return [R.X(e[0]), R.Y(Sim.borne(e[2] * .95, -1, 1))]; }), Sim.VERT, 2); Sim.trait(g, h.map(function (e) { return [R.X(e[0]), R.Y(Sim.borne(e[1] * .95, -1, 1))]; }), Sim.OCRE, 2);
    }
    Sim.droit(g, 'courant', R.x0, 9, Sim.OCRE, 'g', 14); Sim.droit(g, 'couple', R.x0 + 64, 9, Sim.VERT, 'g', 14);
  }
  sim.maj();
});
