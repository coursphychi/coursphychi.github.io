/* anim-induction.js — loi de Lenz et charge induite (fiche-induction, M2).
   Aimant sur l'axe d'une bobine : Φ(x) = Φ0 (1 + x²)^(-3/2), i = -(dΦ/dt)/R.  Il entre à la vitesse v (réglable), s'arrête, puis ressort lentement. */
window.Sim && Sim.page('lenz', function () {
  'use strict';
  var PI = Math.PI, S = { v: 3 }, t = 0, XM = 3.4, X1 = .55, VS = .9, REPOS = 1, DUREE = 9.5;
  function etat(t) { var a = (XM - X1) / S.v, b = a + REPOS, c = b + (XM - X1) / VS; return t < a ? [XM - S.v * t, -S.v, 1] : t < b ? [X1, 0, 0] : t < c ? [X1 + VS * (t - b), VS, 2] : [XM, 0, 3]; }
  function phi(x) { return Math.pow(1 + x * x, -1.5); }
  function cour(t) { var e = etat(t); return 3 * e[0] * Math.pow(1 + e[0] * e[0], -2.5) * e[1]; }      /* i = -dΦ/dt */
  var sim = Sim({
    etat: S, aria: 'Aimant qui entre dans une spire puis en ressort',
    reglages: [{ type: 'curseur', cle: 'v', nom: 'Vitesse d’entrée', min: .9, max: 6, pas: .1, dit: function () { return Sim.nb(S.v / VS, 1) + ' × la sortie'; } }],
    graphes: [{ titre: 'Courant induit au cours du temps', aria: 'Courant induit, deux impulsions de même aire' }],
    change: function () { t = 0; },
    avance: function (dt) { t += dt; if (t > DUREE) t = 0; },
    dit: function () {
      var m = etat(t)[2]; if (m === 1) return { badge: 'Il entre', couleur: Sim.ROSE, phrase: 'Le flux augmente. Le courant crée un champ opposé à celui de l’aimant : la spire le repousse.' };
      if (m === 2) return { badge: 'Il ressort', couleur: Sim.SARCELLE, phrase: 'Le flux diminue. Le courant s’inverse et soutient le champ de l’aimant : la spire le retient.' };
      return { badge: m ? 'Même charge' : 'Immobile', couleur: Sim.GRIS, phrase: m ? 'Vite ou lentement, les deux aires sont égales : la charge déplacée ne dépend que de la variation du flux, <i>q</i>&nbsp;=&nbsp;−Δ<i>Φ</i>/<i>R</i>.' : 'Un flux constant, même grand, n’induit rien.' };
    },
    dessine: function (P, G) { scene(P); courbe(G[0]); }
  });
  function scene(P) {
    var g = P.g, u = Math.min(P.w / 8.1, P.h / 3.6), X = P.w * .3, Y = P.h * .53, e = etat(t), i = cour(t), rx = .34 * u, ry = 1.15 * u, k; function arc(a, b, c, ep) { g.beginPath(); g.ellipse(X, Y, rx, ry, 0, a, b); g.strokeStyle = c; g.lineWidth = ep; g.stroke(); }
    arc(PI / 2, 3 * PI / 2, '#8A5208', 5);
    /* champ de l'aimant à travers la spire, vers la gauche */
    var f = phi(e[0]); [-.55, 0, .55].forEach(function (y) { Sim.fleche(g, [X + (.2 + 1.1 * f) * u, Y + y * u], [X - (.2 + 1.3 * f) * u, Y + y * u], 'rgba(42,107,196,.75)', 2, 10); });
    var bi = i * 1.9 * u / Math.max(1, S.v * .55); if (Math.abs(bi) > 2) Sim.fleche(g, [X, Y - ry - 13], [X - Math.max(-1.5 * u, Math.min(1.5 * u, bi)), Y - ry - 13], Sim.OCRE, 3.4, 13);
    /* aimant : pôle nord vers la spire */
    var xa = X + e[0] * u + .1 * u, l = 1.05 * u, h = .32 * u; [[0, '#D8485A', 'N'], [1, '#5E8DB8', 'S']].forEach(function (c) { g.fillStyle = c[1]; g.fillRect(xa + c[0] * l, Y - h, l, 2 * h); g.strokeStyle = Sim.ENCRE; g.lineWidth = 1.2; g.strokeRect(xa + c[0] * l, Y - h, l, 2 * h); g.fillStyle = '#fff'; g.font = '700 ' + Math.round(u * .42) + 'px "Averia Serif Libre", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c[2], xa + (c[0] + .5) * l, Y + 1); });
    if (e[1]) { var F = -Math.abs(i) / Math.max(1, S.v * .55) * 1.6 * u * Math.sign(e[1]); Sim.fleche(g, [xa + l, Y + h + 14], [xa + l + F, Y + h + 14], Sim.VERT, 3.4, 12); if (Math.abs(F) > 14) Sim.droit(g, 'force', xa + l, Y + h + 31, Sim.VERT, 'c', 14); }
    arc(-PI / 2, PI / 2, Sim.OCRE, 6);
    /* un courant dont le champ pointe vers la droite descend sur la moitié avant */
    if (Math.abs(i) > .05) for (k = -1; k <= 1; k++) { var a = k * .75, s = i > 0 ? -1 : 1; Sim.pointe(g, X + rx * Math.cos(a), Y + ry * Math.sin(a), -s * rx * Math.sin(a), s * ry * Math.cos(a), 17, Sim.ENCRE); }
    Sim.droit(g, 'champ de l’aimant', 8, P.h - 12, Sim.BLEU, 'g', 14); Sim.droit(g, 'champ du courant', 144, P.h - 12, Sim.OCRE, 'g', 14);
  }
  function courbe(P) {
    var g = P.g, m = Math.max(2.2, S.v * .92), R = Sim.repere(P, 0, DUREE, -m, m * .5, [14, 22, 14, 22]), n = 500, a = [], k, i; for (k = 0; k <= n && DUREE * k / n <= t; k++) { var s = DUREE * k / n; a.push([R.X(s), R.Y(cour(s))]); }
    Sim.fleche(g, [R.x0, R.Y(0)], [R.x1 + 12, R.Y(0)], Sim.ENCRE, 1.2, 8); Sim.trait(g, [[R.x0, R.y0], [R.x0, R.y1]], Sim.ENCRE, 1.2); Sim.texte(g, 'i', R.x0 - 10, R.y1 + 4, Sim.ENCRE, 'c', 17); Sim.texte(g, 't', R.x1 + 12, R.Y(0) + 14, Sim.ENCRE, 'c', 16);
    if (a.length < 2) return; Sim.poly(g, [[R.x0, R.Y(0)]].concat(a, [[a[a.length - 1][0], R.Y(0)]]), 'rgba(184,110,12,.22)'); Sim.trait(g, a, Sim.OCRE, 2.6);
    var e = (XM - X1) / S.v, d = phi(X1) - phi(XM), ph = etat(t)[2]; if (ph !== 1) Sim.droit(g, 'aire ' + Sim.nb(d, 2), Math.max(R.X(e) + 6, R.x0 + 30), R.Y(-m * .45), Sim.OCRE, 'g', 14); if (ph === 3) Sim.droit(g, 'aire ' + Sim.nb(d, 2), R.X(e + REPOS + .75), R.Y(m * .5) + 2, Sim.OCRE, 'c', 14);
  }
  sim.maj();
});
