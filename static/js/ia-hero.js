/* Bannière de la page « Intelligence artificielle » : un œil humain et le même œil en pixels, qui suivent la souris et clignent. */
(function () {
  'use strict';
  const cv = document.getElementById('ia-yeux'); if (!cv) return;
  const W = 760, H = 230, TAU = Math.PI * 2, ENCRE = '#17173a', dpr = Math.min(2, window.devicePixelRatio || 1), g = cv.getContext('2d'), petit = document.createElement('canvas');
  cv.width = W * dpr; cv.height = H * dpr;
  function oeil(g, cx, cy, R, ouv, dx, dy, iris) {
    const h = R * .62 * Math.max(.02, ouv), forme = () => { g.beginPath(); g.moveTo(cx - R, cy); g.quadraticCurveTo(cx, cy - 2 * h, cx + R, cy); g.quadraticCurveTo(cx, cy + 2 * h, cx - R, cy); g.closePath(); };
    const x = cx + dx * R * .38, y = cy + dy * R * .2, r = R * .46;
    g.save(); forme(); g.fillStyle = '#fff'; g.fill(); g.clip(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = iris; g.fill(); g.lineWidth = R * .022; g.strokeStyle = 'rgba(23,23,58,.45)';
    for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; g.beginPath(); g.moveTo(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55); g.lineTo(x + Math.cos(a) * r * .93, y + Math.sin(a) * r * .93); g.stroke(); }
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = R * .05; g.strokeStyle = ENCRE; g.stroke(); g.beginPath(); g.arc(x, y, r * .5, 0, TAU); g.fillStyle = ENCRE; g.fill(); g.beginPath(); g.arc(x - r * .22, y - r * .28, r * .17, 0, TAU); g.fillStyle = '#fff'; g.fill();
    g.restore(); forme(); g.lineWidth = R * .07; g.lineJoin = 'round'; g.strokeStyle = ENCRE; g.stroke();
  }
  function pixels(cx, cy, R, ouv, dx, dy, iris) {
    const n = 26, m = 18; petit.width = n * 4; petit.height = m * 4; const p = petit.getContext('2d', { willReadFrequently: true }); oeil(p, n * 2, m * 2, n * 1.85, ouv, dx, dy, iris);
    const d = p.getImageData(0, 0, n * 4, m * 4).data, c = 2 * R * 1.08 / n, x0 = cx - n * c / 2, y0 = cy - m * c / 2;
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { let r = 0, v = 0, b = 0, a = 0; for (let k = 0; k < 16; k++) { const q = ((j * 4 + (k >> 2)) * n * 4 + i * 4 + (k & 3)) * 4, w = d[q + 3]; r += d[q] * w; v += d[q + 1] * w; b += d[q + 2] * w; a += w; } if (a < 1600) continue; g.fillStyle = `rgb(${r / a | 0},${v / a | 0},${b / a | 0})`; g.fillRect(x0 + i * c + .7, y0 + j * c + .7, c - 1.4, c - 1.4); }
  }
  let mx = 0, my = 0, vu = -9, dx = 0, dy = 0, cl = 3, avant = 0, visible = true; const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, borne = v => Math.max(-1, Math.min(1, v));
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; vu = performance.now() / 1000; }, { passive: true });
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(cv);
  function dessine(ouv) { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); oeil(g, 215, H / 2, 150, ouv, dx, dy, '#ff5c4d'); pixels(545, H / 2, 150, ouv, dx, dy, '#3a5bff'); }
  function image(ms) {
    requestAnimationFrame(image); if (!visible || document.hidden) return; const t = ms / 1000, dt = Math.min(.1, t - avant), b = cv.getBoundingClientRect(), suit = t - vu < 4, k = 1 - Math.exp(-7 * dt); avant = t;
    dx += k * ((suit ? borne((mx - b.left - b.width / 2) / (innerWidth * .4)) : Math.sin(t * .7) * .8) - dx); dy += k * ((suit ? borne((my - b.top - b.height / 2) / (innerHeight * .4)) : Math.sin(t * 1.1) * .4) - dy);
    if (t > cl) cl = t + 2.5 + Math.random() * 3.5; const f = cl - t; dessine(f < .22 ? Math.abs(f - .11) / .11 : 1);
  }
  dessine(1); if (!calme) requestAnimationFrame(image);
})();
