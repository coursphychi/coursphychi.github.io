/* Page  tes/climat  : bandes de réchauffement (#cl-bandes), composition de l'air (#cl-air), frise GIEC / COP (#cl-frise). Données : climat-donnees.js */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const D = window.CLIMAT, $ = s => document.querySelector(s), calme = matchMedia('(prefers-reduced-motion: reduce)').matches, borne = (v, a, b) => Math.max(a, Math.min(b, v));
  const nb = (v, d = 2) => v.toFixed(d).replace('.', ','), signe = (v, d = 2) => (v < 0 ? '−' : '+') + nb(Math.abs(v), d);
  const ANNEES = D.temperature.map((t, i) => ({ an: D.debut + i, v: t[0], inc: t[1] })); ANNEES.push({ an: D.provisoire.annee, v: D.provisoire.valeur, prov: true });
  const deAn = a => ANNEES[a - D.debut], FIN = ANNEES[ANNEES.length - 1].an, PLEINE = ANNEES[ANNEES.length - 2].an;

  /* du bleu nuit au rouge sombre, comme les bandes d'Ed Hawkins */
  const ECH = [[-.25, 8, 48, 107], [0, 33, 113, 181], [.2, 107, 174, 214], [.38, 198, 219, 239], [.5, 254, 224, 210], [.7, 252, 146, 114], [.95, 239, 59, 44], [1.25, 165, 15, 21], [1.6, 84, 0, 12]];
  function couleur(v) { let i = 0; while (i < ECH.length - 2 && ECH[i + 1][0] < v) i++; const a = ECH[i], b = ECH[i + 1], u = borne((v - a[0]) / (b[0] - a[0]), 0, 1); return 'rgb(' + [1, 2, 3].map(k => Math.round(a[k] + (b[k] - a[k]) * u)).join() + ')'; }

  /* ================= bandes ================= */
  (function () {
    const cv = $('#cl-bandes'); if (!cv) return;
    const g = cv.getContext('2d'), curseur = $('#cl-curseur'), naissance = $('#cl-naissance');
    let W = 0, H = 0, choisi = PLEINE, m = 0, but = 0, ne = null, anim = 0;
    const mg = () => 44 * m, X = i => mg() + i * (W - mg()) / ANNEES.length, Y = v => H - 30 - (v + .35) / 2.1 * (H - 48);
    function dessine() {
      const dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      if (m > 0) { g.globalAlpha = m; g.font = '600 13px Archivo, sans-serif'; g.textAlign = 'right'; g.textBaseline = 'middle'; [0, .5, 1, 1.5].forEach(v => { g.strokeStyle = v === 1.5 ? '#a50f15' : v ? '#dbe3ec' : '#8b98ab'; g.setLineDash(v === 1.5 ? [6, 5] : []); g.lineWidth = v === 1.5 ? 1.8 : 1; g.beginPath(); g.moveTo(44, Y(v)); g.lineTo(W, Y(v)); g.stroke(); g.fillStyle = v === 1.5 ? '#a50f15' : '#4d5b72'; g.fillText(v ? '+' + nb(v, 1) + '°' : '0', 38, Y(v)); }); g.setLineDash([]); g.textAlign = 'left'; g.fillStyle = '#a50f15'; g.fillText('limite de l’accord de Paris', 54, Y(1.5) - 11); g.globalAlpha = 1; }
      const l = X(1) - X(0);
      ANNEES.forEach((a, i) => {
        g.lineWidth = 1; const y0 = Math.min(Y(a.v), Y(0)), y1 = Math.max(Y(a.v), Y(0)) + 1, h0 = y0 * m, h1 = H + (y1 - H) * m; g.globalAlpha = ne && a.an < ne ? .22 : 1; g.fillStyle = couleur(a.v); g.fillRect(X(i), h0, l * (1 - .18 * m) + (m ? 0 : .6), h1 - h0);
        if (m && a.v < .55) { g.globalAlpha *= m; g.strokeStyle = '#6f8fb3'; g.strokeRect(X(i) + .5, h0 + .5, l * .82 - 1, h1 - h0 - 1); }
        if (a.prov) { g.save(); g.beginPath(); g.rect(X(i), h0, l, h1 - h0); g.clip(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.4; for (let y = h0 - l; y < h1 + l; y += 7) { g.beginPath(); g.moveTo(X(i), y + l); g.lineTo(X(i) + l, y); g.stroke(); } g.restore(); }
      });
      g.globalAlpha = 1; const i = choisi - D.debut, x = X(i), a = deAn(choisi); const haut = Math.min(Y(a.v), Y(0)) * m;
      g.lineWidth = 2.5; g.strokeStyle = m > .5 ? '#14213d' : '#fff'; g.strokeRect(x - 1.5, haut + (m ? -2 : 1.5), Math.max(l + 3, 7), m > .5 ? Math.max(Y(a.v), Y(0)) + 3 - haut : H - 3);
    }
    function va(v) { but = v; cancelAnimationFrame(anim); if (calme) { m = v; return dessine(); } (function pas() { m += (but - m) * .16; if (Math.abs(but - m) < .004) m = but; dessine(); if (m !== but) anim = requestAnimationFrame(pas); })(); }
    function lit(an) {
      choisi = borne(an, D.debut, FIN); curseur.value = choisi; const a = deAn(choisi), rang = ANNEES.filter(b => b.v > a.v).length + 1;
      $('#cl-an').textContent = choisi; $('#cl-val').textContent = signe(a.v, a.prov ? 1 : 2) + ' °C'; $('#cl-val').style.color = a.v < .3 ? '#1b5fa3' : a.v < .75 ? '#b8441f' : '#a50f15';
      $('#cl-dit').textContent = a.prov ? 'Valeur provisoire, ' + D.provisoire.texte + '.' : (rang === 1 ? 'L’année la plus chaude des relevés.' : rang <= 12 ? rang + 'ᵉ année la plus chaude.' : 'Incertitude : ± ' + nb(a.inc) + ' °C.');
      curseur.setAttribute('aria-valuetext', choisi + ' : ' + signe(a.v) + ' degré'); dessine();
    }
    const sous = e => { const r = cv.getBoundingClientRect(); lit(D.debut + Math.floor(borne((e.clientX - r.left - mg()) / (W - mg()), 0, .9999) * ANNEES.length)); };
    cv.addEventListener('pointermove', sous); cv.addEventListener('pointerdown', sous); curseur.min = D.debut; curseur.max = FIN; curseur.addEventListener('input', () => lit(+curseur.value));
    document.querySelectorAll('[data-vue]').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('[data-vue]').forEach(c => c.setAttribute('aria-pressed', c === b)); va(b.dataset.vue === 'barres' ? 1 : 0); }));
    function vie() {
      const a = +naissance.value, d = $('#cl-vie'); if (!(a >= 1900 && a < PLEINE - 1)) { ne = null; d.textContent = naissance.value.length >= 4 ? 'Choisir une année entre 1900 et ' + (PLEINE - 2) + '.' : ''; return dessine(); }
      ne = a; const top = ANNEES.filter(b => !b.prov).sort((x, y) => y.v - x.v).slice(0, 10), n = top.filter(b => b.an >= a).length, moy = (x, y) => { let s = 0; for (let k = x; k <= y; k++) s += deAn(k).v; return s / (y - x + 1); }, avant = moy(Math.max(D.debut, a - 9), a), ec = moy(PLEINE - 9, PLEINE) - avant;
      d.innerHTML = (ec > .05 ? 'La décennie écoulée dépasse de <b>' + nb(ec, 1) + ' °C</b> celle qui précède cette naissance. ' : '') + '<b>' + (n === 10 ? 'Les dix' : ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf'][n] + ' des dix') + '</b> années les plus chaudes ' + (n > 1 ? 'datent' : 'date') + ' de cette vie.'; dessine();
    }
    naissance.addEventListener('input', vie); new ResizeObserver(dessine).observe(cv); lit(PLEINE); vie(); if (document.fonts) document.fonts.ready.then(dessine);
  })();

  /* ================= 10 000 molécules d'air sec ================= */
  (function () {
    const cv = $('#cl-air'); if (!cv) return; const g = cv.getContext('2d'), N = 100, GAZ = { n2: [7808, '#5b8def'], o2: [2095, '#7ccf6b'], ar: [93, '#98a2b3'], co2: [4, '#e0312b'] };
    let h = 11; const alea = () => { h = (h * 16807) % 2147483647; return h / 2147483647; }, cases = []; Object.entries(GAZ).forEach(([k, [n]]) => { for (let i = 0; i < n; i++) cases.push(k); }); for (let i = cases.length - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [cases[i], cases[j]] = [cases[j], cases[i]]; }
    /* les quatre molécules de CO2 loin des bords et les unes des autres */
    const co2 = []; cases.forEach((c, i) => { if (c === 'co2') co2.push(i); }); [2322, 3671, 6538, 7982].forEach((c, k) => { const i = co2[k]; [cases[i], cases[c]] = [cases[c], cases[i]]; });
    let seul = null, visible = false;
    function dessine(ms) {
      const dpr = Math.min(2, devicePixelRatio || 1), L = cv.clientWidth; if (cv.width !== Math.round(L * dpr)) cv.width = cv.height = Math.round(L * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, L, L); const p = L / N;
      Object.keys(GAZ).forEach(k => { g.fillStyle = GAZ[k][1]; g.globalAlpha = seul && seul !== k ? .1 : 1; g.beginPath(); cases.forEach((c, i) => { if (c !== k) return; const x = (i % N + .5) * p, y = (Math.floor(i / N) + .5) * p, r = k === 'co2' ? p * .62 : p * .4; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }); g.fill(); });
      if (!seul || seul === 'co2') { const u = calme ? .5 : (ms / 1600) % 1; g.globalAlpha = calme ? .8 : 1 - u; g.strokeStyle = GAZ.co2[1]; g.lineWidth = 2; cases.forEach((c, i) => { if (c !== 'co2') return; g.beginPath(); g.arc((i % N + .5) * p, (Math.floor(i / N) + .5) * p, p * (1 + 3.4 * u), 0, 7); g.stroke(); }); } g.globalAlpha = 1;
    }
    new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(cv); if (calme) { new ResizeObserver(() => dessine(0)).observe(cv); } else (function boucle(ms) { requestAnimationFrame(boucle); if (ms != null && visible && !document.hidden) dessine(ms); })();
    document.querySelectorAll('[data-gaz]').forEach(b => b.addEventListener('click', () => { seul = seul === b.dataset.gaz ? null : b.dataset.gaz; document.querySelectorAll('[data-gaz]').forEach(c => c.setAttribute('aria-pressed', c.dataset.gaz === seul)); if (calme) dessine(0); }));
  })();

  /* ================= frise GIEC / COP ================= */
  (function () {
    const boite = $('#cl-frise'), fiche = $('#cl-fiche'); if (!boite) return;
    const NS = 'http://www.w3.org/2000/svg', W = 1120, H = 548, X = a => 62 + (a - 1988) * 24.6, HAUT = 142, BAS = 372, YE = v => BAS - v / 42 * (BAS - HAUT), YT = v => BAS - v / 1.75 * (BAS - HAUT);
    const el = (n, a, p, t) => { const e = document.createElementNS(NS, n); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); if (t != null) e.textContent = t; if (p) p.append(e); return e; };
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'group', 'aria-label': 'Frise de 1988 à 2026 : rapports du GIEC en haut, COP en bas, émissions de CO2 et température au milieu' }, boite);
    const co2 = a => a > D.co2Debut + D.co2.length - 1 ? D.co2Projection.valeur : D.co2[a - D.co2Debut];
    /* fond et graduations */
    for (let a = 1990; a <= 2025; a += 5) { el('line', { x1: X(a), x2: X(a), y1: HAUT, y2: BAS, class: 'gr' }, svg); el('text', { x: X(a), y: BAS + 17, class: 'an' }, svg, a); }
    const gE = el('g', { class: 'em' }, svg), gT = el('g', { class: 'te' }, svg);
    [0, 10, 20, 30, 40].forEach(v => el('text', { x: 40, y: YE(v) + 4, class: 'ge' }, gE, v)); el('text', { x: 6, y: HAUT - 14, class: 'ge t' }, gE, 'Gt de CO₂ par an');
    for (let a = 1988; a <= 2026; a++) el('rect', { x: X(a) - 10.4, y: YE(co2(a)), width: 20.8, height: BAS - YE(co2(a)), rx: 2, 'data-an': a, class: 'ba' + (a === D.co2Projection.annee ? ' proj' : '') }, gE);
    [0, .5, 1, 1.5].forEach(v => el('text', { x: X(2026) + 20, y: YT(v) + 4, class: 'gt' }, gT, v ? '+' + nb(v, 1) : '0')); el('text', { x: X(2026) + 52, y: HAUT - 14, class: 'gt t' }, gT, 'Température (°C)');
    el('line', { x1: 48, x2: X(2026) + 14, y1: YT(1.5), y2: YT(1.5), class: 'paris' }, gT); const pts = []; for (let a = 1988; a <= PLEINE; a++) pts.push(X(a) + ',' + YT(deAn(a).v)); el('polyline', { points: pts.join(' '), class: 'halo' }, gT); el('polyline', { points: pts.join(' '), class: 'co' }, gT); el('line', { x1: X(PLEINE), y1: YT(deAn(PLEINE).v), x2: X(2026), y2: YT(deAn(2026).v), class: 'co proj' }, gT);
    for (let a = 1988; a <= 2026; a++) el('circle', { cx: X(a), cy: YT(deAn(a).v), r: a === 2026 ? 4.5 : 3.4, class: 'pt' + (a === 2026 ? ' proj' : '') }, gT);
    const fil = el('line', { class: 'fil', y1: 0, y2: 0 }, svg);
    /* repères */
    const rep = D.frise.map((e, i) => {
      const x = X(e.an), h = e.type === 'giec', y = h ? HAUT - 38 : BAS + 40, b = el('g', { class: 'ev ' + e.type + (e.etat ? ' ' + e.etat : ''), tabindex: 0, role: 'button', 'aria-label': e.an + ', ' + e.titre }, svg);
      el('rect', { x: x - 12.5, y: h ? 0 : y - 14, width: 25, height: h ? y + 14 : H - y + 14, class: 'zone' }, b); if (h) el('rect', { x: x - 9, y: y - 9, width: 18, height: 18, rx: 4, class: 'mq' }, b); else el('circle', { cx: x, cy: y, r: 9.5, class: 'mq' }, b);
      el('text', { transform: `translate(${x + (h ? 2 : 3)} ${h ? y - 16 : y + 20}) rotate(${h ? -42 : 42})`, class: 'nom' }, b, e.nom); b.addEventListener('click', () => ouvre(i)); b.addEventListener('keydown', k => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); ouvre(i); } if (k.key === 'ArrowRight' || k.key === 'ArrowLeft') { k.preventDefault(); ouvre(i + (k.key === 'ArrowRight' ? 1 : -1)); rep[cour].focus({ preventScroll: true }); } }); return b;
    });
    el('text', { x: 6, y: HAUT - 34, class: 'rang' }, svg, 'GIEC'); el('text', { x: 6, y: BAS + 45, class: 'rang' }, svg, 'COP');
    /* lecture d'une année au survol */
    const lecture = $('#cl-lecture'), vide = lecture.textContent; svg.addEventListener('pointermove', e => { const r = svg.getBoundingClientRect(), a = Math.round((( e.clientX - r.left) / r.width * W - 62) / 24.6) + 1988, y = (e.clientY - r.top) / r.height * H; if (a < 1988 || a > 2026 || y < HAUT || y > BAS) { lecture.textContent = vide; return; } lecture.textContent = a + ' : ' + nb(co2(a), 1) + ' Gt de CO₂, ' + signe(deAn(a).v, a === 2026 ? 1 : 2) + ' °C' + (a === 2026 ? ' (provisoire)' : ''); }); svg.addEventListener('pointerleave', () => { lecture.textContent = vide; });

    const ETATS = { tenue: 'Tenue', partie: 'Tenue en partie', retard: 'En retard', non: 'Non tenue', cours: 'À suivre' }; let cour = 0;
    function ouvre(i) {
      cour = borne(i, 0, D.frise.length - 1); const e = D.frise[cour], h = e.type === 'giec'; rep.forEach((b, k) => { b.classList.toggle('on', k === cour); b.setAttribute('aria-pressed', k === cour); });
      fil.setAttribute('x1', X(e.an)); fil.setAttribute('x2', X(e.an)); fil.setAttribute('y1', h ? HAUT - 26 : HAUT); fil.setAttribute('y2', h ? BAS : BAS + 28); svg.querySelectorAll('.ba').forEach(b => b.classList.toggle('av', +b.dataset.an < e.an));
      const dc = Math.round((co2(PLEINE) / co2(e.an) - 1) * 100), depuis = e.an < 2016 ? `<p class="bilan">De ${e.an} à ${PLEINE} : émissions de CO₂ <b>${dc >= 0 ? '+' : '−'}${Math.abs(dc)} %</b>, température <b>${signe(deAn(PLEINE).v - deAn(e.an).v, 1)} °C</b></p>` : '';
      const bloc = (t, x, c = '') => `<div class="${c}"><h4>${t}</h4><p>${x}</p></div>`;
      fiche.className = 'cl-fiche ' + e.type; fiche.innerHTML = `<p class="tete"><span class="an">${e.an}</span><b>${e.titre}</b></p><div class="blocs">` + (h
        ? bloc(e.nom === 'Création' ? 'Sa mission' : e.an === 2026 ? 'La situation' : 'Ce qu’il dit', e.dit) + (e.mot ? `<div><h4>La part de l’homme</h4>${e.certitude ? `<div class="jauge"><i style="width:${e.certitude}%"></i></div>` : ''}<p>${e.mot}</p></div>` : '') + bloc('Ce que ça change', e.change)
        : bloc('Ce qu’elle apporte', e.apport) + bloc(e.promesse.startsWith('Aucun') ? 'Ce qui manque' : 'Ce qui est promis', e.promesse) + `<div><h4>Et depuis ? <span class="etat ${e.etat}">${ETATS[e.etat]}</span></h4><p>${e.depuis}</p></div>`) + '</div>' + depuis;
      $('#cl-avant').disabled = cour === 0; $('#cl-apres').disabled = cour === D.frise.length - 1; const s = boite.scrollWidth - boite.clientWidth; if (s > 0) boite.scrollTo({ left: X(e.an) / W * boite.scrollWidth - boite.clientWidth / 2, behavior: calme ? 'auto' : 'smooth' });
    }
    $('#cl-avant').addEventListener('click', () => ouvre(cour - 1)); $('#cl-apres').addEventListener('click', () => ouvre(cour + 1));
    document.querySelectorAll('[data-serie]').forEach(b => b.addEventListener('click', () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); svg.classList.toggle('sans-' + b.dataset.serie, !v); }));
    ouvre(D.frise.findIndex(e => e.nom === 'COP21 Paris'));
  })();
});
