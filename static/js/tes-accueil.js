/* Accueil TES : un paysage dont le ciel est fait des bandes de réchauffement (1850 à aujourd'hui), avec un glacier, des éoliennes et un arbre du vivant. Trois zones cliquables. */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const boite = document.getElementById('tes-scene'), D = window.CLIMAT; if (!boite || !D) return;
  const W = 1080, H = 400, T = D.temperature.map(t => t[0]), l = W / T.length;
  const ECH = [[-.25, 8, 48, 107], [0, 33, 113, 181], [.2, 107, 174, 214], [.38, 198, 219, 239], [.5, 254, 224, 210], [.7, 252, 146, 114], [.95, 239, 59, 44], [1.25, 165, 15, 21], [1.6, 84, 0, 12]];
  const coul = v => { let i = 0; while (i < ECH.length - 2 && ECH[i + 1][0] < v) i++; const a = ECH[i], b = ECH[i + 1], u = Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0]))); return 'rgb(' + [1, 2, 3].map(k => Math.round(a[k] + (b[k] - a[k]) * u)).join() + ')'; };
  const ciel = T.map((v, i) => `<rect class="b" style="animation-delay:${(i * 7)}ms" x="${(i * l).toFixed(1)}" width="${(l + .6).toFixed(1)}" height="${H}" fill="${coul(v)}"/>`).join('');
  const eolienne = (x, y, k, d) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-3 0 L-6 190 L6 190 L3 0Z" fill="#fff"/><g class="pale" style="animation-duration:${d}s">${[0, 120, 240].map(a => `<path transform="rotate(${a})" d="M-3 0 C-9 -26 -5 -70 0 -96 C4 -70 5 -26 3 0Z" fill="#fff"/>`).join('')}</g><circle r="7" fill="#fff"/><circle r="3" fill="#14213d"/></g>`;
  /* arbre : ramification régulière, tirage fixe pour garder toujours la même silhouette */
  let h = 7; const al = () => { h = (h * 16807) % 2147483647; return h / 2147483647; }; let bois = '', feuilles = '';
  (function rameau(x, y, a, L, n) { const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L, c = (al() - .5) * L * .3; bois += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${((x + x2) / 2 + c).toFixed(1)} ${((y + y2) / 2).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke-width="${(1.3 * Math.pow(1.62, n)).toFixed(1)}"/>`; if (!n) { feuilles += `<circle class="fe" style="animation-delay:${(al() * -4).toFixed(1)}s" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${(5 + al() * 5).toFixed(1)}" fill="${['#2f8f5b', '#57b36a', '#8fcf6d', '#f2c14e'][Math.floor(al() * 4)]}"/>`; return; } rameau(x2, y2, a - .28 - al() * .28, L * (.7 + al() * .12), n - 1); rameau(x2, y2, a + .28 + al() * .28, L * (.7 + al() * .12), n - 1); })(915, 336, -Math.PI / 2, 66, 5);
  boite.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Paysage : un glacier, des éoliennes et un arbre sous un ciel fait des bandes de réchauffement">
<g>${ciel}</g>
<a href="./climat/" aria-label="Science, climat et société"><rect width="360" height="${H}" fill="transparent"/><g class="mo"><path d="M-10 330 L92 168 L136 214 L206 112 L292 236 L330 206 L430 330Z" fill="#24507f"/><path d="M206 112 L252 178 L228 170 L210 194 L190 166 L166 171Z M92 168 L117 194 L98 192 L84 206 L68 206Z" fill="#fff"/><path d="M206 112 L292 236 L330 206 L430 330 L240 330 L226 210Z" fill="#14213d" opacity=".22"/></g></a>
<path d="M0 318 C150 276 270 330 420 306 S700 262 840 300 S1010 316 1080 292 V400 H0Z" fill="#3f8f6b"/>
<a href="./energie/" aria-label="Le futur des énergies"><rect x="360" width="370" height="${H}" fill="transparent"/><g class="mo">${eolienne(560, 128, 1, 7)}${eolienne(452, 186, .68, 5.4)}${eolienne(664, 174, .72, 6)}</g></a>
<path d="M0 350 C190 316 330 372 540 342 S880 312 1080 344 V400 H0Z" fill="#216349"/>
<a href="./vivant/" aria-label="Une histoire du vivant"><rect x="740" width="340" height="${H}" fill="transparent"/><g class="mo"><g fill="none" stroke="#2b1d16" stroke-linecap="round">${bois}</g>${feuilles}</g></a>
</svg>`;
});
