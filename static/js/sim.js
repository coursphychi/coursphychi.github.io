/* sim.js — socle des simulations des colles (pages sim-*.md, cavite.md) et des animations des méthodes (anim-*.js, dans les fiches) : commandes, vues en perspective, outils de tracé.
   Sim(o) construit la page dans <div id="sim"> et l'anime.
     o.etat       objet des paramètres ; les commandes le modifient, etat.joue vaut faux en pause
     o.etapes     libellés des grandes étapes (etat.etape = 0, 1, …)
     o.reglages   { type: 'curseur', cle, nom, min, max, pas, dit(S) } | { type: 'choix', cle, nom, options: [[valeur, libellé]] }
                  { type: 'bascule', cle, nom } | { type: 'boutons', cle, nom, boutons: [[libellé, action]] } ; si(S) : visible ou non
     o.graphes    [{ titre, aria, tire(x, y) }]  titre : texte ou fonction ; tire : le graphe se manipule à la souris, coordonnées en pixels ; libre(S) : pas de manipulation à cette étape
     o.camera     { lacet, tangage, min, max, limite } : la vue principale tourne ; sinon o.tire(x, y)
     o.avance(dt) fait évoluer l'état ; o.dessine(scene, graphes) trace ; o.dit() rend { badge, couleur, phrase }
     o.change(cle, ancien) après une commande ; o.cote : graphes à droite de la vue ; o.note : ligne finale */
(function () {
  'use strict';
  var POLICE = '"Averia Serif Libre", Georgia, serif', HALO = 'rgba(252,252,250,.85)';

  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html !== undefined) e.innerHTML = html; return e; }

  /* Sim.page(nom, fabrique) : la fabrique est lancée une fois pour la page de la simulation (<div id="sim">) et une fois par vue réduite
     <div class="cv cv-mini" data-sim="nom" data-etape="0" data-cles="cle1,cle2" data-graphe="0" data-etat='{"cle": valeur}'><a href="…">…</a></div>
     data-etape : une étape, ou plusieurs séparées par des virgules ; data-cles, data-graphe : commandes et graphes gardés, tous par défaut. Les animations des méthodes (anim-*.js) n'existent que sous cette forme. */
  var hote = null, faite = null;
  Sim.page = function (nom, fabrique) {
    var p = document.getElementById('sim'); if (p) { hote = { el: p }; fabrique(); }
    document.querySelectorAll('[data-sim="' + nom + '"]').forEach(function (e) {
      var io = new IntersectionObserver(function (x) {
        if (!x[0].isIntersecting) return; io.disconnect(); var d = e.dataset, et = (d.etape || '0').split(',').map(Number), init = JSON.parse(d.etat || '{}');
        hote = { el: e, mini: { etapes: et, cles: d.cles && d.cles.split(','), graphes: d.graphe && d.graphe.split(',').map(Number) } }; faite = null; fabrique(); if (!faite) return;
        faite.regle('etape', et[0]); for (var k in init) faite.regle(k, init[k]);
      }, { rootMargin: '500px' }); io.observe(e);
    });
  };

  function Sim(o) {
    if (!hote) return null; var racine = hote.el, mini = hote.mini, visible = !mini;
    var S = o.etat, sim = { S: S }, vues = [], maj;
    if (S.joue === undefined) S.joue = !matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (o.etapes && (!mini || mini.etapes.length > 1)) {
      var et = el('div', { 'class': 'cv-etapes', role: 'group', 'aria-label': 'Étapes' });
      o.etapes.forEach(function (t, i) { if (mini && mini.etapes.indexOf(i) < 0) return; var b = el('button', { type: 'button' }, '<b>' + (i + 1) + '</b>' + t); b.onclick = function () { regle('etape', i); }; b._v = function () { b.setAttribute('aria-pressed', S.etape === i); }; vues.push(b._v); et.appendChild(b); });
      racine.appendChild(et);
    }
    var corps = el('div', { 'class': mini ? 'cv-duo' : o.cote ? 'cv-cote' : '' }), gauche = mini ? racine : el('div'), lien = mini && racine.querySelector('a'); racine.appendChild(corps); if (!mini) corps.appendChild(gauche);
    var scene = el('canvas', { 'class': 'cv-grand', role: 'img', 'aria-label': o.aria || '' }), etat = el('p', { 'class': 'cv-etat' }), badge = el('span', { 'class': 'cv-badge' }), phrase = el('span', { 'aria-live': 'polite' });
    (mini ? corps : gauche).appendChild(scene); etat.appendChild(badge); etat.appendChild(phrase); gauche.appendChild(etat);
    if (!o.camera && !o.tire) scene.style.cursor = 'default';

    var zone = el('div', { 'class': 'cv-reglages' }); gauche.appendChild(zone);
    (o.reglages || []).forEach(function (r) {
      if (mini && mini.cles && mini.cles.indexOf(r.cle) < 0) return; var b, i;
      if (r.type === 'curseur') {
        b = el('label', {}, '<span><span>' + r.nom + '</span><output></output></span>'); i = el('input', { type: 'range', min: r.min, max: r.max, step: r.pas }); b.appendChild(i);
        i.addEventListener('input', function () { regle(r.cle, +i.value); });
        vues.push(function () { i.value = S[r.cle]; b.querySelector('output').innerHTML = r.dit(S); });
      } else {
        b = el('div', { 'class': 'cv-choix', role: 'group' }, r.nom && r.type !== 'bascule' ? '<span>' + r.nom + '</span>' : '');
        if (r.type === 'choix') r.options.forEach(function (c) { var x = el('button', { type: 'button' }, c[1]); x.onclick = function () { regle(r.cle, c[0]); }; vues.push(function () { x.setAttribute('aria-pressed', S[r.cle] === c[0]); }); b.appendChild(x); });
        if (r.type === 'bascule') { i = el('button', { type: 'button' }, r.nom); i.onclick = function () { regle(r.cle, !S[r.cle]); }; vues.push(function () { i.setAttribute('aria-pressed', !!S[r.cle]); }); b.appendChild(i); }
        if (r.type === 'boutons') r.boutons.forEach(function (c) { var x = el('button', { type: 'button' }, c[0]); x.onclick = function () { c[1](); maj(); }; b.appendChild(x); });
      }
      if (r.si) vues.push(function () { b.hidden = !r.si(S); });
      zone.appendChild(b);
    });
    var bp = el('div', { 'class': 'cv-choix' }), pause = el('button', { type: 'button' }); pause.onclick = function () { S.joue = !S.joue; maj(); }; bp.appendChild(pause); zone.appendChild(bp); if (lien) zone.appendChild(lien);
    vues.push(function () { pause.textContent = S.joue ? 'pause' : 'lecture'; });

    var gr = el('div', { 'class': 'cv-graphes' }), toiles = (o.graphes || []).map(function (d, i) {
      if (mini && mini.graphes && mini.graphes.indexOf(i) < 0) return document.createElement('canvas');      /* graphe non montré : tracé hors page */
      var f = el('figure'), c = el('canvas', { 'class': 'cv-petit' + (d.tire ? ' cv-tire' : ''), role: 'img', 'aria-label': d.aria || '' }); if (d.tire && d.curseur) c.style.cursor = d.curseur;
      var ti = el('figcaption'), lu; vues.push(function () { var t = typeof d.titre === 'function' ? d.titre(S) : d.titre; if (t !== lu) ti.innerHTML = lu = t; if (d.tire && d.libre) c.style.cursor = d.libre(S) ? 'default' : d.curseur || ''; }); f.appendChild(ti); f.appendChild(c); gr.appendChild(f);
      if (d.tire) glisse(c, function (e) { tireSur(c, e, d.tire); }, function (e) { tireSur(c, e, d.tire); });
      return c;
    });
    if (!mini || toiles.some(function (c) { return c.parentNode; })) (o.cote || mini ? corps : racine).appendChild(gr);
    if (o.note && !mini) racine.appendChild(el('p', { 'class': 'cv-note' }, o.note));

    function tireSur(c, e, f) { var r = c.getBoundingClientRect(); f(e.clientX - r.left, e.clientY - r.top); maj(); }
    function regle(cle, v) { var a = S[cle]; if (a === v) return; S[cle] = v; if (o.change) o.change(cle, a); maj(); }
    maj = sim.maj = function () {
      vues.forEach(function (f) { f(); }); dire(); dessine();
    };
    sim.regle = regle; sim.montre = function () { vues.forEach(function (f) { f(); }); };      /* montre : curseurs à jour quand l'état évolue seul */
    var dernier = '';
    function dire() {
      var d = o.dit(), cle = d.badge + d.couleur + d.phrase; if (cle === dernier) return; dernier = cle;
      badge.innerHTML = d.badge; badge.style.setProperty('--etat', d.couleur); if (phrase.innerHTML !== d.phrase) phrase.innerHTML = d.phrase;
    }
    function dessine() { o.dessine(prepare(scene), toiles.map(prepare)); }

    if (o.camera) {
      var der, c = o.camera; c.limite = c.limite || 9;
      glisse(scene, function (e) { der = [e.clientX, e.clientY]; }, function (e) {
        c.lacet = Math.max(-c.limite, Math.min(c.limite, c.lacet - (e.clientX - der[0]) * .006)); c.tangage = Math.max(c.min === undefined ? .05 : c.min, Math.min(c.max || 1.4, c.tangage + (e.clientY - der[1]) * .006)); der = [e.clientX, e.clientY]; dessine();
      });
    } else if (o.tire) glisse(scene, function (e) { tireSur(scene, e, o.tire); }, function (e) { tireSur(scene, e, o.tire); });

    var avant = 0;
    function boucle(t) { var dt = Math.min(.05, (t - avant) / 1000); avant = t; if (S.joue && visible && !document.hidden) { o.avance(dt); dire(); dessine(); } requestAnimationFrame(boucle); }
    if (mini) new IntersectionObserver(function (x) { visible = x[x.length - 1].isIntersecting; }, { rootMargin: '60px' }).observe(racine);
    new ResizeObserver(dessine).observe(racine);
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('italic 15px "Averia Serif Libre"'), document.fonts.load('700 15px "Averia Serif Libre"')]).then(dessine, dessine);
    maj(); requestAnimationFrame(boucle); faite = sim;
    return sim;
  }

  function glisse(cv, debut, bouge) {
    var actif = false; cv.addEventListener('pointerdown', function (e) { actif = true; cv.setPointerCapture(e.pointerId); debut(e); });
    cv.addEventListener('pointermove', function (e) { if (actif) bouge(e); }); ['pointerup', 'pointercancel'].forEach(function (t) { cv.addEventListener(t, function () { actif = false; }); });
  }
  function prepare(cv) {
    var w = cv.clientWidth || 320, h = cv.clientHeight || 240, d = Math.min(window.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    var g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = g.lineCap = 'round';
    return { g: g, w: w, h: h };
  }

  Sim.ENCRE = '#26314D'; Sim.GRIS = '#6B7690'; Sim.ROSE = '#E11D48'; Sim.BLEU = '#2A6BC4'; Sim.OCRE = '#B86E0C'; Sim.VIOLET = '#7350B5'; Sim.VERT = '#2F7D4A'; Sim.ROUGE = '#C44A38'; Sim.SARCELLE = '#14858C';
  Sim.nb = function (x, d) { return (Math.abs(x) < .5 * Math.pow(10, -d) ? 0 : x).toFixed(d).replace('.', ',').replace('-', '−'); };
  Sim.borne = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  /* texte italique avec indice (« f_c »), et texte droit ; ancre : g, c, d */
  Sim.texte = function (g, s, x, y, couleur, ancre, taille, gras) {
    taille = taille || 15; var m = s.split('_'), st = gras ? '700 ' : '', w, w2 = 0;
    g.font = 'italic ' + st + taille + 'px ' + POLICE; w = g.measureText(m[0]).width;
    if (m[1]) { g.font = 'italic ' + st + taille * .72 + 'px ' + POLICE; w2 = g.measureText(m[1]).width; }
    x -= ancre === 'c' ? (w + w2) / 2 : ancre === 'd' ? w + w2 : 0;
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = couleur; g.lineWidth = 4; g.strokeStyle = HALO;
    if (m[1]) { g.strokeText(m[1], x + w, y + taille * .28); g.fillText(m[1], x + w, y + taille * .28); }
    g.font = 'italic ' + st + taille + 'px ' + POLICE; g.strokeText(m[0], x, y); g.fillText(m[0], x, y);
  };
  Sim.droit = function (g, s, x, y, couleur, ancre, taille) {
    g.font = (taille || 14) + 'px ' + POLICE; g.textAlign = ancre === 'c' ? 'center' : ancre === 'd' ? 'right' : 'left'; g.textBaseline = 'middle';
    g.lineWidth = 4; g.strokeStyle = HALO; g.strokeText(s, x, y); g.fillStyle = couleur; g.fillText(s, x, y);
  };
  Sim.trait = function (g, pts, couleur, ep, tirets) {
    g.beginPath(); for (var i = 0; i < pts.length; i++) i ? g.lineTo(pts[i][0], pts[i][1]) : g.moveTo(pts[i][0], pts[i][1]);
    g.setLineDash(tirets || []); g.strokeStyle = couleur; g.lineWidth = ep; g.stroke(); g.setLineDash([]);
  };
  Sim.pointe = function (g, x, y, dx, dy, t, couleur) {
    var n = Math.hypot(dx, dy); if (n < 1e-6) return; dx /= n; dy /= n;
    g.beginPath(); g.moveTo(x + dx * t * .5, y + dy * t * .5); g.lineTo(x - dx * t * .5 - dy * t * .42, y - dy * t * .5 + dx * t * .42); g.lineTo(x - dx * t * .5 + dy * t * .42, y - dy * t * .5 - dx * t * .42); g.closePath(); g.fillStyle = couleur; g.fill();
  };
  Sim.fleche = function (g, a, b, couleur, ep, t) {     /* la pointe rapetisse avec la flèche */
    var n = Math.hypot(b[0] - a[0], b[1] - a[1]); if (n < 1.5) return; t = Math.min(t || 8, n * .8); Sim.trait(g, [a, b], couleur, ep); Sim.pointe(g, b[0], b[1], b[0] - a[0], b[1] - a[1], t, couleur);
  };
  Sim.poly = function (g, pts, fond, bord, ep) {
    g.beginPath(); for (var i = 0; i < pts.length; i++) i ? g.lineTo(pts[i][0], pts[i][1]) : g.moveTo(pts[i][0], pts[i][1]); g.closePath();
    if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1; g.stroke(); }
  };
  Sim.rond = function (g, x, y, r, fond, bord, ep) { g.beginPath(); g.arc(x, y, r, 0, 7); if (fond) { g.fillStyle = fond; g.fill(); } if (bord) { g.strokeStyle = bord; g.lineWidth = ep || 1.5; g.stroke(); } };

  /* perspective : (X vers la droite, Y vers le haut, D vers le fond) -> [x, y, profondeur] ; la boîte donnée remplit la vue */
  Sim.camera = function (P, c, boite, marge) {
    var cy = Math.cos(c.lacet), sy = Math.sin(c.lacet), ct = Math.cos(c.tangage), st = Math.sin(c.tangage), foc = c.foc || 9, ech = 1, ox = 0, oy = 0;
    function proj(X, Y, D) { var X1 = cy * X + sy * D, D1 = -sy * X + cy * D, Y1 = ct * Y + st * D1, p = ct * D1 - st * Y, s = foc / (foc + p) * ech; return [ox + X1 * s, oy - Y1 * s, p]; }
    var q = boite.map(function (b) { return proj(b[0], b[1], b[2]); }), xs = q.map(function (a) { return a[0]; }), ys = q.map(function (a) { return a[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), m = marge || 24, e = Math.min((P.w - 2 * m) / (x1 - x0), (P.h - 2 * m) / (y1 - y0));
    ox = P.w / 2 - e * (x0 + x1) / 2; oy = P.h / 2 - e * (y0 + y1) / 2; ech = e; proj.ech = e;
    return proj;
  };
  /* voile tendu entre l'axe (X, 0, 0) et la courbe (X, Y, D), partie lointaine d'abord ; rayons : un trait vers l'axe tous les n points */
  Sim.ruban = function (g, q, X, Y, D, couleur, ep, voile, rayons) {
    var n = X.length, a = [], p = [], i; for (i = 0; i < n; i++) { a.push(q(X[i], 0, 0)); p.push(q(X[i], Y[i], D[i])); }
    [1, -1].forEach(function (c) { g.lineCap = c > 0 ? 'butt' : 'round'; for (i = 0; i + 1 < n; i++) if ((D[i] > 1e-9 ? 1 : -1) === c) { if (voile) Sim.poly(g, [a[i], p[i], p[i + 1], a[i + 1]], 'rgba(' + voile + ',' + (c > 0 ? .12 : .18) + ')'); g.globalAlpha = c > 0 ? .55 : 1; if (rayons && i % rayons === 0) Sim.trait(g, [a[i], p[i]], couleur, .9); Sim.trait(g, [p[i], p[i + 1]], couleur, c > 0 ? ep * .7 : ep); g.globalAlpha = 1; } });
  };
  /* repère plan : R.X(x), R.Y(y) en pixels ; R.x(px), R.y(py) l'inverse */
  Sim.repere = function (P, xa, xb, ya, yb, m) {
    m = m || [22, 24, 30, 44]; var x0 = m[3], x1 = P.w - m[1], y1 = m[0], y0 = P.h - m[2];
    return { x0: x0, x1: x1, y0: y0, y1: y1, X: function (x) { return x0 + (x1 - x0) * (x - xa) / (xb - xa); }, Y: function (y) { return y0 - (y0 - y1) * (y - ya) / (yb - ya); }, x: function (p) { return xa + (p - x0) / (x1 - x0) * (xb - xa); }, y: function (p) { return ya + (y0 - p) / (y0 - y1) * (yb - ya); } };
  };
  Sim.courbe = function (g, R, f, a, b, couleur, ep, tirets, n) { var p = [], i; n = n || 200; for (i = 0; i <= n; i++) { var x = a + (b - a) * i / n; p.push([R.X(x), R.Y(f(x))]); } Sim.trait(g, p, couleur, ep, tirets); };
  window.Sim = Sim;
})();
