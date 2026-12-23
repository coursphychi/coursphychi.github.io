/* Accueil « Une histoire du vivant » : l'arbre (#viv-arbre), la courbe de population (#viv-courbe) et l'œil de HAL qui parle (#viv-hal). */
(function () {
  'use strict';
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, borne = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2;
  function toile(id, W, H, dessine) {
    const cv = document.getElementById(id); if (!cv) return; const dpr = Math.min(2, window.devicePixelRatio || 1), g = cv.getContext('2d'); cv.width = W * dpr; cv.height = H * dpr; let visible = true, t0 = null; new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(cv);
    const image = t => { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); dessine(g, t); }; if (calme) return image(99); (function boucle(ms) { requestAnimationFrame(boucle); if (ms == null || !visible || document.hidden) return; if (t0 == null) t0 = ms; image((ms - t0) / 1000); })();
  }

  /* ---- l'arbre : une origine, trois branches maîtresses, des rameaux dont beaucoup s'arrêtent en chemin */
  let h = 20; const alea = () => { h = (h * 16807) % 2147483647; return h / 2147483647; }, B = [], COUL = ['#2a6fb0', '#e0503f', '#2c7a55'];
  const pt = (b, u) => { const v = 1 - u; return [v * v * v * b.p[0] + 3 * v * v * u * b.p[2] + 3 * v * u * u * b.p[4] + u * u * u * b.p[6], v * v * v * b.p[1] + 3 * v * v * u * b.p[3] + 3 * v * u * u * b.p[5] + u * u * u * b.p[7]]; };
  function rameau(m, u, n, c) { /* pousse sur la branche m, à la fraction u */
    const [x, y] = pt(m, u), [x2, y2] = pt(m, Math.min(1, u + .04)), a = Math.atan2(y2 - y, x2 - x) + (alea() < .5 ? -1 : 1) * (.45 + alea() * .5), L = (n === 1 ? 74 : 34) * (.7 + alea() * .6), fx = borne(x + Math.cos(a) * L * 1.4, 14, 1046), fy = borne(y + Math.max(.12, Math.sin(a)) * L * .72, y + 6, 240);
    const b = { p: [x, y, x + (x2 - x) * 3, y + (y2 - y) * 3, fx - (fx - x) * .3, fy - (fy - y) * .55, fx, fy], t: m.t + u * m.d, d: .5 + alea() * .6, w: n === 1 ? 3 : 1.8, c, f: alea() < .62 }; B.push(b); if (n < 2) for (let i = 0; i < 2; i++) rameau(b, .35 + .35 * i + alea() * .15, n + 1, c);
  }
  [176, 530, 884].forEach((x, i) => { const b = { p: [530, 16, 530, 96, x, 84, x, 262], t: 0, d: 2.4, w: 9, c: COUL[i], m: true }; B.push(b); [.3, .42, .52, .62, .71, .8, .88].forEach(u => rameau(b, u + alea() * .05, 1, COUL[i])); });
  toile('viv-arbre', 1060, 262, (g, t) => {
    g.lineCap = 'round'; B.slice().sort((a, b) => a.w - b.w).forEach(b => {
      const p = borne((t - b.t) / b.d, 0, 1); if (!p) return; const n = b.m ? 60 : 14; if (!b.m) { g.beginPath(); for (let i = 0; i <= n; i++) { const A = pt(b, i / n * p); g.lineTo(A[0], A[1]); } g.lineWidth = b.w; g.strokeStyle = b.c; g.globalAlpha = .7; g.stroke(); } else for (let i = 0; i < n * p; i++) { const u = i / n, v = Math.min(p, (i + 1) / n), A = pt(b, u), Z = pt(b, v); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(Z[0], Z[1]); g.lineWidth = b.w * (1 - .35 * u); g.strokeStyle = u < .22 ? '#6d5a3a' : b.c; g.stroke(); } g.globalAlpha = 1;
      if (p === 1 && !b.m) { const [x, y] = pt(b, 1), k = borne((t - b.t - b.d) * 3, 0, 1), s = Math.sin(t * 1.3 + x) * .12; if (b.f) { g.save(); g.translate(x, y); g.rotate(Math.atan2(b.p[7] - b.p[5], b.p[6] - b.p[4]) + s); g.beginPath(); g.ellipse(6 * k, 0, 8 * k, 4 * k, 0, 0, TAU); g.fillStyle = b.c; g.fill(); g.restore(); } else { g.beginPath(); g.arc(x, y, 3 * k, 0, TAU); g.fillStyle = '#f5efdd'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = b.c; g.stroke(); } }
    });
    g.beginPath(); g.arc(530, 16, 9, 0, TAU); g.fillStyle = '#6d5a3a'; g.fill();
  });

  /* ---- population mondiale de 1700 à 2100, en milliards (ONU et HYDE, valeurs arrondies) */
  const P = [[1700, .6], [1800, .98], [1850, 1.26], [1900, 1.65], [1927, 2], [1950, 2.5], [1975, 4.1], [2000, 6.2], [2025, 8.2], [2050, 9.7], [2084, 10.3], [2100, 10.2]];
  function pop(a) { let i = 0; while (i < P.length - 2 && P[i + 1][0] < a) i++; const pente = k => k <= 0 || k >= P.length - 1 ? 0 : (P[k + 1][1] - P[k - 1][1]) / (P[k + 1][0] - P[k - 1][0]), L = P[i + 1][0] - P[i][0], s = (a - P[i][0]) / L; return (2 * s * s * s - 3 * s * s + 1) * P[i][1] + (s * s * s - 2 * s * s + s) * L * pente(i) + (3 * s * s - 2 * s * s * s) * P[i + 1][1] + (s * s * s - s * s) * L * pente(i + 1); }
  toile('viv-courbe', 340, 176, (g, t) => {
    const X = a => 18 + (a - 1700) / 400 * 304, Y = p => 156 - p * 12.4, fin = 1700 + 400 * borne(t / 3.2, 0, 1), an = Math.min(fin, 2025); g.strokeStyle = 'rgba(140,190,255,.16)'; g.lineWidth = 1; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(18, 156 - i * 25); g.lineTo(322, 156 - i * 25); g.stroke(); }
    const d = g.createLinearGradient(0, 20, 0, 156); d.addColorStop(0, 'rgba(92,200,255,.42)'); d.addColorStop(1, 'rgba(92,200,255,0)'); g.beginPath(); g.moveTo(X(1700), 156); for (let a = 1700; a <= fin; a += 4) g.lineTo(X(a), Y(pop(a))); g.lineTo(X(fin), 156); g.fillStyle = d; g.fill();
    g.beginPath(); for (let a = 1700; a <= an; a += 4) g.lineTo(X(a), Y(pop(a))); g.lineWidth = 4; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#5cc8ff'; g.stroke(); if (fin > 2025) { g.beginPath(); g.setLineDash([2, 8]); for (let a = 2025; a <= fin; a += 4) g.lineTo(X(a), Y(pop(a))); g.stroke(); g.setLineDash([]); }
    const x = X(an), y = Y(pop(an)); if (fin > 2025) { const r = 7 + (t * 1.2 % 1) * 16; g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = 2; g.strokeStyle = `rgba(255,179,107,${1 - (t * 1.2 % 1)})`; g.stroke(); } g.beginPath(); g.arc(x, y, 6.5, 0, TAU); g.fillStyle = '#ffb36b'; g.fill();
  });

  /* ---- HAL : un clic, et il répond */
  const hal = document.getElementById('viv-hal'), son = document.getElementById('viv-son'); if (hal && son) { hal.addEventListener('click', () => { son.currentTime = 0; son.play(); }); son.addEventListener('play', () => hal.classList.add('parle')); ['ended', 'pause'].forEach(e => son.addEventListener(e, () => hal.classList.remove('parle'))); }
})();
