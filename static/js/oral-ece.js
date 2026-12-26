/* ==================================================================
   oral-ece.js — outils des pages « Réussir le Grand oral » et « Réussir les ECE »
   - .oe-chrono  : chronomètre découpé en étapes (data-phases = [["titre", secondes, "conseil"], …])
   - .oe-jury    : une question de jury au hasard, avec des éléments de réponse
   - .oe-grille  : grille d'évaluation cliquable (auto-évaluation)
   - .oe-burette : lire un volume sur une burette
   - .oe-choix   : quel matériel pour quel usage ?
   ================================================================== */
(function () {
  'use strict';
  function tous(s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (html) { e.innerHTML = html; } return e; }
  function bouton(cls, html) { var b = el('button', 'nt-btn' + (cls ? ' ' + cls : ''), html); b.type = 'button'; return b; }
  function hasard(a) { return a[Math.floor(Math.random() * a.length)]; }
  function composer(e) { if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([e]).catch(function () {}); } }

  /* ---------------- Chronomètre par étapes ---------------- */
  var CO = ['#2A6BC4', '#0E7490', '#047857', '#B45309', '#B0246B', '#6B5BD2', '#475569', '#9A3412'];
  tous('.oe-chrono', function (root) {
    var ph = JSON.parse(root.getAttribute('data-phases')), total = ph.reduce(function (s, p) { return s + p[1]; }, 0), passe = 0, t0 = null, bat = null;
    var zone = root.querySelector('.oe-zone');
    var bande = el('div', 'oe-bande'), aff = el('div', 'oe-aff'), bs = el('div', 'nt-btns');
    var bP = bouton('nt-btn-main', '<i class="fa-solid fa-play"></i>&nbsp; Démarrer'), bS = bouton('', '<i class="fa-solid fa-forward-step"></i>&nbsp; Étape suivante'), bR = bouton('', '<i class="fa-solid fa-rotate-left"></i>&nbsp; Recommencer');
    ph.forEach(function (p, i) { var d = el('button', '', '<span>' + (p[1] / total < 0.07 ? i + 1 : p[0]) + '</span>'); d.type = 'button'; d.style.flex = p[1] + ' 1 0'; d.style.background = CO[i % CO.length]; d.title = p[0]; d.addEventListener('click', function () { aller(i); }); bande.appendChild(d); });
    var cur = el('i', 'oe-cur'); bande.appendChild(cur);
    bs.appendChild(bP); bs.appendChild(bS); bs.appendChild(bR);
    zone.appendChild(bande); zone.appendChild(aff); zone.appendChild(bs);
    function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function ecoule() { return Math.min(total, passe + (t0 === null ? 0 : (Date.now() - t0) / 1000)); }
    function etape(t) { var s = 0; for (var i = 0; i < ph.length; i++) { s += ph[i][1]; if (t < s) { return [i, s - t]; } } return [ph.length, 0]; }
    var vue = -2;
    function dessiner() {
      var t = ecoule(), e = etape(t);
      cur.style.left = (100 * t / total) + '%';
      if (e[0] !== vue) {
        vue = e[0];
        Array.prototype.forEach.call(bande.querySelectorAll('button'), function (b, i) { b.classList.toggle('fait', i < vue); b.classList.toggle('ici', i === vue); });
        aff.innerHTML = vue < ph.length ? '<div class="oe-t"><b class="oe-r"></b><small>dans cette étape</small></div><div><p class="oe-e" style="color:' + CO[vue % CO.length] + '">' + ph[vue][0] + '</p><p class="oe-c">' + ph[vue][2] + '</p></div><div class="oe-t oe-t2"><b class="oe-g"></b><small>en tout</small></div>' : '<div><p class="oe-e">Terminé</p><p class="oe-c">Notez tout de suite une chose réussie et une chose à changer la prochaine fois.</p></div>';
      }
      if (vue < ph.length) { aff.querySelector('.oe-r').textContent = mmss(e[1]); aff.querySelector('.oe-g').textContent = mmss(total - t); } else { arreter(); }
    }
    function arreter() { passe = ecoule(); t0 = null; clearInterval(bat); bat = null; bP.innerHTML = '<i class="fa-solid fa-play"></i>&nbsp; ' + (passe > 0 && passe < total ? 'Reprendre' : 'Démarrer'); }
    function lancer() { if (passe >= total) { passe = 0; } t0 = Date.now(); bat = setInterval(dessiner, 200); bP.innerHTML = '<i class="fa-solid fa-pause"></i>&nbsp; Pause'; }
    function aller(i) { var s = 0; for (var k = 0; k < i; k++) { s += ph[k][1]; } passe = s; if (t0 !== null) { t0 = Date.now(); } vue = -2; dessiner(); }
    bP.addEventListener('click', function () { if (t0 === null) { lancer(); } else { arreter(); } dessiner(); });
    bS.addEventListener('click', function () { aller(Math.min(ph.length, etape(ecoule())[0] + 1)); });
    bR.addEventListener('click', function () { arreter(); passe = 0; vue = -2; arreter(); dessiner(); });
    dessiner();
  });

  /* ---------------- Questions de jury ---------------- */
  var JURY = [
    ['doppler', 'Effet Doppler', 'Si je cours vers une source sonore immobile, est-ce que j\u2019entends aussi un son plus aigu\u00a0?', 'Oui. Je rencontre les crêtes plus souvent que si j\u2019étais immobile, donc la fréquence reçue augmente. Ce qui compte, c\u2019est que la distance diminue.'],
    ['doppler', 'Effet Doppler', 'Pourquoi n\u2019entend-on pas l\u2019effet Doppler quand quelqu\u2019un marche en parlant\u00a0?', 'Le décalage relatif vaut environ $v/c$\u00a0: 1\u00a0m/s sur 340\u00a0m/s, soit 0,3\u00a0%. Un demi-ton correspond à 6\u00a0%\u00a0: c\u2019est vingt fois trop peu.'],
    ['son', 'Intensité sonore', 'Deux enceintes font-elles deux fois plus de bruit qu\u2019une seule\u00a0?', 'L\u2019intensité double, mais le niveau n\u2019augmente que de 3\u00a0dB\u00a0: on entend une petite différence. Il faudrait dix enceintes pour gagner 10\u00a0dB.'],
    ['nucleaire', 'Radioactivité', 'Comment la moitié des noyaux «\u00a0sait-elle\u00a0» qu\u2019elle doit se désintégrer\u00a0?', 'Aucun noyau ne le sait. Chacun a la même probabilité de se désintégrer à chaque seconde, quel que soit son âge. Sur un très grand nombre de noyaux, ce hasard devient une loi régulière.'],
    ['nucleaire', 'Radioactivité', 'Peut-on dater un os de dinosaure au carbone\u00a014\u00a0?', 'Non. La demi-vie est d\u2019environ 5\u00a0700\u00a0ans. Après 65\u00a0millions d\u2019années, plus de dix mille demi-vies ont passé\u00a0: il ne reste plus un seul noyau. On date les roches voisines avec des noyaux de demi-vie bien plus longue.'],
    ['gravitation', 'Gravitation', 'Les astronautes de la Station spatiale échappent-ils à la gravité\u00a0?', 'Non. À 400\u00a0km, elle est seulement 11\u00a0% plus faible qu\u2019au sol. Ils tombent en même temps que la Station\u00a0: rien ne les appuie contre le plancher.'],
    ['gravitation', 'Gravitation', 'Pourquoi un satellite n\u2019a-t-il pas besoin de moteur pour tourner\u00a0?', 'La force est perpendiculaire à la vitesse\u00a0: elle courbe la trajectoire sans changer la valeur de la vitesse. Et il n\u2019y a presque pas d\u2019air pour le freiner.'],
    ['champuni', 'Chute libre', 'Une plume et un marteau tombent-ils ensemble\u00a0?', 'Dans le vide, oui\u00a0: un astronaute d\u2019Apollo\u00a015 l\u2019a montré sur la Lune. Dans l\u2019air, le frottement est du même ordre que le poids de la plume, mais négligeable devant celui du marteau.'],
    ['newton', 'Lois de Newton', 'Si la Terre attire la pomme, la pomme attire-t-elle la Terre\u00a0?', 'Oui, avec une force de même valeur. Mais l\u2019accélération est $F/m$\u00a0: la masse de la Terre est si grande que son mouvement est imperceptible.'],
    ['fluide', 'Fluides', 'Pourquoi un bateau en acier flotte-t-il\u00a0?', 'Ce qui compte, c\u2019est la masse volumique moyenne de la coque et de l\u2019air qu\u2019elle enferme. Tant que cette moyenne est inférieure à celle de l\u2019eau, le bateau déplace assez d\u2019eau pour être porté.'],
    ['fluide', 'Fluides', 'Dans un tuyau, l\u2019eau est-elle plus comprimée là où il se resserre\u00a0?', 'C\u2019est l\u2019inverse\u00a0: la vitesse augmente et la pression diminue. Pour accélérer l\u2019eau vers le rétrécissement, il faut bien que la pression soit plus grande derrière que devant.'],
    ['thermo', 'Transferts thermiques', 'Une couverture réchauffe-t-elle\u00a0?', 'Non, elle ralentit les pertes. Posée sur un glaçon, elle l\u2019empêche même de fondre vite.'],
    ['thermo', 'Transferts thermiques', 'Pourquoi le métal paraît-il plus froid que le bois dans la même pièce\u00a0?', 'Ils sont à la même température. Le métal conduit mieux\u00a0: il prend plus vite l\u2019énergie de la main. Notre peau est sensible au flux, pas à la température de l\u2019objet.'],
    ['rc', 'Circuit RC', 'Un condensateur est-il une pile\u00a0?', 'Non. Une pile fournit de l\u2019énergie grâce à une réaction chimique, sous une tension presque constante. Un condensateur rend l\u2019énergie qu\u2019on lui a donnée, et sa tension chute aussitôt.'],
    ['rc', 'Circuit RC', 'Un condensateur est-il un jour complètement chargé\u00a0?', 'En théorie, jamais\u00a0: l\u2019exponentielle n\u2019atteint pas sa limite. En pratique, après $5\\tau$, il manque moins de 1\u00a0%\u00a0: l\u2019appareil de mesure ne voit plus la différence.'],
    ['diffint', 'Diffraction', 'Pourquoi le son contourne-t-il une porte, et pas la lumière\u00a0?', 'Une onde s\u2019étale quand l\u2019ouverture n\u2019est pas grande devant sa longueur d\u2019onde. Pour le son, c\u2019est environ un mètre, comme la porte. Pour la lumière, un demi-micromètre\u00a0: la porte est immense.'],
    ['diffint', 'Interférences', 'Lumière plus lumière peut-il donner de l\u2019obscurité\u00a0? Où passe l\u2019énergie\u00a0?', 'Oui, sur une frange sombre. L\u2019énergie n\u2019a pas disparu\u00a0: elle est allée dans les franges brillantes, quatre fois plus intenses qu\u2019avec une seule source.'],
    ['photons', 'Photons', 'Une lumière rouge très puissante peut-elle arracher des électrons au zinc\u00a0?', 'Non. Chaque électron reçoit l\u2019énergie d\u2019un seul photon, et un photon rouge est trop faible. Augmenter la puissance, c\u2019est envoyer plus de photons, pas des photons plus énergétiques.'],
    ['lunette', 'Lunette', 'Pourquoi ne pas fabriquer une lunette qui grossit un million de fois\u00a0?', 'On pourrait grossir, mais on ne verrait rien de plus\u00a0: la diffraction par l\u2019objectif brouille les détails trop fins. Pour voir mieux, il faut un objectif plus large.'],
    ['cinetique', 'Cinétique', 'Un catalyseur permet-il d\u2019obtenir plus de produit\u00a0?', 'Non, il fait arriver plus vite au même état final. Il accélère autant la réaction directe que la réaction inverse.'],
    ['ka', 'Acides et bases', 'Un acide faible est-il moins dangereux qu\u2019un acide fort\u00a0?', 'Pas forcément. «\u00a0Faible\u00a0» veut dire qu\u2019il ne réagit pas totalement avec l\u2019eau. La concentration compte autant\u00a0: de l\u2019acide éthanoïque pur brûle, de l\u2019acide chlorhydrique très dilué non.'],
    ['acide', 'pH', 'Si je dilue une solution acide un très grand nombre de fois, le pH devient-il supérieur à 7\u00a0?', 'Non, il tend vers 7\u00a0: on finit par avoir de l\u2019eau presque pure, qui contient toujours quelques ions oxonium. La formule $\\mathrm{pH} = -\\log C$ ne s\u2019applique plus.'],
    ['titrages', 'Titrages', 'Comment savez-vous que le volume équivalent est le bon\u00a0?', 'On recommence et on compare. On peut aussi changer de méthode, pH-métrie puis conductimétrie\u00a0: deux méthodes indépendantes qui s\u2019accordent rendent le résultat crédible.'],
    ['piles', 'Piles', 'Pourquoi une pile s\u2019use-t-elle\u00a0?', 'Le système évolue vers l\u2019équilibre chimique. Une fois l\u2019équilibre atteint, ou le réactif limitant épuisé, plus aucun électron n\u2019est poussé dans le circuit.'],
    ['synthese', 'Synthèse', 'Un rendement de 67\u00a0% signifie-t-il que l\u2019on a mal travaillé\u00a0?', 'Pas toujours. Une estérification à partir de quantités égales s\u2019arrête d\u2019elle-même vers 67\u00a0%\u00a0: c\u2019est un équilibre. Pour aller plus loin, on met un réactif en excès ou on retire un produit.']
  ];
  tous('.oe-jury', function (root) {
    var zone = root.querySelector('.oe-zone'), chs = {}, pris = [], q = null;
    JURY.forEach(function (j) { chs[j[1]] = 1; });
    var sel = el('select', '', '<option value="">tout le programme</option>' + Object.keys(chs).sort(function (a, b) { return a.localeCompare(b, 'fr'); }).map(function (c) { return '<option>' + c + '</option>'; }).join(''));
    var lab = el('label', 'nt-ctrl oe-sel', 'Thème de votre question&nbsp;: '); lab.appendChild(sel);
    var carte = el('div', 'oe-carte'), bs = el('div', 'nt-btns'), bT = bouton('nt-btn-main', '<i class="fa-solid fa-dice"></i>&nbsp; Une question du jury'), bV = bouton('', '<i class="fa-solid fa-eye"></i>&nbsp; Une réponse possible');
    bs.appendChild(bT); bs.appendChild(bV); zone.appendChild(lab); zone.appendChild(carte); zone.appendChild(bs); carte.setAttribute('aria-live', 'polite');
    function tirer() {
      var l = JURY.filter(function (j) { return !sel.value || j[1] === sel.value; }), libres = l.filter(function (j) { return pris.indexOf(j) < 0; });
      if (!libres.length) { pris = pris.filter(function (j) { return l.indexOf(j) < 0; }); libres = l.filter(function (j) { return l.length === 1 || j !== q; }); }
      q = hasard(libres); pris.push(q); bV.disabled = false;
      carte.innerHTML = '<p class="oe-q"><i class="fa-solid fa-user-tie"></i><span>' + q[2] + '</span></p><p class="oe-a">Répondez <b>à voix haute</b>, en trente secondes, avant de regarder.</p>'; composer(carte);
    }
    bT.addEventListener('click', tirer); sel.addEventListener('change', tirer);
    bV.addEventListener('click', function () { if (!q) { return; } bV.disabled = true; carte.querySelector('.oe-a').className = 'oe-a oe-vu'; carte.querySelector('.oe-a').innerHTML = q[3] + ' <a href="/tspe/cours/' + q[0] + '/">Revoir le cours</a>'; composer(carte); });
    tirer();
  });

  /* ---------------- Grille du Grand oral ---------------- */
  tous('.oe-grille', function (root) {
    var trs = Array.prototype.slice.call(root.querySelectorAll('tbody tr')), msg = root.querySelector('.nt-msg'), choix = trs.map(function () { return -1; });
    function maj(i) {
      trs.forEach(function (tr, k) { Array.prototype.forEach.call(tr.querySelectorAll('td'), function (td, n) { td.classList.toggle('ici', choix[k] === n); td.setAttribute('aria-pressed', choix[k] === n ? 'true' : 'false'); }); });
      var faits = choix.filter(function (c) { return c >= 0; }).length;
      if (!faits) { msg.innerHTML = msg.getAttribute('data-vide') || 'Après un entraînement, cliquez dans chaque ligne sur la case qui vous ressemble.'; return; }
      var tr = trs[i], n = choix[i], c = tr.getAttribute('data-c' + n), txt = '<b>' + tr.querySelector('th').getAttribute('data-n') + '</b>&nbsp;: ' + c;
      if (faits === trs.length) { var m = Math.min.apply(null, choix), k = choix.indexOf(m); txt += '<br><b>Votre priorité</b>&nbsp;: ' + (m === 3 ? root.getAttribute('data-top') || 'tenir ce niveau devant quelqu\u2019un qui ne vous connaît pas.' : trs[k].querySelector('th').getAttribute('data-n').toLowerCase() + '. ' + trs[k].getAttribute('data-c' + m).replace(/^./, function (x) { return x.toUpperCase(); })); }
      msg.innerHTML = txt;
    }
    trs.forEach(function (tr, i) { Array.prototype.forEach.call(tr.querySelectorAll('td'), function (td, n) {
      td.tabIndex = 0; td.setAttribute('role', 'button'); function clic() { choix[i] = choix[i] === n ? -1 : n; maj(choix[i] < 0 ? Math.max(0, choix.findIndex(function (c) { return c >= 0; })) : i); }
      td.addEventListener('click', clic); td.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clic(); } });
    }); });
    maj(0);
  });

  /* ---------------- Lire une burette ---------------- */
  tous('.oe-burette', function (root) {
    var zone = root.querySelector('.oe-zone'), msg = root.querySelector('.nt-msg'), V, haut, ok = 0, n = 0, fini, bande = true;
    var choix = el('div', 'nt-ctrl', '<div class="nt-seg" role="radiogroup" aria-label="Type de burette"><label><input type="radio" name="oe-bur" value="1" checked><span>avec bande bleue</span></label><label><input type="radio" name="oe-bur" value="0"><span>sans bande</span></label></div>');
    var fig = el('div', 'oe-fig'), rep = el('div', 'nt-btns'), inp = el('input'), bV = bouton('nt-btn-main', 'Vérifier'), bN = bouton('', '<i class="fa-solid fa-rotate-right"></i>&nbsp; Une autre');
    inp.type = 'text'; inp.inputMode = 'decimal'; inp.setAttribute('aria-label', 'Volume lu, en millilitres'); inp.placeholder = 'volume lu'; rep.className = 'nt-btns oe-rep'; rep.appendChild(inp); rep.appendChild(el('span', '', 'mL')); rep.appendChild(bV); rep.appendChild(bN);
    zone.appendChild(choix); zone.appendChild(fig); zone.appendChild(rep);
    choix.addEventListener('change', function (e) { bande = e.target.value === '1'; neuf(); });
    function fr(x) { return x.toFixed(2).replace('.', ','); }
    function neuf() {
      fini = false; V = Math.round((1.3 + Math.random() * 21) * 20) / 20; haut = Math.floor(V) - 0.35; if (V - haut < 0.7) { haut -= 0.5; }
      /* à gauche la burette entière, au centre la portion agrandie, à droite l'œil */
      var y = function (v) { return 30 + (v - haut) * 122; }, m = function (v) { return 34 + v * 9.2; }, h = haut + 2.3, X = 196, W = 104, c = X + W / 2, yv = y(V);
      var s = '<svg viewBox="0 0 480 330" role="img" aria-label="Burette entière et portion agrandie, avec la surface du liquide" font-family="system-ui, sans-serif"><defs>' +
        '<linearGradient id="oeV"><stop offset="0" stop-color="#C9D7E6"/><stop offset=".1" stop-color="#F4F8FC"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset=".9" stop-color="#EDF3F9"/><stop offset="1" stop-color="#BFCFE0"/></linearGradient>' +
        '<linearGradient id="oeL"><stop offset="0" stop-color="#D9468F"/><stop offset=".16" stop-color="#EE8DBD"/><stop offset=".5" stop-color="#F6B3D3"/><stop offset=".84" stop-color="#EC84B7"/><stop offset="1" stop-color="#CF3F88"/></linearGradient>' +
        '<linearGradient id="oeR"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
        '<radialGradient id="oeI" cx=".4" cy=".35"><stop offset="0" stop-color="#7DB5F8"/><stop offset="1" stop-color="#1F4E8F"/></radialGradient>' +
        '<clipPath id="oeC"><rect x="150" y="10" width="196" height="306" rx="16"/></clipPath><filter id="oeO" x="-10%" y="-5%" width="120%" height="115%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#0F172A" flood-opacity=".14"/></filter></defs>';
      /* burette entière */
      s += '<path d="M44 14Q48 18 49 30V274L54 284V290H62V284L67 274V30Q68 18 72 14" fill="url(#oeV)" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round"/><path d="M50 ' + m(V) + 'H66V274L61.4 283.5H54.6L50 274Z" fill="url(#oeL)" opacity=".85"/>';
      for (var t = 0; t <= 25; t++) { s += '<path d="M50 ' + m(t).toFixed(1) + 'h' + (t % 5 ? 5 : 9) + '" stroke="#334155" stroke-width=".7"/>'; if (t % 5 === 0) { s += '<text x="42" y="' + (m(t) + 3.6).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="#64748B">' + t + '</text>'; } }
      s += '<rect x="48" y="289" width="20" height="9" rx="3" fill="url(#oeV)" stroke="#64748B" stroke-width="1"/><path d="M68 293.5H75M76 286V301" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/><path d="M55 298V312L58 318L61 312V298" fill="url(#oeV)" stroke="#64748B" stroke-width="1" stroke-linejoin="round"/>';
      s += '<path d="M76 ' + m(haut).toFixed(1) + 'L150 26M76 ' + m(h).toFixed(1) + 'L150 300" stroke="#2A6BC4" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/><rect x="46" y="' + m(haut).toFixed(1) + '" width="30" height="' + (2.3 * 9.2).toFixed(1) + '" rx="4" fill="#2A6BC4" fill-opacity=".1" stroke="#2A6BC4" stroke-width="1.3"/>';
      /* portion agrandie */
      s += '<rect x="150" y="10" width="196" height="306" rx="16" fill="#F7FAFD" filter="url(#oeO)"/><g clip-path="url(#oeC)"><rect x="' + X + '" y="0" width="' + W + '" height="330" fill="url(#oeV)"/>';
      if (bande) {   /* image calculée par tracé de rayons (voir burette-bande.js) : le pincement est à 30,8 mm du haut, sur 64 mm */
        s += '<image href="/burette/bande.webp" x="' + (c - 55) + '" y="' + (yv - 30.83 * 9.6).toFixed(1) + '" width="110" height="' + 64 * 9.6 + '" preserveAspectRatio="none"/>';
      } else {
      s += '<path d="M' + X + ' ' + (yv - 11) + 'C' + (X + 12) + ' ' + (yv - 1) + ' ' + (c - 26) + ' ' + yv + ' ' + c + ' ' + yv + 'S' + (X + W - 12) + ' ' + (yv - 1) + ' ' + (X + W) + ' ' + (yv - 11) + 'V330H' + X + 'Z" fill="url(#oeL)" opacity=".82"/>';
      s += '<path d="M' + X + ' ' + (yv - 11) + 'C' + (X + 12) + ' ' + (yv - 1) + ' ' + (c - 26) + ' ' + yv + ' ' + c + ' ' + yv + 'S' + (X + W - 12) + ' ' + (yv - 1) + ' ' + (X + W) + ' ' + (yv - 11) + '" fill="none" stroke="#B0246B" stroke-width="1.6"/>';
      s += '<rect x="' + (X + W - 22) + '" y="0" width="9" height="330" fill="url(#oeR)"/>';
      }
      for (var k = Math.ceil((haut - 0.1) * 10); k <= Math.floor((h + 0.1) * 10); k++) { var v = k / 10, l = k % 10 === 0 ? 50 : k % 5 === 0 ? 36 : 24; s += '<path d="M' + (X + 3) + ' ' + y(v).toFixed(1) + 'h' + l + '" stroke="#1E293B" stroke-width="' + (k % 10 === 0 ? 1.7 : 1) + '" stroke-linecap="round"/>'; if (k % 10 === 0 && y(v) > 22 && y(v) < 300) { s += '<text class="oe-gr" x="' + (X + (bande ? 74 : 59)) + '" y="' + (y(v) + 6.5).toFixed(1) + '" font-size="18.5" font-weight="600" fill="#1E293B">' + v + '</text>'; } }
      s += '<path d="M' + X + ' 0V330M' + (X + W) + ' 0V330" stroke="#7C8DA3" stroke-width="1.8"/></g><rect x="150" y="10" width="196" height="306" rx="16" fill="none" stroke="#2A6BC4" stroke-width="1.4"/>';
      /* l'œil, à la hauteur du ménisque */
      s += '<g class="oe-oeil"><path d="M' + (X + W + 4) + ' ' + yv + 'H398" stroke="#D1345B" stroke-width="1.3" stroke-dasharray="5 5"/><path d="M402 ' + yv + 'Q423 ' + (yv - 21) + ' 446 ' + yv + 'Q423 ' + (yv + 21) + ' 402 ' + yv + 'Z" fill="#fff" stroke="#334155" stroke-width="1.4" stroke-linejoin="round"/><circle cx="419" cy="' + yv + '" r="8.4" fill="url(#oeI)"/><circle cx="417.5" cy="' + yv + '" r="3.7" fill="#0B1530"/><circle cx="420.5" cy="' + (yv - 2.8) + '" r="1.4" fill="#fff"/><path d="M404 ' + (yv - 13) + 'Q424 ' + (yv - 29) + ' 447 ' + (yv - 10) + '" fill="none" stroke="#334155" stroke-width="1.6" stroke-linecap="round"/></g>';
      /* réponse, montrée après vérification */
      s += '<g class="oe-sol" visibility="hidden"><path d="M' + (X + 2) + ' ' + yv + 'h' + (W - 4) + '" stroke="#D1345B" stroke-width="1.8"/><rect x="354" y="' + (yv + 17) + '" width="96" height="28" rx="14" fill="#D1345B"/><text x="402" y="' + (yv + 36) + '" text-anchor="middle" font-size="15" font-weight="600" fill="#fff">' + fr(V) + ' mL</text></g></svg>';
      fig.innerHTML = s; inp.value = ''; msg.innerHTML = 'L\u2019œil est à la hauteur du ménisque. Quel volume a été versé, depuis le zéro&nbsp;?';
    }
    function verif() {
      var x = parseFloat(inp.value.replace(',', '.')); if (isNaN(x)) { msg.innerHTML = 'Écrivez un nombre, par exemple 12,40.'; return; }
      fig.querySelector('.oe-sol').setAttribute('visibility', 'visible');
      var e = Math.abs(x - V), bas = Math.ceil(V), mir = Math.abs(x - (bas + (bas - V))) < 0.051 || Math.abs(x - (Math.floor(V) + (Math.ceil(V) - V))) < 0.051;
      if (e < 0.051) { if (!fini) { n++; ok++; } fini = true; msg.innerHTML = '✔ Oui&nbsp;: <b>' + fr(V) + ' mL</b>, lu au ' + (bande ? 'contact des deux pointes' : 'bas du ménisque') + ', à une demi-graduation près. (' + ok + ' / ' + n + ')' + (/[.,]\d\d/.test(inp.value) ? '' : ' Écrivez toujours deux décimales&nbsp;: on distingue la demi-graduation.'); }
      else { if (!fini) { n++; } fini = true; msg.innerHTML = '✘ ' + (Math.abs(V - Math.round(V)) > 0.06 && mir ? 'Attention au sens&nbsp;: sur une burette, le zéro est <b>en haut</b> et les valeurs augmentent vers le bas.' : e < 0.25 ? (bande ? 'Presque&nbsp;: on lit là où les deux pointes bleues <b>se touchent</b>.' : 'Presque&nbsp;: on lit au <b>bas</b> du ménisque, pas sur ses bords.') : 'Repérez le nombre juste au-dessus, puis comptez les dixièmes en descendant.') + ' On lisait <b>' + fr(V) + ' mL</b>.'; }
    }
    bV.addEventListener('click', verif); bN.addEventListener('click', neuf); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { verif(); } });
    neuf();
  });

  /* ---------------- Choisir le matériel ---------------- */
  var MAT = [
    ['Prélever exactement 10,0 mL d\u2019une solution à titrer', ['Pipette jaugée', 'Éprouvette graduée', 'Bécher gradué', 'Fiole jaugée'], 'C\u2019est ce volume qui sert au calcul&nbsp;: il doit être précis. La pipette jaugée se trompe de moins de 0,05 mL, l\u2019éprouvette de près de 0,5 mL.'],
    ['Ajouter environ 50 mL d\u2019eau distillée dans le bécher d\u2019un titrage', ['Éprouvette graduée', 'Pipette jaugée', 'Fiole jaugée', 'Burette'], 'Cette eau ne change pas la quantité de matière à titrer&nbsp;: inutile de la mesurer finement. Une verrerie trop précise fait perdre du temps.'],
    ['Préparer 100,0 mL d\u2019une solution diluée', ['Fiole jaugée', 'Erlenmeyer', 'Bécher', 'Éprouvette graduée'], 'La fiole a un seul trait, sur un col étroit&nbsp;: une goutte de trop s\u2019y voit.'],
    ['Verser une solution titrante peu à peu, en lisant le volume', ['Burette', 'Pipette jaugée', 'Éprouvette graduée', 'Compte-gouttes'], 'La burette permet de verser goutte à goutte et de lire à tout moment.'],
    ['Mesurer l\u2019intensité dans une résistance', ['Ampèremètre, en série', 'Ampèremètre, en dérivation', 'Voltmètre, en série', 'Ohmmètre, en dérivation'], 'Pour compter ce qui passe, il faut être sur le passage. En dérivation, un ampèremètre met le dipôle en court-circuit.'],
    ['Observer la charge d\u2019un condensateur en quelques millisecondes', ['Oscilloscope ou carte d\u2019acquisition', 'Multimètre et chronomètre', 'Ohmmètre', 'Wattmètre'], 'Un multimètre n\u2019affiche que deux ou trois valeurs par seconde&nbsp;: tout serait déjà fini.'],
    ['Mesurer la largeur d\u2019une tache de diffraction de quelques centimètres', ['Règle, entre les deux premières zones sombres', 'Règle, sur la partie la plus brillante', 'Luxmètre', 'Mètre ruban'], 'Les zones sombres sont des repères nets. Le bord de la partie brillante dépend de l\u2019œil et de l\u2019éclairage de la pièce.'],
    ['Mesurer la période d\u2019un pendule au chronomètre', ['Dix périodes, puis diviser par dix', 'Une seule période', 'Une demi-période, puis multiplier par deux', 'Dix fois une seule période, sans moyenne'], 'L\u2019erreur de déclenchement, environ 0,2 s, est la même pour une ou dix périodes. Répartie sur dix, elle devient dix fois plus petite.'],
    ['Suivre une réaction où une espèce colorée disparaît', ['Spectrophotomètre', 'pH-mètre', 'Réfractomètre', 'Banc Kofler'], 'L\u2019absorbance est proportionnelle à la concentration de l\u2019espèce colorée&nbsp;: elle la suit en direct.'],
    ['Vérifier la pureté d\u2019un solide que l\u2019on vient de synthétiser', ['Banc Kofler', 'Spectrophotomètre visible', 'Conductimètre', 'Densimètre'], 'Un solide pur fond à une température précise, connue. Impur, il fond plus bas.'],
    ['Séparer rapidement un solide d\u2019un liquide, et obtenir un solide presque sec', ['Filtration sous vide (Büchner)', 'Ampoule à décanter', 'Distillation', 'Centrifugation'], 'L\u2019aspiration entraîne le liquide à travers le papier filtre.'],
    ['Mesurer la tension aux bornes d\u2019une lampe', ['Voltmètre, en dérivation', 'Voltmètre, en série', 'Ampèremètre, en dérivation', 'Ampèremètre, en série'], 'Une tension se mesure entre deux points&nbsp;: les deux bornes de la lampe.']
  ];
  tous('.oe-choix', function (root) {
    var zone = root.querySelector('.oe-zone'), msg = root.querySelector('.nt-msg'), ordre, k, ok;
    var q = el('p', 'oe-cq'), bs = el('div', 'oe-opts'), pied = el('div', 'nt-btns'), bN = bouton('nt-btn-main', 'Suivant'); pied.appendChild(bN); zone.appendChild(q); zone.appendChild(bs); zone.appendChild(pied);
    function melange(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    function debut() { ordre = melange(MAT); k = 0; ok = 0; poser(); }
    function poser() {
      var m = ordre[k]; bN.disabled = true; bN.innerHTML = 'Suivant'; bs.innerHTML = ''; q.innerHTML = '<small>' + (k + 1) + ' / ' + ordre.length + '</small> ' + m[0]; msg.innerHTML = 'Que prenez-vous&nbsp;?';
      melange(m[1]).forEach(function (o) { var b = el('button', '', o); b.type = 'button'; b.addEventListener('click', function () {
        if (!bN.disabled) { return; } var j = o === m[1][0]; if (j) { ok++; } b.className = j ? 'oui' : 'non'; Array.prototype.forEach.call(bs.children, function (c) { if (c.textContent === m[1][0]) { c.className = 'oui'; } c.disabled = true; });
        msg.innerHTML = (j ? '✔ ' : '✘ ') + m[2]; bN.disabled = false; bN.innerHTML = k + 1 < ordre.length ? 'Suivant' : 'Voir le bilan';
      }); bs.appendChild(b); });
    }
    bN.addEventListener('click', function () {
      if (k >= ordre.length) { debut(); return; }
      k++; if (k < ordre.length) { poser(); } else { q.innerHTML = 'Bilan&nbsp;: <b>' + ok + ' / ' + ordre.length + '</b>'; bs.innerHTML = ''; msg.innerHTML = ok >= ordre.length - 1 ? 'Vous savez choisir. Et vous savez dire pourquoi&nbsp;?' : 'La bonne question à se poser&nbsp;: cette valeur entre-t-elle dans mon calcul&nbsp;?'; bN.innerHTML = 'Recommencer'; }
    });
    debut();
  });
})();
