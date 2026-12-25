/* sim-echantillonnage.js — échantillonnage et repliement (fiche-signal, S3).  Temps en ms, fréquences en kHz.
   cos 2πft est la hauteur d'un point qui tourne à f ; échantillonné tous les 1/fe, il ne se distingue pas d'un point tournant à f - n fe. */
window.Sim && Sim.page('echantillonnage', function () {
  'use strict';
  var PI = Math.PI, W = 4, LX = 2.6, FM = 2.5, H = .6, PLI = 2.85, S = { etape: 0, f: 1.7, fe: 2, son: 'non', pli: true, filtre: false }, tc = 0, phi = 0;
  var P0 = [-.42, .34], P1 = [-.42, .42], cam = { lacet: P0[0], tangage: P0[1], min: 0, max: 1.3, limite: 1.2, foc: 12 };
  function app(f) { return f - Math.round(f / S.fe) * S.fe; }
  function tri(f) { f = Math.abs(f); return f > FM || (S.filtre && f > S.fe / 2 + 1e-9) ? 0 : 1 - f / FM; }
  function somme(f) { var s = 0; for (var n = -9; n <= 9; n++) s += tri(f - n * S.fe); return s; }
  function khz(x) { return Sim.nb(x, x < 1 || Math.abs(x * 10 - Math.round(x * 10)) > .01 ? 2 : 1) + ' kHz'; }
  /* son : fréquence d'origine ou fréquence apparente */
  var ac, osc, gain;
  function son() {
    var on = S.son !== 'non' && S.etape === 0 && !document.hidden; if (!on && !ac) return;
    if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); osc = ac.createOscillator(); gain = ac.createGain(); gain.gain.value = 0; osc.connect(gain); gain.connect(ac.destination); osc.start(); }
    if (ac.state === 'suspended') ac.resume(); osc.frequency.setTargetAtTime(1000 * (S.son === 'vrai' ? S.f : Math.abs(app(S.f))), ac.currentTime, .02); gain.gain.setTargetAtTime(on ? .06 : 0, ac.currentTime, .03);
  }
  document.addEventListener('visibilitychange', son);

  var R1, R2;
  var sim = Sim({
    etat: S, camera: cam, aria: 'Échantillonnage en perspective',
    etapes: ['Une sinusoïde', 'Un spectre entier'],
    reglages: [
      { type: 'curseur', cle: 'f', nom: 'Fréquence <i>f</i>', min: .05, max: 4, pas: .05, dit: function () { return khz(S.f); }, si: function () { return S.etape === 0; } },
      { type: 'curseur', cle: 'fe', nom: 'Échantillonnage <i>f<sub>e</sub></i>', min: 1, max: 8, pas: .1, dit: function () { return khz(S.fe); } },
      { type: 'boutons', nom: 'Vue', boutons: [['de face : le signal', function () { cam.lacet = 0; cam.tangage = 0; }], ['en perspective', function () { cam.lacet = P0[0]; cam.tangage = P0[1]; }]], si: function () { return S.etape === 0; } },
      { type: 'choix', cle: 'son', nom: 'Écouter', options: [['non', 'rien'], ['vrai', 'l’original'], ['ech', 'l’échantillonné']], si: function () { return S.etape === 0; } },
      { type: 'bascule', cle: 'pli', nom: 'replier', si: function () { return S.etape === 1; } },
      { type: 'bascule', cle: 'filtre', nom: 'filtre anti-repliement', si: function () { return S.etape === 1; } }
    ],
    graphes: [
      { titre: function () { return S.etape ? 'Spectre après échantillonnage : glisser <i>f<sub>e</sub></i>/2' : 'Spectre après échantillonnage : glisser <i>f</i>'; }, aria: 'Spectre du signal échantillonné', curseur: 'ew-resize', tire: function (x) { var v = R1.x(x); if (S.etape) S.fe = Math.round(Sim.borne(2 * v, 1, 8) * 10) / 10; else S.f = Math.round(Sim.borne(v, .05, 4) * 20) / 20; tc = W; son(); } },
      { titre: 'Fréquence obtenue selon la fréquence d’origine', aria: 'Fréquence apparente en fonction de la fréquence réelle', curseur: 'ew-resize', libre: function () { return S.etape === 1; }, tire: function (x) { if (S.etape) return; S.f = Math.round(Sim.borne(R2.x(x), .05, 4) * 20) / 20; tc = W; son(); } }
    ],
    note: 'La durée affichée est de 4 ms. La vue se tourne à la souris ou au doigt.',
    change: function (cle) { if (cle === 'etape') { var p = S.etape ? P1 : P0; cam.lacet = p[0]; cam.tangage = p[1]; phi = 0; tc = 0; if (S.etape) S.fe = 2; } if (cle === 'f' || cle === 'fe') tc = W; if (cle === 'pli' && !S.joue) phi = S.pli ? PLI : 0; son(); },
    avance: function (dt) { if (S.etape) phi = Sim.borne(phi + (S.pli ? 1 : -1) * 1.1 * dt, 0, PLI); else { tc += dt * W / 9; if (tc > W * 1.35) tc = 0; } },
    dit: function () {
      var a = app(S.f), m = Math.abs(a);
      if (S.etape) {
        if (S.fe >= 2 * FM) return { badge: 'Shannon respecté', couleur: Sim.VERT, phrase: 'Tout le spectre tient avant <i>f<sub>e</sub></i>/2 : il n’y a rien à replier, et le signal peut être retrouvé.' };
        return S.filtre ? { badge: 'Filtré', couleur: Sim.BLEU, phrase: 'Les fréquences au-dessus de <i>f<sub>e</sub></i>/2 sont supprimées avant l’échantillonnage. Elles sont perdues, mais elles ne brouillent plus les autres.' } : { badge: 'Repliement', couleur: Sim.ROUGE, phrase: 'La bande des fréquences se replie en accordéon à chaque multiple de <i>f<sub>e</sub></i>/2. Les pans se superposent et s’ajoutent : on ne sait plus d’où vient chaque fréquence.' };
      }
      if (S.f < S.fe / 2 - .001) return { badge: 'Shannon respecté', couleur: Sim.VERT, phrase: 'Plus de deux points par tour : la rotation la plus lente qui passe par les points est la bonne.' };
      if (m < .026) return { badge: 'Immobile', couleur: Sim.ROUGE, phrase: 'Un point par tour ou presque, toujours au même endroit : la rotation paraît arrêtée, comme une roue filmée au cinéma.' };
      if (Math.abs(m - S.fe / 2) < .001) return { badge: 'Cas limite', couleur: Sim.OCRE, phrase: 'Exactement deux points par tour : impossible de dire dans quel sens cela tourne.' };
      return { badge: 'Obtenu : ' + khz(m), couleur: Sim.ROUGE, phrase: 'Entre deux points, la rotation fait plus d’un demi-tour. Les mêmes points sont sur une hélice plus lente' + (a < 0 ? ', qui tourne à l’envers' : '') + ' : c’est elle que l’on retient.' };
    },
    dessine: function (P, G) { if (S.etape) pliage(P); else helices(P); spectre(G[0]); zigzag(G[1]); }
  });

  function helices(P) {
    var g = P.g, q = Sim.camera(P, cam, [[-LX, -.8, 0], [LX, -.8, 0], [-LX, .82, 0], [LX, .82, 0]], 18), t1 = Math.min(tc, W), a = app(S.f); function X(t) { return -LX + 2 * LX * t / W; }
    function tour(f, t0, t2, c, ep, voile, al) { if (t2 - t0 < .002) return; var n = Math.max(4, Math.ceil((t2 - t0) * Math.max(60, Math.abs(f) * 44))), x = [], y = [], d = []; for (var i = 0; i <= n; i++) { var t = t0 + (t2 - t0) * i / n; x.push(X(t)); y.push(H * Math.cos(2 * PI * f * t)); d.push(H * Math.sin(2 * PI * f * t)); } g.save(); if (al) { var p = x.map(function (e, j) { return q(e, y[j], d[j]); }); g.globalAlpha = al; Sim.trait(g, p, c, ep); } else Sim.ruban(g, q, x, y, d, c, ep, voile); g.restore(); }
    Sim.fleche(g, q(-LX, 0, 0), q(LX + .22, 0, 0), Sim.ENCRE, 1.2, 9); var e = q(LX + .22, 0, 0); Sim.texte(g, 't', e[0] + 4, e[1] + 14, Sim.ENCRE, 'c', 16);
    var y = q(-LX, .8, 0); Sim.fleche(g, q(-LX, 0, 0), y, Sim.GRIS, 1.2, 8); Sim.texte(g, 'u', y[0] - 10, y[1] + 2, Sim.GRIS, 'c', 16);
    var replie = Math.abs(a - S.f) > 1e-6; tour(S.f, t1, W, Sim.OCRE, 1.2, null, .22); if (replie) tour(a, 0, t1, Sim.ROSE, 3, '225,29,72'); tour(S.f, 0, t1, Sim.OCRE, 1.9, replie ? null : '184,110,12');
    for (var n = 0; n / S.fe <= t1 + 1e-9; n++) { var t = n / S.fe, c = Math.cos(2 * PI * S.f * t) * H, d = Math.sin(2 * PI * S.f * t) * H, s = q(X(t), c, d); Sim.trait(g, [q(X(t), 0, 0), s], 'rgba(38,49,77,.55)', 1.2); Sim.rond(g, s[0], s[1], 5.5, Sim.ENCRE, '#FCFCFA', 1.5); }
    if (tc < W) { var cx = X(t1), r = [], w = 2 * PI * S.f * t1; for (n = 0; n < 40; n++) r.push(q(cx, H * Math.cos(n * PI / 20), H * Math.sin(n * PI / 20))); var pres = t1 * S.fe - Math.floor(t1 * S.fe) < .22; Sim.poly(g, r, pres ? 'rgba(255,214,90,.55)' : 'rgba(120,140,178,.12)', 'rgba(38,49,77,.5)', 1.3); var b = q(cx, H * Math.cos(w), H * Math.sin(w)); Sim.trait(g, [q(cx, 0, 0), b], Sim.OCRE, 2.6); Sim.rond(g, b[0], b[1], 5, Sim.OCRE); }
    [['signal d’origine', Sim.OCRE, 0], ['mesures', Sim.ENCRE, 116]].concat(replie ? [['signal retrouvé', Sim.ROSE, 180]] : []).forEach(function (l) { Sim.droit(g, l[0], 8 + l[2], 13, l[1], 'g', 15); });
  }
  var TEINTES = ['115,80,181', '20,133,140', '184,110,12', '42,107,196', '196,74,56', '47,125,74'];
  function pliage(P) {
    var g = P.g, u = 1.62, w = S.fe / 2 * u, tot = FM * u, q = Sim.camera(P, cam, [[-tot / 2, 0, 0], [tot / 2, 0, 0], [-tot / 2, 1.55, 0], [tot / 2, 1.55, 0], [0, 0, 1.1], [0, 0, -.2]], 22), h = 1, gx = -tot / 2 + phi / PI * (tot - Math.min(w, tot)) / 2, x = gx, d = 0, f = 0, pans = [], j = 0, co = Math.cos(phi), si = Math.sin(phi);
    while (f < FM - 1e-6) { var l = Math.min(S.fe / 2, FM - f), r = j % 2, vx = r ? co : 1, vd = r ? si : 0, e = .07 * j * phi / PI; pans.push({ j: j, f: f, l: l, x: x, d: d + e, vx: vx, vd: vd }); x += vx * l * u; d += vd * l * u; f += l; j++; }
    pans.reverse();      /* les pans se rangent derrière le premier */
    pans.forEach(function (p) {
      function pt(s, y) { return q(p.x + p.vx * s * u, y * h, p.d + p.vd * s * u); } var c = TEINTES[p.j % 6], s = [pt(0, 0)], cr = [], i;
      Sim.poly(g, [pt(0, 0), pt(p.l, 0), pt(p.l, 1.12), pt(0, 1.12)], 'rgba(252,251,246,.72)', 'rgba(107,118,144,.55)', 1); for (i = 0; i <= 20; i++) { var t = p.l * i / 20, v = tri(Math.min(p.f + t, S.filtre && p.j === 0 ? S.fe / 2 : 99)), z = pt(t, v); s.push(z); cr.push(z); } s.push(pt(p.l, 0));
      Sim.poly(g, s, 'rgba(' + c + ',.30)'); Sim.trait(g, cr, 'rgb(' + c + ')', 2.4); Sim.trait(g, [pt(0, 0), pt(p.l, 0)], Sim.ENCRE, 1.4);
      if (phi < .5 || p.j === 0) { var o = pt(0, 0); if (p.j === 0) Sim.droit(g, '0', o[0], o[1] + 13, Sim.ENCRE, 'c', 14); var b = pt(p.l, 0); if (Math.abs(p.l - S.fe / 2) < 1e-6) Sim.texte(g, ['fₑ/2', 'fₑ', '3fₑ/2', '2fₑ', '5fₑ/2'][p.j] || '', b[0], b[1] + 15, Sim.ENCRE, 'c', 15); else Sim.droit(g, '2,5 kHz', b[0], b[1] + 14, Sim.ENCRE, 'c', 14); }
    });
    var al = Sim.borne((phi - 2.5) / .6, 0, 1); if (al > 0 && S.fe < 2 * FM) { var m = [], L = Math.min(S.fe / 2, FM); for (var i = 0; i <= 60; i++) { var t = L * i / 60; m.push(q(gx + t * u, somme(Math.min(t, S.fe / 2 - 1e-6)), 0)); } g.globalAlpha = al; Sim.trait(g, m, Sim.ROSE, 4); Sim.droit(g, 'somme des pans', m[0][0] + 6, m[0][1] - 14, Sim.ROSE, 'g', 16); g.globalAlpha = 1; }
  }
  function axes(P, R, xm, ny) { var g = P.g; Sim.fleche(g, [R.x0, R.y0], [R.x1 + 12, R.y0], Sim.ENCRE, 1.2, 8); Sim.fleche(g, [R.x0, R.y0], [R.x0, R.y1 - 12], Sim.ENCRE, 1.2, 8); for (var i = 1; i <= xm; i++) { Sim.trait(g, [[R.X(i), R.y0 - 3], [R.X(i), R.y0 + 3]], Sim.ENCRE, 1); Sim.droit(g, i + (i === xm ? ' kHz' : ''), R.X(i), R.y0 + 15, Sim.GRIS, 'c', 13); } }
  function spectre(P) {
    var g = P.g, xm = 5, R = R1 = Sim.repere(P, 0, xm, 0, S.etape ? 2.1 : 1.15, [26, 26, 32, 26]), n, b = Math.min(R.X(S.fe / 2), R.x1); Sim.poly(g, [[R.x0, R.y0], [b, R.y0], [b, R.y1], [R.x0, R.y1]], 'rgba(47,125,74,.12)'); if (S.fe / 2 <= xm) Sim.trait(g, [[b, R.y0], [b, R.y1]], Sim.VERT, 1.5, [5, 4]); Sim.texte(g, 'fₑ/2', b, R.y1 - 11, Sim.VERT, 'c', 15); if (S.fe <= xm) { Sim.trait(g, [[R.X(S.fe), R.y0], [R.X(S.fe), R.y1]], Sim.GRIS, 1, [3, 4]); Sim.texte(g, 'fₑ', R.X(S.fe), R.y1 - 11, Sim.GRIS, 'c', 15); }
    if (S.etape) {
      g.save(); g.beginPath(); g.rect(R.x0, 0, R.x1 - R.x0, P.h); g.clip(); for (n = -1; n * S.fe < xm + FM; n++) { if (n < 0 && S.fe > FM) continue; var c = n === 0 ? '115,80,181' : '107,118,144', p = [], lim = S.filtre ? Math.min(FM, S.fe / 2) : FM; for (var i = -40; i <= 40; i++) { var f = lim * i / 40; p.push([R.X(n * S.fe + f), R.Y(tri(f))]); } Sim.poly(g, [[p[0][0], R.y0]].concat(p, [[p[80][0], R.y0]]), 'rgba(' + c + ',.12)'); Sim.trait(g, p, 'rgba(' + c + ',.8)', n === 0 ? 2.4 : 1.4); }
      var s = []; for (i = 0; i <= 500; i++) s.push([R.X(xm * i / 500), R.Y(somme(xm * i / 500))]); Sim.trait(g, s, Sim.ROSE, 2.8); g.restore(); Sim.droit(g, 'somme', R.x1, R.Y(somme(xm)) - 14 < R.y1 + 20 ? R.y1 + 12 : R.Y(Math.max(somme(xm), somme(xm - .6))) - 14, Sim.ROSE, 'd', 14); axes(P, R, xm); return;
    }
    for (n = 0; n * S.fe < xm + 4; n++) [-1, 1].forEach(function (s) { var f = n * S.fe + s * S.f; if (f <= 0 || f > xm || (n === 0)) return; Sim.trait(g, [[R.X(f), R.y0], [R.X(f), R.Y(1)]], 'rgba(107,118,144,.7)', 2, [4, 4]); });
    var a = Math.abs(app(S.f)); if (Math.abs(a - S.f) > 1e-6) { Sim.trait(g, [[R.X(a), R.y0], [R.X(a), R.Y(1)]], Sim.ROSE, 4.5); Sim.rond(g, R.X(a), R.Y(1), 5, Sim.ROSE); }
    axes(P, R, xm); Sim.trait(g, [[R.X(S.f), R.y0], [R.X(S.f), R.Y(1)]], Sim.OCRE, 4.5); Sim.rond(g, R.X(S.f), R.Y(1), 7, Sim.OCRE);
  }
  function zigzag(P) {
    var g = P.g, ym = Math.min(4, S.fe / 2) * 1.18, R = R2 = Sim.repere(P, 0, 4, 0, ym, [26, 26, 32, 48]), p = [], i; for (i = 0; i <= 800; i++) p.push([R.X(i / 200), R.Y(Math.abs(app(i / 200)))]);
    g.save(); g.beginPath(); g.rect(R.x0, R.y1 - 8, R.x1 - R.x0, P.h); g.clip(); Sim.trait(g, [[R.X(0), R.Y(0)], [R.X(ym), R.Y(ym)]], Sim.GRIS, 1.2, [5, 5]); g.restore(); if (S.etape && S.fe / 2 < FM) Sim.poly(g, [[R.X(S.fe / 2), R.y0], [R.X(FM), R.y0], [R.X(FM), R.y1], [R.X(S.fe / 2), R.y1]], 'rgba(196,74,56,.12)');
    Sim.trait(g, p, Sim.BLEU, 2.6); if (S.fe / 2 <= 4) { Sim.trait(g, [[R.x0, R.Y(S.fe / 2)], [R.x1, R.Y(S.fe / 2)]], Sim.VERT, 1, [4, 4]); Sim.texte(g, 'fₑ/2', R.x0 - 6, R.Y(S.fe / 2), Sim.VERT, 'd', 15); }
    axes(P, R, 4); if (S.etape) { if (S.fe / 2 < FM) Sim.droit(g, S.filtre ? 'supprimé' : 'replié', (R.X(S.fe / 2) + R.X(FM)) / 2, R.y1 - 10, Sim.ROUGE, 'c', 14); return; }
    var a = Math.abs(app(S.f)), x = R.X(S.f), y = R.Y(a); Sim.trait(g, [[x, R.y0], [x, y]], Sim.OCRE, 1.4, [4, 3]); Sim.trait(g, [[x, y], [R.x0, y]], Sim.ROSE, 1.4, [4, 3]); Sim.rond(g, x, y, 7, Sim.ROSE);
  }
  sim.maj();
});
