/*
 * Titre principal des pages de chapitre : réduit la taille de police juste ce qu'il faut
 * pour que le mot le plus long tienne dans la largeur de la page (jamais d'agrandissement).
 * Chargé par  page_js: "js/titre.js"  dans le front matter.
 */
(function () {
  function ajuste() {
    var h = document.querySelector('#body-inner > h1, #body-inner .chap-hero h1');
    if (!h) return;
    h.style.fontSize = '';
    for (var k = 0; k < 4 && h.scrollWidth > h.clientWidth + 1; k++) {
      var taille = parseFloat(getComputedStyle(h).fontSize);
      h.style.fontSize = (taille * h.clientWidth / h.scrollWidth * 0.98) + 'px';
    }
  }
  var attente;
  function plusTard() { clearTimeout(attente); attente = setTimeout(ajuste, 80); }
  ajuste();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajuste);
  window.addEventListener('load', ajuste);
  window.addEventListener('resize', plusTard);
})();
