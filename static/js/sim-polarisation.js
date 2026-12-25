/* sim-polarisation.js — états de polarisation, polariseurs (fiche-ondes, S4, S5, S6).
   Onde selon z (vers la droite), y vers le haut, x vers le fond.  E = Re[A exp i(ωt - kz)], A = (Ax, Ay) complexe : [axr, axi, ayr, ayi]. */
window.Sim && Sim.page('polarisation', function () {
  'use strict';
  var PI = Math.PI, RAD = PI / 180, S = { etape: 0, d: 90, rho: 1, comp: true, B: false, src: 'B', lame: false, th: 60, N: 3, al: 90 }, wt = 0, LX = 2.7, k = 2 * PI / 1.35;
  var cam = { lacet: -.5, tangage: .3, min: -.1, max: 1.3, limite: 1.3, foc: 11 };
  var MES = { A: [.59, .97, .88, .41, .03, .12], B: [.5, .5, .49, .5, .51, .5] };
  /* lumière naturelle : amplitudes et phases qui dérivent au hasard, transportées par l'onde */
  var ALEA = [[.9, .3], [1.7, 2.1], [2.6, 4.4], [3.3, 1.2], [1.2, 5.6]];
  function bruit(s, j) { var r = 0; for (var i = 0; i < 5; i++) r += Math.cos(ALEA[i][0] * (1 + .13 * j) * s + ALEA[i][1] * (j + 1.7) * 1.9); return r / Math.sqrt(10); }
  function source(X) {
    if (S.etape === 0) return [1, 0, S.rho * Math.cos(S.d * RAD), -S.rho * Math.sin(S.d * RAD)];
    if (S.etape === 2) return [1, 0, 0, 0];
    if (S.src === 'A') return [Math.cos(40 * RAD), 0, Math.sin(40 * RAD), 0];
    if (S.src === 'B') return [Math.SQRT1_2, 0, 0, -Math.SQRT1_2];
    var s = X - wt / k; return [0, 1, 2, 3].map(function (j) { return bruit(s, j); });
  }
  function retarde(a) { return [a[0], a[1], a[3], -a[2]]; }
  function projette(a, t) { var c = Math.cos(t), s = Math.sin(t), r = a[0] * c + a[2] * s, i = a[1] * c + a[3] * s; return [r * c, i * c, r * s, i * s]; }
  function champ(a, X) { var p = wt - k * X, c = Math.cos(p), s = Math.sin(p); return [a[0] * c - a[1] * s, a[2] * c - a[3] * s]; }
  function inten(t) { if (S.src === 'N') return .5; var a = source(0); if (S.lame) a = retarde(a); a = projette(a, t * RAD); return a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3]; }
  function T(N) { return Math.pow(Math.cos(S.al * RAD / N), 2 * N); }
  function pc(x) { return x < .995 && x > .9 ? Sim.nb(100 * x, 1) + ' %' : Sim.nb(100 * x, 0) + ' %'; }

  var R2;
  var sim = Sim({
    etat: S, camera: cam, aria: 'Champ électrique d’une onde lumineuse en perspective',
    etapes: ['Deux ondes décalées', 'Un polariseur', 'Une suite de polariseurs'],
    reglages: [
      { type: 'curseur', cle: 'd', nom: 'Retard de <i>E<sub>y</sub></i> sur <i>E<sub>x</sub></i>', min: -180, max: 180, pas: 5, dit: function () { return Sim.nb(S.d, 0) + '°'; }, si: function () { return S.etape === 0; } },
      { type: 'curseur', cle: 'rho', nom: 'Amplitude de <i>E<sub>y</sub></i>', min: 0, max: 1, pas: .05, dit: function () { return Sim.nb(S.rho, 2) + ' <i>E</i><sub>0</sub>'; }, si: function () { return S.etape === 0; } },
      { type: 'bascule', cle: 'comp', nom: 'les deux ondes', si: function () { return S.etape === 0; } },
      { type: 'bascule', cle: 'B', nom: 'champ <i>B</i>', si: function () { return S.etape === 0; } },
      { type: 'choix', cle: 'src', nom: 'Lumière', options: [['A', 'faisceau A'], ['B', 'faisceau B'], ['N', 'naturelle']], si: function () { return S.etape === 1; } },
      { type: 'bascule', cle: 'lame', nom: 'lame quart d’onde', si: function () { return S.etape === 1; } },
      { type: 'curseur', cle: 'th', nom: 'Angle du polariseur <i>θ</i>', min: 0, max: 180, pas: 1, dit: function () { return Sim.nb(S.th, 0) + '°'; }, si: function () { return S.etape === 1; } },
      { type: 'curseur', cle: 'N', nom: 'Nombre de polariseurs <i>N</i>', min: 1, max: 40, pas: 1, dit: function () { return S.N; }, si: function () { return S.etape === 2; } },
      { type: 'curseur', cle: 'al', nom: 'Rotation totale <i>α</i>', min: 0, max: 90, pas: 1, dit: function () { return Sim.nb(S.al, 0) + '°'; }, si: function () { return S.etape === 2; } }
    ],
    graphes: [
      { titre: function () { return S.etape === 2 ? 'Les projections successives, vues de face' : 'Le champ vu de face, l’onde vient vers nous'; }, aria: 'Champ électrique dans un plan perpendiculaire à la propagation' },
      { titre: function () { return ['Puissance reçue au cours du temps', 'Tension de la photodiode : glisser l’angle', 'Lumière transmise : glisser <i>N</i>'][S.etape]; }, aria: 'Puissance ou intensité', curseur: 'ew-resize', libre: function () { return S.etape === 0; },
        tire: function (x) { if (S.etape === 1) S.th = Math.round(Sim.borne(R2.x(x), 0, 180)); if (S.etape === 2) S.N = Math.round(Sim.borne(R2.x(x), 1, 40)); } }
    ],
    note: 'La vue se tourne à la souris ou au doigt.',
    avance: function (dt) { wt += 2.3 * dt; },
    dit: function () {
      if (S.etape === 0) {
        var ad = Math.abs(S.d), sens = S.d > 0 ? 'gauche' : 'droite';
        if (S.rho < .03 || ad < 3 || ad > 177) return { badge: 'Rectiligne', couleur: Sim.OCRE, phrase: S.rho < .03 ? 'Une seule onde : le champ oscille selon <i>x</i>, et la puissance arrive par à-coups.' : 'Les deux ondes passent par zéro ensemble : le champ garde la même direction, et la puissance arrive par à-coups.' };
        if (ad === 90 && S.rho > .97) return { badge: 'Circulaire ' + sens, couleur: Sim.VERT, phrase: 'Quand une onde s’annule, l’autre est maximale. Le champ tourne sans changer de longueur : la puissance est la même à chaque instant.' };
        return { badge: 'Elliptique ' + sens, couleur: Sim.BLEU, phrase: 'Le champ tourne en s’allongeant et en se raccourcissant : sa pointe décrit une ellipse.' };
      }
      if (S.etape === 1) {
        var b = '<i>u</i> = ' + Sim.nb(inten(S.th), 2) + ' V';
        if (S.src === 'A') return { badge: b, couleur: Sim.OCRE, phrase: S.lame ? 'La lame retarde une composante : le champ décrit maintenant une ellipse, et aucune orientation ne l’éteint.' : 'Le polariseur garde la projection du champ sur sa direction. À 130°, il ne reste rien : le faisceau est rectiligne, à 40°.' };
        if (S.src === 'B') return S.lame ? { badge: b, couleur: Sim.VERT, phrase: 'Le retard ajouté par la lame met les deux composantes en opposition : le champ devient rectiligne, et le polariseur peut l’éteindre. Le faisceau B était circulaire.' } : { badge: b, couleur: Sim.BLEU, phrase: 'Toutes les directions se valent : la moitié de la lumière passe, quel que soit l’angle. Une lumière naturelle donnerait la même courbe.' };
        return { badge: b, couleur: Sim.BLEU, phrase: S.lame ? 'Le déphasage entre composantes change sans cesse au hasard : le décaler d’un quart de période le laisse au hasard, et rien ne change.' : 'Le champ change de forme au hasard, bien plus vite que la photodiode ne répond : en moyenne, la moitié passe à tout angle.' };
      }
      var t = T(S.N); return { badge: pc(t) + ' transmis', couleur: t > .9 ? Sim.VERT : t < .01 ? Sim.ROUGE : Sim.BLEU, phrase: t < .01 ? 'Un seul polariseur à 90° arrête tout. En ajouter d’autres avant lui fait réapparaître la lumière.' : S.N === 1 ? 'Un seul polariseur ne garde que la projection du champ sur sa direction.' : 'Chaque polariseur tourne le champ de ' + Sim.nb(S.al / S.N, 1) + '° et n’en garde que la projection. Plus l’angle est petit, plus la perte l’est, et elle diminue comme son carré.' };
    },
    dessine: function (P, G) { scene(P); face(G[0]); graphe(G[1]); }
  });

  function onde(g, q, f, x0, x1, h, coul, ep, voile, ray) { var n = Math.max(2, Math.round((x1 - x0) * 62)), X = [], Y = [], D = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, e = f(x); X.push(x); Y.push(h * e[1]); D.push(h * e[0]); } Sim.ruban(g, q, X, Y, D, coul, ep, voile, ray); }
  function disque(g, q, x, r, t, c, al, barres) {
    var p = []; for (var i = 0; i < 48; i++) p.push(q(x, r * Math.sin(i * PI / 24), r * Math.cos(i * PI / 24))); Sim.poly(g, p, 'rgba(' + c + ',' + al + ')', 'rgba(' + c + ',.6)', 1.2); if (t === null) return;
    var u = [Math.cos(t), Math.sin(t)]; for (var j = -barres; j <= barres; j++) { var o = j / (barres + 1) * r, l = Math.sqrt(r * r - o * o); Sim.trait(g, [q(x, o * u[0] + l * u[1], -o * u[1] + l * u[0]), q(x, o * u[0] - l * u[1], -o * u[1] - l * u[0])], 'rgba(' + c + ',' + (j ? .35 : .95) + ')', j ? 1 : 2.2); }
  }
  function scene(P) {
    var g = P.g, h = S.etape === 0 ? .6 : .68, q = Sim.camera(P, cam, [[-LX, -.8, 0], [LX, -.8, 0], [-LX, .85, 0], [LX, .85, 0], [LX, 0, -.8], [-LX, 0, .8]], 16), E = [], droite = cam.lacet < 0;
    function bout() { Sim.fleche(g, q(LX, 0, 0), q(LX + .28, 0, 0), Sim.ENCRE, 1.3, 9); var e = q(LX + .3, 0, 0); Sim.texte(g, 'z', e[0] + 6, e[1] + 12, Sim.ENCRE, 'c', 16); }
    function axe(a, b) { Sim.trait(g, [q(a, 0, 0), q(b, 0, 0)], Sim.ENCRE, 1.1); }
    function triedre() { var o = q(-LX, 0, 0), x = q(-LX, 0, .72), y = q(-LX, .72, 0); Sim.fleche(g, o, x, Sim.GRIS, 1.3, 8); Sim.fleche(g, o, y, Sim.GRIS, 1.3, 8); Sim.texte(g, 'x', x[0] - 7, x[1] - 9, Sim.GRIS, 'c', 16); Sim.texte(g, 'y', y[0], y[1] - 12, Sim.GRIS, 'c', 16); }
    function rose(a, b, amp, f) { E.push(function () { axe(a, b); if (amp > .004) onde(g, q, f, a, b, h, Sim.ROSE, 3, '225,29,72', 7); }); }
    E.push(triedre);
    if (S.etape === 0) {
      var a = source(0); E.push(function () {
        axe(-LX, LX);
        if (S.comp) { onde(g, q, function (x) { return [champ(a, x)[0], 0]; }, -LX, LX, h, Sim.OCRE, 1.7, '184,110,12'); onde(g, q, function (x) { return [0, champ(a, x)[1]]; }, -LX, LX, h, Sim.SARCELLE, 1.7, '20,133,140'); }
        if (S.B) onde(g, q, function (x) { var e = champ(a, x); return [-e[1], e[0]]; }, -LX, LX, h * .8, Sim.BLEU, 2.4, '42,107,196');
        onde(g, q, function (x) { return champ(a, x); }, -LX, LX, h, Sim.ROSE, 3.2, S.comp || S.B ? null : '225,29,72', S.comp || S.B ? 0 : 7);
      });
      E.push(function () {
        var c = [-1, 1, 1, -1].map(function (y, i) { return q(LX, .78 * y, i < 2 ? -.78 : .78); }), p = []; Sim.poly(g, c, 'rgba(120,140,178,.10)', 'rgba(120,140,178,.55)', 1.2);
        for (var i = 0; i <= 72; i++) { var t = i * PI / 36, x = Math.cos(t), y = S.rho * Math.cos(t - S.d * RAD); p.push(q(LX, h * y, h * x)); } Sim.trait(g, p, 'rgba(225,29,72,.55)', 1.6, [4, 4]);
        var e = champ(a, LX); Sim.fleche(g, q(LX, 0, 0), q(LX, h * e[1], h * e[0]), Sim.ROSE, 3, 12); bout();
      });
    } else if (S.etape === 1) {
      var xl = -.95, xp = .75, t = S.th * RAD, I = inten(S.th); rose(-LX, S.lame ? xl : xp, 1, function (x) { return champ(source(x), x); });
      if (S.lame) { E.push(function () { disque(g, q, xl, .82, null, '184,110,12', .16); var e = q(xl, .82, 0); Sim.droit(g, 'lame', e[0], e[1] - 11, Sim.OCRE, 'c', 15); }); rose(xl, xp, 1, function (x) { return champ(retarde(source(x)), x); }); }
      E.push(function () { disque(g, q, xp, .82, t, '38,49,77', .10, 3); var e = q(xp, .82, 0); Sim.droit(g, 'polariseur', e[0], e[1] - 11, Sim.ENCRE, 'c', 15); });
      rose(xp, LX, I, function (x) { var a = source(x); return champ(projette(S.lame ? retarde(a) : a, t), x); }); E.push(bout);
    } else {
      var N = S.N, x0 = N === 1 ? 0 : -1.75, x1 = N === 1 ? 0 : 1.75, prec = -LX;
      for (var n = 0; n <= N; n++) (function (n) {
        var x = n < N ? x0 + (N > 1 ? (x1 - x0) * n / (N - 1) : 0) : LX, an = n * S.al * RAD / N, am = Math.pow(Math.cos(S.al * RAD / N), n), p = prec; rose(p, x, am, function (z) { var e = am * Math.cos(wt - k * z); return [e * Math.cos(an), e * Math.sin(an)]; });
        if (n < N) E.push(function () { disque(g, q, x, .78, an + S.al * RAD / N, '38,49,77', Math.min(.10, .5 / N), N < 7 ? 2 : 0); }); prec = x;
      })(n);
      E.push(bout);
    }
    if (droite) E.reverse(); E.forEach(function (f) { f(); });
    if (S.etape === 0) { var L = [['E', Sim.ROSE]]; if (S.comp) L.push(['E_x', Sim.OCRE], ['E_y', Sim.SARCELLE]); if (S.B) L.push(['cB', Sim.BLEU]); L.forEach(function (l, i) { Sim.trait(g, [[8 + 52 * i, 13], [24 + 52 * i, 13]], l[1], 3); Sim.texte(g, l[0], 29 + 52 * i, 12, l[1], 'g', 16); }); }
  }
  function face(P) {
    var g = P.g, m = S.etape === 0 ? 1.45 : 1.18, u = (P.h / 2 - 8) / m, X = P.w / 2, Y = P.h / 2 + 2; function p(e) { return [X + u * e[0], Y - u * e[1]]; }
    Sim.fleche(g, p([-m * .98, 0]), p([m * 1.05, 0]), Sim.GRIS, 1, 7); Sim.fleche(g, p([0, -m * .95]), p([0, m * .95]), Sim.GRIS, 1, 7); Sim.texte(g, 'x', p([m * 1.05, 0])[0] + 11, Y + 2, Sim.GRIS, 'c', 16); Sim.texte(g, 'y', X + 12, p([0, m * .93])[1] + 3, Sim.GRIS, 'c', 16);
    function trace(a, c, ep, ti) { var q = []; for (var i = 0; i <= 90; i++) { var t = i * PI / 45, o = Math.cos(t), s = Math.sin(t); q.push(p([a[0] * o - a[1] * s, a[2] * o - a[3] * s])); } Sim.trait(g, q, c, ep, ti); }
    if (S.etape === 0) {
      var a = source(0), e = champ(a, LX); trace(a, 'rgba(225,29,72,.5)', 1.8, [5, 4]); Sim.trait(g, [p([e[0], 0]), p(e), p([0, e[1]])], 'rgba(107,118,144,.6)', 1, [3, 4]);
      Sim.fleche(g, [X, Y], p([e[0], 0]), Sim.OCRE, 2.4, 9); Sim.fleche(g, [X, Y], p([0, e[1]]), Sim.SARCELLE, 2.4, 9); if (S.B) Sim.fleche(g, [X, Y], p([-e[1] * .8, e[0] * .8]), Sim.BLEU, 2.6, 11); Sim.fleche(g, [X, Y], p(e), Sim.ROSE, 3.4, 13); return;
    }
    if (S.etape === 1) {
      var t = S.th * RAD, xp = .75, b = source(xp); if (S.lame) b = retarde(b); if (S.src !== 'N') trace(b, 'rgba(225,29,72,.45)', 1.8, [5, 4]); else { var q = []; for (var i = 0; i < 160; i++) { var w0 = wt; wt = w0 - i * .1; var z = source(xp); if (S.lame) z = retarde(z); q.push(p(champ(z, xp))); wt = w0; } Sim.trait(g, q, 'rgba(225,29,72,.35)', 1.6); }
      var ax = [Math.cos(t), Math.sin(t)]; Sim.trait(g, [p([-1.12 * ax[0], -1.12 * ax[1]]), p([1.12 * ax[0], 1.12 * ax[1]])], Sim.ENCRE, 2.2); g.beginPath(); g.arc(X, Y, u * .3, -t, 0); g.strokeStyle = Sim.ENCRE; g.lineWidth = 1; g.stroke(); Sim.texte(g, 'θ', X + u * .42 * Math.cos(t / 2), Y - u * .42 * Math.sin(t / 2), Sim.ENCRE, 'c', 16);
      var f = champ(b, xp), pr = f[0] * ax[0] + f[1] * ax[1], fp = [pr * ax[0], pr * ax[1]]; Sim.trait(g, [p(f), p(fp)], Sim.GRIS, 1.2, [3, 4]); Sim.fleche(g, [X, Y], p(f), 'rgba(225,29,72,.6)', 2.4, 11); Sim.fleche(g, [X, Y], p(fp), Sim.ROSE, 4, 13); return;
    }
    var N = S.N, d = S.al * RAD / N, c = Math.cos(d), pts = [[1, 0]], n; Y = P.h - 34; X = Math.max(40, P.w / 2 - (P.h - 60) / 2); u = P.h - 66; g.clearRect(0, 0, P.w, P.h);
    Sim.fleche(g, [X - 14, Y], [X + u + 28, Y], Sim.GRIS, 1, 7); Sim.fleche(g, [X, Y + 14], [X, Y - u - 24], Sim.GRIS, 1, 7); Sim.texte(g, 'x', X + u + 30, Y + 14, Sim.GRIS, 'c', 16); Sim.texte(g, 'y', X - 13, Y - u - 18, Sim.GRIS, 'c', 16);
    var arc = []; for (n = 0; n <= 40; n++) arc.push([X + u * Math.cos(n * PI / 80), Y - u * Math.sin(n * PI / 80)]); Sim.trait(g, arc, 'rgba(107,118,144,.5)', 1, [3, 4]);
    for (n = 1; n <= N; n++) { var r = Math.pow(c, n); pts.push([r * Math.cos(n * d), r * Math.sin(n * d)]); }
    for (n = 0; n <= N; n++) { var al = N > 14 && n && n < N ? .25 : n === N ? 1 : .55; Sim.fleche(g, [X, Y], p(pts[n]), 'rgba(225,29,72,' + al + ')', n === N ? 3.6 : 1.8, n === N ? 13 : 8); if (n) Sim.trait(g, [p(pts[n - 1]), p(pts[n])], Sim.ENCRE, 1.3, N > 14 ? [] : [3, 3]); }
    if (T(N) < .001) { Sim.rond(g, X, Y, 5, Sim.ROSE); Sim.droit(g, 'projection nulle', X + 12, Y - 16, Sim.ROSE, 'g', 15); }
  }
  function graphe(P) {
    var g = P.g, R, i;
    if (S.etape === 0) {
      R = R2 = Sim.repere(P, 0, 4 * PI, 0, 2.05, [26, 24, 30, 34]); var a = source(0), f = function (j) { return function (t) { var e = j === 0 ? Math.cos(t) : S.rho * Math.cos(t - S.d * RAD); return e * e; }; }, m = (1 + S.rho * S.rho) / 2;
      Sim.courbe(g, R, f(0), 0, 4 * PI, Sim.OCRE, 1.8, [6, 4]); Sim.courbe(g, R, f(1), 0, 4 * PI, Sim.SARCELLE, 1.8, [2, 4]); var p = []; for (i = 0; i <= 200; i++) { var t = i * PI / 50; p.push([R.X(t), R.Y(f(0)(t) + f(1)(t))]); } Sim.poly(g, p.concat([[R.x1, R.y0], [R.x0, R.y0]]), 'rgba(225,29,72,.12)'); Sim.trait(g, p, Sim.ROSE, 2.8);
      Sim.trait(g, [[R.x0, R.Y(m)], [R.x1, R.Y(m)]], Sim.GRIS, 1, [3, 4]); Sim.droit(g, 'moyenne', R.x1, R.Y(m) - 11, Sim.GRIS, 'd', 13); var c = ((wt - k * LX) % (4 * PI) + 4 * PI) % (4 * PI); Sim.rond(g, R.X(c), R.Y(f(0)(c) + f(1)(c)), 6.5, Sim.ROSE);
      Sim.fleche(g, [R.x0, R.y0], [R.x1 + 14, R.y0], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 14], Sim.ENCRE, 1.2, 8); Sim.texte(g, 't', R.x1 + 14, R.y0 + 14, Sim.ENCRE, 'c', 16); Sim.texte(g, 'Π', R.x0 - 9, R.y1 - 10, Sim.ENCRE, 'd', 16);
      Sim.droit(g, 'somme', R.x0 + 14, R.y1 - 12, Sim.ROSE, 'g', 14); Sim.droit(g, 'onde selon x', R.x0 + 66, R.y1 - 12, Sim.OCRE, 'g', 14); Sim.droit(g, 'onde selon y', R.x0 + 156, R.y1 - 12, Sim.SARCELLE, 'g', 14); return;
    }
    if (S.etape === 1) {
      R = R2 = Sim.repere(P, 0, 180, 0, 1.05, [24, 26, 32, 44]); Sim.courbe(g, R, inten, 0, 180, Sim.ROSE, 2.6); [0, 30, 60, 90, 120, 150, 180].forEach(function (t) { Sim.trait(g, [[R.X(t), R.y0 - 3], [R.X(t), R.y0 + 3]], Sim.ENCRE, 1); Sim.droit(g, t + '°', R.X(t), R.y0 + 15, Sim.GRIS, 'c', 13); });
      [.5, 1].forEach(function (u) { Sim.trait(g, [[R.x0, R.Y(u)], [R.x1, R.Y(u)]], 'rgba(107,118,144,.3)', 1, [3, 4]); Sim.droit(g, Sim.nb(u, 1) + ' V', R.x0 - 6, R.Y(u), Sim.GRIS, 'd', 13); });
      if (!S.lame && MES[S.src]) { MES[S.src].forEach(function (u, j) { var x = R.X(30 * j), y = R.Y(u); Sim.trait(g, [[x - 5, y - 5], [x + 5, y + 5]], Sim.ENCRE, 2); Sim.trait(g, [[x - 5, y + 5], [x + 5, y - 5]], Sim.ENCRE, 2); }); Sim.droit(g, '× mesures', R.x1, R.y1 - 12, Sim.ENCRE, 'd', 14); }
      Sim.rond(g, R.X(S.th), R.Y(inten(S.th)), 7, Sim.ROSE); Sim.texte(g, 'θ', R.x1 + 13, R.y0 - 14, Sim.ENCRE, 'c', 16);
    } else {
      R = R2 = Sim.repere(P, 0, 41, 0, 1.05, [24, 24, 32, 48]); for (i = 1; i <= 40; i++) { Sim.trait(g, [[R.X(i), R.y0], [R.X(i), R.Y(T(i))]], i === S.N ? Sim.ROSE : 'rgba(225,29,72,.25)', Math.max(2, (R.x1 - R.x0) / 41 * .55)); } Sim.trait(g, [[R.x0, R.Y(1)], [R.x1, R.Y(1)]], Sim.GRIS, 1, [3, 4]); Sim.droit(g, '100 %', R.x0 - 6, R.Y(1), Sim.GRIS, 'd', 13); Sim.droit(g, '50 %', R.x0 - 6, R.Y(.5), Sim.GRIS, 'd', 13);
      [1, 10, 20, 30, 40].forEach(function (n) { Sim.droit(g, n, R.X(n), R.y0 + 15, Sim.GRIS, 'c', 13); }); Sim.rond(g, R.X(S.N), R.Y(T(S.N)), 7, Sim.ROSE); Sim.texte(g, 'N', R.x1 + 14, R.y0 + 14, Sim.ENCRE, 'c', 16);
      var n = 1; while (n < 9999 && T(n) < .99) n++; Sim.droit(g, 'moins de 1 % de perte à partir de N = ' + n, R.x1, R.y1 - 13, Sim.VERT, 'd', 14);
    }
    Sim.fleche(g, [R.x0, R.y0], [R.x1 + 8, R.y0], Sim.ENCRE, 1.2, 8); Sim.trait(g, [[R.x0, R.y0], [R.x0, R.y1]], Sim.ENCRE, 1.2);
  }
  sim.maj();
});
