/* anim-mecanique.js — boule lancée avec un effet rétro (fiche-mecanique, M8).
   Unités : v0 = 1, fg = 1, R = .22.  w = Rω compté positif dans le sens du roulement vers l'avant.  Glissement : v = 1 - t, w = -b + 5t/2. */
window.Sim && Sim.page('retro', function () {
  'use strict';
  var PI = Math.PI, RB = .085, S = { b: 3.5 }, t = 0, FIN = 2.7;
  function tr() { return 2 * (1 + S.b) / 7; } function vf() { return 1 - tr(); }
  function etat(t) { var c = tr(); return t < c ? { v: 1 - t, w: -S.b + 2.5 * t, x: t - t * t / 2, a: -S.b * t + 1.25 * t * t, g: true } : { v: vf(), w: vf(), x: c - c * c / 2 + vf() * (t - c), a: -S.b * c + 1.25 * c * c + vf() * (t - c), g: false }; }
  var sim = Sim({
    etat: S, aria: 'Boule lancée vers la droite avec une rotation rétrograde',
    reglages: [{ type: 'curseur', cle: 'b', nom: 'Effet rétro <i>R</i>|<i>ω</i><sub>0</sub>| / <i>v</i><sub>0</sub>', min: 0, max: 5, pas: .1, dit: function () { return Sim.nb(S.b, 1); } }],
    graphes: [{ titre: 'Deux vitesses qui se rejoignent', aria: 'Vitesse du centre et vitesse de rotation au cours du temps' }],
    change: function () { t = 0; },
    avance: function (dt) { t += dt * .55; if (t > FIN + .4) t = 0; },
    dit: function () {
      var e = etat(Math.min(t, FIN)); if (e.g) return { badge: 'Elle glisse', couleur: Sim.ROUGE, phrase: 'Le point de contact file vers l’avant sur le sol : le frottement pousse vers l’arrière. Il freine la boule et freine aussi son effet rétro.' };
      if (Math.abs(S.b - 2.5) < .06) return { badge: 'Elle s’arrête', couleur: Sim.OCRE, phrase: 'Vitesse et rotation s’annulent au même instant : la boule reste sur place.' };
      return vf() < 0 ? { badge: 'Elle revient', couleur: Sim.VERT, phrase: 'La vitesse s’est annulée avant la rotation : la boule repart en arrière, puis roule sans glisser. C’est le cas dès que <i>R</i>|<i>ω</i><sub>0</sub>| > 5<i>v</i><sub>0</sub>/2.' } : { badge: 'Elle roule', couleur: Sim.BLEU, phrase: 'Le point de contact ne glisse plus : le frottement s’annule et la vitesse ne change plus. L’effet rétro était trop faible pour faire revenir la boule.' };
    },
    dessine: function (P, G) {
      var g = P.g, e = etat(Math.min(t, FIN)), u = Math.min((P.w - 60) / 1.75, P.h * 1.45), X = P.w / 2 + (e.x - .32) * u, Rp = Math.min(RB * u * 1.9, P.h * .2), Y = P.h * .74, i;
      Sim.trait(g, [[6, Y], [P.w - 6, Y]], Sim.ENCRE, 1.8); for (i = 0; i < P.w - 20; i += 14) Sim.trait(g, [[12 + i, Y + 8], [20 + i, Y]], 'rgba(107,118,144,.5)', 1); var xd = P.w / 2 - .32 * u; Sim.trait(g, [[xd, Y], [xd, Y - 2.6 * Rp]], Sim.GRIS, 1.2, [4, 4]); Sim.droit(g, 'départ', xd, Y - 2.6 * Rp - 9, Sim.GRIS, 'c', 14);
      var an = e.a * u / Rp * .5, yc = Y - Rp, gr = g.createRadialGradient(X - Rp * .35, yc - Rp * .4, 2, X, yc, Rp); gr.addColorStop(0, '#FBE9C8'); gr.addColorStop(1, '#D9A24A'); Sim.rond(g, X, yc, Rp, gr, Sim.ENCRE, 1.6);
      for (i = 0; i < 3; i++) { var q = an + i * 2 * PI / 3; g.beginPath(); g.moveTo(X, yc); g.arc(X, yc, Rp - 1, q, q + PI / 3); g.closePath(); g.fillStyle = 'rgba(38,49,77,.32)'; g.fill(); }
      if (Math.abs(e.v) > .02) { Sim.fleche(g, [X, yc], [X + e.v * .42 * u, yc], Sim.VIOLET, 3.6, 13); Sim.texte(g, 'v', X + e.v * .42 * u + 14 * Math.sign(e.v), yc - 8, Sim.VIOLET, 'c', 18, true); }
      if (e.g) { Sim.fleche(g, [X, Y + 3], [X - .2 * u, Y + 3], Sim.ROUGE, 3.6, 13); Sim.droit(g, 'frottement', X - .2 * u, Y + 21, Sim.ROUGE, 'c', 14); Sim.fleche(g, [X, Y - 5], [X + (e.v - e.w) * .1 * u, Y - 5], Sim.SARCELLE, 2.4, 10); Sim.droit(g, 'glissement', X + Rp + 8, Y - 18, Sim.SARCELLE, 'g', 13); }
      vitesses(G[0]);
    }
  });
  function vitesses(P) {
    var g = P.g, R = Sim.repere(P, 0, FIN, -Math.max(1.2, S.b) * 1.08, 1.25, [14, 22, 12, 26]), c = tr(), s = Math.min(t, FIN); Sim.poly(g, [[R.x0, R.y0], [R.X(c), R.y0], [R.X(c), R.y1], [R.x0, R.y1]], 'rgba(196,74,56,.08)');
    Sim.fleche(g, [R.x0, R.Y(0)], [R.x1 + 12, R.Y(0)], Sim.ENCRE, 1.2, 8); Sim.trait(g, [[R.x0, R.y0], [R.x0, R.y1]], Sim.ENCRE, 1.2); Sim.texte(g, 't', R.x1 + 12, R.Y(0) - 12, Sim.ENCRE, 'c', 16);
    [['v', Sim.VIOLET], ['w', Sim.OCRE]].forEach(function (k) { Sim.courbe(g, R, function (z) { return etat(z)[k[0]]; }, 0, FIN, k[1], 1.2, [3, 4]); if (s > .01) Sim.courbe(g, R, function (z) { return etat(z)[k[0]]; }, 0, s, k[1], 3); Sim.rond(g, R.X(s), R.Y(etat(s)[k[0]]), 5.5, k[1]); });
    Sim.texte(g, 'v', R.x0 - 9, R.Y(1), Sim.VIOLET, 'd', 17, true); Sim.texte(g, 'Rω', R.x0 + 12, R.Y(-S.b) - (S.b > 1 ? 6 : -14), Sim.OCRE, 'g', 16, true); Sim.droit(g, 'glisse', R.X(c / 2), R.y0 - 6, Sim.ROUGE, 'c', 13); if (c < FIN - .5) Sim.droit(g, 'roule', R.X((c + FIN) / 2), R.y0 - 6, Sim.VERT, 'c', 13);
  }
  sim.maj();
});
