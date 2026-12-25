/* anim-signal.js — filtrer un signal raie par raie (fiche-signal, M4).  Créneau ±1 de fréquence f1, filtre du premier ordre, fc en unités de f1. */
window.Sim && Sim.page('raies', function () {
  'use strict';
  var PI = Math.PI, NH = 99, S = { type: 'bas', l: .3 }, d = 0;
  function H(n) { var u = n / Math.pow(10, S.l), k = 1 / Math.sqrt(1 + u * u); return S.type === 'bas' ? [k, -Math.atan(u)] : [u * k, PI / 2 - Math.atan(u)]; }
  var sim = Sim({
    etat: S, aria: 'Créneau avant et après le filtre',
    reglages: [{ type: 'choix', cle: 'type', nom: 'Filtre', options: [['bas', 'passe-bas'], ['haut', 'passe-haut']] }, { type: 'curseur', cle: 'l', nom: 'Coupure <i>f<sub>c</sub></i> / <i>f</i><sub>1</sub>', min: -1.3, max: 1.7, pas: .05, dit: function () { var c = Math.pow(10, S.l); return Sim.nb(c, c < 10 ? 2 : 0); } }],
    graphes: [{ titre: 'Chaque raie est multipliée par le gain', aria: 'Spectre du créneau et gain du filtre' }],
    avance: function (dt) { d = (d + .12 * dt) % 1; },
    dit: function () {
      var c = Math.pow(10, S.l); if (S.type === 'bas') return c < .25 ? { badge: 'Intégrateur', couleur: Sim.OCRE, phrase: 'Toutes les raies sont après la coupure : chacune est divisée par sa fréquence, comme si on intégrait. Le créneau devient un petit triangle.' } : c > 15 ? { badge: 'Presque intact', couleur: Sim.VERT, phrase: 'Les raies principales passent. Seules les plus hautes manquent : les fronts sont à peine arrondis.' } : { badge: 'Fronts adoucis', couleur: Sim.BLEU, phrase: 'Les raies élevées sont affaiblies et retardées. Ce sont elles qui faisaient les fronts raides.' };
      return c > 15 ? { badge: 'Dérivateur', couleur: Sim.OCRE, phrase: 'Toutes les raies sont avant la coupure : chacune est multipliée par sa fréquence, comme si on dérivait. Il ne reste que des pics aux fronts.' } : c < .15 ? { badge: 'Presque intact', couleur: Sim.VERT, phrase: 'Toutes les raies passent, le fondamental aussi : les paliers penchent à peine.' } : { badge: 'Paliers perdus', couleur: Sim.BLEU, phrase: 'Les raies basses sont affaiblies. Ce sont elles qui tenaient les paliers : ils retombent vers zéro.' };
    },
    dessine: function (P, G) {
      var g = P.g, R = Sim.repere(P, 0, 2.2, -2.05, 2.05, [10, 22, 10, 18]), p = [], e = [], i, n, h = []; for (n = 1; n <= NH; n += 2) { var z = PI * n / (NH + 2); h.push([n, 4 / PI / n * Math.sin(z) / z, H(n)]); }      /* facteur de Lanczos : pas de rebond de Gibbs */
      for (i = 0; i <= 600; i++) { var t = 2.2 * i / 600, s = 0; for (n = 0; n < h.length; n++) s += h[n][1] * h[n][2][0] * Math.sin(2 * PI * h[n][0] * (t + d) + h[n][2][1]); p.push([R.X(t), R.Y(s)]); e.push([R.X(t), R.Y(((t + d) % 1 + 1) % 1 < .5 ? 1 : -1)]); }
      Sim.fleche(g, [R.x0, R.Y(0)], [R.x1 + 12, R.Y(0)], Sim.ENCRE, 1.2, 8); Sim.texte(g, 't', R.x1 + 10, R.Y(0) + 14, Sim.ENCRE, 'c', 16); Sim.trait(g, e, 'rgba(107,118,144,.75)', 1.8); Sim.trait(g, p, Sim.ROSE, 3); Sim.droit(g, 'entrée', R.x0 + 4, 12, Sim.GRIS, 'g', 14); Sim.droit(g, 'sortie', R.x0 + 56, 12, Sim.ROSE, 'g', 14); spectre(G[0]);
    }
  });
  function spectre(P) {
    var g = P.g, R = Sim.repere(P, 0, 14, 0, 1.35, [14, 24, 26, 20]), n; Sim.courbe(g, R, function (f) { return H(Math.max(.001, f))[0]; }, 0, 14, Sim.BLEU, 2.2); Sim.texte(g, 'gain', R.x1 + 6, R.Y(H(14)[0]) - 12, Sim.BLEU, 'd', 15);
    for (n = 1; n < 14; n += 2) { var a = 4 / PI / n, x = R.X(n); Sim.trait(g, [[x, R.y0], [x, R.Y(a)]], 'rgba(107,118,144,.4)', 9); Sim.trait(g, [[x, R.y0], [x, R.Y(a * H(n)[0])]], Sim.ROSE, 5); Sim.texte(g, n === 1 ? 'f_1' : n + 'f_1', x, R.y0 + 13, Sim.GRIS, 'c', 13); }
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 12, R.y0], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 6], Sim.ENCRE, 1.2, 8); Sim.texte(g, 'f', R.x1 + 14, R.y0 + 12, Sim.ENCRE, 'c', 16);
  }
  sim.maj();
});
