/* anim-optiquegeo.js — image par une lentille mince (fiche-optiquegeo, M5).  Unité : |f'| = 1.  p = OA > 0, mesurée vers la gauche. */
window.Sim && Sim.page('image', function () {
  'use strict';
  var S = { p: 2.6, type: 1 }, sens = -1, H = .46;
  var sim = Sim({
    etat: S, aria: 'Construction de l’image d’un objet par une lentille mince', tire: function (x) { S.p = Sim.borne((vue.X - x) / vue.u, .3, 3.6); S.joue = false; },
    reglages: [{ type: 'choix', cle: 'type', nom: 'Lentille', options: [[1, 'convergente'], [-1, 'divergente']] }, { type: 'curseur', cle: 'p', nom: 'Distance de l’objet', min: .3, max: 3.6, pas: .01, dit: function () { return Sim.nb(S.p, 2) + ' |<i>f</i> ′|'; } }],
    change: function (cle) { if (cle === 'p') S.joue = false; },
    avance: function (dt) { S.p += sens * dt * (Math.abs(S.p - 1) < .35 && S.type > 0 ? .13 : .34); if (S.p < .35) sens = 1; if (S.p > 3.5) sens = -1; sim.montre(); },
    dit: function () {
      var q = im(), G = q / -S.p, b = '<i>γ</i> = ' + Sim.nb(G, 2); if (S.type < 0) return { badge: b, couleur: Sim.OCRE, phrase: 'Image virtuelle, droite et plus petite, toujours entre le foyer image et la lentille : les rayons sortants semblent en venir.' };
      if (Math.abs(S.p - 1) < .03) return { badge: 'À l’infini', couleur: Sim.ROUGE, phrase: 'Objet dans le plan focal : les rayons sortent parallèles, l’image est à l’infini.' };
      return S.p > 1 ? { badge: b, couleur: Sim.VERT, phrase: 'Image réelle et renversée, ' + (S.p > 2.02 ? 'plus petite que l’objet.' : S.p < 1.98 ? 'plus grande que l’objet : elle s’éloigne quand il s’approche du foyer.' : 'de même taille que l’objet.') } : { badge: b, couleur: Sim.OCRE, phrase: 'Entre le foyer et la lentille, les rayons sortants divergent : on prolonge vers l’arrière. L’image est virtuelle, droite et agrandie, c’est la loupe.' };
    },
    dessine: scene
  }), vue;
  function im() { var d = 1 / S.type - 1 / S.p; return Math.abs(d) < 1e-4 ? 1e4 : 1 / d; }      /* OA' : 1/OA' = 1/f' + 1/OA, OA = -p */
  function scene(P) {
    var g = P.g, u = Math.min(P.w / 8.6, P.h / 3), X = P.w * .46, Y = P.h * .5, f = S.type, q = im(), hi = H * q / -S.p; vue = { X: X, u: u }; function p(x, y) { return [X + u * x, Y - u * y]; }
    var d = (P.w - X) / u + .5, gch = -X / u - .5;
    Sim.fleche(g, [6, Y], [P.w - 6, Y], Sim.ENCRE, 1.2, 9); var hl = Math.min(1.42, P.h / u / 2 - .08); Sim.trait(g, [p(0, -hl), p(0, hl)], Sim.ENCRE, 2.4); [1, -1].forEach(function (s) { var a = p(0, s * hl); Sim.pointe(g, a[0], a[1], 0, -s * f, 13, Sim.ENCRE); });
    [[f, 'F′'], [-f, 'F']].forEach(function (c) { var a = p(c[0], 0); Sim.trait(g, [[a[0], Y - 5], [a[0], Y + 5]], Sim.ENCRE, 2); });
    /* trois rayons : hauteur sur la lentille, pente de sortie */
    var B = [-S.p, H]; [[H, Sim.OCRE], [0, Sim.BLEU], [Math.abs(S.p - f) < .02 && f > 0 ? null : H * f / (f - S.p), Sim.SARCELLE]].forEach(function (r) {
      var y = r[0]; if (y === null || Math.abs(y) > 6) return; var m = (hi - y) / q; Sim.trait(g, [p(B[0], B[1]), p(0, y), p(d, y + m * d)], r[1], 2.2); if (q < 0) Sim.trait(g, [p(0, y), p(q, hi)], r[1], 1.3, [5, 5]);
      var a = p(B[0] / 2, (B[1] + y) / 2), b = p(.55, y + m * .55); Sim.pointe(g, a[0], a[1], -B[0], y ? -(y - B[1]) : B[1], 11, r[1]); Sim.pointe(g, b[0], b[1], 1, -m, 11, r[1]);
    });
    if (f < 0) Sim.trait(g, [p(0, H * f / (f - S.p)), p(1, 0)], Sim.SARCELLE, 1.3, [5, 5]);
    [[f, 'F\u2009′'], [-f, 'F']].forEach(function (c) { Sim.texte(g, c[1], p(c[0], 0)[0], Y + 18, Sim.ENCRE, 'c', 16); }); Sim.texte(g, 'O', X - 11, Y + 16, Sim.ENCRE, 'c', 16);
    var o = p(-S.p, 0); Sim.fleche(g, o, p(-S.p, H), Sim.VIOLET, 4.5, 14); Sim.texte(g, 'A', o[0], Y + 17, Sim.VIOLET, 'c', 16); Sim.texte(g, 'B', o[0] - 12, p(0, H)[1] - 6, Sim.VIOLET, 'c', 16);
    if (q < d && q > gch) { var i = p(q, 0), s = p(q, hi); if (q < 0) g.globalAlpha = .65; Sim.trait(g, [i, s], Sim.ROSE, 4.5, q < 0 ? [7, 7] : []); Sim.pointe(g, s[0], s[1], 0, s[1] - i[1], 14, Sim.ROSE); g.globalAlpha = 1; Sim.texte(g, 'A′', i[0] + (hi > 0 ? 0 : 11), Y + (hi > 0 ? 17 : -13), Sim.ROSE, 'c', 16); if (Math.abs(hi) < P.h / u / 2 - .2) Sim.texte(g, 'B′', s[0] + (hi > 0 ? 14 : 0), s[1] + (hi > 0 ? -6 : 14), Sim.ROSE, 'c', 16); }
  }
  sim.maj();
});
