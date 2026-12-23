+++
title = "Synthèse d'espèces organiques"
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
/* synthèse */
.or-large { max-width: 640px; } .sy-large { max-width: 720px; } .le-m b.ko { color: #BE123C; } #lab-reflux .le-svg { max-width: 460px; } .le-svg.sy-mont { max-width: 560px; height: 440px; } .sy-prop { min-height: 5.6em; align-content: center; }
.le-w button:disabled { opacity: 0.45; cursor: default; } .sy-q { display: block; width: 210px; max-width: 100%; height: auto; margin: 0 auto 0.6em; font-family: system-ui, sans-serif; } .sy-img { max-width: 100%; height: auto; margin: 0.4em auto; }
.le-cur { display: inline-flex; align-items: center; gap: 0.6em; } .le-cur span { min-width: 6.4em; text-align: right; } .le-cur input { width: 150px; }
.le-deuxch { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.2em 1.4em; }
@media (max-width: 620px) { .sy-eq { font-size: 0.8em; } .le-svg.or-large, .le-svg.sy-large { max-width: 330px; } .le-svg.sy-mont { height: auto; } }
.av-t { width: auto !important; margin: 0.9em auto !important; border-collapse: collapse !important; background: #fff; }
.av-t :is(th, td) { padding: 0.45em 0.8em !important; border: 0; border-bottom: 1px solid var(--line) !important; background: none !important; color: var(--ink); text-align: center !important; font-weight: 400; font-size: 0.95em; }
.av-t tbody th { border-right: 1px solid #CBD5E1 !important; color: var(--slate); text-align: left !important; } .sy-tt tr:first-child > * { font-weight: 600; } .sy-tt tr:first-child th { color: var(--ink); } .av-t td:only-of-type { text-align: left !important; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Médicaments, colorants, parfums, plastiques&nbsp;: la plupart des espèces qui nous entourent n'ont pas été extraites de la nature, mais fabriquées. Les faire réagir n'est que le début&nbsp;: il faut encore sortir la bonne molécule du mélange, et prouver que c'est elle.</p>

## Fabriquer, puis trier {.nt-h2}

### Que contient le ballon&nbsp;? {.nt-h3}

<p>L'odeur de banane des bonbons est celle d'une seule molécule, l'<b>éthanoate de 3-méthylbutyle</b>. La banane la fabrique. On peut aussi l'obtenir en chauffant de l'<a href="../orga">acide éthanoïque</a>, celui du vinaigre, avec un alcool, le 3-méthylbutan-1-ol, en présence de quelques gouttes d'acide sulfurique.</p>
<p class="nt-center">$\ce{C2H4O2 + C5H12O -> C7H14O2 + H2O}$</p>

<p>Sur le papier, tout est simple. Mais après une heure de chauffage, le ballon ne contient pas que de l'arôme.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 700 230" role="img" aria-label="Le ballon contient un mélange ; il faut en extraire une seule espèce" font-family="system-ui, sans-serif"><path d="M127.9 4.0V30.6A96 96 0 1 0 172.1 30.6V4.0" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M58.4 101.0A94.5 94.5 0 1 0 241.6 101.0Z" fill="#FBFDFE" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M125.9 4.0M127.9 4.0V30.6A96 96 0 1 0 172.1 30.6V4.0" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="102.5" cy="115.1" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="131.3" cy="120.7" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="72.0" cy="147.4" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="197.7" cy="128.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="156.6" cy="133.9" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="115.8" cy="171.7" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="191.7" cy="196.3" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="218.4" cy="113.4" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="169.1" cy="176.5" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="151.1" cy="123.2" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="223.6" cy="165.8" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="151.5" cy="148.7" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="167.8" cy="150.6" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="89.0" cy="137.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="206.3" cy="108.7" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="173.9" cy="133.8" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="124.0" cy="184.7" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="71.1" cy="128.7" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="197.7" cy="170.5" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="102.7" cy="139.8" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="92.0" cy="153.6" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="133.9" cy="205.9" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="171.7" cy="192.3" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="112.8" cy="124.7" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="119.6" cy="105.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="201.1" cy="143.2" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="181.8" cy="120.2" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="82.0" cy="161.2" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="209.6" cy="157.8" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="85.5" cy="109.5" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="202.4" cy="184.4" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="232.1" cy="112.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="174.3" cy="165.5" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="218.2" cy="125.8" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="144.9" cy="160.9" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="64.8" cy="107.7" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="114.4" cy="194.3" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="136.0" cy="190.2" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="91.7" cy="120.1" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="157.5" cy="201.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="187.9" cy="104.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="147.6" cy="181.3" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="147.2" cy="112.2" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="222.3" cy="144.2" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="171.7" cy="114.1" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="92.3" cy="174.7" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="118.8" cy="136.5" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="181.6" cy="184.5" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="133.1" cy="168.7" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="132.0" cy="147.3" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="134.1" cy="105.4" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="232.7" cy="132.3" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="177.9" cy="206.9" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="101.8" cy="163.8" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="214.4" cy="175.5" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="121.3" cy="153.2" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="158.3" cy="162.4" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="145.6" cy="197.5" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="141.3" cy="139.9" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="197.4" cy="154.7" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="107.7" cy="181.4" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="186.7" cy="150.2" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="79.4" cy="119.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="93.8" cy="191.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="109.0" cy="151.1" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="144.9" cy="210.8" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="188.6" cy="137.4" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="158.9" cy="104.1" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="229.9" cy="153.9" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="187.1" cy="165.9" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="121.1" cy="204.7" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="159.2" cy="188.6" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="77.7" cy="172.6" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><path d="M268.0 124.0L323.3 124.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M330.0 124.0L321.6 128.2L321.6 119.8Z" fill="#94A3B8"/><circle cx="366.0" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="378.6" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="391.2" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="403.8" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="416.4" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="429.0" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="441.6" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="454.2" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="466.8" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="479.4" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="492.0" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="504.6" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="517.2" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="529.8" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="542.4" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="555.0" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="567.6" cy="28.0" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="366.0" cy="40.6" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="378.6" cy="40.6" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="391.2" cy="40.6" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="403.8" cy="40.6" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="416.4" cy="40.6" r="5" fill="#C2590A" stroke="none" stroke-width="1"/><circle cx="366.0" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="378.6" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="391.2" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="403.8" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="416.4" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="429.0" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="441.6" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="454.2" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="466.8" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="479.4" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="492.0" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="504.6" cy="88.0" r="5" fill="#1F78C8" stroke="none" stroke-width="1"/><circle cx="366.0" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="378.6" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="391.2" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="403.8" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="416.4" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="429.0" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="441.6" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="454.2" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="466.8" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="479.4" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="492.0" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="504.6" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="517.2" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="529.8" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="542.4" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="555.0" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="567.6" cy="136.0" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="366.0" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="378.6" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="391.2" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="403.8" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="416.4" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="429.0" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="441.6" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="454.2" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="466.8" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="479.4" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="492.0" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="504.6" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="517.2" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="529.8" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="542.4" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="555.0" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="567.6" cy="148.6" r="5" fill="#64748B" stroke="none" stroke-width="1"/><circle cx="366.0" cy="196.0" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="378.6" cy="196.0" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="391.2" cy="196.0" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="403.8" cy="196.0" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><circle cx="416.4" cy="196.0" r="5" fill="#D63B3B" stroke="none" stroke-width="1"/><text x="361.0" y="62.0" font-size="14" fill="#C2590A" text-anchor="start" font-weight="600">produit</text><text x="361.0" y="116.0" font-size="14" fill="#1F78C8" text-anchor="start" font-weight="600">réactif en excès</text><text x="361.0" y="170.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="600">solvant, eau</text><text x="361.0" y="224.0" font-size="14" fill="#D63B3B" text-anchor="start" font-weight="600">catalyseur, impuretés</text></svg>

<p>L'équation annonce aussi de l'eau. L'un des réactifs était en excès&nbsp;: il en reste. La transformation n'est pas tout à fait totale&nbsp;: il reste aussi de l'autre. Le catalyseur est toujours là, et quelques réactions indésirables ont pu se produire. Fabriquer la molécule est souvent le plus court&nbsp;; la <b>trier</b> est le plus long.</p>

<p>Comment trier des molécules qu'on ne voit pas&nbsp;? En trouvant une propriété qui les distingue&nbsp;: l'une se dissout et pas l'autre, l'une bout avant l'autre, l'une s'accroche mieux que l'autre.</p>

### Les quatre étapes {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 220" role="img" aria-label="Les quatre étapes : transformer, isoler, purifier, analyser" font-family="system-ui, sans-serif"><rect x="12.0" y="6" width="168" height="206" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="96.0" y="170.0" font-size="17" fill="#C2590A" text-anchor="middle" font-weight="600">1. transformer</text><text x="96.0" y="194.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">fabriquer</text><path d="M183.0 100.0L192.3 100.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M199.0 100.0L190.6 104.2L190.6 95.8Z" fill="#94A3B8"/><rect x="201.5" y="6" width="168" height="206" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="285.5" y="170.0" font-size="17" fill="#4C8A1F" text-anchor="middle" font-weight="600">2. isoler</text><text x="285.5" y="194.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">sortir du mélange</text><path d="M372.5 100.0L381.8 100.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M388.5 100.0L380.1 104.2L380.1 95.8Z" fill="#94A3B8"/><rect x="391.0" y="6" width="168" height="206" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="475.0" y="170.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">3. purifier</text><text x="475.0" y="194.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">retirer le reste</text><path d="M562.0 100.0L571.3 100.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M578.0 100.0L569.6 104.2L569.6 95.8Z" fill="#94A3B8"/><rect x="580.5" y="6" width="168" height="206" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="664.5" y="170.0" font-size="17" fill="#7C5AC2" text-anchor="middle" font-weight="600">4. analyser</text><text x="664.5" y="194.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">vérifier</text><g transform="translate(33 -2) scale(0.31)"><rect x="85.0" y="24.0" width="6.0" height="446.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="48.0" y="462.0" width="250.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M163.2 422.0L256.8 456.0" stroke="#A3AFBD" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M256.8 422.0L163.2 456.0" stroke="#A3AFBD" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="210.0" cy="439.0" r="3.2" fill="#A3AFBD"/><rect x="145.0" y="416.0" width="130.0" height="7.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="145.0" y="455.0" width="130.0" height="7.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M147.4 357.5H162.0A48.3 48.3 0 0 0 258.0 357.5H272.6V408.1Q272.6 414.6 266.1 414.6H153.9Q147.4 414.6 147.4 408.1Z" fill="#F3DDCB" stroke="#B4764A" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M199.4 280.0V307.2A46 46 0 1 0 220.6 307.2V280.0" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M165.6 354.8A44.5 44.5 0 0 0 254.4 354.8Z" fill="#C4E1F6" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><circle cx="196.2" cy="389.7" r="2.5" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="206.3" cy="393.4" r="2.5" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="217.4" cy="392.0" r="2.5" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="225.6" cy="388.8" r="2.5" fill="#fff" stroke="#64748B" stroke-width="0.77"/><path d="M197.4 280.0M199.4 280.0V307.2A46 46 0 1 0 220.6 307.2V280.0" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M231 94.0h16v-9M189 210.0h-16v9" fill="none" stroke="#64748B" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M231 94.0h16v-9M189 210.0h-16v9" fill="none" stroke="#DDEFFB" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><rect x="189.0" y="78.0" width="42.0" height="148.0" rx="9" fill="#DDEFFB" stroke="#64748B" stroke-width="1.6"/><path d="M205 44V94.2A11 11 0 0 0 205.0 113.8V118.2A11 11 0 0 0 205.0 137.8V142.2A11 11 0 0 0 205.0 161.8V166.2A11 11 0 0 0 205.0 185.8V190.2A11 11 0 0 0 205.0 209.8V272H215V209.8A11 11 0 0 0 215.0 190.2V185.8A11 11 0 0 0 215.0 166.2V161.8A11 11 0 0 0 215.0 142.2V137.8A11 11 0 0 0 215.0 118.2V113.8A11 11 0 0 0 215.0 94.2V44" fill="#FBFDFE" stroke="#64748B" stroke-width="1.2000000000000002" stroke-linejoin="round" stroke-linecap="round"/><rect x="197.0" y="264.0" width="26.0" height="20.0" rx="2" fill="#FBFDFE" stroke="#64748B" stroke-width="1.4"/><rect x="80.0" y="146.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M88.0 152.0L186.0 152.0" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linecap="round" fill="none"/><path d="M183.0 146v12" fill="none" stroke="#A3AFBD" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M183.0 147H236.0M183.0 157H236.0" fill="none" stroke="#A3AFBD" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><rect x="80.0" y="286.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M88.0 292.0L197.0 292.0" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linecap="round" fill="none"/><path d="M194.0 286v12" fill="none" stroke="#A3AFBD" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M194.0 287H225.0M194.0 297H225.0" fill="none" stroke="#A3AFBD" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M150.0 258.0L162.7 237.4" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M166.0 232.0L165.2 240.8L158.5 236.7Z" fill="#2A8FD6"/><path d="M254.0 70.0L264.8 51.5" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M268.0 46.0L267.4 54.8L260.6 50.8Z" fill="#2A8FD6"/></g><g transform="translate(223 -4) scale(0.33)"><rect x="85.0" y="30.0" width="6.0" height="410.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="50.0" y="432.0" width="228.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><clipPath id="sy-amp"><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60"/></clipPath><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><g clip-path="url(#sy-amp)"><rect x="130.0" y="112.0" width="140.0" height="60.0" rx="0" fill="#FBE9B7" stroke="none" stroke-width="0"/><rect x="130.0" y="172.0" width="140.0" height="90.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/><path d="M130.0 172.0L270.0 172.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M130.0 112.0L270.0 112.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/></g><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="189.0" y="44.0" width="22.0" height="18.0" rx="3" fill="#F0C7B8" stroke="#64748B" stroke-width="1.1"/><rect x="187.0" y="262.0" width="26.0" height="12.0" rx="4" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><rect x="213.0" y="259.0" width="12.0" height="18.0" rx="3" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><path d="M88 196H160M160 196H240" fill="none" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linejoin="round" stroke-linecap="round"/><rect x="80.0" y="190.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M166 340V426H234V340" fill="#F6FAFD" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="167.0" y="396.0" width="66.0" height="29.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/></g><path d="M444.0 122.0L438.5 131.5L427.5 131.5L422.0 122.0L427.5 112.5L438.5 112.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M465.0 122.0L459.5 131.5L448.5 131.5L443.0 122.0L448.5 112.5L459.5 112.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M486.0 122.0L480.5 131.5L469.5 131.5L464.0 122.0L469.5 112.5L480.5 112.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M507.0 122.0L501.5 131.5L490.5 131.5L485.0 122.0L490.5 112.5L501.5 112.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M528.0 122.0L522.5 131.5L511.5 131.5L506.0 122.0L511.5 112.5L522.5 112.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M454.5 104.0L449.0 113.5L438.0 113.5L432.5 104.0L438.0 94.5L449.0 94.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M475.5 104.0L470.0 113.5L459.0 113.5L453.5 104.0L459.0 94.5L470.0 94.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M496.5 104.0L491.0 113.5L480.0 113.5L474.5 104.0L480.0 94.5L491.0 94.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M517.5 104.0L512.0 113.5L501.0 113.5L495.5 104.0L501.0 94.5L512.0 94.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M465.0 86.0L459.5 95.5L448.5 95.5L443.0 86.0L448.5 76.5L459.5 76.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M486.0 86.0L480.5 95.5L469.5 95.5L464.0 86.0L469.5 76.5L480.5 76.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M507.0 86.0L501.5 95.5L490.5 95.5L485.0 86.0L490.5 76.5L501.5 76.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><rect x="609.0" y="18.0" width="110.0" height="130.0" rx="3" fill="#FDFDFB" stroke="#64748B" stroke-width="1.2000000000000002"/><path d="M609.0 116.0L719.0 116.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M609.0 30.0L719.0 30.0" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M631.0 113.0L637.0 119.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M637.0 113.0L631.0 119.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="634.0" y="138.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="500"></text><ellipse cx="634.0" cy="90.2" rx="6.4" ry="8.0" fill="#7C5AC2"/><path d="M661.0 113.0L667.0 119.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M667.0 113.0L661.0 119.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="664.0" y="138.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="500"></text><ellipse cx="664.0" cy="60.1" rx="6.4" ry="8.0" fill="#C2590A"/><path d="M691.0 113.0L697.0 119.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M697.0 113.0L691.0 119.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="694.0" y="138.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="500"></text><ellipse cx="694.0" cy="60.1" rx="6.4" ry="8.0" fill="#C2590A"/></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Les étapes d'une synthèse</p>
<ul class="nt-facts">
<li>La <span class="imp nt-hole">transformation</span>&nbsp;: les réactifs forment le produit.</li>
<li>L'<span class="imp nt-hole">isolement</span>&nbsp;: on sépare le produit de l'essentiel du mélange. On obtient le <b>produit brut</b>.</li>
<li>La <span class="imp nt-hole">purification</span>&nbsp;: on élimine les impuretés qui restent dans le produit brut.</li>
<li>L'<span class="imp nt-hole">analyse</span>&nbsp;: on vérifie l'identité et la pureté du produit.</li>
</ul>
</div>

## Transformer {.nt-h2}

### Chauffer sans rien perdre {.nt-h3}

<p>À température ambiante, la réaction prendrait des semaines. Quand on chauffe, les molécules se heurtent plus souvent et plus violemment&nbsp;: la transformation est bien plus rapide. Mais les liquides se mettent à bouillir, et les vapeurs s'en vont.</p>

<div class="nt-lab" id="lab-reflux">
<p class="nt-tag"><i class="fa-solid fa-fire"></i>Animation</p>
<p class="nt-lab-title">Où vont les vapeurs&nbsp;?</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">chauffage à reflux</span> permet de porter le mélange à ébullition sans perte de matière&nbsp;: les vapeurs se <span class="imp nt-hole">condensent</span> dans le réfrigérant et retombent dans le ballon.</p>
</div>

<p>L'ébullition a un autre avantage&nbsp;: tant que le mélange bout, sa température ne monte plus. Elle se règle toute seule.</p>

### Le montage {.nt-h3}

<svg class="nt-svg nt-svg-m" viewBox="0 0 500 480" role="img" aria-label="Montage de chauffage à reflux légendé" font-family="system-ui, sans-serif"><g transform="translate(52 0) scale(1)"><rect x="85.0" y="24.0" width="6.0" height="446.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="48.0" y="462.0" width="250.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M163.2 422.0L256.8 456.0" stroke="#A3AFBD" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M256.8 422.0L163.2 456.0" stroke="#A3AFBD" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="210.0" cy="439.0" r="3.2" fill="#A3AFBD"/><rect x="145.0" y="416.0" width="130.0" height="7.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="145.0" y="455.0" width="130.0" height="7.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M147.4 357.5H162.0A48.3 48.3 0 0 0 258.0 357.5H272.6V408.1Q272.6 414.6 266.1 414.6H153.9Q147.4 414.6 147.4 408.1Z" fill="#F3DDCB" stroke="#B4764A" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M199.4 280.0V307.2A46 46 0 1 0 220.6 307.2V280.0" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M165.6 354.8A44.5 44.5 0 0 0 254.4 354.8Z" fill="#C4E1F6" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><circle cx="196.2" cy="389.7" r="2.5" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="206.3" cy="393.4" r="2.5" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="217.4" cy="392.0" r="2.5" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="225.6" cy="388.8" r="2.5" fill="#fff" stroke="#64748B" stroke-width="0.77"/><path d="M197.4 280.0M199.4 280.0V307.2A46 46 0 1 0 220.6 307.2V280.0" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M231 94.0h16v-9M189 210.0h-16v9" fill="none" stroke="#64748B" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M231 94.0h16v-9M189 210.0h-16v9" fill="none" stroke="#DDEFFB" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><rect x="189.0" y="78.0" width="42.0" height="148.0" rx="9" fill="#DDEFFB" stroke="#64748B" stroke-width="1.6"/><path d="M205 44V94.2A11 11 0 0 0 205.0 113.8V118.2A11 11 0 0 0 205.0 137.8V142.2A11 11 0 0 0 205.0 161.8V166.2A11 11 0 0 0 205.0 185.8V190.2A11 11 0 0 0 205.0 209.8V272H215V209.8A11 11 0 0 0 215.0 190.2V185.8A11 11 0 0 0 215.0 166.2V161.8A11 11 0 0 0 215.0 142.2V137.8A11 11 0 0 0 215.0 118.2V113.8A11 11 0 0 0 215.0 94.2V44" fill="#FBFDFE" stroke="#64748B" stroke-width="1.2000000000000002" stroke-linejoin="round" stroke-linecap="round"/><rect x="197.0" y="264.0" width="26.0" height="20.0" rx="2" fill="#FBFDFE" stroke="#64748B" stroke-width="1.4"/><rect x="80.0" y="146.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M88.0 152.0L186.0 152.0" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linecap="round" fill="none"/><path d="M183.0 146v12" fill="none" stroke="#A3AFBD" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M183.0 147H236.0M183.0 157H236.0" fill="none" stroke="#A3AFBD" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><rect x="80.0" y="286.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M88.0 292.0L197.0 292.0" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linecap="round" fill="none"/><path d="M194.0 286v12" fill="none" stroke="#A3AFBD" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M194.0 287H225.0M194.0 297H225.0" fill="none" stroke="#A3AFBD" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M150.0 258.0L162.7 237.4" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M166.0 232.0L165.2 240.8L158.5 236.7Z" fill="#2A8FD6"/><path d="M254.0 70.0L264.8 51.5" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M268.0 46.0L267.4 54.8L260.6 50.8Z" fill="#2A8FD6"/><path d="M230.0 170.0L285.0 170.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="230.0" cy="170.0" r="2.4" fill="#64748B"/><text x="290.0" y="175.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">réfrigérant à boules</text><path d="M248.0 84.0L285.0 88.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="248.0" cy="84.0" r="2.4" fill="#64748B"/><text x="290.0" y="93.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">sortie de l’eau</text><path d="M172.0 222.0L75.0 232.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="172.0" cy="222.0" r="2.4" fill="#64748B"/><text x="70.0" y="237.1" font-size="15" fill="#1E293B" text-anchor="end" font-weight="500">entrée de l’eau</text><path d="M250.0 326.0L285.0 306.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="250.0" cy="326.0" r="2.4" fill="#64748B"/><text x="290.0" y="311.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">ballon</text><path d="M228.0 362.0L285.0 344.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="228.0" cy="362.0" r="2.4" fill="#64748B"/><text x="290.0" y="349.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">mélange réactionnel</text><path d="M222.0 392.0L285.0 380.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="222.0" cy="392.0" r="2.4" fill="#64748B"/><text x="290.0" y="385.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">pierre ponce</text><path d="M268.0 408.0L285.0 414.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="268.0" cy="408.0" r="2.4" fill="#64748B"/><text x="290.0" y="419.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">chauffe-ballon</text><path d="M260.0 446.0L285.0 448.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="260.0" cy="446.0" r="2.4" fill="#64748B"/><text x="290.0" y="453.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">support élévateur</text><path d="M88.0 120.0L67.0 120.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="88.0" cy="120.0" r="2.4" fill="#64748B"/><text x="62.0" y="125.1" font-size="15" fill="#1E293B" text-anchor="end" font-weight="500">potence</text></g></svg>

<div class="nt-scroll"><table class="av-t sy-tt">
<tbody>
<tr><th>Élément</th><td>Son rôle</td></tr>
<tr><th>réfrigérant à boules</th><td>refroidir les vapeurs&nbsp;; les boules augmentent la surface froide</td></tr>
<tr><th>entrée de l'eau en bas</th><td>remplir toute l'enveloppe&nbsp;: par le haut, l'eau s'écoulerait sans la remplir</td></tr>
<tr><th>sommet ouvert</th><td>empêcher la pression de monter</td></tr>
<tr><th>pierre ponce</th><td>régulariser l'ébullition&nbsp;: les bulles naissent dans ses pores</td></tr>
<tr><th>support élévateur</th><td>retirer le chauffage en une seconde s'il s'emballe</td></tr>
</tbody></table></div>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: chauffer à reflux</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Introduire dans le ballon les réactifs, le catalyseur et quelques grains de pierre ponce</span>.</p>
<p class="nt-ece">Porter gants et lunettes, travailler sous la hotte. Remplir le ballon à moitié au plus. Ne jamais ajouter de pierre ponce dans un liquide déjà chaud&nbsp;: il déborderait.</p></li>
<li><p><span class="nt-must">Adapter le réfrigérant, et faire circuler l'eau de bas en haut</span>.</p>
<p class="nt-ece">Fixer solidement le ballon par le col&nbsp;; la pince du réfrigérant ne fait que le guider. Ouvrir l'eau <b>avant</b> de chauffer.</p></li>
<li><p><span class="nt-must">Chauffer à ébullition pendant la durée indiquée</span>.</p>
<p class="nt-ece">Régler le chauffage pour que les vapeurs ne dépassent pas la moitié du réfrigérant. Compter la durée à partir de la première goutte qui retombe.</p></li>
<li><p><span class="nt-must">Arrêter le chauffage et laisser refroidir</span>.</p>
<p class="nt-ece">Abaisser le support élévateur et retirer le chauffe-ballon. Garder la circulation d'eau tant que des vapeurs se forment.</p></li>
</ol>
</div>

## Isoler {.nt-h2}

### Le produit est solide&nbsp;: filtrer {.nt-h3}

<p>L'<b>acide benzoïque</b>, un conservateur alimentaire, est solide et presque insoluble dans l'eau froide. À la fin de sa synthèse, il suffit de refroidir&nbsp;: les cristaux apparaissent, le reste demeure dissous. Un filtre les retient. Mais l'eau passe lentement, et le solide reste trempé.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 660 250" role="img" aria-label="Filtration simple : seul le poids du liquide le pousse. Sous vide : la pression de l’air l’aide" font-family="system-ui, sans-serif"><rect x="4" y="4" width="320" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="336" y="4" width="320" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M104 46V122H155V170H173V122H224V46" fill="#FBFDFE" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="105.0" y="70.0" width="118.0" height="44.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/><rect x="107.0" y="114.0" width="114.0" height="5.0" rx="0" fill="#fff" stroke="#64748B" stroke-width="1.1"/><path d="M164 178q4.5 7 0 9q-4.5 -2 0 -9Z" fill="#C4E1F6" stroke="#64748B" stroke-width="0.77" stroke-linejoin="round" stroke-linecap="round"/><path d="M128.0 22.0L128.0 55.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M128.0 64.0L122.9 53.8L133.1 53.8Z" fill="#C2590A"/><path d="M164.0 22.0L164.0 55.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M164.0 64.0L158.9 53.8L169.1 53.8Z" fill="#C2590A"/><path d="M200.0 22.0L200.0 55.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M200.0 64.0L194.9 53.8L205.1 53.8Z" fill="#C2590A"/><path d="M128.0 164.0L128.0 136.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M128.0 128.0L133.1 138.2L122.9 138.2Z" fill="#C2590A"/><path d="M164.0 164.0L164.0 136.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M164.0 128.0L169.1 138.2L158.9 138.2Z" fill="#C2590A"/><path d="M200.0 164.0L200.0 136.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M200.0 128.0L205.1 138.2L194.9 138.2Z" fill="#C2590A"/><text x="236.0" y="50.0" font-size="13" fill="#C2590A" text-anchor="start" font-weight="400">pression</text><text x="236.0" y="66.0" font-size="13" fill="#C2590A" text-anchor="start" font-weight="400">de l’air</text><text x="164.0" y="228.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">la pression est la même partout</text><path d="M436 46V122H487V170H505V122H556V46" fill="#FBFDFE" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="437.0" y="70.0" width="118.0" height="44.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/><rect x="439.0" y="114.0" width="114.0" height="5.0" rx="0" fill="#fff" stroke="#64748B" stroke-width="1.1"/><path d="M496 178q4.5 7 0 9q-4.5 -2 0 -9Z" fill="#C4E1F6" stroke="#64748B" stroke-width="0.77" stroke-linejoin="round" stroke-linecap="round"/><path d="M496 198q4.5 7 0 9q-4.5 -2 0 -9Z" fill="#C4E1F6" stroke="#64748B" stroke-width="0.77" stroke-linejoin="round" stroke-linecap="round"/><path d="M460.0 22.0L460.0 55.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M460.0 64.0L454.9 53.8L465.1 53.8Z" fill="#C2590A"/><path d="M496.0 22.0L496.0 55.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M496.0 64.0L490.9 53.8L501.1 53.8Z" fill="#C2590A"/><path d="M532.0 22.0L532.0 55.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M532.0 64.0L526.9 53.8L537.1 53.8Z" fill="#C2590A"/><path d="M460.0 146.0L460.0 136.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M460.0 128.0L465.1 138.2L454.9 138.2Z" fill="#C2590A"/><path d="M532.0 146.0L532.0 136.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M532.0 128.0L537.1 138.2L526.9 138.2Z" fill="#C2590A"/><text x="568.0" y="50.0" font-size="13" fill="#C2590A" text-anchor="start" font-weight="400">pression</text><text x="568.0" y="66.0" font-size="13" fill="#C2590A" text-anchor="start" font-weight="400">de l’air</text><text x="496.0" y="228.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">air aspiré : la pression pousse</text></svg>

<p>Au-dessus du liquide, l'air appuie. En dessous, il appuie autant, et seul le poids du liquide le fait descendre. Si l'on aspire l'air du dessous, l'équilibre est rompu&nbsp;: l'air ambiant pousse le liquide à travers le filtre. C'est ainsi qu'on boit à la paille.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 536 410" role="img" aria-label="Filtration sous vide légendée" font-family="system-ui, sans-serif"><g transform="translate(36 0) scale(1)"><rect x="59.0" y="40.0" width="6.0" height="360.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="28.0" y="392.0" width="224.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="54.0" y="208.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M62.0 214.0L154.0 214.0" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linecap="round" fill="none"/><path d="M151.0 208v12" fill="none" stroke="#A3AFBD" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M151.0 209H188.0M151.0 219H188.0" fill="none" stroke="#A3AFBD" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M214 262C270 252 290 268 352 258" fill="none" stroke="#E3B98F" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M156 196V240L108 372Q104 390 122 390H218Q236 390 232 372L184 240V196" fill="#F6FAFD" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M187 257L216 262M190 266L216 270" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M117 348H223L231 372Q234 388 218 388H122Q106 388 109 372Z" fill="#E9D5F2" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M112 84V146H162V228H178V146H228V84" fill="#FBFDFE" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M149 192H191L184 208H156Z" fill="#F0C7B8" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><rect x="115.0" y="137.0" width="110.0" height="5.0" rx="0" fill="#fff" stroke="#64748B" stroke-width="0.8800000000000001"/><path d="M118 136Q126 122 140 126T174 122T204 125T222 136Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M170 246q4.5 7 0 9q-4.5 -2 0 -9Z" fill="#C4E1F6" stroke="#64748B" stroke-width="0.77" stroke-linejoin="round" stroke-linecap="round"/><path d="M170 266q4.5 7 0 9q-4.5 -2 0 -9Z" fill="#C4E1F6" stroke="#64748B" stroke-width="0.77" stroke-linejoin="round" stroke-linecap="round"/><path d="M170 286q4.5 7 0 9q-4.5 -2 0 -9Z" fill="#C4E1F6" stroke="#64748B" stroke-width="0.77" stroke-linejoin="round" stroke-linecap="round"/><path d="M170 306q4.5 7 0 9q-4.5 -2 0 -9Z" fill="#C4E1F6" stroke="#64748B" stroke-width="0.77" stroke-linejoin="round" stroke-linecap="round"/><rect x="342.0" y="160.0" width="20.0" height="22.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M344 180L346 250H358L360 180" fill="#FBFDFE" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="338.0" y="246.0" width="28.0" height="24.0" rx="4" fill="#F0C7B8" stroke="#64748B" stroke-width="1.1"/><path d="M346 270V312H358V270" fill="#FBFDFE" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M348 312V392H356V312" fill="#DDEFFB" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M300 160Q352 118 352 160" fill="none" stroke="#A3AFBD" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M228.0 100.0L257.0 74.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="228.0" cy="100.0" r="2.4" fill="#64748B"/><text x="262.0" y="79.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">entonnoir Büchner</text><path d="M224.0 140.0L257.0 112.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="224.0" cy="140.0" r="2.4" fill="#64748B"/><text x="262.0" y="117.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">filtre en papier</text><path d="M132.0 130.0L53.0 92.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="132.0" cy="130.0" r="2.4" fill="#64748B"/><text x="48.0" y="97.1" font-size="15" fill="#1E293B" text-anchor="end" font-weight="500">solide</text><path d="M188.0 200.0L211.0 204.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="188.0" cy="200.0" r="2.4" fill="#64748B"/><text x="216.0" y="209.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">joint conique</text><path d="M214.0 322.0L257.0 318.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="214.0" cy="322.0" r="2.4" fill="#64748B"/><text x="262.0" y="323.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">fiole à vide</text><path d="M204.0 372.0L257.0 364.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="204.0" cy="372.0" r="2.4" fill="#64748B"/><text x="262.0" y="369.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">filtrat</text><path d="M360.0 220.0L387.0 216.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="360.0" cy="220.0" r="2.4" fill="#64748B"/><text x="392.0" y="221.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">trompe à eau</text><path d="M250.0 260.0L227.0 288.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="250.0" cy="260.0" r="2.4" fill="#64748B"/><text x="232.0" y="293.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">tuyau épais</text><path d="M62.0 300.0L45.0 300.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="62.0" cy="300.0" r="2.4" fill="#64748B"/><text x="40.0" y="305.1" font-size="15" fill="#1E293B" text-anchor="end" font-weight="500">potence</text></g></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">filtration sous vide</span> sépare rapidement un solide d'un liquide, grâce à une différence de <span class="imp nt-hole">pression</span>. Le liquide recueilli est le <span class="imp nt-hole">filtrat</span>.</p>
</div>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: filtrer sous vide</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Placer un filtre dans l'entonnoir Büchner et l'humecter</span> avec le solvant.</p>
<p class="nt-ece">Le filtre couvre tous les trous sans remonter sur les bords. Mouillé, il adhère au fond.</p></li>
<li><p><span class="nt-must">Mettre en marche l'aspiration, puis verser le mélange</span>.</p>
<p class="nt-ece">Fixer la fiole à vide à une potence&nbsp;: le tuyau épais la ferait basculer.</p></li>
<li><p><span class="nt-must">Rincer le solide avec un peu de solvant glacé</span>.</p>
<p class="nt-ece">D'abord «&nbsp;casser le vide&nbsp;»&nbsp;: débrancher le tuyau, puis fermer le robinet de la trompe. Dans l'autre ordre, l'eau du robinet remonterait dans la fiole. Verser le solvant, mélanger doucement, puis aspirer de nouveau.</p></li>
<li><p><span class="nt-must">Sécher le solide</span>.</p>
<p class="nt-ece">Le laisser à l'étuve, à une température inférieure à sa température de fusion.</p></li>
</ol>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Pourquoi rincer avec un solvant glacé&nbsp;?</p>
<p>L'eau tiède rincerait tout aussi bien les impuretés. Qu'aurait-on à y perdre&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le produit lui-même</span></summary>
<div class="nt-d-body">
<p>Même peu soluble, le produit se dissout un peu. Dans l'eau, l'acide benzoïque se dissout à raison de $\pu{3,4 g/L}$ à $\pu{25 °C}$, et de $\pu{1,7 g/L}$ à $\pu{0 °C}$. Rincer avec de l'eau glacée, et en petite quantité, limite cette perte.</p>
</div>
</details>

### Le produit est dissous&nbsp;: extraire {.nt-h3}

<p>L'arôme de banane, lui, est liquide&nbsp;: rien à filtrer. Mais il est très peu soluble dans l'eau, contrairement à l'acide éthanoïque. Il suffit de verser le mélange dans de l'eau salée&nbsp;: deux phases se séparent. S'il était mieux dissous, on lui offrirait un solvant qu'il préfère&nbsp;: c'est l'<a href="../cohesion">extraction liquide-liquide</a>.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 440 450" role="img" aria-label="Ampoule à décanter légendée" font-family="system-ui, sans-serif"><g transform="translate(8 0) scale(1)"><rect x="85.0" y="30.0" width="6.0" height="410.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="50.0" y="432.0" width="228.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><clipPath id="sy-amp"><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60"/></clipPath><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><g clip-path="url(#sy-amp)"><rect x="130.0" y="112.0" width="140.0" height="60.0" rx="0" fill="#FBE9B7" stroke="none" stroke-width="0"/><rect x="130.0" y="172.0" width="140.0" height="90.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/><path d="M130.0 172.0L270.0 172.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M130.0 112.0L270.0 112.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/></g><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="189.0" y="44.0" width="22.0" height="18.0" rx="3" fill="#F0C7B8" stroke="#64748B" stroke-width="1.1"/><rect x="187.0" y="262.0" width="26.0" height="12.0" rx="4" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><rect x="213.0" y="259.0" width="12.0" height="18.0" rx="3" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><path d="M88 196H160M160 196H240" fill="none" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linejoin="round" stroke-linecap="round"/><rect x="80.0" y="190.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M166 340V426H234V340" fill="#F6FAFD" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="167.0" y="396.0" width="66.0" height="29.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/><path d="M210.0 52.0L283.0 46.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="210.0" cy="52.0" r="2.4" fill="#64748B"/><text x="288.0" y="51.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">bouchon</text><path d="M234.0 134.0L283.0 124.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="234.0" cy="134.0" r="2.4" fill="#64748B"/><text x="288.0" y="129.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">phase organique</text><path d="M222.0 192.0L283.0 180.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="222.0" cy="192.0" r="2.4" fill="#64748B"/><text x="288.0" y="185.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">phase aqueuse</text><path d="M213.0 228.0L283.0 226.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="213.0" cy="228.0" r="2.4" fill="#64748B"/><text x="288.0" y="231.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">ampoule à décanter</text><path d="M224.0 268.0L283.0 272.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="224.0" cy="268.0" r="2.4" fill="#64748B"/><text x="288.0" y="277.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">robinet</text><path d="M234.0 372.0L283.0 366.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="234.0" cy="372.0" r="2.4" fill="#64748B"/><text x="288.0" y="371.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">bécher</text><path d="M88.0 110.0L67.0 110.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="88.0" cy="110.0" r="2.4" fill="#64748B"/><text x="62.0" y="115.1" font-size="15" fill="#1E293B" text-anchor="end" font-weight="500">potence</text></g></svg>

<p>La phase organique, moins dense, est au-dessus. Elle contient le produit, mais aussi un peu d'acide, un peu d'eau, et le solvant extracteur si l'on en a utilisé un. Trois opérations les éliminent.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 720 230" role="img" aria-label="Après l’extraction : laver, sécher, évaporer le solvant" font-family="system-ui, sans-serif"><rect x="4" y="4" width="230" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="119.0" y="212.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">laver</text><rect x="245" y="4" width="230" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="360.0" y="212.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">sécher</text><rect x="486" y="4" width="230" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="601.0" y="212.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">évaporer</text><g transform="translate(0 -4) scale(0.42)"><rect x="85.0" y="30.0" width="6.0" height="410.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="50.0" y="432.0" width="228.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><clipPath id="sy-amp"><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60"/></clipPath><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><g clip-path="url(#sy-amp)"><rect x="130.0" y="112.0" width="140.0" height="60.0" rx="0" fill="#FBE9B7" stroke="none" stroke-width="0"/><rect x="130.0" y="172.0" width="140.0" height="90.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/><path d="M130.0 172.0L270.0 172.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M130.0 112.0L270.0 112.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/></g><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="189.0" y="44.0" width="22.0" height="18.0" rx="3" fill="#F0C7B8" stroke="#64748B" stroke-width="1.1"/><rect x="187.0" y="262.0" width="26.0" height="12.0" rx="4" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><rect x="213.0" y="259.0" width="12.0" height="18.0" rx="3" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><path d="M88 196H160M160 196H240" fill="none" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linejoin="round" stroke-linecap="round"/><rect x="80.0" y="190.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M166 340V426H234V340" fill="#F6FAFD" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="167.0" y="396.0" width="66.0" height="29.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/></g><text x="184.0" y="60.0" font-size="13" fill="#1F78C8" text-anchor="middle" font-weight="400">eau salée</text><text x="184.0" y="78.0" font-size="13" fill="#D63B3B" text-anchor="middle" font-weight="400">impuretés</text><path d="M346 34V74L308 164Q305 178 318 178H402Q415 178 412 164L374 74V34" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M327 118H393L412 164Q415 177 402 177H318Q305 177 308 164Z" fill="#FBE9B7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><circle cx="400.1" cy="174.4" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="323.5" cy="175.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="389.5" cy="175.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="343.1" cy="168.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="369.3" cy="170.8" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="329.9" cy="171.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="353.9" cy="169.7" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="403.5" cy="171.0" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="399.5" cy="170.8" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="339.6" cy="174.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="319.2" cy="170.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="344.0" cy="175.0" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="349.4" cy="171.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="365.3" cy="172.2" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="336.8" cy="171.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="328.0" cy="175.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="360.9" cy="168.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="332.0" cy="175.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="394.6" cy="173.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="395.8" cy="168.2" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="383.1" cy="174.8" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="402.3" cy="171.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="400.6" cy="171.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="378.9" cy="168.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="356.6" cy="170.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="397.4" cy="174.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="360.1" cy="173.7" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="393.7" cy="171.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="395.2" cy="169.7" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="397.0" cy="174.4" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="379.7" cy="172.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="344.6" cy="175.7" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="377.6" cy="170.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="339.6" cy="166.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><rect x="4" y="4" width="230" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="119.0" y="212.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">laver</text><rect x="245" y="4" width="230" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="360.0" y="212.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">sécher</text><rect x="486" y="4" width="230" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="601.0" y="212.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">évaporer</text><g transform="translate(0 -4) scale(0.42)"><rect x="85.0" y="30.0" width="6.0" height="410.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="50.0" y="432.0" width="228.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><clipPath id="sy-amp"><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60"/></clipPath><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><g clip-path="url(#sy-amp)"><rect x="130.0" y="112.0" width="140.0" height="60.0" rx="0" fill="#FBE9B7" stroke="none" stroke-width="0"/><rect x="130.0" y="172.0" width="140.0" height="90.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/><path d="M130.0 172.0L270.0 172.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M130.0 112.0L270.0 112.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/></g><path d="M192 60V76C138 88 138 170 193 244V292H207V244C262 170 262 88 208 76V60" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="189.0" y="44.0" width="22.0" height="18.0" rx="3" fill="#F0C7B8" stroke="#64748B" stroke-width="1.1"/><rect x="187.0" y="262.0" width="26.0" height="12.0" rx="4" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><rect x="213.0" y="259.0" width="12.0" height="18.0" rx="3" fill="#D63B3B" stroke="#64748B" stroke-width="1.1"/><path d="M88 196H160M160 196H240" fill="none" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linejoin="round" stroke-linecap="round"/><rect x="80.0" y="190.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M166 340V426H234V340" fill="#F6FAFD" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="167.0" y="396.0" width="66.0" height="29.0" rx="0" fill="#C4E1F6" stroke="none" stroke-width="0"/></g><text x="184.0" y="60.0" font-size="13" fill="#1F78C8" text-anchor="middle" font-weight="400">eau salée</text><text x="184.0" y="78.0" font-size="13" fill="#D63B3B" text-anchor="middle" font-weight="400">impuretés</text><path d="M346 34V74L308 164Q305 178 318 178H402Q415 178 412 164L374 74V34" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M327 118H393L412 164Q415 177 402 177H318Q305 177 308 164Z" fill="#FBE9B7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><circle cx="400.1" cy="174.4" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="323.5" cy="175.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="389.5" cy="175.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="343.1" cy="168.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="369.3" cy="170.8" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="329.9" cy="171.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="353.9" cy="169.7" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="403.5" cy="171.0" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="399.5" cy="170.8" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="339.6" cy="174.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="319.2" cy="170.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="344.0" cy="175.0" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="349.4" cy="171.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="365.3" cy="172.2" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="336.8" cy="171.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="328.0" cy="175.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="360.9" cy="168.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="332.0" cy="175.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="394.6" cy="173.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="395.8" cy="168.2" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="383.1" cy="174.8" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="402.3" cy="171.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="400.6" cy="171.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="378.9" cy="168.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="356.6" cy="170.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="397.4" cy="174.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="360.1" cy="173.7" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="393.7" cy="171.9" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="395.2" cy="169.7" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="397.0" cy="174.4" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="379.7" cy="172.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="344.6" cy="175.7" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="377.6" cy="170.5" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><circle cx="339.6" cy="166.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.8"/><path d="M346 34V74L308 164Q305 178 318 178H402Q415 178 412 164L374 74V34" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><text x="418.0" y="50.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">poudre</text><text x="418.0" y="68.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">avide d’eau</text><path d="M575.3 62.0V97.1A42 42 0 1 0 594.7 97.1V62.0" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M545.4 146.4A40.5 40.5 0 0 0 624.6 146.4Z" fill="#FBE9B7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M573.3 62.0M575.3 62.0V97.1A42 42 0 1 0 594.7 97.1V62.0" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M565.0 62.0L565.0 42.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M565.0 34.0L570.1 44.2L559.9 44.2Z" fill="#C2590A"/><path d="M575.0 54.0L575.0 34.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M575.0 26.0L580.1 36.2L569.9 36.2Z" fill="#C2590A"/><path d="M585.0 62.0L585.0 42.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M585.0 34.0L590.1 44.2L579.9 44.2Z" fill="#C2590A"/><path d="M595.0 54.0L595.0 34.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M595.0 26.0L600.1 36.2L589.9 36.2Z" fill="#C2590A"/><path d="M605.0 62.0L605.0 42.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M605.0 34.0L610.1 44.2L599.9 44.2Z" fill="#C2590A"/><text x="651.0" y="62.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">pression</text><text x="651.0" y="80.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">réduite</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Après l'extraction</p>
<ul class="nt-facts">
<li>Le <span class="imp nt-hole">lavage</span>&nbsp;: on agite la phase organique avec de l'eau, souvent salée. Les impuretés solubles dans l'eau y passent, et l'on jette la phase aqueuse.</li>
<li>Le <span class="imp nt-hole">séchage</span>&nbsp;: un solide anhydre, comme le sulfate de magnésium, capte les dernières traces d'eau. On le retire par filtration.</li>
<li>L'<span class="imp nt-hole">élimination du solvant</span>&nbsp;: on évapore le solvant, bien plus volatil que le produit.</li>
</ul>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Un lavage qui mousse</p>
<p>Pour ôter l'acide éthanoïque de la phase organique, on la lave avec une solution d'hydrogénocarbonate de sodium $\ce{Na+ + HCO3-}$. Un gaz se dégage, et il faut ouvrir souvent le robinet. Pourquoi cette solution est-elle plus efficace que l'eau pure&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Elle change l'acide en ion</span></summary>
<div class="nt-d-body">
<p>L'acide réagit avec l'ion hydrogénocarbonate&nbsp;:</p>
<p class="nt-center sy-eq">$\ce{C2H4O2 + HCO3- -> C2H3O2- + CO2 + H2O}$</p>
<p>L'ion éthanoate, chargé, est bien plus soluble dans l'eau que dans la phase organique&nbsp;: il quitte celle-ci entièrement. Le gaz est du dioxyde de carbone. S'il s'accumulait, le bouchon sauterait.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Évaporer sans trop chauffer</span></summary>
<div class="nt-d-body">
<p>Un liquide bout quand ses molécules parviennent à écarter l'air qui appuie dessus. Si l'on aspire une partie de l'air, il bout à une température plus basse&nbsp;: l'éthanol, qui bout à $\pu{78 °C}$ à la pression atmosphérique, bout vers $\pu{30 °C}$ sous un dixième de cette pression.</p>
<p>L'<b>évaporateur rotatif</b> exploite cet effet. Le ballon tourne dans un bain tiède, sous pression réduite&nbsp;; la rotation étale le liquide en un film mince qui s'évapore vite. Le solvant se condense plus loin et peut resservir, le produit reste dans le ballon.</p>
<p class="nt-center"><img class="sy-img" src="/evaporotatif.png" alt="Évaporateur rotatif" style="width:230px" loading="lazy"></p>
</div>
</details>

## Purifier {.nt-h2}

### Un solide&nbsp;: la recristallisation {.nt-h3}

<p>Les cristaux recueillis ont emprisonné un peu d'impuretés. Pour les libérer, il faut tout dissoudre… puis récupérer le produit, et lui seul. Une propriété le permet&nbsp;: la plupart des solides sont beaucoup plus solubles à chaud qu'à froid.</p>

<div class="nt-lab" id="lab-recrist">
<p class="nt-tag"><i class="fa-solid fa-snowflake"></i>Animation</p>
<p class="nt-lab-title">Dissoudre à chaud, récupérer à froid</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Lors d'une <span class="imp nt-hole">recristallisation</span>, on dissout le produit brut à chaud dans un <span class="imp nt-hole">minimum</span> de solvant, puis on laisse refroidir. Le produit cristallise&nbsp;; les impuretés, peu abondantes, restent <span class="imp nt-hole">dissoutes</span>. On filtre ensuite sous vide.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Le bon solvant dissout le produit&nbsp;:</p>
<ul class="nt-facts">
<li>très bien à <span class="imp nt-hole">chaud</span>, pour tout dissoudre&nbsp;;</li>
<li>très mal à <span class="imp nt-hole">froid</span>, pour tout récupérer.</li>
</ul>
<p>Il doit garder les impuretés dissoutes, même à froid.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Combien d'eau faut-il&nbsp;?</p>
<p>On veut recristalliser $\pu{5,0 g}$ d'acide benzoïque dans l'eau. Sa solubilité vaut $\pu{56 g/L}$ à $\pu{100 °C}$ et $\pu{1,7 g/L}$ à $\pu{0 °C}$. Quel volume d'eau utiliser, et quelle masse perdra-t-on&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un peu moins de 100 mL</span></summary>
<div class="nt-d-body">
<p>À chaud, il faut au moins $V = \dfrac{m}{s} = \dfrac{\pu{5,0 g}}{\pu{56 g/L}} = \pu{0,089 L}$. On prend un peu plus, par exemple $\pu{100 mL}$.</p>
<p>À $\pu{0 °C}$, cette eau retient encore $1{,}7 \times 0{,}100 = \pu{0,17 g}$ de produit&nbsp;: on en récupère au mieux 97&nbsp;%. Avec trois fois plus d'eau, on en perdrait trois fois plus.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi les cristaux trient</span></summary>
<div class="nt-d-body">
<p>Un cristal est un empilement régulier de molécules identiques. Pendant qu'il grandit, une molécule étrangère qui se présente à sa surface y est mal ajustée&nbsp;: elle repart vite dans la solution, et une bonne prend sa place. Encore faut-il lui en laisser le temps. Un refroidissement brutal emprisonne les intruses, un refroidissement <b>lent</b> donne de gros cristaux, très purs.</p>
</div>
</details>

### Un liquide&nbsp;: la distillation fractionnée {.nt-h3}

<p>L'arôme de banane bout à $\pu{142 °C}$, l'alcool dont il provient à $\pu{131 °C}$. Suffit-il de chauffer à $\pu{135 °C}$ pour que l'alcool s'en aille seul&nbsp;? Non&nbsp;: dans un mélange, les deux s'évaporent ensemble. Mais la vapeur est plus <b>riche</b> que le liquide en espèce volatile. Condensons-la, et recommençons.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 700 236" role="img" aria-label="Chaque vaporisation enrichit la vapeur en espèce volatile : 50, 71, 85, 93, 97 pour cent" font-family="system-ui, sans-serif"><rect x="26.0" y="24.0" width="88.0" height="150.0" rx="8" fill="#F9D3B4" stroke="none" stroke-width="1"/><rect x="26.0" y="24.0" width="88.0" height="75.0" rx="8" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="70.0" y="104.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">50 %</text><text x="70.0" y="200.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">mélange</text><path d="M120.0 98.0L153.3 98.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M160.0 98.0L151.6 102.2L151.6 93.8Z" fill="#94A3B8"/><rect x="166.0" y="24.0" width="88.0" height="150.0" rx="8" fill="#F9D3B4" stroke="none" stroke-width="1"/><rect x="166.0" y="24.0" width="88.0" height="106.2" rx="8" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="210.0" y="104.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">71 %</text><text x="210.0" y="200.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">1 vaporisation</text><path d="M260.0 98.0L293.3 98.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M300.0 98.0L291.6 102.2L291.6 93.8Z" fill="#94A3B8"/><rect x="306.0" y="24.0" width="88.0" height="150.0" rx="8" fill="#F9D3B4" stroke="none" stroke-width="1"/><rect x="306.0" y="24.0" width="88.0" height="128.6" rx="8" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="350.0" y="104.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">86 %</text><text x="350.0" y="200.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">2 vaporisations</text><path d="M400.0 98.0L433.3 98.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M440.0 98.0L431.6 102.2L431.6 93.8Z" fill="#94A3B8"/><rect x="446.0" y="24.0" width="88.0" height="150.0" rx="8" fill="#F9D3B4" stroke="none" stroke-width="1"/><rect x="446.0" y="24.0" width="88.0" height="140.7" rx="8" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="490.0" y="104.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">94 %</text><text x="490.0" y="200.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">3 vaporisations</text><path d="M540.0 98.0L573.3 98.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M580.0 98.0L571.6 102.2L571.6 93.8Z" fill="#94A3B8"/><rect x="586.0" y="24.0" width="88.0" height="150.0" rx="8" fill="#F9D3B4" stroke="none" stroke-width="1"/><rect x="586.0" y="24.0" width="88.0" height="146.2" rx="8" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="630.0" y="104.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">97 %</text><text x="630.0" y="200.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">4 vaporisations</text><text x="350.0" y="228.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">part de l’espèce la plus volatile</text></svg>

<p class="nt-note">Calcul pour un mélange de cyclohexane et de toluène, en ne prélevant à chaque fois que les premières gouttes.</p>

<p>C'est ce que fait une colonne à distiller. À chaque pointe de verre, des vapeurs se condensent, retombent, se vaporisent de nouveau. Une seule colonne accomplit ainsi des dizaines de petites distillations.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 756 480" role="img" aria-label="Montage de distillation fractionnée légendé" font-family="system-ui, sans-serif"><g transform="translate(106 0) scale(1)"><rect x="59.0" y="60.0" width="6.0" height="410.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="24.0" y="462.0" width="228.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="389.0" y="182.0" width="6.0" height="288.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="362.0" y="462.0" width="52.0" height="8.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="384.0" y="190.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M131.4 426.0L220.6 456.0" stroke="#A3AFBD" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M220.6 426.0L131.4 456.0" stroke="#A3AFBD" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="176.0" cy="441.0" r="3.2" fill="#A3AFBD"/><rect x="114.0" y="420.0" width="124.0" height="7.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="0"/><rect x="114.0" y="455.0" width="124.0" height="7.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M116.2 365.3H130.1A46.2 46.2 0 0 0 221.9 365.3H235.8V413.7Q235.8 419.8 229.7 419.8H122.3Q116.2 419.8 116.2 413.7Z" fill="#F3DDCB" stroke="#B4764A" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M165.9 292.0V317.2A44 44 0 1 0 186.1 317.2V292.0" fill="#F6FAFD" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M133.6 363.5A42.5 42.5 0 0 0 218.4 363.5Z" fill="#C4E1F6" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><circle cx="162.8" cy="396.1" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="172.5" cy="399.6" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="183.0" cy="398.3" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.77"/><circle cx="191.0" cy="395.2" r="2.4" fill="#fff" stroke="#64748B" stroke-width="0.77"/><path d="M163.9 292.0M165.9 292.0V317.2A44 44 0 1 0 186.1 317.2V292.0" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(214 116) rotate(24)"><rect x="26.0" y="-17.0" width="176.0" height="34.0" rx="8" fill="#DDEFFB" stroke="#64748B" stroke-width="1.6"/><path d="M-28 -5H250M-28 5H250" fill="none" stroke="#64748B" stroke-width="1.2000000000000002" stroke-linejoin="round" stroke-linecap="round"/><rect x="-28.0" y="-5.0" width="278.0" height="10.0" rx="0" fill="#FBFDFE" stroke="none" stroke-width="0"/><path d="M44 -17v-14M184 17v14" fill="none" stroke="#64748B" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g><path d="M440 214Q452 219 452 232V262H442V238Q442 228 434 224" fill="#FBFDFE" stroke="#64748B" stroke-width="1.2000000000000002" stroke-linejoin="round" stroke-linecap="round"/><path d="M163 82V296H189V126L210 121L214 109L189 104V82" fill="#FBFDFE" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M164 146l13 9M188 157l-13 9M164 168l13 9M188 179l-13 9M164 190l13 9M188 201l-13 9M164 212l13 9M188 223l-13 9M164 234l13 9M188 245l-13 9M164 256l13 9M188 267l-13 9" fill="none" stroke="#64748B" stroke-width="1.2000000000000002" stroke-linejoin="round" stroke-linecap="round"/><rect x="160.0" y="286.0" width="32.0" height="18.0" rx="2" fill="#FBFDFE" stroke="#64748B" stroke-width="1.4"/><rect x="161.0" y="74.0" width="30.0" height="16.0" rx="3" fill="#F0C7B8" stroke="#64748B" stroke-width="1.1"/><rect x="173.0" y="20.0" width="6.0" height="92.0" rx="3" fill="#fff" stroke="#64748B" stroke-width="1.1"/><path d="M176.0 50.0L176.0 106.0" stroke="#D63B3B" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="176.0" cy="110.0" r="5.0" fill="#D63B3B"/><rect x="54.0" y="302.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M62.0 308.0L163.0 308.0" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linecap="round" fill="none"/><path d="M160.0 302v12" fill="none" stroke="#A3AFBD" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M160.0 303H191.0M160.0 313H191.0" fill="none" stroke="#A3AFBD" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><rect x="54.0" y="208.0" width="16.0" height="12.0" rx="3" fill="#A3AFBD" stroke="none" stroke-width="0"/><path d="M62.0 214.0L162.0 214.0" stroke="#A3AFBD" stroke-width="2.4000000000000004" stroke-linecap="round" fill="none"/><path d="M159.0 208v12" fill="none" stroke="#A3AFBD" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M159.0 209H192.0M159.0 219H192.0" fill="none" stroke="#A3AFBD" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><rect x="433.0" y="407.6" width="28.0" height="50.4" rx="2" fill="#C4E1F6" stroke="none" stroke-width="0"/><path d="M432 292V460H462V292" fill="none" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="423.0" y="460.0" width="48.0" height="5.0" rx="2" fill="#64748B" stroke="none" stroke-width="0"/><path d="M455.0 334.0L462.0 334.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M455.0 362.6L462.0 362.6" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M455.0 391.1L462.0 391.1" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M455.0 419.7L462.0 419.7" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M447 268q4.5 7 0 9q-4.5 -2 0 -9Z" fill="#C4E1F6" stroke="#64748B" stroke-width="0.77" stroke-linejoin="round" stroke-linecap="round"/><path d="M350.0 246.0L360.4 231.2" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M364.0 226.0L362.7 234.7L356.2 230.2Z" fill="#2A8FD6"/><path d="M270.0 98.0L279.0 81.5" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M282.0 76.0L281.7 84.8L274.7 81.0Z" fill="#2A8FD6"/><path d="M179.0 40.0L209.0 40.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="179.0" cy="40.0" r="2.4" fill="#64748B"/><text x="214.0" y="45.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">thermomètre</text><path d="M163.0 180.0L45.0 166.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="163.0" cy="180.0" r="2.4" fill="#64748B"/><text x="40.0" y="171.1" font-size="15" fill="#1E293B" text-anchor="end" font-weight="500">colonne à distiller</text><path d="M212.0 336.0L251.0 322.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="212.0" cy="336.0" r="2.4" fill="#64748B"/><text x="256.0" y="327.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">ballon</text><path d="M194.0 372.0L251.0 356.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="194.0" cy="372.0" r="2.4" fill="#64748B"/><text x="256.0" y="361.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">mélange à séparer</text><path d="M232.0 412.0L251.0 412.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="232.0" cy="412.0" r="2.4" fill="#64748B"/><text x="256.0" y="417.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">chauffe-ballon</text><path d="M332.0 152.0L351.0 118.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="332.0" cy="152.0" r="2.4" fill="#64748B"/><text x="356.0" y="123.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">réfrigérant droit</text><path d="M369.0 220.0L365.0 266.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="369.0" cy="220.0" r="2.4" fill="#64748B"/><text x="360.0" y="271.1" font-size="15" fill="#1E293B" text-anchor="end" font-weight="500">entrée de l’eau</text><path d="M266.0 106.0L295.0 72.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="266.0" cy="106.0" r="2.4" fill="#64748B"/><text x="300.0" y="77.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">sortie de l’eau</text><path d="M456.0 440.0L481.0 430.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="456.0" cy="440.0" r="2.4" fill="#64748B"/><text x="486.0" y="435.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">distillat</text><path d="M461.0 330.0L481.0 330.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="461.0" cy="330.0" r="2.4" fill="#64748B"/><text x="486.0" y="335.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">éprouvette graduée</text></g></svg>

<div class="nt-lab" id="lab-distil">
<p class="nt-tag"><i class="fa-solid fa-chart-line"></i>Animation</p>
<p class="nt-lab-title">Avec ou sans colonne&nbsp;?</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>La <span class="imp nt-hole">distillation fractionnée</span> sépare des liquides miscibles dont les températures d'<span class="imp nt-hole">ébullition</span> sont différentes.</li>
<li>Le liquide recueilli est le <span class="imp nt-hole">distillat</span>. Il contient d'abord l'espèce la plus <span class="imp nt-hole">volatile</span>, celle dont la température d'ébullition est la plus basse.</li>
</ul>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Un <span class="imp nt-hole">palier</span> de température en tête de colonne indique qu'une seule espèce distille. Quand la température remonte, on change de récipient.</p>
</div>

### Choisir la méthode {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 720 330" role="img" aria-label="Choisir une méthode : le produit est-il dissous ? est-il solide ou liquide ?" font-family="system-ui, sans-serif"><text x="8.0" y="30.0" font-size="16" fill="#4C8A1F" text-anchor="start" font-weight="600">2. isoler</text><text x="8.0" y="196.0" font-size="16" fill="#1F78C8" text-anchor="start" font-weight="600">3. purifier</text><rect x="260.0" y="8.0" width="300.0" height="44.0" rx="12" fill="#EEF2F7" stroke="none" stroke-width="1"/><text x="410.0" y="35.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">Le produit est-il dissous ?</text><path d="M330.0 54.0L268.2 79.4" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M262.0 82.0L268.2 74.9L271.3 82.7Z" fill="#94A3B8"/><path d="M490.0 54.0L551.8 79.4" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M558.0 82.0L548.7 82.7L551.8 74.9Z" fill="#94A3B8"/><text x="272.0" y="64.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">non</text><text x="548.0" y="64.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">oui</text><rect x="145.0" y="88.0" width="190.0" height="44.0" rx="12" fill="#D8F0D2" stroke="none" stroke-width="1"/><text x="240.0" y="115.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">filtration sous vide</text><rect x="426.0" y="88.0" width="292.0" height="56.0" rx="12" fill="#D8F0D2" stroke="none" stroke-width="1"/><text x="572.0" y="112.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">extraction par solvant</text><text x="572.0" y="130.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">+ lavage, séchage, évaporation</text><rect x="260.0" y="172.0" width="300.0" height="44.0" rx="12" fill="#EEF2F7" stroke="none" stroke-width="1"/><text x="410.0" y="199.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">Le produit est-il solide ?</text><path d="M330.0 218.0L268.2 243.4" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M262.0 246.0L268.2 238.9L271.3 246.7Z" fill="#94A3B8"/><path d="M490.0 218.0L551.8 243.4" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M558.0 246.0L548.7 246.7L551.8 238.9Z" fill="#94A3B8"/><text x="272.0" y="228.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">oui</text><text x="548.0" y="228.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">non</text><rect x="145.0" y="252.0" width="190.0" height="44.0" rx="12" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="240.0" y="279.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">recristallisation</text><rect x="470.0" y="252.0" width="220.0" height="44.0" rx="12" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="580.0" y="279.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">distillation fractionnée</text></svg>

<div class="nt-lab nt-quizlab" id="tr-methode">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Quelle méthode&nbsp;?</p>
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

<div class="nt-lab" id="tr-legende">
<p class="nt-tag"><i class="fa-solid fa-pen"></i>Entraînement</p>
<p class="nt-lab-title">Légender un montage</p>
<div class="le-w"></div>
</div>

## Analyser {.nt-h2}

<p>On a obtenu un solide blanc, ou un liquide incolore. Est-ce la bonne espèce&nbsp;? Est-elle seule&nbsp;? Ce sont deux questions différentes&nbsp;: <b>identité</b> et <b>pureté</b>.</p>

### Un solide&nbsp;: la température de fusion {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 660 230" role="img" aria-label="Un solide pur est bien rangé ; une impureté dérange l’empilement et abaisse la température de fusion" font-family="system-ui, sans-serif"><rect x="4" y="4" width="320" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="336" y="4" width="320" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><circle cx="70.5" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="95.5" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="120.5" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="145.5" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="170.5" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="195.5" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="220.5" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="245.5" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="83.0" cy="62.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="108.0" cy="62.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="133.0" cy="62.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="158.0" cy="62.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="183.0" cy="62.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="208.0" cy="62.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="233.0" cy="62.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="258.0" cy="62.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="70.5" cy="84.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="95.5" cy="84.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="120.5" cy="84.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="145.5" cy="84.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="170.5" cy="84.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="195.5" cy="84.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="220.5" cy="84.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="245.5" cy="84.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="83.0" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="108.0" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="133.0" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="158.0" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="183.0" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="208.0" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="233.0" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="258.0" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="70.5" cy="128.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="95.5" cy="128.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="120.5" cy="128.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="145.5" cy="128.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="170.5" cy="128.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="195.5" cy="128.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="220.5" cy="128.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="245.5" cy="128.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><text x="164.0" y="176.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">pur</text><text x="164.0" y="202.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">fond à une température précise</text><circle cx="400.6" cy="42.8" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="425.0" cy="41.2" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="449.7" cy="38.5" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="480.9" cy="38.3" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="503.5" cy="39.8" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="527.2" cy="40.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="550.4" cy="42.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="574.7" cy="38.4" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="411.7" cy="60.6" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="439.4" cy="64.4" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="464.2" cy="59.7" r="15" fill="#FAD0CE" stroke="#D63B3B" stroke-width="1.1"/><circle cx="488.4" cy="64.9" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="512.0" cy="62.7" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="539.2" cy="63.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="563.9" cy="63.1" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="590.0" cy="62.9" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="405.2" cy="84.5" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="425.1" cy="81.4" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="455.5" cy="83.9" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="475.4" cy="86.7" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="503.0" cy="85.4" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="530.1" cy="82.7" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="551.5" cy="86.3" r="15" fill="#FAD0CE" stroke="#D63B3B" stroke-width="1.1"/><circle cx="575.0" cy="85.6" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="412.3" cy="107.1" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="441.4" cy="108.7" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="467.3" cy="106.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="487.9" cy="103.9" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="515.2" cy="106.1" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="537.1" cy="108.4" r="15" fill="#FAD0CE" stroke="#D63B3B" stroke-width="1.1"/><circle cx="565.1" cy="107.2" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="588.1" cy="104.5" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="399.2" cy="127.1" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="425.9" cy="127.5" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="451.7" cy="130.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="480.2" cy="126.1" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="501.8" cy="126.0" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="528.6" cy="130.8" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="550.5" cy="129.6" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><circle cx="576.1" cy="125.1" r="11.4" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><text x="496.0" y="176.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">avec des impuretés</text><text x="496.0" y="202.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">fond plus tôt, et peu à peu</text></svg>

<p>Dans un cristal pur, chaque molécule est à sa place, solidement tenue par ses voisines. Une impureté désorganise l'empilement&nbsp;: il s'effondre plus facilement. C'est pour cela qu'on jette du sel sur les routes verglacées&nbsp;: la glace salée fond bien en dessous de $\pu{0 °C}$.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>Une espèce pure fond à une température <span class="imp nt-hole">précise</span>, qui permet de l'identifier.</li>
<li>Une espèce impure fond à une température plus <span class="imp nt-hole">basse</span>, et sur un intervalle de plusieurs degrés.</li>
</ul>
</div>

<p>On mesure cette température avec un <b>banc Kofler</b>&nbsp;: une plaque métallique chauffée à une extrémité, dont la température varie régulièrement de $\pu{50 °C}$ à $\pu{250 °C}$.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 700 210" role="img" aria-label="Banc Kofler : des cristaux poussés vers le chaud fondent au point où la température est celle de fusion" font-family="system-ui, sans-serif"><defs><linearGradient id="kfpage"><stop offset="0" stop-color="#FAD0CE"/><stop offset="1" stop-color="#BBDCF5"/></linearGradient></defs><rect x="30.0" y="92.0" width="640.0" height="52.0" rx="8" fill="url(#kfpage)" stroke="#94A3B8" stroke-width="1.1"/><path d="M670.0 144.0L670.0 154.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="662.0" y="172.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">50 °C</text><path d="M510.0 144.0L510.0 154.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="510.0" y="172.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">100 °C</text><path d="M350.0 144.0L350.0 154.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="350.0" y="172.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">150 °C</text><path d="M190.0 144.0L190.0 154.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="190.0" y="172.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">200 °C</text><path d="M30.0 144.0L30.0 154.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="38.0" y="172.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">250 °C</text><path d="M493.9 119.1L491.6 123.1L487.0 123.1L484.7 119.1L487.0 115.2L491.6 115.2Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M513.7 120.7L511.4 124.7L506.8 124.7L504.5 120.7L506.8 116.7L511.4 116.7Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M552.1 106.7L549.8 110.7L545.2 110.7L542.9 106.7L545.2 102.7L549.8 102.7Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M460.2 126.8L457.9 130.8L453.3 130.8L451.0 126.8L453.3 122.8L457.9 122.8Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M497.1 111.1L494.8 115.1L490.2 115.1L487.9 111.1L490.2 107.1L494.8 107.1Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M607.5 117.2L605.2 121.2L600.6 121.2L598.3 117.2L600.6 113.2L605.2 113.2Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M583.7 117.4L581.4 121.4L576.8 121.4L574.5 117.4L576.8 113.4L581.4 113.4Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M554.1 108.9L551.8 112.9L547.2 112.9L544.9 108.9L547.2 104.9L551.8 104.9Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M553.4 127.6L551.1 131.6L546.5 131.6L544.2 127.6L546.5 123.6L551.1 123.6Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M536.7 124.3L534.4 128.3L529.8 128.3L527.5 124.3L529.8 120.3L534.4 120.3Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M558.9 106.7L556.6 110.6L552.0 110.6L549.7 106.7L552.0 102.7L556.6 102.7Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M571.9 120.4L569.6 124.4L565.0 124.4L562.7 120.4L565.0 116.4L569.6 116.4Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M503.4 105.8L501.1 109.8L496.5 109.8L494.2 105.8L496.5 101.8L501.1 101.8Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M588.0 117.3L585.7 121.3L581.1 121.3L578.8 117.3L581.1 113.3L585.7 113.3Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M566.0 127.8L563.7 131.8L559.1 131.8L556.8 127.8L559.1 123.9L563.7 123.9Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M565.3 128.9L563.0 132.9L558.4 132.9L556.1 128.9L558.4 125.0L563.0 125.0Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M517.4 125.8L515.1 129.8L510.5 129.8L508.2 125.8L510.5 121.8L515.1 121.8Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M524.9 129.3L522.6 133.3L518.0 133.3L515.7 129.3L518.0 125.3L522.6 125.3Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M590.0 107.5L587.7 111.5L583.1 111.5L580.8 107.5L583.1 103.6L587.7 103.6Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M478.6 110.6L476.3 114.6L471.7 114.6L469.4 110.6L471.7 106.7L476.3 106.7Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M603.0 116.3L600.7 120.3L596.1 120.3L593.8 116.3L596.1 112.4L600.7 112.4Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M552.2 112.8L549.9 116.8L545.3 116.8L543.0 112.8L545.3 108.8L549.9 108.8Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M534.3 115.0L532.0 119.0L527.4 119.0L525.1 115.0L527.4 111.0L532.0 111.0Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M510.8 120.2L508.5 124.2L503.9 124.2L501.6 120.2L503.9 116.2L508.5 116.2Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M545.8 128.5L543.5 132.5L538.9 132.5L536.6 128.5L538.9 124.5L543.5 124.5Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><path d="M560.5 129.2L558.2 133.1L553.6 133.1L551.3 129.2L553.6 125.2L558.2 125.2Z" fill="#F7E6B5" stroke="#B98A1C" stroke-width="1.1"/><ellipse cx="364.2" cy="129.8" rx="7.7" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><ellipse cx="415.5" cy="126.7" rx="8.9" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><ellipse cx="360.7" cy="119.7" rx="7.9" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><ellipse cx="412.0" cy="126.0" rx="7.3" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><ellipse cx="406.5" cy="107.5" rx="8.4" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><ellipse cx="354.4" cy="108.1" rx="8.2" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><ellipse cx="397.2" cy="109.6" rx="6.2" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><ellipse cx="370.7" cy="126.9" rx="5.2" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><ellipse cx="382.1" cy="107.1" rx="7.9" ry="4.2" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><path d="M629.6 72.0L517.8 72.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M509.6 72.0L519.8 66.9L519.8 77.1Z" fill="#1E293B"/><text x="569.6" y="58.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">on pousse les cristaux</text><path d="M439.6 40.0L439.6 146.0" stroke="#D63B3B" stroke-width="1.5" stroke-linecap="round" fill="none" stroke-dasharray="5 5"/><text x="431.6" y="46.0" font-size="15" fill="#D63B3B" text-anchor="end" font-weight="600">122 °C : température de fusion</text><text x="521.6" y="198.0" font-size="15" fill="#B98A1C" text-anchor="middle" font-weight="600">solide</text><text x="389.6" y="198.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">liquide</text></svg>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: mesurer une température de fusion au banc Kofler</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Étalonner le banc avec une espèce de référence</span>, dont la température de fusion est connue et proche de celle attendue.</p>
<p class="nt-ece">Faire coïncider l'index avec la limite solide-liquide, puis régler le curseur sur la valeur connue.</p></li>
<li><p><span class="nt-must">Déposer quelques cristaux secs du côté froid, et les pousser vers le côté chaud</span> jusqu'à la fusion.</p>
<p class="nt-ece">Avancer lentement, avec la petite spatule. Un produit humide paraîtrait impur.</p></li>
<li><p><span class="nt-must">Lire la température à la limite entre le solide et le liquide</span>, et la comparer à la valeur de référence.</p>
<p class="nt-ece">Nettoyer aussitôt la plaque, du froid vers le chaud, avec un coton imbibé d'éthanol.</p></li>
</ol>
</div>

<p class="nt-center"><img class="sy-img" src="/banckofler.png" alt="Banc Kofler" style="width:560px" loading="lazy"></p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Deux espèces, une même température</p>
<p>Un solide blanc fond à $\pu{122 °C}$. C'est la température de fusion de l'acide benzoïque, mais aussi, à un degré près, celle du 2-naphtol. Avec un banc Kofler et un flacon d'acide benzoïque pur, comment trancher&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">En les mélangeant</span></summary>
<div class="nt-d-body">
<p>On broie le solide inconnu avec de l'acide benzoïque pur, et l'on mesure la température de fusion du mélange. S'il fond toujours à $\pu{122 °C}$, les deux poudres sont la même espèce. S'il fond plus bas, l'une joue le rôle d'une impureté dans l'autre&nbsp;: ce sont deux espèces différentes.</p>
</div>
</details>

### La chromatographie sur couche mince {.nt-h3}

<p>Sur une plaque recouverte de silice, on dépose une goutte de produit. Un liquide, l'<b>éluant</b>, monte dans la plaque comme le café dans un sucre. Chaque molécule hésite entre deux partenaires&nbsp;: la silice, polaire, qui la retient, et l'éluant, qui l'emporte.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 420 330" role="img" aria-label="Chromatographie sur couche mince légendée" font-family="system-ui, sans-serif"><g transform="translate(-20 0) scale(1)"><rect x="100.0" y="60.0" width="180.0" height="250.0" rx="8" fill="#F6FAFD" stroke="#64748B" stroke-width="1.6"/><rect x="102.0" y="270.0" width="176.0" height="38.0" rx="6" fill="#D8F0D2" stroke="none" stroke-width="0"/><rect x="92.0" y="44.0" width="196.0" height="20.0" rx="6" fill="#FBFDFE" stroke="#64748B" stroke-width="1.6"/><rect x="134.0" y="92.0" width="112.0" height="204.0" rx="2" fill="#FDFDFB" stroke="#64748B" stroke-width="1.2000000000000002"/><rect x="135.0" y="270.0" width="110.0" height="25.0" rx="0" fill="#D8F0D2" stroke="none" stroke-width="0"/><rect x="135" y="118" width="110" height="152" fill="#D8F0D2" opacity=".35"/><path d="M135.0 118.0L245.0 118.0" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M135.0 254.0L245.0 254.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><ellipse cx="162" cy="214" rx="8" ry="10" fill="#7C5AC2"/><ellipse cx="190" cy="214" rx="8" ry="10" fill="#7C5AC2"/><ellipse cx="190" cy="158" rx="8" ry="10" fill="#C2590A"/><ellipse cx="218" cy="158" rx="8" ry="10" fill="#C2590A"/><path d="M159.0 251.0L165.0 257.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M165.0 251.0L159.0 257.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M187.0 251.0L193.0 257.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M193.0 251.0L187.0 257.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M215.0 251.0L221.0 257.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M221.0 251.0L215.0 257.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M270.0 54.0L305.0 40.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="270.0" cy="54.0" r="2.4" fill="#64748B"/><text x="310.0" y="45.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">couvercle</text><path d="M240.0 118.0L305.0 112.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="240.0" cy="118.0" r="2.4" fill="#64748B"/><text x="310.0" y="117.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">front de l’éluant</text><path d="M224.0 158.0L305.0 154.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="224.0" cy="158.0" r="2.4" fill="#64748B"/><text x="310.0" y="159.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">tache</text><path d="M240.0 190.0L305.0 194.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="240.0" cy="190.0" r="2.4" fill="#64748B"/><text x="310.0" y="199.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">plaque</text><path d="M240.0 254.0L305.0 238.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="240.0" cy="254.0" r="2.4" fill="#64748B"/><text x="310.0" y="243.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">ligne de dépôt</text><path d="M264.0 288.0L305.0 288.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="264.0" cy="288.0" r="2.4" fill="#64748B"/><text x="310.0" y="293.1" font-size="15" fill="#1E293B" text-anchor="start" font-weight="500">éluant</text><path d="M101.0 180.0L81.0 180.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="101.0" cy="180.0" r="2.4" fill="#64748B"/><text x="76.0" y="185.1" font-size="15" fill="#1E293B" text-anchor="end" font-weight="500">cuve</text></g></svg>

<div class="nt-lab" id="lab-ccm">
<p class="nt-tag"><i class="fa-solid fa-grip-lines"></i>Animation</p>
<p class="nt-lab-title">Une course avec des arrêts</p>
<div class="le-w"></div>
</div>

<p>Toutes les molécules emportées avancent à la même vitesse, celle de l'éluant. Ce qui les sépare est le temps passé à l'<b>arrêt</b>. Une molécule qui passe 40&nbsp;% de son temps accrochée à la silice n'arrive qu'à 60&nbsp;% de la hauteur du front.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">rapport frontal</span> d'une espèce est le rapport entre la hauteur $h$ de sa tache et la hauteur $H$ du front de l'éluant, mesurées depuis la ligne de dépôt&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$R_\text{f} = \dfrac{h}{H}$</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 420 300" role="img" aria-label="Rapport frontal : hauteur de la tache divisée par hauteur du front" font-family="system-ui, sans-serif"><rect x="90.0" y="16.0" width="120.0" height="264.0" rx="3" fill="#FDFDFB" stroke="#64748B" stroke-width="1.2000000000000002"/><path d="M90.0 248.0L210.0 248.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M90.0 28.0L210.0 28.0" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M147.0 245.0L153.0 251.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M153.0 245.0L147.0 251.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="150.0" y="270.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="500">P</text><ellipse cx="150.0" cy="116.0" rx="8.0" ry="10.0" fill="#C2590A"/><path d="M232.0 248.0L232.0 124.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M232.0 116.0L237.1 126.2L226.9 126.2Z" fill="#C2590A"/><path d="M276.0 248.0L276.0 38.2" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M276.0 30.0L281.1 40.2L270.9 40.2Z" fill="#1F78C8"/><text x="240.0" y="186.0" font-size="20" fill="#C2590A" text-anchor="start" font-weight="600">h</text><text x="284.0" y="146.0" font-size="20" fill="#1F78C8" text-anchor="start" font-weight="600">H</text><text x="300.0" y="34.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="500">front</text><text x="300.0" y="253.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="500">dépôt</text></svg>

<p>Il est compris entre 0 et 1, et n'a pas d'unité. Il ne dépend que de l'espèce, de l'éluant et de la plaque&nbsp;: deux dépôts de la même espèce, sur la même plaque, montent à la même hauteur.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>Une seule tache&nbsp;: le produit est probablement <span class="imp nt-hole">pur</span>. Plusieurs taches&nbsp;: c'est un <span class="imp nt-hole">mélange</span>.</li>
<li>Deux taches à la même <span class="imp nt-hole">hauteur</span>, sur la même plaque&nbsp;: il s'agit probablement de la même espèce.</li>
</ul>
</div>

<p class="nt-note">Si les espèces sont incolores, on révèle les taches sous une lampe UV ou avec un réactif coloré. Et la ligne de dépôt se trace au crayon à papier&nbsp;: l'encre monterait elle aussi.</p>

<div class="nt-lab nt-quizlab" id="tr-ccm">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Lire un chromatogramme</p>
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

### D'autres cartes d'identité {.nt-h3}

<ul class="nt-facts">
<li>Le <a href="../orga">spectre infrarouge</a>. Pour l'arôme de banane, la large bande $\ce{O-H}$ de l'alcool a disparu, une bande $\ce{C=O}$ est apparue.</li>
<li>L'<b>indice de réfraction</b> d'un liquide, mesuré au réfractomètre. À $\pu{20 °C}$, il vaut 1,400 pour l'arôme et 1,407 pour l'alcool&nbsp;: l'écart est faible, mais l'appareil donne quatre décimales.</li>
<li>La <b>température d'ébullition</b> ou la <b>densité</b> d'un liquide.</li>
</ul>

## Le rendement {.nt-h2}

### Compter ce qui reste {.nt-h3}

<p>Au mieux, la synthèse pouvait donner $\pu{12,0 g}$ d'arôme. Le flacon final en contient $\pu{8,4 g}$. Où est passé le reste&nbsp;?</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 700 280" role="img" aria-label="De 12,0 g possibles à 8,4 g obtenus : pertes à chaque étape" font-family="system-ui, sans-serif"><rect x="30.0" y="40.0" width="92.0" height="198.0" rx="5" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="76.0" y="145.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">12,0 g</text><text x="76.0" y="262.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">possible</text><rect x="167.0" y="40.0" width="92.0" height="23.1" rx="5" fill="#FAD0CE" stroke="none" stroke-width="1"/><path d="M122.0 40.0L167.0 40.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><text x="213.0" y="85.1" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">− 1,4 g</text><text x="213.0" y="262.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">réaction incomplète</text><rect x="304.0" y="63.1" width="92.0" height="19.8" rx="5" fill="#FAD0CE" stroke="none" stroke-width="1"/><path d="M259.0 63.1L304.0 63.1" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><text x="350.0" y="104.9" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">− 1,2 g</text><text x="350.0" y="262.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">lavages</text><rect x="441.0" y="82.9" width="92.0" height="16.5" rx="5" fill="#FAD0CE" stroke="none" stroke-width="1"/><path d="M396.0 82.9L441.0 82.9" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><text x="487.0" y="121.4" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">− 1,0 g</text><text x="487.0" y="262.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">distillation</text><rect x="578.0" y="99.4" width="92.0" height="138.6" rx="5" fill="#D8F0D2" stroke="none" stroke-width="1"/><text x="624.0" y="174.7" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">8,4 g</text><text x="624.0" y="262.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">obtenu</text><path d="M533.0 99.4L578.0 99.4" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><path d="M20.0 238.0L680.0 238.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/></svg>

<p>La réaction s'est arrêtée avant d'être totale. Un peu de produit est parti avec les eaux de lavage, un peu est resté sur le verre et dans la colonne. Chaque étape de tri a un prix.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">rendement</span> d'une synthèse compare la quantité de produit obtenue à la quantité <span class="imp nt-hole">maximale</span> que l'on aurait pu obtenir&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\eta = \dfrac{n_\text{exp}}{n_\text{max}} = \dfrac{m_\text{exp}}{m_\text{max}}$</p>
<p>$n_\text{max}$ se calcule en supposant la réaction <b>totale</b> et sans aucune perte. Le rendement est un nombre compris entre 0 et 1, souvent exprimé en pourcentage.</p>
</div>

### Le calculer {.nt-h3}

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: l'arôme de banane</p>
<p>On chauffe $\pu{10,0 mL}$ de 3-méthylbutan-1-ol ($M = \pu{88 g/mol}$, $\rho = \pu{0,81 g/mL}$) avec $\pu{15,0 mL}$ d'acide éthanoïque ($M = \pu{60 g/mol}$, $\rho = \pu{1,05 g/mL}$). On obtient $\pu{8,4 g}$ d'arôme ($M = \pu{130 g/mol}$).</p>
<ol class="nt-steps">
<li><p>Les <b>quantités initiales</b>. Alcool&nbsp;: $n = \dfrac{\rho V}{M} = \dfrac{0{,}81 \times 10{,}0}{88} = \pu{9,2E-2 mol}$. Acide&nbsp;: $\dfrac{1{,}05 \times 15{,}0}{60} = \pu{2,6E-1 mol}$.</p></li>
<li><p>Le <b>réactif limitant</b>. Une molécule d'alcool réagit avec une molécule d'acide&nbsp;: l'alcool s'épuise en premier, et $x_\text{max} = \pu{9,2E-2 mol}$.</p></li>
<li><p>La <b>quantité maximale</b> de produit. Une molécule d'arôme se forme pour chaque molécule d'alcool&nbsp;: $n_\text{max} = x_\text{max}$, soit $m_\text{max} = n_\text{max}\,M = 9{,}2 \times 10^{-2} \times 130 = \pu{12 g}$.</p></li>
<li><p>Le <b>rendement</b>&nbsp;: $\eta = \dfrac{8{,}4}{12} = 0{,}70 = 70\,\%$.</p></li>
</ol>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>On compare toujours des quantités de <b>produit</b>. Diviser la masse d'arôme par la masse d'alcool introduite n'a aucun sens&nbsp;: les molécules n'ont pas la même masse.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Mieux que parfait&nbsp;?</p>
<p>Un binôme annonce, tout fier, un rendement de 112&nbsp;% pour sa synthèse d'acide benzoïque. Que s'est-il passé&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Il a pesé autre chose avec</span></summary>
<div class="nt-d-body">
<p>On ne peut pas obtenir plus que le maximum. La balance, elle, pèse tout&nbsp;: de l'eau si le solide est mal séché, des réactifs s'il est mal purifié, parfois le papier filtre. On remet le solide à l'étuve, et on le pèse de nouveau&nbsp;: tant que la masse diminue, il n'était pas sec.</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-rdt">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Calculer un rendement</p>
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

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Les longues routes</span></summary>
<div class="nt-d-body">
<p>Un médicament demande souvent dix ou vingt transformations successives. Les rendements se <b>multiplient</b>&nbsp;: cinq étapes à 80&nbsp;% donnent $0{,}80^5 = 0{,}33$. Il ne reste que le tiers de ce qu'on espérait. Avec vingt étapes, il resterait 1&nbsp;%.</p>
<p>Réduire le nombre d'étapes est donc le meilleur moyen de gagner en rendement. C'est aussi moins de solvants, d'énergie et de déchets&nbsp;: pour certains médicaments, on jette plusieurs dizaines de kilogrammes de matière par kilogramme de produit, surtout des solvants. D'où l'intérêt de travailler dans l'eau quand c'est possible, de recycler les solvants, et d'employer des catalyseurs, qui ressortent intacts.</p>
</div>
</details>

## Exercices {.nt-h2}

<div class="nt-lab nt-quizlab" id="tr-etape">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">À quelle étape est-on&nbsp;?</p>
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

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: le paracétamol</p>
<p>Dans un ballon, on introduit $\pu{5,45 g}$ de 4-aminophénol ($M = \pu{109 g/mol}$), $\pu{50 mL}$ d'eau et $\pu{7,0 mL}$ d'anhydride éthanoïque ($M = \pu{102 g/mol}$, $\rho = \pu{1,08 g/mL}$). On chauffe à reflux pendant $\pu{20 min}$. On refroidit dans un bain de glace&nbsp;: des cristaux apparaissent. On les filtre sous vide et on les rince à l'eau glacée. On les dissout ensuite dans un minimum d'eau bouillante, on laisse refroidir lentement, on filtre et on sèche. Le solide obtenu pèse $\pu{4,9 g}$ et fond à $\pu{169 °C}$.</p>
<p class="nt-center sy-eq">$\ce{C6H7NO + C4H6O3 -> C8H9NO2 + C2H4O2}$</p>
<ol class="le-num">
<li>Repérer les quatre étapes de la synthèse.</li>
<li>Que peut-on dire de la solubilité du paracétamol dans l'eau&nbsp;?</li>
<li>Calculer le rendement. Masse molaire du paracétamol $\ce{C8H9NO2}$&nbsp;: $\pu{151 g/mol}$.</li>
<li>Les tables donnent une température de fusion de $\pu{169 °C}$. Conclure.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">65 %, et un produit pur</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li><b>Transformation</b>&nbsp;: chauffage à reflux. <b>Isolement</b>&nbsp;: refroidissement, filtration, rinçage. <b>Purification</b>&nbsp;: recristallisation dans l'eau. <b>Analyse</b>&nbsp;: température de fusion.</li>
<li>Il est très soluble dans l'eau bouillante, et peu soluble dans l'eau glacée&nbsp;: c'est ce qui permet de le faire cristalliser.</li>
<li>4-aminophénol&nbsp;: $\dfrac{5{,}45}{109} = \pu{5,00E-2 mol}$. Anhydride&nbsp;: $\dfrac{1{,}08 \times 7{,}0}{102} = \pu{7,4E-2 mol}$. Le 4-aminophénol est limitant, donc $m_\text{max} = 5{,}00 \times 10^{-2} \times 151 = \pu{7,55 g}$ et $\eta = \dfrac{4{,}9}{7{,}55} = 65\,\%$.</li>
<li>Le solide fond exactement à la température attendue&nbsp;: c'est bien du paracétamol, et il est pur.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: choisir un solvant</p>
<p>On veut recristalliser $\pu{4,0 g}$ d'un produit A qui contient un peu d'impureté B. Voici leurs solubilités, en g/L.</p>
<div class="nt-scroll"><table class="av-t sy-tt">
<tbody>
<tr><th>Solvant</th><td>A à froid</td><td>A à chaud</td><td>B à froid</td><td>B à chaud</td></tr>
<tr><th>eau</th><td>0,5</td><td>3</td><td>20</td><td>60</td></tr>
<tr><th>éthanol</th><td>150</td><td>400</td><td>120</td><td>300</td></tr>
<tr><th>mélange eau-éthanol</th><td>4</td><td>100</td><td>50</td><td>200</td></tr>
</tbody></table></div>
<ol class="le-num">
<li>Quel solvant choisir&nbsp;? Pourquoi écarter les deux autres&nbsp;?</li>
<li>Quel volume minimal faut-il utiliser&nbsp;?</li>
<li>Quelle masse de A récupère-t-on au mieux&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le mélange eau-éthanol</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Le <b>mélange</b>&nbsp;: A y est très soluble à chaud et peu soluble à froid, B y reste soluble à froid. Dans l'eau, A ne se dissout pas assez, même à chaud&nbsp;: il faudrait plus d'un litre. Dans l'éthanol, A reste dissous à froid&nbsp;: on ne récupérerait rien.</li>
<li>$V = \dfrac{4{,}0}{100} = \pu{4,0E-2 L} = \pu{40 mL}$.</li>
<li>À froid, il reste $4 \times 0{,}040 = \pu{0,16 g}$ de A dissous&nbsp;: on récupère au mieux $\pu{3,8 g}$.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: l'aspirine est-elle pure&nbsp;?</p>
<p>On synthétise l'aspirine à partir d'acide salicylique, puis on la recristallise. On réalise une CCM&nbsp;: (1) acide salicylique, (2) produit brut, (3) produit recristallisé, (4) aspirine de référence.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 300 270" role="img" aria-label="Chromatogramme : l’acide salicylique, le produit brut à deux taches, le produit recristallisé à une tache, l’aspirine" font-family="system-ui, sans-serif"><rect x="50.0" y="8.0" width="200.0" height="254.0" rx="3" fill="#FDFDFB" stroke="#64748B" stroke-width="1.2000000000000002"/><path d="M50.0 230.0L250.0 230.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M50.0 20.0L250.0 20.0" stroke="#2A8FD6" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M79.5 227.0L85.5 233.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M85.5 227.0L79.5 233.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="82.5" y="252.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="500">1</text><ellipse cx="82.5" cy="91.4" rx="8.0" ry="10.0" fill="#7C5AC2"/><path d="M124.5 227.0L130.5 233.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M130.5 227.0L124.5 233.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="127.5" y="252.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="500">2</text><ellipse cx="127.5" cy="141.8" rx="8.0" ry="10.0" fill="#C2590A"/><ellipse cx="127.5" cy="91.4" rx="8.0" ry="10.0" fill="#7C5AC2"/><path d="M169.5 227.0L175.5 233.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M175.5 227.0L169.5 233.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="172.5" y="252.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="500">3</text><ellipse cx="172.5" cy="141.8" rx="8.0" ry="10.0" fill="#C2590A"/><path d="M214.5 227.0L220.5 233.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M220.5 227.0L214.5 233.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="217.5" y="252.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="500">4</text><ellipse cx="217.5" cy="141.8" rx="8.0" ry="10.0" fill="#C2590A"/></svg>
<ol class="le-num">
<li>Que contient le produit brut&nbsp;?</li>
<li>La recristallisation a-t-elle été efficace&nbsp;?</li>
<li>L'aspirine pure fond à $\pu{136 °C}$. Que devrait-on observer au banc Kofler pour le produit brut&nbsp;? Et pour le produit recristallisé&nbsp;?</li>
<li>Quelle espèce passe le plus de temps accrochée à la silice&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Une tache de moins</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Deux taches, aux hauteurs de l'acide salicylique et de l'aspirine&nbsp;: il contient de l'aspirine, et du réactif qui n'a pas réagi.</li>
<li>Oui&nbsp;: il ne reste qu'une tache, à la hauteur de l'aspirine de référence.</li>
<li>Le produit brut fond en dessous de $\pu{136 °C}$, sur un intervalle de plusieurs degrés. Le produit recristallisé fond à $\pu{136 °C}$.</li>
<li>L'aspirine&nbsp;: elle monte moins haut.</li>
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
  /* =================== Synthèse : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Sy = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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

  /* ------------------------------------------------------------------ verrerie : chaque fonction rend un morceau de dessin SVG */
  function chem(d, f, c, w, o) { return '<path d="' + d + '" fill="' + f + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"' + (o || '') + '/>'; }
  function boite(x, y, w, h, f, c, e, r) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + (r || 0) + '" fill="' + f + '" stroke="' + (c || 'none') + '" stroke-width="' + (e || 0) + '"/>'; }
  function rond(x, y, r, f, c, e, o) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + f + '"' + (c ? ' stroke="' + c + '" stroke-width="' + e + '"' : '') + (o || '') + '/>'; }
  function niveau(cx, cy, r, n, f) { var y = cy + r - 2 * r * n, h; r -= 1.5; if (n <= .01) { return ''; } h = Math.sqrt(Math.max(0, r * r - (y - cy) * (y - cy))); return chem('M' + f1(cx - h) + ' ' + f1(y) + 'A' + r + ' ' + r + ' 0 ' + (n > .5 ? 1 : 0) + ' 0 ' + f1(cx + h) + ' ' + f1(y) + 'Z', f, 'none', 0); }
  function ballon(T, cx, cy, r, n, o) {   /* n : remplissage (fraction du diamètre) ; o.col : hauteur du haut du col */
    o = o || {}; var w = r * .23, y = cy - Math.sqrt(r * r - w * w), h = o.col || cy - r * 1.6;
    return chem('M' + f1(cx - w) + ' ' + f1(h) + 'V' + f1(y) + 'A' + r + ' ' + r + ' 0 1 0 ' + f1(cx + w) + ' ' + f1(y) + 'V' + f1(h), T.verre, 'none', 0) + niveau(cx, cy, r, n, o.liq || T.liq) + (o.nu ? '' : [[-.3, .82], [-.08, .9], [.16, .87], [.34, .8]].map(function (p) { return rond(cx + p[0] * r, cy + p[1] * r, r * .055, T.ponce, T.vtr, T.ep * .7); }).join(''))
      + chem('M' + f1(cx - w - 2) + ' ' + f1(h) + 'M' + f1(cx - w) + ' ' + f1(h) + 'V' + f1(y) + 'A' + r + ' ' + r + ' 0 1 0 ' + f1(cx + w) + ' ' + f1(y) + 'V' + f1(h), 'none', T.vtr, T.epd * .8);
  }
  function chauffe(T, cx, cy, r) { var R = r * 1.05, x = r * 1.36, y = cy + r * .12, b = cy + r * 1.36, k = r * .14, h = Math.sqrt(R * R - (y - cy) * (y - cy)); return chem('M' + f1(cx - x) + ' ' + f1(y) + 'H' + f1(cx - h) + 'A' + f1(R) + ' ' + f1(R) + ' 0 0 0 ' + f1(cx + h) + ' ' + f1(y) + 'H' + f1(cx + x) + 'V' + f1(b - k) + 'Q' + f1(cx + x) + ' ' + f1(b) + ' ' + f1(cx + x - k) + ' ' + f1(b) + 'H' + f1(cx - x + k) + 'Q' + f1(cx - x) + ' ' + f1(b) + ' ' + f1(cx - x) + ' ' + f1(b - k) + 'Z', T.chauffe, T.tchauffe, T.ep); }
  function elevateur(T, cx, y, l, h) { return trait(cx - l * .36, y + 6, cx + l * .36, y + h - 6, T.metal, T.eps) + trait(cx + l * .36, y + 6, cx - l * .36, y + h - 6, T.metal, T.eps) + rond(cx, y + h / 2, 3.2, T.metal) + boite(cx - l / 2, y, l, 7, T.metal, 'none', 0, 2) + boite(cx - l / 2, y + h - 7, l, 7, T.metal, 'none', 0, 2); }
  function potence(T, x, y0, y1, a, b) { return boite(x - 3, y0, 6, y1 - y0, T.metal, 'none', 0, 3) + boite(x - a, y1 - 8, a + b, 8, T.metal, 'none', 0, 3); }
  function pince(T, x, x1, y, w) { return boite(x - 8, y - 6, 16, 12, T.metal, 'none', 0, 3) + trait(x, y, x1 - w, y, T.metal, T.eps * 1.6) + chem('M' + f1(x1 - w - 3) + ' ' + (y - 6) + 'v12', 'none', T.metal, T.eps * 1.8) + chem('M' + f1(x1 - w - 3) + ' ' + (y - 5) + 'H' + f1(x1 + w + 2) + 'M' + f1(x1 - w - 3) + ' ' + (y + 5) + 'H' + f1(x1 + w + 2), 'none', T.metal, T.eps); }
  function boules(T, cx, y1, y2, haut, bas, eau) {   /* réfrigérant à boules vertical : manchon de y1 à y2, tube intérieur de haut à bas */
    var n = Math.floor((y2 - y1 - 14) / 24), y = (y1 + y2) / 2 - (n - 1) * 12, g = '', d = '', i, c;
    for (i = 0; i < n; i++) { c = y + i * 24; g += 'V' + f1(c - 9.8) + 'A11 11 0 0 0 ' + f1(cx - 5) + ' ' + f1(c + 9.8); } for (i = n - 1; i >= 0; i--) { c = y + i * 24; d += 'V' + f1(c + 9.8) + 'A11 11 0 0 0 ' + f1(cx + 5) + ' ' + f1(c - 9.8); }
    return chem('M' + (cx + 21) + ' ' + f1(y1 + 16) + 'h16v-9M' + (cx - 21) + ' ' + f1(y2 - 16) + 'h-16v9', 'none', T.vtr, T.epd * 2.6) + chem('M' + (cx + 21) + ' ' + f1(y1 + 16) + 'h16v-9M' + (cx - 21) + ' ' + f1(y2 - 16) + 'h-16v9', 'none', eau ? T.eauf : T.verre2, T.epd * 1.4) + boite(cx - 21, y1, 42, y2 - y1, eau ? T.eauf : T.verre, T.vtr, T.epd * .8, 9)
      + chem('M' + (cx - 5) + ' ' + haut + g + 'V' + bas + 'H' + (cx + 5) + d + 'V' + haut, T.verre2, T.vtr, T.eps * .8);
  }
  function gouttes(T, x, y, n) { var b = '', i; for (i = 0; i < n; i++) { b += chem('M' + x + ' ' + (y + i * 20) + 'q4.5 7 0 9q-4.5 -2 0 -9Z', T.liq, T.vtr, T.ep * .7); } return b; }
  function eprouvette(T, x, y, l, h, n, c) { return boite(x - l / 2 + 1, y + h - 2 - n * h, l - 2, n * h, c || T.liq, 'none', 0, 2) + chem('M' + (x - l / 2) + ' ' + y + 'V' + (y + h) + 'H' + (x + l / 2) + 'V' + y, 'none', T.vtr, T.epd * .8) + boite(x - l * .8, y + h, l * 1.6, 5, T.vtr, 'none', 0, 2) + [.25, .42, .59, .76].map(function (k) { return trait(x + l / 2 - 7, y + h * k, x + l / 2, y + h * k, T.vtr, T.ep); }).join(''); }

  /* ------------------------------------------------------------------ montages : { b: dessin, l: [[nom, x, y du point, x, y de l'étiquette, ancrage]…], w, h } */
  var MONT = {
    reflux: function (T, o) {
      o = o || {}; var b = '', x = 210; b += potence(T, 88, 24, 470, 40, 210) + elevateur(T, x, 416, 130, 46) + chauffe(T, x, 352, 46) + ballon(T, x, 352, 46, o.n === undefined ? .47 : o.n, { col: 280 });
      if (!o.seul) { b += boules(T, x, 78, 226, 44, 272, o.eau !== 0) + boite(x - 13, 264, 26, 20, T.verre2, T.vtr, T.epd * .7, 2) + pince(T, 88, x, 152, 24); } b += pince(T, 88, x, 292, 13);
      if (!o.seul && o.eau !== 0) { b += fleche(150, 258, 166, 232, T.eaufl, T.eps) + fleche(254, 70, 268, 46, T.eaufl, T.eps); }
      return { b: b, x: -52, w: 500, h: 480, l: [['réfrigérant à boules', x + 20, 170, 290, 170, 1], ['sortie de l\u2019eau', x + 38, 84, 290, 88, 1], ['entrée de l\u2019eau', x - 38, 222, 70, 232, 0], ['ballon', x + 40, 326, 290, 306, 1], ['mélange réactionnel', x + 18, 362, 290, 344, 1], ['pierre ponce', x + 12, 392, 290, 380, 1], ['chauffe-ballon', x + 58, 408, 290, 414, 1], ['support élévateur', x + 50, 446, 290, 448, 1], ['potence', 88, 120, 62, 120, 0]] };
    },
    buchner: function (T) {
      var b = '', x = 170, c = T.vtr, e = T.epd * .8; b += potence(T, 62, 40, 400, 34, 190) + pince(T, 62, x, 214, 16);
      b += chem('M214 262C270 252 290 268 352 258', 'none', T.tuyau, T.epd * 4) + chem('M' + (x - 14) + ' 196V240L' + (x - 62) + ' 372Q' + (x - 66) + ' 390 ' + (x - 48) + ' 390H' + (x + 48) + 'Q' + (x + 66) + ' 390 ' + (x + 62) + ' 372L' + (x + 14) + ' 240V196', T.verre, c, e) + chem('M' + (x + 17) + ' 257L216 262M' + (x + 20) + ' 266L216 270', 'none', c, e) + chem('M' + (x - 53) + ' 348H' + (x + 53) + 'L' + (x + 61) + ' 372Q' + (x + 64) + ' 388 ' + (x + 48) + ' 388H' + (x - 48) + 'Q' + (x - 64) + ' 388 ' + (x - 61) + ' 372Z', T.filtrat, 'none', 0);
      b += chem('M' + (x - 58) + ' 84V146H' + (x - 8) + 'V228H' + (x + 8) + 'V146H' + (x + 58) + 'V84', T.verre2, c, e) + chem('M' + (x - 21) + ' 192H' + (x + 21) + 'L' + (x + 14) + ' 208H' + (x - 14) + 'Z', T.joint, c, T.ep) + boite(x - 55, 137, 110, 5, T.papier, c, T.ep * .8) + chem('M' + (x - 52) + ' 136Q' + (x - 44) + ' 122 ' + (x - 30) + ' 126T' + (x + 4) + ' 122T' + (x + 34) + ' 125T' + (x + 52) + ' 136Z', T.cristal, T.tcristal, T.ep) + gouttes(T, x, 246, 4);
      b += boite(342, 160, 20, 22, T.metal, 'none', 0, 3) + chem('M344 180L346 250H358L360 180', T.verre2, c, e) + boite(338, 246, 28, 24, T.joint, c, T.ep, 4) + chem('M346 270V312H358V270', T.verre2, c, e) + chem('M348 312V392H356V312', T.eauf, 'none', 0) + chem('M300 160Q352 118 352 160', 'none', T.metal, T.epd * 4);
      return { b: b, x: -36, w: 536, h: 410, l: [['entonnoir Büchner', x + 58, 100, 262, 74, 1], ['filtre en papier', x + 54, 140, 262, 112, 1], ['solide', x - 38, 130, 48, 92, 0], ['joint conique', x + 18, 200, 216, 204, 1], ['fiole à vide', x + 44, 322, 262, 318, 1], ['filtrat', x + 34, 372, 262, 364, 1], ['trompe à eau', 360, 220, 392, 216, 1], ['tuyau épais', 250, 260, 232, 288, 1], ['potence', 62, 300, 40, 300, 0]] };
    },
    distil: function (T, o) {
      o = o || {}; var b = '', x = 176, c = T.vtr, e = T.epd * .8, i, co = ''; b += potence(T, 62, 60, 470, 38, 190) + potence(T, 392, 182, 470, 30, 22) + boite(384, 190, 16, 12, T.metal, 'none', 0, 3) + elevateur(T, x, 420, 124, 42) + chauffe(T, x, 360, 44) + ballon(T, x, 360, 44, o.n === undefined ? .46 : o.n, { col: 292, liq: o.liq });
      b += '<g transform="translate(214 116) rotate(24)">' + boite(26, -17, 176, 34, T.eauf, c, e, 8) + chem('M-28 -5H250M-28 5H250', 'none', c, T.eps * .8) + boite(-28, -5, 278, 10, T.verre2, 'none', 0) + chem('M44 -17v-14M184 17v14', 'none', c, T.epd * 2) + '</g>';
      b += chem('M440 214Q452 219 452 232V262H442V238Q442 228 434 224', T.verre2, c, T.eps * .8);
      b += chem('M' + (x - 13) + ' 82V296H' + (x + 13) + 'V126L' + (x + 34) + ' 121L' + (x + 38) + ' 109L' + (x + 13) + ' 104V82', T.verre2, c, e); for (i = 0; i < 6; i++) { co += 'M' + (x - 12) + ' ' + (146 + i * 22) + 'l13 9M' + (x + 12) + ' ' + (157 + i * 22) + 'l-13 9'; } b += chem(co, 'none', c, T.eps * .8);
      b += boite(x - 16, 286, 32, 18, T.verre2, c, T.epd * .7, 2) + boite(x - 15, 74, 30, 16, T.joint, c, T.ep, 3) + boite(x - 3, 20, 6, 92, T.fond, c, T.ep, 3) + trait(x, 50, x, 106, T.rouge, T.eps) + rond(x, 110, 5, T.rouge);
      b += pince(T, 62, x, 308, 13) + pince(T, 62, x, 214, 14) + eprouvette(T, 447, 292, 30, 168, o.d === undefined ? .3 : o.d, o.dc) + gouttes(T, 447, 268, 1);
      b += fleche(350, 246, 364, 226, T.eaufl, T.eps) + fleche(270, 98, 282, 76, T.eaufl, T.eps);
      return { b: b, x: -106, w: 740, h: 480, l: [['thermomètre', x + 3, 40, 214, 40, 1], ['colonne à distiller', x - 13, 180, 40, 166, 0], ['ballon', x + 36, 336, 256, 322, 1], ['mélange à séparer', x + 18, 372, 256, 356, 1], ['chauffe-ballon', x + 56, 412, 256, 412, 1], ['réfrigérant droit', 332, 152, 356, 118, 1], ['entrée de l\u2019eau', 369, 220, 360, 266, 0], ['sortie de l\u2019eau', 266, 106, 300, 72, 1], ['distillat', 456, 440, 486, 430, 1], ['éprouvette graduée', 461, 330, 486, 330, 1]] };
    },
    ccm: function (T, o) {
      o = o || {}; var b = '', c = T.vtr, e = T.epd * .8; b += boite(100, 60, 180, 250, T.verre, c, e, 8) + boite(102, 270, 176, 38, T.eluant, 'none', 0, 6) + boite(92, 44, 196, 20, T.verre2, c, e, 6) + boite(134, 92, 112, 204, T.plaque, c, T.eps * .8, 2) + boite(135, 270, 110, 25, T.eluant, 'none', 0) + '<rect x="135" y="118" width="110" height="152" fill="' + T.eluant + '" opacity=".35"/>' + trait(135, 118, 245, 118, T.eaufl, T.eps) + trait(135, 254, 245, 254, T.sombre, T.ep);
      b += [[162, 214, 1], [190, 214, 1], [190, 158, 2], [218, 158, 2]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="8" ry="10" fill="' + T.tache[p[2] - 1] + '"/>'; }).join('') + [162, 190, 218].map(function (x) { return trait(x - 3, 251, x + 3, 257, T.sombre, T.ep) + trait(x + 3, 251, x - 3, 257, T.sombre, T.ep); }).join('');
      return { b: b, x: 20, w: 420, h: 330, l: [['couvercle', 270, 54, 310, 40, 1], ['front de l\u2019éluant', 240, 118, 310, 112, 1], ['tache', 224, 158, 310, 154, 1], ['plaque', 240, 190, 310, 194, 1], ['ligne de dépôt', 240, 254, 310, 238, 1], ['éluant', 264, 288, 310, 288, 1], ['cuve', 101, 180, 76, 180, 0]] };
    },
    ampoule: function (T) {
      var b = '', x = 200, c = T.vtr, e = T.epd * .8, y = 172, g = 'M' + (x - 8) + ' 60V76C' + (x - 62) + ' 88 ' + (x - 62) + ' 170 ' + (x - 7) + ' 244V292H' + (x + 7) + 'V244C' + (x + 62) + ' 170 ' + (x + 62) + ' 88 ' + (x + 8) + ' 76V60'; b += potence(T, 88, 30, 440, 38, 190);
      b += '<clipPath id="sy-amp"><path d="' + g + '"/></clipPath>' + chem(g, T.verre, 'none', 0) + '<g clip-path="url(#sy-amp)">' + boite(x - 70, 112, 140, y - 112, T.organ, 'none') + boite(x - 70, y, 140, 90, T.liq, 'none') + trait(x - 70, y, x + 70, y, c, T.ep) + trait(x - 70, 112, x + 70, 112, c, T.ep) + '</g>' + chem(g, 'none', c, e) + boite(x - 11, 44, 22, 18, T.joint, c, T.ep, 3) + boite(x - 13, 262, 26, 12, T.rouge, c, T.ep, 4) + boite(x + 13, 259, 12, 18, T.rouge, c, T.ep, 3);
      b += chem('M88 196H' + (x - 40) + 'M' + (x - 40) + ' 196H' + (x + 40), 'none', T.metal, T.eps * 1.6) + boite(80, 190, 16, 12, T.metal, 'none', 0, 3) + chem('M' + (x - 34) + ' 340V426H' + (x + 34) + 'V340', T.verre, c, e) + boite(x - 33, 396, 66, 29, T.liq, 'none');
      return { b: b, x: -8, w: 440, h: 450, l: [['bouchon', x + 10, 52, 288, 46, 1], ['phase organique', x + 34, 134, 288, 124, 1], ['phase aqueuse', x + 22, 192, 288, 180, 1], ['ampoule à décanter', x + 13, 228, 288, 226, 1], ['robinet', x + 24, 268, 288, 272, 1], ['bécher', x + 34, 372, 288, 366, 1], ['potence', 88, 110, 62, 110, 0]] };
    }
  };
  function legende(T, m, num, vu, z) {   /* num : numéros à la place des noms ; vu : noms déjà trouvés */
    var b = m.b; z = z || 15; m.l.forEach(function (l, i) { var d = l[5] ? 1 : -1, tx = l[3], ty = l[4], montre = !num || (vu && vu[i]); b += trait(l[1], l[2], tx - d * 5, ty, T.gris, T.ep) + rond(l[1], l[2], 2.4, T.gris);
      if (montre) { b += txt(T, tx, ty + z * .34, l[0], z, T.txt, d > 0 ? 'start' : 'end'); } else { b += rond(tx + d * 10, ty, 12, num === i + 1 ? T.vif : T.fond, num === i + 1 ? T.vif : T.gris, T.ep) + txt(T, tx + d * 10, ty + 5, i + 1, 14, num === i + 1 ? T.surno : T.txt); } });
    return b;
  }
  /* ------------------------------------------------------------------ chauffer sans rien perdre : quatre montages, des molécules de vapeur, le niveau du ballon */
  Sy.reflux = function (el, T) {
    var N = ['ballon seul', 'réfrigérant, eau coupée', 'réfrigérant, eau froide', 'ballon bouché'], W = 500, H = 490, X = 210, YS = 352, q = 0, V = [], reste, t = 0, pr, perdu, stop, acc = 0, fin;
    el.innerHTML = choixDe(T, 'q', N) + '<svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Ballon chauffé : les molécules de vapeur s\u2019échappent, se condensent ou s\u2019accumulent"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), der = '';
    function raz() { V = []; reste = 1; t = 0; pr = 0; perdu = 0; stop = false; fin = false; acc = 0; der = ''; actif(el, 'q', q); dessin(); dire(); }
    function haut() { return q === 0 ? 282 : q === 3 ? 292 : 44; }
    function niv() { return .06 + .42 * reste; }
    function pas(dt) {
      if (stop || fin) { return true; } t += dt; var yl = YS + 46 - 92 * niv(), h = haut();
      acc += dt * (reste > .05 ? 15 : 0); while (acc > 1) { acc--; if (V.length < (q === 3 ? 90 : 70)) { V.push({ x: X + (Math.random() - .5) * 60, y: yl, u: (Math.random() - .5) * 30, v: -(30 + Math.random() * 30), g: false }); } }
      V = V.filter(function (p) {
        if (p.g) { p.v = Math.min(p.v + 420 * dt, 150); p.y += p.v * dt; p.x += (X - p.x) * dt * 2; return p.y < yl; }
        var col = p.y < 308, b = q === 0 || q === 3 ? 9 : 5; p.u += normale() * 260 * Math.sqrt(dt); p.u *= .96; p.v += (-(col ? 95 : 48) - p.v) * dt * 3; if (q === 3) { p.v += normale() * 160 * Math.sqrt(dt) + (p.y < 300 ? 140 * dt : 0); }
        p.x += p.u * dt; p.y += p.v * dt; var d = Math.hypot(p.x - X, p.y - YS), R = 42; if (!col && d > R) { p.x = X + (p.x - X) * R / d; if (Math.abs(p.x - X) > b || p.y > YS) { p.y = Math.max(YS + (p.y - YS) * R / d, 307); p.u += (X - p.x) * 1.6 * dt * 60 * .3; } } if (col) { if (Math.abs(p.x - X) > b) { if (p.y > 298) { p.y = 309; p.u = (X - p.x) * 2; } else { p.x = X + (p.x > X ? b : -b); p.u = -p.u * .4; } } }
        if (q === 3) { if (p.y < h + 4) { p.y = h + 4; p.v = Math.abs(p.v); } if (p.y > yl) { p.y = yl; p.v = -40; } return true; }
        if (q === 2 && p.y < 222 && p.y > 84 && Math.random() < dt * 2.6) { p.g = true; p.v = 20; return true; }
        if (p.y < h - 26) { perdu++; reste = Math.max(0, reste - .0042); return false; } return true;
      });
      if (q === 3) { pr = Math.min(1, pr + dt / 9); if (pr >= 1) { stop = true; } } if (reste < .03 || (q === 2 && t > 40)) { fin = true; }
      dessin(); dire(); return true;
    }
    function dire() {
      var s = q === 0 ? (reste < .5 ? '<b class="ko">Le ballon se vide.</b> Les vapeurs partent dans la pièce, avec les réactifs et le produit.' : 'Le mélange bout&nbsp;: les vapeurs s\u2019échappent par le col.') : q === 1 ? (reste < .6 ? '<b class="ko">Un simple tube ne suffit pas.</b> Sans eau froide, rien n\u2019oblige les vapeurs à redevenir liquides.' : 'Les vapeurs montent dans le tube, et finissent par sortir.') : q === 2 ? (t > 6 ? '<b class="ok">Rien ne se perd.</b> Au contact des parois froides, les vapeurs se condensent et retombent&nbsp;: c\u2019est le reflux.' : 'Les vapeurs atteignent la zone froide\u2026') : (stop ? '<b class="ko">Stop&nbsp;!</b> Le gaz s\u2019accumule, la pression monte&nbsp;: le bouchon saute, ou le ballon éclate. On ne chauffe jamais un montage fermé.' : 'Rien ne sort. Mais où vont les vapeurs&nbsp;?');
      if (s !== der) { der = s; msg.innerHTML = s; if (T.suite && ((q === 2 && t > 6) || stop)) { T.suite(); } }
    }
    function jauge(x, v, n, c, e) { return boite(x, 150, 24, 210, T.creux, T.bord, T.ep, 6) + boite(x, 150 + 210 * (1 - v), 24, 210 * v, c, 'none', 0, 6) + txt(T, x + 12, 382, n, 14, T.gris) + txt(T, x + 12, 138, e, 15, T.txt); }
    function dessin() {
      var m = MONT.reflux(T, { n: niv(), seul: q === 0 || q === 3, eau: q === 2 ? 1 : 0 }), b = m.b;
      if (q === 3) { b += boite(X - 13, 270 - (stop ? 26 : 0), 26, 18, T.joint, T.vtr, T.ep, 3); }
      V.forEach(function (p) { b += rond(p.x, p.y, p.g ? 3.6 : 3, p.g ? T.a : T.b); });
      b += jauge(330, reste, 'dans le ballon', T.fa, Math.round(100 * reste) + ' %'); if (q === 3) { b += jauge(436, pr, 'pression', pr > .7 ? T.ko : T.fb, ''); }
      svg.innerHTML = b;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); if (T.reveil) { T.reveil(); } } raz(); });
    raz(); return { pas: pas, etat: function () { return N[q] + ' reste=' + reste.toFixed(2) + ' V=' + V.length + ' pr=' + pr.toFixed(2); }, choisir: function (i) { q = i; raz(); } };
  };

  /* sur un écran étroit, la moitié droite du dessin (d) passe sous la moitié gauche (g) */
  function pose2(svg, large, g, d, W, H, dx, dy, w, h) { svg.setAttribute('viewBox', '0 0 ' + (large ? W + ' ' + H : w + ' ' + h)); svg.innerHTML = g + (large ? d : '<g transform="translate(' + dx + ' ' + dy + ')">' + d + '</g>'); }
  function estLarge(el) { return !el.clientWidth || el.clientWidth > 480; }

  /* ------------------------------------------------------------------ recristallisation de l'acide benzoïque : 5,0 g de produit, 0,30 g d'impureté, volume d'eau et température réglables */
  var SOL = [[0, 1.7], [10, 2.1], [18, 2.7], [25, 3.4], [40, 5.5], [60, 12], [75, 21.5], [90, 42], [100, 56]];
  function solub(t) { var i = 1; while (i < SOL.length - 1 && t > SOL[i][0]) { i++; } var a = SOL[i - 1], b = SOL[i], k = (t - a[0]) / (b[0] - a[0]); return Math.exp(Math.log(a[1]) + k * (Math.log(b[1]) - Math.log(a[1]))); }
  function solimp(t) { return 5.5 + .28 * t; }
  Sy.recrist = function (el, T) {
    var W = 660, H = 380, V = 100, t = 20, vise = 20, prog = 0, P = [], MP = 5, MI = .3, tout = false, der = '', i, G = [];
    el.innerHTML = '<svg class="le-svg or-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bécher contenant des cristaux d\u2019acide benzoïque et courbe de solubilité"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span data-et="v"></span><input type="range" min="40" max="300" step="10" value="100" data-r="v"></label><label class="le-cur"><span data-et="t"></span><input type="range" min="2" max="100" step="1" value="20" data-r="t"></label></div><div class="' + T.rang + '">' + bouton(T.go, 'data-auto', 'Chauffer puis refroidir') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), rv = $(el, '[data-r="v"]'), rt = $(el, '[data-r="t"]'), ev = $(el, '[data-et="v"]'), et = $(el, '[data-et="t"]');
    for (i = 0; i < 60; i++) { P.push({ x: 40 + Math.random() * 200, y: Math.random(), k: i < 50 ? 0 : 1, c: 1, f: Math.random() * 6 }); }
    /* place d'un cristal dans le tas */
    for (i = 0; i < 60; i++) { var r = i < 14 ? 0 : i < 27 ? 1 : i < 39 ? 2 : i < 50 ? 3 : 4, n0 = [0, 14, 27, 39, 50][r], nr = [14, 13, 12, 11, 10][r]; G.push([140 + (i - n0 - (nr - 1) / 2) * 13.6, 11.5 * r]); }
    function bilan(tt) { var dp = Math.min(MP, solub(tt) * V / 1000), di = Math.min(MI, solimp(tt) * V / 1000); return { cp: MP - dp, ci: MI - di }; }
    function pas(dt) {
      if (prog === 1) { vise = 100; if (t > 99.5) { prog = 1.5; } } else if (prog >= 1.5 && prog < 2) { prog += dt * .5; if (prog >= 2) { prog = 2; } } else if (prog === 2) { vise = 5; if (t < 5.6) { prog = 0; } }
      var d = vise - t, v = prog ? 26 : 90; t += Math.max(-v * dt, Math.min(v * dt, d)); if (Math.abs(t - vise) < .05) { t = vise; } if (prog) { rt.value = Math.round(t); }
      var B = bilan(t), np = Math.round(B.cp / MP * 50), ni = Math.round(B.ci / MI * 10), piege = !tout, j = 0, k = 0; if (B.cp < .02 && B.ci < .005) { tout = true; }
      /* tant que tout n'a pas été dissous, les cristaux de départ gardent leurs impuretés */
      if (piege) { ni = Math.max(ni, Math.round(10 * Math.min(1, B.cp / MP * 1.02))); }
      P.forEach(function (p) { var c = p.k ? k++ < ni : j++ < np; p.c += ((c ? 1 : 0) - p.c) * Math.min(1, dt * 5); p.f += dt * (.4 + t / 60); });
      dessin(B, np, ni); return true;
    }
    function dessin(B, np, ni) {
      var hl = 50 + V * .62, y0 = 330, b = '', i, x, X = function (z) { return 372 + z * 2.55; }, YY = function (g) { return 316 - Math.min(g, 8.2) * 32; }, d = '', q = 0, pl = {};
      b += boite(41, y0 - hl, 198, hl - 1, T.liq, 'none', 0, 4) + chem('M36 ' + (y0 - 262) + 'l4 6V' + y0 + 'H240V' + (y0 - 262), 'none', T.vtr, T.epd) + boite(24, y0 + 6, 232, 22, t > 21 || vise > 21 ? T.fb : T.eauf, T.vtr, T.ep, 5) + txt(T, 140, y0 + 22, Math.round(t) + ' °C', 15, T.sombre);
      P.map(function (p, i) { return [p, i]; }).sort(function (a, c) { return c[0].c - a[0].c; }).forEach(function (z) { var p = z[0], g = G[q++], x1 = 52 + (p.x - 40) * .88 + 9 * Math.sin(p.f), y1 = y0 - 14 - p.y * (hl - 26) + 6 * Math.cos(p.f * 1.3), k = doux(p.c), x = x1 + (g[0] - x1) * k, y = y1 + (y0 - 9 - g[1] - y1) * k, s = 2.8 + 3.6 * k;
        b += p.k ? rond(x, y, 3.2 + 1.4 * k, T.imp) : k > .3 ? chem('M' + f1(x - s) + ' ' + f1(y) + 'l' + f1(s * .5) + ' ' + f1(-s * .87) + 'h' + f1(s) + 'l' + f1(s * .5) + ' ' + f1(s * .87) + 'l' + f1(-s * .5) + ' ' + f1(s * .87) + 'h' + f1(-s) + 'Z', T.cristal, T.tcristal, T.ep) : rond(x, y, 2.8, T.a); });
      var g0 = b; b = trait(X(0), YY(0), X(103), YY(0), T.trait, T.ep) + trait(X(0), YY(0), X(0), 40, T.trait, T.ep); [0, 25, 50, 75, 100].forEach(function (z) { b += txt(T, X(z), 334, z, 13, T.gris); }); [2, 4, 6, 8].forEach(function (z) { b += trait(X(0), YY(z), X(100), YY(z), T.creux, 1) + txt(T, X(0) - 8, YY(z) + 4, z, 13, T.gris, 'end'); });
      b += txt(T, X(100), 354, 'température (°C)', 13, T.gris, 'end') + txt(T, X(0) - 20, 30, 'masse dissoute au maximum (g)', 13, T.gris, 'start');
      for (i = 0; i <= 100; i += 2) { var g = solub(i) * V / 1000; if (g > 8.2) { d += 'L' + f1(X(i - 2 + 2 * (8.2 - solub(i - 2) * V / 1000) / (g - solub(i - 2) * V / 1000))) + ' ' + f1(YY(8.2)); break; } d += (d ? 'L' : 'M') + f1(X(i)) + ' ' + f1(YY(g)); }
      b += '<path d="' + d + '" fill="none" stroke="' + T.courbe + '" stroke-width="' + T.epd + '"/>' + trait(X(0), YY(MP), X(100), YY(MP), T.b, T.eps, ' stroke-dasharray="6 5"') + txt(T, X(3), YY(MP) - 7, '5,0 g introduits', 13, T.b, 'start');
      var ds = MP - B.cp, c = X(t); b += rond(c, YY(ds), 5.5, T.a) + (B.cp > .02 ? trait(c, YY(ds) - 7, c, YY(MP), T.tcristal === '#17242b' ? T.cristal : T.tcristal, T.epd * 1.6) : ''); pose2(svg, estLarge(el), g0, b, W, H, -330, 350, 320, 720);
      ev.innerHTML = 'eau&nbsp;: ' + V + '&nbsp;mL'; et.innerHTML = Math.round(vise === 100 && !prog ? t : t) + '&nbsp;°C';
      var s = '', r = Math.round(100 * B.cp / MP);
      if (t > 97) { s = tout ? '<b class="ok">Tout est dissous</b>, le produit comme l\u2019impureté.' + (V > 130 ? ' Mais il y a beaucoup d\u2019eau\u2026' : '') : '<b class="ko">Pas assez d\u2019eau&nbsp;:</b> il reste des cristaux, qui gardent leurs impuretés.'; }
      else if (t < 12 && tout) { s = 'Cristaux <b>purs</b>&nbsp;: ' + dec(B.cp, 1) + '&nbsp;g, soit <b class="' + (r > 93 ? 'ok' : 'ko') + '">' + r + '&nbsp;%</b> du produit. L\u2019impureté est restée dans l\u2019eau.'; if (T.suite) { T.suite(); } }
      else if (tout && vise < t) { s = 'En refroidissant, l\u2019eau ne peut plus tout dissoudre&nbsp;: le produit cristallise. L\u2019impureté, trop peu abondante, reste dissoute.'; }
      else if (!tout) { s = t > 40 ? 'La solubilité augmente avec la température&nbsp;: les cristaux se dissolvent.' : 'Produit brut&nbsp;: des cristaux blancs, et une impureté <b style="color:' + T.imp + '">en rouge</b>.'; }
      else { s = 'Tout a été dissous. Il reste à refroidir.'; }
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    rv.addEventListener('input', function () { V = +rv.value; tout = false; prog = 0; if (t > 30) { vise = 20; rt.value = 20; } if (T.reveil) { T.reveil(); } }); rt.addEventListener('input', function () { prog = 0; vise = +rt.value; if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } prog = 1; tout = false; if (T.reveil) { T.reveil(); } });
    pas(.01); return { pas: pas, etat: function () { var B = bilan(t); return 'V=' + V + ' t=' + t.toFixed(0) + ' cristaux=' + B.cp.toFixed(2) + ' tout=' + tout; } };
  };

  /* ------------------------------------------------------------------ distillation d'un mélange cyclohexane (81 °C) – toluène (111 °C) ; o.n : nombre de vaporisations successives */
  function pvap(k, t) { var A = k ? [6.95464, 1344.8, 219.48] : [6.84498, 1203.526, 222.863]; return Math.pow(10, A[0] - A[1] / (t + A[2])); }
  function bulle(x) { var a = 78, b = 113, i, m; for (i = 0; i < 30; i++) { m = (a + b) / 2; if (x * pvap(0, m) + (1 - x) * pvap(1, m) > 760) { b = m; } else { a = m; } } return a; }
  function enrichi(x, n) { var i, t; for (i = 0; i < n; i++) { t = bulle(x); x = x * pvap(0, t) / 760; } return x; }
  function distille(n) { var L = [], z = .5, r = 1, k, y, dv = .005; for (k = 0; k <= 190; k++) { y = enrichi(Math.max(z, 0), n); L.push([k * dv, bulle(y), y, z]); z = (z * r - y * dv) / (r - dv); z = Math.max(0, Math.min(1, z)); r -= dv; } return L; }
  function melange(T, y) { function h(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); } var a = h(T.fa), b = h(T.fb); return 'rgb(' + a.map(function (v, i) { return Math.round(v * y + b[i] * (1 - y)); }).join() + ')'; }
  Sy.distil = function (el, T) {
    var W = 760, H = 440, NB = [1, 3, 10], L = NB.map(distille), q = 0, k = [0, 0, 0], va = false, G = [], acc = 0, der = '', f = 0;
    el.innerHTML = choixDe(T, 'q', ['sans colonne', 'petite colonne', 'grande colonne']) + '<svg class="le-svg sy-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Montage de distillation, température en tête de colonne et composition des fractions recueillies"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Distiller') + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), CO = [T.cour2, T.b, T.a];
    function X(v) { return 440 + v * 300; } function Y(t) { return 220 - (t - 75) * 4.6; }
    function pas(dt) {
      if (va) { k[q] = Math.min(190, k[q] + dt * 21); if (k[q] >= 190) { va = false; if (T.suite) { T.suite(); } } f += dt; acc += dt * 13; while (acc > 1) { acc--; var i = Math.floor(k[q]); G.push({ y: 0, x: Math.random() * 2 - 1, e: Math.random() < L[q][i][3], s: 60 + Math.random() * 40 }); } }
      var haut = q === 0 ? 60 : q === 1 ? 120 : 205; G = G.filter(function (g) { if (va || g.y > 0) { g.y += g.s * dt; } if (!g.t && g.y > haut * Math.pow(Math.random(), .55)) { g.t = 1; if (Math.random() < .3 / NB[q] + .05) { g.e = Math.random() < L[q][Math.floor(k[q])][2]; } } return g.y < haut; });
      dessin(); return true;
    }
    function dessin() {
      var b = '', i = Math.floor(k[q]), P = L[q][i], rest = 1 - P[0], x = 120, hc = q === 0 ? 60 : q === 1 ? 120 : 205, yt = 284 - hc, n = .5 * rest + .03, m, d, j, z;
      b += elevateur(T, x, 402, 110, 30) + chauffe(T, x, 344, 42) + ballon(T, x, 344, 42, n, { col: 284, liq: melange(T, P[3]) });
      b += chem('M' + (x - 14) + ' ' + (yt - 26) + 'V288H' + (x + 14) + 'V' + yt + 'L' + (x + 36) + ' ' + (yt + 6) + 'V' + (yt - 6) + 'L' + (x + 14) + ' ' + (yt - 12) + 'V' + (yt - 26), T.verre2, T.vtr, T.epd * .8); if (q) { d = ''; for (j = yt + 16; j < 274; j += 20) { d += 'M' + (x - 13) + ' ' + j + 'l13 8M' + (x + 13) + ' ' + (j + 10) + 'l-13 8'; } b += chem(d, 'none', T.vtr, T.eps * .8); }
      b += boite(x - 15, yt - 40, 30, 14, T.joint, T.vtr, T.ep, 3) + trait(x, yt - 52, x, yt - 8, T.rouge, T.eps) + rond(x, yt - 5, 4.5, T.rouge);
      b += '<g transform="translate(' + (x + 36) + ' ' + yt + ') rotate(16)">' + boite(10, -13, 116, 26, T.eauf, T.vtr, T.epd * .7, 7) + chem('M0 -5H146M0 5H146', T.verre2, T.vtr, T.eps * .7) + '</g>';
      z = Math.min(9, Math.floor(P[0] * 10)); var xb = x + 36 + 142, yb = yt + 41, large = estLarge(el);
      G.forEach(function (g) { b += rond(x + g.x * 8, 296 - g.y, 3.4, g.e ? T.a : T.b); });
      var g0 = b; b = '';
      /* dix flacons, remplis l'un après l'autre */
      for (j = 0; j < 10; j++) { var a = L[q][Math.min(190, Math.round(j * 20 + 10))][2], r = Math.max(0, Math.min(1, P[0] * 10 - j)), xx = X(j * .1 + .05); b += boite(xx - 12, 300 + 62 * (1 - r), 24, 62 * r, melange(T, a), 'none', 0, 3) + chem('M' + f1(xx - 12) + ' 294V362H' + f1(xx + 12) + 'V294', 'none', T.vtr, T.eps * .8) + (r > .99 || (j === 9 && P[0] > .94) ? txt(T, xx, 382, Math.round(100 * a), 12, T.txt) : ''); }
      b += txt(T, X(.5), 404, '% de cyclohexane dans chaque flacon', 13, T.gris);
      if (va && large) { b += chem('M' + f1(xb) + ' ' + f1(yb) + 'C' + f1(xb + 30) + ' ' + f1(yb + 30) + ' ' + f1(X(z * .1 + .05) - 60) + ' 250 ' + f1(X(z * .1 + .05)) + ' 290', 'none', melange(T, P[2]), T.eps, ' stroke-dasharray="2 8" stroke-dashoffset="' + f1(-f * 60 % 10) + '"'); }
      b += trait(X(0), 34, X(0), 236, T.trait, T.ep) + trait(X(0), 236, X(1), 236, T.trait, T.ep) + txt(T, X(0) + 6, 26, 'température en tête (°C)', 13, T.gris, 'start') + txt(T, X(1), 256, 'fraction distillée', 13, T.gris, 'end');
      [[81, 'cyclohexane'], [111, 'toluène']].forEach(function (h, u) { b += trait(X(0), Y(h[0]), X(1), Y(h[0]), u ? T.b : T.a, T.ep, ' stroke-dasharray="4 5"') + txt(T, X(0) - 7, Y(h[0]) + 5, h[0], 13, u ? T.b : T.a, 'end') + txt(T, u ? X(0) + 6 : X(1), Y(h[0]) + (u ? -6 : 17), h[1], 13, u ? T.b : T.a, u ? 'start' : 'end'); });
      [0, 1, 2].forEach(function (j) { var e = Math.floor(k[j]), p = '', i; if (!e) { return; } for (i = 0; i <= e; i += 2) { p += (p ? 'L' : 'M') + f1(X(L[j][i][0])) + ' ' + f1(Y(L[j][i][1])); } b += '<path d="' + p + '" fill="none" stroke="' + (j === q ? T.courbe : T.cour2) + '" stroke-width="' + (j === q ? T.epd * 1.2 : T.eps) + '" stroke-linejoin="round"/>'; });
      if (k[q]) { b += rond(X(P[0]), Y(P[1]), 5, T.rouge); } pose2(svg, large, g0, b, W, H, -395, 430, 360, 850);
      var s = !k[q] ? 'Mélange à parts égales de cyclohexane <b style="color:' + T.a + '">bleu</b> et de toluène <b style="color:' + T.b + '">orange</b>.' : k[q] < 190 ? (q === 2 ? (P[0] < .44 ? 'La température reste fixe&nbsp;: un <b>palier</b>. Une seule espèce arrive en haut.' : P[0] < .56 ? 'La température grimpe&nbsp;: on change de récipient.' : 'Second palier&nbsp;: c\u2019est le toluène.') : 'La température monte sans palier net&nbsp;: les deux espèces passent ensemble.') : ['<b class="ko">Mal séparé.</b> Les premiers flacons sont plus riches en cyclohexane, mais aucun n\u2019est pur.', 'C\u2019est mieux&nbsp;: les flacons du début et de la fin sont presque purs.', '<b class="ok">Séparé&nbsp;!</b> Deux paliers, deux espèces, recueillies l\u2019une après l\u2019autre.'][q];
      if (s !== der) { der = s; msg.innerHTML = s; } var g = $(el, '[data-go]'); g.disabled = va || k[q] >= 190;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { if (va) { k[q] = 0; } q = +b.getAttribute('data-q'); va = false; G = []; actif(el, 'q', q); } if (b.hasAttribute('data-go')) { va = true; if (T.reveil) { T.reveil(); } if (CALME) { k[q] = 190; va = false; } } if (b.hasAttribute('data-raz')) { k = [0, 0, 0]; va = false; G = []; } dessin(); });
    actif(el, 'q', 0); dessin(); return { pas: pas, etat: function () { return q + ' k=' + k.join(); } };
  };

  /* ------------------------------------------------------------------ chromatographie sur couche mince : chaque molécule alterne entre la plaque (elle s'arrête) et l'éluant (elle avance avec lui) */
  Sy.ccm = function (el, T) {
    var ELU = ['éluant peu polaire', 'éluant intermédiaire', 'éluant très polaire'], RF = [[.04, .2], [.25, .62], [.82, .93]], W = 640, H = 410, Y0 = 350, HF = 280, q = 1, brut = 1, M, t, va = false, der = '', CYC = 13;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'q', ELU) + choixDe(T, 'p', ['produit purifié', 'produit brut']) + '</div><svg class="le-svg or-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Plaque de chromatographie : trois dépôts montent avec l\u2019éluant"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Tremper la plaque') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), LX = [120, 210, 300];
    function raz() { M = []; t = 0; va = false; der = ''; LX.forEach(function (x, l) { for (var i = 0; i < 30; i++) { var e = l === 0 ? 0 : l === 2 ? 1 : (brut && i % 3 === 0 ? 0 : 1); M.push({ l: l, e: e, x: x + normale() * 6, d: normale() * 3, m: Math.random() < RF[q][e] }); } }); actif(el, 'q', q); actif(el, 'p', brut); dessin(); }
    function front() { return HF * Math.sqrt(Math.min(1, t)); }
    function avance(dt) { var a = front(), df, n, i; t = Math.min(1, t + dt / 9); df = front() - a; n = Math.max(1, Math.ceil(df / 2)); df /= n; M.forEach(function (m) { var p = RF[q][m.e]; for (i = 0; i < n; i++) { if (Math.random() < df / CYC / (m.m ? p : 1 - p)) { m.m = !m.m; } if (m.m) { m.d += df; } } }); }
    function pas(dt) { if (va) { avance(dt); if (t >= 1) { va = false; if (T.suite) { T.suite(); } } dessin(); } return true; }
    function dessin() {
      var b = '', d = '', f = front(), c = T.sombre, fin = t >= 1; b += boite(20, 20, 380, 376, T.verre, T.vtr, T.epd * .8, 10) + boite(22, 366, 376, 28, T.eluant, 'none', 0, 8) + boite(70, 34, 280, 350, T.plaque, T.vtr, T.eps * .8, 3) + '<rect x="71" y="' + f1(Y0 - f) + '" width="278" height="' + f1(383 - Y0 + f) + '" fill="' + T.eluant + '" opacity="' + (t ? .5 : 0) + '"/>' + trait(71, Y0, 349, Y0, c, T.ep);
      ['A', 'P', 'E'].forEach(function (n, l) { b += trait(LX[l] - 4, Y0 - 4, LX[l] + 4, Y0 + 4, c, T.ep) + trait(LX[l] + 4, Y0 - 4, LX[l] - 4, Y0 + 4, c, T.ep) + txt(T, LX[l], Y0 + 28, n, 15, c); });
      if (t) { b += trait(71, Y0 - f, 349, Y0 - f, T.eaufl, T.eps); }
      M.forEach(function (m) { b += rond(m.x, Y0 - m.d, 4, m.m || fin ? T.tache[m.e] : T.plaque, T.tache[m.e], T.eps); });
      [['A', 'alcool de départ', 0], ['P', brut ? 'produit brut' : 'produit purifié', -1], ['E', 'ester de référence', 1]].forEach(function (z, i) { d += (z[2] < 0 ? '' : rond(432, 60 + 28 * i, 6, T.tache[z[2]])) + txt(T, 448, 65 + 28 * i, z[0] + '\u2002' + z[1], 15, T.txt, 'start'); });
      d += rond(432, 172, 5, T.tache[1]) + txt(T, 448, 177, 'emportée par l\u2019éluant', 14, T.gris, 'start') + rond(432, 198, 5, T.plaque, T.tache[1], T.eps) + txt(T, 448, 203, 'arrêtée sur la silice', 14, T.gris, 'start');
      if (fin) { [0, 1].forEach(function (e) { var L = M.filter(function (m) { return m.e === e && m.l === (e ? 2 : 0); }), h = L.reduce(function (s, m) { return s + m.d; }, 0) / L.length, x = 362 + e * 16; b += trait(x, Y0, x, Y0 - h, T.tache[e], T.eps) + trait(x - 4, Y0 - h, x + 4, Y0 - h, T.tache[e], T.eps) + trait(x - 4, Y0, x + 4, Y0, T.tache[e], T.eps); d += txt(T, 426, 262 + e * 28, (e ? 'ester' : 'alcool') + ' : h / H = ' + dec(h / HF, 2), 16, T.txt, 'start'); }); }
      pose2(svg, estLarge(el), b, d, W, H, -390, 380, 410, 690); $(el, '[data-go]').textContent = va ? 'Élution\u2026' : fin ? 'Recommencer' : 'Tremper la plaque'; $(el, '[data-go]').disabled = va;
      var s = !t ? 'Trois dépôts&nbsp;: l\u2019alcool de départ, le produit, l\u2019ester de référence.' : !fin ? 'L\u2019éluant monte. Chaque molécule fait des arrêts sur la silice&nbsp;: plus elle s\u2019arrête, moins elle monte.' : q === 0 ? '<b class="ko">Éluant trop peu polaire&nbsp;:</b> tout reste accroché près de la ligne de dépôt.' : q === 2 ? '<b class="ko">Éluant trop polaire&nbsp;:</b> tout est emporté près du front, les taches se confondent.' : brut ? 'Le produit brut donne <b>deux taches</b>&nbsp;: il contient encore de l\u2019alcool.' : '<b class="ok">Une seule tache</b>, à la hauteur de la référence&nbsp;: c\u2019est l\u2019ester, et il est pur.';
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); raz(); } if (b.hasAttribute('data-p')) { brut = +b.getAttribute('data-p'); raz(); } if (b.hasAttribute('data-go')) { if (t >= 1) { raz(); } else { va = true; if (CALME) { while (t < 1) { avance(.05); } va = false; dessin(); if (T.suite) { T.suite(); } } } } if (T.reveil) { T.reveil(); } });
    raz(); return { pas: pas, etat: function () { return 't=' + t.toFixed(2); } };
  };

  /* ------------------------------------------------------------------ légender les montages */
  Sy.legender = function (el, T) {
    var K = ['reflux', 'ampoule', 'buchner', 'distil', 'ccm'], N = ['reflux', 'ampoule', 'filtration', 'distillation', 'CCM'], q = 0, vu, ord, i, faux, prop;
    el.innerHTML = choixDe(T, 'q', N) + '<svg class="le-svg sy-mont" role="img" aria-label="Montage à légender"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' sy-prop"></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), bx = $(el, '.sy-prop');
    function mel(L) { var a = L.slice(), j, k, x; for (j = a.length - 1; j > 0; j--) { k = Math.floor(Math.random() * (j + 1)); x = a[j]; a[j] = a[k]; a[k] = x; } return a; }
    function charge(n) { q = n; vu = {}; faux = 0; i = 0; ord = MONT[K[q]](T).l.map(function (l, j) { return j; }); actif(el, 'q', q); msg.innerHTML = 'Que désigne le repère en couleur&nbsp;?'; pose(); }
    function pose() { var L = MONT[K[q]](T).l; if (i < L.length) { prop = mel([ord[i]].concat(mel(ord.filter(function (j) { return j !== ord[i]; })).slice(0, 3))); bx.innerHTML = prop.map(function (j) { return bouton(T.bt, 'data-c="' + j + '"', L[j][0]); }).join(''); } else { bx.innerHTML = bouton(T.go, 'data-re', 'Refaire'); msg.innerHTML = '<b class="ok">Montage légendé&nbsp;!</b> ' + (faux ? faux + ' erreur' + (faux > 1 ? 's' : '') + '.' : 'Sans faute.'); if (T.suite) { T.suite(); } } dessin(); }
    function dessin() { var m = MONT[K[q]](T); svg.setAttribute('viewBox', m.x + ' 0 ' + m.w + ' ' + m.h); svg.innerHTML = legende(T, m, i < m.l.length ? i + 1 : 99, vu, 16); }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'), j; if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { charge(+b.getAttribute('data-q')); } if (b.hasAttribute('data-re')) { charge(q); }
      if (b.hasAttribute('data-c')) { j = +b.getAttribute('data-c'); if (j === ord[i]) { vu[j] = 1; i++; msg.innerHTML = '<b class="ok">Exact.</b>'; pose(); } else { faux++; b.disabled = true; msg.innerHTML = '<b class="ko">Non.</b> Regardez à quoi le repère est relié.'; } } });
    charge(0); return { pas: function () { return true; } };
  };

  var T0 = {
      txt: INK, gris: '#64748B', ok: '#10B981', ko: '#E11D48', fond: '#fff', trait: '#94A3B8', bord: '#E2E8F0', creux: '#EEF2F7',
      ep: 1.1, eps: 1.5, epd: 2, gras: 500, police: 'system-ui, sans-serif', surno: '#fff', sombre: INK, vif: '#2A6BC4',
      verre: '#F6FAFD', verre2: '#FBFDFE', vtr: '#64748B', liq: '#C4E1F6', eauf: '#DDEFFB', eaufl: '#2A8FD6', metal: '#A3AFBD', chauffe: '#F3DDCB', tchauffe: '#B4764A', ponce: '#fff', tuyau: '#E3B98F', filtrat: '#E9D5F2', joint: '#F0C7B8', papier: '#fff', cristal: '#F7E6B5', tcristal: '#B98A1C', rouge: '#D63B3B', eluant: '#D8F0D2', plaque: '#FDFDFB', organ: '#FBE9B7', tache: ['#7C5AC2', '#C2590A'],
      a: '#1F78C8', fa: '#BBDCF5', b: '#C2590A', fb: '#F9D3B4', imp: '#D63B3B', courbe: '#334155', cour2: '#94A3B8',
      go: 'nt-btn nt-btn-main', bt: 'nt-btn', seg: 'le-seg', rang: 'le-rang', msg: 'nt-msg le-m' };
  function theme(o) { var T = {}, k; for (k in T0) { T[k] = T0[k]; } for (k in o || {}) { T[k] = o[k]; } return T; }
  function hasard(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* =================== 1. Chauffer à reflux =================== */
  (function () {
    var root = document.getElementById('lab-reflux'), a, pred; if (!root) { return; }
    a = Sy.reflux($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } } }));
    pred = Prediction(root, $(root, '.le-seg'), 'quel montage permet de chauffer longtemps, sans perte et sans danger&nbsp;?', ['le ballon bouché', 'le réfrigérant, eau coupée', 'le réfrigérant, eau froide'], 2);
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  })();

  /* =================== 2. Recristalliser =================== */
  (function () {
    var root = document.getElementById('lab-recrist'), a, pred; if (!root) { return; }
    a = Sy.recrist($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } } }));
    pred = Prediction(root, $(root, '.le-svg'), 'on dissout tout à chaud, puis on refroidit. Que retrouve-t-on dans les cristaux&nbsp;?', ['le produit et l\u2019impureté', 'le produit seul', 'l\u2019impureté seule'], 1);
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  })();

  /* =================== 3. Distiller =================== */
  (function () {
    var root = document.getElementById('lab-distil'), a, pred; if (!root) { return; }
    a = Sy.distil($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } } }));
    pred = Prediction(root, $(root, '.le-seg'), 'sans colonne, les premières gouttes recueillies contiennent…', ['du cyclohexane pur', 'les deux espèces, à parts égales', 'les deux espèces, surtout du cyclohexane'], 2);
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  })();

  /* =================== 4. Chromatographie =================== */
  (function () {
    var root = document.getElementById('lab-ccm'), a, pred; if (!root) { return; }
    a = Sy.ccm($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } } }));
    pred = Prediction(root, $(root, '.le-deuxch'), 'l\u2019alcool est plus polaire que l\u2019ester, et la silice est polaire. Lequel montera le plus haut&nbsp;?', ['l\u2019alcool', 'l\u2019ester', 'les deux pareil'], 1);
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  })();

  /* =================== 5. Légender =================== */
  (function () { var root = document.getElementById('tr-legende'); if (root) { Sy.legender($(root, '.le-w'), theme()); } })();

  /* =================== 6. Quelle méthode =================== */
  (function () {
    var root = document.getElementById('tr-methode'); if (!root) { return; }
    var L = [
      ['Le produit forme des cristaux au fond d\u2019une solution froide. Comment l\u2019isoler&nbsp;?', ['par filtration sous vide', 'par distillation fractionnée', 'par extraction liquide-liquide'], 'Un solide se sépare d\u2019un liquide par filtration&nbsp;; l\u2019aspiration l\u2019accélère.'],
      ['Le produit est dissous dans l\u2019eau, mais bien plus soluble dans le cyclohexane. Comment l\u2019isoler&nbsp;?', ['par extraction liquide-liquide', 'par filtration sous vide', 'par recristallisation'], 'Une espèce dissoute traverse le filtre. On lui offre un solvant qu\u2019elle préfère, et qui ne se mélange pas à l\u2019eau.'],
      ['Un solide contient 3&nbsp;% d\u2019impuretés. Il est très soluble dans l\u2019éthanol chaud, et presque pas dans l\u2019éthanol froid. Comment le purifier&nbsp;?', ['par recristallisation dans l\u2019éthanol', 'par lavage à l\u2019éthanol chaud', 'par distillation fractionnée'], 'On dissout tout à chaud, on refroidit&nbsp;: seul le produit cristallise.'],
      ['Deux liquides miscibles bouillent à 77&nbsp;°C et à 118&nbsp;°C. Comment les séparer&nbsp;?', ['par distillation fractionnée', 'dans une ampoule à décanter', 'par filtration sous vide'], 'Ils ne forment qu\u2019une phase&nbsp;: l\u2019ampoule est inutile. Mais leurs températures d\u2019ébullition diffèrent.'],
      ['La phase organique contient un peu d\u2019acide éthanoïque, très soluble dans l\u2019eau. Comment l\u2019ôter&nbsp;?', ['par un lavage à l\u2019eau', 'par ajout de sulfate de magnésium', 'par filtration'], 'L\u2019acide passe dans l\u2019eau de lavage, que l\u2019on jette.'],
      ['La phase organique contient des traces d\u2019eau. Comment les ôter&nbsp;?', ['par ajout d\u2019un solide anhydre', 'par un second lavage à l\u2019eau', 'par recristallisation'], 'Le sulfate de magnésium anhydre capte l\u2019eau. On le retire ensuite par filtration.'],
      ['Le produit bout à 215&nbsp;°C, le solvant extracteur à 35&nbsp;°C. Comment éliminer le solvant&nbsp;?', ['par évaporation, à l\u2019évaporateur rotatif', 'par filtration sous vide', 'par un lavage à l\u2019eau'], 'Le solvant est de loin le plus volatil&nbsp;: il s\u2019évapore seul.'],
      ['Comment vérifier rapidement qu\u2019un <b>solide</b> est pur&nbsp;?', ['en mesurant sa température de fusion', 'en mesurant sa masse', 'en observant sa couleur'], 'Une impureté abaisse la température de fusion et l\u2019étale.'],
      ['Comment identifier un <b>liquide</b> pur en quelques secondes, avec une goutte&nbsp;?', ['en mesurant son indice de réfraction', 'avec un banc Kofler', 'en le recristallisant'], 'Le banc Kofler est réservé aux solides.']];
    Quiz(root, L, 6);
  })();

  /* =================== 7. Lire un chromatogramme =================== */
  (function () {
    var root = document.getElementById('tr-ccm'); if (!root) { return; }
    /* plaque : colonnes [nom, [[hauteur relative, couleur]…]] ; g : graduée en centimètres (front à 10 cm) */
    function plaque(L, g) {
      var T = theme(), n = L.length, w = 44 * n + 30, b = '', W = w + (g ? 60 : 20), k; b += boite(10, 6, w, 226, T.plaque, T.vtr, T.eps * .8, 3) + trait(10, 200, 10 + w, 200, T.sombre, T.ep) + trait(10, 20, 10 + w, 20, T.eaufl, T.eps);
      L.forEach(function (c, i) { var x = 47 + 44 * i; b += trait(x - 3, 197, x + 3, 203, T.sombre, T.ep) + trait(x + 3, 197, x - 3, 203, T.sombre, T.ep) + txt(T, x, 222, c[0], 14, T.sombre); c[1].forEach(function (t) { b += '<ellipse cx="' + x + '" cy="' + f1(200 - 180 * t[0]) + '" rx="8" ry="10" fill="' + T.tache[t[1]] + '"/>'; }); });
      if (g) { for (k = 0; k <= 10; k++) { b += trait(w + 20, 200 - 18 * k, w + (k % 5 ? 25 : 30), 200 - 18 * k, T.gris, T.ep) + (k % 5 ? '' : txt(T, w + 36, 205 - 18 * k, k + (k === 10 ? ' cm' : ''), 13, T.gris, 'start')); } b += trait(w + 20, 20, w + 20, 200, T.gris, T.ep); }
      return '<svg class="sy-q" viewBox="0 0 ' + (W + (g ? 20 : 0)) + ' 238" role="img" aria-label="Chromatogramme">' + b + '</svg>';
    }
    Quiz(root, null, 5, function () {
      var a = .2 + .05 * Math.floor(Math.random() * 3), b = .6 + .05 * Math.floor(Math.random() * 4), h = 3 + Math.floor(Math.random() * 5);
      return shuffle([
        [plaque([['A', [[a, 0]]], ['P', [[a, 0], [b, 1]]], ['E', [[b, 1]]]]) + 'A&nbsp;: réactif, P&nbsp;: produit, E&nbsp;: espèce attendue. Le produit est…', ['l\u2019espèce attendue, avec du réactif', 'l\u2019espèce attendue, pure', 'une autre espèce'], 'Deux taches, aux hauteurs de A et de E&nbsp;: les deux espèces sont présentes.'],
        [plaque([['A', [[a, 0]]], ['P', [[b, 1]]], ['E', [[b, 1]]]]) + 'A&nbsp;: réactif, P&nbsp;: produit, E&nbsp;: espèce attendue. Le produit est…', ['l\u2019espèce attendue, pure', 'un mélange', 'du réactif'], 'Une seule tache, à la même hauteur que la référence.'],
        [plaque([['A', [[a, 0]]], ['P', [[a, 0]]], ['E', [[b, 1]]]]) + 'A&nbsp;: réactif, P&nbsp;: produit, E&nbsp;: espèce attendue. Que s\u2019est-il passé&nbsp;?', ['la transformation n\u2019a pas eu lieu', 'la synthèse est réussie', 'le produit est impur'], 'P et A sont à la même hauteur&nbsp;: il ne reste que du réactif.'],
        [plaque([['P', [[h / 10, 1]]]], 1) + 'Quel est le rapport frontal de cette espèce&nbsp;?', ['0,' + h, '0,' + (10 - h === h ? h + 1 : 10 - h), String(h)], '$h = \\pu{' + h + ' cm}$ et $H = \\pu{10 cm}$, mesurées depuis la ligne de dépôt&nbsp;: $R_\\text{f} = \\dfrac{' + h + '}{10} = 0{,}' + h + '$.'],
        [plaque([['1', [[b, 1]]], ['2', [[a, 0]]]]) + 'Laquelle de ces deux espèces la silice retient-elle le plus&nbsp;?', ['l\u2019espèce 2', 'l\u2019espèce 1', 'aucune&nbsp;: elles ont la même vitesse'], 'Plus une espèce est retenue, moins elle monte.'],
        ['Une espèce passe les trois quarts de son temps accrochée à la silice. Son rapport frontal vaut environ…', ['0,25', '0,75', '1,3'], 'Elle n\u2019avance qu\u2019un quart du temps&nbsp;: elle parcourt un quart du chemin de l\u2019éluant.']]).slice(0, 5);
    });
  })();

  /* =================== 8. Calculer un rendement =================== */
  (function () {
    var root = document.getElementById('tr-rdt'); if (!root) { return; }
    function p(x) { return '$' + Math.round(100 * x) + '\\,\\%$'; }
    Quiz(root, null, 5, function () {
      var m = hasard([5, 8, 10, 20]), r = hasard([.6, .7, .8]), n = hasard([2, 4, 5]), M = hasard([100, 150, 200]), q = hasard([.5, .6, .8]), mx = n * M / 100, u = hasard([[.8, .5], [.9, .5], [.7, .6]]);
      function g(x) { return '$\\pu{' + String(Math.round(x * 100) / 100).replace('.', ',') + ' g}$'; }
      return shuffle([
        ['On pouvait obtenir au maximum ' + g(m) + ' de produit. On en obtient ' + g(m * r) + '. Le rendement vaut…', [p(r), p(1 - r), p(1 / r)], 'Obtenu sur maximal&nbsp;: $\\eta = \\dfrac{m_\\text{exp}}{m_\\text{max}}$.'],
        ['Le réactif limitant est introduit à raison de $\\pu{' + n + ',0E-2 mol}$. Il donne autant de moles de produit, de masse molaire $\\pu{' + M + ' g/mol}$. La masse maximale est…', [g(mx), g(mx * 10), g(mx / 2)], '$m_\\text{max} = n_\\text{max}\\,M = ' + n + ' \\times 10^{-2} \\times ' + M + '$.'],
        ['On pouvait former $\\pu{' + n + ',0E-2 mol}$ de produit, de masse molaire $\\pu{' + M + ' g/mol}$. On en pèse ' + g(mx * q) + '. Le rendement vaut…', [p(q), p(q / 2), p(q === .5 ? .2 : 1 - q)], 'D\u2019abord $m_\\text{max} = ' + n + ' \\times 10^{-2} \\times ' + M + '$, soit ' + g(mx) + '. Puis on divise.'],
        ['Deux étapes successives ont pour rendements ' + p(u[0]) + ' et ' + p(u[1]) + '. Le rendement global vaut…', [p(u[0] * u[1]), p((u[0] + u[1]) / 2), p(u[1])], 'Les rendements se multiplient&nbsp;: la seconde étape ne part que de ce que la première a laissé.'],
        ['La réaction $\\ce{A + 2B -> C}$ part de $\\pu{0,10 mol}$ de A et $\\pu{0,10 mol}$ de B. On obtient $\\pu{0,040 mol}$ de C. Le rendement vaut…', ['$80\\,\\%$', '$40\\,\\%$', '$20\\,\\%$'], 'B est limitant&nbsp;: $x_\\text{max} = \\dfrac{0{,}10}{2} = \\pu{0,050 mol}$, donc $n_\\text{max}(\\text{C}) = \\pu{0,050 mol}$.'],
        ['On calcule un rendement de $108\\,\\%$. L\u2019explication la plus probable&nbsp;:', ['le produit est encore humide', 'la réaction était plus que totale', 'on a perdu du produit au lavage'], 'La balance pèse aussi l\u2019eau et les impuretés.']]).slice(0, 5);
    });
  })();

  /* =================== 9. À quelle étape =================== */
  (function () {
    var root = document.getElementById('tr-etape'); if (!root) { return; }
    var N = ['transformation', 'isolement', 'purification', 'analyse'], L = [
      ['Chauffer le mélange à reflux pendant 45&nbsp;minutes.', 0, 'Les réactifs forment le produit.'], ['Ajouter goutte à goutte le second réactif, sous agitation.', 0, 'La réaction se déroule.'],
      ['Verser dans l\u2019ampoule à décanter, agiter, recueillir la phase organique.', 1, 'On sort le produit du mélange.'], ['Refroidir dans la glace, puis filtrer les cristaux sous vide.', 1, 'On sépare le solide du reste du mélange&nbsp;: c\u2019est le produit brut.'], ['Évaporer le solvant extracteur à l\u2019évaporateur rotatif.', 1, 'On termine l\u2019extraction&nbsp;: il reste le produit brut.'],
      ['Dissoudre le solide brut dans un minimum d\u2019éthanol bouillant, puis laisser refroidir lentement.', 2, 'C\u2019est une recristallisation.'], ['Distiller le liquide brut et recueillir ce qui passe à 142&nbsp;°C.', 2, 'La distillation fractionnée sépare le produit de ses impuretés liquides.'],
      ['Déposer quelques cristaux sur le banc Kofler.', 3, 'La température de fusion renseigne sur l\u2019identité et la pureté.'], ['Comparer sur une plaque de silice le produit et une référence.', 3, 'C\u2019est une CCM.'], ['Enregistrer le spectre infrarouge du produit.', 3, 'Il renseigne sur les liaisons présentes.']];
    Quiz(root, null, 6, function () { return shuffle(L.slice()).slice(0, 6).map(function (x) { return ['«&nbsp;' + x[0] + '&nbsp;»<br>Cette opération appartient à l\u2019étape…', [N[x[1]]].concat(shuffle(N.filter(function (n, i) { return i !== x[1]; })).slice(0, 2)), x[2]]; }); });
  })();

  /* =================== 10. Quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Dans quel ordre se déroule une synthèse&nbsp;?', ['transformer, isoler, purifier, analyser', 'transformer, purifier, isoler, analyser', 'isoler, transformer, analyser, purifier'], 'On sort d\u2019abord le produit du mélange, puis on élimine les impuretés restantes.'],
      ['À quoi sert le réfrigérant d\u2019un montage à reflux&nbsp;?', ['à condenser les vapeurs, qui retombent dans le ballon', 'à refroidir le mélange réactionnel', 'à recueillir le produit pur'], 'Le mélange, lui, reste à ébullition.'],
      ['L\u2019eau du réfrigérant entre…', ['par le bas', 'par le haut', 'par l\u2019un ou l\u2019autre, sans importance'], 'L\u2019enveloppe se remplit alors entièrement.'],
      ['Pourquoi ne bouche-t-on jamais un montage à reflux&nbsp;?', ['la pression monterait dangereusement', 'le mélange refroidirait', 'le dioxygène de l\u2019air est nécessaire'], 'Un gaz chauffé dans un volume fermé finit par faire éclater le verre.'],
      ['La pierre ponce sert à…', ['régulariser l\u2019ébullition', 'accélérer la réaction', 'absorber l\u2019eau formée'], 'Les bulles naissent dans ses pores.'],
      ['Dans une filtration sous vide, qu\u2019est-ce qui pousse le liquide à travers le filtre&nbsp;?', ['la pression de l\u2019air ambiant', 'la chaleur', 'la pompe, qui attire les molécules'], 'L\u2019aspiration ne fait que supprimer la pression opposée.'],
      ['Sécher une phase organique, c\u2019est…', ['éliminer l\u2019eau qu\u2019elle contient', 'évaporer le solvant', 'la refroidir'], 'On ajoute un solide anhydre.'],
      ['Un bon solvant de recristallisation dissout le produit…', ['bien à chaud, mal à froid', 'mal à chaud, bien à froid', 'bien à chaud comme à froid'], 'Tout se dissout à chaud, presque tout réapparaît à froid.'],
      ['On recristallise avec trois fois trop de solvant. Conséquence&nbsp;?', ['on récupère moins de produit', 'le produit est moins pur', 'le produit ne se dissout pas'], 'Une plus grande quantité reste dissoute à froid.'],
      ['On distille un mélange d\u2019éthanol (78&nbsp;°C) et de butan-1-ol (118&nbsp;°C). Quelle espèce sort en premier&nbsp;?', ['l\u2019éthanol', 'le butan-1-ol', 'les deux ensemble, à parts égales'], 'C\u2019est la plus volatile.'],
      ['Un solide attendu à 122&nbsp;°C fond entre 112 et 118&nbsp;°C. Il est probablement…', ['impur', 'pur, mais mal étalonné', 'pur'], 'Fusion trop basse, et étalée&nbsp;: deux signes d\u2019impureté.'],
      ['Sur une plaque de CCM, le produit donne deux taches. Il est…', ['constitué d\u2019au moins deux espèces', 'pur', 'trop dilué'], 'Une espèce pure ne donne qu\u2019une tache.'],
      ['Le rapport frontal est toujours…', ['compris entre 0 et 1', 'supérieur à 1', 'exprimé en centimètres'], 'Une espèce ne dépasse jamais l\u2019éluant qui l\u2019emporte.'],
      ['$n_\\text{max}$, dans le calcul du rendement, se détermine…', ['à partir du réactif limitant', 'en pesant le produit', 'à partir du réactif en excès'], 'C\u2019est lui qui arrête la réaction.'],
      ['Trois étapes de rendement 50&nbsp;% chacune donnent un rendement global de…', ['12,5&nbsp;%', '50&nbsp;%', '150&nbsp;%'], '$0{,}5 \\times 0{,}5 \\times 0{,}5 = 0{,}125$.']
    ], 8);
  })();

})();
</script>
