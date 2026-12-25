/* sim-anneau.js — perle sur un anneau tournant (fiche-mecanique, S2).
   Unités : a = 1, g = 1, donc temps en √(a/g). Paramètre w = ω √(a/g).  θ'' = sin θ (w² cos θ - 1) - γ θ' */
window.Sim && Sim.page('anneau', function () {
  'use strict';
  var S = { etape: 0, w: 0.8, ref: 'sol', forces: true, th: 1.1, v: 0, phi: 0.5 }, trace = [], VITE = 2, PI = Math.PI;
  var cam = { lacet: 0, tangage: 0.28, min: -0.2, max: 1.2 };
  function ep(t) { return -Math.cos(t) - S.w * S.w / 2 * Math.sin(t) * Math.sin(t); }
  function acc(t, v) { return Math.sin(t) * (S.w * S.w * Math.cos(t) - 1) - (S.etape === 0 ? .32 * v : 0); }
  function eq() { return S.w > 1 ? Math.acos(1 / (S.w * S.w)) : 0; }
  function deg(t) { return Math.round(t * 180 / PI) + '°'; }
  function lache() { S.th = .02; S.v = 0; trace = []; }
  function plie(t) { return t > PI ? t - 2 * PI : t < -PI ? t + 2 * PI : t; }

  var sim = Sim({
    etat: S, cote: true, camera: cam, aria: 'Anneau vertical tournant autour de son diamètre vertical, avec une perle libre de glisser',
    etapes: ['Trouver les équilibres', 'Lâcher la perle en bas'],
    reglages: [
      { type: 'curseur', cle: 'w', nom: 'Rotation <i>ω</i>', min: 0, max: 2.6, pas: .01, dit: function () { return Sim.nb(S.w, 2) + ' √(<i>g</i>/<i>a</i>)'; } },
      { type: 'choix', cle: 'ref', nom: 'Vu depuis', options: [['sol', 'le sol'], ['anneau', 'l’anneau']] },
      { type: 'bascule', cle: 'forces', nom: 'forces', si: function () { return S.ref === 'anneau'; } },
      { type: 'boutons', nom: '', boutons: [['relâcher en bas', lache], ['<i>ω</i> = √(5<i>g</i>/<i>a</i>)', function () { S.w = Math.sqrt(5); lache(); }]], si: function () { return S.etape === 1; } }
    ],
    graphes: [
      { titre: 'Énergie effective : cliquer pour poser la perle', aria: 'Énergie potentielle effective en fonction de l’angle', curseur: 'pointer', tire: function (x) { S.th = Sim.borne(R1.x(x), -PI, PI); S.v = 0; trace = []; } },
      { titre: 'Positions d’équilibre selon la rotation', aria: 'Diagramme de bifurcation', curseur: 'ew-resize', tire: function (x) { S.w = Sim.borne(R2.x(x), 0, 2.6); if (S.etape === 1) lache(); } }
    ],
    note: 'Mouvement ralenti cinq fois pour un anneau de 10 cm de rayon. La vue se tourne à la souris ou au doigt.',
    change: function (cle) { if (cle === 'etape') { if (S.etape === 1) { if (S.w <= 1) S.w = Math.sqrt(5); lache(); } } else if (cle === 'w' && S.etape === 1) lache(); },
    avance: function (dt) {
      var n = 12, h = dt * VITE / n, a;
      for (var i = 0; i < n; i++) { a = acc(S.th, S.v); S.v += a * h / 2; S.th += S.v * h; S.v += acc(S.th, S.v) * h / 2; }
      S.th = plie(S.th); if (S.etape === 0 && Math.abs(S.th) < .004 && S.w > 1) S.th = S.th < 0 ? -.006 : .006;
      S.phi = (S.phi + S.w * VITE * dt) % (2 * PI);
      trace.push([S.th, S.phi]); if (trace.length > 150) trace.shift();
    },
    dit: function () {
      var e = eq(), c = 2 / (S.w * S.w) - 1;
      if (S.etape === 1) return S.w > 1
        ? { badge: '<i>θ</i><sub>max</sub> = ' + deg(Math.acos(Math.max(-1, c))), couleur: Sim.VERT, phrase: 'Sans frottement, l’énergie effective garde sa valeur de départ : la perle dépasse <i>θ</i><sub>e</sub> = ' + deg(e) + ', remonte jusqu’à <i>θ</i><sub>max</sub> et revient.' }
        : { badge: 'Elle reste en bas', couleur: Sim.BLEU, phrase: 'Le fond de l’anneau est un minimum d’énergie effective : la perle n’en part pas.' };
      return S.w > 1 ? { badge: '<i>θ</i><sub>e</sub> = ±' + deg(e), couleur: Sim.VERT, phrase: 'Le bas est devenu un sommet d’énergie : la perle rejoint l’un des deux creux apparus de part et d’autre.' }
        : { badge: '<i>θ</i><sub>e</sub> = 0', couleur: Sim.BLEU, phrase: 'La rotation est trop lente pour écarter la perle : le bas est le seul équilibre stable.' };
    },
    dessine: function (P, G) { scene(P); energie(G[0]); fourche(G[1]); }
  });
  var R1, R2;

  function scene(P) {
    var g = P.g, az = S.ref === 'sol' ? S.phi : -.35, q = Sim.camera(P, cam, [[-1.3, -1.25, 0], [1.3, -1.25, 0], [-1.3, 1.25, 0], [1.3, 1.25, 0], [0, 0, 1], [0, 0, -1], [0, 1.4, 0]], 16), i;
    function pt(t, r, a) { a = a === undefined ? az : a; r = r || 1; return q(r * Math.sin(t) * Math.cos(a), -r * Math.cos(t), r * Math.sin(t) * Math.sin(a)); }
    var sol = []; for (i = 0; i < 60; i++) sol.push(q(.95 * Math.cos(i * PI / 30), -1.25, .95 * Math.sin(i * PI / 30))); Sim.poly(g, sol, 'rgba(120,140,178,.13)');
    Sim.fleche(g, q(0, -1.25, 0), q(0, 1.35, 0), Sim.ENCRE, 1.3, 9);
    if (S.ref === 'sol' && S.w > 0) { var arc = [], k = .35 + .25 * S.w; for (i = 0; i <= 20; i++) arc.push(q(.17 * Math.cos(i * k * .23), 1.2, .17 * Math.sin(i * k * .23))); Sim.trait(g, arc, Sim.VIOLET, 1.8); Sim.pointe(g, arc[20][0], arc[20][1], arc[20][0] - arc[19][0], arc[20][1] - arc[19][1], 9, Sim.VIOLET); Sim.texte(g, 'ω', q(.3, 1.22, 0)[0], q(.3, 1.22, 0)[1], Sim.VIOLET, 'g', 17); }
    /* trajectoire vue du sol, ou positions récentes sur l'anneau */
    if (S.ref === 'sol') for (i = 1; i < trace.length; i++) { g.globalAlpha = i / trace.length * .55; Sim.trait(g, [pt(trace[i - 1][0], 1, trace[i - 1][1]), pt(trace[i][0], 1, trace[i][1])], Sim.ROSE, 1.6); } g.globalAlpha = 1;
    /* anneau : la moitié du fond est plus légère */
    for (i = 0; i < 72; i++) { var p1 = pt(i * PI / 36), p2 = pt((i + 1) * PI / 36), f = Sim.borne(.5 - p1[2] * .45, .15, 1); Sim.trait(g, [p1, p2], 'rgb(' + [47, 95, 179].map(function (c) { return Math.round(c + (225 - c) * (1 - f) * .75); }) + ')', 3 + 2.6 * f); }
    var e = eq(), O = q(0, 0, 0); (S.w > 1 ? [e, -e] : [0]).forEach(function (t) { Sim.trait(g, [O, pt(t)], 'rgba(47,125,74,.6)', 1.3, [4, 4]); var u = pt(t); Sim.rond(g, u[0], u[1], 5, '#FCFCFA', Sim.VERT, 2); });
    Sim.trait(g, [O, pt(S.th)], 'rgba(38,49,77,.45)', 1.1); var ar = []; for (i = 0; i <= 16; i++) ar.push(pt(S.th * i / 16, .34)); Sim.trait(g, ar, Sim.ENCRE, 1.2); if (Math.abs(S.th) > .25) { var m = pt(S.th / 2, .47); Sim.texte(g, 'θ', m[0], m[1], Sim.ENCRE, 'c', 16); }
    var M = pt(S.th);
    if (S.ref === 'anneau' && S.forces) {
      var x = Math.sin(S.th), y = -Math.cos(S.th), u = .24; function au(dx, dy) { return q((x + dx) * Math.cos(az), y + dy, (x + dx) * Math.sin(az)); }
      var c = au(S.w * S.w * x * u, 0), p = au(0, -u * 1.0); Sim.fleche(g, M, p, Sim.OCRE, 2.4, 10); Sim.fleche(g, M, c, Sim.VIOLET, 2.4, 10);
      Sim.droit(g, 'poids', p[0], p[1] + 12, Sim.OCRE, 'c', 14); if (Math.hypot(c[0] - M[0], c[1] - M[1]) > 26) Sim.droit(g, 'centrifuge', c[0] + (c[0] > M[0] ? 6 : -6), c[1] - 12, Sim.VIOLET, 'c', 14);
      /* leur somme le long de l'anneau */
      var tg = Math.sin(S.th) * (S.w * S.w * Math.cos(S.th) - 1) * u * 1.3, d = au(tg * Math.cos(S.th), tg * Math.sin(S.th)); Sim.fleche(g, M, d, Sim.ROSE, 3, 11);
    }
    var gr = g.createRadialGradient(M[0] - 3, M[1] - 4, 1, M[0], M[1], 11); gr.addColorStop(0, '#FF8FA8'); gr.addColorStop(1, '#C4123A'); Sim.rond(g, M[0], M[1], 10, gr);
  }

  function energie(P) {
    var g = P.g, lo = Math.min(-1.15, ep(eq()) - .25), R = R1 = Sim.repere(P, -PI, PI, lo, Math.max(1.35, ep(S.th) + .3), [16, 14, 30, 30]), i, zone = [];
    for (i = 0; i <= 160; i++) { var t = -PI + 2 * PI * i / 160; zone.push([R.X(t), R.Y(ep(t))]); }
    Sim.poly(g, zone.concat([[R.x1, R.y0], [R.x0, R.y0]]), 'rgba(47,95,179,.10)'); Sim.trait(g, zone, Sim.BLEU, 2.6);
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 10, R.y0], Sim.ENCRE, 1.2, 8); [[-PI, '−180°'], [-PI / 2, '−90°'], [0, '0'], [PI / 2, '90°'], [PI, '180°']].forEach(function (a) { Sim.trait(g, [[R.X(a[0]), R.y0 - 3], [R.X(a[0]), R.y0 + 3]], Sim.ENCRE, 1); Sim.droit(g, a[1], R.X(a[0]), R.y0 + 14, Sim.GRIS, 'c', 13); });
    var E = S.etape ? -1 : ep(S.th) + S.v * S.v / 2; Sim.trait(g, [[R.x0, R.Y(E)], [R.x1, R.Y(E)]], 'rgba(196,74,56,.75)', 1.3, [5, 4]); Sim.droit(g, 'énergie', R.x0 + 4, R.Y(E) - 10, Sim.ROUGE, 'g', 13);
    (S.w > 1 ? [eq(), -eq()] : [0]).forEach(function (t) { Sim.rond(g, R.X(t), R.Y(ep(t)), 4.5, '#FCFCFA', Sim.VERT, 2); }); if (S.w > 1) Sim.rond(g, R.X(0), R.Y(ep(0)), 4, '#FCFCFA', Sim.ROUGE, 2);
    Sim.rond(g, R.X(S.th), R.Y(ep(S.th)) - 8, 8, Sim.ROSE);
  }
  function fourche(P) {
    var g = P.g, R = R2 = Sim.repere(P, 0, 2.6, -PI, PI, [14, 26, 30, 44]);
    Sim.fleche(g, [R.x0, R.Y(0)], [R.x1 + 14, R.Y(0)], 'rgba(38,49,77,.35)', 1, 7); Sim.trait(g, [[R.x0, R.y0], [R.x0, R.y1]], Sim.ENCRE, 1.2);
    [[PI, '180°'], [PI / 2, '90°'], [0, '0'], [-PI / 2, '−90°'], [-PI, '−180°']].forEach(function (a) { Sim.droit(g, a[1], R.x0 - 6, R.Y(a[0]), Sim.GRIS, 'd', 13); });
    Sim.trait(g, [[R.X(1), R.y1], [R.X(1), R.y0]], 'rgba(107,118,144,.45)', 1, [3, 4]); Sim.droit(g, '√(g/a)', R.X(1), R.y0 + 14, Sim.GRIS, 'c', 13); Sim.texte(g, 'ω', R.x1 + 10, R.Y(0) + 15, Sim.ENCRE, 'c', 16);
    Sim.trait(g, [[R.X(0), R.Y(0)], [R.X(1), R.Y(0)]], Sim.VERT, 3); Sim.trait(g, [[R.X(1), R.Y(0)], [R.X(2.6), R.Y(0)]], Sim.ROUGE, 1.8, [6, 5]);
    [1, -1].forEach(function (s) { Sim.trait(g, [[R.X(0), R.Y(s * PI)], [R.X(2.6), R.Y(s * PI)]], Sim.ROUGE, 1.8, [6, 5]); var p = []; for (var i = 0; i <= 90; i++) { var w = 1 + 1.6 * i * i / 8100; p.push([R.X(w), R.Y(s * Math.acos(1 / w / w))]); } Sim.trait(g, p, Sim.VERT, 3); });
    Sim.droit(g, 'stable', R.X(1.75), R.Y(1.6), Sim.VERT, 'c', 14); Sim.droit(g, 'instable', R.X(2.1), R.Y(0) + 13, Sim.ROUGE, 'c', 14);
    Sim.trait(g, [[R.X(S.w), R.y1], [R.X(S.w), R.y0]], 'rgba(115,80,181,.55)', 1.4); Sim.rond(g, R.X(S.w), R.Y(S.th), 7, Sim.ROSE);
  }
  sim.maj();
});
