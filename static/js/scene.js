/* Mode « scène » : une animation d'une page de cours posée directement sur le fond d'une présentation.
   Adresse : …/tspe/cours/cinetique/?anim=lab-ordre1&scene=sombre (ou scene=clair)   (chargé par custom-header.html, avant tout le reste)
   - le cadre et les fonds blancs disparaissent, le dessin prend toute la place, les textes grandissent ;
   - les couleurs prévues pour un fond blanc sont transposées pour un fond sombre : noir → blanc, pastel → sombre,
     couleurs vives éclaircies, teinte conservée. La même règle vaut pour les canvas, la feuille de style, les SVG et les styles en ligne ;
   - canvas data-scene="tel" : dessin déjà fait pour un fond sombre (ciel, écran…), laissé tel quel ;
   - &sans=tdemi,tau : masque les éléments data-notion="tdemi" ; les scripts testent window.SANS('tdemi') ;
   - &regle=csyst:hcl : choisit une option (bouton radio) au départ, ou coche une case (&regle=demi:oui) ; &titre=… : remplace le titre. */
(function () {
  'use strict';
  var q = new URLSearchParams(location.search), sans = (q.get('sans') || '').split(',');
  var clair = q.get('scene') === 'clair';                                                   /* présentation à fond clair : les couleurs restent celles du cours */
  window.SANS = function (n) { return sans.indexOf(n) >= 0; };
  document.documentElement.className += ' nt-scene' + (clair ? ' nt-clair' : '') + sans.filter(Boolean).map(function (n) { return ' sans-' + n; }).join('');
  var st = document.createElement('style');
  st.textContent = 'html,body{background:transparent!important}body>*{visibility:hidden!important}.nt-lab.nt-plein{visibility:visible!important}' + sans.filter(Boolean).map(function (n) { return '[data-notion~="' + n.replace(/\W/g, '') + '"]{display:none!important}'; }).join('');
  document.head.appendChild(st);

  /* ---------------- transposition d'une couleur ---------------- */
  var essai = document.createElement('canvas').getContext('2d'), memo = {};
  var F0 = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'fillStyle'), S0 = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'strokeStyle');
  function lire(c) {                                                                       /* → [r, v, b, a] entre 0 et 1 */
    F0.set.call(essai, '#010203'); F0.set.call(essai, c); var s = F0.get.call(essai);
    if (s === '#010203' && !/^#?0?10?2/.test(c)) { return null; }
    if (s[0] === '#') { return [parseInt(s.slice(1, 3), 16) / 255, parseInt(s.slice(3, 5), 16) / 255, parseInt(s.slice(5, 7), 16) / 255, 1]; }
    var m = s.match(/[\d.]+/g); return m ? [m[0] / 255, m[1] / 255, m[2] / 255, m[3] === undefined ? 1 : +m[3]] : null;
  }
  var lin = function (x) { return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }, gam = function (x) { return x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; };
  function oklch(c) {
    var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    var A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(A, B), Math.atan2(B, A)];
  }
  function rvb(L, C, h) {
    for (var i = 0; i < 24; i++) {
      var A = C * Math.cos(h), B = C * Math.sin(h), l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3), m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3), s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3);
      var o = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
      if (Math.min.apply(null, o) > -0.002 && Math.max.apply(null, o) < 1.002) { break; } C *= 0.93;
    }
    return o.map(function (x) { return Math.round(255 * Math.max(0, Math.min(1, gam(Math.max(0, x))))); });
  }
  /* genre : 'trait' (stroke, bordure), 'fond' (remplissage), 'texte' */
  function transposer(c, genre) {
    if (clair || typeof c !== 'string') { return c; }
    var cle = genre + c; if (memo[cle] !== undefined) { return memo[cle]; }
    var x = lire(c); if (!x) { return (memo[cle] = c); }
    var a = x[3], k = oklch(x), L = k[0], C = k[1], h = k[2], N, D = C;
    if (a === 0) { return (memo[cle] = c); }
    if (genre === 'trait' && L > 0.86 && C < 0.05) { return (memo[cle] = 'rgba(255,255,255,' + (0.2 * a).toFixed(3) + ')'); }         /* quadrillage */
    if (C < 0.045) { N = L > 0.86 ? 0.25 : L > 0.66 ? 0.8 : L > 0.35 ? 0.88 : 0.97; if (genre === 'fond' && L > 0.6 && L <= 0.86) { N = 0.62; } if (genre === 'fond' && L > 0.86) { N = 0.25 + (1 - L) * 1.6; a *= 0.72; } }
    else if (L > 0.86 && C < 0.105) { N = genre === 'fond' ? 0.4 : 0.86; D = genre === 'fond' ? Math.max(C * 1.5, 0.06) : C; if (genre === 'fond') { a *= 0.75; } }   /* pastels */
    else if (L < 0.42 && C < 0.12) { N = 0.9; D = C * 0.55; }                              /* bleu nuit, bruns : textes et contours */
    else { N = Math.max(L, genre === 'fond' ? 0.7 : 0.76); D = Math.min(C, 0.19); }        /* couleurs vives */
    var o = rvb(N, D, h);
    return (memo[cle] = a >= 0.999 ? '#' + o.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('') : 'rgba(' + o.join(',') + ',' + a.toFixed(3) + ')');
  }

  /* ---------------- réglages par animation ----------------
     tel   : dessin fait pour un fond sombre, laissé tel quel ;      photo : couleurs réelles (spectres), textes transposés ;
     decor : objets et paysages aux couleurs d'origine, traits et textes transposés. */
  var MODES = {
    'lab-fente': { screen: 'tel' }, 'lab-young': { screen: 'tel' }, 'lab-formes': 'tel', 'lab-sources': 'tel', 'lab-spectre': 'photo', 'lab-exo': { orbit: 'tel', line: 'photo' },
    'lab-separ': 'decor', 'lab-terre': 'tel', 'lab-tours': 'decor', 'lab-gal': 'decor', 'lab-tep': 'tel', 'lab-canon': 'tel', 'lab-circ': 'tel', 'lab-pe': 'decor',
    'lab-modes': function (l) { return l.querySelector('[value="ray"]:checked') ? 'tel' : ''; }
  };
  function mode(c) {
    var e = etat(c), k = c.canvas; if (e.mode !== undefined) { return e.mode; } if (!k.isConnected) { return 'tel'; }
    var l = k.closest('.nt-lab'), m = k.dataset.scene || (l && MODES[l.id]) || ''; if (typeof m === 'function') { m = m(l); e.dyn = true; }
    if (typeof m === 'object') { var g = ''; Object.keys(m).forEach(function (n) { if (k.classList.contains(n)) { g = m[n]; } }); m = g; }
    return (e.mode = m);
  }

  /* ---------------- canvas : on intercepte les couleurs au moment du dessin ---------------- */
  var P = CanvasRenderingContext2D.prototype, brut = new WeakMap();
  function etat(c) { var e = brut.get(c); if (!e) { e = { f: '#000000', s: '#000000', pile: [], tel: null, w: c.canvas.width }; brut.set(c, e); } return e; }
  function decor(c) { var m = mode(c); return m === 'decor' || m === 'photo'; }
  function tel(c) { return mode(c) === 'tel' || etat(c).tel; }
  Object.defineProperty(P, 'fillStyle', { configurable: true, get: function () { return etat(this).f; }, set: function (v) { etat(this).f = v; F0.set.call(this, tel(this) || decor(this) ? v : transposer(v, 'fond')); } });
  Object.defineProperty(P, 'strokeStyle', { configurable: true, get: function () { return etat(this).s; }, set: function (v) { etat(this).s = v; S0.set.call(this, tel(this) || mode(this) === 'photo' ? v : transposer(v, 'trait')); } });
  var sv = P.save, rs = P.restore, fr = P.fillRect, cr = P.clearRect, ft = P.fillText, stx = P.strokeText;
  P.save = function () { var e = etat(this); e.pile.push([e.f, e.s]); return sv.call(this); };
  P.restore = function () { var e = etat(this), v = e.pile.pop(); if (v) { e.f = v[0]; e.s = v[1]; } return rs.call(this); };
  P.clearRect = function () { var e = brut.get(this); if (e && e.dyn) { e.mode = undefined; } return cr.apply(this, arguments); };
  P.fillRect = function (x, y, w, h) {
    var c = this.canvas, m = this.getTransform(), e = etat(this);
    if (typeof e.f !== 'string' && e.f.__clair > 0.8 && !tel(this) && x * m.a + m.e <= 2 && y * m.d + m.f <= 2 && (x + w) * m.a + m.e >= c.width - 3 && (y + h) * m.d + m.f >= c.height * 0.5) { return; }
    if (c.isConnected && x * m.a + m.e <= 2 && y * m.d + m.f <= 2 && (x + w) * m.a + m.e >= c.width - 3 && (y + h) * m.d + m.f >= c.height - 3 && mode(this) !== 'photo') {
      if (typeof e.f !== 'string') { if (e.f.__clair > 0.8) { return cr.call(this, x, y, w, h); } return fr.call(this, x, y, w, h); }
      var k = lire(e.f), L = k ? oklch(k)[0] : 1;                                           /* fond général du dessin */
      if (k && k[3] > 0.95 && !(clair && L < 0.4)) { cr.call(this, x, y, w, h); if (e.tel !== (L < 0.4)) { e.tel = L < 0.4; } return; }
    }
    return fr.call(this, x, y, w, h);
  };
  P.fillText = function () {
    if (!clair && !tel(this)) { var e = etat(this), v = F0.get.call(this); F0.set.call(this, transposer(e.f, 'texte')); if (e.f === '#fff' || e.f === '#ffffff' || e.f === 'white') { F0.set.call(this, decor(this) ? '#fff' : '#10151a'); } ft.apply(this, arguments); F0.set.call(this, v); return; }
    ft.apply(this, arguments);
  };
  P.strokeText = function () {                                                             /* liseré clair derrière un texte → liseré sombre */
    if (!clair && !tel(this)) { var v = S0.get.call(this), k = lire(String(etat(this).s)); if (k && oklch(k)[0] > 0.86) { S0.set.call(this, 'rgba(28,32,36,.78)'); } stx.apply(this, arguments); S0.set.call(this, v); return; }
    stx.apply(this, arguments);
  };
  ['createLinearGradient', 'createRadialGradient'].forEach(function (n) {
    var g0 = P[n]; P[n] = function () { var g = g0.apply(this, arguments), t = tel(this) || decor(this), a0 = g.addColorStop; g.__clair = 1; g.addColorStop = function (o, c) { var k = lire(c); if (k) { g.__clair = Math.min(g.__clair, k[3] < 0.5 ? 0 : oklch(k)[0]); } return a0.call(g, o, t ? c : transposer(c, 'fond')); }; return g; };
  });
  var W0 = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width');           /* changer la taille remet le pinceau à zéro */
  Object.defineProperty(HTMLCanvasElement.prototype, 'width', { configurable: true, get: W0.get, set: function (v) { W0.set.call(this, v); var c = this.__c2d; if (c) { var e = etat(c); e.f = '#000000'; e.s = '#000000'; e.pile = []; if (!tel(c)) { F0.set.call(c, transposer('#000', 'fond')); S0.set.call(c, transposer('#000', 'trait')); } } } });
  var gc = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (t) { var c = gc.apply(this, arguments); if (t === '2d' && c) { this.__c2d = c; } return c; };
  /* petits caractères : 11 px devient 12,5 px */
  var T0 = Object.getOwnPropertyDescriptor(P, 'font');
  Object.defineProperty(P, 'font', { configurable: true, get: T0.get, set: function (v) { T0.set.call(this, String(v).replace(/([\d.]+)px/, function (m, n) { return (n < 12.5 ? 12.5 + (n - 12.5) * 0.35 : +n).toFixed(2) + 'px'; })); } });

  /* ---------------- variables de couleur : les scripts lisent les valeurs d'origine ---------------- */
  var vars = {}, gp = CSSStyleDeclaration.prototype.getPropertyValue;
  CSSStyleDeclaration.prototype.getPropertyValue = function (n) { return vars[n] !== undefined ? vars[n] : gp.call(this, n); };

  /* ---------------- feuilles de style, styles en ligne, SVG ---------------- */
  var RE = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|\bwhite\b|\bblack\b/gi;
  function genre(p) { return /^(border|outline|column-rule|stroke|text-decoration)/.test(p) ? 'trait' : /^(color|-webkit-text-fill|caret)/.test(p) ? 'texte' : 'fond'; }
  function convertir(v, g) { return v.replace(RE, function (c) { return transposer(c, g); }); }
  function regles(l) {
    Array.prototype.forEach.call(l, function (r) {
      if (r.cssRules && r.cssRules.length) { regles(r.cssRules); } if (!r.style || /nt-scene/.test(r.selectorText || '')) { return; }
      for (var i = 0, noms = Array.prototype.slice.call(r.style); i < noms.length; i++) {
        var p = noms[i], v = gp.call(r.style, p); RE.lastIndex = 0; if (!RE.test(v) || /url\(/.test(v) || p === 'box-shadow' || p === 'text-shadow') { continue; }
        if (p.slice(0, 2) === '--') {
          if (/^(:root|html)/.test(r.selectorText || '')) { vars[p] = v.trim(); }
          r.style.setProperty(p, p === '--line' ? 'rgba(255,255,255,.28)' : convertir(v, /-bg$|^--bg$/.test(p) ? 'fond' : 'trait'), r.style.getPropertyPriority(p));
        } else { r.style.setProperty(p, convertir(v, genre(p)), r.style.getPropertyPriority(p)); }
      }
    });
  }
  function feuilles() { if (clair) { return; } Array.prototype.forEach.call(document.styleSheets, function (s) { if (s.__scene || s.ownerNode === st) { return; } try { regles(s.cssRules); s.__scene = true; } catch (e) { /* feuille d'un autre site */ } }); }
  var vus = new WeakMap();
  function element(e) {
    if (clair || e.nodeType !== 1 || e.tagName === 'CANVAS' || e.closest('[data-scene="tel"]')) { return; }
    var m = vus.get(e); if (!m) { m = {}; vus.set(e, m); }
    if (e.style && e.style.length) {
      Array.prototype.slice.call(e.style).forEach(function (p) { var v = gp.call(e.style, p); RE.lastIndex = 0; if (!RE.test(v) || m[p] === v || /url\(/.test(v)) { return; } var n = convertir(v, genre(p)); e.style.setProperty(p, n, e.style.getPropertyPriority(p)); m[p] = gp.call(e.style, p); });
    }
    ['fill', 'stroke', 'stop-color'].forEach(function (p) { var v = e.getAttribute(p); if (!v || v === 'none' || v === 'currentColor' || /url|inherit|transparent/.test(v) || m['@' + p] === v) { return; } var t = /^(text|tspan)$/.test(e.tagName) || e.closest('text'), n = transposer(v, p === 'stroke' ? (t && /^#(f|F)|white/.test(v) ? 'fond' : 'trait') : t ? 'texte' : 'fond'); m['@' + p] = n; if (n !== v) { e.setAttribute(p, n); } });
  }
  function arbre(r) { element(r); if (r.querySelectorAll) { Array.prototype.forEach.call(r.querySelectorAll('[style],[fill],[stroke],[stop-color]'), element); } }
  document.addEventListener('DOMContentLoaded', function () {
    var lab = document.getElementById(q.get('anim') || ''); feuilles(); if (!lab) { return; }
    if (q.get('titre')) { var t = lab.querySelector('.nt-lab-title'); if (t) { t.textContent = q.get('titre'); } }
    arbre(lab);
    new MutationObserver(function (L) { L.forEach(function (x) { if (x.type === 'childList') { x.addedNodes.forEach(arbre); } else { element(x.target); } }); }).observe(lab, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'fill', 'stroke', 'stop-color'] });
    (q.get('regle') || '').split(',').forEach(function (x) { var k = x.split(':'), i = k[1] && (lab.querySelector('input[name="' + k[0] + '"][value="' + k[1] + '"]') || lab.querySelector('input[type="checkbox"][data-p="' + k[0] + '"]')); if (i) { window.addEventListener('load', function () { i.click(); }); } });
    window.addEventListener('load', feuilles);
  });

  /* ---------------- téléphone : un balayage du doigt fait avancer la présentation ----------------
     sauf s'il part d'un réglage (curseur, champ) ou d'un dessin que l'on manipule au doigt */
  (function () {
    var d = null;
    function reserve(e) { var c = e.target.closest && e.target.closest('input:not([type="radio"]):not([type="checkbox"]), select, textarea, .nt-drag, .tl-drag, label.nt-ctrl'); return !!c; }
    document.addEventListener('touchstart', function (e) { d = e.touches.length === 1 && !reserve(e) ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      if (!d || e.touches.length !== 1) { d = null; return; }
      var x = e.touches[0].clientX - d.x, y = e.touches[0].clientY - d.y, seuil = Math.min(window.innerWidth, window.innerHeight) * 0.07; if (e.cancelable) { e.preventDefault(); }
      if (Math.max(Math.abs(x), Math.abs(y)) < seuil) { return; }
      d = null; window.parent.postMessage({ type: 'cours-balayage', sens: Math.abs(x) > Math.abs(y) ? (x < 0 ? 'right' : 'left') : (y < 0 ? 'down' : 'up') }, '*');
    }, { passive: false });
  })();

  /* ---------------- mise en page : le dessin occupe toute la hauteur laissée libre ---------------- */
  var natures = new WeakMap();
  window.SCENE = {
    ajuster: function (lab) {
      var W = window.innerWidth, H = window.innerHeight, dessins = Array.prototype.filter.call(lab.querySelectorAll('canvas, svg.nt-svg'), function (c) { return c.offsetWidth !== 0 || c.getBoundingClientRect().width; });
      dessins.forEach(function (d) { if (!natures.has(d)) { natures.set(d, d.getBoundingClientRect().height / (parseFloat(lab.style.zoom) || 1)); } });
      function poser(z, f) { lab.style.zoom = 1; lab.style.maxHeight = 'none'; lab.style.width = W / z + 'px'; lab.style.height = 'auto'; dessins.forEach(function (d) { var h = natures.get(d); d.dataset.sch = 1; d.style.setProperty('--sch', Math.round(h * f) + 'px'); if (d.style.aspectRatio) { d.style.setProperty('width', 'auto', 'important'); d.style.setProperty('max-width', '100%', 'important'); } }); return lab.offsetHeight; }
      var hmax = Math.max.apply(null, dessins.map(function (d) { return natures.get(d); }).concat(1));
      var zmax = Math.max(1.75, Math.min(2.6, W / 460 * (W < H ? 1 : 0))), z, f = 1, bon = false, part = 0;
      for (z = zmax; z > 0.7; z -= 0.07) {
        var h1 = poser(z, 1), dispo = H / z; if (!dessins.length) { if (h1 <= dispo) { bon = true; break; } continue; }
        var h2 = poser(z, 1.5), pente = (h2 - h1) / 0.5; if (pente < 1) { f = 1; if (h1 <= dispo) { bon = true; break; } continue; }
        f = 1 + (dispo - h1) / pente; part = pente * f / dispo;                              /* part de la hauteur occupée par le dessin */
        if (part >= (lab.id === 'lab-chrono' ? 0.42 : 0.5) && f >= Math.min(0.9, 290 / hmax)) { bon = true; break; }
      }
      if (!bon) { z = Math.max(z, 0.77); }
      f = Math.max(0.5, Math.min(3.2, f)); var h = poser(z, f);
      if (dessins.length && h > H / z + 1) { f *= 1 - (h - H / z) / Math.max(60, pente * f); h = poser(z, f); }
      lab.style.zoom = z; lab.style.left = '0px'; lab.style.top = Math.max(0, (H / z - h) / 2) + 'px';   /* pas de hauteur maximale : un contenu qui grandit (formules) relance l'ajustement */
      return z;
    }
  };
})();
