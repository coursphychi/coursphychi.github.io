+++
title = "Pression"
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
/* montages et tableaux */
.or-large { max-width: 640px; } .sy-large { max-width: 720px; } .le-m b.ko { color: #BE123C; } #lab-reflux .le-svg { max-width: 460px; } .le-svg.sy-mont { max-width: 560px; height: 440px; } .sy-prop { min-height: 5.6em; align-content: center; }
.le-w button:disabled { opacity: 0.45; cursor: default; } .sy-q { display: block; width: 210px; max-width: 100%; height: auto; margin: 0 auto 0.6em; font-family: system-ui, sans-serif; } .sy-img { max-width: 100%; height: auto; margin: 0.4em auto; }
.le-cur { display: inline-flex; align-items: center; gap: 0.6em; } .le-cur span { min-width: 6.4em; text-align: right; } .le-cur input { width: 150px; }
.le-deuxch { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.2em 1.4em; }
@media (max-width: 620px) { .sy-eq { font-size: 0.8em; } .le-svg.or-large, .le-svg.sy-large { max-width: 330px; } .le-svg.sy-mont { height: auto; } }
.av-t { width: auto !important; margin: 0.9em auto !important; border-collapse: collapse !important; background: #fff; }
.av-t :is(th, td) { padding: 0.45em 0.8em !important; border: 0; border-bottom: 1px solid var(--line) !important; background: none !important; color: var(--ink); text-align: center !important; font-weight: 400; font-size: 0.95em; }
.av-t tbody th { border-right: 1px solid #CBD5E1 !important; color: var(--slate); text-align: left !important; } .sy-tt tr:first-child > * { font-weight: 600; } .sy-tt tr:first-child th { color: var(--ink); } .av-t td:only-of-type { text-align: left !important; }
/* pression */
.pn-large { max-width: 720px; } .le-w .pn-gl { touch-action: pan-y; cursor: grab; } .le-w .pn-gl:active { cursor: grabbing; } .le-w svg text { user-select: none; -webkit-user-select: none; }
.pn-curs { gap: 0.5em 1.4em; } .pn-curs .le-seg { margin: 0; } .le-w .le-cur span { width: auto; min-width: 0; flex: none; white-space: nowrap; } .pn-curs i, .nt-ece i, .nt-must i { font-family: Georgia, serif; }
.pn-video { display: block; width: 100%; max-width: 300px; margin: 0.8em auto; border-radius: 12px; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">L'air de la pièce appuie sur votre main avec le poids d'une centaine de kilogrammes, et vous ne sentez rien. Descendez de dix mètres dans l'eau, et cette pression double. D'où vient cette force, et pourquoi change-t-elle avec la profondeur&nbsp;?</p>

## Un fluide vu de près {.nt-h2}

### Ce qui coule {.nt-h3}

<p>L'eau et l'air prennent la forme du récipient qui les contient&nbsp;: ce sont des <b>fluides</b>. Un liquide garde son volume, un gaz occupe toute la place offerte. Grossissons cent millions de fois.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Dans un liquide les molécules se touchent, dans un gaz elles sont très écartées" font-family="system-ui, sans-serif"><rect x="4" y="4" width="370" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="386" y="4" width="370" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="60.0" y="20.0" width="258.0" height="150.0" rx="6" fill="#fff" stroke="#64748B" stroke-width="1.4"/><rect x="446.0" y="20.0" width="250.0" height="150.0" rx="6" fill="#fff" stroke="#64748B" stroke-width="1.4"/><circle cx="70.2" cy="160.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="86.3" cy="160.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="100.8" cy="161.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="119.1" cy="163.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="134.2" cy="161.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="149.1" cy="161.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="163.6" cy="160.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="179.3" cy="163.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="196.9" cy="163.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="212.4" cy="161.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="226.4" cy="162.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="243.3" cy="163.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="259.4" cy="160.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="274.1" cy="162.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="289.4" cy="161.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="77.9" cy="146.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="95.0" cy="149.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="109.4" cy="147.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="126.1" cy="148.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="141.6" cy="148.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="156.0" cy="147.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="171.9" cy="147.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="186.1" cy="147.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="203.8" cy="146.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="216.9" cy="148.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="233.3" cy="147.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="249.5" cy="147.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="266.8" cy="146.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="280.5" cy="146.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="296.8" cy="147.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="70.5" cy="134.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="86.0" cy="133.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="103.5" cy="132.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="116.4" cy="132.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="134.2" cy="134.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="148.2" cy="133.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="163.6" cy="133.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="178.7" cy="134.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="197.1" cy="135.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="212.2" cy="135.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="225.5" cy="132.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="244.1" cy="134.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="257.9" cy="135.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="274.2" cy="134.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="288.7" cy="132.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="77.8" cy="118.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="93.2" cy="120.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="108.7" cy="117.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="123.3" cy="118.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="141.3" cy="119.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="155.3" cy="118.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="173.1" cy="119.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="186.3" cy="118.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="201.4" cy="118.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="219.0" cy="118.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="232.5" cy="119.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="248.8" cy="121.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="264.0" cy="119.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="281.7" cy="119.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="298.0" cy="119.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="70.2" cy="104.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="85.1" cy="104.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="101.4" cy="106.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="118.9" cy="105.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="131.9" cy="104.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="148.2" cy="104.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="163.7" cy="106.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="179.1" cy="103.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="197.2" cy="105.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="213.0" cy="104.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="228.3" cy="105.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="243.5" cy="106.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="258.2" cy="103.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="272.9" cy="106.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="290.7" cy="106.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="77.5" cy="91.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="94.6" cy="91.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="110.2" cy="91.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="125.3" cy="91.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="139.7" cy="92.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="157.5" cy="89.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="173.1" cy="92.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="187.7" cy="89.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="204.1" cy="89.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="219.9" cy="91.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="232.6" cy="89.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="250.0" cy="91.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="266.0" cy="92.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="279.9" cy="89.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="297.8" cy="89.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="72.2" cy="75.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="87.6" cy="77.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="103.4" cy="77.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="119.0" cy="75.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="133.9" cy="76.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="150.3" cy="77.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="164.5" cy="76.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="178.7" cy="75.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="196.1" cy="76.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="212.6" cy="77.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="225.8" cy="76.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="243.5" cy="76.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="256.6" cy="77.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="274.8" cy="75.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="289.5" cy="76.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="78.9" cy="62.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="92.7" cy="62.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="110.7" cy="61.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="123.6" cy="63.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="141.6" cy="62.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="155.8" cy="63.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="172.5" cy="61.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="188.4" cy="61.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="202.2" cy="63.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="218.2" cy="63.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="232.9" cy="63.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="248.6" cy="61.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="265.2" cy="62.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="280.9" cy="63.9" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="297.1" cy="61.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="70.4" cy="48.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="86.6" cy="49.1" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="102.1" cy="47.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="117.0" cy="49.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="132.9" cy="49.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="150.6" cy="48.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="165.2" cy="48.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="179.6" cy="49.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="195.7" cy="49.7" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="210.8" cy="49.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="227.9" cy="48.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="242.4" cy="47.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="259.1" cy="48.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="274.3" cy="47.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="288.1" cy="47.3" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M516.4 65.4L530.0 48.6" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/><path d="M595.0 24.0L606.1 38.2" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/><path d="M591.1 46.8L579.4 77.2" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/><path d="M456.4 70.9L468.1 96.0" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/><path d="M485.9 58.5L470.9 40.6" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/><path d="M569.6 143.4L553.4 138.4" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/><path d="M582.2 147.2L600.7 154.5" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/><path d="M692.2 57.0L681.9 34.8" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/><circle cx="530.0" cy="48.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="606.1" cy="38.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="579.4" cy="77.2" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="468.1" cy="96.0" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="470.9" cy="40.6" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="553.4" cy="138.4" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="600.7" cy="154.5" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="681.9" cy="34.8" r="6.6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><text x="189.0" y="196.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">liquide</text><text x="189.0" y="222.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">au contact, elles glissent</text><text x="571.0" y="196.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">gaz</text><text x="571.0" y="222.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">loin les unes des autres, elles filent</text></svg>

<p>Dans l'air qui vous entoure, deux molécules voisines sont séparées par une dizaine de fois leur propre taille. Entre elles, il n'y a rien. Voilà pourquoi l'air se comprime si bien, et l'eau presque pas.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un <b>fluide</b> est un corps qui coule et n'a pas de forme propre&nbsp;: un <span class="imp nt-hole">liquide</span> ou un <span class="imp nt-hole">gaz</span>.</p>
</div>

### Trois grandeurs pour des milliards de molécules {.nt-h3}

<p>Un dé à coudre d'air contient quelques $10^{19}$ molécules. Impossible de les suivre une à une. Trois grandeurs, mesurables avec trois instruments, suffisent à résumer ce qu'elles font toutes ensemble.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 230" role="img" aria-label="Masse volumique, température, pression : trois grandeurs, trois traits du monde microscopique" font-family="system-ui, sans-serif"><rect x="4" y="4" width="246" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="257" y="4" width="246" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="510" y="4" width="246" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="127.0" y="176.0" font-size="18" fill="#1F78C8" text-anchor="middle" font-weight="600">masse volumique</text><text x="127.0" y="204.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">entités nombreuses et lourdes</text><text x="380.0" y="176.0" font-size="18" fill="#D63B3B" text-anchor="middle" font-weight="600">température</text><text x="380.0" y="204.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">entités rapides</text><text x="633.0" y="176.0" font-size="18" fill="#C2590A" text-anchor="middle" font-weight="600">pression</text><text x="633.0" y="204.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">chocs sur les parois</text><circle cx="61.2" cy="88.4" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="87.5" cy="40.6" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="45.9" cy="117.7" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="62.6" cy="57.4" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="183.4" cy="108.2" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="195.1" cy="128.2" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="143.0" cy="80.6" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="205.1" cy="98.9" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="202.3" cy="45.3" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="172.9" cy="58.7" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="178.0" cy="91.4" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="141.9" cy="55.7" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="160.0" cy="125.6" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="141.1" cy="121.1" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="201.8" cy="63.9" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="150.9" cy="40.5" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="141.2" cy="101.8" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="196.7" cy="82.1" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="162.5" cy="82.1" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="165.7" cy="104.4" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="183.9" cy="38.2" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="178.3" cy="133.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><rect x="37.0" y="26.0" width="84.0" height="116.0" rx="5" fill="none" stroke="#64748B" stroke-width="1.2"/><rect x="133.0" y="26.0" width="84.0" height="116.0" rx="5" fill="none" stroke="#64748B" stroke-width="1.2"/><circle cx="330.0" cy="46.0" r="7" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M340.0 46.0L349.4 46.0" stroke="#D63B3B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M358.0 46.0L347.3 51.4L347.3 40.6Z" fill="#D63B3B"/><circle cx="330.0" cy="84.0" r="7" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M340.0 84.0L377.4 84.0" stroke="#D63B3B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M386.0 84.0L375.3 89.4L375.3 78.6Z" fill="#D63B3B"/><circle cx="330.0" cy="122.0" r="7" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M340.0 122.0L413.4 122.0" stroke="#D63B3B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M422.0 122.0L411.3 127.4L411.3 116.6Z" fill="#D63B3B"/><rect x="652.0" y="20.0" width="10.0" height="128.0" rx="2" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M580.0 22.0L642.0 48.0" stroke="#1F78C8" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".6"/><path d="M642.0 48.0L606.0 62.3" stroke="#1F78C8" stroke-width="1.2" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="642.0" cy="48.0" r="7" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M664.0 48.0L684.6 48.0" stroke="#C2590A" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M694.0 48.0L682.2 53.9L682.2 42.1Z" fill="#C2590A"/><path d="M580.0 104.0L642.0 84.0" stroke="#1F78C8" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".6"/><path d="M642.0 84.0L606.0 73.0" stroke="#1F78C8" stroke-width="1.2" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="642.0" cy="84.0" r="7" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M664.0 84.0L684.6 84.0" stroke="#C2590A" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M694.0 84.0L682.2 89.9L682.2 78.1Z" fill="#C2590A"/><path d="M580.0 102.0L642.0 120.0" stroke="#1F78C8" stroke-width="1.2" stroke-linecap="round" fill="none" opacity=".6"/><path d="M642.0 120.0L606.0 129.9" stroke="#1F78C8" stroke-width="1.2" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="642.0" cy="120.0" r="7" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M664.0 120.0L684.6 120.0" stroke="#C2590A" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M694.0 120.0L682.2 125.9L682.2 114.1Z" fill="#C2590A"/></svg>

<div class="nt-scroll"><table class="av-t sy-tt">
<tbody>
<tr><th></th><th>À notre échelle</th><th>À l'échelle des molécules</th></tr>
<tr><th>masse volumique $\rho$</th><td>balance et éprouvette, en $\pu{kg/m3}$</td><td>leur masse et leur nombre par unité de volume</td></tr>
<tr><th>température $T$</th><td>thermomètre, en °C ou en K</td><td>leur agitation</td></tr>
<tr><th>pression $P$</th><td>manomètre, en Pa</td><td>leurs chocs contre les parois</td></tr>
</tbody></table></div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>La <b>masse volumique</b> est d'autant plus grande que les entités sont <span class="imp nt-hole">proches</span> et <span class="imp nt-hole">lourdes</span>.</li>
<li>La <b>température</b> traduit l'<span class="imp nt-hole">agitation</span> des entités.</li>
<li>La <b>pression</b> traduit les <span class="imp nt-hole">chocs</span> des entités contre les parois.</li>
</ul>
</div>

### Des chocs, et une aiguille qui se tient tranquille {.nt-h3}

<div class="nt-lab" id="lab-gaz">
<p class="nt-tag"><i class="fa-solid fa-fire"></i>Animation</p>
<p class="nt-lab-title">Un gaz de quelques molécules</p>
<div class="le-w"></div>
</div>

<p>Avec quarante molécules, l'aiguille tremble&nbsp;: on devine chaque choc. Sur un seul centimètre carré de vitre, l'air en produit environ $3 \times 10^{23}$ par seconde. Leur moyenne ne bouge plus&nbsp;: c'est la pression, parfaitement stable, que lit un manomètre.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Le pneu du matin et le pneu du soir</p>
<p>On contrôle la pression d'un pneu à froid, puis après une heure d'autoroute. Elle a augmenté, sans qu'on ait ajouté d'air. Pourquoi&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Des chocs plus rapides</span></summary>
<div class="nt-d-body">
<p>Le roulement a échauffé l'air du pneu. Son volume et son nombre de molécules n'ont presque pas changé, mais elles vont <b>plus vite</b>&nbsp;: elles frappent la gomme plus fort et plus souvent. C'est pourquoi on règle toujours la pression à froid.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">À quelle vitesse vont-elles&nbsp;?</span></summary>
<div class="nt-d-body">
<p>À $\pu{20 °C}$, les molécules de diazote de l'air ont une vitesse moyenne d'environ $\pu{470 m/s}$, plus que le son. À $\pu{1000 °C}$, environ $\pu{980 m/s}$.</p>
<p>Pourtant, un parfum met plusieurs minutes à traverser une pièce&nbsp;: chaque molécule en heurte une autre des milliards de fois par seconde, et repart au hasard.</p>
</div>
</details>

## La force pressante {.nt-h2}

### Toujours perpendiculaire {.nt-h3}

<p>Une molécule arrive de biais et rebondit, comme une balle sur un mur lisse. Que reçoit la paroi&nbsp;?</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 236" role="img" aria-label="Un choc oblique ne pousse la paroi que perpendiculairement" font-family="system-ui, sans-serif"><rect x="20.0" y="186.0" width="440.0" height="16.0" rx="3" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M60.0 40.0L226.0 176.0" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M234.0 176.0L385.7 51.2" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M392.0 46.0L387.4 56.4L380.9 48.5Z" fill="#1F78C8"/><circle cx="96.0" cy="70.0" r="9" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="230.0" cy="176.0" r="9" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M230.0 206.0L230.0 223.3" stroke="#C2590A" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M230.0 234.0L223.3 220.7L236.7 220.7Z" fill="#C2590A"/><text x="214.0" y="228.0" font-size="14" fill="#C2590A" text-anchor="end" font-weight="400">poussée sur la paroi</text><text x="122.0" y="150.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">avant</text><text x="350.0" y="130.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">après</text><text x="500.0" y="70.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">le long de la paroi</text><text x="500.0" y="92.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">vitesse inchangée</text><text x="500.0" y="136.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">vers la paroi</text><text x="500.0" y="158.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">vitesse retournée</text><text x="500.0" y="180.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="400">c’est ce qui pousse</text></svg>

<p>Seul le mouvement <b>vers</b> la paroi s'inverse. La paroi est donc poussée droit devant elle, jamais de côté. Et si l'on fait la somme de tous les chocs, les petits frottements dans un sens et dans l'autre s'annulent&nbsp;: dans un fluide au repos, il ne reste qu'une poussée perpendiculaire.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 286" role="img" aria-label="Les forces pressantes sont perpendiculaires à la paroi, du fluide vers la paroi" font-family="system-ui, sans-serif"><rect x="4" y="4" width="370" height="278" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="386" y="4" width="370" height="278" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M189 202.88q-6 9 2 22.2" fill="none" stroke="#64748B" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="189" cy="120" rx="74" ry="83.6" fill="#EEF6FD" stroke="#2A8FD6" stroke-width="2"/><path d="M259.5 145.5L278.6 150.9" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M286.4 153.1L275.2 155.3L278.0 145.5Z" fill="#C2590A"/><path d="M232.7 187.4L245.4 202.7" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M250.6 209.0L240.2 204.4L248.0 197.9Z" fill="#C2590A"/><path d="M189.3 203.6L189.4 223.4" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M189.4 231.6L184.3 221.4L194.5 221.4Z" fill="#C2590A"/><path d="M145.8 187.8L133.2 203.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M128.1 209.6L130.6 198.4L138.5 204.9Z" fill="#C2590A"/><path d="M118.7 146.2L99.7 151.7" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M91.8 154.0L100.2 146.3L103.1 156.0Z" fill="#C2590A"/><path d="M118.5 94.5L99.4 89.1" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M91.6 86.9L102.8 84.7L100.0 94.5Z" fill="#C2590A"/><path d="M145.3 52.6L132.6 37.3" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M127.4 31.0L137.8 35.6L130.0 42.1Z" fill="#C2590A"/><path d="M188.7 36.4L188.6 16.6" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M188.6 8.4L193.7 18.6L183.5 18.6Z" fill="#C2590A"/><path d="M232.2 52.2L244.8 36.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M249.9 30.4L247.4 41.6L239.5 35.1Z" fill="#C2590A"/><path d="M259.3 93.8L278.3 88.3" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M286.2 86.0L277.8 93.7L274.9 84.0Z" fill="#C2590A"/><text x="189.0" y="264.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">l’air du ballon pousse vers l’extérieur</text><path d="M420 196Q571 126 722 196" fill="none" stroke="#475569" stroke-width="34" stroke-linejoin="round" stroke-linecap="round"/><path d="M420 196Q571 126 722 196" fill="none" stroke="#BFE0F7" stroke-width="26" stroke-linejoin="round" stroke-linecap="round"/><path d="M457.2 164.0L429.4 80.5" stroke="#2A8FD6" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M456.9 163.0L450.3 143.3" stroke="#C2590A" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M447.1 133.6L457.2 143.7L445.1 147.8Z" fill="#C2590A"/><path d="M514.0 149.8L499.5 63.0" stroke="#2A8FD6" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M513.8 148.8L510.4 128.3" stroke="#C2590A" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M508.7 118.2L517.2 129.8L504.5 131.9Z" fill="#C2590A"/><path d="M571.0 145.0L571.0 57.0" stroke="#2A8FD6" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M571.0 144.0L571.0 123.2" stroke="#C2590A" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M571.0 113.0L577.4 125.8L564.6 125.8Z" fill="#C2590A"/><path d="M628.0 149.8L642.5 63.0" stroke="#2A8FD6" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M628.2 148.8L631.6 128.3" stroke="#C2590A" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M633.3 118.2L637.5 131.9L624.8 129.8Z" fill="#C2590A"/><path d="M684.8 164.0L712.6 80.5" stroke="#2A8FD6" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M685.1 163.0L691.7 143.3" stroke="#C2590A" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M694.9 133.6L696.9 147.8L684.8 143.7Z" fill="#C2590A"/><text x="571.0" y="264.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">l’eau jaillit perpendiculairement au tuyau</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un fluide au repos exerce sur une paroi une <b>force pressante</b> $\vec{F}$&nbsp;:</p>
<ul class="nt-facts">
<li>de direction <span class="imp nt-hole">perpendiculaire</span> à la paroi&nbsp;;</li>
<li>de sens&nbsp;: du <span class="imp nt-hole">fluide</span> vers la <span class="imp nt-hole">paroi</span>.</li>
</ul>
</div>

### La pression, une force par unité de surface {.nt-h3}

<p>Doublons la surface&nbsp;: elle reçoit deux fois plus de chocs, donc une force double. La force dépend de la surface choisie. Le <b>rapport</b> de la force à la surface, lui, ne décrit plus que le fluide.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="Même pression, surface double : force double" font-family="system-ui, sans-serif"><rect x="60.0" y="160.0" width="130.0" height="14.0" rx="2" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><circle cx="94.9" cy="69.1" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="139.5" cy="36.0" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="69.0" cy="89.3" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="182.0" cy="63.9" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="140.5" cy="91.4" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="154.7" cy="72.3" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="102.1" cy="33.6" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="112.9" cy="86.8" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="168.6" cy="38.2" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M81.7 112.0L81.7 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M81.7 157.0L76.6 146.8L86.8 146.8Z" fill="#C2590A"/><path d="M125.0 112.0L125.0 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M125.0 157.0L119.9 146.8L130.1 146.8Z" fill="#C2590A"/><path d="M168.3 112.0L168.3 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M168.3 157.0L163.2 146.8L173.4 146.8Z" fill="#C2590A"/><text x="125.0" y="200.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">surface S</text><text x="125.0" y="224.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">force F</text><rect x="330.0" y="160.0" width="260.0" height="14.0" rx="2" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><circle cx="531.9" cy="88.2" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="456.3" cy="49.6" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="337.6" cy="77.2" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="452.7" cy="83.9" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="428.9" cy="84.6" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="404.3" cy="86.8" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="516.3" cy="60.1" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="384.8" cy="69.7" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="544.3" cy="54.7" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="360.3" cy="86.7" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="360.5" cy="45.1" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="493.1" cy="51.6" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="570.6" cy="72.1" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="495.4" cy="79.7" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="414.0" cy="45.0" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="508.6" cy="32.4" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="577.8" cy="48.4" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="577.4" cy="93.1" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><path d="M351.7 112.0L351.7 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M351.7 157.0L346.6 146.8L356.8 146.8Z" fill="#C2590A"/><path d="M395.0 112.0L395.0 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M395.0 157.0L389.9 146.8L400.1 146.8Z" fill="#C2590A"/><path d="M438.3 112.0L438.3 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M438.3 157.0L433.2 146.8L443.4 146.8Z" fill="#C2590A"/><path d="M481.7 112.0L481.7 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M481.7 157.0L476.6 146.8L486.8 146.8Z" fill="#C2590A"/><path d="M525.0 112.0L525.0 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M525.0 157.0L519.9 146.8L530.1 146.8Z" fill="#C2590A"/><path d="M568.3 112.0L568.3 148.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M568.3 157.0L563.2 146.8L573.4 146.8Z" fill="#C2590A"/><text x="460.0" y="200.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">surface 2 S</text><text x="460.0" y="224.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">force 2 F</text><text x="624.0" y="78.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">par unité</text><text x="624.0" y="98.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">de surface,</text><text x="624.0" y="120.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">c’est pareil</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <b>pression</b> $P$ d'un fluide est la force pressante exercée par unité de surface&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$P = \dfrac{F}{S} \qquad\text{soit}\qquad F = P \times S$</p>
<ul class="nt-facts">
<li>$F$ en <span class="imp nt-hole">newtons</span> (N)&nbsp;;</li>
<li>$S$ en <span class="imp nt-hole">mètres carrés</span> ($\pu{m2}$)&nbsp;;</li>
<li>$P$ en <span class="imp nt-hole">pascals</span> (Pa)&nbsp;: $\pu{1 Pa} = \pu{1 N/m2}$.</li>
</ul>
</div>

<p>Le pascal est minuscule&nbsp;: c'est à peu près la pression d'une feuille de papier posée sur une table. On utilise donc aussi&nbsp;:</p>

<div class="nt-scroll"><table class="av-t">
<tbody>
<tr><th>l'hectopascal</th><td>$\pu{1 hPa} = \pu{100 Pa}$</td><td>météo</td></tr>
<tr><th>le bar</th><td>$\pu{1 bar} = \pu{E5 Pa} = \pu{1000 hPa}$</td><td>pneus, plongée</td></tr>
<tr><th>l'atmosphère</th><td>$\pu{1 atm} = \pu{1,013E5 Pa} = \pu{1013 hPa}$</td><td>pression moyenne au niveau de la mer</td></tr>
</tbody></table></div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 210" role="img" aria-label="Quelques pressions, de l’Everest à la fosse des Mariannes, sur une échelle où chaque graduation multiplie par dix" font-family="system-ui, sans-serif"><path d="M40.0 110.0L735.8 110.0" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M744.0 110.0L733.8 115.1L733.8 104.9Z" fill="#94A3B8"/><path d="M70.0 103.0L70.0 117.0" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" fill="none"/><text x="70.0" y="136.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">0,1</text><path d="M210.0 103.0L210.0 117.0" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" fill="none"/><text x="210.0" y="136.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">1</text><path d="M350.0 103.0L350.0 117.0" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" fill="none"/><text x="350.0" y="136.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">10</text><path d="M490.0 103.0L490.0 117.0" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" fill="none"/><text x="490.0" y="136.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">100</text><path d="M630.0 103.0L630.0 117.0" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" fill="none"/><text x="630.0" y="136.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">1 000</text><text x="742.0" y="136.0" font-size="13" fill="#64748B" text-anchor="end" font-weight="400">bar</text><path d="M142.6 110.0L142.6 72.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="142.6" cy="110.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="142.6" y="44.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="600">Everest</text><text x="142.6" y="62.0" font-size="14" fill="#C2590A" text-anchor="middle" font-weight="400">0,33 bar</text><path d="M210.8 110.0L210.8 150.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="210.8" cy="110.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="194.8" y="168.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="600">bord de mer</text><text x="194.8" y="186.0" font-size="14" fill="#C2590A" text-anchor="middle" font-weight="400">1,0 bar</text><path d="M252.1 110.0L252.1 72.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="252.1" cy="110.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="252.1" y="44.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="600">cocotte</text><text x="252.1" y="62.0" font-size="14" fill="#C2590A" text-anchor="middle" font-weight="400">2 bar</text><path d="M282.6 110.0L282.6 150.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="282.6" cy="110.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="296.6" y="168.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="600">pneu</text><text x="296.6" y="186.0" font-size="14" fill="#C2590A" text-anchor="middle" font-weight="400">3,3 bar</text><path d="M532.1 110.0L532.1 72.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="532.1" cy="110.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="532.1" y="44.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="600">bouteille de plongée</text><text x="532.1" y="62.0" font-size="14" fill="#C2590A" text-anchor="middle" font-weight="400">200 bar</text><path d="M635.8 110.0L635.8 150.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="635.8" cy="110.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="635.8" y="168.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="600">fosse des Mariannes</text><text x="635.8" y="186.0" font-size="14" fill="#C2590A" text-anchor="middle" font-weight="400">1 100 bar</text></svg>

### Un kilogramme par centimètre carré {.nt-h3}

<p>Quelle force l'air exerce-t-il sur un centimètre carré de votre peau&nbsp;?</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: de la pression à la force</p>
<ol class="nt-steps">
<li><p><b>Convertir la pression</b> en pascals&nbsp;: $P = \pu{1013 hPa} = \pu{1,013E5 Pa}$.</p></li>
<li><p><b>Convertir la surface</b> en mètres carrés&nbsp;: $\pu{1 cm} = \pu{1E-2 m}$, donc $\pu{1 cm2} = (\pu{1E-2 m})^2 = \pu{1E-4 m2}$.</p></li>
<li><p><b>Multiplier</b>&nbsp;: $F = P \times S = 1{,}013 \times 10^{5} \times 1 \times 10^{-4} = \pu{10 N}$.</p></li>
</ol>
<p>C'est le poids d'une masse de $\pu{1 kg}$.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="L’air pousse sur 1 cm² comme une masse de 1 kg" font-family="system-ui, sans-serif"><rect x="70.0" y="196.0" width="250.0" height="12.0" rx="2" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><rect x="170.0" y="184.0" width="50.0" height="12.0" rx="1" fill="#FBE9B7" stroke="#475569" stroke-width="1.1"/><text x="195.0" y="232.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1 cm²</text><path d="M178.0 118.0L178.0 172.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M178.0 181.0L172.9 170.8L183.1 170.8Z" fill="#C2590A"/><path d="M195.0 118.0L195.0 172.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M195.0 181.0L189.9 170.8L200.1 170.8Z" fill="#C2590A"/><path d="M212.0 118.0L212.0 172.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M212.0 181.0L206.9 170.8L217.1 170.8Z" fill="#C2590A"/><circle cx="163.3" cy="103.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="151.7" cy="82.8" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="146.9" cy="45.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="252.9" cy="42.2" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="211.5" cy="62.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="189.6" cy="65.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="184.3" cy="99.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="181.0" cy="34.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="241.6" cy="72.7" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="204.2" cy="84.8" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="218.4" cy="102.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="168.0" cy="59.7" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><text x="300.0" y="72.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">l’air</text><text x="385.0" y="150.0" font-size="34" fill="#64748B" text-anchor="middle" font-weight="600">=</text><rect x="440.0" y="196.0" width="250.0" height="12.0" rx="2" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><rect x="540.0" y="184.0" width="50.0" height="12.0" rx="1" fill="#FBE9B7" stroke="#475569" stroke-width="1.1"/><path d="M530 180L544 120H586L600 180Z" fill="#A3AFBD" stroke="#475569" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="565.0" cy="112.0" r="10" fill="none" stroke="#475569" stroke-width="3.0"/><text x="565.0" y="160.0" font-size="17" fill="#17242b" text-anchor="middle" font-weight="600">1 kg</text><text x="565.0" y="232.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1 cm²</text></svg>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>$\pu{1 cm2}$ ne vaut pas $\pu{0,01 m2}$, mais $\pu{0,0001 m2}$&nbsp;: il faut cent rangées de cent carrés de $\pu{1 cm}$ pour couvrir un mètre carré.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Pourquoi les vitres tiennent-elles&nbsp;?</p>
<p>Sur une vitre d'un mètre carré, l'air du dehors appuie avec une force de $\pu{1E5 N}$&nbsp;: le poids de dix tonnes. Pourquoi ne casse-t-elle pas&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">L'air du dedans pousse autant</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Une vitre poussée des deux côtés ne bouge pas ; d’un seul côté, elle cède" font-family="system-ui, sans-serif"><rect x="4" y="4" width="370" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="386" y="4" width="370" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="44.0" y="24.0" width="141.0" height="166.0" rx="6" fill="#F3F9FE" stroke="none" stroke-width="1"/><rect x="193.0" y="24.0" width="141.0" height="166.0" rx="6" fill="#F3F9FE" stroke="none" stroke-width="1.1"/><rect x="185.0" y="24.0" width="8.0" height="166.0" rx="2" fill="#BFE0F7" stroke="#64748B" stroke-width="1.2"/><path d="M123.0 50.0L174.8 50.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M183.0 50.0L172.8 55.1L172.8 44.9Z" fill="#C2590A"/><path d="M255.0 50.0L203.2 50.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M195.0 50.0L205.2 44.9L205.2 55.1Z" fill="#C2590A"/><path d="M123.0 88.0L174.8 88.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M183.0 88.0L172.8 93.1L172.8 82.9Z" fill="#C2590A"/><path d="M255.0 88.0L203.2 88.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M195.0 88.0L205.2 82.9L205.2 93.1Z" fill="#C2590A"/><path d="M123.0 126.0L174.8 126.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M183.0 126.0L172.8 131.1L172.8 120.9Z" fill="#C2590A"/><path d="M255.0 126.0L203.2 126.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M195.0 126.0L205.2 120.9L205.2 131.1Z" fill="#C2590A"/><path d="M123.0 164.0L174.8 164.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M183.0 164.0L172.8 169.1L172.8 158.9Z" fill="#C2590A"/><path d="M255.0 164.0L203.2 164.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M195.0 164.0L205.2 158.9L205.2 169.1Z" fill="#C2590A"/><text x="79.0" y="112.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">air</text><text x="299.0" y="112.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">air</text><rect x="426.0" y="24.0" width="141.0" height="166.0" rx="6" fill="#F3F9FE" stroke="none" stroke-width="1"/><rect x="575.0" y="24.0" width="141.0" height="166.0" rx="6" fill="#fff" stroke="#64748B" stroke-width="1.1"/><path d="M571 24Q597 107 571 190" fill="none" stroke="#BFE0F7" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M505.0 50.0L566.8 50.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M575.0 50.0L564.8 55.1L564.8 44.9Z" fill="#C2590A"/><path d="M505.0 88.0L566.8 88.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M575.0 88.0L564.8 93.1L564.8 82.9Z" fill="#C2590A"/><path d="M505.0 126.0L566.8 126.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M575.0 126.0L564.8 131.1L564.8 120.9Z" fill="#C2590A"/><path d="M505.0 164.0L566.8 164.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M575.0 164.0L564.8 169.1L564.8 158.9Z" fill="#C2590A"/><text x="461.0" y="112.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">air</text><text x="661.0" y="112.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">vide</text><text x="189.0" y="224.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">les deux forces se compensent</text><text x="571.0" y="224.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">dix tonnes par mètre carré</text></svg>
<p>L'air est aussi de l'autre côté, à la même pression. Les deux forces se compensent. Retirez l'air d'un côté, et tout s'écrase&nbsp;: c'est ce qui arrive à une brique de jus dont on aspire l'air. Votre corps, lui, est rempli de liquides à la même pression que l'air.</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-force">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Pression, force, surface</p>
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

## Comprimer un gaz&nbsp;: la loi de Mariotte {.nt-h2}

### Moitié moins de place {.nt-h3}

<p>Bouchez une seringue avec le doigt et poussez le piston. Aucune molécule ne s'échappe, et leur vitesse ne change pas si la température reste la même. Réduisons le volume de moitié.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="Volume divisé par deux : deux fois plus de molécules près de la paroi, deux fois plus de chocs" font-family="system-ui, sans-serif"><rect x="70.0" y="14.0" width="320.0" height="80.0" rx="4" fill="#F6FAFD" stroke="#64748B" stroke-width="1.4"/><rect x="56.0" y="49.0" width="14.0" height="10.0" rx="2" fill="#475569" stroke="none" stroke-width="1"/><circle cx="145.1" cy="56.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="182.8" cy="60.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="256.0" cy="25.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="80.8" cy="76.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="151.2" cy="36.5" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="361.8" cy="52.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="316.2" cy="52.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="258.6" cy="78.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="226.6" cy="69.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="293.9" cy="60.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="163.2" cy="23.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="282.6" cy="79.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="204.2" cy="82.7" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="328.4" cy="27.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="115.9" cy="35.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="256.2" cy="40.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="222.1" cy="46.5" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="321.9" cy="86.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><rect x="370.0" y="16.0" width="13.0" height="76.0" rx="2" fill="#475569" stroke="#64748B" stroke-width="0.66"/><rect x="383.0" y="49.0" width="42.0" height="10.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="1"/><rect x="422.0" y="18.0" width="9.0" height="72.0" rx="3" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M64.0 34.0L32.2 34.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M24.0 34.0L34.2 28.9L34.2 39.1Z" fill="#C2590A"/><path d="M64.0 74.0L32.2 74.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M24.0 74.0L34.2 68.9L34.2 79.1Z" fill="#C2590A"/><text x="480.0" y="50.0" font-size="18" fill="#1E293B" text-anchor="start" font-weight="600">volume V</text><text x="480.0" y="76.0" font-size="18" fill="#C2590A" text-anchor="start" font-weight="600">pression P</text><rect x="70.0" y="128.0" width="320.0" height="80.0" rx="4" fill="#F6FAFD" stroke="#64748B" stroke-width="1.4"/><rect x="56.0" y="163.0" width="14.0" height="10.0" rx="2" fill="#475569" stroke="none" stroke-width="1"/><circle cx="109.4" cy="170.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="127.3" cy="174.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="162.1" cy="139.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="78.8" cy="190.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="112.3" cy="150.5" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="212.4" cy="166.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="190.8" cy="166.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="163.3" cy="192.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="148.2" cy="183.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="180.1" cy="174.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="118.0" cy="137.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="130.7" cy="187.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="196.5" cy="141.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="95.5" cy="149.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="162.2" cy="154.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="146.0" cy="160.5" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="193.5" cy="200.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="174.1" cy="148.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><rect x="220.0" y="130.0" width="13.0" height="76.0" rx="2" fill="#475569" stroke="#64748B" stroke-width="0.66"/><rect x="233.0" y="163.0" width="192.0" height="10.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="1"/><rect x="422.0" y="132.0" width="9.0" height="72.0" rx="3" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M64.0 138.0L32.2 138.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M24.0 138.0L34.2 132.9L34.2 143.1Z" fill="#C2590A"/><path d="M64.0 158.0L32.2 158.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M24.0 158.0L34.2 152.9L34.2 163.1Z" fill="#C2590A"/><path d="M64.0 178.0L32.2 178.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M24.0 178.0L34.2 172.9L34.2 183.1Z" fill="#C2590A"/><path d="M64.0 198.0L32.2 198.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M24.0 198.0L34.2 192.9L34.2 203.1Z" fill="#C2590A"/><text x="480.0" y="164.0" font-size="18" fill="#1E293B" text-anchor="start" font-weight="600">volume V / 2</text><text x="480.0" y="190.0" font-size="18" fill="#C2590A" text-anchor="start" font-weight="600">pression 2 P</text></svg>

<p>Les mêmes molécules sont deux fois plus serrées. Chaque centimètre carré de paroi en voit arriver deux fois plus à chaque seconde&nbsp;: la pression <b>double</b>. Avec un volume trois fois plus petit, elle triplerait.</p>

<div class="nt-lab" id="lab-mariotte">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Animation</p>
<p class="nt-lab-title">Une seringue et un manomètre</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Loi de Mariotte</p>
<p>Pour une <span class="imp nt-hole">quantité</span> donnée de gaz, à <span class="imp nt-hole">température</span> constante, le produit de la pression par le volume est constant&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$P \times V = \text{constante} \qquad\text{soit}\qquad P_1 \times V_1 = P_2 \times V_2$</p>
</div>

<p class="nt-note">Robert Boyle publie cette loi en 1662, Edme Mariotte la retrouve en 1676. En anglais, c'est la <i>Boyle's law</i>. Elle est très bien vérifiée tant que la pression n'est pas trop élevée, c'est-à-dire tant que les molécules restent loin les unes des autres.</p>

### Reconnaître la loi sur un graphique {.nt-h3}

<p>La courbe de $P$ en fonction de $V$ descend, mais beaucoup de courbes descendent. Laquelle est-ce&nbsp;? À l'œil, impossible de le dire. Une droite, en revanche, se reconnaît sans hésiter. Or $P = \text{constante} \times \dfrac{1}{V}$&nbsp;: portons donc $\dfrac{1}{V}$ en abscisse.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 290" role="img" aria-label="P en fonction de V : une courbe ; P en fonction de 1/V : une droite passant par l’origine" font-family="system-ui, sans-serif"><path d="M70.0 240.0L349.3 240.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M356.0 240.0L347.6 244.2L347.6 235.8Z" fill="#94A3B8"/><path d="M70.0 240.0L70.0 26.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M70.0 20.0L74.2 28.4L65.8 28.4Z" fill="#94A3B8"/><text x="82" y="30" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">P</text><text x="350" y="262" font-size="17" fill="#1E293B" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-weight="400">V</text><path d="M126.3 36.9L129.0 46.0L131.6 54.3L134.2 61.9L136.9 68.9L139.5 75.4L142.2 81.5L144.8 87.1L147.4 92.3L150.1 97.1L152.7 101.7L155.4 106.0L158.0 110.0L160.6 113.8L163.3 117.4L165.9 120.7L168.6 123.9L171.2 127.0L173.8 129.8L176.5 132.6L179.1 135.2L181.8 137.6L184.4 140.0L187.0 142.3L189.7 144.4L192.3 146.5L195.0 148.5L197.6 150.3L200.2 152.2L202.9 153.9L205.5 155.6L208.2 157.2L210.8 158.8L213.4 160.2L216.1 161.7L218.7 163.1L221.4 164.4L224.0 165.7L226.6 167.0L229.3 168.2L231.9 169.3L234.6 170.5L237.2 171.6L239.8 172.6L242.5 173.7L245.1 174.7L247.8 175.6L250.4 176.6L253.0 177.5L255.7 178.4L258.3 179.3L261.0 180.1L263.6 180.9L266.2 181.7L268.9 182.5L271.5 183.2L274.2 184.0L276.8 184.7L279.4 185.4L282.1 186.1L284.7 186.7L287.4 187.4L290.0 188.0L292.6 188.6L295.3 189.2L297.9 189.8L300.6 190.4L303.2 190.9L305.8 191.5L308.5 192.0L311.1 192.6L313.8 193.1L316.4 193.6L319.0 194.1L321.7 194.5L324.3 195.0L327.0 195.5L329.6 195.9L332.2 196.4" fill="none" stroke="#1F78C8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="127.2" cy="40.0" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="138.2" cy="72.3" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="153.6" cy="103.2" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="175.6" cy="131.7" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="206.4" cy="156.1" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="250.4" cy="176.6" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="316.4" cy="193.6" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><path d="M450.0 240.0L729.3 240.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M736.0 240.0L727.6 244.2L727.6 235.8Z" fill="#94A3B8"/><path d="M450.0 240.0L450.0 26.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M450.0 20.0L454.2 28.4L445.8 28.4Z" fill="#94A3B8"/><text x="462" y="30" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">P</text><text x="712.0" y="262.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="400">1 /</text><text x="730" y="262" font-size="17" fill="#1E293B" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-weight="400">V</text><path d="M450.0 240.0L718.3 33.7" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="710.0" cy="40.0" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="668.1" cy="72.3" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="627.9" cy="103.2" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="590.8" cy="131.7" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="559.0" cy="156.1" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="532.4" cy="176.6" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="510.4" cy="193.6" r="5.5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="250.0" y="110.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">une courbe :</text><text x="250.0" y="130.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">quelle formule ?</text><text x="640.0" y="190.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">une droite</text><text x="640.0" y="210.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">par l’origine</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La loi de Mariotte est vérifiée si $P$ en fonction de <span class="imp nt-hole">$\dfrac{1}{V}$</span> donne une droite passant par l'<span class="imp nt-hole">origine</span>.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 260" role="img" aria-label="Seringue reliée à un capteur de pression, un microcontrôleur et un ordinateur" font-family="system-ui, sans-serif"><rect x="100.0" y="30.0" width="250.0" height="64.0" rx="4" fill="#F6FAFD" stroke="#64748B" stroke-width="1.4"/><circle cx="216.2" cy="42.2" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="242.7" cy="44.7" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="188.0" cy="57.1" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="329.4" cy="77.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="304.0" cy="48.1" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="266.1" cy="50.8" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="212.6" cy="83.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="228.4" cy="68.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="298.5" cy="79.7" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="323.1" cy="41.3" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="277.6" cy="70.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="342.5" cy="46.8" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="245.1" cy="84.2" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="178.8" cy="78.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><rect x="158.0" y="32.0" width="13.0" height="60.0" rx="2" fill="#475569" stroke="#64748B" stroke-width="0.66"/><rect x="40.0" y="57.0" width="118.0" height="10.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="1"/><rect x="32.0" y="36.0" width="9.0" height="52.0" rx="3" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M170.0 94.0L170.0 101.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M200.0 94.0L200.0 101.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M230.0 94.0L230.0 101.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M260.0 94.0L260.0 101.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M290.0 94.0L290.0 101.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M320.0 94.0L320.0 101.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M350.0 94.0L350.0 101.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M350 62H392C420 62 410 62 436 62" fill="none" stroke="#64748B" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M350 62H392C420 62 410 62 436 62" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="436.0" y="38.0" width="72.0" height="48.0" rx="5" fill="#475569" stroke="#64748B" stroke-width="1.1"/><text x="472.0" y="67.0" font-size="13" fill="#fff" text-anchor="middle" font-weight="400">capteur</text><path d="M472 86V128H420V160" fill="none" stroke="#C2590A" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><rect x="366.0" y="160.0" width="150.0" height="74.0" rx="6" fill="#CFEDE6" stroke="#2F8F7E" stroke-width="1.1"/><text x="441.0" y="192.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">micro-</text><text x="441.0" y="212.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">contrôleur</text><path d="M518.0 197.0L563.8 197.0" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M572.0 197.0L561.8 202.1L561.8 191.9Z" fill="#94A3B8"/><rect x="576.0" y="148.0" width="150.0" height="92.0" rx="6" fill="#475569" stroke="#64748B" stroke-width="1.1"/><rect x="586.0" y="158.0" width="130.0" height="72.0" rx="3" fill="#fff" stroke="none" stroke-width="1"/><path d="M600.0 222.0L600.0 166.0" stroke="#64748B" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="M600.0 222.0L706.0 222.0" stroke="#64748B" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="M604 170Q616 206 702 214" fill="none" stroke="#1F78C8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="260.0" y="124.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">volume V, lu sur la seringue</text><path d="M379.0 57.0L395.0 22.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="379.0" cy="57.0" r="2.6" fill="#64748B" stroke="none" stroke-width="1"/><text x="400.0" y="27.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">tuyau court</text></svg>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: tester la loi de Mariotte</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Régler le piston sur 60&nbsp;mL, puis relier la seringue au capteur de pression</span>.</p>
<p class="nt-ece">Le volume se règle <b>avant</b> de fermer, à la pression de la pièce. Utiliser un tuyau court&nbsp;: l'air qu'il contient n'est pas compté dans <i>V</i>.</p></li>
<li><p><span class="nt-must">Noter la pression affichée</span>.</p>
<p class="nt-ece">Vérifier qu'elle est proche de 1000&nbsp;hPa. Sinon, contrôler le programme du microcontrôleur.</p></li>
<li><p><span class="nt-must">Réduire le volume par pas de 5&nbsp;mL et relever la pression à chaque fois</span>.</p>
<p class="nt-ece">Pousser lentement et attendre que la valeur se stabilise&nbsp;: comprimer un gaz l'échauffe, et la loi suppose une température constante. Lire le volume l'œil en face du bord du piston.</p></li>
<li><p><span class="nt-must">Tracer <i>P</i> en fonction de 1/<i>V</i>, puis modéliser par une fonction linéaire</span>.</p>
<p class="nt-ece">Calculer aussi le produit <i>P</i>&nbsp;×&nbsp;<i>V</i> pour chaque mesure&nbsp;: une fuite se voit tout de suite, le produit diminue régulièrement.</p></li>
<li><p><span class="nt-must">Conclure en comparant l'écart au modèle avec les incertitudes de mesure</span>.</p>
<p class="nt-ece">La pression utile est la pression <b>absolue</b>. Certains manomètres indiquent l'écart avec l'air extérieur&nbsp;: ajouter alors la pression atmosphérique.</p></li>
</ol>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: comparer deux états d'un gaz</p>
<p>Une bouteille de plongée de $\pu{12 L}$ contient de l'air à $\pu{200 bar}$. Quel volume cet air occuperait-il à $\pu{1,0 bar}$, à la même température&nbsp;?</p>
<ol class="nt-steps">
<li><p><b>Décrire les deux états</b>&nbsp;: $P_1 = \pu{200 bar}$, $V_1 = \pu{12 L}$&nbsp;; $P_2 = \pu{1,0 bar}$, $V_2$ inconnu.</p></li>
<li><p><b>Vérifier les conditions</b>&nbsp;: même air, même température.</p></li>
<li><p><b>Isoler</b> l'inconnue&nbsp;: $V_2 = \dfrac{P_1 \times V_1}{P_2}$.</p></li>
<li><p><b>Calculer</b>&nbsp;: $V_2 = \dfrac{200 \times 12}{1{,}0} = \pu{2,4E3 L}$, le volume d'une douzaine de baignoires.</p></li>
</ol>
<p>Les unités de pression se simplifient&nbsp;: on peut garder les bars et les litres, à condition d'utiliser les mêmes dans les deux états.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-mariotte">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Utiliser la loi de Mariotte</p>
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

## La pression dans un fluide au repos {.nt-h2}

### L'eau du dessous porte l'eau du dessus {.nt-h3}

<p>Les oreilles font mal au fond de la piscine&nbsp;: la pression y est plus forte. De combien&nbsp;? Découpons par la pensée une colonne d'eau au milieu d'un bassin tranquille. Elle a une section $S$ et une hauteur $h$. Rien ne la distingue de l'eau voisine, et elle ne bouge pas&nbsp;: les forces qu'elle subit se compensent.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 360" role="img" aria-label="Une colonne d’eau immobile : la force du dessous porte le poids de l’eau et la force du dessus" font-family="system-ui, sans-serif"><rect x="40.0" y="34.0" width="330.0" height="310.0" rx="4" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M40.0 34.0L370.0 34.0" stroke="#2A8FD6" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="160.0" y="100.0" width="90.0" height="170.0" rx="2" fill="#ffffffa6" stroke="#64748B" stroke-width="1.6"/><path d="M205.0 52.0L205.0 87.9" stroke="#C2590A" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M205.0 99.0L198.1 85.2L211.9 85.2Z" fill="#C2590A"/><path d="M205.0 340.0L205.0 283.1" stroke="#C2590A" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M205.0 272.0L211.9 285.8L198.1 285.8Z" fill="#C2590A"/><path d="M205.0 160.0L205.0 200.9" stroke="#4C8A1F" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M205.0 212.0L198.1 198.2L211.9 198.2Z" fill="#4C8A1F"/><text x="238.0" y="78.0" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F<tspan font-size="12.2" dy="4.0">1</tspan></text><path d="M229.9 61.4L237.2 61.4" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M242.5 61.4L235.9 64.7L235.9 58.2Z" fill="#C2590A"/><text x="238.0" y="322.0" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F<tspan font-size="12.2" dy="4.0">2</tspan></text><path d="M229.9 305.4L237.2 305.4" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M242.5 305.4L235.9 308.7L235.9 302.2Z" fill="#C2590A"/><text x="216.0" y="196.0" font-size="12" fill="#4C8A1F" text-anchor="start" font-weight="400">poids</text><circle cx="205.0" cy="160.0" r="3.5" fill="#4C8A1F" stroke="none" stroke-width="1"/><text x="176" y="120" font-size="17" fill="#64748B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">S</text><path d="M140.0 100.0L140.0 270.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M134.0 100.0L146.0 100.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M134.0 270.0L146.0 270.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="126" y="192" font-size="17" fill="#1E293B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">h</text><path d="M410.0 344.0L410.0 27.3" stroke="#94A3B8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M410.0 20.0L414.6 29.2L405.4 29.2Z" fill="#94A3B8"/><text x="426" y="30" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">z</text><path d="M250.0 100.0L416.0 100.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 5"/><text x="424" y="106" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">z<tspan font-size="70%" dy="4">1</tspan></text><path d="M250.0 270.0L416.0 270.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 5"/><text x="424" y="276" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">z<tspan font-size="70%" dy="4">2</tspan></text><text x="480.0" y="92.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">vers le bas</text><text x="480" y="118" font-size="17" fill="#C2590A" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">F<tspan font-size="70%" dy="4">1</tspan><tspan dy="-4"> = </tspan>P<tspan font-size="70%" dy="4">1</tspan><tspan dy="-4"> S</tspan></text><text x="480.0" y="146.0" font-size="16" fill="#4C8A1F" text-anchor="start" font-weight="400">poids = </text><text x="542" y="146" font-size="17" fill="#4C8A1F" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">m g</text><text x="480.0" y="206.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">vers le haut</text><text x="480" y="232" font-size="17" fill="#C2590A" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">F<tspan font-size="70%" dy="4">2</tspan><tspan dy="-4"> = </tspan>P<tspan font-size="70%" dy="4">2</tspan><tspan dy="-4"> S</tspan></text><text x="480.0" y="292.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">la colonne ne bouge pas :</text><text x="480" y="320" font-size="21" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">F<tspan font-size="70%" dy="4">2</tspan><tspan dy="-4"> = </tspan>F<tspan font-size="70%" dy="4">1</tspan><tspan dy="-4"> + poids</tspan></text></svg>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Le bilan de la colonne</p>
<ol class="nt-steps">
<li><p>L'eau du dessus appuie avec la force $F_1 = P_1 S$, celle du dessous pousse avec $F_2 = P_2 S$. Les poussées sur les côtés s'annulent deux à deux.</p></li>
<li><p>La colonne a pour volume $S \times h$, donc pour masse $m = \rho S h$ et pour poids $m g = \rho S h g$.</p></li>
<li><p>La force du dessous porte tout le reste&nbsp;: $P_2 S = P_1 S + \rho S h g$.</p></li>
<li><p>La surface $S$ est partout&nbsp;: elle disparaît. Il reste $P_2 - P_1 = \rho g h$, avec $h = z_1 - z_2$.</p></li>
</ol>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Loi fondamentale de la statique des fluides</p>
<p>Dans un fluide <span class="imp nt-hole">incompressible</span> et au <span class="imp nt-hole">repos</span>, entre deux points d'altitudes $z_1$ et $z_2$&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$P_2 - P_1 = \rho\,g\,(z_1 - z_2)$</p>
<ul class="nt-facts">
<li>$P$ en pascals (Pa), $z$ en mètres (m), sur un axe dirigé vers le <span class="imp nt-hole">haut</span>&nbsp;;</li>
<li>$\rho$, masse volumique du fluide, en $\pu{kg/m3}$&nbsp;;</li>
<li>$g$, intensité de la pesanteur, en $\pu{N/kg}$.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Axe des altitudes vers le haut, pression croissante vers le bas" font-family="system-ui, sans-serif"><rect x="150.0" y="30.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.16"/><rect x="150.0" y="54.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.21"/><rect x="150.0" y="78.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.27"/><rect x="150.0" y="102.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.33"/><rect x="150.0" y="126.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.38"/><rect x="150.0" y="150.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.44"/><rect x="150.0" y="174.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.49"/><rect x="150.0" y="198.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.55"/><rect x="150.0" y="222.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.60"/><rect x="150.0" y="246.0" width="300.0" height="24.6" rx="0" fill="#1F78C8" stroke="none" stroke-width="1" opacity="0.66"/><path d="M520.0 280.0L520.0 24.2" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M520.0 16.0L525.1 26.2L514.9 26.2Z" fill="#94A3B8"/><text x="536" y="28" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">z</text><path d="M90.0 20.0L90.0 275.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M90.0 284.0L84.9 273.8L95.1 273.8Z" fill="#C2590A"/><text x="70" y="280" font-size="17" fill="#C2590A" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-weight="400">P</text><path d="M90.0 82.0L520.0 82.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 5"/><circle cx="300.0" cy="82.0" r="5" fill="#1E293B" stroke="none" stroke-width="1"/><text x="536" y="88" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">z<tspan font-size="70%" dy="4">1</tspan></text><text x="74" y="88" font-size="17" fill="#C2590A" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-weight="400">P<tspan font-size="70%" dy="4">1</tspan></text><path d="M90.0 222.0L520.0 222.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 5"/><circle cx="300.0" cy="222.0" r="5" fill="#1E293B" stroke="none" stroke-width="1"/><text x="536" y="228" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">z<tspan font-size="70%" dy="4">2</tspan></text><text x="74" y="228" font-size="17" fill="#C2590A" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-weight="400">P<tspan font-size="70%" dy="4">2</tspan></text><text x="590.0" y="82.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">plus haut :</text><text x="590.0" y="104.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">pression plus faible</text><text x="590.0" y="222.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">plus bas :</text><text x="590.0" y="244.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">pression plus forte</text><text x="300.0" y="156.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">fluide au repos</text></svg>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>L'ordre des indices est inversé&nbsp;: $P_{\color{#C2590A}{2}} - P_{1}$ d'un côté, $z_{1} - z_{\color{#C2590A}{2}}$ de l'autre. Vérifiez toujours le résultat avec le bon sens&nbsp;: <b>plus bas, la pression est plus grande</b>.</p>
</div>

<div class="nt-lab" id="lab-plonge">
<p class="nt-tag"><i class="fa-solid fa-compass"></i>Animation</p>
<p class="nt-lab-title">Une sonde dans une cuve de dix mètres</p>
<div class="le-w"></div>
</div>

<p>La section $S$ a disparu du calcul&nbsp;: la largeur du récipient ne compte pas, ni sa forme. Un mince tuyau d'eau de dix mètres de haut exerce à sa base la même pression qu'un lac profond de dix mètres.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 260" role="img" aria-label="Vases communicants de formes différentes : même niveau, même pression au fond" font-family="system-ui, sans-serif"><rect x="60.0" y="198.0" width="624.0" height="26.0" rx="0" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M60 60V200H150V60Z" fill="#BFE0F7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M238.2 60L270 200H300L331.8 60Z" fill="#BFE0F7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M424 60C434 110 470 100 470 140V200H510V140C510 100 560 110 573 60Z" fill="#BFE0F7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M660 60V200H684V60Z" fill="#BFE0F7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M60 24V200H150V24" fill="none" stroke="#64748B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M230 24L270 200H300L340 24" fill="none" stroke="#64748B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M420 24C420 110 470 90 470 140V200H510V140C510 90 580 110 580 24" fill="none" stroke="#64748B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M660 24V200H684V24" fill="none" stroke="#64748B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M150.0 200.0L270.0 200.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M300.0 200.0L470.0 200.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M510.0 200.0L660.0 200.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M60 200V224H684V200" fill="none" stroke="#64748B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="190.0" y="50.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">même</text><text x="190.0" y="82.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">niveau</text><circle cx="105.0" cy="211.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="285.0" cy="211.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="490.0" cy="211.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="672.0" cy="211.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="372.0" y="250.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">même profondeur, même pression</text></svg>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: la pression à 20 mètres de profondeur</p>
<p>Données&nbsp;: $P_\text{atm} = \pu{1,013E5 Pa}$, $\rho = \pu{1,0E3 kg/m3}$, $g = \pu{9,81 N/kg}$.</p>
<ol class="nt-steps">
<li><p><b>Placer</b> les deux points sur un axe vertical dirigé vers le haut&nbsp;: 1 à la surface, $z_1 = 0$&nbsp;; 2 au fond, $z_2 = \pu{-20 m}$.</p></li>
<li><p><b>Repérer</b> la pression connue&nbsp;: à la surface, l'eau touche l'air, donc $P_1 = P_\text{atm}$.</p></li>
<li><p><b>Isoler</b> l'inconnue&nbsp;: $P_2 = P_1 + \rho g (z_1 - z_2)$.</p></li>
<li><p><b>Calculer</b>&nbsp;:</p>
<div class="nt-scroll"><p class="nt-center sy-eq">$P_2 = 1{,}013 \times 10^{5} + 1{,}0 \times 10^{3} \times 9{,}81 \times (0 - (-20)) = \pu{3,0E5 Pa}$</p></div></li>
</ol>
<p>Trois fois la pression atmosphérique. Dans l'eau, <b>dix mètres de plus ajoutent environ un bar</b>.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="La poussée de l’eau grandit avec la profondeur : le barrage s’épaissit vers le bas" font-family="system-ui, sans-serif"><rect x="20.0" y="40.0" width="380.0" height="200.0" rx="0" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M20.0 40.0L400.0 40.0" stroke="#2A8FD6" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M400 20H440L560 240H400Z" fill="#A3AFBD" stroke="#475569" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M20.0 240.0L740.0 240.0" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M372.0 66.0L389.0 66.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M398.0 66.0L386.8 71.6L386.8 60.4Z" fill="#C2590A"/><path d="M348.0 98.0L389.0 98.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M398.0 98.0L386.8 103.6L386.8 92.4Z" fill="#C2590A"/><path d="M324.0 130.0L389.0 130.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M398.0 130.0L386.8 135.6L386.8 124.4Z" fill="#C2590A"/><path d="M300.0 162.0L389.0 162.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M398.0 162.0L386.8 167.6L386.8 156.4Z" fill="#C2590A"/><path d="M276.0 194.0L389.0 194.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M398.0 194.0L386.8 199.6L386.8 188.4Z" fill="#C2590A"/><path d="M252.0 226.0L389.0 226.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M398.0 226.0L386.8 231.6L386.8 220.4Z" fill="#C2590A"/><text x="120.0" y="110.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">faible profondeur</text><text x="120.0" y="210.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">grande profondeur</text><text x="600.0" y="120.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">plus épais</text><text x="600.0" y="142.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">en bas</text></svg>

<p>La poussée de l'eau sur un barrage augmente avec la profondeur, et non avec la taille du lac. C'est pourquoi son mur s'épaissit vers le bas.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 320" role="img" aria-label="Tube plongé dans une éprouvette, relié à un capteur de pression" font-family="system-ui, sans-serif"><rect x="150.0" y="70.0" width="110.0" height="220.0" rx="4" fill="#F6FAFD" stroke="none" stroke-width="1"/><rect x="151.0" y="104.0" width="108.0" height="186.0" rx="3" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M150 66V292H260V66" fill="none" stroke="#64748B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M120.0 294.0L290.0 294.0" stroke="#64748B" stroke-width="4.8" stroke-linecap="round" fill="none"/><path d="M151.0 104.0L259.0 104.0" stroke="#2A8FD6" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="196.0" y="28.0" width="18.0" height="206.0" rx="2" fill="#fff" stroke="#64748B" stroke-width="1.6"/><rect x="198.0" y="226.0" width="14.0" height="8.0" rx="0" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M205 28C205 -6 330 0 372 66" fill="none" stroke="#64748B" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M205 28C205 -6 330 0 372 66" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="336.0" y="66.0" width="76.0" height="46.0" rx="5" fill="#475569" stroke="#64748B" stroke-width="1.1"/><text x="374.0" y="94.0" font-size="13" fill="#fff" text-anchor="middle" font-weight="400">capteur</text><path d="M104.0 104.0L104.0 234.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M98.0 104.0L110.0 104.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M98.0 234.0L110.0 234.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="88" y="174" font-size="17" fill="#1E293B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">h</text><path d="M110.0 234.0L196.0 234.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><path d="M490.0 270.0L713.3 270.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M720.0 270.0L711.6 274.2L711.6 265.8Z" fill="#94A3B8"/><path d="M490.0 270.0L490.0 86.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M490.0 80.0L494.2 88.4L485.8 88.4Z" fill="#94A3B8"/><text x="500" y="92" font-size="17" fill="#1E293B" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">P</text><text x="716" y="292" font-size="17" fill="#1E293B" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-weight="400">h</text><path d="M490.0 214.0L696.0 112.0" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="490.0" cy="214.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="530.0" cy="196.2" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="570.0" cy="172.4" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="610.0" cy="156.1" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="650.0" cy="133.8" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><circle cx="690.0" cy="116.0" r="5" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="482" y="220" font-size="17" fill="#1E293B" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-weight="400">P<tspan font-size="70%" dy="4">0</tspan></text><text x="618.0" y="206.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="400">pente ρ g</text></svg>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: tester la loi fondamentale de la statique des fluides</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Remplir d'eau une grande éprouvette et fixer une règle verticale, zéro à la surface de l'eau</span>.</p>
<p class="nt-ece">Le zéro se règle une fois le tube en place&nbsp;: il fait monter légèrement le niveau.</p></li>
<li><p><span class="nt-must">Relier un tube fin au capteur de pression et relever la pression, l'extrémité du tube à la surface</span>.</p>
<p class="nt-ece">Cette valeur <i>P</i><sub>0</sub> est la pression atmosphérique. L'eau ne doit jamais atteindre le capteur&nbsp;: l'air du tube fait tampon.</p></li>
<li><p><span class="nt-must">Descendre le tube par pas de 5&nbsp;cm et relever la pression <i>P</i> à chaque profondeur <i>h</i></span>.</p>
<p class="nt-ece">Un peu d'eau entre dans le tube, car l'air s'y comprime. Mesurer <i>h</i> jusqu'au niveau de l'eau <b>dans</b> le tube.</p></li>
<li><p><span class="nt-must">Tracer <i>P</i> en fonction de <i>h</i> et modéliser par une fonction affine</span>.</p>
<p class="nt-ece">L'ordonnée à l'origine doit redonner <i>P</i><sub>0</sub>.</p></li>
<li><p><span class="nt-must">Comparer la pente au produit <i>ρ</i> × <i>g</i></span>, soit $\pu{9,81E3 Pa/m}$ pour l'eau.</p>
<p class="nt-ece">Attention aux unités&nbsp;: <i>P</i> en pascals et <i>h</i> en mètres.</p></li>
</ol>
</div>

<div class="nt-lab nt-quizlab" id="tr-statique">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Calculer dans un fluide au repos</p>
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

## L'océan d'air {.nt-h2}

### Aspirer, ce n'est pas tirer {.nt-h3}

<p>Nous vivons au fond d'un océan d'air qui appuie sur tout, y compris sur la surface d'un verre de limonade. Tant que la paille est pleine d'air, celui-ci appuie autant à l'intérieur qu'à l'extérieur. Que se passe-t-il quand on le retire&nbsp;?</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 320" role="img" aria-label="Boire à la paille : la bouche retire l’air, l’atmosphère pousse la boisson" font-family="system-ui, sans-serif"><rect x="4" y="4" width="352" height="312" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="121.0" y="190.0" width="138.0" height="86.0" rx="3" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M120 150V278H260V150" fill="none" stroke="#64748B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><rect x="181.0" y="40.0" width="18.0" height="220.0" rx="0" fill="#fff" stroke="none" stroke-width="1"/><rect x="181.5" y="190.0" width="17.0" height="70.0" rx="0" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M181.0 40.0L181.0 260.0" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M199.0 40.0L199.0 260.0" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M121.0 190.0L181.0 190.0" stroke="#2A8FD6" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M199.0 190.0L259.0 190.0" stroke="#2A8FD6" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M136.0 144.0L136.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M136.0 187.0L130.9 176.8L141.1 176.8Z" fill="#C2590A"/><path d="M160.0 144.0L160.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M160.0 187.0L154.9 176.8L165.1 176.8Z" fill="#C2590A"/><path d="M220.0 144.0L220.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M220.0 187.0L214.9 176.8L225.1 176.8Z" fill="#C2590A"/><path d="M244.0 144.0L244.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M244.0 187.0L238.9 176.8L249.1 176.8Z" fill="#C2590A"/><path d="M190.0 140.0L190.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M190.0 187.0L184.9 176.8L195.1 176.8Z" fill="#C2590A"/><text x="190.0" y="302.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">avant</text><text x="260.0" y="126.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="400">l’air pousse</text><rect x="364" y="4" width="352" height="312" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="481.0" y="190.0" width="138.0" height="86.0" rx="3" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M480 150V278H620V150" fill="none" stroke="#64748B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><rect x="541.0" y="40.0" width="18.0" height="220.0" rx="0" fill="#fff" stroke="none" stroke-width="1"/><rect x="541.5" y="66.0" width="17.0" height="194.0" rx="0" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M541.0 40.0L541.0 260.0" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M559.0 40.0L559.0 260.0" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M481.0 190.0L541.0 190.0" stroke="#2A8FD6" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M559.0 190.0L619.0 190.0" stroke="#2A8FD6" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M496.0 144.0L496.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M496.0 187.0L490.9 176.8L501.1 176.8Z" fill="#C2590A"/><path d="M520.0 144.0L520.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M520.0 187.0L514.9 176.8L525.1 176.8Z" fill="#C2590A"/><path d="M580.0 144.0L580.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M580.0 187.0L574.9 176.8L585.1 176.8Z" fill="#C2590A"/><path d="M604.0 144.0L604.0 178.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M604.0 187.0L598.9 176.8L609.1 176.8Z" fill="#C2590A"/><path d="M550.0 46.0L550.0 54.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M550.0 63.0L544.9 52.8L555.1 52.8Z" fill="#C2590A"/><text x="550.0" y="302.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">on aspire</text><text x="620.0" y="126.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="400">l’air pousse</text><circle cx="190.0" cy="52.0" r="3.4" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="190.0" cy="72.0" r="3.4" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="190.0" cy="92.0" r="3.4" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="190.0" cy="112.0" r="3.4" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="190.0" cy="130.0" r="3.4" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><text x="572.0" y="54.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">presque plus d’air</text></svg>

<div class="nt-lab" id="lab-paille">
<p class="nt-tag"><i class="fa-solid fa-gauge-high"></i>Animation</p>
<p class="nt-lab-title">La plus longue paille du monde</p>
<div class="le-w"></div>
</div>

<p>L'eau monte jusqu'à ce que le poids de la colonne remplace l'air qui manque&nbsp;: $P_\text{atm} = P_\text{haut} + \rho g h$. Au mieux, $P_\text{haut} = 0$ et</p>
<div class="nt-scroll"><p class="nt-center sy-eq">$h_\text{max} = \dfrac{P_\text{atm}}{\rho\,g} = \dfrac{1{,}013 \times 10^{5}}{1{,}0 \times 10^{3} \times 9{,}81} = \pu{10,3 m}$</p></div>

<p>Les fontainiers de Florence s'y heurtaient déjà vers 1640&nbsp;: leurs pompes aspirantes refusaient de dépasser dix mètres. Pour l'expliquer, Evangelista Torricelli remplace l'eau par du mercure, 13,6 fois plus dense&nbsp;: la colonne ne mesure plus que $\pu{76 cm}$ et tient dans une pièce. Il vient d'inventer le <b>baromètre</b>.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Comment les grands arbres boivent-ils&nbsp;?</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Dans un arbre, l’eau est tirée par les feuilles : les molécules se tiennent entre elles" font-family="system-ui, sans-serif"><path d="M20.0 262.0L420.0 262.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M196 262C204 200 206 150 204 110H236C234 150 236 200 244 262Z" fill="#D9B991" stroke="#475569" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="160.0" cy="92.0" r="48" fill="#BFE0B0" stroke="none" stroke-width="1"/><circle cx="278.0" cy="92.0" r="48" fill="#BFE0B0" stroke="none" stroke-width="1"/><circle cx="220.0" cy="58.0" r="56" fill="#BFE0B0" stroke="none" stroke-width="1"/><circle cx="190.0" cy="120.0" r="34" fill="#BFE0B0" stroke="none" stroke-width="1"/><circle cx="252.0" cy="120.0" r="34" fill="#BFE0B0" stroke="none" stroke-width="1"/><path d="M220 262V96" fill="none" stroke="#2A8FD6" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M200 288Q214 274 220 262Q228 276 244 288" fill="none" stroke="#2A8FD6" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M150.0 60.0L130.5 45.0" stroke="#2A8FD6" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M124.0 40.0L135.2 42.2L129.0 50.3Z" fill="#2A8FD6"/><path d="M292.0 62.0L311.5 47.0" stroke="#2A8FD6" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M318.0 42.0L313.0 52.3L306.8 44.2Z" fill="#2A8FD6"/><path d="M220.0 22.0L220.0 10.2" stroke="#2A8FD6" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M220.0 2.0L225.1 12.2L214.9 12.2Z" fill="#2A8FD6"/><text x="86.0" y="30.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">transpiration</text><rect x="470.0" y="20.0" width="64.0" height="244.0" rx="6" fill="#F6FAFD" stroke="#64748B" stroke-width="1.6"/><path d="M494.0 44.0L483.0 52.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M494.0 44.0L498.0 57.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="483.0" cy="52.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="498.0" cy="57.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="494.0" cy="44.0" r="8.0" fill="#E4565C" stroke="#334155" stroke-width="0.8"/><path d="M510.0 74.0L521.0 82.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M510.0 74.0L506.0 87.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="521.0" cy="82.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="506.0" cy="87.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="510.0" cy="74.0" r="8.0" fill="#E4565C" stroke="#334155" stroke-width="0.8"/><path d="M494.0 104.0L483.0 112.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M494.0 104.0L498.0 117.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="483.0" cy="112.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="498.0" cy="117.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="494.0" cy="104.0" r="8.0" fill="#E4565C" stroke="#334155" stroke-width="0.8"/><path d="M510.0 134.0L521.0 142.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M510.0 134.0L506.0 147.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="521.0" cy="142.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="506.0" cy="147.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="510.0" cy="134.0" r="8.0" fill="#E4565C" stroke="#334155" stroke-width="0.8"/><path d="M494.0 164.0L483.0 172.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M494.0 164.0L498.0 177.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="483.0" cy="172.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="498.0" cy="177.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="494.0" cy="164.0" r="8.0" fill="#E4565C" stroke="#334155" stroke-width="0.8"/><path d="M510.0 194.0L521.0 202.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M510.0 194.0L506.0 207.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="521.0" cy="202.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="506.0" cy="207.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="510.0" cy="194.0" r="8.0" fill="#E4565C" stroke="#334155" stroke-width="0.8"/><path d="M494.0 224.0L483.0 232.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M494.0 224.0L498.0 237.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="483.0" cy="232.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="498.0" cy="237.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="494.0" cy="224.0" r="8.0" fill="#E4565C" stroke="#334155" stroke-width="0.8"/><path d="M510.0 254.0L521.0 262.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M510.0 254.0L506.0 267.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="521.0" cy="262.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="506.0" cy="267.0" r="5.0" fill="#FFFFFF" stroke="#334155" stroke-width="0.8"/><circle cx="510.0" cy="254.0" r="8.0" fill="#E4565C" stroke="#334155" stroke-width="0.8"/><path d="M494.0 56.0L510.0 64.0" stroke="#C2590A" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-dasharray="2 5"/><path d="M510.0 86.0L494.0 94.0" stroke="#C2590A" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-dasharray="2 5"/><path d="M494.0 116.0L510.0 124.0" stroke="#C2590A" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-dasharray="2 5"/><path d="M510.0 146.0L494.0 154.0" stroke="#C2590A" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-dasharray="2 5"/><path d="M494.0 176.0L510.0 184.0" stroke="#C2590A" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-dasharray="2 5"/><path d="M510.0 206.0L494.0 214.0" stroke="#C2590A" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-dasharray="2 5"/><path d="M494.0 236.0L510.0 244.0" stroke="#C2590A" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-dasharray="2 5"/><path d="M502.0 18.0L502.0 10.2" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M502.0 2.0L507.1 12.2L496.9 12.2Z" fill="#1E293B"/><text x="552.0" y="110.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">liaisons hydrogène :</text><text x="552.0" y="132.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">chaque molécule</text><text x="552.0" y="152.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">tire la suivante</text></svg>
<p>Les plus hauts séquoias dépassent cent mètres. La pression de l'air ne peut donc pas y pousser l'eau jusqu'aux feuilles. Elle est <b>tirée</b>. En s'évaporant des feuilles, chaque molécule d'eau entraîne la suivante, à laquelle la relient des liaisons hydrogène, et ainsi de suite jusqu'aux racines.</p>
<p>Dans ces vaisseaux si fins, sans la moindre bulle, l'eau se tend comme une corde. Si une bulle apparaît, la corde se rompt et le vaisseau ne sert plus.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Deux pailles pour un robinet</p>
<p>Une bouteille d'eau est fermée par un bouchon que traverse une paille bleue. Une paille jaune perce sa paroi. L'eau ne coule que si l'on relève la paille bleue. Pourquoi&nbsp;?</p>
<div class="nt-center"><video class="pn-video" controls preload="metadata" playsinline aria-label="Une bouteille percée d’une paille jaune ; l’eau coule quand on relève la paille bleue"><source src="/faucet.mp4" type="video/mp4"></video></div>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">L'air doit pouvoir entrer</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="À gauche, la paille bleue descend au niveau de la paille jaune : l’eau ne coule pas ; à droite, elle est relevée : l’eau coule" font-family="system-ui, sans-serif"><rect x="10" y="4" width="360" height="322" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="160.0" y="92.0" width="110.0" height="172.0" rx="6" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M198 44V60Q160 72 160 96V256Q160 264 168 264H262Q270 264 270 256V96Q270 72 232 60V44" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="192.0" y="34.0" width="46.0" height="14.0" rx="3" fill="#D63B3B" stroke="none" stroke-width="1"/><rect x="210.0" y="14.0" width="10.0" height="192.0" rx="2" fill="#2563C9" stroke="#1E3A8A" stroke-width="1.1"/><rect x="88.0" y="201.0" width="78.0" height="10.0" rx="2" fill="#fff" stroke="#E0B000" stroke-width="2"/><path d="M164.0 206.0L310.0 206.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 5"/><text x="290" y="198" font-size="17" fill="#1E293B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">P<tspan font-size="70%" dy="4" font-style="normal">atm</tspan></text><text x="190.0" y="300.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">elle ne coule pas</text><rect x="390" y="4" width="360" height="322" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="540.0" y="92.0" width="110.0" height="172.0" rx="6" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M578 44V60Q540 72 540 96V256Q540 264 548 264H642Q650 264 650 256V96Q650 72 612 60V44" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="572.0" y="34.0" width="46.0" height="14.0" rx="3" fill="#D63B3B" stroke="none" stroke-width="1"/><rect x="590.0" y="14.0" width="10.0" height="114.0" rx="2" fill="#2563C9" stroke="#1E3A8A" stroke-width="1.1"/><rect x="468.0" y="201.0" width="78.0" height="10.0" rx="2" fill="#fff" stroke="#E0B000" stroke-width="2"/><path d="M520.0 128.0L690.0 128.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 5"/><text x="670" y="120" font-size="17" fill="#1E293B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">P<tspan font-size="70%" dy="4" font-style="normal">atm</tspan></text><path d="M658.0 206.0L690.0 206.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 5"/><text x="658.0" y="228.0" font-size="14" fill="#C2590A" text-anchor="start" font-weight="600">plus que</text><text x="658" y="250" font-size="17" fill="#C2590A" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">P<tspan font-size="70%" dy="4" font-style="normal">atm</tspan></text><circle cx="612.0" cy="120.0" r="5" fill="#fff" stroke="#64748B" stroke-width="1.1"/><circle cx="620.0" cy="106.0" r="4" fill="#fff" stroke="#64748B" stroke-width="1.1"/><path d="M468 206Q428 208 422 258" fill="none" stroke="#2A8FD6" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><text x="570.0" y="300.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">elle coule</text></svg>
<p>Quand l'eau commence à couler, l'air enfermé au-dessus occupe plus de place&nbsp;: sa pression <b>diminue</b> (loi de Mariotte). Très vite, l'air extérieur, qui appuie à la sortie de la paille jaune, suffit à retenir l'eau.</p>
<p>L'air ne peut entrer que par la paille bleue. Quand une bulle se forme à son extrémité, la pression y vaut $P_\text{atm}$. Si cette extrémité est <b>au-dessus</b> de la paille jaune, la pression au niveau de la jaune est plus grande, donc supérieure à $P_\text{atm}$&nbsp;: l'eau sort. Si elle est à la même hauteur ou plus bas, rien ne pousse l'eau dehors.</p>
</div>
</details>

### Pourquoi remonter sans retenir son souffle {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 350" role="img" aria-label="Un ballon descend : son volume est divisé par 2 à 10 m, par 3 à 20 m, par 4 à 30 m" font-family="system-ui, sans-serif"><rect x="4.0" y="66.0" width="752.0" height="280.0" rx="0" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M4.0 66.0L756.0 66.0" stroke="#2A8FD6" stroke-width="2" stroke-linecap="round" fill="none"/><text x="24.0" y="58.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">0 m</text><circle cx="300.0" cy="66.0" r="34" fill="#fff" stroke="#C2590A" stroke-width="2"/><circle cx="283.7" cy="57.8" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="300.0" cy="45.6" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="315.0" cy="56.5" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="297.3" cy="66.0" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="316.3" cy="75.5" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="285.0" cy="76.9" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="301.4" cy="85.0" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><text x="440.0" y="56.0" font-size="18" fill="#C2590A" text-anchor="start" font-weight="600">1 bar</text><text x="590.0" y="56.0" font-size="18" fill="#1E293B" text-anchor="start" font-weight="600">V</text><path d="M80.0 146.0L256.0 146.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M342.0 146.0L430.0 146.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M500.0 146.0L580.0 146.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M650.0 146.0L720.0 146.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><text x="24.0" y="151.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">10 m</text><circle cx="300.0" cy="146.0" r="26.985799999999998" fill="#fff" stroke="#C2590A" stroke-width="2"/><circle cx="287.0" cy="139.5" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="300.0" cy="129.8" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="311.9" cy="138.4" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="297.8" cy="146.0" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="313.0" cy="153.6" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="288.1" cy="154.6" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="301.1" cy="161.1" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><text x="440.0" y="151.0" font-size="18" fill="#C2590A" text-anchor="start" font-weight="600">2 bar</text><text x="590.0" y="151.0" font-size="18" fill="#1E293B" text-anchor="start" font-weight="600">V / 2</text><path d="M80.0 226.0L256.0 226.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M342.0 226.0L430.0 226.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M500.0 226.0L580.0 226.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M650.0 226.0L720.0 226.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><text x="24.0" y="231.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">20 m</text><circle cx="300.0" cy="226.0" r="23.5756" fill="#fff" stroke="#C2590A" stroke-width="2"/><circle cx="288.7" cy="220.3" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="300.0" cy="211.9" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="310.4" cy="219.4" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="298.1" cy="226.0" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="311.3" cy="232.6" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="289.6" cy="233.5" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="300.9" cy="239.2" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><text x="440.0" y="231.0" font-size="18" fill="#C2590A" text-anchor="start" font-weight="600">3 bar</text><text x="590.0" y="231.0" font-size="18" fill="#1E293B" text-anchor="start" font-weight="600">V / 3</text><path d="M80.0 306.0L256.0 306.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M342.0 306.0L430.0 306.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M500.0 306.0L580.0 306.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><path d="M650.0 306.0L720.0 306.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6" opacity=".45"/><text x="24.0" y="311.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">30 m</text><circle cx="300.0" cy="306.0" r="21.42" fill="#fff" stroke="#C2590A" stroke-width="2"/><circle cx="289.7" cy="300.9" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="300.0" cy="293.1" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="309.4" cy="300.0" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="298.3" cy="306.0" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="310.3" cy="312.0" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="290.6" cy="312.9" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><circle cx="300.9" cy="318.0" r="3" fill="#1F78C8" stroke="#334155" stroke-width="0.8"/><text x="440.0" y="311.0" font-size="18" fill="#C2590A" text-anchor="start" font-weight="600">4 bar</text><text x="590.0" y="311.0" font-size="18" fill="#1E293B" text-anchor="start" font-weight="600">V / 4</text><text x="440.0" y="18.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">pression</text><text x="590.0" y="18.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">volume</text></svg>

<p>Les deux lois du chapitre se rencontrent ici. La profondeur fixe la pression, la pression fixe le volume. Entre $\pu{10 m}$ et la surface, l'air double de volume&nbsp;: c'est dans les derniers mètres que le danger est le plus grand. Un plongeur qui a respiré au fond doit souffler tout au long de la remontée.</p>

## Exercices {.nt-h2}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: les seize chevaux de Magdebourg</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 230" role="img" aria-label="Deux demi-sphères vides d’air, tirées par deux attelages" font-family="system-ui, sans-serif"><circle cx="380.0" cy="110.0" r="64" fill="#fff" stroke="#A3AFBD" stroke-width="13"/><path d="M380.0 38.0L380.0 182.0" stroke="#475569" stroke-width="3.2" stroke-linecap="round" fill="none"/><text x="354.0" y="116.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">vide</text><path d="M308.0 110.0L230.0 110.0" stroke="#64748B" stroke-width="3.2" stroke-linecap="round" fill="none"/><g transform="translate(184.0 112.0) scale(-0.62 .62)"><path d="M-46 -16Q-30 -26 4 -22Q24 -24 34 -46L40 -58L46 -50Q60 -40 66 -26Q60 -20 50 -26Q46 -8 38 2L44 26L40 50H33L34 28L22 8Q0 14 -18 8L-26 26L-22 50H-29L-36 28L-38 6Q-50 -2 -46 -16Z" fill="#FBE9B7" stroke="#334155" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-46 -14Q-62 -4 -56 22" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 -46Q22 -34 18 -22" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g><g transform="translate(100.0 112.0) scale(-0.62 .62)"><path d="M-46 -16Q-30 -26 4 -22Q24 -24 34 -46L40 -58L46 -50Q60 -40 66 -26Q60 -20 50 -26Q46 -8 38 2L44 26L40 50H33L34 28L22 8Q0 14 -18 8L-26 26L-22 50H-29L-36 28L-38 6Q-50 -2 -46 -16Z" fill="#FBE9B7" stroke="#334155" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-46 -14Q-62 -4 -56 22" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 -46Q22 -34 18 -22" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g><path d="M306.7 202.4L328.4 175.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M334.0 168.0L331.4 180.3L322.6 173.3Z" fill="#C2590A"/><path d="M273.7 161.3L305.3 146.1" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M313.4 142.2L305.7 152.1L300.8 142.0Z" fill="#C2590A"/><path d="M273.7 58.7L305.3 73.9" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M313.4 77.8L300.8 78.0L305.7 67.9Z" fill="#C2590A"/><path d="M306.7 17.6L328.4 45.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M334.0 52.0L322.6 46.7L331.4 39.7Z" fill="#C2590A"/><path d="M452.0 110.0L530.0 110.0" stroke="#64748B" stroke-width="3.2" stroke-linecap="round" fill="none"/><g transform="translate(576.0 112.0) scale(0.62 .62)"><path d="M-46 -16Q-30 -26 4 -22Q24 -24 34 -46L40 -58L46 -50Q60 -40 66 -26Q60 -20 50 -26Q46 -8 38 2L44 26L40 50H33L34 28L22 8Q0 14 -18 8L-26 26L-22 50H-29L-36 28L-38 6Q-50 -2 -46 -16Z" fill="#FBE9B7" stroke="#334155" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-46 -14Q-62 -4 -56 22" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 -46Q22 -34 18 -22" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g><g transform="translate(660.0 112.0) scale(0.62 .62)"><path d="M-46 -16Q-30 -26 4 -22Q24 -24 34 -46L40 -58L46 -50Q60 -40 66 -26Q60 -20 50 -26Q46 -8 38 2L44 26L40 50H33L34 28L22 8Q0 14 -18 8L-26 26L-22 50H-29L-36 28L-38 6Q-50 -2 -46 -16Z" fill="#FBE9B7" stroke="#334155" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-46 -14Q-62 -4 -56 22" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 -46Q22 -34 18 -22" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g><path d="M453.3 17.6L431.6 45.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M426.0 52.0L428.6 39.7L437.4 46.7Z" fill="#C2590A"/><path d="M486.3 58.7L454.7 73.9" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M446.6 77.8L454.3 67.9L459.2 78.0Z" fill="#C2590A"/><path d="M486.3 161.3L454.7 146.1" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M446.6 142.2L459.2 142.0L454.3 152.1Z" fill="#C2590A"/><path d="M453.3 202.4L431.6 175.0" stroke="#C2590A" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M426.0 168.0L437.4 173.3L428.6 180.3Z" fill="#C2590A"/><text x="380.0" y="218.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">l’air appuie sur chaque moitié</text></svg>
<p>Vers 1656, à Magdebourg, Otto von Guericke assemble deux demi-sphères de cuivre et retire l'air qu'elles contiennent. Deux attelages de huit chevaux ne parviennent pas à les séparer. On suppose un vide parfait. La force qui plaque une demi-sphère contre l'autre est celle que l'air exercerait sur un <b>disque</b> de même diamètre, $\pu{50 cm}$.</p>
<ol class="le-num">
<li>Pourquoi la force à prendre en compte est-elle dirigée selon l'axe des chevaux, alors que l'air appuie sur toute la surface courbe&nbsp;?</li>
<li>Calculer la surface du disque, puis la force, pour $P_\text{atm} = \pu{1,0E5 Pa}$.</li>
<li>Quelle masse aurait ce poids&nbsp;?</li>
<li>Huit chevaux d'un côté et un arbre de l'autre auraient-ils tiré moins fort&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Deux tonnes</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>En chaque point, la force est perpendiculaire à la surface. Les poussées de côté se compensent deux à deux. Il ne reste que la poussée selon l'axe.</li>
<li>$S = \pi r^2 = \pi \times (0{,}25)^2 = \pu{0,20 m2}$, donc $F = P_\text{atm} \times S = 1{,}0 \times 10^{5} \times 0{,}20 = \pu{2,0E4 N}$.</li>
<li>$m = \dfrac{F}{g} = \dfrac{2{,}0 \times 10^{4}}{9{,}81} = \pu{2,0E3 kg}$&nbsp;: deux tonnes.</li>
<li>Non. L'arbre retiendrait la sphère avec la même force que le second attelage&nbsp;: c'est le principe des actions réciproques. Huit chevaux et un arbre suffisaient, mais le spectacle y aurait perdu.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: une inspiration à vingt mètres</p>
<p>À $\pu{20 m}$ de profondeur, un plongeur remplit ses poumons&nbsp;: $\pu{5,0 L}$ d'air, fourni par sa bouteille à la pression de l'eau. Il remonte. On néglige les variations de température.</p>
<ol class="le-num">
<li>Quelle est la pression de l'air dans ses poumons à $\pu{20 m}$&nbsp;?</li>
<li>S'il retenait sa respiration, quel volume cet air tendrait-il à occuper à la surface&nbsp;?</li>
<li>À quelle profondeur ce volume atteindrait-il déjà $\pu{7,5 L}$&nbsp;?</li>
<li>Un apnéiste inspire à la surface, descend à $\pu{20 m}$, puis remonte sans souffler. Pourquoi ne court-il pas ce danger&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Quinze litres</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$P_1 = 1{,}013 \times 10^{5} + 1{,}0 \times 10^{3} \times 9{,}81 \times 20 = \pu{3,0E5 Pa}$, soit $\pu{3,0 bar}$.</li>
<li>$V_2 = \dfrac{P_1 V_1}{P_2} = \dfrac{3{,}0 \times 5{,}0}{1{,}0} = \pu{15 L}$. Les poumons n'en contiennent que six environ&nbsp;: ils se déchireraient.</li>
<li>Il faut $P = \dfrac{3{,}0 \times 5{,}0}{7{,}5} = \pu{2,0 bar}$, soit un bar de plus qu'à la surface&nbsp;: environ $\pu{10 m}$ de profondeur.</li>
<li>Son air se comprime à la descente et reprend, au retour, exactement son volume de départ. Il n'a rien ajouté en bas.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: la pression en haut de l'Everest</p>
<p>Au niveau de la mer, l'air a une masse volumique de $\pu{1,2 kg/m3}$ et une pression de $\pu{1013 hPa}$.</p>
<ol class="le-num">
<li>De combien la pression diminue-t-elle quand on monte de $\pu{10 m}$&nbsp;? Quand on monte en haut de la tour Eiffel ($\pu{330 m}$)&nbsp;?</li>
<li>Appliquer la même loi jusqu'au sommet de l'Everest, à $\pu{8849 m}$. Que penser du résultat&nbsp;?</li>
<li>On y mesure en réalité environ $\pu{330 hPa}$. Quelle hypothèse de la loi n'est pas respectée&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Une pression négative</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 280" role="img" aria-label="La pression de l’air réelle, comparée à celle que donnerait un air incompressible" font-family="system-ui, sans-serif"><path d="M90.0 236.0L723.3 236.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M730.0 236.0L721.6 240.2L721.6 231.8Z" fill="#94A3B8"/><path d="M90.0 236.0L90.0 20.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M90.0 14.0L94.2 22.4L85.8 22.4Z" fill="#94A3B8"/><text x="100.0" y="26.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">pression (hPa)</text><text x="726.0" y="226.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">altitude (km)</text><path d="M84.0 141.0L90.0 141.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="80.0" y="146.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">500</text><path d="M84.0 46.0L90.0 46.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="80.0" y="51.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">1000</text><path d="M194.0 236.0L194.0 242.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="194.0" y="260.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">2</text><path d="M298.0 236.0L298.0 242.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="298.0" y="260.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">4</text><path d="M402.0 236.0L402.0 242.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="402.0" y="260.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">6</text><path d="M506.0 236.0L506.0 242.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="506.0" y="260.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">8</text><path d="M610.0 236.0L610.0 242.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="610.0" y="260.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">10</text><path d="M90.0 43.5L537.2 236.0" stroke="#D63B3B" stroke-width="2" stroke-linecap="round" fill="none" stroke-dasharray="8 7"/><path d="M90.0 43.5L103.0 49.2L116.0 54.7L129.0 60.0L142.0 65.3L155.0 70.4L168.0 75.4L181.0 80.2L194.0 85.0L207.0 89.6L220.0 94.1L233.0 98.5L246.0 102.8L259.0 107.0L272.0 111.1L285.0 115.0L298.0 118.9L311.0 122.7L324.0 126.3L337.0 129.9L350.0 133.4L363.0 136.8L376.0 140.0L389.0 143.3L402.0 146.4L415.0 149.4L428.0 152.3L441.0 155.2L454.0 158.0L467.0 160.7L480.0 163.3L493.0 165.9L506.0 168.4L519.0 170.8L532.0 173.1L545.0 175.4L558.0 177.6L571.0 179.7L584.0 181.8L597.0 183.8L610.0 185.8L623.0 187.7L636.0 189.5L649.0 191.3L662.0 193.0" fill="none" stroke="#1F78C8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="550.1" cy="173.3" r="6" fill="#C2590A" stroke="#475569" stroke-width="1.1"/><text x="554.1" y="159.3" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">Everest</text><text x="104.0" y="194.2" font-size="14" fill="#D63B3B" text-anchor="start" font-weight="400">si l’air était incompressible</text><text x="266.8" y="91.6" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">mesures</text></svg>
<ol class="le-num">
<li>$\rho g h = 1{,}2 \times 9{,}81 \times 10 = \pu{1,2E2 Pa}$, à peine $\pu{1,2 hPa}$. Pour $\pu{330 m}$&nbsp;: $\pu{39 hPa}$, soit $4\,\%$ de la pression. L'approximation reste bonne.</li>
<li>$P = 1{,}013 \times 10^{5} - 1{,}2 \times 9{,}81 \times 8849 = \pu{-2,9E3 Pa}$. Une pression négative est absurde pour un gaz&nbsp;: des chocs ne peuvent pas tirer une paroi.</li>
<li>L'air est <b>compressible</b>. En altitude, il est moins comprimé, donc moins dense, et chaque mètre gravi fait perdre moins de pression que le précédent. La loi ne vaut que si $\rho$ est constante&nbsp;: pour l'eau, ou pour l'air sur quelques centaines de mètres.</li>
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
  /* =================== Pression : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Pn = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function pn_eau(T, x, y, g) { return trait(x, y, x + g * 11, y + 8, T.vtr, 3) + trait(x, y, x - g * 4, y + 13, T.vtr, 3) + rond(x + g * 11, y + 8, 5, T.cH, T.cT, .8) + rond(x - g * 4, y + 13, 5, T.cH, T.cT, .8) + rond(x, y, 8, T.cO, T.cT, .8); }
  function pn_cheval(T, x, y, g) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + (g * .62) + ' .62)">' + chem('M-46 -16Q-30 -26 4 -22Q24 -24 34 -46L40 -58L46 -50Q60 -40 66 -26Q60 -20 50 -26Q46 -8 38 2L44 26L40 50H33L34 28L22 8Q0 14 -18 8L-26 26L-22 50H-29L-36 28L-38 6Q-50 -2 -46 -16Z', T.organ, T.cT, 2.4) + chem('M-46 -14Q-62 -4 -56 22', 'none', T.cT, 4) + chem('M34 -46Q22 -34 18 -22', 'none', T.cT, 4) + '</g>'; }
  function pn_plongeur(T, x, y) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(12)">' + chem('M-70 6Q-104 -4 -128 14L-150 6L-146 22L-152 34Q-128 34 -104 26L-70 26Z', T.sombre, 'none', 0) + chem('M-150 4L-186 -8Q-180 14 -152 22Z', T.chauffe, T.cT, 1.5) + chem('M-74 -8Q-20 -22 44 -14Q58 -6 52 14Q0 34 -74 26Z', T.sombre, 'none', 0) + chem('M-54 -34H22Q32 -34 32 -24Q32 -14 22 -14H-54Q-60 -14 -60 -24Q-60 -34 -54 -34Z', T.organ, T.cT, 1.8) + boite(32, -28, 10, 8, T.metal, T.cT, 1.2, 1) + rond(74, -4, 23, '#F2C9A2', T.cT, 1.6) + chem('M54 -18Q72 -34 94 -14L88 -12Q72 -18 56 -4Z', T.sombre, 'none', 0) + chem('M78 -14H97V3H80Z', T.eau, T.cT, 2) + boite(86, 7, 13, 8, T.metal, T.cT, 1.2, 2) + chem('M40 -24Q70 34 88 15', 'none', T.cT, 3) + chem('M30 8Q56 34 84 40', 'none', T.sombre, 13) + rond(88, 41, 7, '#F2C9A2', T.cT, 1.2) + '</g>'; }
  function etat3(T, L, y, z) { var W = L ? 700 : 400, c = L ? [118, 350, 582] : [68, 200, 332], b = ''; z.forEach(function (q, i) { b += txt(T, c[i], y, q[0], 14, T.gris) + txt(T, c[i], y + 26, q[1], L ? 21 : 18, q[2] || T.txt); }); return b; }
  function boule(T, x, y, r) { return rond(x, y, r, T.gaz, T.cT, T.ep * .6); }
  /* manomètre à aiguille : v de 0 à m */
  function mano(T, x, y, r, v, m, u, n) {
    var b = rond(x, y, r, T.papier, T.vtr, T.eps), k, a, c = T.cT, A = function (q) { return (-210 + 240 * q / m) * Math.PI / 180; };
    for (k = 0; k <= n; k++) { a = A(m * k / n); b += trait(x + r * .82 * Math.cos(a), y + r * .82 * Math.sin(a), x + r * .93 * Math.cos(a), y + r * .93 * Math.sin(a), c, 1.3); if (k % 2 === 0) { b += '<text x="' + f1(x + r * .62 * Math.cos(a)) + '" y="' + f1(y + r * .62 * Math.sin(a) + r * .1) + '" font-size="' + f1(r * .27) + '" fill="' + c + '" text-anchor="middle" font-weight="' + T.gras + '">' + (m * k / n) + '</text>'; } }
    a = A(bornes(v, 0, m * 1.04)); return b + '<text x="' + f1(x) + '" y="' + f1(y + r * .72) + '" font-size="' + f1(r * .27) + '" fill="' + c + '" text-anchor="middle" font-weight="' + T.gras + '">' + u + '</text>' + trait(x - r * .16 * Math.cos(a), y - r * .16 * Math.sin(a), x + r * .78 * Math.cos(a), y + r * .78 * Math.sin(a), T.rouge, 2.6) + rond(x, y, r * .1, c);
  }

  /* ------------------------------------------------------------------ un gaz dans une boîte : billes sans interaction, pression mesurée par les chocs contre les parois */
  Pn.gaz = function (el, T) {
    var TT = [150, 300, 600], NN = [40, 80], ti = 1, ni = 0, vol = 100, v = 100, B = [], F = [], L = null, W, H, bx, by, bw, bh, I = 0, tI = 0, P = 1, aff = 1, tA = 0, der = '', msgT = 'Chaque trait orangé est un choc contre une paroi. L\u2019aiguille du manomètre en fait la moyenne.', vit = 118, i;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 't', ['froid', 'tiède', 'chaud']) + choixDe(T, 'n', ['40 molécules', '80 molécules']) + '</div><svg class="le-svg pn-large" role="img" aria-label="Molécules d\u2019un gaz en mouvement dans une boîte fermée par un piston, et manomètre"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>volume</span><input type="range" min="50" max="100" value="100"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function larg() { return bw * v / 100; }
    function nouv(n) { while (B.length > n) { B.pop(); } while (B.length < n) { var j = B.length, a = 6.28318 * ((j * .618034 + .11) % 1), s = vit * Math.sqrt(TT[ti] / 300) * Math.sqrt(-Math.log(1 - ((j * 7) % 40 + .5) / 40)); B.push([Math.random(), Math.random(), s * Math.cos(a), s * Math.sin(a)]); } }
    function cadre() { var l = estLarge(el); if (l === L) { return; } var ow = bw, oh = bh; L = l; W = L ? 700 : 400; H = L ? 316 : 400; bx = 16; by = 14; bw = L ? 470 : 366; bh = L ? 226 : 190; B.forEach(function (b) { b[0] *= bw / ow; b[1] *= bh / oh; }); if (!B.length) { nouv(NN[ni]); B.forEach(function (b) { b[0] *= bw; b[1] *= bh; }); } svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); }
    function theo() { return NN[ni] / 40 * TT[ti] / 300 * 100 / v; }
    /* une surface élémentaire reçoit 2 m v par choc ; on ramène à 1 bar pour 40 molécules, 300 K, volume 100 */
    function avance(dt) {
      var w = larg(), R = 4.6, s = 0; B.forEach(function (b) {
        b[0] += b[2] * dt; b[1] += b[3] * dt; if (b[0] < R) { b[0] = R; if (b[2] < 0) { s -= b[2]; F.push([0, b[1], -1, 0, .3]); } b[2] = Math.abs(b[2]); } if (b[0] > w - R) { b[0] = w - R; if (b[2] > 0) { s += b[2]; F.push([w, b[1], 1, 0, .3]); } b[2] = -Math.abs(b[2]); }
        if (b[1] < R) { b[1] = R; if (b[3] < 0) { s -= b[3]; F.push([b[0], 0, 0, -1, .3]); } b[3] = Math.abs(b[3]); } if (b[1] > bh - R) { b[1] = bh - R; if (b[3] > 0) { s += b[3]; F.push([b[0], bh, 0, 1, .3]); } b[3] = -Math.abs(b[3]); }
      });
      I += s; tI += dt; if (tI > .1) { var p = I * 2 / (tI * 2 * (w - 9.2 + bh - 9.2)), e2 = vit * vit * .98; p = p / (40 * e2 / 2 / ((bw - 9.2) * (bh - 9.2))); P += (p - P) * (1 - Math.exp(-tI / 1.6)); I = 0; tI = 0; } F = F.filter(function (f) { f[4] -= dt; return f[4] > 0; });
    }
    function dessin() {
      cadre(); var w = larg(), b = boite(bx, by, bw + 6, bh, T.creux, 'none', 0, 6), mx = L ? 610 : 62, my = L ? 104 : 330, k;
      b += boite(bx, by, w, bh, T.fond, T.vtr, T.eps, 3) + boite(bx + w, by + 2, 13, bh - 4, T.metal, T.cT, T.ep, 2) + trait(bx + w + 13, by + bh / 2, bx + bw + 24, by + bh / 2, T.metal, 9);
      F.forEach(function (f) { k = 5 + 9 * f[4] / .3; b += trait(bx + f[0], by + f[1], bx + f[0] + f[2] * k, by + f[1] + f[3] * k, T.b, T.epd * 1.3); });
      b += B.map(function (z) { return boule(T, bx + z[0], by + z[1], 4.6); }).join('');
      if (L) { b += mano(T, mx, my, 68, P, 8, 'bar', 8); } else { b += mano(T, mx, my - 32, 54, P, 8, 'bar', 8); }
      var ro = 1.2 * NN[ni] / 40 * 100 / v, q = [['température', ['\u2212123', '27', '327'][ti] + '\u00a0°C', T.rouge], ['masse volumique', dec(ro, 1) + '\u00a0kg/m³', T.a], ['pression', dec(aff, 1) + '\u00a0bar', T.b]];
      if (L) { b += etat3(T, L, 274, q); } else { q.forEach(function (z, i) { b += txt(T, 146, 246 + i * 50, z[0], 14, T.gris, 'start') + txt(T, 146, 268 + i * 50, z[1], 19, z[2], 'start'); }); }
      svg.innerHTML = b; if (msgT !== der) { der = msgT; msg.innerHTML = msgT; }
    }
    function pas(dt) { var o = v; v += (vol - v) * (1 - Math.exp(-7 * dt)); if (Math.abs(vol - v) < .05) { v = vol; } avance(CALME ? 0 : dt); if (CALME) { P = theo(); } tA += dt; if (tA > .45) { aff = P; tA = 0; } dessin(); return !CALME || Math.abs(o - v) > .01; }
    r.addEventListener('input', function () { var a = vol; vol = +r.value; msgT = vol < a ? 'Moins de place&nbsp;: les molécules atteignent les parois <b>plus souvent</b>. La pression augmente.' : 'Plus de place&nbsp;: les chocs contre les parois s\u2019espacent. La pression diminue.'; if (CALME) { v = vol; pas(1); } if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), q, a; if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.hasAttribute('data-t')) { a = ti; ti = +b.getAttribute('data-t'); q = Math.sqrt(TT[ti] / TT[a]); B.forEach(function (z) { z[2] *= q; z[3] *= q; }); if (ti !== a) { msgT = ti > a ? 'Plus chaud&nbsp;: les molécules vont <b>plus vite</b>. Elles frappent plus fort et plus souvent&nbsp;: la pression augmente.' : 'Plus froid&nbsp;: les molécules ralentissent. Les chocs sont plus faibles et plus rares&nbsp;: la pression diminue.'; if (ti > a && T.suite) { T.suite(); } } actif(el, 't', ti); }
      if (b.hasAttribute('data-n')) { a = ni; ni = +b.getAttribute('data-n'); if (ni > a) { var k = B.length; nouv(NN[ni]); for (; k < B.length; k++) { B[k][0] *= larg(); B[k][1] *= bh; } } else { nouv(NN[ni]); } if (ni !== a) { msgT = ni > a ? 'Deux fois plus de molécules, deux fois plus de chocs&nbsp;: la masse volumique et la pression doublent.' : 'Deux fois moins de molécules, deux fois moins de chocs.'; } actif(el, 'n', ni); }
      if (CALME) { pas(1); } if (T.reveil) { T.reveil(); }
    });
    actif(el, 't', 1); actif(el, 'n', 0); dessin(); return { pas: pas, etat: function () { return TT[ti] + 'K N' + NN[ni] + ' V' + vol + ' P=' + P.toFixed(2) + ' th=' + theo().toFixed(2); } };
  };

  /* ------------------------------------------------------------------ loi de Mariotte : une seringue bouchée, reliée à un manomètre ; volumes en mL, pressions en hPa */
  Pn.mariotte = function (el, T) {
    var V = 60, v = 60, inv = 0, vus = { 60: 1 }, B = [], i, der = '', L = null, W, H, t = 0;
    for (i = 0; i < 36; i++) { var a = 6.28318 * ((i * .618) % 1); B.push([(i * .377 + .05) % 1, (i * .618 + .1) % 1, 60 * Math.cos(a) + 8, 60 * Math.sin(a) + 6]); }
    el.innerHTML = '<svg class="le-svg pn-large" role="img" aria-label="Seringue bouchée reliée à un manomètre, et graphique de la pression"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' pn-curs"><label class="le-cur"><span>pousser le piston</span><input type="range" min="0" max="40" step="5" value="0"></label>' + choixDe(T, 'g', ['<i>P</i> selon <i>V</i>', '<i>P</i> selon 1/<i>V</i>']) + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function P(x) { return 60000 / x; }
    function mil(x) { x = Math.round(x) + ''; return x.length > 4 ? x.slice(0, -3) + '\u202f' + x.slice(-3) : x; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 408 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var u = L ? 6 : 3.5, x0 = L ? 200 : 116, y0 = L ? 30 : 34, h = L ? 74 : 62, xp = x0 + v * u, ym = y0 + h / 2, b = '', k, g = L ? 1 : .8, p = P(v);
      /* manomètre, tuyau, seringue */
      b += trait(L ? 116 : 70, ym, x0, ym, T.vtr, 8) + trait(L ? 116 : 70, ym, x0, ym, T.fond, 4) + mano(T, L ? 66 : 52, ym, L ? 56 : 46, p / 1000, 4, 'bar', 8);
      b += boite(x0, y0, 66 * u, h, T.verre, T.vtr, T.eps, 4) + boite(x0 + 1, y0 + 1, v * u, h - 2, T.air, 'none', 0, 3);
      B.forEach(function (z) { b += boule(T, x0 + 6 + z[0] * (v * u - 12), y0 + 7 + z[1] * (h - 14), L ? 4 : 3.4); });
      b += trait(xp + 10, ym, x0 + 66 * u + 40 * g + (v - 60) * u * .4 + 14, ym, T.metal, 11 * g) + boite(x0 + 66 * u + 40 * g + (v - 60) * u * .4 + 12, ym - 28 * g, 9, 56 * g, T.metal, T.cT, T.ep, 3) + boite(xp, y0 + 3, 14, h - 6, T.joi, T.cT, T.ep, 2);
      for (k = 0; k <= 60; k += 10) { b += trait(x0 + k * u, y0 + h, x0 + k * u, y0 + h + 6, T.vtr, T.ep) + txt(T, x0 + k * u, y0 + h + 22, k, 13, T.gris); } b += txt(T, x0 + 66 * u + 4, y0 + h + 22, 'mL', 13, T.gris, 'start');
      /* graphique : V de 0 à 60 mL, ou 1/V de 0 à 50 L⁻¹ ; P de 0 à 3 000 hPa */
      var gx = L ? 72 : 58, gw = L ? 340 : 310, gy = L ? 372 : 336, gh = L ? 206 : 160, X = function (q) { return gx + (inv ? 1000 / q / 50 : q / 60) * gw; }, Y = function (q) { return gy - q / 3000 * gh; }, d = '';
      b += fleche(gx, gy, gx + gw + 26, gy, T.trait, T.ep * 1.2) + fleche(gx, gy, gx, gy - gh - 20, T.trait, T.ep * 1.2) + txt(T, gx + 8, gy - gh - 8, 'P (hPa)', 14, T.gris, 'start') + txt(T, L ? gx + gw + 34 : gx + gw + 26, L ? gy + 5 : gy + 38, inv ? '1/V (L\u207b\u00b9)' : 'V (mL)', 14, T.gris, L ? 'start' : 'end');
      [1000, 2000, 3000].forEach(function (q) { b += trait(gx - 5, Y(q), gx, Y(q), T.trait, T.ep) + txt(T, gx - 8, Y(q) + 5, mil(q), 13, T.gris, 'end'); }); (inv ? [10, 20, 30, 40, 50] : [10, 20, 30, 40, 50, 60]).forEach(function (q) { var z = gx + q / (inv ? 50 : 60) * gw; b += trait(z, gy, z, gy + 5, T.trait, T.ep) + txt(T, z, gy + 20, q, 13, T.gris); });
      var n = Object.keys(vus).length; if (n > 3) { if (inv) { d = 'M' + f1(gx) + ' ' + f1(gy) + 'L' + f1(X(20)) + ' ' + f1(Y(3000)); } else { for (k = 20; k <= 60; k++) { d += (d ? 'L' : 'M') + f1(X(k)) + ' ' + f1(Y(P(k))); } } b += chem(d, 'none', T.a, T.eps, ' stroke-dasharray="6 5"'); }
      Object.keys(vus).forEach(function (q) { b += rond(X(q), Y(P(q)), 4.6, T.a, T.cT, T.ep * .7); }); b += trait(X(v), gy, X(v), Y(p), T.b, T.ep, ' stroke-dasharray="3 4"') + rond(X(v), Y(p), 7, T.b, T.cT, T.ep);
      var c = [['V', dec(v, 0) + ' mL', T.txt], ['P', mil(p) + ' hPa', T.b], ['P × V', mil(60000) + ' hPa·mL', T.a]]; c.forEach(function (z, i) { if (L) { b += txt(T, 482, 196 + i * 62, z[0], 15, T.gris, 'start') + txt(T, 482, 224 + i * 62, z[1], 22, z[2], 'start'); } else { b += txt(T, [52, 172, 312][i], 398, z[0], 14, T.gris) + txt(T, [52, 172, 312][i], 424, z[1], 17, z[2]); } });
      svg.innerHTML = b;
      var m = V === 60 ? 'La seringue est bouchée. Pousser le piston&nbsp;: les mêmes molécules ont de moins en moins de place.' : inv ? 'Les points s\u2019alignent avec l\u2019origine&nbsp;: <i>P</i> est <b>proportionnelle à 1/<i>V</i></b>.' : V === 30 ? 'Volume divisé par 2, pression <b>multipliée par 2</b>.' : V === 20 ? 'Volume divisé par 3, pression <b>multipliée par 3</b>.' : 'Le volume et la pression ont changé. Leur <b>produit</b>, non.'; if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function pas(dt) { v += (V - v) * (1 - Math.exp(-8 * dt)); if (Math.abs(V - v) < .03) { v = V; } if (!CALME) { var l = v * 6, h = 60; B.forEach(function (z) { z[0] += z[2] * dt / l; z[1] += z[3] * dt / h; if (z[0] < 0) { z[0] = -z[0]; z[2] = Math.abs(z[2]); } if (z[0] > 1) { z[0] = Math.max(0, 2 - z[0]); z[2] = -Math.abs(z[2]); } if (z[1] < 0) { z[1] = -z[1]; z[3] = Math.abs(z[3]); } if (z[1] > 1) { z[1] = Math.max(0, 2 - z[1]); z[3] = -Math.abs(z[3]); } }); } dessin(); return true; }
    r.addEventListener('input', function () { V = 60 - r.value; vus[V] = 1; if (V <= 30 && T.suite) { T.suite(); } if (CALME) { v = V; dessin(); } if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || !b.hasAttribute('data-g')) { return; } if (T.blur) { b.blur(); } inv = +b.getAttribute('data-g'); actif(el, 'g', inv); dessin(); });
    actif(el, 'g', 0); dessin(); return { pas: pas, etat: function () { return 'V' + V + ' P' + P(V).toFixed(0) + ' n' + Object.keys(vus).length + ' inv' + inv; } };
  };

  /* ------------------------------------------------------------------ une sonde dans une cuve de 10 m : la pression ne dépend que de la profondeur et du liquide */
  Pn.plonge = function (el, T) {
    var RO = [920, 1000, 1400], NOM = ['huile', 'eau', 'miel'], q = 1, f = 0, h = 4, px = .5, vus = { 1: 1 }, der = '', L, W, H, X0, Y0, LH, mode = '';
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'q', ['huile', 'eau', 'miel']) + choixDe(T, 'f', ['cuve large', 'cuve étroite', 'cuve évasée']) + '</div><svg class="le-svg pn-large pn-gl" data-prevent-swipe role="img" aria-label="Sonde plongée dans une cuve, et graphique de la pression en fonction de la profondeur"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function P(x) { return 1013 + RO[q] * 9.81 * x / 100; }
    function demi(y) { var w = L ? 118 : 84; return f === 0 ? w : f === 1 ? w * .32 : w * (1.12 - .82 * y / 10); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 372 : 356; X0 = L ? 176 : 114; Y0 = 50; LH = L ? 28 : 25; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var Y = function (x) { return Y0 + x * LH; }, a = demi(0), z = demi(10), b, col = [T.huile, T.eau, T.miel][q], k, x = X0 + (px * 2 - 1) * Math.max(0, demi(h) - 14), l = P(h) / 1000 * (L ? 17 : 14);
      b = chem('M' + f1(X0 - a) + ' ' + Y0 + 'L' + f1(X0 + a) + ' ' + Y0 + 'L' + f1(X0 + z) + ' ' + f1(Y(10)) + 'L' + f1(X0 - z) + ' ' + f1(Y(10)) + 'Z', col, 'none', 0) + chem('M' + f1(X0 - demi(-.8)) + ' ' + f1(Y0 - 22) + 'L' + f1(X0 - z) + ' ' + f1(Y(10)) + 'L' + f1(X0 + z) + ' ' + f1(Y(10)) + 'L' + f1(X0 + demi(-.8)) + ' ' + f1(Y0 - 22), 'none', T.vtr, T.eps * 1.5);
      b += trait(X0 - a, Y0, X0 + a, Y0, T.eaufl, T.eps) + txt(T, X0, Y0 - 31, 'air\u00a0: 1013 hPa', 13, T.gris);
      var ax = L ? 34 : 14; b += fleche(ax, Y(10) + 8, ax, Y0 - 34, T.trait, T.ep * 1.2) + txt(T, ax + 10, Y0 - 24, 'z (m)', 13, T.gris, 'start'); [0, 2, 4, 6, 8, 10].forEach(function (n) { if (L || f !== 0 || n % 5 === 0) { b += trait(ax - 4, Y(n), ax + 4, Y(n), T.trait, T.ep) + (L ? txt(T, ax - 7, Y(n) + 5, n ? '\u2212' + n : 0, 13, T.gris, 'end') : ''); } });
      for (k = 0; k < 8; k++) { var c = Math.cos(k * Math.PI / 4), s = Math.sin(k * Math.PI / 4); b += fleche(x + c * (9 + l), Y(h) + s * (9 + l), x + c * 9, Y(h) + s * 9, T.b, T.epd * .9); } b += rond(x, Y(h), 7.5, T.papier, T.cT, T.eps);
      /* graphique : profondeur vers le bas, comme dans la cuve */
      var gx = L ? 400 : 240, gw = L ? 262 : 134, G = function (p) { return gx + (p - 1000) / 1400 * gw; };
      b += fleche(gx, Y0, gx + gw + 24, Y0, T.trait, T.ep * 1.2) + fleche(gx, Y0, gx, Y(10) + 16, T.trait, T.ep * 1.2) + txt(T, gx + gw + 24, Y0 - 26, 'P (hPa)', 14, T.gris, 'end') + txt(T, gx + 8, Y(10) + 16, L ? 'profondeur (m)' : 'prof. (m)', 14, T.gris, 'start');
      [1000, 1500, 2000].forEach(function (p) { if (L || p !== 1500) { b += trait(G(p), Y0 - 5, G(p), Y0, T.trait, T.ep) + txt(T, G(p), Y0 - 10, p, 13, T.gris); } }); [2, 4, 6, 8, 10].forEach(function (n) { b += trait(gx - 5, Y(n), gx, Y(n), T.trait, T.ep) + txt(T, gx - 8, Y(n) + 5, n, 13, T.gris, 'end'); });
      [0, 1, 2].forEach(function (i) { if (vus[i]) { var o = q; q = i; b += trait(G(P(0)), Y0, G(P(10)), Y(10), [T.miel, T.a, T.b][i === 0 ? 0 : i], i === o ? T.epd : T.ep, i === o ? '' : ' stroke-dasharray="5 5"') + (L || i === o ? txt(T, G(P(8.6)) + 9, Y(8.6) - 2, NOM[i], 14, i === o ? T.txt : T.gris, 'start') : ''); q = o; } });
      b += trait(gx, Y(h), G(P(h)), Y(h), T.gris, T.ep, ' stroke-dasharray="3 4"') + rond(G(P(h)), Y(h), 7, T.b, T.cT, T.ep) + txt(T, gx + (L ? gw + 20 : gw + 22), Y(1.2), Math.round(P(h)) + ' hPa', L ? 21 : 17, T.b, 'end') + txt(T, gx + (L ? gw + 20 : gw + 22), Y(1.2) + 20, 'à ' + dec(h, 1) + ' m', 14, T.gris, 'end');
      svg.innerHTML = b; actif(el, 'q', q); actif(el, 'f', f);
      var m = mode === 'f' ? 'La forme de la cuve a changé, la pression non&nbsp;: seule compte la <b>profondeur</b>.' : mode === 'q' ? (q === 1 ? 'Dans l\u2019eau, 10&nbsp;m ajoutent presque exactement 1&nbsp;bar.' : q === 2 ? 'Le miel est plus dense&nbsp;: à la même profondeur, il pèse davantage.' : 'L\u2019huile est un peu moins dense que l\u2019eau&nbsp;: la pression y monte moins vite.') : mode === 'h' ? 'À gauche, à droite, vers le haut&nbsp;: la sonde est pressée <b>également de tous les côtés</b>.' : 'Déplacer la sonde dans la cuve. Les flèches montrent les forces pressantes qu\u2019elle subit.';
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    glisser(svg, function (x, y) { return x < (L ? 360 : 214) ? 0 : null; }, function (k, x, y) { h = bornes(Math.round((y - Y0) / LH * 10) / 10, .4, 9.6); var d = Math.max(1, demi(h) - 14); px = bornes((x - X0) / d / 2 + .5, 0, 1); mode = 'h'; dessin(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); vus[q] = 1; mode = 'q'; } if (b.hasAttribute('data-f')) { f = +b.getAttribute('data-f'); mode = 'f'; if (T.suite) { T.suite(); } } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return true; }, etat: function () { return NOM[q] + ' f' + f + ' h' + h + ' P' + P(h).toFixed(0); } };
  };

  /* ------------------------------------------------------------------ une paille géante : la pression de l'air pousse le liquide ; hauteurs en m, pressions en hPa */
  Pn.paille = function (el, T) {
    var LI = 0, A = 0, s = 0, S = 0, a = 1013.25, der = '', PA = [1013.25, 330, 0], RO = [1000, 13595], L, W, H;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'l', ['eau', 'mercure']) + choixDe(T, 'a', ['bord de mer', 'Everest', 'Lune']) + '</div><svg class="le-svg pn-large" role="img" aria-label="Tube vertical plongé dans un bac ; une pompe retire l\u2019air du haut du tube"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>pomper l\u2019air</span><input type="range" min="0" max="100" value="0"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = 396; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var pi = a * (1 - S / 100), h = (a - pi) * 100 / (RO[LI] * 9.81), hm = LI ? 1 : 12, y0 = 336, hh = 270, Y = function (x) { return y0 - x / hm * hh; }, x = L ? 250 : 140, col = LI ? T.merc : T.eau, b = '', k, f = a / 1013 * 40, bw = L ? 110 : 82;
      /* bac, tube, pompe */
      b += boite(x - bw, y0, 2 * bw, 44, col, 'none', 0, 3) + chem('M' + (x - bw) + ' ' + (y0 - 18) + 'V' + (y0 + 45) + 'H' + (x + bw) + 'V' + (y0 - 18), 'none', T.vtr, T.eps * 1.4) + boite(x - 13, 34, 26, y0 - 14, T.fond, 'none', 0, 0) + boite(x - 12, Y(h), 24, y0 + 24 - Y(h), col, 'none', 0, 0);
      b += trait(x - 13, 34, x - 13, y0 + 24, T.vtr, T.eps * 1.2) + trait(x + 13, 34, x + 13, y0 + 24, T.vtr, T.eps * 1.2) + boite(x - 34, 6, 68, 30, T.metal, T.cT, T.ep, 6) + '<text x="' + x + '" y="26" font-size="14" text-anchor="middle" fill="' + T.cT + '" font-weight="' + T.gras + '">pompe</text>';
      if (h > .002 * hm) { b += trait(x - 12, Y(h), x + 12, Y(h), T.eaufl, T.eps); } b += trait(x - bw, y0, x - 13, y0, T.eaufl, T.eps) + trait(x + 13, y0, x + bw, y0, T.eaufl, T.eps);
      /* molécules d'air restantes dans le tube ; poussée de l'air sur le bac et dans le tube */
      var n = Math.round(14 * pi / 1013 * (Y(h) - 40) / 290 + .3); if (pi < 1) { n = 0; } for (k = 0; k < n; k++) { b += rond(x - 7 + (k * 5.3) % 14, 44 + (k + .5) * Math.max(4, Y(h) - 52) / n, 2.6, T.gaz); }
      if (f > 6) { [-.78, -.42, .42, .78].forEach(function (q) { b += fleche(x + q * bw, y0 - f - 3, x + q * bw, y0 - 3, T.b, T.epd * 1.3); }); b += txt(T, x - bw - 4, y0 - f - 12, L ? 'l\u2019air pousse' : 'air', 15, T.b, 'start'); }
      /* échelle */
      var ax = x + bw + (L ? 44 : 26); b += fleche(ax, y0, ax, 34, T.trait, T.ep * 1.2); (LI ? [0, .2, .4, .6, .8, 1] : [0, 2, 4, 6, 8, 10, 12]).forEach(function (q) { b += trait(ax - 5, Y(q), ax + 5, Y(q), T.trait, T.ep) + txt(T, ax + 10, Y(q) + 5, LI ? Math.round(q * 1000) : q, 13, T.gris, 'start'); }); b += txt(T, ax + 10, 42, LI ? 'mm' : 'm', 14, T.gris, 'start') + trait(x + 13, Y(h), ax, Y(h), T.gris, T.ep, ' stroke-dasharray="3 4"');
      if (!LI && L) { var ix = ax + 62; for (k = 0; k < 4; k++) { b += boite(ix, Y(3 * k + 2.9), 62, Y(3 * k) - Y(3 * k + 2.9), T.organ, T.cT, T.ep, 1) + boite(ix + 9, Y(3 * k + 2.2), 15, 22, T.papier, T.cT, T.ep * .7, 1) + boite(ix + 38, Y(3 * k + 2.2), 15, 22, T.papier, T.cT, T.ep * .7, 1); } }
      var tx = L ? 566 : 304, ty = L ? 118 : 92; b += txt(T, tx, ty, 'air extérieur', L ? 14 : 13, T.gris, 'start') + txt(T, tx, ty + 25, Math.round(a) + ' hPa', L ? 21 : 16, T.b, 'start') + txt(T, tx, ty + 62, L ? 'air dans le tube' : 'dans le tube', L ? 14 : 13, T.gris, 'start') + txt(T, tx, ty + 87, Math.round(pi) + ' hPa', L ? 21 : 16, T.gaz, 'start') + txt(T, tx, ty + 124, 'hauteur', 14, T.gris, 'start') + txt(T, tx, ty + 149, LI ? Math.round(h * 1000) + ' mm' : dec(h, 1) + ' m', L ? 21 : 16, T.txt, 'start');
      svg.innerHTML = b;
      var m = A === 2 ? 'Pas d\u2019atmosphère&nbsp;: rien ne pousse le liquide. La meilleure pompe n\u2019y peut rien.' : s < 3 ? 'Même pression dedans et dehors&nbsp;: même niveau.' : s < 97 ? 'La pompe n\u2019attire pas le liquide&nbsp;: elle retire l\u2019air qui l\u2019empêchait de monter. C\u2019est l\u2019air du dehors qui pousse.' : A === 1 ? 'L\u2019air de l\u2019Everest pousse trois fois moins&nbsp;: la colonne est trois fois plus courte.' : LI ? 'Le vide au-dessus, <b>760&nbsp;mm</b> de mercure dessous&nbsp;: c\u2019est un baromètre.' : 'Plus d\u2019air à retirer. L\u2019eau s\u2019arrête à <b>10,3&nbsp;m</b>, quelle que soit la pompe.'; if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function pas(dt) { var k = 1 - Math.exp(-6 * dt); S += (s - S) * k; a += (PA[A] - a) * k; if (Math.abs(s - S) + Math.abs(PA[A] - a) > .05) { dessin(); } else if (S !== s || a !== PA[A]) { S = s; a = PA[A]; dessin(); } else if (estLarge(el) !== L) { dessin(); } return true; }
    function saut() { if (CALME) { S = s; a = PA[A]; dessin(); } if (T.reveil) { T.reveil(); } }
    r.addEventListener('input', function () { s = +r.value; if (s > 96 && !A && !LI && T.suite) { T.suite(); } dessin(); saut(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-l')) { LI = +b.getAttribute('data-l'); actif(el, 'l', LI); } if (b.hasAttribute('data-a')) { A = +b.getAttribute('data-a'); actif(el, 'a', A); } dessin(); saut(); });
    actif(el, 'l', 0); actif(el, 'a', 0); dessin(); return { pas: pas, etat: function () { return 'L' + LI + ' A' + A + ' s' + s + ' a' + a.toFixed(0); } };
  };

  var T0 = {
      txt: INK, gris: '#64748B', ok: '#10B981', ko: '#E11D48', fond: '#fff', trait: '#94A3B8', bord: '#E2E8F0', creux: '#EEF2F7',
      ep: 1.1, eps: 1.5, epd: 2, gras: 500, police: 'system-ui, sans-serif', surno: '#fff', sombre: INK, vif: '#2A6BC4',
      verre: '#F6FAFD', verre2: '#FBFDFE', vtr: '#64748B', liq: '#C4E1F6', eauf: '#DDEFFB', eaufl: '#2A8FD6', metal: '#A3AFBD', chauffe: '#F3DDCB', tchauffe: '#B4764A', ponce: '#fff', tuyau: '#E3B98F', filtrat: '#E9D5F2', joint: '#F0C7B8', papier: '#fff', cristal: '#F7E6B5', tcristal: '#B98A1C', rouge: '#D63B3B', eluant: '#D8F0D2', plaque: '#FDFDFB', organ: '#FBE9B7', cp: '#E4565C', cm: '#3B8BD9', ch: '#7C5AC2', fch: '#DDD3F7', u: '#3F8F2F', mas: '#EFC257', tmas: '#8A6414', gaz: '#1F78C8', gz2: '#D63B3B', eau: '#BFE0F7', huile: '#F8E3A0', miel: '#EFB457', merc: '#C3CBD6', air: '#F3F9FE', joi: '#475569', mer: '#8CC4EE', ter2: '#7FB069', cC: '#475569', cH: '#FFFFFF', cO: '#E4565C', cT: '#334155', fl1: '#FBBF24', fl2: '#F97316', fl3: '#3B82F6', tache: ['#7C5AC2', '#C2590A'],
      a: '#1F78C8', fa: '#BBDCF5', b: '#C2590A', fb: '#F9D3B4', imp: '#D63B3B', courbe: '#334155', cour2: '#94A3B8',
      go: 'nt-btn nt-btn-main', bt: 'nt-btn', seg: 'le-seg', rang: 'le-rang', msg: 'nt-msg le-m' };

  function theme(o) { var T = {}, k; for (k in T0) { T[k] = T0[k]; } for (k in o || {}) { T[k] = o[k]; } return T; }
  function hasard(a) { return a[Math.floor(Math.random() * a.length)]; }
  function virg(x, n) { return x.toFixed(n || 0).replace('.', '{,}'); }
  function pu(x, n, u) { return '$\\pu{' + x.toFixed(n).replace('.', ',') + ' ' + u + '}$'; }

  /* =================== animations : [identifiant, fonction, question avant, choix, rang du bon] =================== */
  [['lab-gaz', 'gaz', 'on chauffe le gaz sans changer le volume. Sa pression&nbsp;:', ['augmente', 'ne change pas', 'diminue'], 0],
    ['lab-mariotte', 'mariotte', 'on divise par deux le volume de l\u2019air enfermé. Sa pression&nbsp;:', ['augmente un peu', 'est doublée', 'est divisée par deux'], 1],
    ['lab-plonge', 'plonge', 'une cuve large et une cuve étroite sont remplies à la même hauteur. Au fond, la pression est plus grande&nbsp;:', ['dans la large', 'dans l\u2019étroite', 'dans aucune des deux'], 2],
    ['lab-paille', 'paille', 'avec une pompe parfaite, l\u2019eau peut monter dans la paille&nbsp;:', ['aussi haut qu\u2019on veut', 'jusqu\u2019à 100 m environ', 'jusqu\u2019à 10 m environ'], 2]].forEach(function (d) {
    var root = document.getElementById(d[0]), a, pred; if (!root) { return; }
    a = Pn[d[1]]($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } } }));
    if (d[2]) { pred = Prediction(root, $(root, '.le-w').firstElementChild, d[2], d[3], d[4]); }
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  });

  function sci(x, u) { var n = Math.floor(Math.log(x) / Math.LN10 + 1e-9), m = x / Math.pow(10, n); if (m > 9.95) { m /= 10; n++; } return '$' + m.toFixed(1).replace('.', '{,}') + ' \\times 10^{' + n + '}\\ \\pu{' + u + '}$'; }

  /* =================== force pressante =================== */
  (function () {
    var root = document.getElementById('tr-force'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var S = hasard([2, 5, 20, 50]), b = hasard([2, 3, 4]), h = hasard([980, 1020, 1030]), F = hasard([20, 40, 60]), c = hasard([2, 4, 5]), a = hasard([20, 30, 40]);
      return shuffle([
        ['Une pression de ' + pu(b, 1, 'bar') + ' s\u2019exerce sur $\\pu{' + S + ' cm2}$. La force pressante vaut…', [sci(b * S * 10, 'N'), sci(b * S, 'N'), sci(b * S * 1000, 'N')], '$F = P \\times S = ' + b + ' \\times 10^5 \\times ' + S + ' \\times 10^{-4}$.'],
        ['$\\pu{' + S + ' cm2}$, c\u2019est…', [sci(S * 1e-4, 'm2'), sci(S * 1e-2, 'm2'), sci(S * 1e-6, 'm2')], '$\\pu{1 cm} = \\pu{E-2 m}$, donc $\\pu{1 cm2} = \\pu{E-4 m2}$.'],
        ['Une station météo annonce $\\pu{' + h + ' hPa}$. En pascals&nbsp;:', [sci(h * 100, 'Pa'), sci(h, 'Pa'), sci(h * 1000, 'Pa')], 'Hecto signifie cent.'],
        ['Une force pressante de $\\pu{' + F + ' N}$ s\u2019exerce sur $\\pu{' + c + ' cm2}$. La pression vaut…', [sci(F / c * 1e4, 'Pa'), sci(F * c, 'Pa'), sci(F / c, 'Pa')], '$P = \\dfrac{F}{S} = \\dfrac{' + F + '}{' + c + ' \\times 10^{-4}}$.'],
        ['L\u2019air appuie sur une table de $\\pu{1,0 m2}$ avec une force voisine de…', [sci(1e5, 'N'), sci(10, 'N'), sci(1000, 'N')], '$F = \\pu{1,0E5 Pa} \\times \\pu{1,0 m2}$. L\u2019air situé sous la table pousse autant, vers le haut.'],
        ['On appuie avec la même force, mais sur une surface deux fois plus petite. La pression est…', ['doublée', 'divisée par 2', 'inchangée'], '$P = \\dfrac{F}{S}$&nbsp;: $S$ est au dénominateur.']]);
    });
  })();

  /* =================== loi de Mariotte =================== */
  (function () {
    var root = document.getElementById('tr-mariotte'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var V = hasard([20, 30, 60]), k = hasard([2, 4, 5]), B = hasard([10, 12, 15]), p = hasard([200, 230]), d = hasard([[10, 2], [20, 3], [30, 4]]), W = hasard([12, 24]);
      return shuffle([
        ['De l\u2019air occupe $\\pu{' + V + ' mL}$ à $\\pu{1000 hPa}$. On le comprime à ' + pu(V / k, V % k ? 1 : 0, 'mL') + ', à température constante. Sa pression devient…', ['$\\pu{' + 1000 * k + ' hPa}$', '$\\pu{' + 1000 / k + ' hPa}$', '$\\pu{' + (1000 + V - V / k).toFixed(0) + ' hPa}$'], '$P_2 = \\dfrac{P_1 V_1}{V_2}$&nbsp;: volume divisé par ' + k + ', pression multipliée par ' + k + '.'],
        ['Une bouteille de $\\pu{' + B + ' L}$ contient de l\u2019air à $\\pu{' + p + ' bar}$. À $\\pu{1,0 bar}$, cet air occuperait…', ['$\\pu{' + B * p + ' L}$', '$\\pu{' + B + ' L}$', '$\\pu{' + virg(p / B, 0) + ' L}$'], '$V_2 = \\dfrac{' + p + ' \\times ' + B + '}{1{,}0}$.'],
        ['Un ballon de $\\pu{' + W + ' L}$ en surface ($\\pu{1 bar}$) est descendu à $\\pu{' + d[0] + ' m}$, où la pression est de $\\pu{' + d[1] + ' bar}$. Son volume devient…', ['$\\pu{' + W / d[1] + ' L}$', '$\\pu{' + W * d[1] + ' L}$', '$\\pu{' + W + ' L}$'], '$V_2 = \\dfrac{1 \\times ' + W + '}{' + d[1] + '}$.'],
        ['Quel graphique donne une droite passant par l\u2019origine&nbsp;?', ['$P$ en fonction de $\\dfrac{1}{V}$', '$P$ en fonction de $V$', '$V$ en fonction de $P$'], '$P = \\dfrac{\\text{constante}}{V}$&nbsp;: $P$ est proportionnelle à $\\dfrac{1}{V}$.'],
        ['On chauffe une seringue en même temps qu\u2019on la comprime. La loi de Mariotte…', ['ne s\u2019applique pas', 's\u2019applique', 's\u2019applique si la pression est faible'], 'Elle suppose une température constante.'],
        ['On tire le piston d\u2019une seringue bouchée&nbsp;: le volume double. La pression de l\u2019air enfermé…', ['est divisée par 2', 'est doublée', 'devient nulle'], 'Le produit $P \\times V$ est constant.']]);
    });
  })();

  /* =================== loi fondamentale de la statique des fluides =================== */
  (function () {
    var root = document.getElementById('tr-statique'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var h = hasard([2, 5, 15]), m = hasard([20, 30, 40]), z = hasard([1, 2, 3]), dP = 9810 * h, r = hasard([800, 900]);
      return shuffle([
        ['Entre la surface d\u2019un lac et un point situé à $\\pu{' + h + ' m}$ de profondeur, la pression augmente de…', [sci(dP, 'Pa'), sci(9.81 * h, 'Pa'), sci(dP + 101300, 'Pa')], '$\\rho g h = 1000 \\times 9{,}81 \\times ' + h + '$. C\u2019est l\u2019augmentation&nbsp;: la pression atmosphérique s\u2019y ajoute pour donner la pression.'],
        ['À $\\pu{' + m + ' m}$ sous la mer, la pression est voisine de…', ['$\\pu{' + (m / 10 + 1) + ' bar}$', '$\\pu{' + m / 10 + ' bar}$', '$\\pu{' + m + ' bar}$'], '$\\pu{1 bar}$ par tranche de 10&nbsp;m, plus $\\pu{1 bar}$ pour l\u2019air au-dessus.'],
        ['$z_1 = \\pu{-' + z + ' m}$ et $z_2 = \\pu{-' + (z + 4) + ' m}$ dans l\u2019eau. $P_2 - P_1$ est…', ['positive', 'négative', 'nulle'], '$P_2 - P_1 = \\rho g (z_1 - z_2)$ et $z_1 - z_2 = \\pu{4 m}$&nbsp;: le point 2 est plus bas.'],
        ['Deux points d\u2019un même liquide au repos sont à la même altitude, dans un récipient de forme quelconque. Leurs pressions sont…', ['égales', 'plus grandes là où le récipient est large', 'plus grandes près des parois'], '$z_1 = z_2$, donc $P_1 = P_2$.'],
        ['On remplace l\u2019eau par un liquide de masse volumique $\\pu{' + r + ' kg/m3}$. À la même profondeur, la pression est…', ['plus faible', 'plus grande', 'la même'], 'Le liquide situé au-dessus pèse moins.'],
        ['Dans la relation $P_2 - P_1 = \\rho g (z_1 - z_2)$, avec $z$ en mètres et $\\rho$ en $\\pu{kg/m3}$, la pression est en…', ['pascals', 'bars', 'hectopascals'], 'Unités du système international.']]);
    });
  })();

  /* =================== quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Un gaz exerce une pression sur les parois parce que…', ['ses molécules les heurtent sans cesse', 'ses molécules se repoussent entre elles', 'son poids appuie sur le fond'], 'Des milliards de milliards de chocs par seconde sur chaque centimètre carré.'],
      ['Quand la température d\u2019un gaz augmente, ses molécules…', ['vont plus vite', 'grossissent', 'deviennent plus nombreuses'], 'La température traduit l\u2019agitation des entités.'],
      ['Les liquides sont environ mille fois plus denses que les gaz parce que…', ['leurs entités sont au contact', 'leurs entités sont plus lourdes', 'leurs entités sont immobiles'], 'Dans un gaz, elles sont une dizaine de fois plus éloignées.'],
      ['La force pressante exercée par un fluide sur une paroi est…', ['perpendiculaire à la paroi', 'toujours verticale', 'parallèle à la paroi'], 'Et orientée du fluide vers la paroi.'],
      ['Le pascal équivaut à…', ['$\\pu{1 N/m2}$', '$\\pu{1 N*m2}$', '$\\pu{1 kg/m2}$'], 'Une force divisée par une surface.'],
      ['$\\pu{1 bar}$, c\u2019est…', ['$\\pu{E5 Pa}$', '$\\pu{E3 Pa}$', '$\\pu{E2 Pa}$'], 'Donc $\\pu{1000 hPa}$, presque la pression atmosphérique.'],
      ['On ne sent pas la pression de l\u2019air sur sa main parce que…', ['l\u2019air pousse autant de l\u2019autre côté', 'elle est trop faible', 'la peau l\u2019absorbe'], 'Dix newtons par centimètre carré, mais des deux côtés.'],
      ['La loi de Mariotte $P \\times V = \\text{constante}$ suppose…', ['une quantité de gaz et une température constantes', 'une pression constante', 'un volume constant'], 'On compare deux états du même gaz, à la même température.'],
      ['Une bulle remonte du fond d\u2019un lac. Son volume…', ['augmente', 'diminue', 'ne change pas'], 'La pression de l\u2019eau diminue&nbsp;: le volume augmente.'],
      ['La pression au fond d\u2019un récipient plein d\u2019eau dépend…', ['de la hauteur d\u2019eau', 'de la largeur du récipient', 'de la masse totale d\u2019eau'], 'Et de la pression à la surface.'],
      ['Dans l\u2019eau, 10&nbsp;m de profondeur en plus ajoutent environ…', ['$\\pu{1 bar}$', '$\\pu{10 bar}$', '$\\pu{0,1 bar}$'], '$1000 \\times 9{,}81 \\times 10 = \\pu{9,8E4 Pa}$.'],
      ['Quand on boit à la paille, la boisson monte parce que…', ['l\u2019air extérieur la pousse', 'la bouche l\u2019attire', 'elle est plus légère que l\u2019air'], 'La bouche ne fait que retirer l\u2019air de la paille.'],
      ['La loi $P_2 - P_1 = \\rho g (z_1 - z_2)$ s\u2019applique à un fluide…', ['incompressible et au repos', 'en mouvement', 'quelconque'], 'Il faut que $\\rho$ soit la même partout.'],
      ['Sur la Lune, une paille plongée dans un verre permettrait d\u2019aspirer l\u2019eau…', ['sur aucune hauteur', 'sur 10&nbsp;m', 'sur 60&nbsp;m'], 'Pas d\u2019atmosphère&nbsp;: rien ne pousse l\u2019eau vers le haut.']
    ], 8);
  })();

})();
</script>
