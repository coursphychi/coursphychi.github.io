/* Texture de la Terre « réaliste » générée à la volée, sans aucune image.
   Entrée : le masque terre/mer de geo.js (0,5°). Sortie : S.earth.render(...), qui peint un globe ombré.
   – côtes adoucies et plateau continental turquoise (le masque est flouté puis seuillé) ;
   – biomes approximés par la latitude, par des taches (forêts équatoriales, déserts, massifs montagneux) et par du bruit ;
   – calottes glaciaires, Groenland, Antarctique ;
   – couche nuageuse indépendante, qui dérive lentement par rapport au sol ;
   – brillance spéculaire sur l'océan. */
(function () {
  'use strict';
  var S = window.Soleil = window.Soleil || {};
  var D2R = Math.PI / 180, TW = 1024, TH = 512;
  var tex = null, cloud = null;

  /* ---- bruit de valeur 3D (sans couture sur la sphère) ---- */
  function hash(i, j, k) { var h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1274126177)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
  function sm(t) { return t * t * (3 - 2 * t); }
  function vnoise(x, y, z) {
    var xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi);
    var a = hash(xi, yi, zi), b = hash(xi + 1, yi, zi), c = hash(xi, yi + 1, zi), d = hash(xi + 1, yi + 1, zi);
    var e = hash(xi, yi, zi + 1), f = hash(xi + 1, yi, zi + 1), g = hash(xi, yi + 1, zi + 1), h = hash(xi + 1, yi + 1, zi + 1);
    var x1 = a + (b - a) * xf, x2 = c + (d - c) * xf, x3 = e + (f - e) * xf, x4 = g + (h - g) * xf;
    var y1 = x1 + (x2 - x1) * yf, y2 = x3 + (x4 - x3) * yf;
    return y1 + (y2 - y1) * zf;
  }
  function fbm(x, y, z, oct, seed) {
    var s = 0, a = .5, f = 1, n = 0;
    for (var o = 0; o < oct; o++) { s += a * vnoise(x * f + seed, y * f + seed * 1.7, z * f + seed * .6); n += a; a *= .5; f *= 2.03; }
    return s / n;
  }
  function smooth(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function gauss(la, lo, c, sa, so) { var dl = lo - c[1]; if (dl > 180) dl -= 360; if (dl < -180) dl += 360; var u = (la - c[0]) / sa, v = dl / so; return Math.exp(-(u * u + v * v)); }

  /* ---- flou séparable (longitude périodique) ---- */
  function blur(src, W, H, r, passes) {
    var a = new Float32Array(src), b = new Float32Array(W * H);
    for (var p = 0; p < passes; p++) {
      for (var y = 0; y < H; y++) { var s = 0, o = y * W; for (var k = -r; k <= r; k++) s += a[o + ((k + W) % W)]; for (var x = 0; x < W; x++) { b[o + x] = s / (2 * r + 1); s += a[o + ((x + r + 1) % W)] - a[o + ((x - r + W) % W)]; } }
      for (var x2 = 0; x2 < W; x2++) { for (var y2 = 0; y2 < H; y2++) { var t = 0; for (var k2 = -r; k2 <= r; k2++) { var yy = y2 + k2; yy = yy < 0 ? 0 : yy >= H ? H - 1 : yy; t += b[yy * W + x2]; } a[y2 * W + x2] = t / (2 * r + 1); } }
    }
    return a;
  }
  function bil(f, W, H, u, v) { // u,v en pixels de f (u périodique)
    var x0 = Math.floor(u), y0 = Math.floor(v), fx = u - x0, fy = v - y0;
    x0 = ((x0 % W) + W) % W; var x1 = (x0 + 1) % W; if (y0 < 0) y0 = 0; if (y0 > H - 1) y0 = H - 1; var y1 = Math.min(H - 1, y0 + 1);
    return (f[y0 * W + x0] * (1 - fx) + f[y0 * W + x1] * fx) * (1 - fy) + (f[y1 * W + x0] * (1 - fx) + f[y1 * W + x1] * fx) * fy;
  }

  /* ---- zones géographiques [lat, lon] ---- */
  var DESERT = [[[23, 12], 9, 26, 1], [[24, 44], 8, 12, 1], [[28, 62], 6, 8, .7], [[41, 100], 6, 14, .8], [[-25, 132], 9, 14, .95], [[-23, 20], 8, 8, .9], [[-24, -69], 8, 3, 1], [[35, -111], 5, 7, .75], [[27, 72], 4, 6, .8], [[44, 60], 5, 12, .55], [[-40, -68], 7, 5, .55], [[30, 7], 5, 8, .5]];
  var FOREST = [[[-4, -62], 11, 15, 1], [[0, 22], 8, 12, 1], [[0, 113], 7, 14, 1], [[6, -75], 6, 7, .8], [[10, -84], 4, 5, .7], [[-3, 135], 4, 8, .9], [[22, 106], 5, 8, .7], [[18, 98], 5, 5, .6], [[8, -6], 5, 8, .8], [[-20, -50], 7, 6, .4], [[-18, 47], 6, 2.5, .7]];
  var TAIGA = [[[60, 90], 8, 70, 1], [[58, -100], 8, 30, .9], [[62, 25], 6, 14, .8]];
  var MOUNT = [[[32, 88], 6, 18, 1], [[46, 10], 2.2, 6, .9], [[-12, -73], 18, 2.8, 1], [[-35, -70], 8, 2, .9], [[43, -108], 12, 4.5, .9], [[56, -126], 6, 6, .6], [[40, 74], 4, 14, .9], [[10, 39], 4, 4, .75], [[36, 62], 3.5, 10, .6], [[62, 60], 8, 3, .5], [[-3, 30], 8, 3, .45], [[35, 4], 2.5, 12, .55], [[30, 51], 5, 5, .65], [[40, 130], 3, 3, .4], [[69, 20], 6, 7, .5], [[-43, 170], 4, 2.5, .8]];

  /** construit les textures (1024 × 512) : couleur du sol RGB, et couche nuageuse */
  function build() {
    var gm = S.geo.mask(), MW = S.geo.W, MH = S.geo.H, mf = new Float32Array(MW * MH);
    for (var i = 0; i < mf.length; i++) mf[i] = gm[i];
    var coast = blur(mf, MW, MH, 1, 1), shelf = blur(mf, MW, MH, 5, 2), inland = blur(mf, MW, MH, 12, 2);
    tex = new Uint8ClampedArray(TW * TH * 3); cloud = new Uint8ClampedArray(TW * TH);
    for (var y = 0; y < TH; y++) {
      var la = 90 - (y + .5) / TH * 180, cl = Math.cos(la * D2R), sl = Math.sin(la * D2R), al = Math.abs(la);
      for (var x = 0; x < TW; x++) {
        var lo = (x + .5) / TW * 360 - 180, cx = cl * Math.cos(lo * D2R), cy = cl * Math.sin(lo * D2R);
        var mu = (lo + 180) / 360 * MW - .5, mv = (90 - la) / 180 * MH - .5;
        var c = bil(coast, MW, MH, mu, mv), sh = bil(shelf, MW, MH, mu, mv), inl = bil(inland, MW, MH, mu, mv);
        var landA = smooth(.38, .62, c);
        // bruits : détail, grandes taches
        var n1 = fbm(cx * 9, cy * 9, sl * 9, 4, 3), n2 = fbm(cx * 3.2, cy * 3.2, sl * 3.2, 3, 11), n3 = fbm(cx * 28, cy * 28, sl * 28, 2, 7);
        var r, g, b;
        /* ---- océan ---- */
        var depth = smooth(0, .42, sh);   // 0 : grand large, 1 : près des côtes
        var o0 = [5, 32, 96], o1 = [12, 84, 170], o2 = [26, 118, 184];
        var t1 = smooth(.05, .5, depth), t2 = smooth(.7, 1, depth) * .75;
        r = mix(mix(o0[0], o1[0], t1), o2[0], t2); g = mix(mix(o0[1], o1[1], t1), o2[1], t2); b = mix(mix(o0[2], o1[2], t1), o2[2], t2);
        var ov = (n2 - .5) * 14 + (n3 - .5) * 6; r += ov * .3; g += ov * .8; b += ov;
        if (al > 74) { var ic = smooth(74, 82, al + (n1 - .5) * 6); r = mix(r, 205, ic * .8); g = mix(g, 226, ic * .8); b = mix(b, 240, ic * .8); } // banquise
        /* ---- terre ---- */
        if (landA > 0) {
          var des = 0, i2;
          for (i2 = 0; i2 < DESERT.length; i2++) des = Math.max(des, DESERT[i2][3] * gauss(la, lo, DESERT[i2][0], DESERT[i2][1], DESERT[i2][2]));
          des = Math.min(1, des * (.8 + .7 * (n2 * .6 + n1 * .5)) * 1.35);
          var fo = 0; for (i2 = 0; i2 < FOREST.length; i2++) fo = Math.max(fo, FOREST[i2][3] * gauss(la, lo, FOREST[i2][0], FOREST[i2][1], FOREST[i2][2]));
          fo = Math.min(1, fo * (0.7 + .6 * n2)) * (1 - des);
          var tg = 0; for (i2 = 0; i2 < TAIGA.length; i2++) tg = Math.max(tg, TAIGA[i2][3] * gauss(la, lo, TAIGA[i2][0], TAIGA[i2][1], TAIGA[i2][2]));
          var mo = 0; for (i2 = 0; i2 < MOUNT.length; i2++) mo = Math.max(mo, MOUNT[i2][3] * gauss(la, lo, MOUNT[i2][0], MOUNT[i2][1], MOUNT[i2][2]));
          mo = Math.min(1, mo * (.55 + .9 * n1));
          // fond par latitude : savane / prairie / feuillus / taïga / toundra
          var lr = 92, lg = 128, lb = 60;                                   // feuillus tempérés
          var sav = smooth(26, 8, al) * (1 - fo);                           // savane (tropiques)
          lr = mix(lr, 158, sav * .85); lg = mix(lg, 150, sav * .85); lb = mix(lb, 78, sav * .85);
          var bor = smooth(46, 56, al + (n2 - .5) * 8);                      // forêt boréale
          lr = mix(lr, 40, bor * .8); lg = mix(lg, 82, bor * .8); lb = mix(lb, 58, bor * .8);
          var tun = smooth(62, 70, al + (n1 - .5) * 8);                      // toundra
          lr = mix(lr, 138, tun); lg = mix(lg, 140, tun); lb = mix(lb, 118, tun);
          lr = mix(lr, 36, tg * .5 * (1 - tun)); lg = mix(lg, 78, tg * .5 * (1 - tun)); lb = mix(lb, 54, tg * .5 * (1 - tun));
          // forêt équatoriale
          lr = mix(lr, 22, fo); lg = mix(lg, 88, fo); lb = mix(lb, 44, fo);
          // déserts (ocre, un peu plus rouge à l'ouest du Sahara et en Australie)
          var dr = 216 + (n3 - .5) * 30, dg = 180 + (n3 - .5) * 30, db = 118 + (n3 - .5) * 26;
          if (la < -10 && lo > 110) { dr = 200; dg = 140; db = 92; }
          lr = mix(lr, dr, des); lg = mix(lg, dg, des); lb = mix(lb, db, des);
          // intérieur des continents plus sec/foncé, variations d'ensemble
          var dry = smooth(.55, .95, inl) * (1 - fo) * (1 - des) * .25; lr = mix(lr, 150, dry); lg = mix(lg, 140, dry); lb = mix(lb, 90, dry);
          var vv = (n1 - .5) * 34 + (n3 - .5) * 18; lr += vv * .8; lg += vv; lb += vv * .6;
          // reliefs
          lr = mix(lr, 126 + (n3 - .5) * 50, mo * .85); lg = mix(lg, 108 + (n3 - .5) * 44, mo * .85); lb = mix(lb, 88 + (n3 - .5) * 40, mo * .85);
          var snow = smooth(.62, .95, mo) * smooth(.45, .7, n3) * (al > 20 ? 1 : .3); lr = mix(lr, 238, snow * .8); lg = mix(lg, 242, snow * .8); lb = mix(lb, 246, snow * .8);
          // glaces : Antarctique, Groenland, calotte arctique
          var ice = smooth(66, 72, al + (n1 - .5) * 5);
          var gro = gauss(la, lo, [74, -40], 11, 19) * (la > 59 ? 1 : 0); ice = Math.max(ice, Math.min(1, gro * 1.6));
          if (la < -62) ice = Math.max(ice, smooth(-62, -68, la));
          lr = mix(lr, 236, ice); lg = mix(lg, 244, ice); lb = mix(lb, 250, ice);
          // frange littorale claire
          var fr = (1 - smooth(.45, .75, c)) * .6; lr = mix(lr, 150, fr * .25); lg = mix(lg, 190, fr * .25); lb = mix(lb, 150, fr * .25);
          r = mix(r, lr, landA); g = mix(g, lg, landA); b = mix(b, lb, landA);
        }
        var o = (y * TW + x) * 3; tex[o] = r; tex[o + 1] = g; tex[o + 2] = b;
        /* ---- nuages : plus abondants dans la zone intertropicale et les latitudes moyennes ---- */
        var cn = fbm(cx * 3.6 + 40, cy * 3.6, sl * 3.6, 5, 21), cm = fbm(cx * 1.4 + 9, cy * 1.4, sl * 1.4, 3, 5);
        var band = .1 * Math.exp(-Math.pow((al - 3) / 9, 2)) + .1 * Math.exp(-Math.pow((al - 52) / 14, 2)) - .12 * Math.exp(-Math.pow((al - 25) / 7, 2));
        var cv = cn * .75 + cm * .35 - .3 + band;
        cloud[y * TW + x] = 255 * smooth(.33, .62, cv);
      }
    }
  }

  /** précalcul par pixel (indépendant de la longitude) : ligne de texture, éclairement, voile atmosphérique, décalage de longitude.
      Mis en cache sur le tableau px tant que lat0 ne change pas : une rotation pure autour de l'axe ne coûte plus que le tirage des textures. */
  function prepare(n, px, py, pz, sh, lat0) {
    var p0 = lat0 * D2R, s0 = Math.sin(p0), c0 = Math.cos(p0), TH1 = TH / 180;
    var P = { lat0: lat0, n: n, r0: new Int32Array(n), r1: new Int32Array(n), fy: new Float32Array(n), dl: new Float32Array(n), s: new Float32Array(n), at: new Float32Array(n) };
    for (var m = 0; m < n; m++) {
      var x = px[m], y = py[m], z = pz[m], sp = z * s0 + y * c0; if (sp > 1) sp = 1; else if (sp < -1) sp = -1;
      var la = Math.asin(sp) / D2R, v = (90 - la) * TH1 - .5, y0 = Math.floor(v), fy = v - y0;
      if (y0 < 0) y0 = 0; if (y0 > TH - 2) y0 = TH - 2;
      P.r0[m] = y0 * TW; P.r1[m] = (y0 + 1) * TW; P.fy[m] = fy;
      P.dl[m] = Math.atan2(x, z * c0 - y * s0) / D2R; P.s[m] = sh[m]; var lim = 1 - z; P.at[m] = lim * lim * .55;
    }
    return P;
  }

  /** peint un globe orthographique ombré dans data (RGBA).  n pixels, px/py/pz coordonnées écran unitaires (z vers l'observateur),
      sh éclairement, idx indices de pixels ; lat0/lon0 : point sous le centre ; drift : décalage des nuages (°) */
  function render(n, px, py, pz, sh, idx, data, lat0, lon0, drift) {
    if (!tex) build();
    var P = px._earthPrep;
    if (!P || P.lat0 !== lat0 || P.n !== n) P = px._earthPrep = prepare(n, px, py, pz, sh, lat0);
    var dr = drift || 0, TW1 = TW / 360, r0 = P.r0, r1 = P.r1, fyA = P.fy, dlA = P.dl, sA = P.s, atA = P.at;
    for (var m = 0; m < n; m++) {
      var lo = lon0 + dlA[m], u = (((lo + 540) % 360)) * TW1 - .5, x0 = Math.floor(u), fx = u - x0, fy = fyA[m];
      x0 = ((x0 % TW) + TW) % TW; var x1 = (x0 + 1) % TW, ra = r0[m], rb = r1[m];
      var a = (ra + x0) * 3, b = (ra + x1) * 3, c = (rb + x0) * 3, d = (rb + x1) * 3;
      var w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
      var r = tex[a] * w00 + tex[b] * w10 + tex[c] * w01 + tex[d] * w11, g = tex[a + 1] * w00 + tex[b + 1] * w10 + tex[c + 1] * w01 + tex[d + 1] * w11, bl = tex[a + 2] * w00 + tex[b + 2] * w10 + tex[c + 2] * w01 + tex[d + 2] * w11;
      var isOcean = bl > r * 1.35 + 10;
      var uc = (((lo - dr + 540) % 360)) * TW1 - .5, xc = Math.floor(uc), fcx = uc - xc; xc = ((xc % TW) + TW) % TW; var xc1 = (xc + 1) % TW;
      var ca = (cloud[ra + xc] * (1 - fcx) + cloud[ra + xc1] * fcx) * (1 - fy) + (cloud[rb + xc] * (1 - fcx) + cloud[rb + xc1] * fcx) * fy; ca = ca * .00345;
      var s = sA[m], o = idx[m] * 4, sd = ca * .22;
      r *= 1 - sd; g *= 1 - sd; bl *= 1 - sd;
      r += (246 - r) * ca; g += (249 - g) * ca; bl += (252 - bl) * ca;
      r *= s; g *= s; bl *= s;
      if (isOcean && ca < .4 && s > .86) { var spec = (s - .86) * 5.2 * (1 - ca * 2.2); r += 120 * spec; g += 120 * spec; bl += 100 * spec; }
      var at = atA[m]; r += (86 - r) * at * .55; g += (150 - g) * at * .55; bl += (235 - bl) * at * .5;
      data[o] = r; data[o + 1] = g; data[o + 2] = bl; data[o + 3] = 255;
    }
  }
  S.earth = { render: render, build: function () { if (!tex) build(); } };
})();
