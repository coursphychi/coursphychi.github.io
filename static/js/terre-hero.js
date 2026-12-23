/* Pages « La Terre » : globe orthographique qui tourne dans l'en-tête (.ter-globe).
   Nécessite js/terre-geo.js (masque terre/mer Natural Earth, domaine public) et js/terre-earth.js (texture générée : biomes, nuages). Le globe est dessiné pixel par pixel
   à basse résolution puis agrandi par le navigateur ; il s'arrête hors de l'écran et avec « réduire les animations ». */
(function () {
  'use strict';
  function init() {
    var box = document.querySelector('.ter-globe');
    if (!box || !window.Soleil || !Soleil.geo) return;
    var N = 340, cv = document.createElement('canvas'); cv.width = cv.height = N; box.appendChild(cv);
    var g = cv.getContext('2d'), img = g.createImageData(N, N), d = img.data;
    var R = N * 0.44, cx = N / 2, cy = N / 2;
    var px = [], py = [], pz = [], sh = [], ix = [];
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
      var x = (i + .5 - cx) / R, y = -(j + .5 - cy) / R, r2 = x * x + y * y;
      if (r2 >= 1) continue;
      var z = Math.sqrt(1 - r2);
      px.push(x); py.push(y); pz.push(z); ix.push(j * N + i);
      sh.push(0.24 + 0.76 * Math.max(0, -0.38 * x + 0.42 * y + 0.82 * z));
    }
    var lat0 = 22;
    function render(lon0) {
      if (Soleil.earth) Soleil.earth.render(px.length, px, py, pz, sh, ix, d, lat0, lon0, lon0 * .06);
      g.putImageData(img, 0, 0);
      // halo atmosphérique (par-dessus, en mode « lighter »)
      g.save(); g.globalCompositeOperation = 'lighter';
      var h = g.createRadialGradient(cx, cy, R * .8, cx, cy, R); h.addColorStop(0, 'rgba(120,200,255,0)'); h.addColorStop(1, 'rgba(140,215,255,.3)');
      g.fillStyle = h; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill(); g.restore();
    }
    var lon = -25, last = 0, vis = true, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    render(lon);
    if (reduce) return;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; }, { threshold: 0 }).observe(box);
    (function tick(ms) {
      requestAnimationFrame(tick);
      if (!vis || document.hidden || ms - last < 32) return;
      lon += Math.min(.1, (ms - last) / 1000) * 5; last = ms; render(lon);
    })(0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
