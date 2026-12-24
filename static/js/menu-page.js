/*
 * Icône de la barre du haut : menu des parties de la page.
 * Le thème ne connaît que les titres écrits en Markdown ; quand les titres sont en HTML, son panneau s'ouvre vide
 * et cache l'icône. Ce script le remplit avec les h2 (et les blocs  data-menu="Nom") et gère l'ouverture.
 * Style : static/css/menu-page.css (couleurs : variables --mp-…).   À déclarer dans  page_js.
 */
document.addEventListener('DOMContentLoaded', () => {
  const bouton = document.querySelector('#toc-menu'), panneau = document.querySelector('#top-bar .progress'), nav = panneau && panneau.querySelector('#TableOfContents');
  if (!bouton || !nav) return;
  const cibles = [...document.querySelectorAll('#body-inner h2, #body-inner [data-menu]')];
  if (!cibles.length) { bouton.style.display = 'none'; return; }

  const ul = document.createElement('ul');
  cibles.forEach((c, i) => {
    if (!c.id) c.id = 'partie-' + (i + 1);
    const t = c.cloneNode(true); t.querySelectorAll('.num').forEach(n => n.remove());
    const a = document.createElement('a'); a.href = '#' + c.id;
    a.textContent = c.dataset.menu || t.textContent.replace(/\s*:\s*$/, '').trim();
    a.addEventListener('click', e => {
      e.preventDefault(); ouvrir(false);
      const y = c.getBoundingClientRect().top + window.scrollY - document.querySelector('#top-bar').offsetHeight - 24;
      window.scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', a.href);
    });
    const li = document.createElement('li'); li.append(a); ul.append(li);
  });
  nav.replaceChildren(ul);
  document.documentElement.classList.add('menu-page');

  let ouvert = false, attente;
  const ouvrir = v => { clearTimeout(attente); ouvert = v; if (v) panneau.style.setProperty('--mp-x', bouton.getBoundingClientRect().left - panneau.parentNode.getBoundingClientRect().left + 'px'); panneau.classList.toggle('ouvert', v); bouton.classList.toggle('ouvert', v); bouton.setAttribute('aria-expanded', v); };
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
