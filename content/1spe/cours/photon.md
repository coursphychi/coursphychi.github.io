+++
title = "Photons"
draft = false
+++

<link rel="stylesheet" href="/css/cours.css">
<script src="/js/cours.js" defer></script>

<style>
.nt-lab [hidden] { display: none !important; }
.nt-lab .nt-msg { margin-top: 0.8em !important; }
.nt-lab > .nt-btns { margin-bottom: 0.7em; }
.nt-seg { justify-content: center; }
.nt-champ input[type="text"] { width: 6em !important; }
.nt-tr-ans { display: flex; align-items: center; justify-content: center; gap: 0.5em; flex-wrap: wrap; margin: 0.6em 0; }
.nt-ql-q { font-size: 1.05em; text-align: center; margin: 0.5em 0 0.7em !important; min-height: 1.6em; }
.nt-etapes-calc p { margin: 0.35em 0 !important; }
/* « prédire avant d'observer » */
.nt-predi { margin: 0.6em auto; max-width: 640px; padding: 0.6em 0.9em; border-radius: 12px; background: #FFF7ED; border: 1.5px dashed #FDBA74; text-align: center; }
.nt-predi p { margin: 0 0 0.4em !important; font-weight: 600; color: #9A3412; }
.nt-predi .nt-btn[aria-pressed="true"] { background: #EA580C; border-color: #EA580C; color: #fff; }
.nt-predi.fait { background: #F8FAFC; border-color: var(--line); } .nt-predi.fait p { color: var(--ink); }
.nt-predi .nt-btn:disabled { opacity: 0.45; cursor: default; }
.nt-predi-res { display: flex; gap: 0.8em; align-items: center; max-width: 640px; margin: 0.8em auto 0.2em; padding: 0.75em 1em; border-radius: 14px; font-size: 1.02em; }
.nt-predi-res > i { font-size: 2em; flex: none; } .nt-predi-res div { display: flex; flex-direction: column; gap: 0.15em; } .nt-predi-res b { font-size: 1.12em; }
.nt-predi-res.ok { background: #DCFCE7; border: 2px solid #22C55E; color: #14532D; } .nt-predi-res.ok > i { color: #16A34A; }
.nt-predi-res.ko { background: #FFE4E6; border: 2px solid #F43F5E; color: #881337; } .nt-predi-res.ko > i { color: #E11D48; }
/* animations du chapitre : doublets liants en ambre, non liants en bleu */
.le-l { color: #9A5F05 !important; } .le-n { color: #17609F !important; }
.le-w { text-align: center; } .le-w .nt-predi-res { text-align: left; }
.le-w .nb, .nt-msg .nb, .nt-ql-btns .nb { white-space: nowrap; } .le-w :is(sub, sup) { font-size: 0.68em; line-height: 0; }
.le-svg { display: block; width: 100%; max-width: 560px; height: auto; margin: 0 auto; font-family: system-ui, sans-serif; }
.le-3d { max-width: 400px; cursor: grab; touch-action: pan-y; } .le-3d:active { cursor: grabbing; }
.le-clic { fill: #2A6BC4; fill-opacity: 0; cursor: pointer; outline: none; } .le-clic:hover { fill-opacity: 0.1; } .le-clic:focus-visible { fill-opacity: 0.12; stroke: #2A6BC4; stroke-width: 1.5; }
.le-cpt { margin: 0.2em 0 0 !important; } .le-m b.ok { color: #047857; }
.le-w .le-m { min-height: 3.4em; }
.le-rang { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.6em; margin: 0.8em 0 0.4em; }
.le-seg { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 0.4em 0 0.8em; }
.le-seg button { padding: 0.32em 0.8em; border: 1px solid var(--line); border-radius: 999px; background: #fff; color: var(--ink); font: inherit; font-size: 0.92em; cursor: pointer; }
.le-seg button.on { background: var(--blue); border-color: var(--blue); color: #fff; } .le-seg button:disabled { opacity: 0.35; cursor: default; }
.le-deuxch { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 2.4em; }
.le-deux { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6em 1.4em; max-width: 680px; margin: 0 auto; } .le-deux .le-svg + .le-svg { border-left: 1px solid var(--line); }
.le-cur { display: inline-flex; align-items: center; gap: 0.8em; } .le-cur > span { min-width: 7em; text-align: right; font-variant-numeric: tabular-nums; } .le-cur input { width: 210px; max-width: 46vw; }
.le-petit { display: block; width: 200px; max-width: 70%; margin: 0 auto 0.3em; font-family: system-ui, sans-serif; }
.le-num { margin: 0.3em 0; padding: 0; list-style: none; counter-reset: pas; } .le-num li { position: relative; margin: 0.4em 0; padding-left: 1.7em; counter-increment: pas; } .le-num li::before { content: counter(pas) '.'; position: absolute; left: 0.3em; font-weight: 700; }
.nt-btn mjx-container { pointer-events: none; }
@media (max-width: 620px) { .le-deux { grid-template-columns: minmax(0, 1fr); } .le-deux .le-svg { max-width: 300px; } .le-deux .le-svg + .le-svg { border-left: 0; border-top: 1px solid var(--line); } .le-w .le-m { min-height: 6.2em; } }
/* tableaux */
.or-large { max-width: 640px; } .sy-large { max-width: 720px; } .le-m b.ko { color: #BE123C; } #lab-reflux .le-svg { max-width: 460px; } .le-svg.sy-mont { max-width: 560px; height: 440px; } .sy-prop { min-height: 5.6em; align-content: center; }
.le-w button:disabled { opacity: 0.45; cursor: default; } .sy-q { display: block; width: 210px; max-width: 100%; height: auto; margin: 0 auto 0.6em; font-family: system-ui, sans-serif; } .sy-img { max-width: 100%; height: auto; margin: 0.4em auto; }
.le-cur { display: inline-flex; align-items: center; gap: 0.6em; } .le-cur span { min-width: 6.4em; text-align: right; } .le-cur input { width: 150px; }
.le-deuxch { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.2em 1.4em; }
@media (max-width: 620px) { .sy-eq { font-size: 0.8em; } .le-svg.or-large, .le-svg.sy-large { max-width: 330px; } .le-svg.sy-mont { height: auto; } }
.av-t { width: auto !important; margin: 0.9em auto !important; border-collapse: collapse !important; background: #fff; }
.av-t :is(th, td) { padding: 0.45em 0.8em !important; border: 0; border-bottom: 1px solid var(--line) !important; background: none !important; color: var(--ink); text-align: center !important; font-weight: 400; font-size: 0.95em; }
.av-t tbody th { border-right: 1px solid #CBD5E1 !important; color: var(--slate); text-align: left !important; } .sy-tt tr:first-child > * { font-weight: 600; } .sy-tt tr:first-child th { color: var(--ink); } .av-t td:only-of-type { text-align: left !important; }
/* photon */
.ph-large { max-width: 760px; } .le-w svg text { user-select: none; -webkit-user-select: none; }
.le-w .le-cur span { width: auto; min-width: 0; flex: none; white-space: nowrap; } .le-w .le-rang { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.3em 1.2em; } .le-w .le-cur input { width: 14em; flex: 0 1 14em; min-width: 5em; } .le-w .le-cur { max-width: 100%; }
#lab-niveaux .ph-large, #lab-mercure .ph-large { max-width: 700px; } .ph-a, .ph-e { max-width: 100%; }
.ph-t td, .ph-t th { text-align: center; }
#lab-niveaux .le-m, #lab-mercure .le-m, #lab-plaque .le-m { min-height: 3.2em; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Une heure au soleil d'été brûle la peau. Une heure derrière une vitre, avec la même chaleur, la brûle à peine. Dans la lumière, la quantité d'énergie ne fait pas tout.</p>

## Une lumière qui ondule {.nt-h2}

### Des franges {.nt-h3}

<p>Faites passer la lumière d'un laser par deux fentes très fines et très proches. Sur l'écran, on n'obtient pas deux taches. On obtient une série de bandes claires et sombres.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 290" role="img" aria-label="Deux fentes éclairées : des franges, comme pour des vagues" font-family="system-ui, sans-serif"><clipPath id="fcpage"><rect x="212" y="20" width="330" height="230"/></clipPath><path d="M40.0 40.0L40.0 230.0" stroke="#C2900A" stroke-width="1.54" stroke-linecap="round" fill="none" opacity=".75"/><path d="M68.0 40.0L68.0 230.0" stroke="#C2900A" stroke-width="1.54" stroke-linecap="round" fill="none" opacity=".75"/><path d="M96.0 40.0L96.0 230.0" stroke="#C2900A" stroke-width="1.54" stroke-linecap="round" fill="none" opacity=".75"/><path d="M124.0 40.0L124.0 230.0" stroke="#C2900A" stroke-width="1.54" stroke-linecap="round" fill="none" opacity=".75"/><path d="M152.0 40.0L152.0 230.0" stroke="#C2900A" stroke-width="1.54" stroke-linecap="round" fill="none" opacity=".75"/><path d="M180.0 40.0L180.0 230.0" stroke="#C2900A" stroke-width="1.54" stroke-linecap="round" fill="none" opacity=".75"/><rect x="203.0" y="20.0" width="8.0" height="92.0" rx="0" fill="#1E293B" stroke="none" stroke-width="1"/><rect x="203.0" y="124.0" width="8.0" height="22.0" rx="0" fill="#1E293B" stroke="none" stroke-width="1"/><rect x="203.0" y="158.0" width="8.0" height="92.0" rx="0" fill="#1E293B" stroke="none" stroke-width="1"/><g clip-path="url(#fcpage)" opacity=".75"><circle cx="210.0" cy="118.0" r="28" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="56" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="84" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="112" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="140" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="168" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="196" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="224" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="252" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="280" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="308" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="118.0" r="336" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="28" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="56" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="84" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="112" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="140" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="168" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="196" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="224" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="252" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="280" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="308" fill="none" stroke="#C2900A" stroke-width="1.54"/><circle cx="210.0" cy="152.0" r="336" fill="none" stroke="#C2900A" stroke-width="1.54"/></g><rect x="560" y="20" width="60" height="230" fill="#07090C" stroke="#94A3B8" stroke-width="1.1"/><rect x="562.0" y="22.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.20"/><rect x="562.0" y="27.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.44"/><rect x="562.0" y="32.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.57"/><rect x="562.0" y="37.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.47"/><rect x="562.0" y="42.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.21"/><rect x="562.0" y="47.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.01"/><rect x="562.0" y="52.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.08"/><rect x="562.0" y="57.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.39"/><rect x="562.0" y="62.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.72"/><rect x="562.0" y="67.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.80"/><rect x="562.0" y="72.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.56"/><rect x="562.0" y="77.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.19"/><rect x="562.0" y="82.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.00"/><rect x="562.0" y="87.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.17"/><rect x="562.0" y="92.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.57"/><rect x="562.0" y="97.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.91"/><rect x="562.0" y="102.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.90"/><rect x="562.0" y="107.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.54"/><rect x="562.0" y="112.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.13"/><rect x="562.0" y="117.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.01"/><rect x="562.0" y="122.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.27"/><rect x="562.0" y="127.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.72"/><rect x="562.0" y="132.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.99"/><rect x="562.0" y="137.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.87"/><rect x="562.0" y="142.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.45"/><rect x="562.0" y="147.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.07"/><rect x="562.0" y="152.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.04"/><rect x="562.0" y="157.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.37"/><rect x="562.0" y="162.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.78"/><rect x="562.0" y="167.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.95"/><rect x="562.0" y="172.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.74"/><rect x="562.0" y="177.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.32"/><rect x="562.0" y="182.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.02"/><rect x="562.0" y="187.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.08"/><rect x="562.0" y="192.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.41"/><rect x="562.0" y="197.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.74"/><rect x="562.0" y="202.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.79"/><rect x="562.0" y="207.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.53"/><rect x="562.0" y="212.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.18"/><rect x="562.0" y="217.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.00"/><rect x="562.0" y="222.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.11"/><rect x="562.0" y="227.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.37"/><rect x="562.0" y="232.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.56"/><rect x="562.0" y="237.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.52"/><rect x="562.0" y="242.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.30"/><rect x="562.0" y="247.0" width="56.0" height="5.0" rx="0" fill="#FFD94D" stroke="none" stroke-width="1" opacity="0.07"/><text x="110.0" y="274.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière</text><text x="207.0" y="274.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">deux fentes</text><text x="590.0" y="274.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">écran</text><text x="632.0" y="140.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">des franges</text></svg>

<p>Deux vagues font la même chose. Là où leurs crêtes arrivent ensemble, elles se renforcent. Là où une crête rencontre un creux, elles s'annulent. Ajouter de la lumière à de la lumière peut donc donner de l'obscurité&nbsp;: seule une <b>onde</b> sait faire cela.</p>

### Longueur d'onde et fréquence {.nt-h3}

<p>Une onde sonore est une vibration de l'air. La lumière, elle, traverse le vide entre le Soleil et nous. Ce qui oscille, ce sont un champ électrique et un champ magnétique&nbsp;: on parle d'<b>onde électromagnétique</b>.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Dans le vide, toutes les ondes électromagnétiques se propagent à la même célérité&nbsp;: <span class="imp nt-hole">$c = \pu{3,00E8 m*s-1}$</span>.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Pendant une période, l’onde avance d’une longueur d’onde" font-family="system-ui, sans-serif"><path d="M60.0 70.0L700.0 70.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M60.0 70.0L63.0 66.7L66.0 63.3L69.0 60.1L72.0 57.0L75.0 54.0L78.0 51.2L81.0 48.6L84.0 46.2L87.0 44.1L90.0 42.3L93.0 40.8L96.0 39.6L99.0 38.7L102.0 38.2L105.0 38.0L108.0 38.2L111.0 38.7L114.0 39.6L117.0 40.8L120.0 42.3L123.0 44.1L126.0 46.2L129.0 48.6L132.0 51.2L135.0 54.0L138.0 57.0L141.0 60.1L144.0 63.3L147.0 66.7L150.0 70.0L153.0 73.3L156.0 76.7L159.0 79.9L162.0 83.0L165.0 86.0L168.0 88.8L171.0 91.4L174.0 93.8L177.0 95.9L180.0 97.7L183.0 99.2L186.0 100.4L189.0 101.3L192.0 101.8L195.0 102.0L198.0 101.8L201.0 101.3L204.0 100.4L207.0 99.2L210.0 97.7L213.0 95.9L216.0 93.8L219.0 91.4L222.0 88.8L225.0 86.0L228.0 83.0L231.0 79.9L234.0 76.7L237.0 73.3L240.0 70.0L243.0 66.7L246.0 63.3L249.0 60.1L252.0 57.0L255.0 54.0L258.0 51.2L261.0 48.6L264.0 46.2L267.0 44.1L270.0 42.3L273.0 40.8L276.0 39.6L279.0 38.7L282.0 38.2L285.0 38.0L288.0 38.2L291.0 38.7L294.0 39.6L297.0 40.8L300.0 42.3L303.0 44.1L306.0 46.2L309.0 48.6L312.0 51.2L315.0 54.0L318.0 57.0L321.0 60.1L324.0 63.3L327.0 66.7L330.0 70.0" fill="none" stroke="#1F78C8" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="330.0" cy="70.0" r="6" fill="#C2590A" stroke="none" stroke-width="1"/><text x="700.0" y="30.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">à l’instant t</text><path d="M60.0 190.0L700.0 190.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M60.0 190.0L63.0 186.7L66.0 183.3L69.0 180.1L72.0 177.0L75.0 174.0L78.0 171.2L81.0 168.6L84.0 166.2L87.0 164.1L90.0 162.3L93.0 160.8L96.0 159.6L99.0 158.7L102.0 158.2L105.0 158.0L108.0 158.2L111.0 158.7L114.0 159.6L117.0 160.8L120.0 162.3L123.0 164.1L126.0 166.2L129.0 168.6L132.0 171.2L135.0 174.0L138.0 177.0L141.0 180.1L144.0 183.3L147.0 186.7L150.0 190.0L153.0 193.3L156.0 196.7L159.0 199.9L162.0 203.0L165.0 206.0L168.0 208.8L171.0 211.4L174.0 213.8L177.0 215.9L180.0 217.7L183.0 219.2L186.0 220.4L189.0 221.3L192.0 221.8L195.0 222.0L198.0 221.8L201.0 221.3L204.0 220.4L207.0 219.2L210.0 217.7L213.0 215.9L216.0 213.8L219.0 211.4L222.0 208.8L225.0 206.0L228.0 203.0L231.0 199.9L234.0 196.7L237.0 193.3L240.0 190.0L243.0 186.7L246.0 183.3L249.0 180.1L252.0 177.0L255.0 174.0L258.0 171.2L261.0 168.6L264.0 166.2L267.0 164.1L270.0 162.3L273.0 160.8L276.0 159.6L279.0 158.7L282.0 158.2L285.0 158.0L288.0 158.2L291.0 158.7L294.0 159.6L297.0 160.8L300.0 162.3L303.0 164.1L306.0 166.2L309.0 168.6L312.0 171.2L315.0 174.0L318.0 177.0L321.0 180.1L324.0 183.3L327.0 186.7L330.0 190.0L333.0 193.3L336.0 196.7L339.0 199.9L342.0 203.0L345.0 206.0L348.0 208.8L351.0 211.4L354.0 213.8L357.0 215.9L360.0 217.7L363.0 219.2L366.0 220.4L369.0 221.3L372.0 221.8L375.0 222.0L378.0 221.8L381.0 221.3L384.0 220.4L387.0 219.2L390.0 217.7L393.0 215.9L396.0 213.8L399.0 211.4L402.0 208.8L405.0 206.0L408.0 203.0L411.0 199.9L414.0 196.7L417.0 193.3L420.0 190.0L423.0 186.7L426.0 183.3L429.0 180.1L432.0 177.0L435.0 174.0L438.0 171.2L441.0 168.6L444.0 166.2L447.0 164.1L450.0 162.3L453.0 160.8L456.0 159.6L459.0 158.7L462.0 158.2L465.0 158.0L468.0 158.2L471.0 158.7L474.0 159.6L477.0 160.8L480.0 162.3L483.0 164.1L486.0 166.2L489.0 168.6L492.0 171.2L495.0 174.0L498.0 177.0L501.0 180.1L504.0 183.3L507.0 186.7L510.0 190.0" fill="none" stroke="#1F78C8" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="510.0" cy="190.0" r="6" fill="#C2590A" stroke="none" stroke-width="1"/><text x="700.0" y="150.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">une période T plus tard</text><path d="M420.0 242.0L337.7 242.0" stroke="#C2590A" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M330.0 242.0L339.7 237.2L339.7 246.8Z" fill="#C2590A"/><path d="M420.0 242.0L502.3 242.0" stroke="#C2590A" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M510.0 242.0L500.3 246.8L500.3 237.2Z" fill="#C2590A"/><text x="420" y="262" font-size="19" fill="#C2590A" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">λ = c × T</text><path d="M330.0 76.0L330.0 238.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="5 5"/></svg>

<p>Pendant une période $T$, l'onde avance exactement d'une longueur d'onde. Donc $\lambda = c \times T$. Et puisque la fréquence $\nu$ (lettre grecque «&nbsp;nu&nbsp;») est l'inverse de la période&nbsp;:</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Longueur d'onde et fréquence</p>
<p class="nt-center nt-hole-bloc">$\lambda = \dfrac{c}{\nu}$</p>
<p>$\lambda$&nbsp;: longueur d'onde dans le vide, en <span class="imp nt-hole">mètres</span>&nbsp;; $c$&nbsp;: célérité de la lumière dans le vide, en $\pu{m*s-1}$&nbsp;; $\nu$&nbsp;: fréquence, en <span class="imp nt-hole">hertz</span>.</p>
</div>

<p>Une radio FM émet à $\pu{100 MHz}$. Ses ondes mesurent $\lambda = \dfrac{\pu{3,00E8}}{\pu{100E6}} = \pu{3,00 m}$. La lumière verte, elle, a une longueur d'onde de $\pu{0,5 µm}$ environ, cent fois moins que l'épaisseur d'un cheveu.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="En passant de l’air à l’eau, la longueur d’onde raccourcit mais la fréquence ne change pas" font-family="system-ui, sans-serif"><rect x="380.0" y="30.0" width="360.0" height="164.0" rx="0" fill="#DDEFFB" stroke="none" stroke-width="1"/><path d="M20.0 105.0L740.0 105.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M20.0 105.0L22.0 101.4L24.0 97.9L26.0 94.5L28.0 91.2L30.0 88.0L32.0 85.0L34.0 82.2L36.0 79.7L38.0 77.5L40.0 75.6L42.0 73.9L44.0 72.7L46.0 71.7L48.0 71.2L50.0 71.0L52.0 71.2L54.0 71.7L56.0 72.7L58.0 73.9L60.0 75.6L62.0 77.5L64.0 79.7L66.0 82.2L68.0 85.0L70.0 88.0L72.0 91.2L74.0 94.5L76.0 97.9L78.0 101.4L80.0 105.0L82.0 108.6L84.0 112.1L86.0 115.5L88.0 118.8L90.0 122.0L92.0 125.0L94.0 127.8L96.0 130.3L98.0 132.5L100.0 134.4L102.0 136.1L104.0 137.3L106.0 138.3L108.0 138.8L110.0 139.0L112.0 138.8L114.0 138.3L116.0 137.3L118.0 136.1L120.0 134.4L122.0 132.5L124.0 130.3L126.0 127.8L128.0 125.0L130.0 122.0L132.0 118.8L134.0 115.5L136.0 112.1L138.0 108.6L140.0 105.0L142.0 101.4L144.0 97.9L146.0 94.5L148.0 91.2L150.0 88.0L152.0 85.0L154.0 82.2L156.0 79.7L158.0 77.5L160.0 75.6L162.0 73.9L164.0 72.7L166.0 71.7L168.0 71.2L170.0 71.0L172.0 71.2L174.0 71.7L176.0 72.7L178.0 73.9L180.0 75.6L182.0 77.5L184.0 79.7L186.0 82.2L188.0 85.0L190.0 88.0L192.0 91.2L194.0 94.5L196.0 97.9L198.0 101.4L200.0 105.0L202.0 108.6L204.0 112.1L206.0 115.5L208.0 118.8L210.0 122.0L212.0 125.0L214.0 127.8L216.0 130.3L218.0 132.5L220.0 134.4L222.0 136.1L224.0 137.3L226.0 138.3L228.0 138.8L230.0 139.0L232.0 138.8L234.0 138.3L236.0 137.3L238.0 136.1L240.0 134.4L242.0 132.5L244.0 130.3L246.0 127.8L248.0 125.0L250.0 122.0L252.0 118.8L254.0 115.5L256.0 112.1L258.0 108.6L260.0 105.0L262.0 101.4L264.0 97.9L266.0 94.5L268.0 91.2L270.0 88.0L272.0 85.0L274.0 82.2L276.0 79.7L278.0 77.5L280.0 75.6L282.0 73.9L284.0 72.7L286.0 71.7L288.0 71.2L290.0 71.0L292.0 71.2L294.0 71.7L296.0 72.7L298.0 73.9L300.0 75.6L302.0 77.5L304.0 79.7L306.0 82.2L308.0 85.0L310.0 88.0L312.0 91.2L314.0 94.5L316.0 97.9L318.0 101.4L320.0 105.0L322.0 108.6L324.0 112.1L326.0 115.5L328.0 118.8L330.0 122.0L332.0 125.0L334.0 127.8L336.0 130.3L338.0 132.5L340.0 134.4L342.0 136.1L344.0 137.3L346.0 138.3L348.0 138.8L350.0 139.0L352.0 138.8L354.0 138.3L356.0 137.3L358.0 136.1L360.0 134.4L362.0 132.5L364.0 130.3L366.0 127.8L368.0 125.0L370.0 122.0L372.0 118.8L374.0 115.5L376.0 112.1L378.0 108.6L380.0 105.0L382.0 100.3L384.0 95.6L386.0 91.2L388.0 87.0L390.0 83.1L392.0 79.7L394.0 76.8L396.0 74.4L398.0 72.7L400.0 71.5L402.0 71.0L404.0 71.2L406.0 72.0L408.0 73.5L410.0 75.6L412.0 78.2L414.0 81.4L416.0 85.0L418.0 89.0L420.0 93.4L422.0 97.9L424.0 102.6L426.0 107.4L428.0 112.1L430.0 116.6L432.0 121.0L434.0 125.0L436.0 128.6L438.0 131.8L440.0 134.4L442.0 136.5L444.0 138.0L446.0 138.8L448.0 139.0L450.0 138.5L452.0 137.3L454.0 135.6L456.0 133.2L458.0 130.3L460.0 126.9L462.0 123.0L464.0 118.8L466.0 114.4L468.0 109.7L470.0 105.0L472.0 100.3L474.0 95.6L476.0 91.2L478.0 87.0L480.0 83.1L482.0 79.7L484.0 76.8L486.0 74.4L488.0 72.7L490.0 71.5L492.0 71.0L494.0 71.2L496.0 72.0L498.0 73.5L500.0 75.6L502.0 78.2L504.0 81.4L506.0 85.0L508.0 89.0L510.0 93.4L512.0 97.9L514.0 102.6L516.0 107.4L518.0 112.1L520.0 116.6L522.0 121.0L524.0 125.0L526.0 128.6L528.0 131.8L530.0 134.4L532.0 136.5L534.0 138.0L536.0 138.8L538.0 139.0L540.0 138.5L542.0 137.3L544.0 135.6L546.0 133.2L548.0 130.3L550.0 126.9L552.0 123.0L554.0 118.8L556.0 114.4L558.0 109.7L560.0 105.0L562.0 100.3L564.0 95.6L566.0 91.2L568.0 87.0L570.0 83.1L572.0 79.7L574.0 76.8L576.0 74.4L578.0 72.7L580.0 71.5L582.0 71.0L584.0 71.2L586.0 72.0L588.0 73.5L590.0 75.6L592.0 78.2L594.0 81.4L596.0 85.0L598.0 89.0L600.0 93.4L602.0 97.9L604.0 102.6L606.0 107.4L608.0 112.1L610.0 116.6L612.0 121.0L614.0 125.0L616.0 128.6L618.0 131.8L620.0 134.4L622.0 136.5L624.0 138.0L626.0 138.8L628.0 139.0L630.0 138.5L632.0 137.3L634.0 135.6L636.0 133.2L638.0 130.3L640.0 126.9L642.0 123.0L644.0 118.8L646.0 114.4L648.0 109.7L650.0 105.0L652.0 100.3L654.0 95.6L656.0 91.2L658.0 87.0L660.0 83.1L662.0 79.7L664.0 76.8L666.0 74.4L668.0 72.7L670.0 71.5L672.0 71.0L674.0 71.2L676.0 72.0L678.0 73.5L680.0 75.6L682.0 78.2L684.0 81.4L686.0 85.0L688.0 89.0L690.0 93.4L692.0 97.9L694.0 102.6L696.0 107.4L698.0 112.1L700.0 116.6L702.0 121.0L704.0 125.0L706.0 128.6L708.0 131.8L710.0 134.4L712.0 136.5L714.0 138.0L716.0 138.8L718.0 139.0L720.0 138.5L722.0 137.3L724.0 135.6L726.0 133.2L728.0 130.3L730.0 126.9L732.0 123.0L734.0 118.8L736.0 114.4L738.0 109.7L740.0 105.0" fill="none" stroke="#D63B3B" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M200.0 164.0L147.2 164.0" stroke="#1E293B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M140.0 164.0L149.0 159.5L149.0 168.5Z" fill="#1E293B"/><path d="M200.0 164.0L252.8 164.0" stroke="#1E293B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M260.0 164.0L251.0 168.5L251.0 159.5Z" fill="#1E293B"/><text x="200" y="184" font-size="20" fill="#1E293B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">λ</text><path d="M515.0 164.0L477.2 164.0" stroke="#1E293B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M470.0 164.0L479.0 159.5L479.0 168.5Z" fill="#1E293B"/><path d="M515.0 164.0L552.8 164.0" stroke="#1E293B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M560.0 164.0L551.0 168.5L551.0 159.5Z" fill="#1E293B"/><text x="515" y="185" font-size="19" fill="#1E293B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">λ′</text><text x="200.0" y="22.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">air</text><text x="560.0" y="22.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">eau</text><text x="380.0" y="214.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">même nombre d’oscillations par seconde : même fréquence, même couleur</text></svg>

<p class="nt-note">Dans l'eau, la lumière ralentit et sa longueur d'onde raccourcit. Sa fréquence, imposée par la source, ne change pas. Les longueurs d'onde données dans les tableaux sont celles dans le vide.</p>

### Un spectre immense {.nt-h3}

<p>Rien ne limite la fréquence d'une onde électromagnétique. L'œil n'en détecte qu'une bande minuscule.</p>

<div class="nt-lab" id="lab-echelle">
<p class="nt-tag"><i class="fa-solid fa-tower-broadcast"></i>Animation</p>
<p class="nt-lab-title">Parcourir le spectre électromagnétique</p>
<div class="le-w"></div>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Les domaines du spectre électromagnétique avec leurs longueurs d’onde, leurs fréquences et des usages" font-family="system-ui, sans-serif"><defs><linearGradient id="svpage"><stop offset="0.000" stop-color="rgb(69,14,0)"/><stop offset="0.042" stop-color="rgb(153,0,0)"/><stop offset="0.083" stop-color="rgb(255,0,0)"/><stop offset="0.125" stop-color="rgb(255,0,0)"/><stop offset="0.167" stop-color="rgb(255,0,0)"/><stop offset="0.208" stop-color="rgb(255,0,0)"/><stop offset="0.250" stop-color="rgb(255,0,0)"/><stop offset="0.292" stop-color="rgb(255,0,0)"/><stop offset="0.333" stop-color="rgb(255,88,0)"/><stop offset="0.375" stop-color="rgb(255,147,0)"/><stop offset="0.417" stop-color="rgb(255,219,0)"/><stop offset="0.458" stop-color="rgb(184,255,0)"/><stop offset="0.500" stop-color="rgb(0,255,0)"/><stop offset="0.542" stop-color="rgb(0,255,0)"/><stop offset="0.583" stop-color="rgb(0,255,0)"/><stop offset="0.625" stop-color="rgb(0,255,0)"/><stop offset="0.667" stop-color="rgb(0,255,120)"/><stop offset="0.708" stop-color="rgb(0,255,232)"/><stop offset="0.750" stop-color="rgb(0,147,255)"/><stop offset="0.792" stop-color="rgb(0,44,255)"/><stop offset="0.833" stop-color="rgb(32,0,255)"/><stop offset="0.875" stop-color="rgb(95,0,255)"/><stop offset="0.917" stop-color="rgb(100,0,255)"/><stop offset="0.958" stop-color="rgb(107,0,255)"/><stop offset="1.000" stop-color="rgb(134,0,255)"/></linearGradient></defs><path d="M438.6 134L300 216H560L450.4 134Z" fill="#F1F5F9" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><rect x="20.0" y="92.0" width="180.0" height="40.0" rx="0" fill="#D8F0D2" stroke="#fff" stroke-width="1"/><text x="110.0" y="117.0" font-size="13.5" fill="#17242b" text-anchor="middle" font-weight="400">radio</text><rect x="200.0" y="92.0" width="117.4" height="40.0" rx="0" fill="#D3E9F9" stroke="#fff" stroke-width="1"/><text x="258.7" y="117.0" font-size="13.5" fill="#17242b" text-anchor="middle" font-weight="400">micro-ondes</text><rect x="317.4" y="92.0" width="121.2" height="40.0" rx="0" fill="#FBD9D4" stroke="#fff" stroke-width="1"/><text x="378.0" y="117.0" font-size="13.5" fill="#17242b" text-anchor="middle" font-weight="400">infrarouge</text><rect x="438.6" y="92.0" width="11.8" height="40.0" rx="0" fill="url(#svpage)" stroke="#fff" stroke-width="1"/><rect x="450.4" y="92.0" width="62.7" height="40.0" rx="0" fill="#E5DBFA" stroke="#fff" stroke-width="1"/><text x="481.7" y="117.0" font-size="13.5" fill="#17242b" text-anchor="middle" font-weight="400">UV</text><rect x="513.0" y="92.0" width="117.4" height="40.0" rx="0" fill="#FBEFC4" stroke="#fff" stroke-width="1"/><text x="571.7" y="117.0" font-size="13.5" fill="#17242b" text-anchor="middle" font-weight="400">rayons X</text><rect x="630.4" y="92.0" width="109.6" height="40.0" rx="0" fill="#D0F0EC" stroke="#fff" stroke-width="1"/><text x="685.2" y="117.0" font-size="13.5" fill="#17242b" text-anchor="middle" font-weight="400">gamma</text><path d="M82.6 132.0L82.6 139.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="82.6" y="156.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 km</text><path d="M200.0 132.0L200.0 139.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="200.0" y="156.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 m</text><path d="M317.4 132.0L317.4 139.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="317.4" y="156.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 mm</text><path d="M434.8 132.0L434.8 139.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="434.8" y="156.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 µm</text><path d="M552.2 132.0L552.2 139.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="552.2" y="156.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 nm</text><path d="M669.6 132.0L669.6 139.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="669.6" y="156.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 pm</text><path d="M103.1 92.0L103.1 85.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="103.1" y="78.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 MHz</text><path d="M220.5 92.0L220.5 85.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="220.5" y="78.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 GHz</text><path d="M337.9 92.0L337.9 85.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="337.9" y="78.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1 THz</text><path d="M455.2 92.0L455.2 85.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="455.2" y="78.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">10¹⁵ Hz</text><path d="M572.6 92.0L572.6 85.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="572.6" y="78.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">10¹⁸ Hz</text><path d="M690.0 92.0L690.0 85.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="690.0" y="78.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">10²¹ Hz</text><text x="20.0" y="50.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">fréquence ν croissante, énergie croissante</text><path d="M340.0 46.0L730.8 46.0" stroke="#64748B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M738.0 46.0L729.0 50.5L729.0 41.5Z" fill="#64748B"/><path d="M330.0 176.0L29.2 176.0" stroke="#64748B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M22.0 176.0L31.0 171.5L31.0 180.5Z" fill="#64748B"/><text x="738.0" y="181.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">λ croissante (dans le vide)</text><defs><linearGradient id="swpage"><stop offset="0.000" stop-color="rgb(69,14,0)"/><stop offset="0.042" stop-color="rgb(153,0,0)"/><stop offset="0.083" stop-color="rgb(255,0,0)"/><stop offset="0.125" stop-color="rgb(255,0,0)"/><stop offset="0.167" stop-color="rgb(255,0,0)"/><stop offset="0.208" stop-color="rgb(255,0,0)"/><stop offset="0.250" stop-color="rgb(255,0,0)"/><stop offset="0.292" stop-color="rgb(255,0,0)"/><stop offset="0.333" stop-color="rgb(255,92,0)"/><stop offset="0.375" stop-color="rgb(255,151,0)"/><stop offset="0.417" stop-color="rgb(251,222,0)"/><stop offset="0.458" stop-color="rgb(175,255,0)"/><stop offset="0.500" stop-color="rgb(0,255,0)"/><stop offset="0.542" stop-color="rgb(0,255,0)"/><stop offset="0.583" stop-color="rgb(0,255,0)"/><stop offset="0.625" stop-color="rgb(0,255,7)"/><stop offset="0.667" stop-color="rgb(0,255,131)"/><stop offset="0.708" stop-color="rgb(0,255,250)"/><stop offset="0.750" stop-color="rgb(0,133,255)"/><stop offset="0.792" stop-color="rgb(0,22,255)"/><stop offset="0.833" stop-color="rgb(50,0,255)"/><stop offset="0.875" stop-color="rgb(99,0,255)"/><stop offset="0.917" stop-color="rgb(98,0,255)"/><stop offset="0.958" stop-color="rgb(112,0,255)"/><stop offset="1.000" stop-color="rgb(119,0,225)"/></linearGradient></defs><rect x="300.0" y="216.0" width="260.0" height="30.0" rx="3" fill="url(#swpage)" stroke="#94A3B8" stroke-width="1.1"/><text x="300.0" y="264.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">800 nm</text><text x="560.0" y="264.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">400 nm</text><text x="430.0" y="264.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">visible</text><text x="20.0" y="300.0" font-size="14" fill="#3F8F2F" text-anchor="start" font-weight="400">radio FM, IRM</text><text x="152.0" y="300.0" font-size="14" fill="#1F78C8" text-anchor="start" font-weight="400">wifi, radar</text><text x="262.0" y="300.0" font-size="14" fill="#D63B3B" text-anchor="start" font-weight="400">télécommande, caméra thermique</text><text x="20.0" y="322.0" font-size="14" fill="#7C5AC2" text-anchor="start" font-weight="400">désinfection, bronzage</text><text x="210.0" y="322.0" font-size="14" fill="#8A6414" text-anchor="start" font-weight="400">radiographie, scanner</text><text x="390.0" y="322.0" font-size="14" fill="#0E8F86" text-anchor="start" font-weight="400">radiothérapie, scintigraphie</text></svg>

<div class="nt-scroll"><table class="av-t sy-tt ph-t">
<tbody>
<tr><th>Domaine</th><th>Longueurs d'onde dans le vide</th><th>Exemple</th><th>Ordre de grandeur</th></tr>
<tr><td>ondes radio</td><td>plus de $\pu{1 m}$</td><td>radio FM, IRM</td><td>$\nu \approx \pu{E8 Hz}$</td></tr>
<tr><td>micro-ondes</td><td>$\pu{1 mm}$ à $\pu{1 m}$</td><td>wifi, téléphone, four</td><td>$\nu \approx \pu{E9}$ à $\pu{E10 Hz}$</td></tr>
<tr><td>infrarouge</td><td>$\pu{800 nm}$ à $\pu{1 mm}$</td><td>télécommande</td><td>$\lambda \approx \pu{1 µm}$</td></tr>
<tr><td>visible</td><td><span class="imp nt-hole">$\pu{400 nm}$ à $\pu{800 nm}$</span></td><td>laser rouge</td><td>$\lambda \approx \pu{650 nm}$</td></tr>
<tr><td>ultraviolet</td><td>$\pu{10 nm}$ à $\pu{400 nm}$</td><td>bronzage</td><td>$\lambda \approx \pu{300 nm}$</td></tr>
<tr><td>rayons X</td><td>$\pu{10 pm}$ à $\pu{10 nm}$</td><td>radiographie</td><td>$\lambda \approx \pu{E-11 m}$</td></tr>
<tr><td>rayons gamma</td><td>moins de $\pu{10 pm}$</td><td>scintigraphie</td><td>$\lambda \approx \pu{E-12 m}$</td></tr>
</tbody></table></div>

<p class="nt-note">Ces frontières sont des conventions. Rien ne se passe de particulier à $\pu{10 nm}$, et deux livres peuvent donner des limites un peu différentes.</p>

## Une lumière faite de grains {.nt-h2}

### Deux lampes {.nt-h3}

<p>Asseyez-vous des heures devant un radiateur infrarouge de $\pu{2000 W}$&nbsp;: vous aurez chaud, mais vous n'aurez jamais de coup de soleil. Une lampe ultraviolette deux cents fois moins puissante vous en donnera un.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Un radiateur infrarouge de 2000 W ne provoque pas de coup de soleil, une lampe ultraviolette de 10 W en provoque" font-family="system-ui, sans-serif"><text x="190.0" y="20.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">radiateur infrarouge, 2 000 W</text><rect x="40.0" y="46.0" width="26.0" height="150.0" rx="5" fill="#CBD5E1" stroke="#64748B" stroke-width="1.1"/><path d="M46.0 60.0L60.0 60.0" stroke="#D63B3B" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M46.0 84.0L60.0 84.0" stroke="#D63B3B" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M46.0 108.0L60.0 108.0" stroke="#D63B3B" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M46.0 132.0L60.0 132.0" stroke="#D63B3B" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M46.0 156.0L60.0 156.0" stroke="#D63B3B" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M46.0 180.0L60.0 180.0" stroke="#D63B3B" stroke-width="3.6" stroke-linecap="round" fill="none"/><g transform="translate(122.4 62.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(171.0 74.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(224.0 86.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(121.5 98.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(170.7 110.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(224.0 122.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(129.2 134.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(178.0 146.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(227.7 158.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(122.2 170.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(175.4 182.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.2L-34.2 0.6L-33.3 1.2L-32.4 1.8L-31.5 2.3L-30.6 2.4L-29.7 2.1L-28.8 1.3L-27.9 0.1L-27.0 -1.3L-26.1 -2.8L-25.2 -4.1L-24.3 -5.0L-23.4 -5.3L-22.5 -4.9L-21.6 -3.9L-20.7 -2.3L-19.8 -0.4L-18.9 1.7L-18.0 3.5L-17.1 4.9L-16.2 5.7L-15.3 5.8L-14.4 5.2L-13.5 3.9L-12.6 2.3L-11.7 0.5L-10.8 -1.2L-9.9 -2.6L-9.0 -3.4L-8.1 -3.7L-7.2 -3.5L-6.3 -2.9L-5.4 -2.0L-4.5 -1.0L-3.6 -0.2L-2.7 0.3L-1.8 0.5L-0.9 0.4L0.0 0.0" fill="none" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><path d="M292 40Q280 120 292 204H336V40Z" fill="#F2C9A2" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><text x="190.0" y="236.0" font-size="16" fill="#0E9F6E" text-anchor="middle" font-weight="400">la peau chauffe, sans coup de soleil</text><text x="570.0" y="20.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">lampe ultraviolette, 10 W</text><rect x="420.0" y="46.0" width="26.0" height="150.0" rx="5" fill="#CBD5E1" stroke="#64748B" stroke-width="1.1"/><path d="M426.0 60.0L440.0 60.0" stroke="#7C5AC2" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M426.0 84.0L440.0 84.0" stroke="#7C5AC2" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M426.0 108.0L440.0 108.0" stroke="#7C5AC2" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M426.0 132.0L440.0 132.0" stroke="#7C5AC2" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M426.0 156.0L440.0 156.0" stroke="#7C5AC2" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M426.0 180.0L440.0 180.0" stroke="#7C5AC2" stroke-width="3.6" stroke-linecap="round" fill="none"/><g transform="translate(502.4 62.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.4L-34.2 0.8L-33.3 -0.2L-32.4 -1.8L-31.5 -1.6L-30.6 0.8L-29.7 3.1L-28.8 2.1L-27.9 -1.8L-27.0 -4.2L-26.1 -2.1L-25.2 2.9L-24.3 5.1L-23.4 1.7L-22.5 -3.9L-21.6 -5.4L-20.7 -0.9L-19.8 4.8L-18.9 5.3L-18.0 0.0L-17.1 -5.3L-16.2 -4.8L-15.3 0.9L-14.4 5.4L-13.5 3.9L-12.6 -1.7L-11.7 -5.1L-10.8 -2.9L-9.9 2.1L-9.0 4.2L-8.1 1.8L-7.2 -2.1L-6.3 -3.1L-5.4 -0.8L-4.5 1.6L-3.6 1.8L-2.7 0.2L-1.8 -0.8L-0.9 -0.4L0.0 -0.0" fill="none" stroke="#7C5AC2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#7C5AC2"/></g><g transform="translate(551.0 108.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.4L-34.2 0.8L-33.3 -0.2L-32.4 -1.8L-31.5 -1.6L-30.6 0.8L-29.7 3.1L-28.8 2.1L-27.9 -1.8L-27.0 -4.2L-26.1 -2.1L-25.2 2.9L-24.3 5.1L-23.4 1.7L-22.5 -3.9L-21.6 -5.4L-20.7 -0.9L-19.8 4.8L-18.9 5.3L-18.0 0.0L-17.1 -5.3L-16.2 -4.8L-15.3 0.9L-14.4 5.4L-13.5 3.9L-12.6 -1.7L-11.7 -5.1L-10.8 -2.9L-9.9 2.1L-9.0 4.2L-8.1 1.8L-7.2 -2.1L-6.3 -3.1L-5.4 -0.8L-4.5 1.6L-3.6 1.8L-2.7 0.2L-1.8 -0.8L-0.9 -0.4L0.0 -0.0" fill="none" stroke="#7C5AC2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#7C5AC2"/></g><g transform="translate(604.0 154.0) rotate(0.0)"><path d="M-36.0 0.0L-35.1 0.4L-34.2 0.8L-33.3 -0.2L-32.4 -1.8L-31.5 -1.6L-30.6 0.8L-29.7 3.1L-28.8 2.1L-27.9 -1.8L-27.0 -4.2L-26.1 -2.1L-25.2 2.9L-24.3 5.1L-23.4 1.7L-22.5 -3.9L-21.6 -5.4L-20.7 -0.9L-19.8 4.8L-18.9 5.3L-18.0 0.0L-17.1 -5.3L-16.2 -4.8L-15.3 0.9L-14.4 5.4L-13.5 3.9L-12.6 -1.7L-11.7 -5.1L-10.8 -2.9L-9.9 2.1L-9.0 4.2L-8.1 1.8L-7.2 -2.1L-6.3 -3.1L-5.4 -0.8L-4.5 1.6L-3.6 1.8L-2.7 0.2L-1.8 -0.8L-0.9 -0.4L0.0 -0.0" fill="none" stroke="#7C5AC2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#7C5AC2"/></g><path d="M672 40Q660 120 672 204H716V40Z" fill="#F2C9A2" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="686" cy="124" rx="15" ry="42" fill="#E4565C"/><text x="570.0" y="236.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="400">coup de soleil</text></svg>

<p>Si la lumière déposait son énergie en continu, comme de l'eau qui remplit un seau, le radiateur finirait par gagner. Il ne gagne jamais.</p>

<p>La même bizarrerie se mesure avec une plaque de zinc. Une lumière bien choisie en arrache des électrons&nbsp;: c'est l'<b>effet photoélectrique</b>.</p>

<div class="nt-lab" id="lab-plaque">
<p class="nt-tag"><i class="fa-solid fa-bolt"></i>Animation</p>
<p class="nt-lab-title">Arracher des électrons à une plaque de zinc</p>
<div class="le-w"></div>
</div>

<p>Une lampe rouge, même très puissante, n'arrache rien. Une lampe ultraviolette, même très faible, arrache des électrons tout de suite. En 1905, Albert Einstein en tire une conclusion&nbsp;: la lumière arrive par <b>grains</b>, et chaque électron n'en reçoit qu'un seul.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Lumière rouge intense : beaucoup de petits grains ; lumière ultraviolette faible : peu de gros grains" font-family="system-ui, sans-serif"><rect x="30.0" y="34.0" width="320.0" height="190.0" rx="8" fill="#F8FAFC" stroke="none" stroke-width="1"/><text x="190.0" y="22.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="400">rouge, lampe puissante</text><circle cx="139.3" cy="84.6" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M139.3 76.6L139.3 68.6" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="233.5" cy="73.4" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M233.5 65.4L233.5 57.4" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="200.3" cy="115.3" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M200.3 107.3L200.3 99.3" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="62.7" cy="135.6" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M62.7 127.6L62.7 119.6" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="66.1" cy="76.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M66.1 68.0L66.1 60.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="168.3" cy="181.2" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M168.3 173.2L168.3 165.2" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="81.7" cy="94.9" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M81.7 86.9L81.7 78.9" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="226.7" cy="198.5" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M226.7 190.5L226.7 182.5" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="327.2" cy="69.7" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M327.2 61.7L327.2 53.7" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="293.2" cy="104.4" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M293.2 96.4L293.2 88.4" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="134.8" cy="179.7" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M134.8 171.7L134.8 163.7" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="98.0" cy="146.2" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M98.0 138.2L98.0 130.2" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="230.0" cy="116.3" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M230.0 108.3L230.0 100.3" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="203.8" cy="72.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M203.8 64.0L203.8 56.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="136.5" cy="146.7" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M136.5 138.7L136.5 130.7" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="176.5" cy="105.9" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M176.5 97.9L176.5 89.9" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="274.8" cy="163.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M274.8 155.0L274.8 147.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="197.3" cy="188.1" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M197.3 180.1L197.3 172.1" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="256.1" cy="104.2" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M256.1 96.2L256.1 88.2" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="57.3" cy="158.6" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M57.3 150.6L57.3 142.6" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="266.2" cy="144.9" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M266.2 136.9L266.2 128.9" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="246.2" cy="148.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M246.2 140.0L246.2 132.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="287.9" cy="198.1" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M287.9 190.1L287.9 182.1" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="182.5" cy="158.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M182.5 150.0L182.5 142.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="157.1" cy="158.6" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M157.1 150.6L157.1 142.6" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="94.4" cy="79.7" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M94.4 71.7L94.4 63.7" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="126.2" cy="122.4" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M126.2 114.4L126.2 106.4" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="215.7" cy="100.6" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M215.7 92.6L215.7 84.6" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="47.2" cy="122.9" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M47.2 114.9L47.2 106.9" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="320.5" cy="161.7" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M320.5 153.7L320.5 145.7" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="305.1" cy="174.5" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M305.1 166.5L305.1 158.5" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="159.0" cy="120.1" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M159.0 112.1L159.0 104.1" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="75.8" cy="153.7" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M75.8 145.7L75.8 137.7" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="46.1" cy="84.6" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M46.1 76.6L46.1 68.6" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="75.2" cy="115.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M75.2 107.0L75.2 99.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="53.3" cy="188.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M53.3 180.0L53.3 172.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="180.2" cy="132.2" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M180.2 124.2L180.2 116.2" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="284.7" cy="86.1" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M284.7 78.1L284.7 70.1" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="94.1" cy="173.4" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M94.1 165.4L94.1 157.4" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="148.4" cy="67.1" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M148.4 59.1L148.4 51.1" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="54.0" cy="103.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M54.0 95.0L54.0 87.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="120.6" cy="162.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M120.6 154.0L120.6 146.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="321.5" cy="127.0" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M321.5 119.0L321.5 111.0" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="315.9" cy="204.3" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M315.9 196.3L315.9 188.3" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="109.5" cy="95.4" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M109.5 87.4L109.5 79.4" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="288.0" cy="131.6" r="5" fill="#D63B3B" stroke="none" stroke-width="0.8800000000000001"/><path d="M288.0 123.6L288.0 115.6" stroke="#D63B3B" stroke-width="1.4" stroke-linecap="round" fill="none"/><rect x="30.0" y="224.0" width="320.0" height="12.0" rx="2" fill="#A3AFBD" stroke="#64748B" stroke-width="1.1"/><text x="190.0" y="262.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">beaucoup de photons, chacun petit</text><rect x="410.0" y="34.0" width="320.0" height="190.0" rx="8" fill="#F8FAFC" stroke="none" stroke-width="1"/><text x="570.0" y="22.0" font-size="16" fill="#7C5AC2" text-anchor="middle" font-weight="400">ultraviolet, lampe faible</text><circle cx="519.3" cy="92.2" r="14" fill="#7C5AC2" stroke="none" stroke-width="0.8800000000000001"/><path d="M519.3 75.2L519.3 59.2" stroke="#7C5AC2" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="613.5" cy="81.7" r="14" fill="#7C5AC2" stroke="none" stroke-width="0.8800000000000001"/><path d="M613.5 64.7L613.5 48.7" stroke="#7C5AC2" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="580.3" cy="121.0" r="14" fill="#7C5AC2" stroke="none" stroke-width="0.8800000000000001"/><path d="M580.3 104.0L580.3 88.0" stroke="#7C5AC2" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="442.7" cy="140.0" r="14" fill="#7C5AC2" stroke="none" stroke-width="0.8800000000000001"/><path d="M442.7 123.0L442.7 107.0" stroke="#7C5AC2" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="446.1" cy="84.2" r="14" fill="#7C5AC2" stroke="none" stroke-width="0.8800000000000001"/><path d="M446.1 67.2L446.1 51.2" stroke="#7C5AC2" stroke-width="1.4" stroke-linecap="round" fill="none"/><circle cx="548.3" cy="182.8" r="14" fill="#7C5AC2" stroke="none" stroke-width="0.8800000000000001"/><path d="M548.3 165.8L548.3 149.8" stroke="#7C5AC2" stroke-width="1.4" stroke-linecap="round" fill="none"/><rect x="410.0" y="224.0" width="320.0" height="12.0" rx="2" fill="#A3AFBD" stroke="#64748B" stroke-width="1.1"/><text x="570.0" y="262.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">peu de photons, chacun gros</text><text x="380.0" y="290.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">Un grain agit seul : ce qui compte pour lui, c’est sa propre taille.</text></svg>

### Le photon {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un <b>photon</b> est un <span class="imp nt-hole">grain d'énergie lumineuse</span>. Il n'a pas de masse et se déplace à la célérité $c$ dans le vide.</p>
</div>

<p>De quoi son énergie dépend-elle&nbsp;? L'expérience vient de le dire&nbsp;: pas de la puissance de la lampe, mais de la sorte de lumière. Et parmi les grandeurs qui la décrivent, la fréquence est celle qui ne change jamais en route.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Énergie d'un photon</p>
<p class="nt-center nt-hole-bloc">$E = h\nu = \dfrac{hc}{\lambda}$</p>
<p>$E$&nbsp;: énergie du photon, en <span class="imp nt-hole">joules</span>&nbsp;; $\nu$&nbsp;: fréquence, en hertz&nbsp;; $\lambda$&nbsp;: longueur d'onde dans le vide, en mètres&nbsp;; $h = \pu{6,63E-34 J*s}$&nbsp;: constante de Planck.</p>
</div>

<p>Doubler la fréquence double l'énergie de chaque photon. Doubler la longueur d'onde la divise par deux.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Plus la lumière est <b>intense</b>, plus il y a <span class="imp nt-hole">de photons par seconde</span>. Plus la <b>fréquence</b> est grande, plus <span class="imp nt-hole">chaque photon</span> a d'énergie.</p>
</div>

### Une unité à la bonne échelle {.nt-h3}

<p>Pour une lumière bleu-vert, $\lambda = \pu{500 nm}$&nbsp;:</p>

<div class="nt-scroll"><p class="nt-center sy-eq">$E = \dfrac{hc}{\lambda} = \dfrac{\pu{6,63E-34} \times \pu{3,00E8}}{\pu{500E-9}} = \pu{3,98E-19 J}$</p></div>

<p>Le joule est trop grand pour les atomes. On utilise l'<b>électronvolt</b>.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>$\pu{1 eV} = $ <span class="imp nt-hole">$\pu{1,60E-19 J}$</span>. C'est l'énergie que gagne un électron accéléré par une tension de $\pu{1 V}$.</p>
</div>

<p>Le photon précédent transporte $\dfrac{\pu{3,98E-19}}{\pu{1,60E-19}} = \pu{2,49 eV}$. Les photons visibles ont tous une énergie comprise entre $\pu{1,6}$ et $\pu{3,1 eV}$.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Énergie d’un photon selon le domaine, comparée à l’énergie pour casser une liaison et pour ioniser un atome" font-family="system-ui, sans-serif"><path d="M30.0 140.0L734.8 140.0" stroke="#64748B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M742.0 140.0L733.0 144.5L733.0 135.5Z" fill="#64748B"/><path d="M106.4 134.0L106.4 146.0" stroke="#64748B" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="106.4" y="166.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">1 µeV</text><path d="M245.7 134.0L245.7 146.0" stroke="#64748B" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="245.7" y="166.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">1 meV</text><path d="M385.0 134.0L385.0 146.0" stroke="#64748B" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="385.0" y="166.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">1 eV</text><path d="M524.3 134.0L524.3 146.0" stroke="#64748B" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="524.3" y="166.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">1 keV</text><path d="M663.6 134.0L663.6 146.0" stroke="#64748B" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="663.6" y="166.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">1 MeV</text><path d="M87.9 118.0L87.9 134.0" stroke="#4C8A1F" stroke-width="1.32" stroke-linecap="round" fill="none"/><circle cx="87.9" cy="140.0" r="6" fill="#4C8A1F" stroke="#64748B" stroke-width="1.1"/><text x="87.9" y="112.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="400">radio FM</text><path d="M152.9 92.0L152.9 134.0" stroke="#1F78C8" stroke-width="1.32" stroke-linecap="round" fill="none"/><circle cx="152.9" cy="140.0" r="6" fill="#1F78C8" stroke="#64748B" stroke-width="1.1"/><text x="152.9" y="86.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="400">wifi</text><path d="M343.2 118.0L343.2 134.0" stroke="#D63B3B" stroke-width="1.32" stroke-linecap="round" fill="none"/><circle cx="343.2" cy="140.0" r="6" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><text x="343.2" y="112.0" font-size="15" fill="#D63B3B" text-anchor="end" font-weight="400">chaleur du corps</text><path d="M401.2 92.0L401.2 134.0" stroke="#B98A1C" stroke-width="1.32" stroke-linecap="round" fill="none"/><circle cx="401.2" cy="140.0" r="6" fill="#B98A1C" stroke="#64748B" stroke-width="1.1"/><text x="415.2" y="86.0" font-size="15" fill="#B98A1C" text-anchor="end" font-weight="400">visible</text><path d="M418.4 66.0L418.4 134.0" stroke="#7C5AC2" stroke-width="1.32" stroke-linecap="round" fill="none"/><circle cx="418.4" cy="140.0" r="6" fill="#7C5AC2" stroke="#64748B" stroke-width="1.1"/><text x="418.4" y="60.0" font-size="15" fill="#7C5AC2" text-anchor="middle" font-weight="400">UV-C</text><path d="M607.9 118.0L607.9 134.0" stroke="#8A6414" stroke-width="1.32" stroke-linecap="round" fill="none"/><circle cx="607.9" cy="140.0" r="6" fill="#8A6414" stroke="#64748B" stroke-width="1.1"/><text x="607.9" y="112.0" font-size="15" fill="#8A6414" text-anchor="middle" font-weight="400">radiographie</text><path d="M668.2 92.0L668.2 134.0" stroke="#0E8F86" stroke-width="1.32" stroke-linecap="round" fill="none"/><circle cx="668.2" cy="140.0" r="6" fill="#0E8F86" stroke="#64748B" stroke-width="1.1"/><text x="668.2" y="86.0" font-size="15" fill="#0E8F86" text-anchor="middle" font-weight="400">gamma</text><rect x="410.5" y="184.0" width="299.5" height="12.0" rx="3" fill="#D63B3B" stroke="none" stroke-width="1"/><text x="410.5" y="216.0" font-size="14.5" fill="#D63B3B" text-anchor="middle" font-weight="400">assez d’énergie pour casser des molécules, ioniser des atomes</text></svg>

<p>Casser une molécule ou ioniser un atome coûte quelques électronvolts. Un photon ultraviolet, X ou gamma peut payer ce prix à lui seul. Un photon radio, wifi ou infrarouge en est loin. La puissance n'y change rien&nbsp;: elle ne fait que multiplier des photons trop faibles.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi ne voit-on pas les grains ?</span></summary>
<div class="nt-d-body">
<p>Une petite source qui rayonne $\pu{1 W}$ de lumière verte émet près de trois milliards de milliards de photons par seconde. L'œil reçoit une pluie si serrée qu'elle paraît continue, comme un sable vu de loin. Les capteurs d'un télescope, eux, comptent les photons un par un.</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-calc">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Ondes et photons</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q"></p>
<div class="nt-ql-btns"></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="next">Question suivante</button></div>
</div>

## L'escalier des atomes {.nt-h2}

### Des niveaux d'énergie {.nt-h3}

<p>Une balle sur une rampe peut s'arrêter à n'importe quelle hauteur. Sur un escalier, elle n'a droit qu'à quelques hauteurs. L'énergie d'un atome ressemble à un escalier.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Sur une rampe toutes les hauteurs sont possibles, sur un escalier quelques-unes seulement" font-family="system-ui, sans-serif"><path d="M40 210L300 70V210Z" fill="#E2E8F0" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="178.0" cy="120.0" r="14" fill="#3B8BD9" stroke="#64748B" stroke-width="1.1"/><text x="170.0" y="240.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">rampe : toutes les hauteurs</text><path d="M430 210V176H500V130H570V96H640V74H710V210Z" fill="#E2E8F0" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="535.0" cy="116.0" r="14" fill="#3B8BD9" stroke="#64748B" stroke-width="1.1"/><path d="M404.0 176.0L424.0 176.0" stroke="#0E9F6E" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M404.0 130.0L424.0 130.0" stroke="#0E9F6E" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M404.0 96.0L424.0 96.0" stroke="#0E9F6E" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M404.0 74.0L424.0 74.0" stroke="#0E9F6E" stroke-width="3.2" stroke-linecap="round" fill="none"/><text x="570.0" y="240.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">escalier : quelques hauteurs seulement</text><text x="170.0" y="40.0" font-size="16" fill="#64748B" text-anchor="middle" font-weight="400">énergie d’une balle</text><text x="570.0" y="40.0" font-size="16" fill="#64748B" text-anchor="middle" font-weight="400">énergie d’un atome</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'énergie d'un atome est <b>quantifiée</b>&nbsp;: elle ne peut prendre que <span class="imp nt-hole">certaines valeurs</span>, appelées <b>niveaux d'énergie</b>. Ces valeurs dépendent de l'élément chimique.</p>
<ul class="nt-facts">
<li>L'<b>état fondamental</b> est le niveau <span class="imp nt-hole">le plus bas</span>. C'est l'état le plus stable.</li>
<li>Les autres niveaux sont les <span class="imp nt-hole">états excités</span>.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 310" role="img" aria-label="Anatomie d’un diagramme de niveaux d’énergie" font-family="system-ui, sans-serif"><rect x="230.0" y="18.0" width="240.0" height="24.0" rx="0" fill="#EEF2F7" stroke="none" stroke-width="1"/><path d="M230.0 42.0L470.0 42.0" stroke="#1E293B" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none" stroke-dasharray="6 5"/><text x="220.0" y="47.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">0</text><path d="M230.0 290.0L230.0 15.0" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M230.0 8.0L234.4 16.7L225.6 16.7Z" fill="#64748B"/><text x="238.0" y="16.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400"></text><text x="220.0" y="16.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">E (eV)</text><path d="M230.0 270.0L470.0 270.0" stroke="#0E9F6E" stroke-width="2.8" stroke-linecap="round" fill="none"/><text x="220.0" y="275.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="400">E₁</text><path d="M230.0 150.0L470.0 150.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="220.0" y="155.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="400">E₂</text><path d="M230.0 98.0L470.0 98.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="220.0" y="103.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="400">E₃</text><path d="M230.0 74.0L470.0 74.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M230.0 60.0L470.0 60.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="350.0" cy="270.0" r="7" fill="#3B8BD9" stroke="#334155" stroke-width="1.1"/><path d="M486 56Q498 56 498 70V92Q498 104 508 104Q498 104 498 116V138Q498 152 486 152" fill="none" stroke="#64748B" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><text x="520.0" y="275.0" font-size="16" fill="#0E9F6E" text-anchor="start" font-weight="400">état fondamental</text><text x="520.0" y="109.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">états excités</text><text x="486.0" y="33.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">électron arraché : atome ionisé</text><text x="30.0" y="160.0" font-size="14.5" fill="#64748B" text-anchor="start" font-weight="400">plus haut,</text><text x="30.0" y="180.0" font-size="14.5" fill="#64748B" text-anchor="start" font-weight="400">plus d’énergie</text></svg>

<p class="nt-note">On choisit l'énergie nulle quand l'électron est arraché et immobile. Tant qu'il est lié à l'atome, il faut fournir de l'énergie pour l'en sortir&nbsp;: son énergie est donc négative.</p>

### Absorber, émettre {.nt-h3}

<p>Un atome ne peut pas stocker une demi-marche. Il change de niveau d'un seul coup, et l'énergie échangée est celle d'un photon entier.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="À gauche l’atome absorbe un photon et monte, à droite il émet un photon et descend" font-family="system-ui, sans-serif"><text x="190.0" y="20.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="400">absorption</text><path d="M100.0 216.0L280.0 216.0" stroke="#0E9F6E" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M100.0 86.0L280.0 86.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="90.0" y="221.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="400">E₁</text><text x="90.0" y="91.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="400">E₂</text><path d="M210.0 206.0L210.0 104.2" stroke="#C2590A" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M210.0 94.0L216.4 106.8L203.6 106.8Z" fill="#C2590A"/><circle cx="240.0" cy="216.0" r="7" fill="none" stroke="#334155" stroke-width="1.1"/><circle cx="240.0" cy="86.0" r="7" fill="#3B8BD9" stroke="#334155" stroke-width="1.1"/><g transform="translate(170.0 150.0) rotate(0.0)"><path d="M-84.0 0.0L-81.9 0.6L-79.8 1.7L-77.7 1.8L-75.6 0.0L-73.5 -3.0L-71.4 -5.0L-69.3 -4.1L-67.2 -0.0L-65.1 5.1L-63.0 7.8L-60.9 5.9L-58.8 0.0L-56.7 -6.6L-54.6 -9.8L-52.5 -7.2L-50.4 -0.0L-48.3 7.6L-46.2 10.9L-44.1 7.8L-42.0 0.0L-39.9 -7.8L-37.8 -10.9L-35.7 -7.6L-33.6 -0.0L-31.5 7.2L-29.4 9.8L-27.3 6.6L-25.2 0.0L-23.1 -5.9L-21.0 -7.8L-18.9 -5.1L-16.8 -0.0L-14.7 4.1L-12.6 5.0L-10.5 3.0L-8.4 0.0L-6.3 -1.8L-4.2 -1.7L-2.1 -0.6L0.0 -0.0" fill="none" stroke="#C2590A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#C2590A"/></g><text x="128" y="124" font-size="19" fill="#C2590A" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">hν</text><text x="190.0" y="256.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">l’atome gagne E₂ − E₁</text><text x="570.0" y="20.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="400">émission</text><path d="M480.0 216.0L660.0 216.0" stroke="#0E9F6E" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M480.0 86.0L660.0 86.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="470.0" y="221.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="400">E₁</text><text x="470.0" y="91.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="400">E₂</text><path d="M550.0 94.0L550.0 197.8" stroke="#C2590A" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M550.0 208.0L543.6 195.2L556.4 195.2Z" fill="#C2590A"/><circle cx="620.0" cy="86.0" r="7" fill="none" stroke="#334155" stroke-width="1.1"/><circle cx="620.0" cy="216.0" r="7" fill="#3B8BD9" stroke="#334155" stroke-width="1.1"/><g transform="translate(720.0 150.0) rotate(0.0)"><path d="M-84.0 0.0L-81.9 0.6L-79.8 1.7L-77.7 1.8L-75.6 0.0L-73.5 -3.0L-71.4 -5.0L-69.3 -4.1L-67.2 -0.0L-65.1 5.1L-63.0 7.8L-60.9 5.9L-58.8 0.0L-56.7 -6.6L-54.6 -9.8L-52.5 -7.2L-50.4 -0.0L-48.3 7.6L-46.2 10.9L-44.1 7.8L-42.0 0.0L-39.9 -7.8L-37.8 -10.9L-35.7 -7.6L-33.6 -0.0L-31.5 7.2L-29.4 9.8L-27.3 6.6L-25.2 0.0L-23.1 -5.9L-21.0 -7.8L-18.9 -5.1L-16.8 -0.0L-14.7 4.1L-12.6 5.0L-10.5 3.0L-8.4 0.0L-6.3 -1.8L-4.2 -1.7L-2.1 -0.6L0.0 -0.0" fill="none" stroke="#C2590A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#C2590A"/></g><text x="674" y="124" font-size="19" fill="#C2590A" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">hν</text><text x="570.0" y="256.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">l’atome perd E₂ − E₁</text></svg>

<div class="nt-lab" id="lab-niveaux">
<p class="nt-tag"><i class="fa-solid fa-stairs"></i>Animation</p>
<p class="nt-lab-title">L'atome d'hydrogène et les photons</p>
<div class="le-w"></div>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Trois photons : trop peu d’énergie, trop d’énergie, exactement la bonne" font-family="system-ui, sans-serif"><path d="M60.0 210.0L210.0 210.0" stroke="#0E9F6E" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M60.0 94.0L210.0 94.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M60.0 44.0L210.0 44.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M110.0 208.0L110.0 136.7" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M110.0 126.0L116.7 139.3L103.3 139.3Z" fill="#D63B3B"/><circle cx="170.0" cy="210.0" r="7" fill="#3B8BD9" stroke="#334155" stroke-width="1.1"/><text x="135.0" y="22.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="400">trop peu</text><path d="M54 244L66 256M54 256L66 244" fill="none" stroke="#D63B3B" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><text x="76.0" y="255.0" font-size="15" fill="#D63B3B" text-anchor="start" font-weight="400">photon non absorbé</text><path d="M310.0 210.0L460.0 210.0" stroke="#0E9F6E" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M310.0 94.0L460.0 94.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M310.0 44.0L460.0 44.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M360.0 208.0L360.0 70.7" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M360.0 60.0L366.7 73.3L353.3 73.3Z" fill="#D63B3B"/><circle cx="420.0" cy="210.0" r="7" fill="#3B8BD9" stroke="#334155" stroke-width="1.1"/><text x="385.0" y="22.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="400">trop</text><path d="M304 244L316 256M304 256L316 244" fill="none" stroke="#D63B3B" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><text x="326.0" y="255.0" font-size="15" fill="#D63B3B" text-anchor="start" font-weight="400">photon non absorbé</text><path d="M560.0 210.0L710.0 210.0" stroke="#0E9F6E" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M560.0 94.0L710.0 94.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M560.0 44.0L710.0 44.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M610.0 208.0L610.0 106.7" stroke="#0E9F6E" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M610.0 96.0L616.7 109.3L603.3 109.3Z" fill="#0E9F6E"/><circle cx="670.0" cy="94.0" r="7" fill="#3B8BD9" stroke="#334155" stroke-width="1.1"/><text x="635.0" y="22.0" font-size="16" fill="#0E9F6E" text-anchor="middle" font-weight="400">exactement ΔE</text><path d="M552 250L558 257L569 243" fill="none" stroke="#0E9F6E" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><text x="576.0" y="255.0" font-size="15" fill="#0E9F6E" text-anchor="start" font-weight="400">photon absorbé</text></svg>

<p>Un photon ne se coupe pas. S'il apporte trop peu, l'atome ne peut pas monter. S'il apporte trop, l'atome ne sait que faire du reste. Dans les deux cas, le photon poursuit sa route.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Transition entre deux niveaux</p>
<p class="nt-center nt-hole-bloc">$|\Delta E| = h\nu = \dfrac{hc}{\lambda}$</p>
<ul class="nt-facts">
<li><b>Absorption</b> d'un photon&nbsp;: l'atome passe à un niveau <span class="imp nt-hole">plus élevé</span>.</li>
<li><b>Émission</b> d'un photon&nbsp;: l'atome passe à un niveau <span class="imp nt-hole">plus bas</span>.</li>
</ul>
</div>

<p>Une exception&nbsp;: au-delà de l'énergie d'ionisation, toutes les énergies conviennent. L'électron est arraché, et le surplus devient son énergie cinétique.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: trouver la longueur d'onde d'une transition</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 190" role="img" aria-label="De l’énergie en électronvolts à la longueur d’onde : trois étapes" font-family="system-ui, sans-serif"><rect x="20.0" y="60.0" width="130.0" height="80.0" rx="12" fill="#F1F5F9" stroke="#1F78C8" stroke-width="1.8"/><text x="85" y="98" font-size="25" fill="#1F78C8" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">ΔE</text><text x="85.0" y="126.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">en eV</text><path d="M156.0 100.0L201.4 100.0" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M210.0 100.0L199.3 105.4L199.3 94.6Z" fill="#1E293B"/><text x="183.0" y="44.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">× 1,60×10⁻¹⁹</text><rect x="215.0" y="60.0" width="130.0" height="80.0" rx="12" fill="#F1F5F9" stroke="#1F78C8" stroke-width="1.8"/><text x="280" y="98" font-size="25" fill="#1F78C8" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">ΔE</text><text x="280.0" y="126.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">en J</text><path d="M351.0 100.0L396.4 100.0" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M405.0 100.0L394.3 105.4L394.3 94.6Z" fill="#1E293B"/><text x="378.0" y="44.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">÷ h</text><rect x="410.0" y="60.0" width="130.0" height="80.0" rx="12" fill="#F1F5F9" stroke="#C2590A" stroke-width="1.8"/><text x="475" y="98" font-size="25" fill="#C2590A" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">ν</text><text x="475.0" y="126.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">en Hz</text><path d="M546.0 100.0L591.4 100.0" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M600.0 100.0L589.3 105.4L589.3 94.6Z" fill="#1E293B"/><text x="573.0" y="44.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">c ÷ ν</text><rect x="605.0" y="60.0" width="130.0" height="80.0" rx="12" fill="#F1F5F9" stroke="#4C8A1F" stroke-width="1.8"/><text x="670" y="98" font-size="25" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">λ</text><text x="670.0" y="126.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">en m</text><text x="380.0" y="176.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">dans l’autre sens, on remonte la chaîne</text></svg>
<p>Un atome passe d'un niveau à $\pu{-1,80 eV}$ à un niveau à $\pu{-4,10 eV}$. Quelle lumière émet-il&nbsp;?</p>
<ol class="nt-steps">
<li><p><b>Calculer l'écart</b>&nbsp;: $|\Delta E| = |\pu{-4,10} - (\pu{-1,80})| = \pu{2,30 eV}$.</p></li>
<li><p><b>Convertir en joules</b>&nbsp;: $\pu{2,30} \times \pu{1,60E-19} = \pu{3,68E-19 J}$.</p></li>
<li><p><b>En déduire la longueur d'onde</b>&nbsp;: $\lambda = \dfrac{hc}{|\Delta E|} = \dfrac{\pu{6,63E-34} \times \pu{3,00E8}}{\pu{3,68E-19}} = \pu{5,40E-7 m}$.</p></li>
<li><p><b>Conclure</b>&nbsp;: $\pu{540 nm}$, c'est une lumière verte.</p></li>
</ol>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>L'oubli de la conversion en joules est l'erreur la plus fréquente. Un contrôle rapide&nbsp;: un photon visible a une énergie de l'ordre de $\pu{E-19 J}$, ou de 2 à 3 électronvolts.</p>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Comment un gaz s'excite-t-il ?</span></summary>
<div class="nt-d-body">
<p>Dans une lampe à décharge, ce sont surtout des électrons accélérés qui heurtent les atomes. Un électron, contrairement à un photon, peut céder une partie seulement de son énergie. Il fait donc monter l'atome d'une marche et repart avec le reste. L'atome redescend ensuite, souvent en quelques milliardièmes de seconde, en émettant un ou plusieurs photons.</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-niv">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Niveaux et transitions</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q"></p>
<div class="nt-ql-btns"></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="next">Question suivante</button></div>
</div>

## Lire une lumière {.nt-h2}

### Une transition, une raie {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 310" role="img" aria-label="Trois sauts vers l’état fondamental donnent trois raies visibles" font-family="system-ui, sans-serif"><path d="M80.0 250.0L320.0 250.0" stroke="#0E9F6E" stroke-width="2.6" stroke-linecap="round" fill="none"/><text x="70.0" y="255.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">E₁</text><path d="M80.0 135.0L320.0 135.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="70.0" y="140.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">E₂</text><path d="M80.0 109.0L320.0 109.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="70.0" y="114.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">E₃</text><path d="M80.0 73.0L320.0 73.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="70.0" y="78.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">E₄</text><text x="200.0" y="30.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">trois sauts</text><path d="M130.0 138.0L130.0 235.9" stroke="#D63B3B" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M130.0 247.0L123.1 233.2L136.9 233.2Z" fill="#D63B3B"/><path d="M200.0 112.0L200.0 235.9" stroke="#12A327" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M200.0 247.0L193.1 233.2L206.9 233.2Z" fill="#12A327"/><path d="M270.0 76.0L270.0 235.9" stroke="#6D3BD0" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M270.0 247.0L263.1 233.2L276.9 233.2Z" fill="#6D3BD0"/><text x="585.0" y="30.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">trois raies</text><rect x="430.0" y="110.0" width="310.0" height="64.0" rx="3" fill="#07090C" stroke="#94A3B8" stroke-width="1.1"/><rect x="678.9" y="113" width="6" height="58" fill="rgb(255,0,0)"/><path d="M681.9 204.0L681.9 188.2" stroke="#D63B3B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M681.9 180.0L687.0 190.2L676.8 190.2Z" fill="#D63B3B"/><rect x="562.6" y="113" width="6" height="58" fill="rgb(0,255,0)"/><path d="M565.6 204.0L565.6 188.2" stroke="#12A327" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M565.6 180.0L570.7 190.2L560.5 190.2Z" fill="#12A327"/><rect x="456.1" y="113" width="6" height="58" fill="#7a3bff"/><path d="M459.1 204.0L459.1 188.2" stroke="#6D3BD0" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M459.1 180.0L464.2 190.2L454.0 190.2Z" fill="#6D3BD0"/><text x="430.0" y="226.0" font-size="15" fill="#6D3BD0" text-anchor="start" font-weight="400">petit λ</text><text x="430.0" y="246.0" font-size="15" fill="#6D3BD0" text-anchor="start" font-weight="400">grand saut</text><text x="740.0" y="226.0" font-size="15" fill="#D63B3B" text-anchor="end" font-weight="400">grand λ</text><text x="740.0" y="246.0" font-size="15" fill="#D63B3B" text-anchor="end" font-weight="400">petit saut</text><text x="200.0" y="290.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">E₁ : état fondamental</text></svg>

<p>Chaque saut vers le bas produit des photons d'une seule longueur d'onde. Le spectre ne contient que quelques raies parce que l'atome n'a que quelques niveaux.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Les raies d'un spectre d'émission correspondent aux <span class="imp nt-hole">transitions</span> entre les niveaux d'énergie de l'atome. Chaque élément a ses niveaux, donc <span class="imp nt-hole">ses propres raies</span>.</p>
</div>

<p>Dans l'autre sens, une raie mesurée donne l'écart entre deux niveaux. Reste à savoir lesquels.</p>

<div class="nt-lab" id="lab-mercure">
<p class="nt-tag"><i class="fa-solid fa-ruler-vertical"></i>Animation</p>
<p class="nt-lab-title">De la raie à la transition : le mercure</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: interpréter le spectre d'une lampe spectrale</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Allumer la lampe spectrale et attendre quelques minutes</span>.</p>
<p class="nt-ece">Ne pas toucher la lampe, qui devient brûlante, et ne pas regarder longtemps une lampe au mercure : elle peut émettre des ultraviolets. Une lampe éteinte ne se rallume qu'une fois refroidie.</p></li>
<li><p><span class="nt-must">Placer la fente du spectroscope face à la lampe, dans une pièce sombre</span>.</p>
<p class="nt-ece">Une fente étroite donne des raies fines. L'ouvrir un peu si les raies sont trop pâles.</p></li>
<li><p><span class="nt-must">Relever la longueur d'onde de chaque raie visible</span>.</p>
<p class="nt-ece">Lire l'échelle graduée bien en face. Avec un spectromètre à fibre, régler la durée d'acquisition pour qu'aucun pic ne soit écrêté.</p></li>
<li><p><span class="nt-must">Calculer l'énergie $E = hc/\lambda$ des photons de chaque raie, en électronvolts</span>.</p>
<p class="nt-ece">Convertir les nanomètres en mètres, puis diviser les joules par $\pu{1,60E-19}$.</p></li>
<li><p><span class="nt-must">Chercher sur le diagramme deux niveaux séparés de cette énergie</span>.</p>
<p class="nt-ece">L'accord n'est jamais parfait : comparer l'écart avec l'incertitude de lecture de $\lambda$.</p></li>
</ol>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="Une lampe spectrale, un spectroscope à réseau et le spectre observé, gradué en nanomètres" font-family="system-ui, sans-serif"><rect x="30.0" y="156.0" width="70.0" height="30.0" rx="4" fill="#334155" stroke="#94A3B8" stroke-width="1.1"/><rect x="44.0" y="60.0" width="42.0" height="96.0" rx="18" fill="#E8E0F8" stroke="#94A3B8" stroke-width="1.8"/><circle cx="65.0" cy="108.0" r="11" fill="#fff" stroke="none" stroke-width="1"/><text x="66.0" y="212.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lampe spectrale</text><path d="M94.0 102.0L190.0 102.0" stroke="#A78BDA" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M94.0 108.0L190.0 108.0" stroke="#A78BDA" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M94.0 114.0L190.0 114.0" stroke="#A78BDA" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M196 78H390V138H196Z" fill="#334155" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M196.0 98.0L196.0 118.0" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><text x="196.0" y="66.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">fente</text><rect x="350.0" y="82.0" width="5.0" height="52.0" rx="0" fill="#8fcdff" stroke="none" stroke-width="1"/><text x="352.0" y="66.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">réseau</text><text x="290.0" y="162.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">spectroscope</text><g transform="translate(424.0 108.0) scale(0.9)"><path d="M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20" fill="none" stroke="#1E293B" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-8.0" cy="0.0" r="9.0" fill="#1F78C8" stroke="#1E293B" stroke-width="1.1"/><circle cx="-11.0" cy="0.0" r="4.0" fill="#1E293B"/></g><rect x="480.0" y="80.0" width="260.0" height="50.0" rx="3" fill="#07090C" stroke="#94A3B8" stroke-width="1.1"/><rect x="490.4" y="82" width="3.6" height="46" fill="rgb(72,0,154)"/><rect x="515.6" y="82" width="3.6" height="46" fill="rgb(102,0,255)"/><rect x="605.0" y="82" width="3.6" height="46" fill="rgb(0,255,0)"/><rect x="631.8" y="82" width="3.6" height="46" fill="rgb(255,186,0)"/><path d="M488.1 130.0L488.1 138.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="488.1" y="155.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">400</text><path d="M569.4 130.0L569.4 138.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="569.4" y="155.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">500</text><path d="M650.6 130.0L650.6 138.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="650.6" y="155.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">600</text><path d="M731.9 130.0L731.9 138.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="731.9" y="155.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">700</text><text x="610.0" y="180.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">longueur d’onde (nm)</text><text x="610.0" y="66.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">ce que l’on voit</text></svg>

### Des raies noires {.nt-h3}

<p>Envoyons maintenant de la lumière blanche dans un gaz froid. Tous les photons arrivent, de toutes les énergies. Les atomes ne retiennent que ceux qui correspondent à une marche.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="Spectres d’émission et d’absorption d’un même gaz : les raies sont aux mêmes longueurs d’onde" font-family="system-ui, sans-serif"><rect x="190.0" y="20.0" width="540.0" height="54.0" rx="3" fill="#07090C" stroke="#94A3B8" stroke-width="1.1"/><rect x="213.5" y="22" width="3.6" height="50" fill="rgb(72,0,154)"/><rect x="265.8" y="22" width="3.6" height="50" fill="rgb(102,0,255)"/><rect x="451.4" y="22" width="3.6" height="50" fill="rgb(0,255,0)"/><rect x="507.1" y="22" width="3.6" height="50" fill="rgb(255,186,0)"/><defs><linearGradient id="sa190130page"><stop offset="0.000" stop-color="rgb(0,0,33)"/><stop offset="0.042" stop-color="rgb(57,0,135)"/><stop offset="0.083" stop-color="rgb(125,0,255)"/><stop offset="0.125" stop-color="rgb(97,0,255)"/><stop offset="0.167" stop-color="rgb(102,0,255)"/><stop offset="0.208" stop-color="rgb(50,0,255)"/><stop offset="0.250" stop-color="rgb(0,45,255)"/><stop offset="0.292" stop-color="rgb(0,165,255)"/><stop offset="0.333" stop-color="rgb(0,255,193)"/><stop offset="0.375" stop-color="rgb(0,255,74)"/><stop offset="0.417" stop-color="rgb(0,255,0)"/><stop offset="0.458" stop-color="rgb(0,255,0)"/><stop offset="0.500" stop-color="rgb(0,255,0)"/><stop offset="0.542" stop-color="rgb(190,253,0)"/><stop offset="0.583" stop-color="rgb(255,201,0)"/><stop offset="0.625" stop-color="rgb(255,125,0)"/><stop offset="0.667" stop-color="rgb(255,53,0)"/><stop offset="0.708" stop-color="rgb(255,0,0)"/><stop offset="0.750" stop-color="rgb(255,0,0)"/><stop offset="0.792" stop-color="rgb(255,0,0)"/><stop offset="0.833" stop-color="rgb(255,0,0)"/><stop offset="0.875" stop-color="rgb(234,0,0)"/><stop offset="0.917" stop-color="rgb(113,9,0)"/><stop offset="0.958" stop-color="rgb(34,9,0)"/><stop offset="1.000" stop-color="rgb(11,6,0)"/></linearGradient></defs><rect x="190.0" y="130.0" width="540.0" height="54.0" rx="3" fill="url(#sa190130page)" stroke="#94A3B8" stroke-width="1.1"/><rect x="213.5" y="132" width="3.6" height="50" fill="#07090C"/><rect x="265.8" y="132" width="3.6" height="50" fill="#07090C"/><rect x="451.4" y="132" width="3.6" height="50" fill="#07090C"/><rect x="507.1" y="132" width="3.6" height="50" fill="#07090C"/><path d="M215.3 76.0L215.3 128.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 4"/><path d="M267.6 76.0L267.6 128.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 4"/><path d="M453.2 76.0L453.2 128.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 4"/><path d="M508.9 76.0L508.9 128.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 4"/><text x="176.0" y="44.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">gaz chaud</text><text x="176.0" y="64.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">émission</text><text x="176.0" y="154.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">gaz froid éclairé</text><text x="176.0" y="174.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">absorption</text><text x="206.9" y="206.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">400 nm</text><text x="375.6" y="206.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">500 nm</text><text x="544.4" y="206.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">600 nm</text><text x="713.1" y="206.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">700 nm</text></svg>

<p>L'atome excité réémet pourtant un photon peu après. Pourquoi la raie reste-t-elle sombre&nbsp;? Parce que ce photon repart dans n'importe quelle direction, et presque jamais dans celle du spectroscope.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 260" role="img" aria-label="Un gaz froid absorbe certains photons et les réémet dans toutes les directions : ils manquent dans la direction de départ" font-family="system-ui, sans-serif"><circle cx="60.0" cy="130.0" r="38" fill="#FDE68A" stroke="#64748B" stroke-width="1.1"/><text x="60.0" y="196.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">source blanche</text><rect x="280.0" y="40.0" width="180.0" height="170.0" rx="12" fill="#EEF2F7" stroke="#64748B" stroke-width="1.1"/><text x="370.0" y="30.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">gaz froid</text><g transform="translate(190.0 76.0) rotate(0.0)"><path d="M-60.0 0.0L-58.5 0.3L-57.0 1.0L-55.5 1.8L-54.0 2.4L-52.5 2.2L-51.0 1.1L-49.5 -0.7L-48.0 -2.8L-46.5 -4.6L-45.0 -5.7L-43.5 -5.4L-42.0 -3.8L-40.5 -1.1L-39.0 2.2L-37.5 5.2L-36.0 7.2L-34.5 7.7L-33.0 6.4L-31.5 3.6L-30.0 0.0L-28.5 -3.6L-27.0 -6.4L-25.5 -7.7L-24.0 -7.2L-22.5 -5.2L-21.0 -2.2L-19.5 1.1L-18.0 3.8L-16.5 5.4L-15.0 5.7L-13.5 4.6L-12.0 2.8L-10.5 0.7L-9.0 -1.1L-7.5 -2.2L-6.0 -2.4L-4.5 -1.8L-3.0 -1.0L-1.5 -0.3L0.0 -0.0" fill="none" stroke="#D63B3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><path d="M212.0 76.0L560.0 76.0" stroke="#D63B3B" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none" stroke-dasharray="3 7"/><g transform="translate(620.0 76.0) rotate(0.0)"><path d="M-60.0 0.0L-58.5 0.3L-57.0 1.0L-55.5 1.8L-54.0 2.4L-52.5 2.2L-51.0 1.1L-49.5 -0.7L-48.0 -2.8L-46.5 -4.6L-45.0 -5.7L-43.5 -5.4L-42.0 -3.8L-40.5 -1.1L-39.0 2.2L-37.5 5.2L-36.0 7.2L-34.5 7.7L-33.0 6.4L-31.5 3.6L-30.0 0.0L-28.5 -3.6L-27.0 -6.4L-25.5 -7.7L-24.0 -7.2L-22.5 -5.2L-21.0 -2.2L-19.5 1.1L-18.0 3.8L-16.5 5.4L-15.0 5.7L-13.5 4.6L-12.0 2.8L-10.5 0.7L-9.0 -1.1L-7.5 -2.2L-6.0 -2.4L-4.5 -1.8L-3.0 -1.0L-1.5 -0.3L0.0 -0.0" fill="none" stroke="#D63B3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#D63B3B"/></g><g transform="translate(190.0 110.0) rotate(0.0)"><path d="M-60.0 0.0L-58.5 0.4L-57.0 1.2L-55.5 1.8L-54.0 1.7L-52.5 0.5L-51.0 -1.5L-49.5 -3.6L-48.0 -4.7L-46.5 -4.1L-45.0 -1.7L-43.5 1.7L-42.0 5.0L-40.5 6.8L-39.0 6.2L-37.5 3.4L-36.0 -1.0L-34.5 -5.1L-33.0 -7.7L-31.5 -7.5L-30.0 -4.7L-28.5 -0.3L-27.0 4.2L-25.5 7.1L-24.0 7.5L-22.5 5.2L-21.0 1.3L-19.5 -2.7L-18.0 -5.5L-16.5 -6.1L-15.0 -4.6L-13.5 -1.8L-12.0 1.2L-10.5 3.1L-9.0 3.6L-7.5 2.7L-6.0 1.2L-4.5 -0.2L-3.0 -0.8L-1.5 -0.6L0.0 -0.0" fill="none" stroke="#C2900A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#C2900A"/></g><path d="M212.0 110.0L560.0 110.0" stroke="#C2900A" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none" stroke-dasharray="3 7"/><g transform="translate(620.0 110.0) rotate(0.0)"><path d="M-60.0 0.0L-58.5 0.4L-57.0 1.2L-55.5 1.8L-54.0 1.7L-52.5 0.5L-51.0 -1.5L-49.5 -3.6L-48.0 -4.7L-46.5 -4.1L-45.0 -1.7L-43.5 1.7L-42.0 5.0L-40.5 6.8L-39.0 6.2L-37.5 3.4L-36.0 -1.0L-34.5 -5.1L-33.0 -7.7L-31.5 -7.5L-30.0 -4.7L-28.5 -0.3L-27.0 4.2L-25.5 7.1L-24.0 7.5L-22.5 5.2L-21.0 1.3L-19.5 -2.7L-18.0 -5.5L-16.5 -6.1L-15.0 -4.6L-13.5 -1.8L-12.0 1.2L-10.5 3.1L-9.0 3.6L-7.5 2.7L-6.0 1.2L-4.5 -0.2L-3.0 -0.8L-1.5 -0.6L0.0 -0.0" fill="none" stroke="#C2900A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#C2900A"/></g><g transform="translate(190.0 144.0) rotate(0.0)"><path d="M-60.0 0.0L-58.5 0.4L-57.0 1.2L-55.5 1.5L-54.0 0.6L-52.5 -1.4L-51.0 -3.4L-49.5 -3.9L-48.0 -2.3L-46.5 1.1L-45.0 4.6L-43.5 6.1L-42.0 4.4L-40.5 0.2L-39.0 -4.5L-37.5 -7.3L-36.0 -6.4L-34.5 -2.2L-33.0 3.4L-31.5 7.3L-30.0 7.6L-28.5 4.1L-27.0 -1.5L-25.5 -6.1L-24.0 -7.6L-22.5 -5.2L-21.0 -0.4L-19.5 4.2L-18.0 6.4L-16.5 5.2L-15.0 1.7L-13.5 -2.1L-12.0 -4.3L-10.5 -4.0L-9.0 -1.9L-7.5 0.5L-6.0 1.9L-4.5 1.9L-3.0 0.9L-1.5 0.1L0.0 -0.0" fill="none" stroke="#12A327" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#12A327"/></g><path d="M212.0 144.0L350.0 144.0" stroke="#12A327" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none" stroke-dasharray="3 7"/><circle cx="370.0" cy="144.0" r="13" fill="#fff" stroke="#64748B" stroke-width="1.32"/><circle cx="370.0" cy="144.0" r="3" fill="#D63B3B" stroke="none" stroke-width="1"/><g transform="translate(424.0 94.0) rotate(-48.0)"><path d="M-38.0 0.0L-37.0 0.3L-36.1 0.8L-35.1 1.4L-34.2 1.4L-33.3 0.7L-32.3 -0.7L-31.4 -2.3L-30.4 -3.5L-29.4 -3.6L-28.5 -2.5L-27.5 -0.3L-26.6 2.3L-25.6 4.5L-24.7 5.3L-23.8 4.5L-22.8 2.1L-21.9 -1.1L-20.9 -4.1L-19.9 -5.8L-19.0 -5.7L-18.1 -3.8L-17.1 -0.7L-16.2 2.5L-15.2 4.8L-14.3 5.5L-13.3 4.5L-12.3 2.2L-11.4 -0.6L-10.4 -2.9L-9.5 -4.0L-8.6 -3.8L-7.6 -2.4L-6.7 -0.6L-5.7 1.0L-4.8 1.9L-3.8 1.9L-2.9 1.2L-1.9 0.5L-1.0 -0.0L0.0 -0.0" fill="none" stroke="#12A327" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#12A327"/></g><g transform="translate(330.0 194.0) rotate(130.0)"><path d="M-38.0 0.0L-37.0 0.3L-36.1 0.8L-35.1 1.4L-34.2 1.4L-33.3 0.7L-32.3 -0.7L-31.4 -2.3L-30.4 -3.5L-29.4 -3.6L-28.5 -2.5L-27.5 -0.3L-26.6 2.3L-25.6 4.5L-24.7 5.3L-23.8 4.5L-22.8 2.1L-21.9 -1.1L-20.9 -4.1L-19.9 -5.8L-19.0 -5.7L-18.1 -3.8L-17.1 -0.7L-16.2 2.5L-15.2 4.8L-14.3 5.5L-13.3 4.5L-12.3 2.2L-11.4 -0.6L-10.4 -2.9L-9.5 -4.0L-8.6 -3.8L-7.6 -2.4L-6.7 -0.6L-5.7 1.0L-4.8 1.9L-3.8 1.9L-2.9 1.2L-1.9 0.5L-1.0 -0.0L0.0 -0.0" fill="none" stroke="#12A327" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#12A327"/></g><g transform="translate(402.0 200.0) rotate(60.0)"><path d="M-38.0 0.0L-37.0 0.3L-36.1 0.8L-35.1 1.4L-34.2 1.4L-33.3 0.7L-32.3 -0.7L-31.4 -2.3L-30.4 -3.5L-29.4 -3.6L-28.5 -2.5L-27.5 -0.3L-26.6 2.3L-25.6 4.5L-24.7 5.3L-23.8 4.5L-22.8 2.1L-21.9 -1.1L-20.9 -4.1L-19.9 -5.8L-19.0 -5.7L-18.1 -3.8L-17.1 -0.7L-16.2 2.5L-15.2 4.8L-14.3 5.5L-13.3 4.5L-12.3 2.2L-11.4 -0.6L-10.4 -2.9L-9.5 -4.0L-8.6 -3.8L-7.6 -2.4L-6.7 -0.6L-5.7 1.0L-4.8 1.9L-3.8 1.9L-2.9 1.2L-1.9 0.5L-1.0 -0.0L0.0 -0.0" fill="none" stroke="#12A327" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#12A327"/></g><g transform="translate(190.0 178.0) rotate(0.0)"><path d="M-60.0 0.0L-58.5 0.5L-57.0 1.2L-55.5 0.9L-54.0 -0.9L-52.5 -2.9L-51.0 -3.1L-49.5 -0.5L-48.0 3.2L-46.5 5.2L-45.0 3.3L-43.5 -1.5L-42.0 -5.9L-40.5 -6.2L-39.0 -1.8L-37.5 4.3L-36.0 7.6L-34.5 5.3L-33.0 -1.0L-31.5 -6.7L-30.0 -7.6L-28.5 -2.9L-27.0 3.8L-25.5 7.6L-24.0 5.9L-22.5 0.0L-21.0 -5.5L-19.5 -6.7L-18.0 -3.1L-16.5 2.2L-15.0 5.4L-13.5 4.4L-12.0 0.6L-10.5 -2.9L-9.0 -3.6L-7.5 -1.8L-6.0 0.6L-4.5 1.7L-3.0 1.1L-1.5 0.2L0.0 -0.0" fill="none" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#1F78C8"/></g><path d="M212.0 178.0L560.0 178.0" stroke="#1F78C8" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none" stroke-dasharray="3 7"/><g transform="translate(620.0 178.0) rotate(0.0)"><path d="M-60.0 0.0L-58.5 0.5L-57.0 1.2L-55.5 0.9L-54.0 -0.9L-52.5 -2.9L-51.0 -3.1L-49.5 -0.5L-48.0 3.2L-46.5 5.2L-45.0 3.3L-43.5 -1.5L-42.0 -5.9L-40.5 -6.2L-39.0 -1.8L-37.5 4.3L-36.0 7.6L-34.5 5.3L-33.0 -1.0L-31.5 -6.7L-30.0 -7.6L-28.5 -2.9L-27.0 3.8L-25.5 7.6L-24.0 5.9L-22.5 0.0L-21.0 -5.5L-19.5 -6.7L-18.0 -3.1L-16.5 2.2L-15.0 5.4L-13.5 4.4L-12.0 0.6L-10.5 -2.9L-9.0 -3.6L-7.5 -1.8L-6.0 0.6L-4.5 1.7L-3.0 1.1L-1.5 0.2L0.0 -0.0" fill="none" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="#1F78C8"/></g><path d="M576.0 144.0L612.0 144.0" stroke="#12A327" stroke-width="2" stroke-linecap="round" fill="none" stroke-dasharray="2 6"/><text x="650.0" y="140.0" font-size="15" fill="#12A327" text-anchor="start" font-weight="400">manque</text><text x="650.0" y="158.0" font-size="15" fill="#12A327" text-anchor="start" font-weight="400">ici</text><text x="600.0" y="244.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">vers le spectroscope</text></svg>

<p>L'atmosphère du Soleil laisse ainsi des milliers de raies sombres dans la lumière qui la traverse.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="Spectre de la lumière du Soleil, avec ses principales raies sombres et les éléments qui les produisent" font-family="system-ui, sans-serif"><defs><linearGradient id="sopage"><stop offset="0.000" stop-color="rgb(0,2,29)"/><stop offset="0.042" stop-color="rgb(11,0,90)"/><stop offset="0.083" stop-color="rgb(134,0,255)"/><stop offset="0.125" stop-color="rgb(103,0,255)"/><stop offset="0.167" stop-color="rgb(106,0,255)"/><stop offset="0.208" stop-color="rgb(75,0,255)"/><stop offset="0.250" stop-color="rgb(0,0,255)"/><stop offset="0.292" stop-color="rgb(0,132,255)"/><stop offset="0.333" stop-color="rgb(0,255,230)"/><stop offset="0.375" stop-color="rgb(0,255,101)"/><stop offset="0.417" stop-color="rgb(0,255,0)"/><stop offset="0.458" stop-color="rgb(0,255,0)"/><stop offset="0.500" stop-color="rgb(0,255,0)"/><stop offset="0.542" stop-color="rgb(168,255,0)"/><stop offset="0.583" stop-color="rgb(255,216,0)"/><stop offset="0.625" stop-color="rgb(255,135,0)"/><stop offset="0.667" stop-color="rgb(255,64,0)"/><stop offset="0.708" stop-color="rgb(255,0,0)"/><stop offset="0.750" stop-color="rgb(255,0,0)"/><stop offset="0.792" stop-color="rgb(255,0,0)"/><stop offset="0.833" stop-color="rgb(255,0,0)"/><stop offset="0.875" stop-color="rgb(241,0,0)"/><stop offset="0.917" stop-color="rgb(116,8,0)"/><stop offset="0.958" stop-color="rgb(35,9,0)"/><stop offset="1.000" stop-color="rgb(11,6,0)"/></linearGradient></defs><rect x="30.0" y="80.0" width="700.0" height="86.0" rx="3" fill="url(#sopage)" stroke="#94A3B8" stroke-width="1.1"/><rect x="46.8" y="82" width="2.6" height="82" fill="#07090C"/><path d="M48.1 76.0L48.1 62.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="48.1" y="54.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">Ca</text><rect x="54.1" y="82" width="2.6" height="82" fill="#07090C"/><rect x="127.3" y="82" width="2.6" height="82" fill="#07090C"/><path d="M128.6 76.0L128.6 62.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="128.6" y="54.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">Fe</text><rect x="246.5" y="82" width="2.6" height="82" fill="#07090C"/><path d="M247.8 76.0L247.8 62.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="247.8" y="54.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><rect x="314.1" y="82" width="2.6" height="82" fill="#07090C"/><path d="M315.4 76.0L315.4 62.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="307.4" y="54.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">Mg</text><rect x="334.5" y="82" width="2.6" height="82" fill="#07090C"/><path d="M335.8 76.0L335.8 62.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="347.8" y="54.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">Fe</text><rect x="468.7" y="82" width="2.6" height="82" fill="#07090C"/><path d="M470.0 76.0L470.0 62.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="470.0" y="54.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">Na</text><rect x="613.0" y="82" width="2.6" height="82" fill="#07090C"/><path d="M614.3 76.0L614.3 62.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="614.3" y="54.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><rect x="679.2" y="82" width="2.6" height="82" fill="#07090C"/><path d="M680.5 76.0L680.5 62.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="680.5" y="54.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">O₂</text><path d="M62.3 166.0L62.3 174.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="62.3" y="192.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">400</text><path d="M170.0 166.0L170.0 174.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="170.0" y="192.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">450</text><path d="M277.7 166.0L277.7 174.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="277.7" y="192.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">500</text><path d="M385.4 166.0L385.4 174.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="385.4" y="192.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">550</text><path d="M493.1 166.0L493.1 174.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="493.1" y="192.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">600</text><path d="M600.8 166.0L600.8 174.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="600.8" y="192.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">650</text><path d="M708.5 166.0L708.5 174.0" stroke="#1E293B" stroke-width="1.32" stroke-linecap="round" fill="none"/><text x="708.5" y="192.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">700</text><text x="380.0" y="216.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">longueur d’onde (nm)</text><text x="730.0" y="26.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">O₂ : dans l’atmosphère terrestre</text></svg>

<p>Chaque élément présent là-haut y a laissé sa signature. L'atmosphère terrestre ajoute la sienne. Voir <a href="../../../2nde/cours/lumiere/">Lumière</a> pour déchiffrer le spectre du Soleil.</p>

## Onde ou grains ? {.nt-h2}

<p>Reprenons les deux fentes, avec une lumière si faible que les photons passent un par un. Un photon seul ne peut rien croiser en route. Verra-t-on encore des franges&nbsp;?</p>

<div class="nt-lab" id="lab-grains">
<p class="nt-tag"><i class="fa-solid fa-braille"></i>Animation</p>
<p class="nt-lab-title">Les deux fentes, photon par photon</p>
<div class="le-w"></div>
</div>

<p>Chaque photon laisse un seul point, comme une bille. Mais les points se répartissent selon des franges, comme une onde. Le point d'arrivée d'un photon est imprévisible. La répartition d'un grand nombre de photons, elle, se calcule avec l'onde.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="La lumière se propage comme une onde et s’échange par grains" font-family="system-ui, sans-serif"><g transform="translate(50 118) rotate(-90) scale(1)"><path d="M-13 0H13L24 26H-24Z" fill="#64748B" stroke="#334155" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><rect x="-7.0" y="-16.0" width="14.0" height="16.0" rx="3" fill="#94A3B8" stroke="#334155" stroke-width="1.1"/><rect x="-22.0" y="26.0" width="44.0" height="7.0" rx="3" fill="#C2900A" stroke="#334155" stroke-width="1.1"/></g><path d="M150.0 142.1A74 74 0 0 0 150.0 93.9" fill="none" stroke="#C2900A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M182.1 153.2A108 108 0 0 0 182.1 82.8" fill="none" stroke="#C2900A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M214.3 164.2A142 142 0 0 0 214.3 71.8" fill="none" stroke="#C2900A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M246.4 175.3A176 176 0 0 0 246.4 60.7" fill="none" stroke="#C2900A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M278.6 186.4A210 210 0 0 0 278.6 49.6" fill="none" stroke="#C2900A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M310.7 197.4A244 244 0 0 0 310.7 38.6" fill="none" stroke="#C2900A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M342.9 208.5A278 278 0 0 0 342.9 27.5" fill="none" stroke="#C2900A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M375.0 219.6A312 312 0 0 0 375.0 16.4" fill="none" stroke="#C2900A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="540.0" y="24.0" width="14.0" height="190.0" rx="2" fill="#A3AFBD" stroke="#64748B" stroke-width="1.1"/><circle cx="547.0" cy="76.1" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="125.1" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="97.2" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="134.6" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="138.1" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="48.5" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="40.1" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="172.0" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="79.5" r="3.4" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="547.0" cy="118.0" r="6" fill="#D63B3B" stroke="#fff" stroke-width="1.54"/><path d="M560 118L584 118M558 108L574 92M558 128L574 144" fill="none" stroke="#D63B3B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="290.0" y="242.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">elle voyage comme une onde</text><text x="600.0" y="112.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">elle agit</text><text x="600.0" y="134.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">grain par grain</text></svg>

<div class="nt-scroll"><table class="av-t sy-tt ph-t">
<tbody>
<tr><th>On observe…</th><th>Modèle à utiliser</th><th>Relation</th></tr>
<tr><td>franges, irisations, propagation</td><td><span class="imp nt-hole">ondulatoire</span></td><td>$\lambda = \dfrac{c}{\nu}$</td></tr>
<tr><td>effet photoélectrique, absorption, émission</td><td><span class="imp nt-hole">particulaire</span></td><td>$E = h\nu$</td></tr>
</tbody></table></div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La lumière n'est ni une onde ni une pluie de billes. On utilise deux modèles&nbsp;: c'est la <b>dualité onde-particule</b>. La relation $E = h\nu$ les relie, avec d'un côté <span class="imp nt-hole">l'énergie d'un grain</span>, de l'autre <span class="imp nt-hole">la fréquence d'une onde</span>.</p>
</div>

## Exercices {.nt-h2}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: ranger les ondes</p>
<ol class="le-num">
<li>Un appareil d'IRM utilise des ondes de fréquence $\pu{64 MHz}$. Calculer leur longueur d'onde et donner leur domaine.</li>
<li>Un four chauffe les aliments avec des ondes de fréquence $\pu{2,45 GHz}$. Mêmes questions.</li>
<li>Un scanner émet un rayonnement de longueur d'onde $\pu{2,0E-11 m}$. Calculer sa fréquence et donner son domaine.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Radio, micro-ondes, rayons X</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$\lambda = \dfrac{\pu{3,00E8}}{\pu{64E6}} = \pu{4,7 m}$&nbsp;: ondes radio.</li>
<li>$\lambda = \dfrac{\pu{3,00E8}}{\pu{2,45E9}} = \pu{0,122 m}$, soit $\pu{12,2 cm}$&nbsp;: micro-ondes.</li>
<li>$\nu = \dfrac{c}{\lambda} = \dfrac{\pu{3,00E8}}{\pu{2,0E-11}} = \pu{1,5E19 Hz}$&nbsp;: rayons X.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: compter les photons</p>
<p>Un pointeur laser vert, $\lambda = \pu{532 nm}$, émet une puissance lumineuse de $\pu{1,0 mW}$.</p>
<ol class="le-num">
<li>Calculer l'énergie d'un photon.</li>
<li>Combien de photons le laser émet-il chaque seconde&nbsp;?</li>
<li>Une étoile à peine visible à l'œil nu envoie environ $\pu{4E-15 W}$ dans la pupille. En prenant $\pu{3,6E-19 J}$ par photon, combien de photons l'œil reçoit-il par seconde&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Des millions de milliards, ou dix mille</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$E = \dfrac{hc}{\lambda} = \dfrac{\pu{6,63E-34} \times \pu{3,00E8}}{\pu{532E-9}} = \pu{3,74E-19 J}$.</li>
<li>En une seconde, le laser émet $\pu{1,0E-3 J}$. Cela fait $\dfrac{\pu{1,0E-3}}{\pu{3,74E-19}} = \pu{2,7E15}$ photons.</li>
<li>$\dfrac{\pu{4E-15}}{\pu{3,6E-19}} \approx \pu{1E4}$&nbsp;: une dizaine de milliers de photons par seconde.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: le wifi casse-t-il des molécules ?</p>
<p>Rompre une liaison entre deux atomes de carbone demande environ $\pu{3,6 eV}$. Une borne wifi émet des ondes de fréquence $\pu{5,0 GHz}$.</p>
<ol class="le-num">
<li>Calculer, en électronvolts, l'énergie d'un photon émis par la borne.</li>
<li>Combien de ces photons faudrait-il réunir pour rompre une liaison&nbsp;?</li>
<li>Même question avec un ultraviolet de longueur d'onde $\pu{300 nm}$. Conclure.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Il en faudrait 170 000 à la fois</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$E = h\nu = \pu{6,63E-34} \times \pu{5,0E9} = \pu{3,3E-24 J}$, soit $\pu{2,1E-5 eV}$.</li>
<li>$\dfrac{\pu{3,6}}{\pu{2,1E-5}} \approx \pu{1,7E5}$ photons, absorbés au même instant par la même liaison&nbsp;: cela n'arrive pas. Une onde wifi intense peut chauffer, comme un four à micro-ondes, mais pas rompre des liaisons une à une.</li>
<li>$E = \dfrac{hc}{\lambda} = \pu{6,63E-19 J} = \pu{4,1 eV}$. Un seul photon suffit&nbsp;: cet ultraviolet peut abîmer les molécules de la peau.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 4&nbsp;: la flamme rouge du lithium</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 260" role="img" aria-label="Diagramme simplifié du lithium : −5,39 ; −3,54 ; −2,02 ; −1,56 eV et 0" font-family="system-ui, sans-serif"><path d="M300.0 246.0L300.0 23.0" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M300.0 16.0L304.4 24.7L295.6 24.7Z" fill="#64748B"/><text x="308.0" y="24.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">E (eV)</text><path d="M300.0 36.0L480.0 36.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none" stroke-dasharray="6 5"/><text x="290.0" y="41.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">0</text><text x="492.0" y="41.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">ionisation</text><path d="M300.0 97.0L480.0 97.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="290.0" y="102.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">−1,56</text><path d="M300.0 117.0L480.0 117.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="290.0" y="122.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">−2,02</text><path d="M300.0 176.0L480.0 176.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="290.0" y="181.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">−3,54</text><path d="M300.0 236.0L480.0 236.0" stroke="#0E9F6E" stroke-width="2.6" stroke-linecap="round" fill="none"/><text x="290.0" y="241.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">−5,39</text><text x="492.0" y="241.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">état fondamental</text></svg>
<p>Le lithium colore les flammes en rouge. Son spectre d'émission contient une raie intense à $\pu{671 nm}$. On donne un diagramme simplifié de ses niveaux d'énergie.</p>
<ol class="le-num">
<li>Calculer, en électronvolts, l'énergie d'un photon de cette raie.</li>
<li>À quelle transition correspond-elle&nbsp;?</li>
<li>Un atome de lithium dans son état fondamental peut-il absorber un photon de $\pu{2,50 eV}$&nbsp;?</li>
<li>Quelle longueur d'onde maximale permet d'ioniser cet atome&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Une seule marche</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$E = \dfrac{hc}{\lambda} = \dfrac{\pu{6,63E-34} \times \pu{3,00E8}}{\pu{671E-9}} = \pu{2,96E-19 J}$, soit $\pu{1,85 eV}$.</li>
<li>$\pu{-3,54} - (\pu{-5,39}) = \pu{1,85 eV}$&nbsp;: l'atome passe du premier état excité à l'état fondamental.</li>
<li>Il arriverait à $\pu{-5,39} + \pu{2,50} = \pu{-2,89 eV}$. Aucun niveau n'a cette énergie&nbsp;: le photon n'est pas absorbé.</li>
<li>Il faut au moins $\pu{5,39 eV} = \pu{8,62E-19 J}$, donc $\lambda \leqslant \dfrac{hc}{E} = \pu{2,31E-7 m}$, soit $\pu{231 nm}$, dans l'ultraviolet.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 5&nbsp;: les couleurs d'une aurore</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 230" role="img" aria-label="Diagramme simplifié de l’oxygène : 0 ; 1,97 et 4,19 eV" font-family="system-ui, sans-serif"><path d="M300.0 216.0L300.0 23.0" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M300.0 16.0L304.4 24.7L295.6 24.7Z" fill="#64748B"/><text x="308.0" y="24.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">E (eV)</text><path d="M300.0 44.0L480.0 44.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="290.0" y="49.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">4,19</text><text x="492.0" y="49.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">deuxième état excité</text><path d="M300.0 128.0L480.0 128.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="290.0" y="133.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">1,97</text><text x="492.0" y="133.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">premier état excité</text><path d="M300.0 200.0L480.0 200.0" stroke="#0E9F6E" stroke-width="2.6" stroke-linecap="round" fill="none"/><text x="290.0" y="205.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">0</text><text x="492.0" y="205.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">état fondamental</text></svg>
<p>Dans les aurores polaires, des particules venues du Soleil excitent les atomes d'oxygène de la haute atmosphère. On donne un diagramme simplifié, où l'énergie de l'état fondamental est prise égale à zéro.</p>
<ol class="le-num">
<li>Combien de transitions vers le bas sont possibles entre ces trois niveaux&nbsp;?</li>
<li>Calculer leurs longueurs d'onde.</li>
<li>Quelles sont les deux couleurs visibles de l'aurore&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Du vert et du rouge</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Trois&nbsp;: du deuxième état excité au premier, du premier au fondamental, et du deuxième au fondamental.</li>
<li>$\pu{4,19} - \pu{1,97} = \pu{2,22 eV} = \pu{3,55E-19 J}$, donc $\lambda = \pu{560 nm}$. De même, $\pu{1,97 eV}$ donne $\pu{631 nm}$ et $\pu{4,19 eV}$ donne $\pu{297 nm}$.</li>
<li>Le vert, à $\pu{560 nm}$, et le rouge, à $\pu{631 nm}$. La troisième raie est dans l'ultraviolet.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 6&nbsp;: dans un tube fluorescent</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Diagramme simplifié du mercure : −10,44 ; −5,55 ; −4,98 ; −2,71 eV" font-family="system-ui, sans-serif"><path d="M300.0 236.0L300.0 23.0" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M300.0 16.0L304.4 24.7L295.6 24.7Z" fill="#64748B"/><text x="308.0" y="24.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">E (eV)</text><path d="M300.0 40.0L480.0 40.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="290.0" y="45.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">−2,71</text><path d="M300.0 104.0L480.0 104.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="290.0" y="109.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">−4,98</text><path d="M300.0 126.0L480.0 126.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="290.0" y="131.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">−5,55</text><path d="M300.0 222.0L480.0 222.0" stroke="#0E9F6E" stroke-width="2.6" stroke-linecap="round" fill="none"/><text x="290.0" y="227.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">−10,44</text><text x="492.0" y="227.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">état fondamental</text></svg>
<p>Un tube d'éclairage contient de la vapeur de mercure. L'essentiel de la lumière du gaz vient de la transition entre les niveaux $\pu{-5,55 eV}$ et $\pu{-10,44 eV}$. Une poudre blanche recouvre l'intérieur du verre.</p>
<ol class="le-num">
<li>Calculer la longueur d'onde émise. Est-elle visible&nbsp;?</li>
<li>La poudre absorbe ces photons et réémet de la lumière visible. On suppose qu'un photon absorbé donne un photon à $\pu{550 nm}$. Quelle énergie, en électronvolts, n'est pas réémise&nbsp;?</li>
<li>Que devient cette énergie&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">L'ultraviolet transformé en lumière</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$|\Delta E| = \pu{4,89 eV} = \pu{7,82E-19 J}$, donc $\lambda = \dfrac{hc}{|\Delta E|} = \pu{2,54E-7 m}$, soit $\pu{254 nm}$&nbsp;: de l'ultraviolet, invisible.</li>
<li>Un photon à $\pu{550 nm}$ a une énergie de $\pu{3,62E-19 J}$, soit $\pu{2,26 eV}$. Il manque $\pu{4,89} - \pu{2,26} = \pu{2,63 eV}$, plus de la moitié.</li>
<li>Elle chauffe la poudre et le tube.</li>
</ol>
</div>
</details>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-graduation-cap"></i>Quiz</p>
<p class="nt-lab-title">Huit questions pour faire le point</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q"></p>
<div class="nt-ql-btns"></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="next">Question suivante</button></div>
</div>

<script>
(function () {
  'use strict';
  /* =================== utilitaires communs =================== */
  var INK = '#1E293B', BLUE = '#2A6BC4', BLUE_LT = '#458EEC', NAVY = '#12305A', SKY = '#0284C7', AMBER = '#D97706', EMER = '#059669', ROSE = '#E11D48', SLATE = '#475569', MUTED = '#94A3B8', GRID = '#E2E8F0', GRID2 = '#CBD5E1';
  var FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }
  function grp(s) {   /* espaces fines entre groupes de trois chiffres, de part et d'autre de la virgule */
    var p = s.split('.'), neg = p[0].charAt(0) === '-'; if (neg) { p[0] = p[0].slice(1); }
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');
    if (p[1]) { p[1] = p[1].replace(/(\d{3})(?=\d)/g, '$1\u202F'); }
    return (neg ? '\u2212' : '') + p.join(',');
  }
  function fmt(x, d) { return grp(x.toFixed(d === undefined ? 0 : d)); }
  function sig(x, n) {   /* n chiffres significatifs */
    if (x === 0) { return '0'; }
    var e = Math.floor(Math.log10(Math.abs(x))), d = Math.max(0, n - 1 - e);
    return grp(Number(x.toPrecision(n)).toFixed(d));
  }
  function num(s) {
    s = String(s).trim().replace(/[\s\u202F\u00A0]/g, '').replace(',', '.');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) { return NaN; }
    return parseFloat(s);
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* un curseur envoie des dizaines de changements : on ne compose que la dernière version de chaque bloc,
     un bloc à la fois, et seulement après la première passe de MathJax sur la page */
  var aComposer = [], minuteur = null, enCours = false;
  function typeset(el) {
    if (aComposer.indexOf(el) < 0) aComposer.push(el);
    if (!minuteur) minuteur = setTimeout(composer, 60);
  }
  function composer() {
    var M = window.MathJax, blocs;
    minuteur = null;
    if (enCours) return;
    if (!M || !M.startup || !M.startup.promise || !M.typesetPromise) { minuteur = setTimeout(composer, 250); return; }
    blocs = aComposer; aComposer = []; enCours = true;
    M.startup.promise.then(function () { M.typesetClear(blocs); return M.typesetPromise(blocs); })
      .catch(function (e) { console.error(e); })
      .then(function () { enCours = false; if (aComposer.length && !minuteur) minuteur = setTimeout(composer, 0); });
  }
  function Canvas(cv, hFn, draw) {   /* canevas à la résolution de l'écran, redessiné au redimensionnement */
    var o = { cv: cv, W: 0, H: 0, ctx: null };
    o.size = function () {
      var dpr = window.devicePixelRatio || 1, W = cv.clientWidth || (cv.parentNode && cv.parentNode.clientWidth) || 600;
      var H = hFn(W); cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      o.W = W; o.H = H; o.ctx = cv.getContext('2d'); o.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(o);
    };
    var to; window.addEventListener('resize', function () { clearTimeout(to); to = setTimeout(o.size, 80); });
    o.size(); return o;
  }
  function Loop(el, step) {   /* boucle d'animation, suspendue quand l'élément est hors écran ; step(dt) renvoie false pour s'arrêter */
    var vis = true, on = false, want = false, last = 0;
    function frame(t) {
      if (!on) { return; }
      if (!vis) { on = false; return; }
      var dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t;
      if (step(dt) === false) { on = false; want = false; return; }
      requestAnimationFrame(frame);
    }
    function kick() { want = true; if (on) { return; } on = true; last = 0; requestAnimationFrame(frame); }
    if ('IntersectionObserver' in window) { new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (vis && want) { kick(); } }).observe(el); }
    return { kick: kick, stop: function () { want = false; on = false; } };
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function pill(ctx, s, x, y, o) {   /* étiquette sur pastille de fond */
    o = o || {}; var sz = o.size || 12; ctx.save(); ctx.font = (o.italic ? 'italic ' : '') + sz + 'px ' + (o.serif ? 'Georgia, serif' : FONT);
    var w = ctx.measureText(s).width + 12, h = sz + 8, x0 = o.align === 'left' ? x : (o.align === 'right' ? x - w : x - w / 2);
    rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || 'rgba(255,255,255,0.93)'; ctx.fill();
    if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.fillStyle = o.col || INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x0 + w / 2, y + 0.5); ctx.restore(); return w;
  }
  function txt(ctx, s, x, y, o) {
    o = o || {}; ctx.save(); ctx.font = (o.italic ? 'italic ' : '') + (o.size || 12) + 'px ' + (o.serif ? 'Georgia, serif' : FONT);
    ctx.fillStyle = o.col || INK; ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function arrow(ctx, x1, y1, x2, y2, col, both, L) {   /* flèche fine, éventuellement double */
    L = L || 7; var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x1 + (both ? ux * L * 0.8 : 0), y1 + (both ? uy * L * 0.8 : 0)); ctx.lineTo(x2 - ux * L * 0.8, y2 - uy * L * 0.8); ctx.stroke();
    function hd(x, y, a, b) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - a * L - b * 3.2, y - b * L + a * 3.2); ctx.lineTo(x - a * L + b * 3.2, y - b * L - a * 3.2); ctx.closePath(); ctx.fill(); }
    hd(x2, y2, ux, uy); if (both) { hd(x1, y1, -ux, -uy); }
    ctx.restore();
  }
  /* série de questions : numéro, pastilles de progression, score, bilan */
  function Serie(root, N, api) {
    var prog = $(root, '.nt-prog'), num0 = $(root, '.nt-qnum'), sc = $(root, '.out-score'), next = $(root, '[data-act="next"]'), msg = $(root, '.nt-msg');
    var S = { k: 0, res: [], good: 0, fini: false, answered: false, N: N };
    S.progres = function () {
      var h = ''; for (var i = 0; i < N; i++) { h += '<i class="' + (S.res[i] === true ? 'ok' : (S.res[i] === false ? 'ko' : '')) + (i === S.k && !S.fini ? ' cur' : '') + '"></i>'; }
      prog.innerHTML = h; num0.textContent = S.fini ? 'Bilan' : 'Question ' + (S.k + 1) + ' sur ' + N;
    };
    S.answer = function (ok, html, pre) {
      S.answered = true; S.res[S.k] = ok; if (ok) { S.good++; }
      msg.className = 'nt-msg nt-fb ' + (ok ? 'ok' : 'ko'); msg.innerHTML = (pre || (ok ? '<b>Bravo&nbsp;!</b> ' : '<b>Pas tout à fait.</b> ')) + html; typeset(msg);
      sc.textContent = S.good + ' / ' + (S.k + 1); S.progres(); next.disabled = false; next.textContent = S.k === N - 1 ? 'Voir le bilan' : 'Question suivante';
    };
    S.go = function () { S.answered = false; msg.className = 'nt-msg'; msg.innerHTML = ''; next.disabled = true; next.textContent = S.k === N - 1 ? 'Voir le bilan' : 'Question suivante'; api.show(S.k); S.progres(); };
    S.start = function () { S.k = 0; S.res = []; S.good = 0; S.fini = false; sc.textContent = '0 / 0'; if (api.init) { api.init(); } S.go(); };
    S.say = function (html) { msg.className = 'nt-msg'; msg.innerHTML = html; };
    next.addEventListener('click', function () {
      if (S.fini) { S.start(); return; }
      if (!S.answered) { return; }
      if (S.k < N - 1) { S.k++; S.go(); }
      else {
        S.fini = true; S.progres(); msg.className = 'nt-msg'; msg.innerHTML = '';
        var r = S.good / N;
        api.bilan(S.good, r >= 0.85 ? 'Excellent&nbsp;: c\u2019est maîtrisé&nbsp;!' : (r >= 0.5 ? 'Bien. Relisez les corrections des questions manquées, puis recommencez avec de nouvelles valeurs.' : 'Relisez le cours, puis recommencez&nbsp;: les valeurs changent à chaque fois.'));
        next.textContent = 'Recommencer'; next.disabled = false;
      }
    });
    return S;
  }
  function vec(ctx, x1, y1, x2, y2, col, w, L) {   /* flèche de vecteur, tête pleine */
    var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy); if (d < 0.5) { return; }
    L = Math.min(L || 11, d * 0.6); var ux = dx / d, uy = dy / d, W2 = L * 0.45;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * L * 0.8, y2 - uy * L * 0.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * L - uy * W2, y2 - uy * L + ux * W2); ctx.lineTo(x2 - ux * L + uy * W2, y2 - uy * L - ux * W2); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function Prediction(root, avant, question, choix, bon, quand) {   /* « prédire avant d'observer » : boutons de choix, puis bilan après l'observation */
    var d = document.createElement('div'), P = { choix: -1 }; d.className = 'nt-predi';
    d.innerHTML = '<p><i class="fa-solid fa-lightbulb"></i>&nbsp; Avant d\u2019observer, faites une prédiction&nbsp;: ' + question + '</p><div class="nt-btns"></div>';
    var bx = d.querySelector('.nt-btns');
    choix.forEach(function (c, i) { var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-btn'; b.textContent = c; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { if (P.choix >= 0) { return; } P.choix = i; $$(bx, 'button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); x.disabled = x !== b; }); d.classList.add('fait'); if (quand) { quand(i); } }); bx.appendChild(b); });   /* une seule prédiction, définitive */
    avant.parentNode.insertBefore(d, avant);
    P.el = d;
    var res = document.createElement('div'); res.className = 'nt-predi-res'; res.hidden = true; var m = root.querySelector('.nt-msg'); m.parentNode.insertBefore(res, m.nextSibling);   /* verdict, séparé de l'explication et placé dessous */
    P.montrer = function () { if (P.choix < 0 || P.vu) { return; } P.vu = true; var ok = P.choix === bon; res.className = 'nt-predi-res ' + (ok ? 'ok' : 'ko'); res.innerHTML = '<i class="fa-solid fa-' + (ok ? 'circle-check' : 'circle-xmark') + '"></i><div><b>' + (ok ? 'Prédiction confirmée&nbsp;!' : 'Prédiction infirmée') + '</b><span>Vous aviez prédit&nbsp;: «&nbsp;' + choix[P.choix] + '&nbsp;»' + (ok ? '' : '. La bonne réponse&nbsp;: «&nbsp;' + choix[bon] + '&nbsp;».') + '</span></div>'; res.hidden = false; };
    P.cacher = function () {};   /* le verdict, une fois donné, reste affiché */
    P.bilan = function () { if (P.choix < 0) { return ''; } return P.choix === bon ? '<b>Votre prédiction («&nbsp;' + choix[P.choix] + '&nbsp;») était juste&nbsp;!</b>' : '<b>Vous aviez prédit «&nbsp;' + choix[P.choix] + '&nbsp;»</b>&nbsp;: ce n\u2019est pas ce qu\u2019on observe.'; };
    return P;
  }
  /* =================== quiz à choix =================== */
  function Quiz(root, BANQUE, nb, fabrique) {
    var qEl = $(root, '.nt-ql-q'), bx = $(root, '.nt-ql-btns'), Q = [];
    var S = Serie(root, nb, {
      init: function () { Q = fabrique ? fabrique() : shuffle(BANQUE.slice()).slice(0, nb); },
      show: function (k) {
        var q = Q[k], ordre = q[3] ? q[1].map(function (_, i) { return i; }) : shuffle(q[1].map(function (_, i) { return i; })); qEl.innerHTML = q[0]; bx.innerHTML = ''; bx.hidden = false;
        ordre.forEach(function (i) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-btn nt-choix'; b.innerHTML = q[1][i]; b.setAttribute('data-i', i);
          b.addEventListener('click', function () {
            if (S.answered) { return; } var ok = i === (q[4] || 0);
            b.classList.add(ok ? 'nt-choix-ok' : 'nt-choix-ko'); if (!ok) { $(bx, '[data-i="' + (q[4] || 0) + '"]').classList.add('nt-choix-ok'); }
            S.answer(ok, q[2], ok ? null : '<b>Non.</b> ');
          });
          bx.appendChild(b);
        });
        typeset(qEl); typeset(bx);   /* les réponses peuvent contenir des formules */
      },
      bilan: function (g) { qEl.innerHTML = '<span class="nt-big-score">' + g + '&nbsp;/&nbsp;' + nb + '</span><br>' + (g / nb >= 0.85 ? 'Excellent&nbsp;!' : 'Relisez les explications des questions manquées, puis recommencez&nbsp;: les questions seront mélangées.'); bx.innerHTML = ''; bx.hidden = true; }
    });
    S.start();
  }
  /* =================== Photon : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Ph = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (T.zt ? f1(z * T.zt) : z) + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }

  function borne(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = borne(x); return x * x * (3 - 2 * x); }
  function normale() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.28318 * Math.random()); }
  function actif(el, a, v) { $$(el, '[data-' + a + ']').forEach(function (x) { var on = x.getAttribute('data-' + a) === String(v); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }
  function choixDe(T, a, L) { return '<div class="' + T.seg + '">' + L.map(function (x, i) { return bouton('', 'data-' + a + '="' + i + '"', x); }).join('') + '</div>'; }
  function chem(d, f, s, w, o) { return '<path d="' + d + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"' + (o || '') + '/>'; }
  function boite(x, y, w, h, f, s, e, r) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(Math.max(0, w)) + '" height="' + f1(Math.max(0, h)) + '" rx="' + (r || 0) + '" fill="' + f + '" stroke="' + (s || 'none') + '" stroke-width="' + (e || 0) + '"/>'; }
  function rond(x, y, r, f, s, e) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + e + '"' : '') + '/>'; }
  function estLarge(el) { return !el.clientWidth || el.clientWidth > 480; }
  function vect(T, x, y, l, i, c, z) { z = (z || 18) * (T.zt || 1); return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" fill="' + c + '" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + l + (i ? '<tspan font-size="' + f1(z * .68) + '" dy="' + f1(z * .22) + '">' + i + '</tspan>' : '') + '</text>' + fleche(x - z * (i ? .28 + i.length * .17 : .38), y - z * .92, x + z * (i ? .3 - i.length * .05 : .42), y - z * .92, c, T.ep * .9); }
  function bornes(x, a, b) { return Math.max(a, Math.min(b, x)); }
  /* glisser un point du dessin */
  function glisser(svg, prend, bouge, fin) {
    var k = null; function pt(e) { var m = svg.getScreenCTM(), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(m.inverse()); return [p.x, p.y]; }
    svg.addEventListener('pointerdown', function (e) { var p = pt(e); k = prend(p[0], p[1]); if (k !== null) { e.preventDefault(); svg.setPointerCapture(e.pointerId); bouge(k, p[0], p[1]); } });
    svg.addEventListener('pointermove', function (e) { if (k === null) { return; } var p = pt(e); bouge(k, p[0], p[1]); });
    ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { if (k !== null) { k = null; if (fin) { fin(); } } }); });
  }
  function lerp(a, b, k) { return a + (b - a) * k; }
  /* boutons, montage et curseurs */
  function clic(el, T, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.closest('.nt-predi')) { return; } if (T.blur) { b.blur(); } f(b); if (T.reveil) { T.reveil(); } }); }
  function montage(el, T, haut, alt, bas) { el.innerHTML = haut + '<svg class="le-svg ph-large" role="img" aria-label="' + alt + '"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bas + '</div>'; }
  function curseur(nom, cle, a, b, v, p, dit) { return '<label class="le-cur"><span>' + nom + '</span><input type="range" min="' + a + '" max="' + b + '" value="' + v + '" step="' + p + '" data-c="' + cle + '" data-prevent-swipe aria-label="' + dit + '"></label>'; }
  function regle(el, T, f) { $$(el, 'input').forEach(function (x) { x.addEventListener('input', function (e) { f(e.target.getAttribute('data-c'), +e.target.value); if (T.reveil) { T.reveil(); } }); }); }
  function coupe(T, id, L, x, y, w, h, b, r) { var n = 'ph' + id + (L ? 'l' : 'e') + (T.blur ? 'p' : 'q'); return '<clipPath id="' + n + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/></clipPath><g clip-path="url(#' + n + ')">' + b + '</g>'; }
  function oeil(T, x, y, k) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')">' + chem('M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20', 'none', T.txt, T.eps) + rond(-8, 0, 9, T.a, T.txt, T.ep) + rond(-11, 0, 4, T.txt) + '</g>'; }

  /* ---------- couleurs ---------- */
  function rvb(a) { return 'rgb(' + a.map(function (v) { return Math.round(255 * Math.max(0, Math.min(1, v))); }).join(',') + ')'; }
  function bosse(l, m, a, b) { var t = (l - m) / (l < m ? a : b); return Math.exp(-t * t / 2); }
  /* fonctions colorimétriques CIE 1931 (approximation de Wyman, Sloan et Shirley, 2013) */
  function xyz(l) { return [1.056 * bosse(l, 599.8, 37.9, 31) + .362 * bosse(l, 442, 16, 26.7) - .065 * bosse(l, 501.1, 20.4, 26.2), .821 * bosse(l, 568.8, 46.9, 40.5) + .286 * bosse(l, 530.9, 16.3, 31.1), 1.217 * bosse(l, 437, 11.8, 36) + .681 * bosse(l, 459, 26, 13.8)]; }
  function ecran(c, k) { var v = [3.2406 * c[0] - 1.5372 * c[1] - .4986 * c[2], -.9689 * c[0] + 1.8758 * c[1] + .0415 * c[2], .0557 * c[0] - .204 * c[1] + 1.057 * c[2]].map(function (x) { return Math.max(0, x * (k || 1)); }), M = Math.max(1, v[0], v[1], v[2]); return rvb(v.map(function (x) { x /= M; return x < .0031 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - .055; })); }
  function mono(l) { var c = xyz(l), s = Math.max(.12, c[0] * .5 + c[1] * .6 + c[2] * .35), f = Math.min(1, Math.min((l - 385) / 45, (705 - l) / 55)); return ecran(c, Math.max(0, f) / s * .75); }
  function degrade(id, a, b) { var i, s = ''; for (i = 0; i <= 24; i++) { s += '<stop offset="' + (i / 24).toFixed(3) + '" stop-color="' + mono(a + (b - a) * i / 24) + '"/>'; } return '<defs><linearGradient id="' + id + '">' + s + '</linearGradient></defs>'; }
  function croix(x, y, r, c, w) { return trait(x - r, y - r, x + r, y + r, c, w) + trait(x - r, y + r, x + r, y - r, c, w); }

  function nb(x, n) { return x.toFixed(n).replace('.', ','); }
  function hc(l) { return 1239.84 / l; }   /* énergie en eV pour une longueur d'onde en nm */
  /* petit paquet d'onde : photon qui avance de (x1,y1) vers (x2,y2) */
  function paquet(x, y, a, L, n, c, w, k) { var i, d = '', N = 40, h = (k || 6); for (i = 0; i <= N; i++) { var u = i / N, e = Math.sin(Math.PI * u); d += (i ? 'L' : 'M') + f1(-L + L * u) + ' ' + f1(h * e * Math.sin(2 * Math.PI * n * u)); } return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1(a) + ')"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 0L0 -4.6V4.6Z" fill="' + c + '"/></g>'; }

  /* ---------- des ondes radio aux rayons gamma ---------- */
  var DOM = [['radio', 5, 0], ['micro-ondes', 0, -3], ['infrarouge', -3, Math.log10(8e-7)], ['visible', Math.log10(8e-7), Math.log10(4e-7)], ['ultraviolet', Math.log10(4e-7), -8], ['rayons X', -8, -11], ['gamma', -11, -14]],
    TAI = [['un stade', 2], ['un être humain', .2], ['une main', -.9], ['un grain de sable', -3.1], ['un cheveu', -4.15], ['une bactérie', -5.9], ['un virus', -7], ['une molécule', -8.8], ['un atome', -9.9], ['un noyau', -14]],
    EXE = [['radio FM', 1e8], ['wifi', 2.4e9], ['télécommande', 3.19e14], ['laser rouge', 4.6154e14], ['bronzage', 9.4e14], ['radiographie', 7e18]];
  function unite(x, u, L) { for (var i = 0; i < L.length; i++) { if (x >= L[i][0] * .9995) { x = x / L[i][0]; return nb(x, x < 10 ? 1 : 0) + ' ' + L[i][1] + u; } } return x; }
  function longueur(l) { return unite(l, 'm', [[1e3, 'k'], [1, ''], [1e-2, 'c'], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']]); }
  function frequence(f) { return unite(f, 'Hz', [[1e18, 'E'], [1e15, 'P'], [1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k']]); }
  Ph.echelle = function (el, T) {
    var p = 6.4, ph = 0, L, W, H, der = '', vu = 0;
    montage(el, T, '<div class="' + T.seg + '">' + EXE.map(function (x, i) { return bouton('', 'data-x="' + i + '"', x[0]); }).join('') + '</div>', 'Une règle graduée en longueurs d\u2019onde, des ondes radio aux rayons gamma, avec la taille de quelques objets', curseur('fréquence', 'p', 4, 22, 6.4, .02, 'fréquence de l\u2019onde, échelle logarithmique'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), CO = T.blur ? ['#7ccf4f', '#62baff', '#ff7a66', '', '#c9a6ff', '#ffd84d', '#73fdea'] : ['#D8F0D2', '#D3E9F9', '#FBD9D4', '', '#E5DBFA', '#FBEFC4', '#D0F0EC'];
    function dessin() {
      L = estLarge(el); W = L ? 760 : 400; H = L ? 250 : 262; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var nu = Math.pow(10, p), la = 3e8 / nu, q = Math.log10(la), x0 = 16, x1 = W - 16, X = function (l) { return x0 + (5 - l) / 19 * (x1 - x0); }, b = degrade('phvi' + (T.blur ? 'p' : 'q'), 690, 412), i, d = -1, y = L ? 118 : 122, c;
      DOM.forEach(function (z, k) { var a = X(z[1]), e = X(z[2]); if (q <= z[1] && q > z[2]) { d = k; } b += boite(a, y, e - a, 34, k === 3 ? 'url(#phvi' + (T.blur ? 'p' : 'q') + ')' : CO[k], T.blur ? '#17242b' : '#fff', 1, 0); if (k !== 3) { b += txt(T, (a + e) / 2, y + 22, L && k !== 4 ? z[0] : ['radio', 'μ-ondes', 'IR', '', 'UV', 'X', 'γ'][k], L ? 13 : 12, '#17242b'); } });
      if (d < 0) { d = q > 0 ? 0 : 6; }
      if (L && Math.abs(X(q) - X(-6.25)) > 44) { b += txt(T, (X(DOM[3][1]) + X(DOM[3][2])) / 2, y - 8, 'visible', 13, T.gris); }
      for (i = 3; i >= -12; i -= 3) { b += trait(X(i), y + 34, X(i), y + 40, T.gris, T.ep) + txt(T, X(i), y + 55, { 3: '1 km', 0: '1 m', '-3': '1 mm', '-6': '1 µm', '-9': '1 nm', '-12': '1 pm' }[i], 13, T.gris); }
      /* objet de taille voisine */
      var t = TAI.reduce(function (m, z) { return Math.abs(z[1] - q) < Math.abs(m[1] - q) ? z : m; });
      var xm = X(q); c = d === 3 ? mono(la * 1e9) : T.vif;
      b += chem('M' + f1(xm) + ' ' + (y - 2) + 'L' + f1(xm - 7) + ' ' + (y - 14) + 'H' + f1(xm + 7) + 'Z', T.txt, 'none', 0) + trait(xm, y - 4, xm, y + 36, T.txt, T.epd);
      /* onde : le nombre d'oscillations visibles augmente avec la fréquence (dessin non à l'échelle) */
      var n = 1.2 + (p - 4) * 1.35, dd = ''; for (i = 0; i <= 300; i++) { dd += (i ? 'L' : 'M') + f1(x0 + (x1 - x0) * i / 300) + ' ' + f1(46 - 26 * Math.sin(2 * Math.PI * (n * i / 300 - ph))); } b += '<path d="' + dd + '" fill="none" stroke="' + c + '" stroke-width="' + (T.eps * 1.2) + '" stroke-linejoin="round"/>';
      b += txt(T, W / 2, y + (L ? 92 : 88), 'ν = ' + frequence(nu) + '   ·   λ = ' + longueur(la), L ? 20 : 17, T.txt, 'middle', ' xml:space="preserve"') + txt(T, W / 2, y + (L ? 116 : 112), Math.abs(t[1] - q) < .75 ? 'λ est de l\u2019ordre de la taille d\u2019' + t[0] : 'λ : ' + (q > 2.5 ? 'plusieurs stades mis bout à bout' : 'plus petit qu\u2019' + (TAI.filter(function (z) { return z[1] > q; }).pop() || TAI[0])[0]), L ? 14.5 : 13, T.gris);
      svg.innerHTML = b;
      var M = ['<b>Ondes radio.</b> Radiodiffusion, imagerie par résonance magnétique (IRM).', '<b>Micro-ondes.</b> Wifi, téléphonie, four à micro-ondes, radars.', '<b>Infrarouge.</b> Télécommandes, caméras thermiques, fibres optiques.', '<b>Lumière visible.</b> De 400 à 800 nm\u00a0: la seule bande que l\u2019œil détecte.', '<b>Ultraviolet.</b> Bronzage, coups de soleil, désinfection.', '<b>Rayons X.</b> Radiographies, scanners, contrôle des bagages.', '<b>Rayons gamma.</b> Émis par des noyaux radioactifs\u00a0; radiothérapie, imagerie médicale.'][d];
      if (M !== der) { der = M; msg.innerHTML = M; }
      EXE.forEach(function (z, k) { var o = Math.abs(Math.log10(z[1]) - p) < .03, e = $(el, '[data-x="' + k + '"]'); e.classList.toggle('on', o); e.setAttribute('aria-pressed', o); });
      if (Math.abs(p - 9.38) < .1 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { p = Math.log10(EXE[+b.getAttribute('data-x')][1]); $(el, 'input').value = p; dessin(); });
    regle(el, T, function (c, x) { p = x; dessin(); });
    dessin(); return { pas: function (dt) { if (CALME) { if (estLarge(el) !== L) { dessin(); } return false; } ph += dt * .5; dessin(); return true; }, etat: function () { return p; } };
  };

  /* ---------- arracher des électrons ---------- */
  Ph.plaque = function (el, T) {
    var LU = [['rouge', 650], ['verte', 530], ['UV-A', 365], ['UV-C', 254]], n = 0, s = 0, g = [], e = [], acc = 0, tot = 0, L, W, H, der = '', vu = 0, SE = 4.3;
    montage(el, T, choixDe(T, 'n', LU.map(function (x) { return x[0]; })), 'Des photons tombent sur une plaque de zinc ; à droite, l\u2019énergie d\u2019un photon comparée à celle qu\u2019il faut pour arracher un électron', curseur('puissance de la lampe', 's', 0, 3, 0, .05, 'puissance de la lampe, de 1 à 1000 fois'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function col() { return n === 0 ? '#FF3B2F' : n === 1 ? '#22C93A' : T.blur ? '#c9a6ff' : '#7C5AC2'; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 280 : 292; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var w = L ? 440 : 268, y = H - 62, b = '', c = col(), E = hc(LU[n][1]), i;
      b += boite(14, y, w - 14, 34, T.metal, T.blur ? '#17242b' : '#475569', T.ep, 4) + txt(T, 14 + (w - 14) / 2, y + 23, 'zinc', 15, '#17242b');
      for (i = 0; i < 9; i++) { b += rond(34 + i * (w - 54) / 8, y + 6, 4, T.blur ? '#5fb4ff' : '#3B8BD9', '#17242b', .8); }
      g.forEach(function (p) { b += paquet(p.x, p.y, 62, L ? 46 : 36, [2.5, 3.2, 5, 7.5][n], c, T.eps, 6); });
      e.forEach(function (p) { b += rond(p.x, p.y, 5, T.blur ? '#5fb4ff' : '#3B8BD9', '#17242b', 1) + txt(T, p.x, p.y + 4, '−', 11, '#fff'); });
      /* barre d'énergie */
      var bx = w + (L ? 92 : 52), bw = L ? 62 : 44, by = y + 34, k = (by - 44) / 5.4;
      b += trait(bx - 12, by, bx + bw + 12, by, T.gris, T.ep) + boite(bx, by - E * k, bw, E * k, c, 'none', 0, 3) + txt(T, bx + bw / 2, by + 20, L ? 'un photon' : 'photon', 14, T.txt) + txt(T, bx + bw / 2, by - E * k + 18, nb(E, 1) + ' eV', 14, n > 1 && T.blur ? '#17242b' : '#fff');
      b += trait(bx - 22, by - SE * k, bx + bw + 22, by - SE * k, T.txt, T.eps, ' stroke-dasharray="6 5"') + txt(T, bx + bw / 2, L ? 14 : 13, L ? 'pour arracher un électron :' : 'il faut', L ? 14 : 13, T.txt) + txt(T, bx + bw / 2, L ? 32 : 29, '4,3 eV', L ? 15 : 14, T.txt);
      svg.innerHTML = b;
      var x = Math.round(Math.pow(10, s)), M = E < SE ? 'Lampe ' + (n === 1 ? 'verte' : n ? 'UV-A' : 'rouge') + ', puissance × ' + (x > 998 ? '1\u202f000' : x) + '. <b>Aucun électron ne sort.</b>' + (s > 1.5 ? ' Plus de photons, mais aucun n\u2019a assez d\u2019énergie.' : '') : 'Lampe UV-C, puissance × ' + (x > 998 ? '1\u202f000' : x) + '. <b>Des électrons sortent' + (s < .4 ? ', même avec une lampe très faible' : s > 1.5 ? ', en plus grand nombre' : '') + '.</b>';
      if (M !== der) { der = M; msg.innerHTML = M; }
      if (n === 0 && s > 2.5 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { n = +b.getAttribute('data-n'); actif(el, 'n', n); g = []; dessin(); }); actif(el, 'n', 0);
    regle(el, T, function (c, x) { s = x; dessin(); });
    dessin(); return { pas: function (dt) {
      var w = estLarge(el) ? 440 : 268, y = (estLarge(el) ? 280 : 292) - 62, E = hc(LU[n][1]), t = 1.6 + s * 5; acc += dt * t;
      while (acc > 1) { acc -= 1; var xi = 60 + Math.random() * (w - 90); g.push({ x: xi - y * .53, y: 0 }); }
      g = g.filter(function (p) { p.x += 230 * .4695 * dt; p.y += 230 * .8829 * dt; if (p.x > w - 4) { return false; } if (p.y >= y - 4) { if (E > SE && Math.random() < .6) { tot++; e.push({ x: p.x, y: y - 6, u: 50 + 60 * Math.random(), v: -95 - 60 * Math.random() }); } return false; } return true; });
      e = e.filter(function (p) { p.x += p.u * dt; p.y += p.v * dt; return p.y > -8 && p.x < w + 20; }); dessin(); return true; }, etat: function () { return n + ' ' + s + ' ' + tot; } };
  };

  /* ---------- les niveaux de l'atome d'hydrogène ---------- */
  Ph.niveaux = function (el, T) {
    var m = 0, E = 9, tr = [4, 2], vus = {}, t = 0, L, W, H, der = '', vu = 0, TR = [[3, 2], [4, 2], [5, 2], [6, 2], [2, 1], [4, 3]], niv = function (n) { return -13.606 / n / n; };
    montage(el, T, choixDe(T, 'm', ['absorber un photon', 'émettre un photon']), 'Diagramme des niveaux d\u2019énergie de l\u2019atome d\u2019hydrogène', '<span class="ph-a">' + curseur('énergie du photon', 'e', 9, 15, 9, .05, 'énergie du photon envoyé sur l\u2019atome, en électronvolts') + '</span><span class="ph-e"><span class="' + T.seg + '">' + TR.map(function (x, i) { return bouton('', 'data-t="' + i + '"', x[0] + ' → ' + x[1]); }).join('') + '</span></span>');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 360 : m ? 400 : 318; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var yb = L ? 330 : 296, yh = 40, y2 = yb - 62, Y = function (e) { return e >= -3.4 ? yh + (y2 - yh) * -e / 3.4 : y2 + (yb - y2) * (-3.4 - e) / 10.206; }, x0 = L ? 74 : 62, x1 = L ? 380 : 288, b = '', n, M;
      b += trait(x0, yb + 12, x0, y2 + 33, T.gris, T.ep) + fleche(x0, y2 + 24, x0, 8, T.gris, T.ep) + txt(T, x0 + 10, 14, 'E (eV)', 14, T.gris, 'start') + trait(x0 - 7, y2 + 27, x0 + 7, y2 + 21, T.gris, T.ep) + trait(x0 - 7, y2 + 36, x0 + 7, y2 + 30, T.gris, T.ep);
      b += boite(x0, 22, x1 - x0, yh - 22, T.creux, 'none', 0) + trait(x0, yh, x1, yh, T.txt, T.ep, ' stroke-dasharray="6 5"') + txt(T, x0 - 9, yh + 5, '0', 14, T.txt, 'end') + txt(T, x1 + 8, yh - 6, L ? 'électron arraché (ionisation)' : 'ionisation', 13, T.gris, 'start');
      for (n = 1; n <= 6; n++) { var q = Y(niv(n)); b += trait(x0, q, x1, q, n === 1 ? T.ok : T.txt, n === 1 ? T.epd : T.eps); if (n < 5) { b += txt(T, x0 - 9, q + 5, nb(niv(n), n === 1 ? 1 : 2).replace('-', '−'), 13.5, T.txt, 'end') + txt(T, x1 + 8, q + 5, 'n = ' + n + (n === 1 && L ? '  état fondamental' : ''), 13.5, T.txt, 'start', ' xml:space="preserve"'); } }
      var xa = x0 + (x1 - x0) * .42, r = 7, ce = T.blur ? '#5fb4ff' : '#3B8BD9';
      if (m === 0) {
        var pt = null, c; for (n = 2; n <= 6; n++) { if (Math.abs(niv(n) + 13.606 - E) < (n < 4 ? .07 : n === 4 ? .06 : .045)) { pt = n; } } var io = E >= 13.6, F = -13.606 + E; c = pt || io ? T.ok : T.ko;
        var yt = io ? 24 : Y(pt ? niv(pt) : F); b += fleche(xa, yb, xa, yt, T.vif, T.eps * 1.5);
        if (!pt && !io) { b += trait(xa - 34, yt, xa + 34, yt, T.ko, T.eps, ' stroke-dasharray="4 5"') + croix(xa + 54, yt, 6, T.ko, T.epd); }
        b += rond(xa + 60, pt ? Y(niv(pt)) : io ? 30 : yb, r, ce, '#17242b', T.ep);
        var u = CALME ? .5 : (t * .45) % 1, xs = L ? 470 : 306, xe = L ? 690 : 396, ym = L ? 210 : 190, xc = xs + (xe - xs) * .45;
        if (L) { b += rond(xc, ym, 30, T.creux, T.gris, T.ep) + txt(T, xc, ym + 52, 'atome', 13.5, T.gris) + rond(xc, ym, 4, T.rouge) + (io ? '' : rond(xc + (pt ? 28 : 14), ym - 8, 5, ce, '#17242b', 1)); var xp = xs - 6 + (xe - xs) * u; if (!(pt || io) || xp < xc - 18) { b += paquet(xp + 16, ym, 0, 44, 5, T.vif, T.eps, 8); } if (io) { b += fleche(xc + 24, ym - 18, xc + 72, ym - 58, ce, T.eps) + rond(xc + 78, ym - 63, 6, ce, '#17242b', 1) + txt(T, xc + 70, ym - 76, 'électron', 13.5, T.txt, 'middle'); } }
        M = '<b>' + nb(E, 2) + ' eV\u00a0: </b>' + (io ? 'le photon arrache l\u2019électron. L\u2019énergie en trop le met en mouvement.' : pt ? '<b>photon absorbé.</b> L\u2019atome passe du niveau 1 au niveau ' + pt + '.' : 'aucun niveau à cette hauteur. <b>Le photon traverse</b> sans être absorbé.');
        if (E > 10.4 && E < 11.9 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
      } else {
        var d = niv(tr[0]) - niv(tr[1]), la = 1239.84 / d, V = la > 390 && la < 760, cc = V ? (T.blur && la < 450 ? (la < 420 ? '#c9a6ff' : '#9db4ff') : mono(Math.min(la, 690))) : T.gris, k = CALME ? 1 : Math.min(1, t * 1.4), ya = Y(niv(tr[0])), yc = Y(niv(tr[1])); vus[tr.join()] = la;
        b += fleche(xa, ya, xa, yc, cc, T.eps * 1.7) + rond(xa + 26, ya + (yc - ya) * doux(k), r, ce, '#17242b', T.ep);
        var z = CALME ? .6 : Math.min(1, Math.max(0, t * .7 - .3)); if (z > 0 && z < 1) { b += paquet(xa + 40 + 60 + (x1 - xa - 60) * z, (ya + yc) / 2, 0, 44, V ? 5 : la < 390 ? 8 : 3, cc, T.epd, 8); }
        var sx = L ? 470 : 40, sw = L ? 214 : 320, sy = L ? 150 : 336, sh = L ? 46 : 28, Z = function (l) { return sx + (l - 390) / 320 * sw; }; b += boite(sx, sy, sw, sh, '#07090C', T.gris, T.ep, 3);
        Object.keys(vus).forEach(function (h) { var l = vus[h]; if (l > 390 && l < 710) { b += trait(Z(l), sy + 4, Z(l), sy + sh - 4, mono(l), h === tr.join() ? 5 : 3); } });
        b += txt(T, sx, sy + sh + 16, '390 nm', 12.5, T.gris, 'start') + txt(T, sx + sw, sy + sh + 16, '710 nm', 12.5, T.gris, 'end') + (L ? txt(T, sx + sw / 2, sy - 10, 'spectre obtenu', 14, T.txt) : '');
        M = 'Du niveau ' + tr[0] + ' au niveau ' + tr[1] + '\u00a0: ΔE = ' + nb(d, 2) + ' eV' + (tr[0] === 3 ? '. À vous de calculer λ' : ', donc λ = ' + (la > 2000 ? nb(la / 1000, 2) + ' µm' : nb(la, 0) + ' nm')) + '. ' + (V ? la > 600 ? '<b>Raie rouge.</b>' : la > 470 ? '<b>Raie bleu-vert.</b>' : '<b>Raie violette.</b>' : la < 390 ? '<b>Ultraviolet</b>, invisible.' : '<b>Infrarouge</b>, invisible.');
      }
      svg.innerHTML = b; if (M !== der) { der = M; msg.innerHTML = M; }
      $(el, '.ph-a').style.display = m ? 'none' : ''; $(el, '.ph-e').style.display = m ? '' : 'none';
      TR.forEach(function (x, i) { var o = x.join() === tr.join(), g = $(el, '[data-t="' + i + '"]'); g.classList.toggle('on', o); g.setAttribute('aria-pressed', o); });
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); actif(el, 'm', m); } else { tr = TR[+b.getAttribute('data-t')]; } t = 0; dessin(); }); actif(el, 'm', 0);
    regle(el, T, function (c, x) { E = x; dessin(); });
    dessin(); return { pas: function (dt) { t += dt; if (CALME && estLarge(el) === L) { return false; } dessin(); return m === 0 || t < 2; }, etat: function () { return m + ' ' + E + ' ' + tr; } };
  };

  /* ---------- photon par photon ---------- */
  Ph.grains = function (el, T) {
    var N = 0, v = 0, f = 0, acc = 0, go = false, L, W, H, P = [], bl = [], HI = [], der = '', vu = 0, NB = 60, eclat = null;
    montage(el, T, choixDe(T, 'f', ['deux fentes', 'une fente']), 'Un écran où arrivent les photons un par un, et le nombre d\u2019impacts selon la position', bouton(T.go, 'data-g', 'Envoyer') + choixDe(T, 'v', ['un par un', 'en accéléré']) + bouton(T.bt, 'data-r', 'Effacer'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function loi(x) { var s = Math.PI * x * 1.15, d = Math.abs(s) < 1e-6 ? 1 : Math.sin(s) / s, a = d * d; return f ? a : a * Math.pow(Math.cos(Math.PI * x * 4.2), 2); }
    function tirage() { for (;;) { var x = 2 * Math.random() - 1; if (Math.random() < loi(x)) { return x; } } }
    function cadre() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 300; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var x0 = L ? 200 : 16, w = W - x0 - 16, y = L ? 12 : 86, h = L ? 176 : 126, b = '', cx = x0 + w / 2, F = L ? null : 0;
      if (L) { b += boite(14, 82, 34, 26, T.metal, T.sombre, T.ep, 4) + txt(T, 31, 128, 'source', 13, T.gris) + trait(112, 20, 112, 180, T.txt, 5) + (f ? boite(108, 90, 8, 10, T.vif, 'none', 0) : boite(108, 78, 8, 9, T.vif, 'none', 0) + boite(108, 104, 8, 9, T.vif, 'none', 0)) + txt(T, 112, 200, f ? 'une fente' : 'deux fentes', 13, T.gris) + fleche(126, 95, 186, 95, T.gris, T.ep); }
      else { b += boite(16, 18, 34, 26, T.metal, T.sombre, T.ep, 4) + fleche(58, 31, 150, 31, T.gris, T.ep) + trait(170, 4, 170, 58, T.txt, 5) + (f ? boite(166, 27, 8, 8, T.vif, 'none', 0) : boite(166, 18, 8, 8, T.vif, 'none', 0) + boite(166, 36, 8, 8, T.vif, 'none', 0)) + txt(T, 186, 36, f ? 'une fente' : 'deux fentes', 13, T.gris, 'start') + txt(T, 200, 78, 'l\u2019écran, vu de face', 13, T.gris); }
      b += boite(x0, y, w, h, '#07090C', T.gris, T.ep, 4) + '<g class="im" stroke="#FFE27A" stroke-width="2" stroke-linecap="round"></g><circle class="ec" r="0" fill="#fff"/><path class="hi" fill="' + (T.blur ? '#ffd84d' : '#F2C14E') + '"/>' + trait(x0, H - 14, x0 + w, H - 14, T.gris, T.ep) + (L ? txt(T, 186, H - 34, 'nombre', 13, T.gris, 'end') + txt(T, 186, H - 18, 'd\u2019impacts', 13, T.gris, 'end') : '');
      svg.innerHTML = b; P = [x0, y, w, h]; bl = []; var a = pts; pts = []; a.forEach(pose); histo();
    }
    var pts = [];
    function pose(p) { var k = Math.floor(pts.length / 150), g = $(svg, '.im'); if (!bl[k]) { bl[k] = { d: '', e: document.createElementNS('http://www.w3.org/2000/svg', 'path') }; g.appendChild(bl[k].e); } bl[k].d += 'M' + f1(P[0] + P[2] * (p[0] + 1) / 2) + ' ' + f1(P[1] + 5 + (P[3] - 10) * p[1]) + 'h.01'; bl[k].e.setAttribute('d', bl[k].d); pts.push(p); }
    function histo() { var M = Math.max.apply(null, HI.concat([4])), yb = H - 14, hh = L ? 82 : 58, d = '', i; for (i = 0; i < NB; i++) { if (HI[i]) { d += 'M' + f1(P[0] + P[2] * i / NB + .5) + ' ' + yb + 'v' + f1(-hh * HI[i] / M) + 'h' + f1(P[2] / NB - 1) + 'V' + yb + 'Z'; } } $(svg, '.hi').setAttribute('d', d); }
    function dit() { var M = !N ? 'Appuyez sur <b>Envoyer</b>\u00a0: les photons partent un à un.' : '<b>' + N + ' photon' + (N > 1 ? 's' : '') + '.</b> ' + (N < 30 ? 'Chaque photon fait un seul point, à un endroit imprévisible.' : N < 400 ? 'Un ordre semble apparaître.' : f ? 'Une seule tache, large, sans franges.' : 'Des franges\u00a0: certains endroits ne reçoivent presque aucun photon.'); if (M !== der) { der = M; msg.innerHTML = M; } }
    function impact() { var x = tirage(), p = [x, Math.random()]; pose(p); var i = Math.min(NB - 1, Math.floor((x + 1) / 2 * NB)); HI[i] = (HI[i] || 0) + 1; N++; eclat = p; }
    function raz() { N = 0; pts = []; HI = []; for (var i = 0; i < NB; i++) { HI.push(0); } eclat = null; cadre(); dit(); }
    clic(el, T, function (b) { if (b.hasAttribute('data-f')) { f = +b.getAttribute('data-f'); actif(el, 'f', f); raz(); } else if (b.hasAttribute('data-v')) { v = +b.getAttribute('data-v'); actif(el, 'v', v); } else if (b.hasAttribute('data-r')) { go = false; raz(); } else { go = !go; } $(el, '[data-g]').textContent = go ? 'Pause' : N ? 'Continuer' : 'Envoyer'; });
    actif(el, 'f', 0); actif(el, 'v', 0); raz();
    return { pas: function (dt) { if (estLarge(el) !== L) { cadre(); } if (!go) { return false; } acc += dt * (v ? 260 : 5); var k = 0; while (acc > 1 && k < 40) { acc -= 1; k++; if (N < 4000) { impact(); } } if (k) { histo(); dit(); var c = $(svg, '.ec'); c.setAttribute('cx', f1(P[0] + P[2] * (eclat[0] + 1) / 2)); c.setAttribute('cy', f1(P[1] + 5 + (P[3] - 10) * eclat[1])); c.setAttribute('r', v ? 0 : 5); if (N > 600 && !f && !vu) { vu = 1; if (T.suite) { T.suite(); } } } if (N >= 4000) { go = false; $(el, '[data-g]').textContent = 'Terminé'; } return true; }, saute: function (n) { for (var i = 0; i < n; i++) { impact(); } histo(); dit(); }, etat: function () { return N; } };
  };

  /* ---------- retrouver la transition qui donne une raie du mercure ---------- */
  Ph.mercure = function (el, T) {
    var NV = [-10.44, -5.77, -5.55, -4.98, -3.73, -2.71, -1.59], RA = [[579, 'jaune'], [546, 'verte'], [436, 'bleue'], [405, 'violette']], n = 1, h = -3.3, ok = {}, L, W, H, der = '', vu = 0;
    montage(el, T, choixDe(T, 'n', RA.map(function (x) { return 'raie ' + x[1]; })), 'Spectre du mercure et diagramme de ses niveaux d\u2019énergie\u00a0; une flèche de longueur fixe à faire glisser', curseur('hauteur de la flèche', 'h', -3.8, -1.3, -3.3, .01, 'hauteur du haut de la flèche sur le diagramme'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 350 : 396; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var y0 = L ? 14 : 92, yb = H - 20, y6 = yb - 44, Y = function (e) { return e < -6.2 ? yb : y0 + 16 + (y6 - y0 - 16) * (-1.2 - e) / 4.8; }, x0 = 64, x1 = L ? 330 : 330, b = '', la = RA[n][0], d = hc(la), c = mono(la), bon = null, i, j;
      for (i = 1; i < 7; i++) { for (j = 1; j < i; j++) { if (Math.abs(NV[i] - NV[j] - d) < .02 && Math.abs(NV[i] - h) < .035) { bon = [i, j]; } } }
      var hh = bon ? NV[bon[0]] : h, ba = bon ? NV[bon[1]] : h - d;
      b += trait(x0, yb + 8, x0, y6 + 21, T.gris, T.ep) + fleche(x0, y6 + 12, x0, y0 - 6, T.gris, T.ep) + txt(T, x0 + 10, y0 + 2, 'E (eV)', 14, T.gris, 'start') + trait(x0 - 7, y6 + 15, x0 + 7, y6 + 9, T.gris, T.ep) + trait(x0 - 7, y6 + 24, x0 + 7, y6 + 18, T.gris, T.ep);
      NV.forEach(function (e, k) { var q = Y(e), v = bon && (bon[0] === k || bon[1] === k); b += trait(x0, q, x1, q, v ? T.ok : T.txt, v ? T.epd * 1.3 : T.eps) + txt(T, x0 - 9, q + (k === 1 ? 10 : k === 2 ? 0 : 5), nb(e, 2).replace('-', '−'), 13, v ? T.ok : T.txt, 'end'); });
      b += txt(T, x1 - 4, yb - 8, 'état fondamental', 13, T.gris, 'end');
      var xa = x0 + (x1 - x0) * .55, cf = (T.blur ? [c, c, '#9db4ff', '#c9a6ff'] : ['#D9A400', '#12A327', c, c])[n]; b += fleche(xa, Y(hh), xa, y0 + 16 + (y6 - y0 - 16) * (-1.2 - ba) / 4.8, cf, T.eps * 2);
      if (!bon) { b += trait(xa - 26, Y(hh), xa + 26, Y(hh), T.gris, T.ep, ' stroke-dasharray="4 4"') + trait(xa - 26, y0 + 16 + (y6 - y0 - 16) * (-1.2 - ba) / 4.8, xa + 26, y0 + 16 + (y6 - y0 - 16) * (-1.2 - ba) / 4.8, T.gris, T.ep, ' stroke-dasharray="4 4"'); }
      var sx = L ? 392 : 20, sw = L ? 292 : 360, sy = L ? 60 : 8, sh = L ? 62 : 36, Z = function (l) { return sx + (l - 390) / 230 * sw; };
      b += boite(sx, sy, sw, sh, '#07090C', T.gris, T.ep, 4); RA.forEach(function (r, k) { b += trait(Z(r[0]), sy + 5, Z(r[0]), sy + sh - 5, mono(r[0]), k === n ? 6 : 3); if (k === n) { b += txt(T, Z(r[0]), sy + sh + 18, r[0] + ' nm', 14, T.txt); } if (ok[k]) { b += txt(T, Z(r[0]) + 12, sy + 20, '✓', 14, '#9be86a'); } });
      if (L) { b += txt(T, sx + sw / 2, sy - 14, 'spectre d\u2019une lampe au mercure', 14.5, T.txt) + paquet(sx + 92, 206, 0, 74, 6, cf, T.epd, 13) + txt(T, sx + 112, 212, 'hν = hc/λ = ' + nb(d, 2) + ' eV', 16, T.txt, 'start') + txt(T, sx + sw / 2, 252, 'La flèche a cette longueur.', 13.5, T.gris); }
      else { b += txt(T, W - 8, y0 + 4, 'hν = ' + nb(d, 2) + ' eV', 14.5, T.txt, 'end'); }
      svg.innerHTML = b; if (bon) { ok[n] = 1; }
      var f = function (x) { return nb(x, 2).replace('-', '−'); }, M = bon ? '<b>Trouvé.</b> ' + f(NV[bon[0]]) + ' − (' + f(NV[bon[1]]) + ') = ' + nb(NV[bon[0]] - NV[bon[1]], 2) + ' eV\u00a0: l\u2019atome descend de ' + f(NV[bon[0]]) + ' eV à ' + f(NV[bon[1]]) + ' eV.' : 'Photon de la raie ' + RA[n][1] + '\u00a0: ' + nb(d, 2) + ' eV. Faites glisser la flèche pour que ses <b>deux bouts</b> touchent chacun un niveau.';
      if (M !== der) { der = M; msg.innerHTML = M; } if (bon && n === 1 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { n = +b.getAttribute('data-n'); actif(el, 'n', n); h = -3.3; $(el, 'input').value = h; dessin(); }); actif(el, 'n', 1);
    regle(el, T, function (c, x) { h = x; dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return n + ' ' + h; } };
  };

  var T0 = {
      txt: INK, gris: '#64748B', ok: '#10B981', ko: '#E11D48', fond: '#fff', trait: '#94A3B8', bord: '#E2E8F0', creux: '#EEF2F7',
      ep: 1.1, eps: 1.5, epd: 2, gras: 500, police: 'system-ui, sans-serif', surno: '#fff', sombre: INK, vif: '#2A6BC4',
      verre: '#F6FAFD', verre2: '#FBFDFE', vtr: '#64748B', liq: '#C4E1F6', eauf: '#DDEFFB', eaufl: '#2A8FD6', metal: '#A3AFBD', chauffe: '#F3DDCB', tchauffe: '#B4764A', ponce: '#fff', tuyau: '#E3B98F', filtrat: '#E9D5F2', joint: '#F0C7B8', papier: '#fff', cristal: '#F7E6B5', tcristal: '#B98A1C', rouge: '#D63B3B', eluant: '#D8F0D2', plaque: '#FDFDFB', organ: '#FBE9B7', cp: '#E4565C', cm: '#3B8BD9', ch: '#7C5AC2', fch: '#DDD3F7', u: '#3F8F2F', mas: '#EFC257', tmas: '#8A6414', gaz: '#1F78C8', gz2: '#D63B3B', eau: '#BFE0F7', huile: '#F8E3A0', miel: '#EFB457', merc: '#C3CBD6', air: '#F3F9FE', joi: '#475569', mer: '#8CC4EE', ter2: '#7FB069', cC: '#475569', cH: '#FFFFFF', cO: '#E4565C', cT: '#334155', fl1: '#FBBF24', fl2: '#F97316', fl3: '#3B82F6', tache: ['#7C5AC2', '#C2590A'],
      a: '#1F78C8', fa: '#BBDCF5', b: '#C2590A', fb: '#F9D3B4', imp: '#D63B3B', courbe: '#334155', cour2: '#94A3B8',
      go: 'nt-btn nt-btn-main', bt: 'nt-btn', seg: 'le-seg', rang: 'le-rang', msg: 'nt-msg le-m' };
  function theme(o) { var T = {}, k; for (k in T0) { T[k] = T0[k]; } for (k in o || {}) { T[k] = o[k]; } return T; }
  function hasard(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* =================== animations : [identifiant, fonction, question avant, choix, rang du bon] =================== */
  [['lab-echelle', 'echelle', 'l\u2019onde du wifi a une longueur d\u2019onde de l\u2019ordre de&nbsp;:', ['la taille d\u2019un atome', 'la taille d\u2019une main', 'plusieurs kilomètres'], 1],
    ['lab-plaque', 'plaque', 'une lampe rouge n\u2019arrache aucun électron au zinc. On la rend mille fois plus puissante&nbsp;:', ['des électrons sortent', 'toujours rien', 'des électrons sortent, mais lentement'], 1],
    ['lab-niveaux', 'niveaux', 'il faut 10,2 eV pour atteindre le deuxième niveau. Un photon de 11 eV&nbsp;:', ['est absorbé, il a assez d\u2019énergie', 'est absorbé en partie', 'n\u2019est pas absorbé'], 2],
    ['lab-mercure', 'mercure'],
    ['lab-grains', 'grains', 'les photons passent un par un. Après des milliers d\u2019arrivées, on voit&nbsp;:', ['deux taches', 'une tache uniforme', 'des franges'], 2]].forEach(function (d) {
    var root = document.getElementById(d[0]), a, pred, boucle; if (!root) { return; }
    a = Ph[d[1]]($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } }, reveil: function () { if (boucle) { boucle.kick(); } } }));
    if (d[2]) { pred = Prediction(root, $(root, '.le-w').firstElementChild, d[2], d[3], d[4]); }
    boucle = Loop(root, function (dt) { return a.pas(dt); }); boucle.kick();
    window.addEventListener('resize', function () { a.pas(0); });
  });

  /* nombres : trois chiffres significatifs, puissances de dix */
  function sci(x, n) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); if (+m.toFixed(n) >= 10) { m /= 10; e++; } return nb(m, n) + ' × 10<sup>' + String(e).replace('-', '−') + '</sup>'; }
  function ev(x) { return nb(x, 2).replace('-', '−') + '&nbsp;eV'; }
  var HP = 6.63e-34, CC = 3e8, QE = 1.6e-19;

  /* =================== ondes et photons =================== */
  (function () {
    var root = document.getElementById('tr-calc'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var f = hasard([150, 300, 600, 750]), g = hasard([1.5, 2, 3, 6]), l = hasard([400, 450, 550, 600, 700]), E = HP * CC / (l * 1e-9), k = hasard([2, 3, 4]), D = shuffle([['100 MHz', 'ondes radio'], ['5 GHz', 'micro-ondes'], ['3 × 10<sup>18</sup> Hz', 'rayons X'], ['6 × 10<sup>14</sup> Hz', 'visible']]), a = hasard([2, 3, 5]);
      return shuffle([
        ['Une onde électromagnétique a une fréquence de ' + f + '&nbsp;MHz. Sa longueur d\u2019onde dans le vide vaut…', [nb(300 / f, 2) + '&nbsp;m', nb(300 / f * 100, 0) + '&nbsp;m', nb(f / 300, 2) + '&nbsp;km'], 'λ = c/ν = 3,00 × 10<sup>8</sup> / ' + sci(f * 1e6, 2) + '.'],
        ['Une onde a une longueur d\u2019onde de ' + nb(30 / g, 0) + '&nbsp;cm dans le vide. Sa fréquence vaut…', [nb(g, 1) + '&nbsp;GHz', nb(g, 1) + '&nbsp;MHz', nb(g * 9, 1) + '&nbsp;GHz'], 'ν = c/λ, avec λ en mètres.'],
        ['L\u2019énergie d\u2019un photon de longueur d\u2019onde ' + l + '&nbsp;nm vaut…', [sci(E, 2) + '&nbsp;J', sci(E * 1e-9, 2) + '&nbsp;J', sci(E * 10, 2) + '&nbsp;J'], 'E = hc/λ, avec λ en mètres.'],
        ['Un photon a une énergie de ' + sci(E, 2) + '&nbsp;J. En électronvolts, cela fait…', [ev(E / QE), ev(E / QE * 10), ev(E / QE / 4)], 'On divise par 1,60 × 10<sup>−19</sup>.'],
        ['On divise par ' + k + ' la longueur d\u2019onde. L\u2019énergie d\u2019un photon est…', ['multipliée par ' + k, 'divisée par ' + k, 'inchangée'], 'E = hc/λ&nbsp;: l\u2019énergie est inversement proportionnelle à λ.'],
        ['Une onde de fréquence ' + D[0][0] + ' appartient au domaine…', [D[0][1], D[1][1], D[2][1]].map(function (x) { return x === 'visible' ? 'du visible' : 'des ' + x; }), 'λ = c/ν ≈ ' + { '100 MHz': '3 m', '5 GHz': '6 cm', '3 × 10<sup>18</sup> Hz': '0,1 nm', '6 × 10<sup>14</sup> Hz': '500 nm' }[D[0][0]] + '.'],
        ['On multiplie par ' + a + ' la puissance d\u2019un laser, sans changer sa couleur. Chaque photon a une énergie…', ['inchangée', a + ' fois plus grande', a + ' fois plus petite'], 'Il y a ' + a + ' fois plus de photons chaque seconde, tous identiques aux premiers.']]);
    });
  })();

  /* =================== niveaux et transitions =================== */
  (function () {
    var root = document.getElementById('tr-niv'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var f = hasard([-5.2, -6.1, -7.4, -4.9]), a = hasard([1.8, 2.1, 2.4]), b = a + hasard([.9, 1.3, 1.6]), t = hasard([1.9, 2.2, 2.5, 2.8]), L = function (x) { return nb(HP * CC / (x * QE) * 1e9, 0) + '&nbsp;nm'; }, N = 'Un atome a trois niveaux&nbsp;: ' + ev(f) + ', ' + ev(f + a) + ' et ' + ev(f + b) + '. ';
      return shuffle([
        [N + 'Son état fondamental a une énergie de…', [ev(f), ev(f + b), '0&nbsp;eV'], 'C\u2019est le niveau le plus bas.'],
        [N + 'Dans son état fondamental, il peut absorber un photon de…', [ev(a), ev(a + .4), ev(b - a - .15)], 'Il faut exactement l\u2019écart avec un autre niveau&nbsp;: ' + ev(a) + ' ou ' + ev(b) + '.'],
        [N + 'En passant du plus haut au niveau intermédiaire, il émet un photon de…', [ev(b - a), ev(b), ev(a)], 'ΔE = ' + ev(f + b) + ' − (' + ev(f + a) + ').'],
        ['Une transition libère ' + ev(t) + '. Le photon émis a une longueur d\u2019onde de…', [L(t), L(t * 2.4), L(t / 2.3)], 'λ = hc/ΔE, avec ΔE en joules&nbsp;: ' + sci(t * QE, 2) + ' J.'],
        ['Un photon de ' + ev(a + .4) + ' arrive sur un atome dont le premier état excité est à ' + ev(a) + ' au-dessus du fondamental, le deuxième à ' + ev(b + .3) + '. Le photon est…', ['non absorbé', 'absorbé, il a assez d\u2019énergie', 'absorbé en partie'], 'Un photon ne se partage pas, et aucun niveau ne correspond.'],
        ['En émettant un photon, un atome…', ['descend à un niveau plus bas', 'monte à un niveau plus élevé', 'perd un électron'], 'Il perd l\u2019énergie que le photon emporte.'],
        ['Parmi trois transitions, celle qui émet la plus grande longueur d\u2019onde a…', ['le plus petit écart d\u2019énergie', 'le plus grand écart d\u2019énergie', 'le niveau de départ le plus haut'], 'λ = hc/ΔE.']]);
    });
  })();

  /* =================== quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Dans le vide, une onde radio et un rayon X ont la même…', ['célérité', 'fréquence', 'longueur d\u2019onde'], 'Toutes les ondes électromagnétiques s\u2019y propagent à la célérité c.'],
      ['Dans l\u2019ordre des fréquences croissantes&nbsp;:', ['micro-ondes, infrarouge, ultraviolet, X', 'X, ultraviolet, infrarouge, micro-ondes', 'infrarouge, micro-ondes, X, ultraviolet'], 'Les longueurs d\u2019onde sont rangées dans l\u2019ordre inverse.'],
      ['Les longueurs d\u2019onde du visible vont environ de…', ['400 à 800 nm', '40 à 80 nm', '400 à 800 µm'], 'Du violet au rouge.'],
      ['Une lumière bleue et une lumière rouge ont la même puissance. Laquelle contient le plus de photons par seconde&nbsp;?', ['la rouge', 'la bleue', 'autant l\u2019une que l\u2019autre'], 'Chaque photon rouge transporte moins d\u2019énergie&nbsp;: il en faut davantage.'],
      ['Une lampe rouge n\u2019arrache pas d\u2019électrons à un métal. Pour en arracher, on peut…', ['augmenter la fréquence de la lumière', 'augmenter la puissance de la lampe', 'éclairer plus longtemps'], 'Chaque électron n\u2019absorbe qu\u2019un photon&nbsp;: c\u2019est l\u2019énergie d\u2019un photon qui compte.'],
      ['Dire que l\u2019énergie d\u2019un atome est quantifiée signifie qu\u2019elle…', ['ne prend que certaines valeurs', 'est très petite', 'se mesure avec précision'], 'Comme les hauteurs des marches d\u2019un escalier.'],
      ['Un atome dans son état fondamental peut…', ['absorber un photon', 'émettre un photon', 'faire les deux'], 'Il est déjà au plus bas.'],
      ['Le spectre d\u2019émission d\u2019un gaz atomique est formé de raies parce que…', ['ses atomes ont des niveaux d\u2019énergie séparés', 'il contient peu d\u2019atomes', 'il est peu lumineux'], 'Chaque écart entre deux niveaux donne une longueur d\u2019onde.'],
      ['Les raies d\u2019absorption d\u2019un gaz sont…', ['aux mêmes longueurs d\u2019onde que ses raies d\u2019émission', 'entre ses raies d\u2019émission', 'sans rapport avec elles'], 'Ce sont les mêmes écarts d\u2019énergie, parcourus vers le haut.'],
      ['Des photons passent un par un par deux fentes. Sur l\u2019écran, on observe…', ['des points répartis en franges', 'deux points', 'des franges complètes à chaque photon'], 'Chaque photon ne fait qu\u2019un point.'],
      ['L\u2019électronvolt est une unité…', ['d\u2019énergie', 'de tension', 'de charge électrique'], '1 eV = 1,60 × 10<sup>−19</sup> J.'],
      ['Un photon de wifi, comparé à un photon visible, a une énergie…', ['environ cent mille fois plus petite', 'du même ordre', 'environ cent fois plus grande'], 'Environ 10<sup>−5</sup> eV contre 2 eV.']
    ], 8);
  })();

})();
</script>
