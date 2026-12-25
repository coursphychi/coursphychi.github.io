/* anim-electrocinetique.js — vecteurs tournants d'un RLC série (fiche-electrocinetique, M10).  Tension totale d'amplitude 1, Q = 1,2, x = ω/ω0. */
window.Sim && Sim.page('fresnel', function () {
  'use strict';
  var PI = Math.PI, Q = 1.2, S = { x: .7 }, a = .5;
  function val() { var d = Q * (S.x - 1 / S.x), R = 1 / Math.sqrt(1 + d * d); return { R: R, L: Q * S.x * R, C: Q / S.x * R, f: Math.atan(d) }; }
  var sim = Sim({
    etat: S, aria: 'Vecteurs tournants des tensions d’un circuit RLC et sinusoïdes correspondantes',
    reglages: [{ type: 'curseur', cle: 'x', nom: 'Pulsation <i>ω</i> / <i>ω</i><sub>0</sub>', min: .4, max: 2.5, pas: .05, dit: function () { return Sim.nb(S.x, 2); } }],
    avance: function (dt) { a = (a + 1.1 * dt) % (2 * PI); },
    dit: function () {
      var v = val(), f = Sim.nb(Math.abs(v.f) * 180 / PI, 0) + '°'; if (Math.abs(S.x - 1) < .026) return { badge: 'Résonance', couleur: Sim.VERT, phrase: '<i>u<sub>L</sub></i> et <i>u<sub>C</sub></i> sont opposées à chaque instant et se compensent : il ne reste que <i>u<sub>R</sub></i>, en phase avec <i>u</i>.' };
      return { badge: S.x < 1 ? '<i>i</i> en avance de ' + f : '<i>i</i> en retard de ' + f, couleur: Sim.BLEU, phrase: 'Les vecteurs tournent ensemble sans se déformer. Dériver le courant tourne d’un quart de tour vers l’avant (<i>u<sub>L</sub></i>), l’intégrer d’un quart de tour vers l’arrière (<i>u<sub>C</sub></i>).' };
    },
    dessine: function (P) {
      var g = P.g, v = val(), m = 1.62, e = (P.h / 2 - 6) / m, X = Math.min(P.w * .22, P.h * .56) + 6, Y = P.h / 2, x0 = X + 1.35 * e + 10, x1 = P.w - 20;
      function b(z, r, an) { return [z[0] + r * Math.cos(an), z[1] + r * Math.sin(an)]; } function q(z) { return [X + e * z[0], Y - e * z[1]]; }
      var O = [0, 0], A = b(O, v.R, a), B = b(A, v.L, a + PI / 2), C = b(B, v.C, a - PI / 2), L = [[O, A, Sim.OCRE, 'u_R'], [A, B, Sim.BLEU, 'u_L'], [B, C, Sim.SARCELLE, 'u_C'], [O, C, Sim.ROSE, 'u']];
      Sim.rond(g, X, Y, e, null, 'rgba(225,29,72,.3)', 1.2); Sim.trait(g, [[X - 1.3 * e, Y], [x1, Y]], 'rgba(107,118,144,.5)', 1); Sim.trait(g, [[x0, 8], [x0, P.h - 8]], 'rgba(107,118,144,.5)', 1);
      L.forEach(function (l, i) { var d = i === 2 ? .07 : 0, n = [-Math.sin(a + PI / 2) * d, Math.cos(a + PI / 2) * d], p = [l[0][0] + n[0], l[0][1] + n[1]], s = [l[1][0] + n[0], l[1][1] + n[1]]; Sim.fleche(g, q(p), q(s), l[2], i === 3 ? 3.4 : i ? 2.8 : 6, i ? 12 : 16); });
      [[v.R, 0, Sim.OCRE, 4.6], [v.L, PI / 2, Sim.BLEU, 1.8], [v.C, -PI / 2, Sim.SARCELLE, 1.8], [1, v.f, Sim.ROSE, 2.8]].forEach(function (c) { var p = []; for (var i = 0; i <= 240; i++) { var s = i / 240; p.push([x0 + (x1 - x0) * s, Y - e * c[0] * Math.sin(a + c[1] - s * 3.5 * PI)]); } Sim.trait(g, p, c[2], c[3]); Sim.rond(g, x0, p[0][1], 4, c[2]); });
      var z = q(C); Sim.trait(g, [z, [x0, z[1]]], 'rgba(225,29,72,.6)', 1.2, [4, 4]);
      L.forEach(function (l, i) { Sim.texte(g, l[3], x1 - 128 + 38 * i, 12, l[2], 'g', 17, true); }); Sim.fleche(g, [x1 - 34, Y], [x0 + 6, Y], 'rgba(107,118,144,0)', 1, 1); Sim.droit(g, 'passé', x1, Y + 13, Sim.GRIS, 'd', 13);
    }
  });
  sim.maj();
});
