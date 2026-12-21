/*
 * Interrupteur clair / sombre des pages de chapitre (bouton soleil / lune dans la barre du haut).
 * Le thème est porté par l'attribut data-theme ("clair" ou "sombre") de <html>, posé dès l'en-tête
 * (layouts/partials/custom-header.html) pour éviter tout flash. Le choix est mémorisé dans le navigateur ;
 * sans choix, la page suit le réglage de l'appareil (et ses changements).
 */
(function () {
  var CLE = 'coursphychi-theme';
  var racine = document.documentElement;
  var systeme = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function memorise() { try { return localStorage.getItem(CLE); } catch (e) { return null; } }
  /* Quiz (quizdown) : leur interface vit dans un « shadow DOM » que la feuille de la page n'atteint pas.
     En mode sombre, on y glisse une petite feuille qui remplace leurs couleurs claires (fond des propositions,
     boutons, carte, code) ; on la retire en mode clair. */
  var QUIZ_SOMBRE = [
    '.quizdown-content{--quizdown-color-secondary:#262a31 !important;--quizdown-color-text:#dde2e8 !important;--quizdown-color-primary:#6ea8e8 !important;color:#dde2e8}',
    '.card{background:#1d2025;box-shadow:0 0 0 1px #30353c,0 6px 18px rgba(0,0,0,.45) !important}',
    'button{background-color:#2a2e35 !important;color:#dde2e8 !important}',
    'button:disabled{background-color:#202328 !important;color:#7d858f !important}',
    'button:hover:not(:disabled){background-color:#343941 !important}',
    'code{background-color:#2a2e35 !important;color:#e6d9a8 !important}',
    'a{color:#6cb2ff}',
    'img{background:#fff;border-radius:6px;padding:6px;box-sizing:border-box}'   /* schémas à traits noirs sur fond transparent */
  ].join('');
  function quiz(theme) {
    var q = document.querySelectorAll('.quizdown');
    for (var k = 0; k < q.length; k++) {
      var r = q[k].shadowRoot; if (!r) continue;
      var st = r.getElementById('quiz-sombre');
      if (theme === 'sombre' && !st) { st = document.createElement('style'); st.id = 'quiz-sombre'; st.textContent = QUIZ_SOMBRE; r.appendChild(st); }
      if (theme !== 'sombre' && st) st.parentNode.removeChild(st);
    }
  }
  function applique(theme) {
    racine.setAttribute('data-theme', theme);
    quiz(theme);
    var b = document.getElementById('theme-toggle');
    if (b) {
      var sombre = theme === 'sombre';
      b.innerHTML = '<i class="fas ' + (sombre ? 'fa-sun' : 'fa-moon') + '" aria-hidden="true"></i>';
      b.setAttribute('aria-label', sombre ? 'Passer en mode clair' : 'Passer en mode sombre');
      b.title = b.getAttribute('aria-label');
      b.setAttribute('aria-pressed', sombre ? 'true' : 'false');
    }
  }
  function init() {
    var barre = document.getElementById('top-bar');
    if (!barre || document.getElementById('theme-toggle')) return;
    var b = document.createElement('button');
    b.id = 'theme-toggle'; b.type = 'button';
    barre.appendChild(b);
    applique(racine.getAttribute('data-theme') === 'sombre' ? 'sombre' : 'clair');
    b.addEventListener('click', function () {
      var nouveau = racine.getAttribute('data-theme') === 'sombre' ? 'clair' : 'sombre';
      try { localStorage.setItem(CLE, nouveau); } catch (e) {}
      applique(nouveau);
    });
    /* les quiz se construisent un peu après le chargement : on repasse quelques fois */
    var essais = 0, minuterie = setInterval(function () {
      quiz(racine.getAttribute('data-theme'));
      if (++essais > 12) clearInterval(minuterie);
    }, 400);
    if (systeme) {
      var suit = function (ev) { if (!memorise()) applique(ev.matches ? 'sombre' : 'clair'); };
      if (systeme.addEventListener) systeme.addEventListener('change', suit); else if (systeme.addListener) systeme.addListener(suit);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
