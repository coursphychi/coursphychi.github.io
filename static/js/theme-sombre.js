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
  function applique(theme) {
    racine.setAttribute('data-theme', theme);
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
    if (systeme) {
      var suit = function (ev) { if (!memorise()) applique(ev.matches ? 'sombre' : 'clair'); };
      if (systeme.addEventListener) systeme.addEventListener('change', suit); else if (systeme.addListener) systeme.addListener(suit);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
