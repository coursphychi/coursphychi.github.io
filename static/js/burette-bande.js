/* Lire une burette avec ou sans bande bleue : effet de la position de l'œil (.bb-lab, shortcode burette-bande).
   Les images de /burette/menisques.webp sont calculées par tracé de rayons : tube de 10 mm de diamètre intérieur (1 mL = 12,7 mm),
   eau légèrement teintée, œil à 30 cm. Planche de 8 × 6 vues (240 × 288 px, 18 px/mm) : 21 sans bande, 21 avec bande
   (œil de -10 à +10 cm), puis 5 avec bande pour un œil décalé de 2 à 10 cm vers la droite (vues retournées pour la gauche). */
(function () {
  'use strict';
  var BAS = [-0.86, -0.75, -0.58, -0.47, -0.31, -0.19, -0.08, 0.08, 0.19, 0.31, 0.42, 0.53, 0.64, 0.75, 0.86, 0.97, 1.08, 1.19, 1.31, 1.36, 1.47];
  var PIN = [-0.14, 0, 0.13, 0.30, 0.44, 0.57, 0.69, 0.82, 0.94, 1.06, 1.17, 1.28, 1.39, 1.5, 1.6, 1.69, 1.78, 1.86, 1.95, 2.05, 2.14];
  var V0 = 12.4, MM = 12.73;
  function fr(x, d) { return x.toFixed(d === undefined ? 2 : d).replace('.', ','); }
  function y(z) { return (8 - z) * 18; }
  function lu(z) { return V0 - (z - BAS[10]) / MM; }
  function vue(n, miroir, z, coul, titre) {
    var s = '<svg viewBox="0 0 240 288" role="img" aria-label="' + titre + '" font-family="system-ui, sans-serif"><g' + (miroir ? ' transform="translate(240 0) scale(-1 1)"' : '') + '><svg x="0" y="0" width="240" height="288" preserveAspectRatio="none" viewBox="' + (240 * (n % 8) + 1) + ' ' + (288 * Math.floor(n / 8) + 2) + ' 238 284"><image href="/burette/menisques.webp" width="1920" height="1728"/></svg></g>';
    for (var k = 118; k <= 130; k++) {
      var h = y(BAS[10] - (k / 10 - V0) * MM), l = k % 10 === 0 ? 74 : k % 5 === 0 ? 56 : 40;
      if (h < 3 || h > 285) { continue; }
      s += '<path d="M12 ' + h.toFixed(1) + 'h' + l + '" stroke="#1E293B" stroke-width="' + (k % 10 === 0 ? 2.6 : 1.7) + '"/>';
      if (k % 10 === 0 && h > 16 && h < 276) { s += '<text x="176" y="' + (h + 9).toFixed(1) + '" font-size="27" font-weight="600" fill="#1E293B">' + k / 10 + '</text>'; }
    }
    return s + '<path d="M0 ' + y(z).toFixed(1) + 'H240" stroke="' + coul + '" stroke-width="2.4" stroke-dasharray="7 5"/></svg>';
  }
  function oeil(x, yy, a) {
    return '<g transform="translate(' + x + ' ' + yy + ') rotate(' + a + ')"><path d="M-20 0Q0 -19 20 0Q0 19 -20 0Z" fill="#fff" stroke="#334155" stroke-width="1.7"/><circle cx="7" r="8" fill="#2A6BC4"/><circle cx="9" r="3.6" fill="#0B1530"/></g>';
  }
  function deCote(d) {
    var ye = 150 - 9 * d, yf = 150 + (ye - 150) * 32 / 152, a = Math.atan2(150 - ye, 152) * 180 / Math.PI;
    return '<svg viewBox="0 0 240 288" role="img" aria-label="Vue de côté : l\'œil et la burette" font-family="system-ui, sans-serif"><path d="M158 14V274H222V14" fill="#F8FBFE" stroke="#94A3B8" stroke-width="2"/><path d="M159 130Q164 150 190 150T221 130V273H159Z" fill="#F3C3DE"/><path d="M222 14V274" stroke="#1D4ED8" stroke-width="5"/>' +
      '<path d="M6 150H158" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="3 5"/><path d="M38 ' + ye + 'L190 150" stroke="#D1345B" stroke-width="2"/><circle cx="158" cy="' + yf.toFixed(1) + '" r="5" fill="#D1345B"/>' + oeil(26, ye, a) +
      '<text x="190" y="284" text-anchor="middle" font-size="0"></text><text x="104" y="24" text-anchor="middle" font-size="15" fill="#475569">vue de côté</text><text x="150" y="' + (d < 0 ? yf - 12 : yf + 24).toFixed(1) + '" text-anchor="end" font-size="14" fill="#B0244B">hauteur lue</text></svg>';
  }
  function deDessus(d) {
    var xe = 120 + 8 * d, a = -90 - Math.atan2(xe - 120, 150) * 180 / Math.PI;
    return '<svg viewBox="0 0 240 288" role="img" aria-label="Vue de dessus : l\'œil et la burette" font-family="system-ui, sans-serif"><circle cx="120" cy="100" r="46" fill="#F3C3DE" stroke="#94A3B8" stroke-width="7"/><path d="M103 53.5A49 49 0 0 1 137 53.5" fill="none" stroke="#1D4ED8" stroke-width="7"/><text x="120" y="38" text-anchor="middle" font-size="14" fill="#1D4ED8">bande bleue</text>' +
      '<path d="M120 250V56" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="3 5"/><path d="M' + xe + ' 238L' + (120 - (xe - 120) * 46 / 150).toFixed(1) + ' 54" stroke="#D1345B" stroke-width="2"/>' + oeil(xe, 252, a) + '<text x="120" y="18" text-anchor="middle" font-size="15" fill="#475569">vue de dessus</text></svg>';
  }
  Array.prototype.forEach.call(document.querySelectorAll('.bb-lab'), function (root) {
    var z = root.querySelector('.bb-z'), r = root.querySelector('input[type="range"]'), out = root.querySelector('.bb-d'), msg = root.querySelector('.nt-msg'), cote = false;
    function maj() {
      var d = +r.value, i = d + 10, n = cote && d ? 41 + Math.round(Math.abs(d) / 2) : 21 + (cote ? 10 : i), zb = BAS[cote ? 10 : i], zp = PIN[cote ? 10 : i];
      z.innerHTML = '<figure>' + (cote ? deDessus(d) : deCote(d)) + '<figcaption>position de l\u2019œil</figcaption></figure>' +
        '<figure>' + vue(cote ? 10 : i, false, zb, '#D1345B', 'Ce que l\'on voit sans bande') + '<figcaption>sans bande&nbsp;: <b>' + fr(lu(zb)) + ' mL</b></figcaption></figure>' +
        '<figure>' + vue(n, cote && d < 0, zp, '#D1345B', 'Ce que l\'on voit avec la bande bleue') + '<figcaption>avec bande&nbsp;: <b>' + fr(lu(zp)) + ' mL</b></figcaption></figure>';
      out.textContent = d === 0 ? 'bien en face' : Math.abs(d) + ' cm ' + (cote ? (d < 0 ? 'à gauche' : 'à droite') : (d < 0 ? 'trop bas' : 'trop haut'));
      var e = Math.abs(lu(zp) - lu(PIN[10]));
      msg.innerHTML = cote ? (d === 0 ? 'L\u2019œil est en face&nbsp;: les deux pointes sont alignées et symétriques.' : 'Les deux pointes ne sont plus l\u2019une au-dessus de l\u2019autre&nbsp;: le «&nbsp;x&nbsp;» se déforme. Se replacer en face, ou tourner la burette.')
        : (d === 0 ? 'L\u2019œil est à la bonne hauteur. Le pincement se forme un peu au-dessus du bas du ménisque.' : 'On lit environ <b>' + fr(e) + ' mL</b> de ' + (d > 0 ? 'moins' : 'plus') + ', avec ou sans bande. Le «&nbsp;x&nbsp;» reste net&nbsp;: il ne signale pas cette erreur.');
    }
    Array.prototype.forEach.call(root.querySelectorAll('input[type="radio"]'), function (b) { b.addEventListener('change', function () { cote = b.value === 'cote'; r.step = cote ? 2 : 1; r.value = 0; maj(); }); });
    r.addEventListener('input', maj); maj();
  });
})();
