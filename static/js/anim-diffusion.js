/* anim-diffusion.js — schéma d'Euler explicite pour l'équation de la chaleur (fiche-diffusion, M11).
   Mur de N intervalles, bords imposés à 1 et 0, départ à 0.  r = DΔt/Δx². */
window.Sim && Sim.page('schema', function () {
  'use strict';
  var PI = Math.PI, N = 14, S = { r: .4 }, T, V, n, a;
  function zero() { T = []; for (var i = 0; i <= N; i++) T.push(i ? 0 : 1); V = T.slice(); n = 0; a = 0; }
  function pas() { V = T; T = V.map(function (v, i) { return i === 0 ? 1 : i === N ? 0 : v + S.r * (V[i + 1] - 2 * v + V[i - 1]); }); n++; }
  function fou() { return T.some(function (v) { return v < -.02 || v > 1.02; }); }
  function exact(x) { var s = 1 - x, d = n * S.r / N / N, k; if (!n) return x > 0 ? 0 : 1; for (k = 1; k < 60; k++) s -= 2 / (k * PI) * Math.sin(k * PI * x) * Math.exp(-k * k * PI * PI * d); return s; }
  zero();
  var sim = Sim({
    etat: S, aria: 'Profil de température calculé pas à pas dans un mur',
    reglages: [{ type: 'curseur', cle: 'r', nom: '<i>r</i> = <i>D</i>Δ<i>t</i>/Δ<i>x</i>²', min: .1, max: .7, pas: .01, dit: function () { return Sim.nb(S.r, 2); } }, { type: 'boutons', nom: '', boutons: [['recommencer', zero]] }],
    graphes: [{ titre: 'Poids des trois points dans la moyenne', aria: 'Poids r, 1 moins 2r et r' }],
    change: zero,
    avance: function (dt) { a += dt / .22; if (a >= 1) { a = 0; if (n * S.r > 90 || Math.max.apply(null, T.map(Math.abs)) > 6) zero(); else pas(); } },
    dit: function () {
      var p = Sim.nb(1 - 2 * S.r, 2); if (S.r <= .5) return { badge: 'Stable', couleur: Sim.VERT, phrase: 'Les trois poids sont positifs : chaque nouvelle valeur est une vraie moyenne, elle reste entre celles de ses voisins. Rien ne peut s’emballer.' };
      return { badge: fou() ? 'Diverge' : 'Instable', couleur: Sim.ROUGE, phrase: 'Le point central compte pour ' + p + ' : trop chaud, il devient trop froid au pas suivant, et inversement. Les dents de scie grandissent à chaque pas.' };
    },
    dessine: function (P, G) {
      var g = P.g, R = Sim.repere(P, 0, N, -.45, 1.45, [10, 22, 12, 34]), i, p = [], q = Math.min(1, a * 2.2); q = q * q * (3 - 2 * q);
      Sim.poly(g, [[R.x0, R.y0], [R.x1, R.y0], [R.x1, R.y1], [R.x0, R.y1]], 'rgba(107,118,144,.07)');
      [[1, 'T_1'], [0, 'T_0']].forEach(function (c) { Sim.trait(g, [[R.x0, R.Y(c[0])], [R.x1, R.Y(c[0])]], 'rgba(107,118,144,.6)', 1, [4, 4]); Sim.texte(g, c[1], R.x0 - 11, R.Y(c[0]), Sim.ENCRE, 'd', 15); });
      Sim.courbe(g, R, function (x) { return exact(x / N); }, 0, N, 'rgba(42,107,196,.75)', 2, [6, 4]);
      g.save(); g.beginPath(); g.rect(R.x0 - 8, R.y1, R.x1 - R.x0 + 16, R.y0 - R.y1); g.clip();
      for (i = 0; i <= N; i++) p.push([R.X(i), R.Y(V[i] + (T[i] - V[i]) * q)]); Sim.trait(g, p, Sim.ROSE, 2.2); p.forEach(function (c, i) { Sim.rond(g, c[0], c[1], i === 0 || i === N ? 6 : 4.8, i === 0 || i === N ? Sim.ENCRE : Sim.ROSE); }); g.restore();
      Sim.droit(g, 'calcul, pas n° ' + n, R.x1 - 6, R.y1 + 14, Sim.ROSE, 'd', 14); Sim.droit(g, 'solution exacte', R.x1 - 6, R.y1 + 33, Sim.BLEU, 'd', 14); Sim.texte(g, 'x', R.x1 + 13, R.Y(0), Sim.ENCRE, 'c', 16); poids(G[0]);
    }
  });
  function poids(P) {
    var g = P.g, R = Sim.repere(P, 0, 3, -.5, .95, [10, 12, 10, 12]), w = [S.r, 1 - 2 * S.r, S.r], nom = ['point i − 1', 'point i', 'point i + 1'], d = Math.min(26, (R.x1 - R.x0) / 9);
    w.forEach(function (v, i) { var x = R.X(i + .5), y = R.Y(v), y0 = R.Y(0), c = v < 0 ? Sim.ROUGE : i === 1 ? Sim.VIOLET : Sim.SARCELLE; Sim.poly(g, [[x - d, y0], [x + d, y0], [x + d, y], [x - d, y]], c); Sim.droit(g, (i === 1 ? '1 − 2r = ' : 'r = ') + Sim.nb(v, 2), x, v < 0 ? y + 14 : y - 12, c, 'c', 14); Sim.droit(g, nom[i], x, v < 0 ? y0 - 12 : y0 + 15, Sim.GRIS, 'c', 14); });
    Sim.trait(g, [[R.x0, R.Y(0)], [R.x1, R.Y(0)]], Sim.ENCRE, 1.4);
  }
  sim.maj();
});
