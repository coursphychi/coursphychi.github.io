/* Pages « La Terre » : globe orthographique qui tourne dans l'en-tête (.ter-globe).
   Nécessite js/terre-geo.js (masque terre/mer Natural Earth, domaine public). Le globe est dessiné pixel par pixel
   à basse résolution puis agrandi par le navigateur ; il s'arrête hors de l'écran et avec « réduire les animations ». */
(function () {
  'use strict';
  function init() {
    var box = document.querySelector('.ter-globe');
    if (!box || !window.Soleil || !Soleil.geo) return;
    var N = 340, cv = document.createElement('canvas'); cv.width = cv.height = N; box.appendChild(cv);
    var g = cv.getContext('2d'), img = g.createImageData(N, N), d = img.data;
    var R = N * 0.44, cx = N / 2, cy = N / 2, D2R = Math.PI / 180, mask = Soleil.geo.mask(), MW = Soleil.geo.W, MH = Soleil.geo.H;
    var px = [], py = [], pz = [], sh = [], ix = [];
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
      var x = (i + .5 - cx) / R, y = -(j + .5 - cy) / R, r2 = x * x + y * y;
      if (r2 >= 1) continue;
      var z = Math.sqrt(1 - r2);
      px.push(x); py.push(y); pz.push(z); ix.push((j * N + i) * 4);
      sh.push(0.24 + 0.76 * Math.max(0, -0.38 * x + 0.42 * y + 0.82 * z));
    }
    var lat0 = 22 * D2R, s0 = Math.sin(lat0), c0 = Math.cos(lat0);
    function render(lon0) {
      for (var m = 0; m < px.length; m++) {
        var x = px[m], y = py[m], z = pz[m];
        var la = Math.asin(z * s0 + y * c0) / D2R, lo = lon0 + Math.atan2(x, z * c0 - y * s0) / D2R;
        var mx = Math.floor((((lo + 540) % 360) / 360) * MW), my = Math.floor((90 - la) / 180 * MH);
        if (my < 0) my = 0; if (my >= MH) my = MH - 1;
        var land = mask[my * MW + mx], s = sh[m], r, gg, b, al = Math.abs(la);
        if (land) {
          if (al > 66) { r = 232; gg = 242; b = 250; }
          else { var t = Math.min(1, Math.max(0, (al - 18) / 40)); r = 74 + 60 * t; gg = 158 - 20 * t; b = 82 + 10 * t; if (al < 28 && al > 12 && Math.abs(lo % 360) < 60) { r += 40; gg += 10; } }
        } else { r = 24 + 10 * z; gg = 92 + 36 * z; b = 176 + 30 * z; }
        var o = ix[m];
        d[o] = r * s; d[o + 1] = gg * s; d[o + 2] = b * s; d[o + 3] = 255;
        if (!land && s > .88 && z > .6) { var sp = (s - .88) * 4; d[o] += 90 * sp; d[o + 1] += 90 * sp; d[o + 2] += 60 * sp; }
      }
      g.putImageData(img, 0, 0);
      // halo atmosphérique (par-dessus, en mode « lighter »)
      g.save(); g.globalCompositeOperation = 'lighter';
      var h = g.createRadialGradient(cx, cy, R * .8, cx, cy, R); h.addColorStop(0, 'rgba(120,200,255,0)'); h.addColorStop(1, 'rgba(140,215,255,.35)');
      g.fillStyle = h; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill(); g.restore();
    }
    var lon = -25, last = 0, vis = true, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    render(lon);
    if (reduce) return;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }, { threshold: 0 }).observe(box);
    (function tick(ms) {
      requestAnimationFrame(tick);
      if (!vis || document.hidden || ms - last < 90) return;
      lon += (ms - last) / 1000 * 5; last = ms; render(lon);
    })(0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
