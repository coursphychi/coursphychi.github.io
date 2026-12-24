/* photocopieur.js — tracé des rayons à travers les trois lentilles du photocopieur ; balises : layouts/shortcodes/photocopieur.html */
(function () {
  var root = document.getElementById('pc-anim');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  var X0 = 60, KX = 1.65, CY = 165;          // échelle horizontale : 1,65 px/mm
  var D = 384, XA = 180, XB = 204;           // récepteur, positions extrêmes de L3 (mm)
  var F_DIV = -90, F3 = 35;                  // focales (mm)
  var H = 59.4;                              // demi-hauteur du document (px)
  var AIMS = [26, 4, -18];                   // hauteurs visées dans le plan de L2
  var COL = ['#2563EB', '#E11D48'];
  var gRays = root.querySelector('#pc-rays'), gExt = root.querySelector('#pc-ext');
  var gImg = root.querySelector('#pc-img'), gInter = root.querySelector('#pc-inter');
  var l3 = root.querySelector('#pc-l3'), slider = root.querySelector('#pc-s');
  var sv = root.querySelector('#pc-sv'), txt = root.querySelector('#pc-txt');
  var b1 = root.querySelector('#pc-b1'), b2 = root.querySelector('#pc-b2');
  var chk = root.querySelector('#pc-chk'), state = root.querySelector('#pc-state');
  var copy = root.querySelector('#pc-copy'), copyt = root.querySelector('#pc-copyt');
  var s = XA, raf = null;

  function px(x) { return X0 + KX * x; }
  function py(y) { return CY - y; }
  function fr(v, n) { return v.toFixed(n).replace('.', ',').replace('-', '−'); }
  function el(parent, name, attrs) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  }

  // Marche d'un rayon paraxial : à chaque lentille mince, la pente diminue de y/f'.
  function trace(y0, aim) {
    var lenses = [{ x: XA, f: F_DIV }, { x: s, f: F3 }, { x: XB, f: F_DIV }];
    var x = 0, y = y0, u = (aim - y0) / XA, pts = [[0, y0]], mid = null;
    lenses.forEach(function (L) {
      y += u * (L.x - x); x = L.x;
      if (pts[pts.length - 1][0] !== x) pts.push([x, y]);
      u -= y / L.f;
      if (x < XB) mid = { x: x, y: y, u: u };   // rayon dans l'espace entre O' et O1
    });
    y += u * (D - x);
    pts.push([D, y]);
    return { pts: pts, end: y, mid: mid };
  }

  function draw() {
    gRays.textContent = ''; gExt.textContent = ''; gImg.textContent = ''; gInter.textContent = '';
    l3.setAttribute('transform', 'translate(' + px(s) + ',0)');
    sv.textContent = fr(s, 0) + ' mm';
    var atA = Math.abs(s - XA) < 0.05, atB = Math.abs(s - XB) < 0.05;
    var ends = [], inter = [];
    [H, -H].forEach(function (y0, i) {
      var rays = AIMS.map(function (a) { return trace(y0, i ? -a : a); });
      rays.forEach(function (r) {
        el(gRays, 'polyline', { stroke: COL[i], opacity: 0.85,
          points: r.pts.map(function (p) { return px(p[0]) + ',' + py(p[1]); }).join(' ') });
      });
      var e = rays.map(function (r) { return r.end; });
      ends.push({ min: Math.min.apply(null, e), max: Math.max.apply(null, e), mean: (e[0] + e[1] + e[2]) / 3 });
      // image intermédiaire : point de concours des rayons dans l'espace entre O' et O1
      var a = rays[0].mid, b = rays[2].mid;
      var xi = a.x + (b.y - a.y) / (a.u - b.u);
      inter.push({ x: xi, y: a.y + a.u * (xi - a.x), rays: rays });
    });
    var sharp = ends[0].max - ends[0].min < 0.3;
    if (sharp) {
      el(gImg, 'line', { x1: px(D), x2: px(D), y1: py(ends[0].mean), y2: py(ends[1].mean),
        stroke: '#0F766E', 'stroke-width': 6, 'stroke-linecap': 'round' });
    }
    ends.forEach(function (e, i) {
      if (sharp) el(gImg, 'circle', { cx: px(D), cy: py(e.mean), r: 4.5, fill: COL[i], stroke: '#fff', 'stroke-width': 1.5 });
      else el(gImg, 'line', { x1: px(D), x2: px(D), y1: py(e.min), y2: py(e.max),
        stroke: COL[i], 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.55 });
    });
    if (chk.checked && (atA || atB)) {
      inter.forEach(function (it, i) {
        it.rays.forEach(function (r) {
          var from = atA ? r.pts[r.pts.length - 2] : r.pts[1];
          el(gExt, 'line', { x1: px(from[0]), y1: py(from[1]), x2: px(it.x), y2: py(it.y), stroke: COL[i], opacity: 0.7 });
        });
      });
      el(gInter, 'line', { x1: px(inter[0].x), x2: px(inter[1].x), y1: py(inter[0].y), y2: py(inter[1].y),
        stroke: '#64748B', 'stroke-width': 3, 'stroke-linecap': 'round' });
      var t = el(gInter, 'text', { x: px(inter[0].x), y: py(-Math.abs(inter[0].y)) + 18, 'font-size': 12,
        'text-anchor': 'middle', fill: '#334155', 'font-weight': 600,
        stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'stroke-linejoin': 'round' });
      t.textContent = atA ? 'objet virtuel pour L₁' : 'image virtuelle donnée par L₂';
    }
    b1.setAttribute('aria-pressed', atA); b2.setAttribute('aria-pressed', atB);
    state.textContent = atA ? 'L₃ accolée à L₂ : ensemble convergent (f′ ≈ 57,3 mm) puis lentille divergente'
      : atB ? 'L₃ accolée à L₁ : lentille divergente puis ensemble convergent (f′ ≈ 57,3 mm)'
      : 'L₃ entre L₂ et L₁';
    if (sharp) {
      var g = ends[0].mean / H, k = Math.abs(g);
      var fmt = k > 1 ? 'A3' : 'A5';
      txt.innerHTML = '<span class="pc-net">Image nette sur le récepteur</span><br>grandissement <i>γ</i> = <b>' + fr(g, 2) +
        '</b> ≈ ' + (k > 1 ? '−√2' : '−1/√2') + '<br>' + (k > 1 ? 'aire × 2' : 'aire ÷ 2') + ' : A4 → ' + fmt;
      var w = 35.4 * k, h = 50 * k;
      copy.setAttribute('x', 105 - w / 2); copy.setAttribute('y', 37 - h / 2);
      copy.setAttribute('width', w); copy.setAttribute('height', h);
      copy.setAttribute('opacity', 1); copyt.textContent = fmt;
    } else {
      txt.innerHTML = '<span class="pc-flou">Image floue sur le récepteur</span><br>les faisceaux ne convergent plus dans son plan';
      copy.setAttribute('opacity', 0.25); copyt.textContent = '';
    }
  }

  function goTo(target) {
    if (raf) cancelAnimationFrame(raf);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var from = s, t0 = null, dur = reduce ? 0 : 1400 * Math.abs(target - from) / (XB - XA);
    function step(t) {
      if (t0 === null) t0 = t;
      var k = dur ? Math.min(1, (t - t0) / dur) : 1;
      var e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
      s = from + (target - from) * e;
      slider.value = s;
      draw();
      raf = k < 1 ? requestAnimationFrame(step) : null;
    }
    raf = requestAnimationFrame(step);
  }

  b1.addEventListener('click', function () { goTo(XA); });
  b2.addEventListener('click', function () { goTo(XB); });
  slider.addEventListener('input', function () {
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    s = parseFloat(slider.value); draw();
  });
  chk.addEventListener('change', draw);
  draw();
})();
