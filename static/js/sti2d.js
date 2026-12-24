/*
 * Terminale STI2D : cases à cocher mémorisées dans le navigateur (rien n'est envoyé).
 * - pages de chapitre : liste « À retenir » (encart coeur, items « - [ ] … ») et compteur ;
 * - page d'accueil : case « Vu » et avancement de chaque chapitre.
 * Clé « coursphychi-sti2d » : { chapitre: { vu: true, faits: ["empreinte", …], total: 8 } }
 */
(function () {
  var CLE = 'coursphychi-sti2d';
  function lire() { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } }
  function ecrire(d) { try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {} }
  function empreinte(t) { var h = 5381; t = t.replace(/\s+/g, ' ').trim(); for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h.toString(36); }

  function retenir() {
    var tete = document.querySelector('.sti[data-sti]'); if (!tete) return;
    var page = tete.dataset.sti, cases = [], d = lire(), faits = (d[page] || {}).faits || [];
    var notice = document.querySelector('.notice--coeur'); if (!notice) return;
    notice.querySelectorAll('li input[type="checkbox"]').forEach(function (c) {
      var li = c.closest('li'), k = empreinte(li.textContent), tx = document.createElement('label'), f = li.querySelector('.f');
      tx.className = 'tx';
      while (li.firstChild) tx.appendChild(li.firstChild);
      li.appendChild(tx); if (f) li.appendChild(f);
      li.classList.add('sti-item'); c.disabled = false; c.checked = faits.indexOf(k) >= 0; li.classList.toggle('fait', c.checked);
      c.addEventListener('change', function () { li.classList.toggle('fait', c.checked); compte(true); });
      cases.push({ c: c, k: k });
    });
    if (!cases.length) return;
    var b = document.createElement('span'); b.className = 'sti-compte'; b.setAttribute('aria-live', 'polite');
    notice.querySelector('.notice__entete').appendChild(b);
    function compte(garde) {
      var n = cases.filter(function (x) { return x.c.checked; });
      b.innerHTML = '<i style="--part:' + n.length / cases.length + '"></i>' + n.length + ' / ' + cases.length;
      b.title = n.length + ' acquis sur ' + cases.length;
      if (!garde) return;
      var d = lire(); d[page] = d[page] || {}; d[page].faits = n.map(function (x) { return x.k; }); d[page].total = cases.length; ecrire(d);
    }
    compte(false);
  }

  function accueil() {
    var L = document.querySelectorAll('.sti-chap'); if (!L.length) return;
    var bilan = document.querySelector('.sti-bilan'), d = lire();
    function total() { if (bilan) { var n = document.querySelectorAll('.sti-chap .vu input:checked').length; bilan.innerHTML = '<i style="--part:' + n / L.length + '"></i>' + n + (n > 1 ? ' chapitres vus sur ' : ' chapitre vu sur ') + L.length; } }
    L.forEach(function (li) {
      var p = li.dataset.sti, e = d[p] || {}, c = li.querySelector('.vu input'), a = li.querySelector('.av');
      c.disabled = false; c.checked = !!e.vu; li.classList.toggle('fait', c.checked);
      if (e.total && e.faits && e.faits.length) { a.hidden = false; a.innerHTML = '<i style="--part:' + e.faits.length / e.total + '"></i>'; a.title = e.faits.length + ' points acquis sur ' + e.total; }
      c.addEventListener('change', function () { var d = lire(); d[p] = d[p] || {}; d[p].vu = c.checked; ecrire(d); li.classList.toggle('fait', c.checked); total(); });
    });
    total();
  }

  /* Quiz (quizdown, shadow DOM) : en mode sombre, bleu de plan au lieu du gris de theme-sombre.js */
  var BLEU = '.quizdown-content{--quizdown-color-secondary:#1d3f5f !important;--quizdown-color-text:#eaf4fb !important;--quizdown-color-primary:ACC !important;color:#eaf4fb !important}' +
    '.card{background:#17344f !important;box-shadow:0 0 0 1px #45698a !important}button{background-color:#21507a !important;color:#eaf4fb !important}button:disabled{background-color:#1b4267 !important;color:#7f9db5 !important}button:hover:not(:disabled){background-color:#2d6d9c !important}code{background-color:#1d3f5f !important}';
  /* Image d'une question, <span class="q-img"><img …></span> après l'énoncé : colonne à droite, centrée en hauteur ; sur téléphone, centrée sous l'énoncé */
  var IMAGES = '.q-img{display:flex;align-items:center;justify-content:center}.q-img img{display:block;max-width:100%;max-height:215px;margin:0}' +
    '@media (min-width:761px){.animated:has(.q-img){position:relative;padding-right:215px;min-height:235px}.q-img{position:absolute;top:0;bottom:0;right:10px;width:180px}}' +
    '@media (max-width:760px){.q-img{margin:14px 0 4px}.q-img img{max-width:62%;max-height:150px}.q-img a{display:contents}.row button{padding:.5rem .6rem !important}}';
  function quiz() {
    var sombre = document.documentElement.getAttribute('data-theme') === 'sombre';
    document.querySelectorAll('.quizdown').forEach(function (q) {
      var r = q.shadowRoot; if (!r) return;
      if (!r.getElementById('quiz-images')) { var im = document.createElement('style'); im.id = 'quiz-images'; im.textContent = IMAGES; r.appendChild(im); }
      var st = r.getElementById('quiz-sti'); if (st) st.remove();
      if (!sombre) return;
      st = document.createElement('style'); st.id = 'quiz-sti'; st.textContent = BLEU.replace('ACC', getComputedStyle(document.documentElement).getPropertyValue('--acc') || '#7cc0ff'); r.appendChild(st);
    });
  }
  function suivreQuiz() {
    if (!document.querySelector('.quizdown')) return;
    new MutationObserver(function () { setTimeout(quiz, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    var n = 0, t = setInterval(function () { quiz(); if (++n > 13) clearInterval(t); }, 400);
  }

  function init() { retenir(); accueil(); suivreQuiz(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
