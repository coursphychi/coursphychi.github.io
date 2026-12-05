/* Page « La Terre » : affichage progressif du modèle 3D de la NASA (.ter-nasa).
   L'iframe NASA se met à la bonne taille en plusieurs temps (fond blanc, petite Terre décentrée, puis modèle final) :
   on la garde invisible, avec un halo de chargement à la place, puis on l'affiche en fondu une fois la page chargée
   et laissé le temps au modèle de se mettre en place. Sans JavaScript, la feuille de style la révèle seule après quelques secondes. */
(function () {
  'use strict';
  var SETTLE = 2600;   // ms laissées au modèle après l'événement « load » de l'iframe
  var MAXWAIT = 9000;  // ms : on l'affiche de toute façon si « load » n'arrive jamais
  function init() {
    var box = document.querySelector('.ter-nasa'), fr = box && box.querySelector('iframe');
    if (!fr) return;
    var done = false;
    function show() { if (done) return; done = true; box.classList.add('ready'); }
    fr.addEventListener('load', function () { setTimeout(show, SETTLE); });
    setTimeout(show, MAXWAIT);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
