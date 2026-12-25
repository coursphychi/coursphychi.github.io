/* ==================================================================
   mol3d.js — molécules en trois dimensions, avec de vraies intersections
   Chaque point de l'image garde la profondeur de ce qui y est dessiné : une liaison
   entre réellement dans un atome, un nuage est réellement coupé par sa surface.
   Repère : x vers la droite, y vers le bas, z vers l'observateur (unités de la scène).

   Mol3D.peindre(canvas, { l, h, spheres, tiges, nuages })
     spheres : { p: [x, y, z], r, c: couleur, bord: couleur du contour, ep, t: symbole, ct: couleur du symbole, relief }
     tiges   : { a: [x, y, z], b: [x, y, z], r, c }
     nuages  : { p: centre, u: axe (vecteur unitaire), a, b: demi-longueurs le long de l'axe et en travers, c, o: opacité }
   Mol3D.tourner(canvas, fait) : rotation au doigt ou à la souris ; fait(dx, dy)
   Mol3D.modeles(MODELES) : remplit les <div class="nt-mol3d" data-mol="…"> (boules et bâtons)
     MODELES : { nom: { a: [[élément, x, y, z], …], b: [[i, j, ordre], …] } }
   ================================================================== */
(function () {
  'use strict';
  var COUL = {}, LETTRES = {}, TL = 160;
  function rvb(h) {
    if (!COUL[h]) { var s = h.slice(1); if (s.length === 3) { s = s.replace(/./g, '$&$&'); } var n = parseInt(s, 16); COUL[h] = [n >> 16, n >> 8 & 255, n & 255]; }
    return COUL[h];
  }
  function mele(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
  function lettre(t) {   /* symbole de l'atome, posé sur la boule */
    if (!LETTRES[t]) {
      var c = document.createElement('canvas'), x, d, m = new Float32Array(TL * TL), i; c.width = c.height = TL; x = c.getContext('2d');
      x.font = TL * .475 + 'px system-ui, sans-serif'; x.textAlign = 'center'; x.fillText(t, TL / 2, TL * .67); d = x.getImageData(0, 0, TL, TL).data;
      for (i = 0; i < m.length; i++) { m[i] = d[i * 4 + 3] / 255; } LETTRES[t] = m;
    }
    return LETTRES[t];
  }
  var BLANC = [255, 255, 255], NUIT = [30, 58, 95];

  function peindre(cv, o) {
    var dpr = window.devicePixelRatio || 1, lc = cv.clientWidth || o.l, S = lc / o.l * (dpr < 2 ? 2 : 3), M = cv._mol;
    S = Math.min(S, Math.sqrt(1300000 / (o.l * o.h)));
    var W = Math.round(o.l * S), H = Math.round(o.h * S);
    if (!M || M.W !== W || M.H !== H) { cv.width = W; cv.height = H; var cx = cv.getContext('2d'), im = cx.createImageData(W, H); M = cv._mol = { W: W, H: H, ctx: cx, im: im, d: im.data, z: new Float32Array(W * H) }; }
    var d = M.d, Z = M.z; new Uint32Array(d.buffer).fill(0); Z.fill(-1e9);
    function bornes(x0, x1, y0, y1) { return [Math.max(0, Math.floor(x0)), Math.min(W - 1, Math.ceil(x1)), Math.max(0, Math.floor(y0)), Math.min(H - 1, Math.ceil(y1))]; }

    (o.spheres || []).forEach(function (s) {
      var X = s.p[0] * S, Y = s.p[1] * S, z0 = s.p[2] * S, r = s.r * S, r2 = r * r, B = bornes(X - r, X + r, Y - r, Y + r), c = rvb(s.c), f = s.relief || 0,
        clair = mele(c, BLANC, f ? .55 : .6), ombre = mele(c, f ? [0, 0, 0] : NUIT, f ? .35 : .13), bd = s.bord ? rvb(s.bord) : null, re = bd ? Math.pow(Math.max(0, r - (s.ep || 1) * S), 2) : r2, L = s.t && r / S > 6 ? lettre(s.t) : null, cl = L ? rvb(s.ct) : null, kl = TL / (2 * r), m = f ? .62 : .45, x, y, i, u, v, q, z, k, a, b, R, G, V;
      for (y = B[2]; y <= B[3]; y++) { for (x = B[0]; x <= B[1]; x++) {
        u = x + .5 - X; v = y + .5 - Y; q = u * u + v * v; if (q >= r2) { continue; } z = z0 + Math.sqrt(r2 - q); i = y * W + x; if (z <= Z[i]) { continue; } Z[i] = z;
        if (bd && q > re) { R = bd[0]; G = bd[1]; V = bd[2]; } else {
          k = Math.sqrt((u + r * .3) * (u + r * .3) + (v + r * .38) * (v + r * .38)) / (r * 1.48);
          if (k < m) { a = clair; b = c; k /= m; } else { a = c; b = ombre; k = Math.min(1, (k - m) / (1 - m)); }
          R = a[0] + (b[0] - a[0]) * k; G = a[1] + (b[1] - a[1]) * k; V = a[2] + (b[2] - a[2]) * k;
          if (L) { k = L[((v + r) * kl | 0) * TL + ((u + r) * kl | 0)]; if (k) { R += (cl[0] - R) * k; G += (cl[1] - G) * k; V += (cl[2] - V) * k; } }
        }
        i *= 4; d[i] = R; d[i + 1] = G; d[i + 2] = V; d[i + 3] = 255;
      } }
    });

    (o.tiges || []).forEach(function (t) {
      var ax = t.a[0] * S, ay = t.a[1] * S, az = t.a[2] * S, ux = t.b[0] * S - ax, uy = t.b[1] * S - ay, uz = t.b[2] * S - az, L = Math.sqrt(ux * ux + uy * uy + uz * uz), r = t.r * S; if (L < 1e-6) { return; }
      ux /= L; uy /= L; uz /= L; var A = 1 - uz * uz, n = Math.sqrt(A); if (A < 1e-4) { return; }
      var B = bornes(Math.min(ax, ax + ux * L) - r, Math.max(ax, ax + ux * L) + r, Math.min(ay, ay + uy * L) - r, Math.max(ay, ay + uy * L) + r), c = rvb(t.c), clair = mele(c, BLANC, .5), ombre = mele(c, NUIT, .3), sg = ux - uy > 0 ? 1 : -1, x, y, i, u, v, e, w, z, l, k, a, b;
      for (y = B[2]; y <= B[3]; y++) { for (x = B[0]; x <= B[1]; x++) {
        u = x + .5 - ax; v = y + .5 - ay; e = (v * ux - u * uy) / n; if (e >= r || e <= -r) { continue; }   /* e : écart à l'axe, vu de face */
        w = u * ux + v * uy; z = (w * uz + n * Math.sqrt(r * r - e * e)) / A; l = w + z * uz; if (l < 0 || l > L) { continue; }
        z += az; i = y * W + x; if (z <= Z[i]) { continue; } Z[i] = z;
        k = Math.abs(sg * e / r + .35) / 1.35; if (k < .5) { a = clair; b = c; k *= 2; } else { a = c; b = ombre; k = 2 * k - 1; }
        i *= 4; d[i] = a[0] + (b[0] - a[0]) * k; d[i + 1] = a[1] + (b[1] - a[1]) * k; d[i + 2] = a[2] + (b[2] - a[2]) * k; d[i + 3] = 255;
      } }
    });

    (o.nuages || []).slice().sort(function (a, b) { return a.p[2] - b.p[2]; }).forEach(function (g) {   /* ellipsoïde translucide, d'autant plus dense que l'on en traverse une grande épaisseur */
      var X = g.p[0] * S, Y = g.p[1] * S, z0 = g.p[2] * S, a2 = g.a * g.a * S * S, b2 = g.b * g.b * S * S, ux = g.u[0], uy = g.u[1], uz = g.u[2], q = 1 / a2 - 1 / b2, A = 1 / b2 + q * uz * uz, hx = Math.sqrt(b2 + (a2 - b2) * ux * ux), hy = Math.sqrt(b2 + (a2 - b2) * uy * uy),
        B = bornes(X - hx, X + hx, Y - hy, Y + hy), c = rvb(g.c), op = g.o || .3, ep = 2 * g.b * S, x, y, i, u, v, w, b, D, z1, z2, zo, k, al, da, ao;
      for (y = B[2]; y <= B[3]; y++) { for (x = B[0]; x <= B[1]; x++) {
        u = x + .5 - X; v = y + .5 - Y; w = u * ux + v * uy; b = q * w * uz; D = b * b - A * ((u * u + v * v) / b2 + q * w * w - 1); if (D <= 0) { continue; }
        D = Math.sqrt(D); z1 = z0 + (-b + D) / A; i = y * W + x; zo = Z[i]; if (z1 <= zo) { continue; } z2 = Math.max(zo, z0 + (-b - D) / A);
        k = (z1 - z2) / ep; al = op * (.34 + .9 * (1 - Math.exp(-1.3 * k)));
        i *= 4; da = d[i + 3] / 255; ao = al + da * (1 - al); da = da * (1 - al) / ao; al /= ao;
        d[i] = c[0] * al + d[i] * da; d[i + 1] = c[1] * al + d[i + 1] * da; d[i + 2] = c[2] * al + d[i + 2] * da; d[i + 3] = ao * 255;
      } }
    });
    M.ctx.putImageData(M.im, 0, 0);
  }

  function tourner(cv, fait, pris) {
    var o = null; cv.style.cursor = 'grab';
    cv.addEventListener('pointerdown', function (e) { o = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* pointeur déjà relâché */ } cv.style.cursor = 'grabbing'; if (pris) { pris(true); } });
    cv.addEventListener('pointermove', function (e) { if (!o) { return; } var x = e.clientX - o[0], y = e.clientY - o[1]; o = [e.clientX, e.clientY]; fait(x, y); });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { o = null; cv.style.cursor = 'grab'; if (pris) { pris(false); } }); });
  }

  /* boules et bâtons : couleur et rayon (en ångströms) de chaque élément */
  var EL = { C: ['#4B5563', .36], H: ['#F1F5F9', .24], O: ['#DC2626', .36], N: ['#2563EB', .36], Cl: ['#16A34A', .44], S: ['#EAB308', .44] };
  function modeles(MOD) {
    var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Array.prototype.forEach.call(document.querySelectorAll('.nt-mol3d'), function (box) {
      var M = MOD[box.getAttribute('data-mol')]; if (!M) { return; }
      var cv = document.createElement('canvas'), W, H, rx = -.4, ry = .6, auto = !calme, vu = true, der = 0, R = 0; cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:none'; box.appendChild(cv);
      M.a.forEach(function (a) { R = Math.max(R, Math.hypot(a[1], a[2], a[3])); });
      function dessin() {
        W = box.clientWidth; H = box.clientHeight; if (!W || !H) { return; }
        var s = Math.min(W, H) / (2 * (Math.max(R, 1.6) + .45)), cX = Math.cos(rx), sX = Math.sin(rx), cY = Math.cos(ry), sY = Math.sin(ry), P = M.a.map(function (a) { var x = a[1] * cY + a[3] * sY, z = -a[1] * sY + a[3] * cY; return [W / 2 + x * s, H / 2 - (a[2] * cX - z * sX) * s, (a[2] * sX + z * cX) * s]; }), T = [];
        M.b.forEach(function (b) {
          var p = P[b[0]], q = P[b[1]], n = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, x = -(q[1] - p[1]) / n, y = (q[0] - p[0]) / n;
          (b[2] === 2 ? [-.095, .095] : b[2] === 3 ? [-.14, 0, .14] : [0]).forEach(function (e) { e *= s; T.push({ a: [p[0] + x * e, p[1] + y * e, p[2]], b: [q[0] + x * e, q[1] + y * e, q[2]], r: (b[2] > 1 ? .05 : .075) * s, c: '#94A3B8' }); });
        });
        peindre(cv, { l: W, h: H, tiges: T, spheres: M.a.map(function (a, i) { var e = EL[a[0]] || EL.C; return { p: P[i], r: e[1] * s, c: e[0], relief: 1 }; }) });
      }
      tourner(cv, function (x, y) { ry += x * .01; rx += y * .01; dessin(); }, function (p) { if (p) { auto = false; } });
      function tour(t) { if (!auto || !vu) { der = 0; return; } ry += der ? Math.min(.05, (t - der) / 1000) * .36 : 0; der = t; dessin(); requestAnimationFrame(tour); }
      if ('IntersectionObserver' in window) { new IntersectionObserver(function (es) { var v = es[es.length - 1].isIntersecting; if (v && !vu) { vu = true; requestAnimationFrame(tour); } vu = v; }).observe(box); }
      dessin(); window.addEventListener('resize', dessin); requestAnimationFrame(tour);
    });
  }
  window.Mol3D = { peindre: peindre, tourner: tourner, modeles: modeles };
})();
