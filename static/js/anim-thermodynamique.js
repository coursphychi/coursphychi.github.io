/* anim-thermodynamique.js — compression adiabatique grain par grain ou d'un coup (fiche-thermodynamique, M5).
   Gaz diatomique, états rapportés à (P0, V0, T0) ; k = P1/P0.  L'oscillation du piston lâché est schématique, les états finaux sont exacts. */
window.Sim && Sim.page('brutal', function () {
  'use strict';
  var GA = 1.4, S = { k: 3 }, t = 0, D = .5, L = 5, FIN = 9.5, ph = [0, 0];
  function vr(p) { return Math.pow(p, -1 / GA); } function vb() { return (1 + S.k * (GA - 1)) / (S.k * GA); }
  function rev() { var p = 1 + (S.k - 1) * Sim.borne((t - D) / L, 0, 1); return { p: p, v: vr(p), T: p * vr(p), f: Sim.borne((t - D) / L, 0, 1) }; }
  function bru() { var s = t - D, y = vb(); if (s <= 0) return { v: 1, T: 1, f: 0 }; var e = Math.exp(-s * 1.6), v = y + (1 - y) * e * (Math.cos(6 * s) + 1.6 / 6 * Math.sin(6 * s)); return { v: v, T: 1 + (S.k * y - 1) * (1 - e * Math.cos(6 * s)), f: 1 }; }
  var B = []; for (var i = 0; i < 34; i++) B.push([(i * .6180339) % 1, (i * .7548777) % 1, .35 + (i * .37) % .4, .3 + (i * .53) % .45]);
  function tri(x) { x = ((x % 2) + 2) % 2; return x > 1 ? 2 - x : x; }
  var sim = Sim({
    etat: S, aria: 'Deux cylindres calorifugés : charge ajoutée grain par grain ou d’un coup',
    reglages: [{ type: 'curseur', cle: 'k', nom: 'Pression finale <i>P</i><sub>1</sub> / <i>P</i><sub>0</sub>', min: 1.4, max: 5, pas: .1, dit: function () { return Sim.nb(S.k, 1); } }],
    graphes: [{ titre: 'Travail reçu : aire sous la pression extérieure', aria: 'Diagramme pression volume des deux compressions' }],
    change: function () { t = 0; },
    avance: function (dt) { t += dt; ph[0] += dt * Math.sqrt(rev().T); ph[1] += dt * Math.sqrt(bru().T); if (t > FIN) t = 0; },
    dit: function () {
      var Tr = S.k * vr(S.k), Tb = S.k * vb(), s = GA / (GA - 1) * Math.log(Tb) - Math.log(S.k);
      if (t < D + L) return { badge: 'Même charge', couleur: Sim.BLEU, phrase: 'Grain par grain, la pression extérieure dépasse à peine celle du gaz. D’un coup, elle vaut <i>P</i><sub>1</sub> dès le départ : le piston prend de la vitesse, que le gaz amortit en s’échauffant.' };
      return { badge: '<i>S</i><sub>créée</sub> = ' + Sim.nb(s, 2) + ' <i>nR</i>', couleur: Sim.ROUGE, phrase: 'D’un coup, le gaz a reçu plus de travail : il finit à ' + Sim.nb(Tb, 2) + ' <i>T</i><sub>0</sub> au lieu de ' + Sim.nb(Tr, 2) + ' <i>T</i><sub>0</sub>, et le piston s’arrête plus haut. Côté grain par grain, aucune entropie n’est créée.' };
    },
    dessine: function (P, G) { cylindre(P, P.w * .27, rev(), 0); cylindre(P, P.w * .73, bru(), 1); pv(G[0]); }
  });
  function cylindre(P, X, e, j) {
    var g = P.g, l = Math.min(P.w * .15, 62), bas = P.h - 26, H = P.h - 98, y = bas - H * e.v, c = Sim.borne((e.T - 1) / .9, 0, 1), i, m = (S.k - 1) / 4;
    g.fillStyle = 'rgba(' + Math.round(90 + 135 * c) + ',' + Math.round(150 - 65 * c) + ',' + Math.round(205 - 130 * c) + ',' + (.25 + .25 * c) + ')'; g.fillRect(X - l, y, 2 * l, bas - y);
    B.forEach(function (b) { Sim.rond(g, X - l + 5 + (2 * l - 10) * tri(b[0] * 2 + ph[j] * b[2]), y + 5 + (bas - y - 10) * tri(b[1] * 2 + ph[j] * b[3]), 2.6, c > .5 ? '#B23A24' : '#2F5F9E'); });
    g.fillStyle = '#8A93A8'; g.fillRect(X - l, y - 9, 2 * l, 9); g.strokeStyle = Sim.ENCRE; g.lineWidth = 1; g.strokeRect(X - l, y - 9, 2 * l, 9);
    var hm = 12 + 40 * m; if (j === 0) { if (e.f > .01) { var r = Math.sqrt(e.f); Sim.poly(g, [[X - l * .8 * r, y - 9], [X, y - 9 - hm * r], [X + l * .8 * r, y - 9]], '#D9A24A'); } if (e.f > 0 && e.f < 1) for (i = 0; i < 4; i++) { var q = (t * 1.3 + i / 4) % 1; Sim.rond(g, X + Math.sin(i * 9) * 3, 2 + (y - 14 - hm * Math.sqrt(e.f)) * q, 2, '#B87A1C'); } }
    else { var yy = t < D ? Math.min(y - 9 - hm - 6, y - 21 - hm) : y - 9 - hm; g.fillStyle = '#C08A34'; g.fillRect(X - l * .5, yy, l, hm); g.strokeStyle = '#7A5410'; g.strokeRect(X - l * .5, yy, l, hm); }
    Sim.trait(g, [[X - l - 3, bas - H - 14], [X - l - 3, bas + 3], [X + l + 3, bas + 3], [X + l + 3, bas - H - 14]], Sim.ENCRE, 6);
    Sim.droit(g, (j ? 'd’un coup : ' : 'grain par grain : ') + Sim.nb(e.T, 2) + ' T₀', X, P.h - 8, j ? Sim.ROUGE : Sim.BLEU, 'c', 14);
  }
  function pv(P) {
    var g = P.g, R = Sim.repere(P, 0, 1.12, 0, S.k * 1.15, [12, 22, 24, 30]), r = rev(), b = bru(), y = vb(), x = t <= D ? 1 : Math.min(1, Math.max(y, Math.min(b.v, y + (1 - y) * Math.exp(-(t - D) * 1.6)))), a = [], i;
    if (t > D) { Sim.poly(g, [[R.X(1), R.y0], [R.X(1), R.Y(S.k)], [R.X(x), R.Y(S.k)], [R.X(x), R.y0]], 'rgba(196,74,56,.14)'); Sim.trait(g, [[R.X(1), R.Y(1)], [R.X(1), R.Y(S.k)], [R.X(x), R.Y(S.k)]], Sim.ROUGE, 2.6); }
    for (i = 0; i <= 80; i++) { var p = 1 + (r.p - 1) * i / 80; a.push([R.X(vr(p)), R.Y(p)]); } if (r.f > 0) { Sim.poly(g, [[R.X(1), R.y0]].concat(a, [[R.X(r.v), R.y0]]), 'rgba(42,107,196,.18)'); Sim.trait(g, a, Sim.BLEU, 2.8); }
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 12, R.y0], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 6], Sim.ENCRE, 1.2, 8); Sim.texte(g, 'V', R.x1 + 12, R.y0 + 13, Sim.ENCRE, 'c', 16); Sim.texte(g, 'V_0', R.X(1), R.y0 + 13, Sim.ENCRE, 'c', 15);
    [[1, 'P_0'], [S.k, 'P_1']].forEach(function (c) { Sim.trait(g, [[R.x0, R.Y(c[0])], [R.X(1), R.Y(c[0])]], 'rgba(107,118,144,.45)', 1, [3, 4]); Sim.texte(g, c[1], R.x0 - 5, R.Y(c[0]), Sim.ENCRE, 'd', 15); });
    Sim.rond(g, R.X(x), R.Y(t > D ? S.k : 1), 5.5, Sim.ROUGE); Sim.rond(g, R.X(r.v), R.Y(r.p), 5.5, Sim.BLEU);
  }
  sim.maj();
});
