/* sim-kater.js — pendule réversible de Kater (fiche-mecasup, S12).  Longueurs en m, temps réel.
   Le solide : une tige légère et deux disques égaux à la distance k de part et d'autre de G, donc J_G = m k².
   Abscisse s le long de la tige, comptée depuis G ; O en s = d, O' en s = -d'.  Axe à la distance u de G : ℓ(u) = u + k²/u. */
window.Sim && Sim.page('kater', function () {
  'use strict';
  var PI = Math.PI, G0 = 9.81, HT = .85, TH0 = .26, S = { etape: 0, d: .5, k: .3, d2: .3 }, A, B, t, hist, cam = { lacet: -.34, tangage: .12, min: -.2, max: 1, limite: 1.1, foc: 9 };
  function ell(u) { return u + S.k * S.k / u; }
  function T(u) { return 2 * PI * Math.sqrt(ell(u) / G0); }
  function conj() { return S.k * S.k / S.d; }
  function lache() { A = [TH0, 0]; B = [TH0, 0]; t = 0; hist = [[0, TH0, TH0]]; }
  function pas(X, l, h) { var a = -G0 / l * Math.sin(X[0]); X[1] += a * h / 2; X[0] += X[1] * h; X[1] += -G0 / l * Math.sin(X[0]) * h / 2; }
  function cm(x) { return Sim.nb(100 * x, 1) + ' cm'; }
  function sec(x) { return Sim.nb(x, 3) + ' s'; }
  lache();

  var R1;
  var sim = Sim({
    etat: S, camera: cam, cote: true, aria: 'Pendules suspendus côte à côte, en perspective',
    etapes: ['Choisir l’axe', 'Retourner le pendule'],
    reglages: [
      { type: 'curseur', cle: 'd', nom: 'Distance <i>d</i> = OG', min: .1, max: .8, pas: .005, dit: function () { return cm(S.d); } },
      { type: 'curseur', cle: 'd2', nom: 'Second couteau : O′G', min: .1, max: .8, pas: .005, dit: function () { return cm(S.d2); }, si: function () { return S.etape === 1; } },
      { type: 'curseur', cle: 'k', nom: 'Rayon de giration <i>k</i> (disques)', min: .15, max: .4, pas: .005, dit: function () { return cm(S.k); } },
      { type: 'boutons', cle: 'min', nom: '', boutons: [['période minimale', function () { S.d = S.k; lache(); }]], si: function () { return S.etape === 0; } },
      { type: 'boutons', cle: 'egal', nom: '', boutons: [['égaliser les périodes', function () { var c = conj(); if (c > .8) S.d = S.k * S.k / .8; if (c < .1) S.d = S.k * S.k / .1; S.d2 = conj(); lache(); }]], si: function () { return S.etape === 1; } },
      { type: 'boutons', cle: 'lache', nom: '', boutons: [['relâcher', lache]] }
    ],
    graphes: [
      { titre: 'Période selon la position de l’axe : glisser O', aria: 'Période en fonction de la position de l’axe sur la tige', curseur: 'ew-resize', tire: function (x) { var s = R1.x(x), u = Math.round(Sim.borne(Math.abs(s), .1, .8) * 200) / 200; if (S.etape && s < 0) S.d2 = u; else S.d = u; lache(); } },
      { titre: function () { return S.etape ? 'Les deux oscillations au cours du temps' : 'Tous les axes de même période'; }, aria: 'Axes de même période autour de G, ou angles au cours du temps' }
    ],
    note: 'Les oscillations sont montrées en temps réel. La vue se tourne à la souris ou au doigt.',
    change: function (cle) { lache(); },
    avance: function (dt) { var n = 8, h = dt / n; for (var i = 0; i < n; i++) { pas(A, ell(S.d), h); pas(B, S.etape ? ell(S.d2) : ell(S.d), h); } t += dt; hist.push([t, A[0], B[0]]); while (hist[0][0] < t - 9) hist.shift(); },
    dit: function () {
      var T1 = T(S.d), T2 = T(S.d2), l = S.d + S.d2;
      if (!S.etape) {
        if (Math.abs(S.d - S.k) < .004) return { badge: '<i>T</i> = ' + sec(T1), couleur: Sim.VERT, phrase: 'Période minimale : l’axe traverse un des disques, qui ne compte plus. Il reste l’autre, au bout d’une tige de longueur 2<i>k</i>.' };
        return { badge: '<i>T</i> = ' + sec(T1), couleur: Sim.BLEU, phrase: 'Le solide oscille comme une bille au bout d’un fil de longueur <i>ℓ</i> = ' + cm(ell(S.d)) + '. ' + (S.d < .55 * S.k ? 'L’axe est presque en G : le poids n’a plus de bras de levier, et le mouvement est lent.' : 'La bille reste à la hauteur de O′, l’autre axe de même période.') };
      }
      if (Math.abs(T1 / T2 - 1) < .0012) return Math.abs(S.d2 - conj()) < .006 ? { badge: '<i>g</i> = ' + Sim.nb(4 * PI * PI * l / (T1 * T1), 2) + ' m/s²', couleur: Sim.VERT, phrase: 'Périodes égales : <i>T</i> = ' + sec(T1) + ', et OO′ = ' + cm(l) + ' est la longueur <i>ℓ</i>. On obtient <i>g</i> = 4π² OO′/<i>T</i>² sans connaître ni <i>k</i> ni la position de G.' }
        : { badge: 'Fausse piste', couleur: Sim.OCRE, phrase: 'Les périodes sont égales, mais seulement parce que les deux couteaux sont à la même distance de G : OO′ ne vaut pas <i>ℓ</i>.' };
      return { badge: sec(T1) + ' et ' + sec(T2), couleur: Sim.ROUGE, phrase: 'Le même solide, retourné, n’oscille pas au même rythme : ' + (T2 > T1 ? 'le second prend du retard.' : 'le second prend de l’avance.') + ' On déplace le couteau O′ jusqu’à égaliser les périodes.' };
    },
    dessine: function (P, G) { scene(P); periodes(G[0]); S.etape ? temps(G[1]) : axes(G[1]); }
  });

  var ROT = 'rgba(184,110,12,', SAR = 'rgba(20,133,140,';
  function scene(P) {
    var g = P.g, bas = -Math.max(S.d + HT, S.etape ? S.d2 + HT : ell(S.d) + .08, 1.35), haut = Math.max(HT - S.d, S.etape ? HT - S.d2 : 0, .25), q = Sim.camera(P, cam, [[-1.15, haut, 0], [1.15, haut, 0], [-1.15, bas, 0], [1.15, bas, 0], [-1.15, 0, .3], [1.15, 0, .3]], 14), x1 = -.62, x2 = .62, i;
    /* rail et broches */
    Sim.poly(g, [q(-1.1, .035, .24), q(1.1, .035, .24), q(1.1, -.035, .24), q(-1.1, -.035, .24)], '#C9CFDA', Sim.GRIS, 1.2);
    function broche(x) { Sim.trait(g, [q(x, 0, .24), q(x, 0, -.14)], Sim.ENCRE, 5); }
    broche(x1); broche(x2);
    function solide(x0, s0, e, th) {      /* suspendu par l'abscisse s0 ; e = 1 : O en haut, -1 : retourné */
      var si = Math.sin(th), co = Math.cos(th); function p(s, l, D) { var r = e * (s0 - s); return q(x0 + r * si + l * co, -r * co + l * si, D); }
      function disque(s, c) {
        var R = .115, a = [], b = [], j; for (j = 0; j < 40; j++) { var u = j * PI / 20; a.push(p(s + R * Math.cos(u), R * Math.sin(u), .05)); b.push(p(s + R * Math.cos(u), R * Math.sin(u), -.05)); }
        Sim.poly(g, a, '#FCFCFA'); Sim.poly(g, a, c + '.75)', c + '1)', 1); for (j = 0; j < 40; j++) { var w = (j + 1) % 40; Sim.poly(g, [a[j], a[w], b[w], b[j]], c + '.55)'); } Sim.poly(g, b, '#FCFCFA'); Sim.poly(g, b, c + '.55)', c + '1)', 1.6);
      }
      Sim.poly(g, [p(HT, -.018, 0), p(HT, .018, 0), p(-HT, .018, 0), p(-HT, -.018, 0)], '#DDE1E9', Sim.GRIS, 1.2); disque(S.k, ROT); disque(-S.k, SAR);
      var G = p(0, 0, -.05); Sim.rond(g, G[0], G[1], 4.5, Sim.ENCRE); Sim.texte(g, 'G', G[0] + 13, G[1] + 1, Sim.ENCRE, 'c', 16);
      var o = p(S.d, 0, -.06), oo = p(-(S.etape ? S.d2 : conj()), 0, -.06); if (!S.etape && conj() > HT) oo = null;
      [[o, 'O', Sim.ROSE], [oo, 'O′', Sim.VIOLET]].forEach(function (m) { if (!m[0]) return; Sim.rond(g, m[0][0], m[0][1], 5.5, '#FCFCFA', m[2], 2.6); Sim.droit(g, m[1], m[0][0] - 17, m[0][1] - (m[1] === 'O' ? 12 : 4), m[2], 'c', 17); }); return oo;
    }
    var oo = solide(x1, S.d, 1, A[0]);
    if (S.etape) { solide(x2, -S.d2, -1, B[0]); return; }
    var l = ell(S.d), b = q(x2 + l * Math.sin(B[0]), -l * Math.cos(B[0]), 0), h = q(x2, 0, 0); if (oo) Sim.trait(g, [oo, b], 'rgba(115,80,181,.6)', 1.4, [3, 5]); Sim.trait(g, [h, b], Sim.ENCRE, 1.6); Sim.rond(g, h[0], h[1], 4, Sim.ENCRE);
    var gr = g.createRadialGradient(b[0] - 4, b[1] - 4, 1, b[0], b[1], 13); gr.addColorStop(0, '#C6B4E8'); gr.addColorStop(1, Sim.VIOLET); Sim.rond(g, b[0], b[1], 11, gr); Sim.texte(g, 'ℓ', (h[0] + b[0]) / 2 + 13, (h[1] + b[1]) / 2, Sim.VIOLET, 'c', 19, true);
  }
  function periodes(P) {
    var g = P.g, m = .87, y0 = .9, y1 = Math.max(2.1, 1.12 * T(S.d), S.etape ? 1.12 * T(S.d2) : 0), R = R1 = Sim.repere(P, -m, m, y0, y1, [16, 18, 46, 44]), u = S.etape ? S.d2 : conj(), i;
    for (i = 1; i <= 5; i += .5) if (i > y0 && i < y1) { Sim.trait(g, [[R.x0, R.Y(i)], [R.x1, R.Y(i)]], 'rgba(107,118,144,.2)', 1); Sim.droit(g, Sim.nb(i, 1) + ' s', R.x0 - 6, R.Y(i), Sim.GRIS, 'd', 13); }
    g.save(); g.beginPath(); g.rect(R.x0, R.y1 - 4, R.x1 - R.x0, R.y0 - R.y1 + 4); g.clip(); Sim.courbe(g, R, function (s) { return Math.min(9, T(Math.max(.01, -s))); }, -m, -.01, Sim.BLEU, 2.6); Sim.courbe(g, R, function (s) { return Math.min(9, T(Math.max(.01, s))); }, .01, m, Sim.BLEU, 2.6); g.restore();
    Sim.trait(g, [[R.x0, R.Y(T(S.d))], [R.x1, R.Y(T(S.d))]], Sim.ROSE, 1.3, [5, 4]); if (S.etape) Sim.trait(g, [[R.x0, R.Y(T(S.d2))], [R.x1, R.Y(T(S.d2))]], Sim.VIOLET, 1.3, [2, 4]);
    /* la tige, couchée sous le graphe */
    var y = R.y0 + 22; Sim.trait(g, [[R.x0, y], [R.x1, y]], Sim.GRIS, 4); Sim.rond(g, R.X(S.k), y, 9, ROT + '.75)', ROT + '1)'); Sim.rond(g, R.X(-S.k), y, 9, SAR + '.75)', SAR + '1)'); Sim.rond(g, R.X(0), y, 4, Sim.ENCRE); Sim.texte(g, 'G', R.X(0), y + 14, Sim.ENCRE, 'c', 15);
    [-S.k, S.k].forEach(function (s) { Sim.trait(g, [[R.X(s), y - 10], [R.X(s), R.Y(T(S.k))]], 'rgba(107,118,144,.45)', 1, [2, 4]); });
    [S.d, -S.d, conj(), -conj()].forEach(function (s) { if (Math.abs(s) < m) Sim.rond(g, R.X(s), R.Y(T(S.d)), 4.5, '#FCFCFA', Sim.ROSE, 1.8); });
    [[S.d, T(S.d), 'O', Sim.ROSE], [-u, T(u), 'O′', Sim.VIOLET]].forEach(function (c) { if (Math.abs(c[0]) > m) return; var x = R.X(c[0]); Sim.trait(g, [[x, R.Y(c[1])], [x, y]], c[3], 1.4); Sim.rond(g, x, R.Y(c[1]), 7, c[3]); Sim.droit(g, c[2], x, y + 15, c[3], 'c', 16); });
  }
  function axes(P) {
    var g = P.g, c = conj(), m = Math.min(.95, Math.max(S.d, c, S.k + .12) + .06), e = (P.h / 2 - 8) / m, X = P.w * .42, Y = P.h / 2; function cercle(r, k, ti, ep) { g.beginPath(); g.arc(X, Y, r * e, 0, 7); g.setLineDash(ti || []); g.strokeStyle = k; g.lineWidth = ep; g.stroke(); g.setLineDash([]); }
    Sim.trait(g, [[X, Y - Math.min(HT, m) * e], [X, Y + Math.min(HT, m) * e]], '#C9CFDA', 7); Sim.rond(g, X, Y - S.k * e, .115 * e, ROT + '.45)', ROT + '1)'); Sim.rond(g, X, Y + S.k * e, .115 * e, SAR + '.45)', SAR + '1)');
    cercle(S.k, Sim.VERT, [3, 5], 1.4); cercle(S.d, Sim.ROSE, null, 2.4); if (c < .95) cercle(c, Sim.VIOLET, null, 2.4); Sim.rond(g, X, Y, 4, Sim.ENCRE); Sim.texte(g, 'G', X + 13, Y, Sim.ENCRE, 'c', 16);
    Sim.rond(g, X, Y - S.d * e, 6, '#FCFCFA', Sim.ROSE, 2.6); Sim.droit(g, 'O', X - 17, Y - S.d * e + 2, Sim.ROSE, 'c', 16); if (c < .95) { Sim.rond(g, X, Y + c * e, 6, '#FCFCFA', Sim.VIOLET, 2.6); Sim.droit(g, 'O′', X - 17, Y + c * e + 2, Sim.VIOLET, 'c', 16); }
    var x = X + Math.min(m, .95) * e + 12; if (x > P.w - 92) return; [['rayon d', Sim.ROSE], ['rayon k²/d', Sim.VIOLET], ['rayon k : T min', Sim.VERT]].forEach(function (l, i) { Sim.droit(g, l[0], x, Y - 26 + 26 * i, l[1], 'g', 15); });
  }
  function temps(P) {
    var g = P.g, t0 = Math.max(0, t - 8), R = Sim.repere(P, t0, t0 + 8, -TH0 * 1.15, TH0 * 1.15, [26, 22, 16, 20]); Sim.fleche(g, [R.x0, R.Y(0)], [R.x1 + 12, R.Y(0)], Sim.ENCRE, 1.2, 8); Sim.texte(g, 't', R.x1 + 12, R.Y(0) + 14, Sim.ENCRE, 'c', 16);
    var h = hist.filter(function (a) { return a[0] >= t0; }); Sim.trait(g, h.map(function (a) { return [R.X(a[0]), R.Y(a[1])]; }), Sim.ROSE, 4.5); Sim.trait(g, h.map(function (a) { return [R.X(a[0]), R.Y(a[2])]; }), Sim.VIOLET, 2.2);
    Sim.droit(g, 'suspendu en O', R.x0, 11, Sim.ROSE, 'g', 14); Sim.droit(g, 'suspendu en O′', R.x0 + 104, 11, Sim.VIOLET, 'g', 14);
  }
  sim.maj();
});
