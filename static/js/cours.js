/* ==================================================================
   cours.js — scripts communs des pages de cours
   À placer dans : static/js/cours.js
   Chargé dans chaque page par : <script src="/js/cours.js" defer></script>
   ================================================================== */
(function () {
  'use strict';
  /* ---------------- Mode révision ---------------- */
  (function () {
    var btn = document.querySelector('.nt-quiz-toggle');
    if (!btn) { return; }
    var holes = Array.prototype.slice.call(document.querySelectorAll('.nt-hole'));
    function reveal(h) { if (document.body.classList.contains('nt-quiz')) { h.classList.toggle('nt-shown'); } }
    holes.forEach(function (h) {
      h.addEventListener('click', function () { reveal(h); });
      h.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(h); }
      });
    });
    btn.addEventListener('click', function () {
      var on = document.body.classList.toggle('nt-quiz');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      holes.forEach(function (h) {
        h.classList.remove('nt-shown');
        if (on) { h.setAttribute('tabindex', '0'); h.setAttribute('role', 'button'); }
        else { h.removeAttribute('tabindex'); h.removeAttribute('role'); }
      });
    });
  })();

  /* ---------------- Bilan des quiz ----------------
     Quand un quiz affiche son bilan (score dans .nt-big-score), on ne montre plus que lui :
     les réponses de la dernière question sont masquées, le bilan est centré et précédé d'un emoji
     adapté au score. Fonctionne pour tous les moteurs de quiz des pages, sans les modifier. */
  (function () {
    function emoji(r) { return r >= 1 ? '\uD83C\uDFC6' : (r >= 0.75 ? '\uD83C\uDF89' : (r >= 0.5 ? '\uD83D\uDC4D' : '\uD83D\uDCDA')); }   /* 🏆 🎉 👍 📚 */
    function maj() {
      Array.prototype.forEach.call(document.querySelectorAll('.nt-quizlab, .nt-lab'), function (lab) {
        var sc = lab.querySelector('.nt-big-score');
        if (!sc) { lab.classList.remove('nt-bilan'); return; }
        lab.classList.add('nt-bilan');
        if (sc.getAttribute('data-emoji')) { return; }
        var m = (sc.textContent || '').match(/(\d+)\s*\/\s*(\d+)/);
        if (!m) { return; }
        var e = document.createElement('span'); e.className = 'nt-bilan-emoji'; e.setAttribute('aria-hidden', 'true'); e.textContent = emoji(+m[1] / Math.max(1, +m[2]));
        sc.parentNode.insertBefore(e, sc); sc.setAttribute('data-emoji', '1');
      });
    }
    var attente = null;
    new MutationObserver(function () { if (!attente) { attente = setTimeout(function () { attente = null; maj(); }, 30); } }).observe(document.body, { childList: true, subtree: true });
    maj();
  })();

  /* ---------------- Agrandir une animation, et mode projection ----------------
     - un bouton « agrandir » sur chaque animation (cours en classe, petits écrans) ; Échap pour revenir ;
     - adresse?anim=lab-xxx : seule cette animation est affichée. C'est ce qu'utilise le raccourci « anim-cours »
       du site de présentations ; les touches de navigation sont transmises à la présentation. */
  (function () {
    var labs = Array.prototype.slice.call(document.querySelectorAll('.nt-lab')).filter(function (l) { return !(l.parentElement && l.parentElement.closest('.nt-lab')); });
    if (!labs.length) { return; }
    var dpr0 = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio'), echelle = 1, actif = null, fond = null, proj = null, tr = null;
    var m = location.search.match(/[?&]anim=([\w-]+)/); if (m) { proj = document.getElementById(m[1]); }
    /* les dessins (canvas) restent nets une fois agrandis : ils tiennent compte de l'échelle d'affichage */
    var facteur = parseFloat((location.search.match(/[?&]ech=([\d.]+)/) || [0, 1])[1]) || 1;
    function dprVrai() { return dpr0 && dpr0.get ? dpr0.get.call(window) : 1; }
    function majDpr() {
      try {
        if (echelle * facteur === 1) { if (dpr0) { Object.defineProperty(window, 'devicePixelRatio', dpr0); } return; }
        Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: function () { return Math.min(4, dprVrai() * echelle * facteur); } });
      } catch (e) { /* sans importance : dessin un peu moins net */ }
    }
    function ajuster() {
      if (!actif) { return; }
      if (window.SCENE) { echelle = window.SCENE.ajuster(actif); majDpr(); return; }   /* posée sur le fond d'une présentation : voir scene.js */
      var W = window.innerWidth, H = window.innerHeight, z = 1, w = Math.min(W, 940);
      actif.style.zoom = 1; actif.style.maxHeight = 'none';
      for (var i = 0; i < 4; i++) {
        actif.style.width = w + 'px'; actif.style.height = 'auto';
        z = Math.min(W / w, H / actif.offsetHeight);
        w = Math.max(Math.min(340, W), Math.min(1250, W / z));
      }
      actif.style.width = w + 'px';
      z = Math.max(Math.min(W / w, H / actif.offsetHeight), W < 700 ? 1 : 0.6);
      echelle = z; majDpr();
      actif.style.zoom = z; actif.style.maxHeight = (H / z) + 'px';
      actif.style.left = Math.max(0, (W / z - w) / 2) + 'px'; actif.style.top = Math.max(0, (H / z - actif.offsetHeight) / 2) + 'px';
    }
    var interne = false;
    function signaler() { interne = true; window.dispatchEvent(new Event('resize')); interne = false; }
    function entrer(lab) {
      actif = lab; for (var d = lab.parentElement; d; d = d.parentElement) { if (d.tagName === 'DETAILS') { d.open = true; } }
      fond = document.createElement('div'); fond.className = 'nt-plein-fond'; lab.parentNode.insertBefore(fond, lab);
      lab.classList.add('nt-plein'); document.documentElement.classList.add('nt-plein-actif');
      ajuster(); signaler();
    }
    function sortir() {
      if (!actif || proj) { return; }
      var l = actif; actif = null; l.classList.remove('nt-plein'); document.documentElement.classList.remove('nt-plein-actif');
      ['zoom', 'maxHeight', 'width', 'height', 'left', 'top'].forEach(function (k) { l.style[k] = ''; });
      if (fond) { fond.remove(); fond = null; }
      echelle = 1; majDpr(); signaler(); l.scrollIntoView({ block: 'center' });
      var b = l.querySelector('.nt-agr'); if (b) { b.innerHTML = '<i class="fa-solid fa-expand"></i>'; b.setAttribute('aria-label', 'Agrandir l\u2019animation'); b.title = 'Agrandir'; }
    }
    window.addEventListener('resize', function () { if (interne || !actif) { return; } clearTimeout(tr); tr = setTimeout(function () { ajuster(); signaler(); }, 120); });
    document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) { sortir(); } });
    if (proj) {
      /* cadre masqué par la présentation (largeur nulle) : ne rien redessiner ; au retour sur la diapo, elle nous prévient */
      window.addEventListener('resize', function (e) { if (actif && !actif.offsetWidth) { e.stopImmediatePropagation(); } }, true);
      window.addEventListener('message', function (e) { if (e.data && e.data.type === 'cours-visible' && actif && actif.offsetWidth) { ajuster(); signaler(); } });
      document.documentElement.classList.add('nt-proj'); entrer(proj);
      setTimeout(function () { document.documentElement.classList.add('nt-pret'); }, 400);   /* on ne montre le dessin qu'une fois à l'échelle */
      /* les formules se composent après coup et changent la hauteur : on réajuste */
      if (window.ResizeObserver) { var h0 = 0; new ResizeObserver(function () { var h = actif ? actif.scrollHeight : 0; if (Math.abs(h - h0) > 3) { h0 = h; if (window.SCENE && actif.offsetHeight * echelle <= window.innerHeight + 4) { return; }   /* tout tient : on ne bouge rien */
          clearTimeout(tr); tr = setTimeout(function () { ajuster(); signaler(); h0 = actif.scrollHeight; }, 150); } }).observe(proj); }
      window.addEventListener('load', function () { setTimeout(function () { ajuster(); signaler(); }, 600); });
      if (window.SCENE) { [1800, 4000].forEach(function (d) { setTimeout(function () { if (actif && actif.offsetHeight * echelle > window.innerHeight + 4) { ajuster(); signaler(); } }, d); }); }
      document.addEventListener('keydown', function (e) {
        var champ = /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName || ''), nav = /^(PageDown|PageUp|Escape)$/.test(e.key), fl = /^(ArrowLeft|ArrowRight|ArrowUp|ArrowDown)$/.test(e.key);
        if (nav || (fl && !champ && !(e.target.classList && e.target.classList.contains('nt-drag')))) { e.preventDefault(); window.parent.postMessage({ type: 'cours-touche', key: e.key, code: e.keyCode }, '*'); }
      });
      return;
    }
    labs.forEach(function (lab) {
      if (lab.classList.contains('nt-ordre') || lab.classList.contains('nt-copie')) { return; }
      var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-agr'; b.title = 'Agrandir'; b.setAttribute('aria-label', 'Agrandir l\u2019animation');
      b.innerHTML = '<i class="fa-solid fa-expand"></i>';
      b.addEventListener('click', function () {
        if (actif === lab) { if (document.fullscreenElement) { document.exitFullscreen(); } else { sortir(); } return; }
        b.innerHTML = '<i class="fa-solid fa-compress"></i>'; b.setAttribute('aria-label', 'Réduire l\u2019animation'); b.title = 'Réduire (Échap)';
        entrer(lab);
        var r = document.documentElement.requestFullscreen; if (r) { try { var p = r.call(document.documentElement); if (p && p.catch) { p.catch(function () {}); } } catch (e) { /* plein écran refusé : l'animation occupe toute la fenêtre */ } }
      });
      lab.appendChild(b);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && actif) { sortir(); } });
  })();

})();
