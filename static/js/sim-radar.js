/* sim-radar.js — N antennes en réseau, déphasage ψ entre voisines (fiche-reseaux, S7).  Longueurs en λ.
   Antenne m : cos(ωt - 2πr - mψ)/√r.  À l'infini, déphasage entre voisines φ = 2πa sin θ - ψ.
   Champ = C cos ωt + D sin ωt ; les contributions de chaque antenne sont gardées en table, seul ψ les recombine. */
(function () {
  'use strict'; if (!window.Sim) return;
  var PI = Math.PI, S = { etape: 0, N: 12, psi: 0, a: .5, obs: 0, balaie: false }, wt = 0, sens = 1;
  var tab = null, champ = null, tampon = document.createElement('canvas'), ctx = tampon.getContext('2d'), img;
  function psi() { return S.etape === 0 ? 0 : S.psi * PI / 180; }
  function ordres() { var s0 = psi() / (2 * PI * S.a), r = []; for (var p = -6; p <= 6; p++) { var s = s0 + p / S.a; if (Math.abs(s) <= 1) r.push(Math.asin(s)); } return r; }
  function vise() { var s = psi() / (2 * PI * S.a); return Math.abs(s) <= 1 ? Math.asin(s) : null; }
  function inten(th) { var f = (2 * PI * S.a * Math.sin(th) - psi()) / 2, s = Math.sin(f); return Math.abs(s) < 1e-6 ? S.N * S.N : Math.pow(Math.sin(S.N * f) / s, 2); }
  function deg(x) { return Sim.nb(x * 180 / PI, 0) + '°'; }
  function angle(R, x) { S.obs = Sim.borne(R.x(x), -89, 89); }

  var R1, vue;
  var sim = Sim({
    etat: S, aria: 'Onde émise par des antennes alignées, vue de dessus',
    etapes: ['Antennes en phase', 'Viser avec un déphasage', 'Antennes trop écartées'],
    tire: function (x, y) { if (vue) S.obs = Sim.borne(Math.atan2(x - vue.x, Math.max(1, vue.y - y)) * 180 / PI, -89, 89); },
    reglages: [
      { type: 'curseur', cle: 'N', nom: 'Nombre d’antennes <i>N</i>', min: 1, max: 40, pas: 1, dit: function () { return S.N; } },
      { type: 'curseur', cle: 'psi', nom: 'Déphasage <i>ψ</i> entre voisines', min: -180, max: 180, pas: 1, dit: function () { return Sim.nb(S.psi, 0) + '°'; }, si: function () { return S.etape > 0; } },
      { type: 'curseur', cle: 'a', nom: 'Écartement <i>a</i>', min: .3, max: 2.5, pas: .05, dit: function () { return Sim.nb(S.a, 2) + ' <i>λ</i>'; }, si: function () { return S.etape === 2; } },
      { type: 'bascule', cle: 'balaie', nom: 'balayage automatique', si: function () { return S.etape > 0; } }
    ],
    graphes: [
      { titre: 'Intensité reçue au loin selon la direction', aria: 'Intensité en fonction de l’angle', curseur: 'ew-resize', tire: function (x) { angle(R1, x); } },
      { titre: 'Somme des ondes dans la direction choisie', aria: 'Construction de Fresnel : un vecteur par antenne' }
    ],
    note: 'La direction violette se choisit sur la vue ou sur le premier graphe. Le radar de l’exercice a 40 antennes écartées de <i>λ</i>/2.',
    change: function (cle) {
      if (cle === 'etape') { S.a = S.etape === 2 ? 2 : .5; S.psi = S.etape ? 90 : 0; S.balaie = false; S.obs = S.etape === 2 ? 0 : S.etape ? 30 : 0; if (S.etape === 2) S.N = Math.min(S.N, 12); }
      if (cle === 'N' && S.N * S.a > 48) S.a = Math.floor(48 / S.N * 20) / 20; if (cle === 'a' && S.N * S.a > 48) S.N = Math.floor(48 / S.a);
      if (cle === 'psi') S.balaie = false; if (cle === 'N' || cle === 'a' || cle === 'etape') tab = null; champ = null;
    },
    avance: function (dt) {
      wt = (wt + 2 * PI * .55 * dt) % (2 * PI);
      if (S.balaie && S.etape) { S.psi += sens * 40 * dt; var m = S.a <= .5 ? 160 : 180; if (Math.abs(S.psi) > m) { S.psi = sens * m; sens = -sens; } champ = null; var o = vise(); if (o !== null) S.obs = o * 180 / PI; requestAnimationFrame(function () { document.querySelectorAll('#sim input')[1].value = S.psi; document.querySelectorAll('#sim output')[1].textContent = Sim.nb(S.psi, 0) + '°'; }); }
    },
    dit: function () {
      var o = ordres(), v = vise();
      if (S.N === 1) return { badge: 'Une antenne', couleur: Sim.BLEU, phrase: 'Seule, une antenne émet dans toutes les directions.' };
      if (o.length > 1) return { badge: o.length + ' faisceaux', couleur: Sim.ROUGE, phrase: 'D’autres directions mettent aussi les antennes en phase, avec un décalage d’un nombre entier de longueurs d’onde. Un écho pourrait venir de n’importe laquelle.' };
      if (S.etape === 0) return { badge: 'Un faisceau', couleur: Sim.VERT, phrase: 'Droit devant, toutes les ondes arrivent en phase. Plus il y a d’antennes, plus le faisceau est fin.' };
      return { badge: v === null ? 'Aucun faisceau' : '<i>θ</i><sub>0</sub> = ' + deg(v), couleur: v === null ? Sim.ROUGE : Sim.VERT, phrase: 'Chaque antenne émet un peu après sa voisine : le front d’onde s’incline et le faisceau part de côté, sans que rien ne bouge.' };
    },
    dessine: function (P, G) { scene(P); lobes(G[0]); fresnel(G[1]); }
  });

  function table(P) {
    var L = P.w < 520 ? 34 : 60, c = P.w < 520 ? 210 : 330, l = Math.round(c * P.h / P.w); tab = { L: L, c: c, l: l, w: P.w, h: P.h, co: [], si: [] };
    var pas = L / c; for (var n = 0; n < S.N; n++) { var xn = (n - (S.N - 1) / 2) * S.a, C = new Float32Array(c * l), D = new Float32Array(c * l), i = 0;
      for (var y = 0; y < l; y++) for (var x = 0; x < c; x++, i++) { var r = Math.hypot((x + .5 - c / 2) * pas - xn, (l - y - .5) * pas - 1), q = 1 / Math.sqrt(r + .35); C[i] = Math.cos(2 * PI * r) * q; D[i] = Math.sin(2 * PI * r) * q; }
      tab.co.push(C); tab.si.push(D); }
    tampon.width = c; tampon.height = l; img = ctx.createImageData(c, l); champ = null;
  }
  function combine() {
    var M = tab.c * tab.l, C = new Float32Array(M), D = new Float32Array(M); for (var n = 0; n < S.N; n++) { var f = (n - (S.N - 1) / 2) * psi(), a = Math.cos(f), b = Math.sin(f), co = tab.co[n], si = tab.si[n]; for (var i = 0; i < M; i++) { C[i] += co[i] * a - si[i] * b; D[i] += si[i] * a + co[i] * b; } }
    champ = { C: C, D: D };
  }
  function scene(P) {
    var g = P.g; if (!tab || tab.w !== P.w || tab.h !== P.h) table(P); if (!champ) combine();
    var ref = 1.15 * Math.sqrt(S.N) * Math.sqrt(S.N) / Math.sqrt(9 + S.N * S.a * .6), a = Math.cos(wt) / ref, b = Math.sin(wt) / ref, d = img.data, C = champ.C, D = champ.D, M = C.length; if (S.N === 1) { a *= .8; b *= .8; }
    for (var i = 0, j = 0; i < M; i++, j += 4) { var v = C[i] * a + D[i] * b; if (v > 0) { d[j] = 225; d[j + 1] = 29; d[j + 2] = 72; } else { d[j] = 20; d[j + 1] = 133; d[j + 2] = 140; v = -v; } d[j + 3] = v >= 1 ? 225 : 225 * v; }
    ctx.putImageData(img, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(tampon, 0, 0, P.w, P.h);
    /* les bords s'estompent dans le papier */
    var k = P.w / tab.L, X = P.w / 2, Y = P.h - k; vue = { x: X, y: Y }; g.globalCompositeOperation = 'destination-out';
    [[0, 0, 40, 0], [P.w, 0, P.w - 40, 0], [0, 0, 0, 34]].forEach(function (q) { var G = g.createLinearGradient(q[0], q[1], q[2], q[3]); G.addColorStop(0, 'rgba(0,0,0,1)'); G.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = G; g.fillRect(0, 0, P.w, P.h); }); g.globalCompositeOperation = 'source-over';
    function rayon(th, c, ep, ti) { var l = P.h * 1.3, e = [X + Math.sin(th) * l, Y - Math.cos(th) * l], t = Math.min(1, (Y - 22) / Math.max(1, Y - e[1]), (P.w / 2 - 26) / Math.max(1, Math.abs(e[0] - X))); e = [X + (e[0] - X) * t, Y - (Y - e[1]) * t]; Sim.trait(g, [[X, Y], e], c, ep, ti); return e; }
    if (S.N > 1) ordres().forEach(function (th) { rayon(th, 'rgba(38,49,77,.55)', 1.4, [7, 6]); });
    var v0 = vise(); if (v0 !== null && S.N > 1 && S.etape) { var e = rayon(v0, 'rgba(38,49,77,.01)', 1); Sim.texte(g, 'θ_0', e[0] + (e[0] > X ? -30 : 30), e[1] + 14, Sim.ENCRE, 'c', 18, true); }
    var ob = rayon(S.obs * PI / 180, Sim.VIOLET, 2.2); Sim.rond(g, ob[0], ob[1], 6, Sim.VIOLET);
    Sim.trait(g, [[X - S.N * S.a * k / 2 - 6, Y + 7], [X + S.N * S.a * k / 2 + 6, Y + 7]], Sim.ENCRE, 2);
    for (var n = 0; n < S.N; n++) { var x = X + (n - (S.N - 1) / 2) * S.a * k; Sim.rond(g, x, Y, Math.min(4.5, Math.max(2, S.a * k * .36)), Sim.ENCRE); }
  }
  function lobes(P) {
    var g = P.g, m = S.N * S.N, R = R1 = Sim.repere(P, -90, 90, 0, m, [24, 24, 32, 44]), p = [], i; for (i = 0; i <= 900; i++) { var t = -90 + 180 * i / 900; p.push([R.X(t), R.Y(inten(t * PI / 180))]); }
    Sim.poly(g, p.concat([[R.x1, R.y0], [R.x0, R.y0]]), 'rgba(225,29,72,.12)'); Sim.trait(g, p, Sim.ROSE, 2.2);
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 12, R.y0], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 12], Sim.ENCRE, 1.2, 8); Sim.texte(g, 'θ', R.x1 + 12, R.y0 + 14, Sim.ENCRE, 'c', 16);
    [-60, -30, 0, 30, 60].forEach(function (t) { Sim.trait(g, [[R.X(t), R.y0 - 3], [R.X(t), R.y0 + 3]], Sim.ENCRE, 1); Sim.droit(g, Sim.nb(t, 0) + '°', R.X(t), R.y0 + 15, Sim.GRIS, 'c', 13); });
    if (S.N > 1) { Sim.trait(g, [[R.x0, R.Y(m)], [R.x1, R.Y(m)]], 'rgba(107,118,144,.4)', 1, [3, 4]); Sim.droit(g, 'N² I₁', R.x0 - 5, R.Y(m), Sim.GRIS, 'd', 13); }
    if (S.N > 1) Sim.trait(g, [[R.x0, R.Y(1)], [R.x1, R.Y(1)]], Sim.OCRE, 1.3, [5, 4]); if (S.N > 1 && S.N < 14) Sim.droit(g, 'une seule antenne', R.x1, R.Y(1) - (S.N < 5 ? 10 : 11), Sim.OCRE, 'd', 13);
    var x = R.X(S.obs); Sim.trait(g, [[x, R.y1], [x, R.y0]], 'rgba(115,80,181,.55)', 1.4); Sim.rond(g, x, R.Y(inten(S.obs * PI / 180)), 6.5, Sim.VIOLET);
  }
  function fresnel(P) {
    var g = P.g, f = 2 * PI * S.a * Math.sin(S.obs * PI / 180) - psi(), u = (P.w - 56) / Math.max(S.N, 6), p = [[0, 0]], n; for (n = 0; n < S.N; n++) { var q = p[n]; p.push([q[0] + u * Math.cos(n * f), q[1] - u * Math.sin(n * f)]); }
    var xs = p.map(function (e) { return e[0]; }), ys = p.map(function (e) { return e[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), z = Math.min(1, (P.h - 64) / Math.max(1, y1 - y0));
    p = p.map(function (e) { return [P.w / 2 + z * (e[0] - (x0 + x1) / 2), P.h / 2 + 4 + z * (e[1] - (y0 + y1) / 2)]; });
    if (S.N > 1) { g.globalAlpha = .32; Sim.fleche(g, p[0], p[S.N], Sim.ROSE, 10, 24); g.globalAlpha = 1; }
    for (n = 0; n < S.N; n++) Sim.fleche(g, p[n], p[n + 1], 'hsl(' + (215 + 50 * n / S.N) + ',55%,50%)', 2.2, 9);
    Sim.rond(g, p[0][0], p[0][1], 3.5, Sim.ENCRE);
    var d = f * 180 / PI; d = ((d + 180) % 360 + 360) % 360 - 180; Sim.droit(g, 'θ = ' + Sim.nb(S.obs, 0) + '°,  φ = ' + Sim.nb(d, 0) + '° d’une antenne à la suivante', P.w / 2, 11, Sim.VIOLET, 'c', 14);
    Sim.droit(g, 'intensité : ' + Sim.nb(inten(S.obs * PI / 180), inten(S.obs * PI / 180) < 10 ? 1 : 0) + ' fois celle d’une antenne', P.w / 2, P.h - 10, Sim.ROSE, 'c', 14);
  }
  sim.maj();
})();
