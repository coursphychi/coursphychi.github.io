/*
 * Icône de la barre du haut : menu des parties de la page, sur tout le site.
 * Le thème ne connaît que les titres écrits en Markdown ; quand les titres sont en HTML, son panneau s'ouvre vide et cache l'icône.
 * Ce script reconstruit la liste et gère l'ouverture :
 *   - 1er niveau : les h2, et les blocs  data-menu="Nom"  ;
 *   - 2e niveau : les h3 si le thème les listait déjà (cours), les rubriques .ch-cat sur les pages de chapitre ;
 *   - aucune partie : l'icône est masquée.
 * Style : static/css/menu-page.css (couleurs : variables --mp-…). Chargement : layouts/partials/custom-header.html.
 */
document.addEventListener('DOMContentLoaded', () => {
  const bouton = document.querySelector('#toc-menu'), panneau = document.querySelector('#top-bar .progress'), nav = panneau && panneau.querySelector('#TableOfContents');
  if (!bouton || !nav) return;
  const anciens = new Map([...nav.querySelectorAll('a')].map(a => [decodeURIComponent(a.hash.slice(1)), a]));
  const h3 = [...document.querySelectorAll('#body-inner h3')].some(h => anciens.has(h.id));
  const cibles = [...document.querySelectorAll('#body-inner h2, #body-inner [data-menu], #body-inner .ch-cat' + (h3 ? ', #body-inner h3' : ''))].filter(c => c.getClientRects().length);
  if (!cibles.length) { bouton.style.display = 'none'; return; }

  const ul = document.createElement('ul'); let sous = null;
  cibles.forEach((c, i) => {
    if (!c.id) c.id = 'partie-' + (i + 1);
    const a = document.createElement('a'), ancien = anciens.get(c.id); a.href = '#' + c.id;
    if (c.dataset.menu) a.textContent = c.dataset.menu;
    else if (ancien) a.innerHTML = ancien.innerHTML; /* formules comprises */
    else { const t = (c.querySelector('.ch-lab') || c).cloneNode(true); t.querySelectorAll('.num, .anchor').forEach(n => n.remove()); a.textContent = t.textContent; }
    const fin = a.lastChild; if (fin && fin.nodeType === 3) fin.textContent = fin.textContent.replace(/\s*:?\s*$/, '');
    a.addEventListener('click', e => {
      e.preventDefault(); ouvrir(false);
      const y = c.getBoundingClientRect().top + window.scrollY - document.querySelector('#top-bar').offsetHeight - 24;
      window.scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', a.href);
      c.classList.remove('mp-vise'); void c.offsetWidth; c.classList.add('mp-vise'); setTimeout(() => c.classList.remove('mp-vise'), 1800);
    });
    const li = document.createElement('li'); li.append(a);
    if (c.matches('h3, .ch-cat') && ul.lastChild) { if (!sous) { sous = document.createElement('ul'); ul.lastChild.append(sous); } sous.append(li); }
    else { sous = null; ul.append(li); }
  });
  nav.replaceChildren(ul);
  document.documentElement.classList.add('menu-page');

  let ouvert = false, attente;
  const ouvrir = v => { clearTimeout(attente); ouvert = v; if (v) { const g = panneau.parentNode.getBoundingClientRect().left; panneau.style.setProperty('--mp-x', Math.max(8 - g, Math.min(bouton.getBoundingClientRect().left, document.documentElement.clientWidth - panneau.offsetWidth - 12) - g) + 'px'); } panneau.classList.toggle('ouvert', v); bouton.classList.toggle('ouvert', v); bouton.setAttribute('aria-expanded', v); };
  bouton.tabIndex = 0;
  Object.entries({ role: 'button', 'aria-label': 'Parties de la page', 'aria-expanded': 'false' }).forEach(([k, v]) => bouton.setAttribute(k, v));
  [bouton, panneau].forEach(z => {
    z.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') ouvrir(true); });
    z.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearTimeout(attente); attente = setTimeout(() => ouvrir(false), 220); } });
  });
  let doigt = false;
  bouton.addEventListener('pointerdown', e => { doigt = e.pointerType !== 'mouse'; });
  bouton.addEventListener('click', () => { ouvrir(doigt ? !ouvert : true); });
  bouton.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ouvrir(!ouvert); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && ouvert) ouvrir(false); });
  document.addEventListener('pointerdown', e => { if (ouvert && !panneau.contains(e.target) && !bouton.contains(e.target)) ouvrir(false); });
  document.addEventListener('focusin', e => { if (ouvert && !panneau.contains(e.target) && !bouton.contains(e.target)) ouvrir(false); });
});
