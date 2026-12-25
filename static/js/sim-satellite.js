/* sim-satellite.js — satellite freiné (fiche-mecasup, S11).  Unités : GM = 1, rayon initial = 1, vitesse initiale = 1, masse = 1.
   Étape 0 : orbite circulaire à chaque instant, dr/dt = -2fr/v.  Étape 1 : impulsions, trajectoire intégrée (Verlet). */
window.Sim && Sim.page('satellite', function () {
  'use strict';
  var PI = Math.PI, RT = .5, S = { etape: 0, f: .008, dv: 8 }, cam = { lacet: 0, tangage: .85, min: .2, max: 1.55, foc: 12 };
  var r, th, rep, t, x, y, vx, vy, trace, hist, fin, ext = 1.16, tours, der, dernier;
  function depart() { r = 1; th = -.9; rep = -.9; t = 0; x = Math.cos(th); y = Math.sin(th); vx = -y; vy = x; trace = []; hist = []; fin = 0; tours = 0; dernier = ''; note(); }
  function etat() { return S.etape ? { r: Math.hypot(x, y), v: Math.hypot(vx, vy) } : { r: r, v: 1 / Math.sqrt(r) }; }
  function note() { var e = etat(); trace.push([x, y]); if (trace.length > 1500) trace.shift(); hist.push([t, e.v * e.v / 2, -1 / e.r, e.r, e.v]); if (hist.length > 1400) hist.shift(); }
  function apogee(a, b, c, d) { var v2 = c * c + d * d, q = Math.hypot(a, b), E = v2 / 2 - 1 / q, L = a * d - b * c; if (E >= -.05) return 99; var A = -1 / (2 * E); return A * (1 + Math.sqrt(Math.max(0, 1 - L * L / A))); }
  function pousse(s) { if (fin) return; var k = 1 + s * S.dv / 100; if (s > 0 && apogee(x, y, vx * k, vy * k) > 2.3) { dernier = 'max'; return; } vx *= k; vy *= k; dernier = s > 0 ? 'plus' : 'moins'; if (!S.joue) note(); }
  function pas(h) { var d = Math.pow(x * x + y * y, -1.5); vx -= x * d * h / 2; vy -= y * d * h / 2; x += vx * h; y += vy * h; d = Math.pow(x * x + y * y, -1.5); vx -= x * d * h / 2; vy -= y * d * h / 2; }
  /* accélération du poids le long de la vitesse */
  function tang() { if (!S.etape) return 2 * S.f; var e = etat(); return -(x * vx + y * vy) / (e.r * e.r * e.r * e.v); }
  depart();

  var sim = Sim({
    etat: S, camera: cam, aria: 'Satellite en orbite autour de la Terre et forces vues à la loupe',
    etapes: ['Freiner en continu', 'Un coup de frein, un coup de moteur'],
    reglages: [
      { type: 'curseur', cle: 'f', nom: 'Frottement <i>f</i>', min: 0, max: .015, pas: .001, dit: function () { return Sim.nb(S.f * 100, 1) + ' % du poids'; }, si: function () { return S.etape === 0; } },
      { type: 'curseur', cle: 'dv', nom: 'Changement de vitesse', min: 1, max: 12, pas: 1, dit: function () { return S.dv + ' %'; }, si: function () { return S.etape === 1; } },
      { type: 'boutons', cle: 'pousse', nom: '', boutons: [['freiner', function () { pousse(-1); }], ['accélérer', function () { pousse(1); }]], si: function () { return S.etape === 1; } },
      { type: 'boutons', cle: 'debut', nom: '', boutons: [['recommencer', depart]] }
    ],
    graphes: [{ titre: 'Énergies au cours du temps', aria: 'Énergies cinétique, potentielle et mécanique' }, { titre: 'Vitesse selon la distance au centre', aria: 'Vitesse en fonction du rayon' }],
    note: 'Le frottement est très exagéré : pour la Station spatiale internationale, il ne vaut qu’un dix-millionième du poids, et elle descend d’environ 0,2 km par jour.',
    change: function (cle) { if (cle === 'etape') { depart(); ext = 1.16; } },
    avance: function (dt) {
      if (fin) { fin += dt; if (fin > 3.5) depart(); return; }
      var h = dt * 1.5, n = Math.max(1, Math.ceil(h / .004)); h /= n; rep += h * n; t += h * n;
      for (var i = 0; i < n; i++) if (S.etape) { var a0 = Math.atan2(y, x); pas(h); var d = Math.atan2(y, x) - a0; th += d < -PI ? d + 2 * PI : d; if (Math.hypot(x, y) < RT + .015) { fin = .01; break; } }
        else { var v = 1 / Math.sqrt(r); r -= 2 * S.f * r / v * h; th += v / r * h; if (r < RT + .015) { fin = .01; break; } }
      if (!S.etape) { x = r * Math.cos(th); y = r * Math.sin(th); } note();
    },
    dit: function () {
      var e = etat(), av = (th - rep) / (2 * PI), b = '<i>v</i> = ' + Sim.nb(e.v, 2) + ' <i>v</i><sub>0</sub>', ec = Math.abs(av) < .02 ? '' : av > 0 ? 'Il a ' + Sim.nb(av, 1) + ' tour d’avance sur son jumeau resté en orbite. ' : 'Il a ' + Sim.nb(-av, 1) + ' tour de retard sur son jumeau resté en orbite. ';
      if (Math.abs(av) >= 1.95) ec = ec.replace('tour ', 'tours '); if (fin) return { badge: 'Chute', couleur: Sim.ROUGE, phrase: 'Le satellite atteint la Terre, plus rapide qu’au départ.' };
      if (!S.etape) return S.f === 0 && r > .999 ? { badge: b, couleur: Sim.BLEU, phrase: 'Sans frottement, le poids reste perpendiculaire à la vitesse : elle ne change pas.' } : { badge: b, couleur: Sim.VERT, phrase: ec + (S.f ? 'Il descend, et le poids l’accélère deux fois plus que le frottement ne le freine.' : 'Le frottement a cessé : il reste sur son orbite plus basse, plus rapide.') };
      if (dernier === 'max') return { badge: b, couleur: Sim.OCRE, phrase: 'Encore un peu et il s’échapperait : freiner d’abord.' };
      if (!dernier) return { badge: b, couleur: Sim.BLEU, phrase: 'Les deux satellites volent ensemble. Pour dépasser l’autre, faut-il freiner ou accélérer ?' };
      var E = e.v * e.v / 2 - 1 / e.r; return { badge: b, couleur: av > 0 ? Sim.VERT : Sim.OCRE, phrase: ec + (E < -.5 ? 'Ralenti, il tombe vers une orbite plus basse et plus courte, qu’il parcourt plus vite.' : 'Lancé plus fort, il monte sur une orbite plus haute et plus longue, qu’il parcourt plus lentement.') };
    },
    dessine: function (P, G) { orbite(P); energies(G[0]); vitesse(G[1]); }
  });

  function orbite(P) {
    P.g.lineCap = 'butt'; var g = P.g, large = P.w > 560, wo = P.w * (large ? .62 : .58), but = S.etape ? Math.max(1.16, Math.min(2.4, 1.08 * apogee(x, y, vx, vy))) : 1.16; ext += (but - ext) * (S.joue ? .05 : 1); var q = Sim.camera({ w: wo, h: P.h }, cam, [[-ext, 0, -ext], [ext, 0, -ext], [-ext, 0, ext], [ext, 0, ext], [0, RT, 0], [0, -RT, 0]], large ? 8 : 2);
    function pt(a, b) { return q(a, 0, b); } var o = pt(0, 0), pr = o[2], i, R = RT * q.ech * 1.0, tr = trace, et = etat();
    function devant(p) { return p[2] < pr; }
    function peint(avant) {
      var c = []; for (i = 0; i <= 90; i++) { var a = i * PI / 45, p = pt(Math.cos(a), Math.sin(a)); if (devant(p) === avant) c.push(p); else { if (c.length > 1) Sim.trait(g, c, 'rgba(107,118,144,.6)', 1.3, [5, 5]); c = []; } } if (c.length > 1) Sim.trait(g, c, 'rgba(107,118,144,.6)', 1.3, [5, 5]);
      for (i = 1; i < tr.length; i++) { var u = pt(tr[i - 1][0], tr[i - 1][1]), v = pt(tr[i][0], tr[i][1]); if (devant(v) === avant) Sim.trait(g, [u, v], 'rgba(115,80,181,' + (.12 + .75 * Math.pow(i / tr.length, 1.6)) + ')', 2.2); }
      var j = pt(Math.cos(rep), Math.sin(rep)); if (devant(j) === avant) { Sim.rond(g, j[0], j[1], 6, '#FCFCFA', Sim.GRIS, 2); Sim.droit(g, 'jumeau', j[0] + (j[0] > o[0] ? 11 : -11), j[1] - 11, Sim.GRIS, j[0] > o[0] ? 'g' : 'd', 14); }
      var s = pt(x, y); if (devant(s) === avant) { var l = .34, e = pt(x + dir()[0] * et.v * l, y + dir()[1] * et.v * l); Sim.fleche(g, s, e, Sim.VIOLET, 3, 12); Sim.texte(g, 'v', e[0] + 10, e[1] - 9, Sim.VIOLET, 'c', 17, true); Sim.rond(g, s[0], s[1], 7.5, Sim.ROSE); }
    }
    peint(false);
    var G = g.createRadialGradient(o[0] - R * .35, o[1] - R * .4, R * .1, o[0], o[1], R); G.addColorStop(0, '#CFE3F2'); G.addColorStop(.6, '#8DB6D6'); G.addColorStop(1, '#5E8DB8'); Sim.rond(g, o[0], o[1], R, G);
    g.save(); g.beginPath(); g.arc(o[0], o[1], R, 0, 7); g.clip(); for (var m = 0; m < 6; m++) { var L = [], a0 = m * PI / 6 + t * .06; for (i = 0; i <= 60; i++) { var b = i * PI / 30, z = q(RT * Math.cos(b) * Math.cos(a0), RT * Math.sin(b), RT * Math.cos(b) * Math.sin(a0)); if (z[2] < pr) L.push(z); else { if (L.length > 1) Sim.trait(g, L, 'rgba(255,255,255,.4)', 1); L = []; } } if (L.length > 1) Sim.trait(g, L, 'rgba(255,255,255,.4)', 1); } g.restore();
    peint(true); loupe(P, large);
  }
  function dir() { if (!S.etape) { var v = 1 / Math.sqrt(r), w = -2 * S.f * r / v, n = Math.hypot(v, w); return [(w * Math.cos(th) - v * Math.sin(th)) / n, (w * Math.sin(th) + v * Math.cos(th)) / n]; } var k = Math.hypot(vx, vy); return [vx / k, vy / k]; }
  function loupe(P, large) {
    var g = P.g, R = Math.min(P.w * (large ? .175 : .2), P.h * .44), X = P.w - R - 6, Y = P.h * .5, e = etat(), a = tang(), s = a * e.r * e.r, f = S.etape ? 0 : S.f, ec = S.etape ? .3 : .03, inc = Sim.borne(Math.asin(Sim.borne(s, -1, 1)) * (S.etape ? 1.2 : 9), -.6, .6), c = Math.cos(inc), n = Math.sin(inc), T = large ? 15 : 12;
    g.save(); g.beginPath(); g.arc(X, Y, R, 0, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); g.clip();
    Sim.trait(g, [[X - R, Y], [X + R, Y]], Sim.GRIS, 1.2, [5, 5]); Sim.trait(g, [[X - R * c, Y - R * n], [X + R * c, Y + R * n]], 'rgba(115,80,181,.45)', 2); Sim.fleche(g, [X, Y], [X, Y + R * .8], Sim.BLEU, 3, 12); Sim.droit(g, 'poids', X - 9, Y + R * .7, Sim.BLEU, 'd', T);
    function le(l, coul, dy, nom, coteTxt) { var ox = X - dy * n, oy = Y + dy * c, x1 = ox + l * c, y1 = oy + l * n; Sim.fleche(g, [ox, oy], [x1, y1], coul, 4, 13); if (nom && Math.abs(l) > 4) Sim.droit(g, nom, ox + 6 * coteTxt, oy - 17 + coteTxt * n * 40, coul, coteTxt > 0 ? 'g' : 'd', T); }
    var u = .78 * R / ec; le(a * u, Sim.OCRE, 0, large ? 'effet du poids' : 'poids', a > 0 ? 1 : -1); if (f) { le(-f * u, Sim.ROUGE, 0, large ? 'frottement' : 'frott.', -1); le((a - f) * u, Sim.VERT, -R * .5, 'bilan', 1); }
    Sim.rond(g, X, Y, 7, Sim.ROSE); g.restore(); Sim.rond(g, X, Y, R, null, Sim.GRIS, 2);
    if (large) Sim.droit(g, 'à la loupe, pente exagérée', X, Y + R + 14 > P.h - 6 ? P.h - 8 : Y + R + 14, Sim.GRIS, 'c', 14);
    if (Math.abs(a * u) < 4) Sim.droit(g, large ? 'poids perpendiculaire à la vitesse' : 'perpendiculaire', X, Y - R * .3, Sim.GRIS, 'c', T - 2);
  }
  function energies(P) {
    var g = P.g, n = hist.length, t1 = Math.max(hist[n - 1][0], hist[0][0] + 12), R = Sim.repere(P, hist[0][0], t1, -2.05, 1.1, [18, 40, 22, 26]); Sim.fleche(g, [R.x0, R.Y(0)], [R.x1 + 10, R.Y(0)], Sim.ENCRE, 1.2, 8); Sim.trait(g, [[R.x0, R.y0], [R.x0, R.y1]], Sim.ENCRE, 1.2); Sim.texte(g, 't', R.x1 + 10, R.Y(0) + 14, Sim.ENCRE, 'c', 16);
    [[function (h) { return h[1]; }, Sim.ROSE, 'E_c'], [function (h) { return h[1] + h[2]; }, Sim.ENCRE, 'E_m'], [function (h) { return h[2]; }, Sim.BLEU, 'E_p']].forEach(function (c) { var p = hist.map(function (h) { return [R.X(h[0]), R.Y(c[0](h))]; }), z = p[n - 1], i = c[0](hist[0]); Sim.trait(g, [[R.x0, R.Y(i)], [R.x1, R.Y(i)]], c[1], .8, [2, 5]); Sim.trait(g, p, c[1], 2.6); Sim.rond(g, z[0], z[1], 5, c[1]); Sim.texte(g, c[2], Math.min(z[0] + 10, P.w - 24), z[1] - (z[0] > R.x1 - 5 ? 0 : 12), c[1], 'g', 16, true); });
  }
  function vitesse(P) {
    var g = P.g, m = S.etape ? 2.3 : 1.25, R = Sim.repere(P, RT - .06, m, .3, 1.6, [22, 26, 32, 40]), e = etat(); Sim.poly(g, [[R.x0, R.y0], [R.X(RT), R.y0], [R.X(RT), R.y1], [R.x0, R.y1]], 'rgba(94,141,184,.3)'); Sim.courbe(g, R, function (r) { return 1 / Math.sqrt(r); }, RT, m, Sim.GRIS, 1.6, [6, 4]);
    var p = hist.slice(-700).map(function (h) { return [R.X(h[3]), R.Y(h[4])]; }); g.save(); g.beginPath(); g.rect(R.x0, 0, P.w, R.y0); g.clip(); Sim.trait(g, p, Sim.VIOLET, 2.4); g.restore();
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 12, R.y0], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 10], Sim.ENCRE, 1.2, 8); Sim.texte(g, 'r', R.x1 + 12, R.y0 + 14, Sim.ENCRE, 'c', 16); Sim.texte(g, 'v', R.x0 - 9, R.y1 - 8, Sim.ENCRE, 'd', 16);
    Sim.trait(g, [[R.X(1), R.y0], [R.X(1), R.Y(1)], [R.x0, R.Y(1)]], 'rgba(107,118,144,.5)', 1, [3, 4]); Sim.texte(g, 'r_0', R.X(1), R.y0 + 14, Sim.GRIS, 'c', 15); Sim.texte(g, 'v_0', R.x0 - 6, R.Y(1), Sim.GRIS, 'd', 15); Sim.droit(g, 'Terre', R.x0 + 2, R.y0 + 15, Sim.BLEU, 'g', 13);
    Sim.droit(g, 'orbites circulaires : v = √(GM/r)', R.x1, R.Y(1.45), Sim.GRIS, 'd', 14); Sim.rond(g, R.X(1), R.Y(1), 5, '#FCFCFA', Sim.GRIS, 2); Sim.rond(g, R.X(e.r), R.Y(e.v), 7, Sim.ROSE);
  }
  sim.maj();
});
