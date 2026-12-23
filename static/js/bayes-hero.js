/* Bannière de la page « Inférences bayésiennes » (#by-jetons) et carte de l'accueil « Une histoire du vivant » (#viv-jetons) :
   des jetons rouges et bleus, comme une croyance qui penche d'un côté ou de l'autre selon la position de la souris. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, borne = (v, a, b) => Math.max(a, Math.min(b, v)), calme = matchMedia('(prefers-reduced-motion: reduce)').matches; let mx = 0, vu = -9;
  addEventListener('pointermove', e => { mx = e.clientX; vu = performance.now() / 1000; }, { passive: true });
  function jeton(g, x, y, r, c, ex) {
    ex = Math.max(.04, Math.abs(ex)); g.save(); g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(x + r * .1, y + r * .28, r, r, 0, 0, TAU); g.fill(); g.translate(x, y); g.scale(ex, 1); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = c; g.fill();
    g.strokeStyle = '#fff4dc'; g.lineWidth = r * .24; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(0, 0, r * .87, i * TAU / 6 - .17, i * TAU / 6 + .17); g.stroke(); } g.lineWidth = r * .06; g.beginPath(); g.arc(0, 0, r * .62, 0, TAU); g.stroke(); g.restore();
  }
  function tapis(cv, cols, rangs) {
    const pas = 44, W = cols * pas, H = rangs * pas + 6, dpr = Math.min(2, window.devicePixelRatio || 1), g = cv.getContext('2d'); cv.width = W * dpr; cv.height = H * dpr;
    let h = 5, p = .5, avant = 0, visible = true; const alea = () => { h = (h * 16807) % 2147483647; return h / 2147483647; }, J = Array.from({ length: cols * rangs }, (_, i) => ({ s: borne((i % cols) / (cols - 1) * .8 + alea() * .2, .01, .99), a: 1 }));
    new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(cv);
    function dessine(dt) { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); J.forEach((j, i) => { j.a += ((j.s < p ? 1 : -1) - j.a) * (1 - Math.exp(-9 * dt)); jeton(g, (i % cols + .5) * pas, ((i / cols | 0) + .5) * pas, 18.5, j.a > 0 ? '#e04a35' : '#2f73d6', j.a); }); }
    function image(ms) { requestAnimationFrame(image); if (!visible || document.hidden) return; const t = ms / 1000, dt = Math.min(.1, t - avant), b = cv.getBoundingClientRect(); avant = t; const v = t - vu < 4 ? borne((mx - b.left) / b.width, .02, .98) : .5 + .38 * Math.sin(t * .6); p += (v - p) * (1 - Math.exp(-5 * dt)); dessine(dt); }
    dessine(9); if (!calme) requestAnimationFrame(image);
  }
  const a = document.getElementById('by-jetons'), b = document.getElementById('viv-jetons'); if (a) tapis(a, 20, 5); if (b) tapis(b, 8, 4);
})();
