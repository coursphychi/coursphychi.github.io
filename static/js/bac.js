/* ==================================================================
   bac.js — exercices de rédaction pour l'écrit du bac (pages de cours de terminale)
   - .nt-ordre : remettre les étapes d'une démonstration dans l'ordre (raccourci « ordre »)
   - .nt-copie : trouver les erreurs dans une copie d'élève (raccourci « copie »)
   Sans JavaScript, la démonstration s'affiche dans le bon ordre, et les erreurs sont expliquées.
   ================================================================== */
(function () {
  'use strict';
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (html) { e.innerHTML = html; } return e; }
  function bouton(cls, html) { var b = el('button', 'nt-btn' + (cls ? ' ' + cls : ''), html); b.type = 'button'; return b; }
  function clavier(li, fn) { li.tabIndex = 0; li.setAttribute('role', 'button'); li.addEventListener('click', fn); li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } }); }

  /* --- Remettre dans l'ordre --- */
  Array.prototype.forEach.call(document.querySelectorAll('.nt-ordre'), function (root) {
    var pioche = root.querySelector('ol'), lis = Array.prototype.slice.call(pioche.children), msg = root.querySelector('.nt-msg'), n = lis.length, k, erreurs;
    lis.forEach(function (li, i) { li._rang = i; });
    pioche.className = 'nt-ordre-pioche';
    var copie = el('ol', 'nt-ordre-copie'); copie.setAttribute('aria-label', 'Votre rédaction'); pioche.parentNode.insertBefore(copie, pioche);
    var bs = el('div', 'nt-btns'), bI = bouton('', '<i class="fa-solid fa-lightbulb"></i>&nbsp; Un indice'), bR = bouton('', '<i class="fa-solid fa-rotate-left"></i>&nbsp; Recommencer');
    bs.appendChild(bI); bs.appendChild(bR); root.appendChild(bs);
    function melanger() {
      var a, ok; do { a = lis.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } ok = a.some(function (l, i) { return l._rang !== i; }) && a[0]._rang !== 0; } while (!ok && n > 2);
      a.forEach(function (l) { l.className = ''; l.tabIndex = 0; pioche.appendChild(l); });
      k = 0; erreurs = 0; bI.disabled = false; msg.innerHTML = 'Cliquez sur la première ligne à écrire, puis sur la suivante…';
    }
    lis.forEach(function (li) {
      clavier(li, function () {
        if (li.parentNode !== pioche) { return; }
        if (li._rang === k) {
          li.className = ''; li.removeAttribute('tabindex'); copie.appendChild(li); k++;
          if (k === n) { bI.disabled = true; msg.innerHTML = erreurs === 0 ? '🏆 Sans faute&nbsp;! C\u2019est une rédaction complète&nbsp;: refaites-la de mémoire, sur papier.' : '👍 La rédaction est complète (' + erreurs + (erreurs > 1 ? ' essais ratés' : ' essai raté') + '). Recommencez, puis refaites-la de mémoire, sur papier.'; }
          else { msg.innerHTML = 'Oui. Et ensuite&nbsp;?'; var s = pioche.querySelector('li'); if (s && document.activeElement === document.body) { s.focus({ preventScroll: true }); } }
        } else {
          erreurs++; li.className = 'non'; setTimeout(function () { if (li.className === 'non') { li.className = ''; } }, 700);
          msg.innerHTML = 'Pas tout de suite&nbsp;: cette ligne s\u2019appuie sur un résultat qui n\u2019est pas encore écrit.';
        }
      });
    });
    bI.addEventListener('click', function () { lis.forEach(function (l) { if (l._rang === k) { l.className = 'indice'; } }); erreurs++; });
    bR.addEventListener('click', melanger);
    melanger();
  });

  /* --- Trouver les erreurs --- */
  Array.prototype.forEach.call(document.querySelectorAll('.nt-copie'), function (root) {
    var lis = Array.prototype.slice.call(root.querySelectorAll('ol > li')), msg = root.querySelector('.nt-msg'), total = 0, trouve = 0;
    lis.forEach(function (li) { var x = li.querySelector('.nt-copie-x'); if (x) { total++; x.hidden = true; } });
    root.classList.add('actif');
    function etat() { msg.innerHTML = trouve === total ? '🎯 Toutes les erreurs sont trouvées. Sauriez-vous réécrire la copie sans faute&nbsp;?' : 'Erreurs trouvées&nbsp;: <b>' + trouve + ' / ' + total + '</b>. Cliquez sur une ligne fausse.'; }
    function marquer(li) { var x = li.querySelector('.nt-copie-x'); if (li.classList.contains('faute')) { return; } if (x) { li.classList.add('faute'); x.hidden = false; trouve++; etat(); } else { li.classList.add('juste'); msg.innerHTML = 'Cette ligne est juste. Erreurs trouvées&nbsp;: <b>' + trouve + ' / ' + total + '</b>.'; } }
    lis.forEach(function (li) { clavier(li, function () { marquer(li); }); });
    var bs = el('div', 'nt-btns'), b = bouton('', '<i class="fa-solid fa-eye"></i>&nbsp; Montrer les erreurs');
    b.addEventListener('click', function () { lis.forEach(function (li) { if (li.querySelector('.nt-copie-x')) { marquer(li); } }); }); bs.appendChild(b); root.appendChild(bs);
    etat();
  });

  /* --- Plusieurs copies au choix (.nt-copies) : une seule affichée à la fois --- */
  Array.prototype.forEach.call(document.querySelectorAll('.nt-copies'), function (root) {
    var c = Array.prototype.slice.call(root.querySelectorAll('.nt-copie')); if (c.length < 2) { return; }
    var barre = el('div', 'nt-idx-f nt-copies-b'), bs = c.map(function (x, i) { var b = el('button', '', x.querySelector('.nt-lab-title').innerHTML); b.type = 'button'; b.addEventListener('click', function () { voir(i); }); barre.appendChild(b); return b; });
    function voir(i) { c.forEach(function (x, k) { x.hidden = k !== i; bs[k].setAttribute('aria-pressed', k === i ? 'true' : 'false'); }); }
    root.insertBefore(barre, root.firstChild); voir(0);
  });

  /* --- Index des sujets : filtre par chapitre --- */
  Array.prototype.forEach.call(document.querySelectorAll('.nt-idx'), function (root) {
    var bs = root.querySelectorAll('.nt-idx-f button'), trs = root.querySelectorAll('tr'), msg = root.querySelector('.nt-msg');
    function filtrer(ch) {
      var n = 0; Array.prototype.forEach.call(trs, function (tr) { var ok = !ch || (' ' + tr.getAttribute('data-ch') + ' ').indexOf(' ' + ch + ' ') >= 0; tr.hidden = !ok; if (ok) { n++; } });
      Array.prototype.forEach.call(bs, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ch') === ch ? 'true' : 'false'); }); msg.textContent = n + (n > 1 ? ' exercices' : ' exercice');
    }
    Array.prototype.forEach.call(bs, function (b) { b.addEventListener('click', function () { filtrer(b.getAttribute('data-ch')); }); });
    filtrer('');
  });

  /* --- Plan de route : répartir les 3 h 30 selon le barème --- */
  Array.prototype.forEach.call(document.querySelectorAll('.nt-route'), function (root) {
    var ps = root.querySelectorAll('input[type="range"]'), h = root.querySelector('select'), bande = root.querySelector('.nt-route-b'), sortie = root.querySelector('tbody'), CO = ['#64748B', '#2A6BC4', '#7C3AED', '#0E7490', '#B45309'];
    function heure(m) { return Math.floor(m / 60) + ' h ' + ('0' + Math.round(m % 60)).slice(-2); }
    function maj(e) {
      var a = +ps[0].value, b = +ps[1].value; if (a + b > 18) { if (e && e.target === ps[1]) { a = 18 - b; ps[0].value = a; } else { b = 18 - a; ps[1].value = b; } }
      var c = 20 - a - b, t = +h.value, utile = 210 - 10 - 15, et = [['Lecture du sujet', 10]].concat([a, b, c].map(function (p, i) { return ['Exercice ' + (i + 1) + ' (' + String(p).replace('.', ',') + ' points)', utile * p / 20]; }), [['Relecture', 15]]);
      Array.prototype.forEach.call(root.querySelectorAll('.nt-route-p'), function (o, i) { o.textContent = String([a, b, c][i]).replace('.', ',') + ' points'; });
      bande.innerHTML = ''; sortie.innerHTML = '';
      et.forEach(function (x, i) { var d = el('div', '', x[1] > 14 ? Math.round(x[1]) + ' min' : ''); d.style.flex = x[1] + ' 1 0'; d.style.background = CO[i]; d.title = x[0]; bande.appendChild(d); sortie.appendChild(el('tr', '', '<td style="text-align:left"><b style="color:' + CO[i] + '">■</b> ' + x[0] + '</td><td>' + Math.round(x[1]) + ' min</td><td>' + heure(t) + ' → <b>' + heure(t + x[1]) + '</b></td>')); t += x[1]; });
    }
    Array.prototype.forEach.call(ps, function (p) { p.addEventListener('input', maj); }); h.addEventListener('change', maj); maj();
  });
})();
