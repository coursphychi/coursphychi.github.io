/* anim-dispersion.js — vitesse de phase et vitesse de groupe (fiche-dispersion, M7).
   Plasma : ω² = ωp² + k²c², donc vφ = c/√(1 - 1/x²) et vg = c√(1 - 1/x²) avec x = f/fp.  L'étalement du paquet est négligé. */
window.Sim && Sim.page('paquet', function () {
  'use strict';
  var PI = Math.PI, S = { x: 1.4 }, t = 0;
  function r() { return Math.sqrt(1 - 1 / (S.x * S.x)); }
  var sim = Sim({
    etat: S, aria: 'Paquet d’ondes : les crêtes avancent plus vite que l’enveloppe',
    reglages: [{ type: 'curseur', cle: 'x', nom: 'Fréquence <i>f</i> / <i>f<sub>p</sub></i>', min: 1.1, max: 3, pas: .05, dit: function () { return Sim.nb(S.x, 2); } }],
    change: function () { t = 0; },
    avance: function (dt) { t += dt * .13; if (t > .95) t = 0; },
    dit: function () { return { badge: '<i>v<sub>φ</sub></i> <i>v<sub>g</sub></i> = <i>c</i>²', couleur: Sim.VIOLET, phrase: 'Une crête avance à <i>v<sub>φ</sub></i> = ' + Sim.nb(1 / r(), 2) + '&nbsp;<i>c</i> : elle traverse le paquet et s’éteint à l’avant. L’enveloppe, qui porte l’énergie, n’avance qu’à <i>v<sub>g</sub></i> = ' + Sim.nb(r(), 2) + '&nbsp;<i>c</i>.' }; },
    dessine: function (P) {
      var g = P.g, w = P.w - 30, x0 = 15, z0 = .16, L = .1, k = 2 * PI / .06 * Math.sqrt(S.x * S.x - 1), ze = z0 + r() * t, zc = z0 + t / r(), zl = z0 + t, y = P.h * .37, A = P.h * .29, p = [], h = [], b = [], i; function X(z) { return x0 + w * z; } function env(z) { return Math.exp(-Math.pow((z - ze) / L, 2)); }
      for (i = 0; i <= 700; i++) { var z = i / 700, e = env(z); p.push([X(z), y - A * e * Math.cos(k * (z - zc))]); h.push([X(z), y - A * e]); b.push([X(z), y + A * e]); }
      Sim.trait(g, [[x0, y], [x0 + w, y]], 'rgba(107,118,144,.4)', 1); Sim.poly(g, h.concat(b.reverse()), 'rgba(42,107,196,.10)'); Sim.trait(g, h, Sim.BLEU, 1.4, [5, 4]); Sim.trait(g, b, Sim.BLEU, 1.4, [5, 4]); Sim.trait(g, p, Sim.VIOLET, 2.4);
      if (zc < 1) Sim.rond(g, X(zc), y - A * env(zc), 6.5, Sim.ROSE);
      [[zc, 'crête', Sim.ROSE], [zl, 'lumière dans le vide', Sim.GRIS], [ze, 'enveloppe', Sim.BLEU]].forEach(function (c, j) { var yy = P.h * .76 + 22 * j, a = X(z0), q = Math.min(X(c[0]), P.w - 8); Sim.trait(g, [[a, yy - 6], [a, yy + 6]], Sim.GRIS, 1.2); Sim.fleche(g, [a, yy], [q, yy], c[2], 2.6, 11); if (P.w > 520) Sim.droit(g, c[1], a - 8, yy, c[2], 'd', 14); else Sim.droit(g, c[1], a + 4, yy - 9, c[2], 'g', 12); });
    }
  });
  sim.maj();
});
