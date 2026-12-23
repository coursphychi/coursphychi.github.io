+++
title = "Énergie mécanique"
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
/* énergie mécanique */
.em-large { max-width: 720px; } .le-w svg text { user-select: none; -webkit-user-select: none; }
.le-w .le-cur span { width: auto; min-width: 0; flex: none; white-space: nowrap; } .le-m i, .nt-ece i, .nt-must i { font-family: Georgia, serif; } .em-deux { display: grid; justify-items: center; gap: 0.2em; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Un professeur tient une lourde boule contre son menton, au bout d'un long câble. Il la lâche, elle traverse la salle, revient droit sur lui. Il ne bouge pas. Comment peut-il en être si sûr&nbsp;?</p>

## Le prix de la vitesse {.nt-h2}

### Des billes dans l'argile {.nt-h3}

<p>Au XVIIIᵉ siècle, le Néerlandais Willem 's Gravesande laisse tomber des billes de laiton dans de l'argile molle et compare les empreintes. Une bille deux fois plus rapide ne creuse pas deux fois plus, mais <b>quatre</b> fois. Trois fois plus rapide, neuf fois. Émilie du Châtelet défend la conclusion qui s'impose&nbsp;: ce qu'une bille transporte dépend du <b>carré</b> de sa vitesse.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Trois billes identiques s’enfoncent dans l’argile : vitesse doublée, trace quatre fois plus profonde" font-family="system-ui, sans-serif"><rect x="4.0" y="92.0" width="752.0" height="174.0" rx="8" fill="#EBD3BD" stroke="none" stroke-width="1"/><rect x="135.0" y="92.0" width="30.0" height="17.0" rx="3" fill="#FBF5EE" stroke="none" stroke-width="1"/><circle cx="150.0" cy="96.0" r="13" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M150.0 20.0L150.0 29.3" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M150.0 40.0L143.3 26.7L156.7 26.7Z" fill="#D63B3B"/><text x="168.0" y="44.0" font-size="18" fill="#D63B3B" text-anchor="start" font-weight="600">v</text><text x="194.0" y="107.0" font-size="17" fill="#6B4324" text-anchor="start" font-weight="600">1 cm</text><rect x="365.0" y="92.0" width="30.0" height="68.0" rx="3" fill="#FBF5EE" stroke="none" stroke-width="1"/><circle cx="380.0" cy="147.0" r="13" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M380.0 20.0L380.0 49.3" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M380.0 60.0L373.3 46.7L386.7 46.7Z" fill="#D63B3B"/><text x="398.0" y="44.0" font-size="18" fill="#D63B3B" text-anchor="start" font-weight="600">2v</text><path d="M414.0 92.0L414.0 152.7" stroke="#8A5A34" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M414.0 160.0L409.4 150.8L418.6 150.8Z" fill="#8A5A34"/><text x="424.0" y="131.0" font-size="17" fill="#6B4324" text-anchor="start" font-weight="600">4 cm</text><rect x="595.0" y="92.0" width="30.0" height="153.0" rx="3" fill="#FBF5EE" stroke="none" stroke-width="1"/><circle cx="610.0" cy="232.0" r="13" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M610.0 20.0L610.0 69.3" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M610.0 80.0L603.3 66.7L616.7 66.7Z" fill="#D63B3B"/><text x="628.0" y="44.0" font-size="18" fill="#D63B3B" text-anchor="start" font-weight="600">3v</text><path d="M644.0 92.0L644.0 237.7" stroke="#8A5A34" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M644.0 245.0L639.4 235.8L648.6 235.8Z" fill="#8A5A34"/><text x="654.0" y="173.5" font-size="17" fill="#6B4324" text-anchor="start" font-weight="600">9 cm</text></svg>

### Pourquoi un carré&nbsp;? {.nt-h3}

<p>Poussons un chariot de masse $m$, immobile au départ, avec une force constante $F$. Au bout de deux secondes, il va deux fois plus vite qu'au bout d'une. Mais quelle distance a-t-il parcourue&nbsp;?</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 262" role="img" aria-label="Une même force pousse un chariot : au bout de deux secondes, vitesse doublée et distance quadruplée" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="120" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M20.0 84.0L740.0 84.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M108 50h44v34h-44z" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><rect x="231.3" y="48.0" width="44.0" height="30.0" rx="5" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><circle cx="241.3" cy="80.0" r="5" fill="#475569" stroke="none" stroke-width="1"/><circle cx="265.3" cy="80.0" r="5" fill="#475569" stroke="none" stroke-width="1"/><text x="22.0" y="30.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="600">après 1 s</text><path d="M187.3 64.0L218.2 64.0" stroke="#7C5AC2" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M229.3 64.0L215.4 70.9L215.4 57.1Z" fill="#7C5AC2"/><text x="203.3" y="50.0" font-size="18.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M197.9 33.8L205.6 33.8" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M210.9 33.8L204.3 37.1L204.3 30.5Z" fill="#7C5AC2"/><path d="M277.3 64.0L300.2 64.0" stroke="#D63B3B" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M311.3 64.0L297.4 70.9L297.4 57.1Z" fill="#D63B3B"/><text x="294.3" y="52.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">v</text><path d="M130.0 102.0L245.8 102.0" stroke="#1E293B" stroke-width="1.6500000000000001" stroke-linecap="round" fill="none"/><path d="M253.3 102.0L244.0 106.6L244.0 97.4Z" fill="#1E293B"/><text x="267.3" y="107.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">d</text><rect x="4" y="126" width="752" height="120" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M20.0 206.0L740.0 206.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M108 172h44v34h-44z" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><rect x="601.1" y="170.0" width="44.0" height="30.0" rx="5" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><circle cx="611.1" cy="202.0" r="5" fill="#475569" stroke="none" stroke-width="1"/><circle cx="635.1" cy="202.0" r="5" fill="#475569" stroke="none" stroke-width="1"/><text x="22.0" y="152.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="600">après 2 s</text><path d="M557.1 186.0L588.0 186.0" stroke="#7C5AC2" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M599.1 186.0L585.3 192.9L585.3 179.1Z" fill="#7C5AC2"/><text x="573.1" y="172.0" font-size="18.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M567.7 155.8L575.4 155.8" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M580.7 155.8L574.1 159.1L574.1 152.5Z" fill="#7C5AC2"/><path d="M647.1 186.0L704.0 186.0" stroke="#D63B3B" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M715.1 186.0L701.3 192.9L701.3 179.1Z" fill="#D63B3B"/><text x="681.1" y="174.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">2v</text><path d="M130.0 224.0L615.7 224.0" stroke="#1E293B" stroke-width="1.6500000000000001" stroke-linecap="round" fill="none"/><path d="M623.1 224.0L613.8 228.6L613.8 219.4Z" fill="#1E293B"/><text x="376.6" y="240.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">4d</text></svg>

<p>Quatre fois plus&nbsp;: il a roulé deux fois plus longtemps, et à une vitesse moyenne deux fois plus grande. Doubler la vitesse oblige à pousser sur une distance <b>quadruple</b>. C'est cette distance qui coûte. Calculons le produit $F \times d$.</p>

<ul class="nt-facts">
<li>La force modifie la vitesse&nbsp;: $F = m \times \dfrac{v}{\Delta t}$, puisque le chariot passe de 0 à $v$ pendant $\Delta t$.</li>
<li>La vitesse grandit régulièrement de 0 à $v$, donc vaut en moyenne $\dfrac{v}{2}$. D'où $d = \dfrac{v}{2} \times \Delta t$.</li>
</ul>

<div class="nt-scroll"><p class="nt-center sy-eq">$F \times d = m \times \dfrac{v}{\Delta t} \times \dfrac{v}{2} \times \Delta t = \dfrac{1}{2}\,m\,v^2$</p></div>

<p>La durée a disparu, la force aussi. Pousser fort sur une courte distance ou doucement sur une longue, le résultat est le même&nbsp;: une masse $m$ qui va à la vitesse $v$ a coûté $\frac{1}{2}\,m\,v^2$, et peut rendre exactement cela.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Énergie cinétique</p>
<p>L'<b>énergie cinétique</b> d'un système assimilé à un point matériel, de masse $m$ et de vitesse $v$, est&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$E_c = \dfrac{1}{2}\,m\,v^2$</p>
<ul class="nt-facts">
<li>$E_c$ en <span class="imp nt-hole">joules</span> (J)&nbsp;;</li>
<li>$m$ en <span class="imp nt-hole">kilogrammes</span> (kg)&nbsp;;</li>
<li>$v$ en <span class="imp nt-hole">mètres par seconde</span> ($\pu{m*s-1}$).</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Échelle des énergies cinétiques, du ballon au TGV" font-family="system-ui, sans-serif"><path d="M24.0 130.0L737.3 130.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M744.0 130.0L735.6 134.2L735.6 125.8Z" fill="#94A3B8"/><path d="M40.0 122.0L40.0 138.0" stroke="#94A3B8" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="40.0" y="158.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">10 J</text><path d="M192.0 122.0L192.0 138.0" stroke="#94A3B8" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="192.0" y="158.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1 kJ</text><path d="M420.0 122.0L420.0 138.0" stroke="#94A3B8" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="420.0" y="158.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1 MJ</text><path d="M648.0 122.0L648.0 138.0" stroke="#94A3B8" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="648.0" y="158.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1 GJ</text><path d="M112.5 130.0L112.5 92.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="112.5" cy="130.0" r="6" fill="#D63B3B" stroke="#475569" stroke-width="1.1"/><text x="112.5" y="68.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">balle de tennis</text><text x="112.5" y="85.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">200 km/h</text><path d="M134.3 130.0L134.3 170.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="134.3" cy="130.0" r="6" fill="#D63B3B" stroke="#475569" stroke-width="1.1"/><text x="134.3" y="188.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">ballon de foot</text><text x="134.3" y="206.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">100 km/h</text><path d="M177.8 130.0L177.8 52.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="177.8" cy="130.0" r="6" fill="#D63B3B" stroke="#475569" stroke-width="1.1"/><text x="177.8" y="28.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">balle de pistolet</text><text x="177.8" y="45.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">400 m/s</text><path d="M220.9 130.0L220.9 212.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="220.9" cy="130.0" r="6" fill="#D63B3B" stroke="#475569" stroke-width="1.1"/><text x="220.9" y="230.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">sprint au rugby</text><text x="220.9" y="248.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">25 km/h</text><path d="M348.9 130.0L348.9 92.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="348.9" cy="130.0" r="6" fill="#D63B3B" stroke="#475569" stroke-width="1.1"/><text x="348.9" y="68.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">voiture</text><text x="348.9" y="85.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">50 km/h</text><path d="M394.4 130.0L394.4 170.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="394.4" cy="130.0" r="6" fill="#D63B3B" stroke="#475569" stroke-width="1.1"/><text x="394.4" y="188.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">voiture</text><text x="394.4" y="206.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">100 km/h</text><path d="M663.5 130.0L663.5 92.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><circle cx="663.5" cy="130.0" r="6" fill="#D63B3B" stroke="#475569" stroke-width="1.1"/><text x="663.5" y="68.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">TGV</text><text x="663.5" y="85.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">320 km/h</text></svg>

<div class="nt-lab" id="lab-frein">
<p class="nt-tag"><i class="fa-solid fa-car"></i>Animation</p>
<p class="nt-lab-title">Freiner</p>
<div class="le-w"></div>
</div>

<p>À 100 km/h, l'énergie à dissiper est quatre fois plus grande qu'à 50 km/h. Avec la même force de freinage, il faut quatre fois plus de route.</p>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>La vitesse se convertit <b>avant</b> d'être mise au carré&nbsp;: $\pu{90 km/h} = \dfrac{90}{3{,}6} = \pu{25 m*s-1}$.</p>
</div>

## Le travail d'une force {.nt-h2}

### La part qui sert {.nt-h3}

<p>Une valise à roulettes se tire par une poignée inclinée. La force pointe vers le haut, la valise avance à l'horizontale. Une partie de l'effort la fait avancer, l'autre ne fait que la soulager un peu.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 230" role="img" aria-label="Une valise tirée par une poignée inclinée : seule la part de la force couchée sur le déplacement travaille" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="222" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M30.0 176.0L730.0 176.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="184.0" y="96.0" width="72.0" height="74.0" rx="8" fill="#EBD3BD" stroke="#475569" stroke-width="1.4300000000000002"/><circle cx="196.0" cy="170.0" r="7" fill="#475569" stroke="none" stroke-width="1"/><circle cx="244.0" cy="170.0" r="7" fill="#475569" stroke="none" stroke-width="1"/><path d="M230 130H344.9066664678467" fill="none" stroke="#4C8A1F" stroke-width="6.8" stroke-linejoin="round" stroke-linecap="round" opacity=".75"/><path d="M344.9 33.6L344.9 130.0" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M230.0 130.0L336.4 40.7" stroke="#7C5AC2" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M344.9 33.6L338.8 47.8L329.9 37.2Z" fill="#7C5AC2"/><text x="362.9" y="37.6" font-size="22.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M356.3 17.8L366.9 17.8" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M372.1 17.8L365.6 21.1L365.6 14.5Z" fill="#7C5AC2"/><path d="M276.0 130.0A46 46 0 0 0 265.2 100.4" fill="none" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><text x="292" y="116" font-size="19" fill="#64748B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">α</text><text x="352.9" y="135.0" font-size="16" fill="#4C8A1F" text-anchor="start" font-weight="600">F cos α : la part utile</text><text x="360.9" y="86.8" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">part inutile : elle soulève un peu la valise</text><path d="M230.0 202.0L551.8 202.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M560.0 202.0L549.8 207.1L549.8 196.9Z" fill="#1E293B"/><text x="589.9" y="210.0" font-size="19.0" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">AB</text><path d="M579.2 192.9L597.5 192.9" stroke="#1E293B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M602.8 192.9L596.2 196.2L596.2 189.6Z" fill="#1E293B"/><text x="216.0" y="207.0" font-size="17" fill="#1E293B" text-anchor="end" font-weight="600">A</text></svg>

<p>Couchons la force sur le déplacement&nbsp;: son ombre a pour longueur $F \times \cos\alpha$. C'est elle seule qui transfère de l'énergie. L'opération «&nbsp;ombre de l'un, multipliée par la longueur de l'autre&nbsp;» porte un nom en mathématiques&nbsp;: le <b>produit scalaire</b>.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Travail d'une force constante</p>
<p>Le <b>travail</b> d'une force constante $\vec{F}$, quand son point d'application se déplace de A à B, est l'énergie qu'elle transfère au système&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$W_{AB}\!\left(\vec{F}\right) = \vec{F} \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha$</p>
<ul class="nt-facts">
<li>$W$ en <span class="imp nt-hole">joules</span> (J), $F$ en newtons (N), $AB$ en mètres (m)&nbsp;;</li>
<li>$\alpha$, angle entre $\vec{F}$ et $\overrightarrow{AB}$&nbsp;;</li>
<li>on en tire $\pu{1 J} = \pu{1 N*m}$.</li>
</ul>
</div>

<div class="nt-lab" id="lab-travail">
<p class="nt-tag"><i class="fa-solid fa-arrows-left-right"></i>Animation</p>
<p class="nt-lab-title">Tourner la force</p>
<div class="le-w"></div>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 232" role="img" aria-label="Travail moteur, nul ou résistant selon l’angle entre la force et le déplacement" font-family="system-ui, sans-serif"><rect x="4" y="4" width="244" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M20.0 150.0L232.0 150.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="101.0" y="111.0" width="50.0" height="38.0" rx="5" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M44.0 172.0L199.8 172.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M208.0 172.0L197.8 177.1L197.8 166.9Z" fill="#1E293B"/><path d="M126.0 128.0L184.9 78.6" stroke="#7C5AC2" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M193.4 71.4L187.3 85.6L178.4 75.0Z" fill="#7C5AC2"/><path d="M156.0 128.0A30 30 0 0 0 149.0 108.7" fill="none" stroke="#64748B" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><text x="207.4" y="73.4" font-size="19.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M201.7 56.3L210.1 56.3" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M215.4 56.3L208.8 59.6L208.8 53.0Z" fill="#7C5AC2"/><text x="126.0" y="200.0" font-size="19" fill="#4C8A1F" text-anchor="middle" font-weight="600">W > 0</text><text x="126.0" y="219.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="400">travail moteur</text><rect x="258" y="4" width="244" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M274.0 150.0L486.0 150.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="355.0" y="111.0" width="50.0" height="38.0" rx="5" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M298.0 172.0L453.8 172.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M462.0 172.0L451.8 177.1L451.8 166.9Z" fill="#1E293B"/><path d="M380.0 128.0L380.0 51.1" stroke="#7C5AC2" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M380.0 40.0L386.9 53.8L373.1 53.8Z" fill="#7C5AC2"/><path d="M410.0 128.0A30 30 0 0 0 380.0 98.0" fill="none" stroke="#64748B" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><text x="398.0" y="52.0" font-size="19.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M392.3 34.9L400.7 34.9" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M406.0 34.9L399.4 38.2L399.4 31.6Z" fill="#7C5AC2"/><text x="380.0" y="200.0" font-size="19" fill="#64748B" text-anchor="middle" font-weight="600">W = 0</text><text x="380.0" y="219.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">aucun travail</text><rect x="512" y="4" width="244" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M528.0 150.0L740.0 150.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="609.0" y="111.0" width="50.0" height="38.0" rx="5" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M552.0 172.0L707.8 172.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M716.0 172.0L705.8 177.1L705.8 166.9Z" fill="#1E293B"/><path d="M634.0 128.0L575.1 78.6" stroke="#7C5AC2" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M566.6 71.4L581.6 75.0L572.7 85.6Z" fill="#7C5AC2"/><path d="M664.0 128.0A30 30 0 0 0 611.0 108.7" fill="none" stroke="#64748B" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><text x="552.6" y="73.4" font-size="19.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M546.9 56.3L555.3 56.3" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M560.6 56.3L554.0 59.6L554.0 53.0Z" fill="#7C5AC2"/><text x="634.0" y="200.0" font-size="19" fill="#D63B3B" text-anchor="middle" font-weight="600">W &lt; 0</text><text x="634.0" y="219.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="400">travail résistant</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>$W > 0$&nbsp;: la force donne de l'énergie, le travail est <span class="imp nt-hole">moteur</span>.</li>
<li>$W < 0$&nbsp;: la force en retire, le travail est <span class="imp nt-hole">résistant</span>.</li>
<li>$W = 0$&nbsp;: la force est <span class="imp nt-hole">perpendiculaire</span> au déplacement, elle ne travaille pas.</li>
</ul>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Le produit scalaire avec des coordonnées</span></summary>
<div class="nt-d-body">
<p>Dans un repère orthonormé, si $\vec{F}$ a pour coordonnées $(F_x\,;\,F_z)$ et $\overrightarrow{AB}$ pour coordonnées $(x_B - x_A\,;\,z_B - z_A)$, alors&nbsp;:</p>
<div class="nt-scroll"><p class="nt-center sy-eq">$\vec{F} \cdot \overrightarrow{AB} = F_x \times (x_B - x_A) + F_z \times (z_B - z_A)$</p></div>
<p>Le travail d'une force, c'est la somme de ce que rapporte sa part horizontale et de ce que rapporte sa part verticale. Cette écriture évite tout calcul d'angle.</p>
</div>
</details>

### Des forces qui ne travaillent jamais {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 232" role="img" aria-label="Réaction normale d’une route et attraction d’un satellite : perpendiculaires au déplacement, elles ne travaillent pas" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="385" y="4" width="371" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><g transform="translate(190 130) rotate(14)"><path d="M-160.0 18.0L160.0 18.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><g transform="translate(0 0) scale(0.8)"><path d="M-62 6Q-64 -10 -46 -13L-28 -17Q-14 -38 8 -38H24Q42 -38 52 -16Q66 -12 64 6Z" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -18Q-8 -31 6 -31V-18ZM12 -31H24Q34 -30 41 -18H12Z" fill="#DDEFFB" stroke="#8A6414" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-36.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="-36.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/><circle cx="38.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="38.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/></g><path d="M0.0 -14.0L0.0 -83.3" stroke="#475569" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M0.0 -94.0L6.7 -80.7L-6.7 -80.7Z" fill="#475569"/><path d="M64.0 -10.0L123.8 -10.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M132.0 -10.0L121.8 -4.9L121.8 -15.1Z" fill="#1E293B"/><path d="M0 6h12v12" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/></g><text x="238.0" y="52.0" font-size="20.0" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">R<tspan font-size="13.2" dy="4.4">N</tspan></text><path d="M227.8 34.0L236.9 34.0" stroke="#1E293B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M242.2 34.0L235.6 37.3L235.6 30.7Z" fill="#1E293B"/><text x="190.0" y="214.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">la route porte, sans pousser</text><circle cx="570.0" cy="112.0" r="34" fill="#BFE0F7" stroke="#2A6BC4" stroke-width="1.4300000000000002"/><g transform="translate(570 112) scale(0.85)"><path d="M-26 -20Q-8 -34 4 -22Q0 -8 -12 -6Q-16 8 -24 2Q-34 -8 -26 -20ZM8 0Q24 -8 28 6Q18 26 10 18Q2 8 8 0Z" fill="#B9D9A6" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/></g><circle cx="570.0" cy="112.0" r="82" fill="none" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 5"/><circle cx="628.0" cy="54.0" r="8" fill="#FBBF24" stroke="#475569" stroke-width="1.1"/><path d="M628.0 54.0L599.8 82.2" stroke="#7C5AC2" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M592.0 90.0L596.9 75.3L606.7 85.1Z" fill="#7C5AC2"/><path d="M628.0 54.0L593.8 19.8" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M588.0 14.0L598.8 17.6L591.6 24.8Z" fill="#1E293B"/><text x="634.0" y="92.0" font-size="19.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M628.3 74.9L636.7 74.9" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M642.0 74.9L635.4 78.2L635.4 71.6Z" fill="#7C5AC2"/><text x="570.0" y="218.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">l’attraction dévie, sans rien donner</text></svg>

<p>La <b>réaction normale</b> d'un support est perpendiculaire à celui-ci, donc au déplacement&nbsp;: son travail est nul. De même pour l'attraction terrestre sur un satellite en orbite circulaire. Elle le dévie sans cesse, sans lui donner ni lui prendre un joule, et sa vitesse reste la même.</p>

### Le travail du poids {.nt-h3}

<p>Le poids $\vec{P}$ est vertical, de valeur $m\,g$. Sur un chemin tortueux, découpons le trajet en minuscules marches d'escalier. Sur les parties horizontales, le poids ne travaille pas. Sur les parties verticales, il fournit $m\,g$ multiplié par la hauteur descendue. Il ne reste qu'à additionner les hauteurs.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 262" role="img" aria-label="Un chemin quelconque se découpe en petites marches : seules les parties verticales comptent" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="385" y="4" width="371" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M62.0 46.0L68.2 46.3L74.5 47.2L80.8 48.7L87.0 50.8L93.2 53.3L99.5 56.3L105.8 59.8L112.0 63.7L118.2 67.9L124.5 72.6L130.8 77.5L137.0 82.7L143.2 88.2L149.5 93.9L155.8 99.8L162.0 105.8L168.2 112.0L174.5 118.3L180.8 124.6L187.0 131.0L193.2 137.4L199.5 143.7L205.8 150.0L212.0 156.2L218.2 162.2L224.5 168.1L230.8 173.8L237.0 179.3L243.2 184.5L249.5 189.4L255.8 194.1L262.0 198.3L268.2 202.2L274.5 205.7L280.8 208.7L287.0 211.2L293.2 213.3L299.5 214.8L305.8 215.7L312.0 216.0" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="62.0" cy="46.0" r="5" fill="#1E293B" stroke="none" stroke-width="1"/><circle cx="312.0" cy="216.0" r="5" fill="#1E293B" stroke="none" stroke-width="1"/><text x="48.0" y="50.0" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600">A</text><text x="326.0" y="221.0" font-size="18" fill="#1E293B" text-anchor="start" font-weight="600">B</text><path d="M443.0 46.0L449.2 46.3L455.5 47.2L461.8 48.7L468.0 50.8L474.2 53.3L480.5 56.3L486.8 59.8L493.0 63.7L499.2 67.9L505.5 72.6L511.8 77.5L518.0 82.7L524.2 88.2L530.5 93.9L536.8 99.8L543.0 105.8L549.2 112.0L555.5 118.3L561.8 124.6L568.0 131.0L574.2 137.4L580.5 143.7L586.8 150.0L593.0 156.2L599.2 162.2L605.5 168.1L611.8 173.8L618.0 179.3L624.2 184.5L630.5 189.4L636.8 194.1L643.0 198.3L649.2 202.2L655.5 205.7L661.8 208.7L668.0 211.2L674.2 213.3L680.5 214.8L686.8 215.7L693.0 216.0" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><path d="M443.0 46.0H470.8M470.8 51.8H498.6M498.6 67.5H526.3M526.3 90.1H554.1M554.1 116.9H581.9M581.9 145.1H609.7M609.7 171.9H637.4M637.4 194.5H665.2M665.2 210.2H693.0" fill="none" stroke="#64748B" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M470.8 46.0V51.8M498.6 51.8V67.5M526.3 67.5V90.1M554.1 90.1V116.9M581.9 116.9V145.1M609.7 145.1V171.9M637.4 171.9V194.5M665.2 194.5V210.2M693.0 210.2V216.0" fill="none" stroke="#1F78C8" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="443.0" cy="46.0" r="5" fill="#1E293B" stroke="none" stroke-width="1"/><circle cx="693.0" cy="216.0" r="5" fill="#1E293B" stroke="none" stroke-width="1"/><text x="429.0" y="50.0" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600">A</text><text x="707.0" y="221.0" font-size="18" fill="#1E293B" text-anchor="start" font-weight="600">B</text><path d="M170.0 120.0L170.0 153.3" stroke="#1F78C8" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M170.0 164.0L163.3 150.7L176.7 150.7Z" fill="#1F78C8"/><text x="154.0" y="154.0" font-size="20.0" fill="#1F78C8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M148.0 136.0L157.1 136.0" stroke="#1F78C8" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M162.4 136.0L155.8 139.3L155.8 132.7Z" fill="#1F78C8"/><text x="540.0" y="40.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="600">à plat : rien</text><text x="402.0" y="206.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">à la verticale :</text><text x="402.0" y="226.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">le poids travaille</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Travail du poids</p>
<p class="nt-center nt-hole-bloc">$W_{AB}\!\left(\vec{P}\right) = m\,g\,(z_A - z_B)$</p>
<p>avec $z_A$ et $z_B$ les altitudes de départ et d'arrivée, sur un axe orienté vers le <span class="imp nt-hole">haut</span>. Ce travail est positif à la <span class="imp nt-hole">descente</span>, négatif à la <span class="imp nt-hole">montée</span>, et ne dépend pas du chemin suivi.</p>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">La même chose par le calcul</span></summary>
<div class="nt-d-body">
<p>Le poids a pour coordonnées $(0\,;\,-m\,g)$. Le produit scalaire donne&nbsp;:</p>
<div class="nt-scroll"><p class="nt-center sy-eq">$\vec{P} \cdot \overrightarrow{AB} = 0 \times (x_B - x_A) + (-m\,g) \times (z_B - z_A) = m\,g\,(z_A - z_B)$</p></div>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Cinq trajets</p>
<p>Un objet de $\pu{100 g}$ part de A et suit l'un des cinq trajets. Que vaut le travail de son poids dans chaque cas&nbsp;?</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Plusieurs trajets partent de A, à 25 m d’altitude, et arrivent à 15 m" font-family="system-ui, sans-serif"><path d="M60.0 252.0L60.0 20.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M60.0 14.0L64.2 22.4L55.8 22.4Z" fill="#94A3B8"/><text x="44" y="24" font-size="17" fill="#1E293B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">z</text><path d="M60.0 90.0L740.0 90.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M60.0 220.0L740.0 220.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><text x="52.0" y="95.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="600">25 m</text><text x="54.0" y="225.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="600">15 m</text><path d="M130 90V220" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M130 90L290 220" fill="none" stroke="#4C8A1F" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M130 90Q240 20 330 110T450 220" fill="none" stroke="#7C5AC2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M130 90H600V220" fill="none" stroke="#C2590A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M130 90L480 20L680 220" fill="none" stroke="#D63B3B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="130.0" cy="220.0" r="11" fill="#fff" stroke="#1E293B" stroke-width="1.6"/><text x="130.0" y="225.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1</text><circle cx="290.0" cy="220.0" r="11" fill="#fff" stroke="#4C8A1F" stroke-width="1.6"/><text x="290.0" y="225.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">2</text><circle cx="450.0" cy="220.0" r="11" fill="#fff" stroke="#7C5AC2" stroke-width="1.6"/><text x="450.0" y="225.0" font-size="15" fill="#7C5AC2" text-anchor="middle" font-weight="600">3</text><circle cx="600.0" cy="220.0" r="11" fill="#fff" stroke="#C2590A" stroke-width="1.6"/><text x="600.0" y="225.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">4</text><circle cx="680.0" cy="220.0" r="11" fill="#fff" stroke="#D63B3B" stroke-width="1.6"/><text x="680.0" y="225.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">5</text><circle cx="130.0" cy="90.0" r="6" fill="#1E293B" stroke="none" stroke-width="1"/><text x="120.0" y="80.0" font-size="19" fill="#1E293B" text-anchor="end" font-weight="600">A</text></svg>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le même partout</span></summary>
<div class="nt-d-body">
<p>Tous descendent de 25 m à 15 m, soit $z_A - z_B = \pu{10 m}$. Le travail vaut $0{,}100 \times 9{,}8 \times 10 = \pu{9,8 J}$ pour les cinq. Sur le trajet 5, le poids retire d'abord de l'énergie, puis rend le tout, et davantage.</p>
</div>
</details>

### Le travail d'un frottement {.nt-h3}

<p>Un frottement $\vec{f}$ s'oppose toujours au mouvement&nbsp;: $\alpha = 180°$ et $\cos\alpha = -1$. Si sa valeur est constante et la trajectoire rectiligne&nbsp;:</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p class="nt-center nt-hole-bloc">$W_{AB}\!\left(\vec{f}\right) = -f \times AB$</p>
<p>Ce travail est toujours <span class="imp nt-hole">résistant</span>.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-travail">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Énergie cinétique et travail</p>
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

## Le théorème de l'énergie cinétique {.nt-h2}

### Un bilan de compte {.nt-h3}

<p>Chaque force qui travaille verse de l'énergie au système ou en prélève. Entre deux instants, l'énergie cinétique varie donc de la somme de tous ces mouvements, comme le solde d'un compte.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 220" role="img" aria-label="L’énergie cinétique finale est l’énergie initiale, plus les travaux moteurs, moins ce que prennent les travaux résistants" font-family="system-ui, sans-serif"><path d="M20.0 182.0L740.0 182.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="60.0" y="92.0" width="100.0" height="90.0" rx="3" fill="#E98B8B" stroke="none" stroke-width="1"/><text x="110.0" y="206.0" font-size="20.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.8">cA</tspan></text><rect x="240.0" y="32.0" width="100.0" height="60.0" rx="3" fill="#9BCB8A" stroke="none" stroke-width="1"/><text x="290.0" y="204.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">travail moteur</text><rect x="420.0" y="32.0" width="100.0" height="40.0" rx="3" fill="#F3B98C" stroke="none" stroke-width="1"/><text x="470.0" y="204.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">travail résistant</text><rect x="600.0" y="72.0" width="100.0" height="110.0" rx="3" fill="#E98B8B" stroke="none" stroke-width="1"/><text x="650.0" y="206.0" font-size="20.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.8">cB</tspan></text><path d="M160.0 92.0L240.0 92.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M340.0 32.0L420.0 32.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M520.0 72.0L600.0 72.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M290.0 86.0L290.0 46.2" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M290.0 38.0L295.1 48.2L284.9 48.2Z" fill="#1E293B"/><path d="M470.0 38.0L470.0 57.8" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M470.0 66.0L464.9 55.8L475.1 55.8Z" fill="#1E293B"/><text x="390.0" y="18.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">une force donne, une autre prend</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Théorème de l'énergie cinétique</p>
<p>Dans un référentiel galiléen, la variation d'énergie cinétique d'un système assimilé à un point matériel, entre A et B, est égale à la <span class="imp nt-hole">somme des travaux</span> des forces qui s'exercent sur lui&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\Delta E_c = E_{c,B} - E_{c,A} = \sum W_{AB}\!\left(\vec{F}\right)$</p>
</div>

<p>Avec une seule force, de même sens que le mouvement et un départ arrêté, on retrouve $\frac{1}{2}\,m\,v^2 = F \times d$, le calcul du chariot. Et si les travaux se compensent, ou s'il n'y en a aucun, la vitesse est la même en A et en B.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: appliquer le théorème</p>
<p>Un camion de 20 tonnes dévale une pente à 72 km/h. Son conducteur freine, et le camion s'arrête $\pu{500 m}$ plus loin, $\pu{40 m}$ plus bas. Que vaut la force de freinage $\vec{F}$, supposée constante&nbsp;?</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Camion dans une descente : poids, réaction normale et force de freinage ; 40 m de dénivelé pour 500 m de route" font-family="system-ui, sans-serif"><g transform="translate(380 176) rotate(9)"><path d="M-350.0 22.0L350.0 22.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><rect x="-88.0" y="-52.0" width="108.0" height="62.0" rx="4" fill="#EEF2F7" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M24 10V-38H52Q66 -34 72 -12V10Z" fill="#F3B0A8" stroke="#475569" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><path d="M36 -30H50Q58 -26 62 -12H36Z" fill="#fff" stroke="#475569" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-66.0" cy="12.0" r="11" fill="#475569" stroke="#fff" stroke-width="2"/><circle cx="-40.0" cy="12.0" r="11" fill="#475569" stroke="#fff" stroke-width="2"/><circle cx="50.0" cy="12.0" r="11" fill="#475569" stroke="#fff" stroke-width="2"/><path d="M-20.0 -20.0L-20.0 -117.3" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M-20.0 -128.0L-13.3 -114.7L-26.7 -114.7Z" fill="#1E293B"/><path d="M-20.0 -20.0L-116.5 -20.0" stroke="#C2590A" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M-128.0 -20.0L-113.6 -27.2L-113.6 -12.8Z" fill="#C2590A"/></g><path d="M363.4 153.1L363.4 264.5" stroke="#1F78C8" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M363.4 275.1L356.7 261.8L370.0 261.8Z" fill="#1F78C8"/><text x="381.4" y="271.1" font-size="21.0" fill="#1F78C8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M375.1 252.2L385.0 252.2" stroke="#1F78C8" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M390.2 252.2L383.6 255.5L383.6 248.9Z" fill="#1F78C8"/><text x="397.4" y="59.1" font-size="21.0" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">N</text><path d="M391.1 40.2L401.0 40.2" stroke="#1E293B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M406.2 40.2L399.6 43.5L399.6 36.9Z" fill="#1E293B"/><text x="245.4" y="127.1" font-size="21.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M239.1 108.2L249.0 108.2" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M254.2 108.2L247.6 111.5L247.6 104.9Z" fill="#C2590A"/><circle cx="40.7" cy="144.5" r="5" fill="#1E293B" stroke="none" stroke-width="1"/><text x="40.7" y="130.5" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">A</text><circle cx="712.4" cy="250.9" r="5" fill="#1E293B" stroke="none" stroke-width="1"/><text x="716.4" y="234.9" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">B</text><path d="M40.7 144.5L40.7 250.9" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M40.7 250.9L712.4 250.9" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><text x="50.7" y="221.7" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">40 m</text><text x="590.0" y="170.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">500 m</text></svg>
<ol class="nt-steps">
<li><p><b>Choisir</b> le système (le camion), le référentiel (terrestre) et les deux positions&nbsp;: A, début du freinage, et B, arrêt.</p></li>
<li><p><b>Lister les forces</b>&nbsp;: le poids $\vec{P}$, la réaction normale $\vec{N}$, le freinage $\vec{F}$.</p></li>
<li><p><b>Calculer les énergies cinétiques</b>&nbsp;: $E_{c,A} = \dfrac{1}{2} \times \pu{2,0E4} \times \left(\dfrac{72}{3{,}6}\right)^2 = \pu{4,0E6 J}$ et $E_{c,B} = 0$.</p></li>
<li><p><b>Calculer les travaux</b>&nbsp;: $W_{AB}\!\left(\vec{N}\right) = 0$&nbsp;; $W_{AB}\!\left(\vec{P}\right) = \pu{2,0E4} \times 9{,}8 \times 40 = \pu{7,8E6 J}$&nbsp;; $W_{AB}\!\left(\vec{F}\right) = -500 \times F$.</p></li>
<li><p><b>Écrire le bilan</b>&nbsp;: $0 - \pu{4,0E6} = 0 + \pu{7,8E6} - 500 \times F$, d'où $F = \dfrac{\pu{11,8E6}}{500} = \pu{2,4E4 N}$.</p></li>
</ol>
</div>

<p>Les freins absorbent près de 12 MJ. Les deux tiers viennent de la descente, pas de la vitesse. C'est pourquoi ils chauffent dangereusement dans les longues pentes.</p>

## L'énergie en réserve {.nt-h2}

### Le poids rend ce qu'il prend {.nt-h3}

<p>Soulevez une valise de deux mètres. Pendant la montée, son poids travaille en négatif et retire de l'énergie. Lâchez-la&nbsp;: pendant la chute, il travaille en positif et rend exactement la même quantité. Entre les deux, l'énergie était en réserve.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Soulever une valise met de l’énergie en réserve, la lâcher la rend" font-family="system-ui, sans-serif"><rect x="4" y="4" width="244" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M20.0 196.0L232.0 196.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="26.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">monter</text><rect x="56.0" y="156.0" width="48.0" height="40.0" rx="5" fill="none" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 5"/><rect x="56.0" y="72.0" width="48.0" height="40.0" rx="5" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M80.0 92.0L80.0 125.3" stroke="#1F78C8" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M80.0 136.0L73.3 122.7L86.7 122.7Z" fill="#1F78C8"/><path d="M44.0 150.0L44.0 94.2" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M44.0 86.0L49.1 96.2L38.9 96.2Z" fill="#1E293B"/><rect x="180.0" y="120.0" width="30.0" height="66.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="180.0" y="120.0" width="30.0" height="0.0" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="180.0" y="66.0" width="30.0" height="120.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="126.0" y="226.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="600">le poids prend</text><rect x="258" y="4" width="244" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M274.0 196.0L486.0 196.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="280.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">tenir</text><rect x="310.0" y="156.0" width="48.0" height="40.0" rx="5" fill="none" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 5"/><rect x="310.0" y="52.0" width="48.0" height="40.0" rx="5" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M334.0 72.0L334.0 105.3" stroke="#1F78C8" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M334.0 116.0L327.3 102.7L340.7 102.7Z" fill="#1F78C8"/><path d="M308.0 94.0L360.0 94.0" stroke="#64748B" stroke-width="3.2" stroke-linecap="round" fill="none"/><rect x="434.0" y="66.0" width="30.0" height="120.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="434.0" y="66.0" width="30.0" height="120.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="380.0" y="226.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">en réserve</text><rect x="512" y="4" width="244" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M528.0 196.0L740.0 196.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><text x="534.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">lâcher</text><rect x="564.0" y="52.0" width="48.0" height="40.0" rx="5" fill="none" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 5"/><rect x="564.0" y="110.0" width="48.0" height="40.0" rx="5" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M588.0 130.0L588.0 163.3" stroke="#1F78C8" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M588.0 174.0L581.3 160.7L594.7 160.7Z" fill="#1F78C8"/><path d="M552.0 80.0L552.0 130.2" stroke="#D63B3B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M552.0 140.0L545.9 127.7L558.1 127.7Z" fill="#D63B3B"/><rect x="688.0" y="144.0" width="30.0" height="42.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="688.0" y="66.0" width="30.0" height="78.0" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="688.0" y="66.0" width="30.0" height="120.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="634.0" y="226.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">le poids rend</text></svg>

<div class="nt-lab" id="lab-chemins">
<p class="nt-tag"><i class="fa-solid fa-route"></i>Animation</p>
<p class="nt-lab-title">Trois chemins de A à B</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>Une force est <b>conservative</b> si son travail entre deux points ne dépend pas du <span class="imp nt-hole">chemin suivi</span>. C'est le cas du poids.</li>
<li>Sinon, elle est <b>non conservative</b>. C'est le cas des <span class="imp nt-hole">frottements</span>.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="Une caisse poussée sur deux trajets : le long détour coûte plus cher en frottement" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="30.0" y="34.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">vu de dessus</text><path d="M90.0 150.0L470.0 150.0" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M90 150C130 30 250 30 280 110S420 230 470 150" fill="none" stroke="#C2590A" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="90.0" cy="150.0" r="6" fill="#1E293B" stroke="none" stroke-width="1"/><circle cx="470.0" cy="150.0" r="6" fill="#1E293B" stroke="none" stroke-width="1"/><text x="72.0" y="156.0" font-size="19" fill="#1E293B" text-anchor="end" font-weight="600">A</text><text x="484.0" y="156.0" font-size="19" fill="#1E293B" text-anchor="start" font-weight="600">B</text><path d="M280.0 150.0L235.1 150.0" stroke="#C2590A" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M224.0 150.0L237.8 143.1L237.8 156.9Z" fill="#C2590A"/><text x="246.0" y="176.0" font-size="21.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">f</text><path d="M239.7 157.1L249.6 157.1" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M254.8 157.1L248.2 160.4L248.2 153.8Z" fill="#C2590A"/><path d="M193.0 54.0L150.8 63.6" stroke="#C2590A" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M140.0 66.0L152.0 56.2L155.0 69.7Z" fill="#C2590A"/><rect x="576.0" y="112.0" width="56.0" height="84.0" rx="3" fill="#F3B98C" stroke="none" stroke-width="1"/><text x="604.0" y="216.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">court</text><rect x="666.0" y="70.0" width="56.0" height="126.0" rx="3" fill="#F3B98C" stroke="none" stroke-width="1"/><text x="694.0" y="216.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">long</text><text x="636.0" y="34.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">chaleur produite</text></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Et si le travail du poids dépendait du chemin&nbsp;?</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 262" role="img" aria-label="Si un chemin coûtait moins qu’un autre, une boucle fournirait de l’énergie à chaque tour" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M150 206C90 120 210 40 330 58" fill="none" stroke="#4C8A1F" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M330 58C390 120 260 220 150 206" fill="none" stroke="#C2590A" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M176.0 96.0L179.2 92.2" stroke="#4C8A1F" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M186.0 84.0L182.6 98.5L172.4 90.0Z" fill="#4C8A1F"/><path d="M318.0 142.0L314.8 145.8" stroke="#C2590A" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M308.0 154.0L311.4 139.5L321.6 148.0Z" fill="#C2590A"/><circle cx="150.0" cy="206.0" r="7" fill="#1E293B" stroke="none" stroke-width="1"/><circle cx="330.0" cy="58.0" r="7" fill="#1E293B" stroke="none" stroke-width="1"/><text x="136.0" y="226.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">en bas</text><text x="340.0" y="42.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">en haut</text><text x="112.0" y="92.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">monter</text><text x="112.0" y="110.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">pour 10 J ?</text><text x="340.0" y="176.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="600">redescendre</text><text x="326.0" y="194.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="600">en rendant 12 J ?</text><path d="M470.0 130.0L513.3 130.0" stroke="#64748B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M520.0 130.0L511.6 134.2L511.6 125.8Z" fill="#64748B"/><text x="632.0" y="112.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">2 J gratuits</text><text x="632.0" y="136.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">à chaque tour</text><path d="M556.0 152.0L708.0 92.0" stroke="#D63B3B" stroke-width="3.0" stroke-linecap="round" fill="none"/><text x="632.0" y="182.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">personne n’a jamais vu ça</text></svg>
<p>Imaginons un escalier où monter coûte 10 joules, et un toboggan voisin où redescendre en rend 12. À chaque tour, on gagnerait 2 joules, sans rien dépenser. En tournant toute la journée, on éclairerait la ville. Personne n'a jamais réussi à construire une telle machine. C'est donc que tous les chemins se valent.</p>
</div>
</details>

### L'énergie potentielle de pesanteur {.nt-h3}

<p>À une force conservative, on associe une <b>énergie potentielle</b>&nbsp;: la réserve. Quand le poids travaille en positif, la réserve se vide d'autant. Sa variation est donc l'opposé du travail&nbsp;:</p>

<div class="nt-scroll"><p class="nt-center sy-eq">$\Delta E_{pp} = -W_{AB}\!\left(\vec{P}\right) = -m\,g\,(z_A - z_B) = m\,g\,z_B - m\,g\,z_A$</p></div>

<p>La même expression apparaît en B et en A. On la choisit comme énergie potentielle.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Énergie potentielle de pesanteur</p>
<p>Au voisinage de la surface de la Terre, un système de masse $m$ situé à l'altitude $z$ possède l'énergie potentielle&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$E_{pp} = m\,g\,z$</p>
<ul class="nt-facts">
<li>$E_{pp}$ en <span class="imp nt-hole">joules</span> (J), $m$ en kilogrammes (kg), $g$ en $\pu{N*kg-1}$, $z$ en mètres (m)&nbsp;;</li>
<li>l'axe des $z$ est orienté vers le <span class="imp nt-hole">haut</span> et $E_{pp} = 0$ en $z = 0$.</li>
</ul>
</div>

<p>Où placer l'origine&nbsp;? Où l'on veut. Au sol, sur la table, au fond de la vallée&nbsp;: les valeurs changent, mais jamais les <b>variations</b>, et elles seules comptent.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 262" role="img" aria-label="Le même livre a une énergie potentielle différente selon le niveau choisi comme origine, mais la variation est la même" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M20.0 212.0L360.0 212.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M74 212V152H190V212" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M64.0 92.0L204.0 92.0" stroke="#64748B" stroke-width="2.4" stroke-linecap="round" fill="none"/><rect x="108.0" y="137.0" width="46.0" height="13.0" rx="2" fill="#7DB6E8" stroke="#475569" stroke-width="1.1"/><rect x="108.0" y="77.0" width="46.0" height="13.0" rx="2" fill="#7DB6E8" stroke="#475569" stroke-width="1.1"/><text x="226.0" y="157.0" font-size="17" fill="#1F78C8" text-anchor="start" font-weight="600">8 J</text><text x="226.0" y="97.0" font-size="17" fill="#1F78C8" text-anchor="start" font-weight="600">20 J</text><path d="M294.0 150.0L294.0 102.2" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M294.0 94.0L299.1 104.2L288.9 104.2Z" fill="#1F78C8"/><text x="306.0" y="126.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">+ 12 J</text><path d="M20.0 212.0L266.0 212.0" stroke="#D63B3B" stroke-width="2.2" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><text x="24.0" y="232.0" font-size="15" fill="#D63B3B" text-anchor="start" font-weight="600">z = 0</text><text x="189.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">zéro au sol</text><rect x="385" y="4" width="371" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M401.0 212.0L741.0 212.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M455 212V152H571V212" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M445.0 92.0L585.0 92.0" stroke="#64748B" stroke-width="2.4" stroke-linecap="round" fill="none"/><rect x="489.0" y="137.0" width="46.0" height="13.0" rx="2" fill="#7DB6E8" stroke="#475569" stroke-width="1.1"/><rect x="489.0" y="77.0" width="46.0" height="13.0" rx="2" fill="#7DB6E8" stroke="#475569" stroke-width="1.1"/><text x="607.0" y="157.0" font-size="17" fill="#1F78C8" text-anchor="start" font-weight="600">0 J</text><text x="607.0" y="97.0" font-size="17" fill="#1F78C8" text-anchor="start" font-weight="600">12 J</text><path d="M675.0 150.0L675.0 102.2" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M675.0 94.0L680.1 104.2L669.9 104.2Z" fill="#1F78C8"/><text x="687.0" y="126.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">+ 12 J</text><path d="M401.0 152.0L593.0 152.0" stroke="#D63B3B" stroke-width="2.2" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><text x="405.0" y="144.0" font-size="15" fill="#D63B3B" text-anchor="start" font-weight="600">z = 0</text><text x="570.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">zéro sur la table</text></svg>

## L'énergie mécanique {.nt-h2}

### La somme qui ne bouge pas {.nt-h3}

<p>Lâchons un objet sans frottement. Seul le poids travaille. Le théorème de l'énergie cinétique donne $\Delta E_c = W_{AB}\!\left(\vec{P}\right)$, et ce travail vaut $-\Delta E_{pp}$. Donc $\Delta E_c + \Delta E_{pp} = 0$&nbsp;: ce que l'une perd, l'autre le gagne. Leur somme est constante.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Énergie mécanique</p>
<p class="nt-center nt-hole-bloc">$E_m = E_c + E_{pp}$</p>
<p>Si les forces non conservatives ne travaillent pas, l'énergie mécanique se <span class="imp nt-hole">conserve</span>&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\Delta E_m = 0$</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 268" role="img" aria-label="Pendule en trois positions : potentielle en haut, cinétique en bas" font-family="system-ui, sans-serif"><rect x="4" y="4" width="244" height="260" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M32.3 128.1A150 150 0 0 0 215.9 159.6" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><rect x="118.0" y="18.0" width="52.0" height="8.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="1"/><path d="M144.0 28.0L32.5 128.4" stroke="#1E293B" stroke-width="1.7600000000000002" stroke-linecap="round" fill="none"/><circle cx="32.5" cy="128.4" r="14" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><rect x="208.0" y="46.0" width="24.0" height="140.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="208.0" y="46.0" width="24.0" height="140.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="126.0" y="226.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">en haut</text><text x="126.0" y="247.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">vitesse nulle</text><rect x="258" y="4" width="244" height="260" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M286.3 128.1A150 150 0 0 0 469.9 159.6" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><rect x="372.0" y="18.0" width="52.0" height="8.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="1"/><path d="M398.0 28.0L323.0 157.9" stroke="#1E293B" stroke-width="1.7600000000000002" stroke-linecap="round" fill="none"/><circle cx="323.0" cy="157.9" r="14" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M335.1 164.9L353.9 175.7" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M363.1 181.1L348.3 180.2L354.9 168.6Z" fill="#D63B3B"/><rect x="462.0" y="130.0" width="24.0" height="56.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="462.0" y="46.0" width="24.0" height="84.0" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="462.0" y="46.0" width="24.0" height="140.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="380.0" y="226.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">en route</text><text x="380.0" y="247.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400"></text><rect x="512" y="4" width="244" height="260" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M540.3 128.1A150 150 0 0 0 723.9 159.6" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><rect x="626.0" y="18.0" width="52.0" height="8.0" rx="2" fill="#A3AFBD" stroke="none" stroke-width="1"/><path d="M652.0 28.0L652.0 178.0" stroke="#1E293B" stroke-width="1.7600000000000002" stroke-linecap="round" fill="none"/><circle cx="652.0" cy="178.0" r="14" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><path d="M666.0 178.0L697.3 178.0" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M708.0 178.0L694.7 184.7L694.7 171.3Z" fill="#D63B3B"/><rect x="716.0" y="46.0" width="24.0" height="140.0" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="716.0" y="46.0" width="24.0" height="140.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="634.0" y="226.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">en bas</text><text x="634.0" y="247.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">vitesse maximale</text></svg>

<div class="nt-lab" id="lab-pendule">
<p class="nt-tag"><i class="fa-solid fa-circle-dot"></i>Animation</p>
<p class="nt-lab-title">La boule au ras du menton</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: trouver une vitesse sans connaître la trajectoire</p>
<p>Un pendule de longueur $\ell = \pu{2,0 m}$ est lâché sans vitesse à 50° de la verticale. Quelle est sa vitesse au point le plus bas&nbsp;?</p>
<ol class="nt-steps">
<li><p><b>Vérifier la conservation</b>&nbsp;: la tension du fil est perpendiculaire au déplacement, elle ne travaille pas. L'air est négligé. Donc $E_m$ est constante.</p></li>
<li><p><b>Choisir l'origine</b> au point le plus bas. La boule part de $h = \ell - \ell\cos 50° = \pu{0,71 m}$.</p></li>
<li><p><b>Écrire $E_m$ aux deux positions</b>&nbsp;: en haut $0 + m\,g\,h$&nbsp;; en bas $\dfrac{1}{2}\,m\,v^2 + 0$.</p></li>
<li><p><b>Égaler</b>&nbsp;: $m\,g\,h = \dfrac{1}{2}\,m\,v^2$, donc $v = \sqrt{2\,g\,h} = \sqrt{2 \times 9{,}8 \times 0{,}71} = \pu{3,7 m*s-1}$.</p></li>
</ol>
</div>

<p>La masse a disparu du résultat, et la forme du chemin aussi. Une chute libre de la même hauteur donnerait la même vitesse.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Rouler à 50, 90 ou 130 km/h, c’est comme tomber de 10, 32 ou 67 mètres" font-family="system-ui, sans-serif"><path d="M20.0 270.0L740.0 270.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="470.0" y="25.0" width="130.0" height="245.0" rx="2" fill="#F1F5F9" stroke="#475569" stroke-width="1.4300000000000002"/><rect x="484.0" y="33.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="33.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="33.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="33.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="44.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="44.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="44.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="44.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="56.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="56.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="56.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="56.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="67.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="67.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="67.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="67.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="79.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="79.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="79.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="79.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="91.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="91.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="91.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="91.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="102.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="102.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="102.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="102.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="114.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="114.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="114.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="114.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="125.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="125.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="125.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="125.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="137.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="137.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="137.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="137.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="149.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="149.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="149.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="149.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="160.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="160.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="160.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="160.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="172.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="172.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="172.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="172.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="183.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="183.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="183.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="183.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="195.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="195.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="195.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="195.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="207.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="207.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="207.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="207.0" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="218.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="218.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="218.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="218.6" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="230.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="230.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="230.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="230.2" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="241.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="241.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="241.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="241.8" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="484.0" y="253.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="513.0" y="253.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="542.0" y="253.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><rect x="571.0" y="253.4" width="14.0" height="6.0" rx="1" fill="#CFE3F5" stroke="none" stroke-width="1"/><path d="M250.0 235.7L600.0 235.7" stroke="#4C8A1F" stroke-width="2.2" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><text x="236.0" y="241.7" font-size="19" fill="#4C8A1F" text-anchor="end" font-weight="600">50 km/h</text><path d="M616.0 235.7L616.0 259.8" stroke="#4C8A1F" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M616.0 268.0L610.9 257.8L621.1 257.8Z" fill="#4C8A1F"/><text x="623.0" y="260.0" font-size="16" fill="#4C8A1F" text-anchor="start" font-weight="600">10 m</text><path d="M250.0 158.4L600.0 158.4" stroke="#C2590A" stroke-width="2.2" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><text x="236.0" y="164.4" font-size="19" fill="#C2590A" text-anchor="end" font-weight="600">90 km/h</text><path d="M668.0 158.4L668.0 259.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M668.0 268.0L662.9 257.8L673.1 257.8Z" fill="#C2590A"/><text x="677.0" y="214.0" font-size="16" fill="#C2590A" text-anchor="start" font-weight="600">32 m</text><path d="M250.0 37.1L600.0 37.1" stroke="#D63B3B" stroke-width="2.2" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><text x="236.0" y="43.1" font-size="19" fill="#D63B3B" text-anchor="end" font-weight="600">130 km/h</text><path d="M726.0 37.1L726.0 259.8" stroke="#D63B3B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M726.0 268.0L720.9 257.8L731.1 257.8Z" fill="#D63B3B"/><text x="717.0" y="100.0" font-size="16" fill="#D63B3B" text-anchor="end" font-weight="600">67 m</text><g transform="translate(360 225.7) scale(0.62)"><path d="M-62 6Q-64 -10 -46 -13L-28 -17Q-14 -38 8 -38H24Q42 -38 52 -16Q66 -12 64 6Z" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -18Q-8 -31 6 -31V-18ZM12 -31H24Q34 -30 41 -18H12Z" fill="#DDEFFB" stroke="#8A6414" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-36.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="-36.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/><circle cx="38.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="38.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/></g><g transform="translate(360 148.35000000000002) scale(0.62)"><path d="M-62 6Q-64 -10 -46 -13L-28 -17Q-14 -38 8 -38H24Q42 -38 52 -16Q66 -12 64 6Z" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -18Q-8 -31 6 -31V-18ZM12 -31H24Q34 -30 41 -18H12Z" fill="#DDEFFB" stroke="#8A6414" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-36.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="-36.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/><circle cx="38.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="38.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/></g><g transform="translate(360 27.25) scale(0.62)"><path d="M-62 6Q-64 -10 -46 -13L-28 -17Q-14 -38 8 -38H24Q42 -38 52 -16Q66 -12 64 6Z" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -18Q-8 -31 6 -31V-18ZM12 -31H24Q34 -30 41 -18H12Z" fill="#DDEFFB" stroke="#8A6414" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-36.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="-36.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/><circle cx="38.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="38.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/></g></svg>

<p class="nt-note">Heurter un mur à 50 km/h, c'est tomber de 10 mètres, à peu près le troisième étage. À 130 km/h, c'est tomber d'une tour de vingt étages.</p>

<div class="nt-lab" id="lab-piste">
<p class="nt-tag"><i class="fa-solid fa-flag-checkered"></i>Animation</p>
<p class="nt-lab-title">La course des deux billes</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Quelle vitesse en chaque point&nbsp;?</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Deux pistes qui partent de 6,0 m et arrivent à 3,0 m, l’une par un creux" font-family="system-ui, sans-serif"><path d="M64.0 24.3L208.0 236.0L640.0 236.0L676.0 183.1L712.0 130.2V250.0H64Z" fill="#FCE9E7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M64 24.3L676 183.1" fill="none" stroke="#1F78C8" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M64.0 24.3L208.0 236.0L640.0 236.0L676.0 183.1L712.0 130.2" fill="none" stroke="#D63B3B" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M54.0 236.0L726.4 236.0" stroke="#64748B" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none" stroke-dasharray="2 6"/><text x="50.0" y="241.0" font-size="14" fill="#1E293B" text-anchor="end" font-weight="400">0,0 m</text><path d="M54.0 183.1L726.4 183.1" stroke="#64748B" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none" stroke-dasharray="2 6"/><text x="50.0" y="188.1" font-size="14" fill="#1E293B" text-anchor="end" font-weight="400">1,5 m</text><path d="M54.0 130.2L726.4 130.2" stroke="#64748B" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none" stroke-dasharray="2 6"/><text x="50.0" y="135.2" font-size="14" fill="#1E293B" text-anchor="end" font-weight="400">3,0 m</text><path d="M54.0 24.3L726.4 24.3" stroke="#64748B" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none" stroke-dasharray="2 6"/><text x="50.0" y="29.3" font-size="14" fill="#1E293B" text-anchor="end" font-weight="400">6,0 m</text><circle cx="64.0" cy="24.3" r="6" fill="#FBBF24" stroke="#475569" stroke-width="1.32"/><text x="80.0" y="18.3" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">A</text><circle cx="208.0" cy="236.0" r="6" fill="#FBBF24" stroke="#475569" stroke-width="1.32"/><text x="208.0" y="222.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">D</text><circle cx="640.0" cy="236.0" r="6" fill="#FBBF24" stroke="#475569" stroke-width="1.32"/><text x="640.0" y="222.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">E</text><circle cx="676.0" cy="183.1" r="6" fill="#FBBF24" stroke="#475569" stroke-width="1.32"/><text x="664.0" y="169.1" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">B</text><circle cx="712.0" cy="130.2" r="6" fill="#FBBF24" stroke="#475569" stroke-width="1.32"/><text x="712.0" y="118.2" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">C</text></svg>
<p>Les billes partent de A sans vitesse et les frottements sont négligeables. Calculer leur vitesse en D, E, B et C.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Seule l'altitude compte</span></summary>
<div class="nt-d-body">
<p>Entre A et un point d'altitude $z$, la conservation donne $v = \sqrt{2\,g\,(z_A - z)}$.</p>
<ul class="nt-facts">
<li>En D et en E, $z = 0$&nbsp;: $v = \sqrt{2 \times 9{,}8 \times 6{,}0} = \pu{10,8 m*s-1}$.</li>
<li>En B, $z = \pu{1,5 m}$&nbsp;: $v = \pu{9,4 m*s-1}$, quelle que soit la piste.</li>
<li>En C, $z = \pu{3,0 m}$&nbsp;: $v = \pu{7,7 m*s-1}$, pour les deux billes.</li>
</ul>
</div>
</details>

### La part qui s'échappe {.nt-h3}

<p>Dans la réalité, la boule du pendule remonte un peu moins haut à chaque aller-retour. L'énergie mécanique diminue. Elle n'est pas perdue pour tout le monde&nbsp;: l'air et le point d'attache ont légèrement chauffé.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Sans frottement, l’énergie mécanique est constante ; avec frottement, elle diminue" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="189.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">sans frottement</text><path d="M34.0 82.0L334.0 82.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M34.0 206.0L35.4 205.3L36.7 203.4L38.1 200.1L39.5 195.7L40.8 190.1L42.2 183.4L43.5 175.9L44.9 167.6L46.3 158.7L47.6 149.3L49.0 139.8L50.4 130.4L51.7 121.1L53.1 112.4L54.5 104.4L55.8 97.4L57.2 91.5L58.5 86.9L59.9 83.8L61.3 82.2L62.6 82.2L64.0 83.8L65.4 87.0L66.7 91.6L68.1 97.5L69.5 104.6L70.8 112.6L72.2 121.4L73.5 130.6L74.9 140.1L76.3 149.6L77.6 158.9L79.0 167.8L80.4 176.1L81.7 183.6L83.1 190.3L84.5 195.8L85.8 200.2L87.2 203.4L88.5 205.4L89.9 206.0L91.3 205.3L92.6 203.3L94.0 200.0L95.4 195.5L96.7 189.9L98.1 183.2L99.5 175.7L100.8 167.3L102.2 158.4L103.5 149.1L104.9 139.6L106.3 130.1L107.6 120.9L109.0 112.2L110.4 104.2L111.7 97.2L113.1 91.3L114.5 86.8L115.8 83.7L117.2 82.2L118.5 82.2L119.9 83.9L121.3 87.1L122.6 91.8L124.0 97.7L125.4 104.8L126.7 112.9L128.1 121.6L129.5 130.9L130.8 140.4L132.2 149.9L133.5 159.2L134.9 168.1L136.3 176.3L137.6 183.8L139.0 190.4L140.4 196.0L141.7 200.4L143.1 203.5L144.5 205.4L145.8 206.0L147.2 205.3L148.5 203.2L149.9 199.9L151.3 195.4L152.6 189.7L154.0 183.0L155.4 175.4L156.7 167.1L158.1 158.1L159.5 148.8L160.8 139.3L162.2 129.8L163.5 120.6L164.9 111.9L166.3 104.0L167.6 97.0L169.0 91.2L170.4 86.7L171.7 83.6L173.1 82.1L174.5 82.3L175.8 84.0L177.2 87.2L178.5 91.9L179.9 97.9L181.3 105.1L182.6 113.1L184.0 121.9L185.4 131.2L186.7 140.6L188.1 150.1L189.5 159.4L190.8 168.3L192.2 176.6L193.5 184.0L194.9 190.6L196.3 196.1L197.6 200.5L199.0 203.6L200.4 205.4L201.7 206.0L203.1 205.2L204.5 203.1L205.8 199.8L207.2 195.2L208.5 189.6L209.9 182.8L211.3 175.2L212.6 166.8L214.0 157.9L215.4 148.5L216.7 139.0L218.1 129.6L219.5 120.4L220.8 111.7L222.2 103.8L223.5 96.8L224.9 91.0L226.3 86.6L227.6 83.6L229.0 82.1L230.4 82.3L231.7 84.0L233.1 87.3L234.5 92.1L235.8 98.1L237.2 105.3L238.5 113.4L239.9 122.2L241.3 131.4L242.6 140.9L244.0 150.4L245.4 159.7L246.7 168.5L248.1 176.8L249.5 184.2L250.8 190.8L252.2 196.2L253.5 200.6L254.9 203.7L256.3 205.5L257.6 206.0L259.0 205.2L260.4 203.1L261.7 199.7L263.1 195.1L264.5 189.4L265.8 182.6L267.2 175.0L268.5 166.6L269.9 157.6L271.3 148.3L272.6 138.8L274.0 129.3L275.4 120.1L276.7 111.5L278.1 103.6L279.5 96.6L280.8 90.9L282.2 86.5L283.5 83.5L284.9 82.1L286.3 82.3L287.6 84.1L289.0 87.4L290.4 92.2L291.7 98.3L293.1 105.5L294.5 113.6L295.8 122.4L297.2 131.7L298.5 141.2L299.9 150.7L301.3 160.0L302.6 168.8L304.0 177.0L305.4 184.4L306.7 190.9L308.1 196.4L309.5 200.7L310.8 203.7L312.2 205.5L313.5 206.0L314.9 205.1L316.3 203.0L317.6 199.6L319.0 195.0L320.4 189.2L321.7 182.4L323.1 174.8L324.5 166.3L325.8 157.4L327.2 148.0L328.5 138.5L329.9 129.0L331.3 119.9L332.6 111.2L334.0 103.4" fill="none" stroke="#D63B3B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 82.0L35.4 82.7L36.7 84.6L38.1 87.9L39.5 92.3L40.8 97.9L42.2 104.6L43.5 112.1L44.9 120.4L46.3 129.4L47.6 138.7L49.0 148.2L50.4 157.7L51.7 166.9L53.1 175.6L54.5 183.6L55.8 190.7L57.2 196.5L58.5 201.1L59.9 204.2L61.3 205.8L62.6 205.8L64.0 204.2L65.4 201.0L66.7 196.4L68.1 190.4L69.5 183.4L70.8 175.3L72.2 166.6L73.5 157.4L74.9 147.9L76.3 138.4L77.6 129.1L79.0 120.2L80.4 111.9L81.7 104.3L83.1 97.7L84.5 92.2L85.8 87.7L87.2 84.5L88.5 82.6L89.9 82.0L91.3 82.7L92.6 84.7L94.0 88.0L95.4 92.5L96.7 98.1L98.1 104.8L99.5 112.4L100.8 120.7L102.2 129.6L103.5 138.9L104.9 148.5L106.3 157.9L107.6 167.1L109.0 175.8L110.4 183.8L111.7 190.8L113.1 196.7L114.5 201.2L115.8 204.3L117.2 205.8L118.5 205.8L119.9 204.1L121.3 200.9L122.6 196.2L124.0 190.2L125.4 183.1L126.7 175.1L128.1 166.3L129.5 157.1L130.8 147.6L132.2 138.1L133.5 128.8L134.9 119.9L136.3 111.6L137.6 104.1L139.0 97.6L140.4 92.0L141.7 87.6L143.1 84.5L144.5 82.6L145.8 82.0L147.2 82.7L148.5 84.8L149.9 88.1L151.3 92.6L152.6 98.3L154.0 105.0L155.4 112.6L156.7 120.9L158.1 129.9L159.5 139.2L160.8 148.7L162.2 158.2L163.5 167.4L164.9 176.1L166.3 184.0L167.6 191.0L169.0 196.8L170.4 201.3L171.7 204.4L173.1 205.9L174.5 205.7L175.8 204.0L177.2 200.8L178.5 196.1L179.9 190.1L181.3 182.9L182.6 174.9L184.0 166.1L185.4 156.8L186.7 147.3L188.1 137.8L189.5 128.5L190.8 119.7L192.2 111.4L193.5 103.9L194.9 97.4L196.3 91.9L197.6 87.5L199.0 84.4L200.4 82.5L201.7 82.0L203.1 82.8L204.5 84.9L205.8 88.2L207.2 92.8L208.5 98.5L209.9 105.2L211.3 112.8L212.6 121.2L214.0 130.1L215.4 139.5L216.7 149.0L218.1 158.5L219.5 167.7L220.8 176.3L222.2 184.2L223.5 191.2L224.9 197.0L226.3 201.4L227.6 204.4L229.0 205.9L230.4 205.7L231.7 204.0L233.1 200.7L234.5 195.9L235.8 189.9L237.2 182.7L238.5 174.6L239.9 165.8L241.3 156.6L242.6 147.1L244.0 137.6L245.4 128.3L246.7 119.4L248.1 111.2L249.5 103.7L250.8 97.2L252.2 91.7L253.5 87.4L254.9 84.3L256.3 82.5L257.6 82.0L259.0 82.8L260.4 84.9L261.7 88.3L263.1 92.9L264.5 98.6L265.8 105.4L267.2 113.0L268.5 121.4L269.9 130.4L271.3 139.7L272.6 149.3L274.0 158.7L275.4 167.9L276.7 176.6L278.1 184.5L279.5 191.4L280.8 197.1L282.2 201.6L283.5 204.5L284.9 205.9L286.3 205.7L287.6 203.9L289.0 200.5L290.4 195.8L291.7 189.7L293.1 182.5L294.5 174.4L295.8 165.6L297.2 156.3L298.5 146.8L299.9 137.3L301.3 128.0L302.6 119.2L304.0 111.0L305.4 103.5L306.7 97.0L308.1 91.6L309.5 87.3L310.8 84.3L312.2 82.5L313.5 82.0L314.9 82.9L316.3 85.0L317.6 88.4L319.0 93.1L320.4 98.8L321.7 105.6L323.1 113.3L324.5 121.7L325.8 130.7L327.2 140.0L328.5 149.5L329.9 159.0L331.3 168.2L332.6 176.8L334.0 184.7" fill="none" stroke="#1F78C8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 82.0L35.4 82.0L36.7 82.0L38.1 82.0L39.5 82.0L40.8 82.0L42.2 82.0L43.5 82.0L44.9 82.0L46.3 82.0L47.6 82.0L49.0 82.0L50.4 82.0L51.7 82.0L53.1 82.0L54.5 82.0L55.8 82.0L57.2 82.0L58.5 82.0L59.9 82.0L61.3 82.0L62.6 82.0L64.0 82.0L65.4 82.0L66.7 82.0L68.1 82.0L69.5 82.0L70.8 82.0L72.2 82.0L73.5 82.0L74.9 82.0L76.3 82.0L77.6 82.0L79.0 82.0L80.4 82.0L81.7 82.0L83.1 82.0L84.5 82.0L85.8 82.0L87.2 82.0L88.5 82.0L89.9 82.0L91.3 82.0L92.6 82.0L94.0 82.0L95.4 82.0L96.7 82.0L98.1 82.0L99.5 82.0L100.8 82.0L102.2 82.0L103.5 82.0L104.9 82.0L106.3 82.0L107.6 82.0L109.0 82.0L110.4 82.0L111.7 82.0L113.1 82.0L114.5 82.0L115.8 82.0L117.2 82.0L118.5 82.0L119.9 82.0L121.3 82.0L122.6 82.0L124.0 82.0L125.4 82.0L126.7 82.0L128.1 82.0L129.5 82.0L130.8 82.0L132.2 82.0L133.5 82.0L134.9 82.0L136.3 82.0L137.6 82.0L139.0 82.0L140.4 82.0L141.7 82.0L143.1 82.0L144.5 82.0L145.8 82.0L147.2 82.0L148.5 82.0L149.9 82.0L151.3 82.0L152.6 82.0L154.0 82.0L155.4 82.0L156.7 82.0L158.1 82.0L159.5 82.0L160.8 82.0L162.2 82.0L163.5 82.0L164.9 82.0L166.3 82.0L167.6 82.0L169.0 82.0L170.4 82.0L171.7 82.0L173.1 82.0L174.5 82.0L175.8 82.0L177.2 82.0L178.5 82.0L179.9 82.0L181.3 82.0L182.6 82.0L184.0 82.0L185.4 82.0L186.7 82.0L188.1 82.0L189.5 82.0L190.8 82.0L192.2 82.0L193.5 82.0L194.9 82.0L196.3 82.0L197.6 82.0L199.0 82.0L200.4 82.0L201.7 82.0L203.1 82.0L204.5 82.0L205.8 82.0L207.2 82.0L208.5 82.0L209.9 82.0L211.3 82.0L212.6 82.0L214.0 82.0L215.4 82.0L216.7 82.0L218.1 82.0L219.5 82.0L220.8 82.0L222.2 82.0L223.5 82.0L224.9 82.0L226.3 82.0L227.6 82.0L229.0 82.0L230.4 82.0L231.7 82.0L233.1 82.0L234.5 82.0L235.8 82.0L237.2 82.0L238.5 82.0L239.9 82.0L241.3 82.0L242.6 82.0L244.0 82.0L245.4 82.0L246.7 82.0L248.1 82.0L249.5 82.0L250.8 82.0L252.2 82.0L253.5 82.0L254.9 82.0L256.3 82.0L257.6 82.0L259.0 82.0L260.4 82.0L261.7 82.0L263.1 82.0L264.5 82.0L265.8 82.0L267.2 82.0L268.5 82.0L269.9 82.0L271.3 82.0L272.6 82.0L274.0 82.0L275.4 82.0L276.7 82.0L278.1 82.0L279.5 82.0L280.8 82.0L282.2 82.0L283.5 82.0L284.9 82.0L286.3 82.0L287.6 82.0L289.0 82.0L290.4 82.0L291.7 82.0L293.1 82.0L294.5 82.0L295.8 82.0L297.2 82.0L298.5 82.0L299.9 82.0L301.3 82.0L302.6 82.0L304.0 82.0L305.4 82.0L306.7 82.0L308.1 82.0L309.5 82.0L310.8 82.0L312.2 82.0L313.5 82.0L314.9 82.0L316.3 82.0L317.6 82.0L319.0 82.0L320.4 82.0L321.7 82.0L323.1 82.0L324.5 82.0L325.8 82.0L327.2 82.0L328.5 82.0L329.9 82.0L331.3 82.0L332.6 82.0L334.0 82.0" fill="none" stroke="#4C8A1F" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 206.0L34.0 66.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M34.0 60.0L38.2 68.4L29.8 68.4Z" fill="#94A3B8"/><path d="M34.0 206.0L341.3 206.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M348.0 206.0L339.6 210.2L339.6 201.8Z" fill="#94A3B8"/><text x="344" y="226" font-size="17" fill="#64748B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">t</text><text x="56.0" y="232.0" font-size="19.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.6">c</tspan></text><text x="100.0" y="232.0" font-size="19.0" fill="#1F78C8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.6">pp</tspan></text><text x="148.0" y="232.0" font-size="19.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.6">m</tspan></text><rect x="385" y="4" width="371" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="570.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">avec frottement</text><path d="M415.0 82.0L416.4 82.0L417.7 82.0L419.1 82.1L420.5 82.2L421.8 82.5L423.2 82.8L424.5 83.2L425.9 83.8L427.3 84.5L428.6 85.3L430.0 86.3L431.4 87.4L432.7 88.7L434.1 90.1L435.5 91.6L436.8 93.2L438.2 94.9L439.5 96.6L440.9 98.4L442.3 100.2L443.6 102.1L445.0 103.9L446.4 105.6L447.7 107.3L449.1 108.9L450.5 110.3L451.8 111.7L453.2 113.0L454.5 114.1L455.9 115.0L457.3 115.9L458.6 116.5L460.0 117.1L461.4 117.6L462.7 117.9L464.1 118.1L465.5 118.3L466.8 118.4L468.2 118.4L469.5 118.5L470.9 118.5L472.3 118.5L473.6 118.5L475.0 118.6L476.4 118.7L477.7 118.9L479.1 119.1L480.5 119.5L481.8 119.9L483.2 120.4L484.5 121.1L485.9 121.8L487.3 122.7L488.6 123.6L490.0 124.6L491.4 125.8L492.7 126.9L494.1 128.2L495.5 129.4L496.8 130.7L498.2 132.0L499.5 133.3L500.9 134.5L502.3 135.7L503.6 136.9L505.0 138.0L506.4 139.0L507.7 139.9L509.1 140.7L510.5 141.4L511.8 142.0L513.2 142.6L514.5 143.0L515.9 143.3L517.3 143.6L518.6 143.8L520.0 143.9L521.4 144.0L522.7 144.0L524.1 144.1L525.5 144.1L526.8 144.1L528.2 144.1L529.5 144.1L530.9 144.2L532.3 144.3L533.6 144.5L535.0 144.7L536.4 145.0L537.7 145.4L539.1 145.9L540.5 146.4L541.8 147.0L543.2 147.7L544.5 148.4L545.9 149.2L547.3 150.0L548.6 150.9L550.0 151.8L551.4 152.7L552.7 153.6L554.1 154.5L555.5 155.4L556.8 156.2L558.2 157.0L559.5 157.8L560.9 158.5L562.3 159.2L563.6 159.7L565.0 160.3L566.4 160.7L567.7 161.1L569.1 161.4L570.5 161.6L571.8 161.8L573.2 161.9L574.5 162.0L575.9 162.1L577.3 162.1L578.6 162.1L580.0 162.1L581.4 162.1L582.7 162.1L584.1 162.2L585.5 162.2L586.8 162.3L588.2 162.4L589.5 162.6L590.9 162.9L592.3 163.1L593.6 163.5L595.0 163.9L596.4 164.3L597.7 164.8L599.1 165.3L600.5 165.9L601.8 166.5L603.2 167.1L604.5 167.7L605.9 168.4L607.3 169.0L608.6 169.6L610.0 170.3L611.4 170.9L612.7 171.4L614.1 172.0L615.5 172.5L616.8 172.9L618.2 173.3L619.5 173.7L620.9 174.0L622.3 174.2L623.6 174.4L625.0 174.6L626.4 174.7L627.7 174.8L629.1 174.8L630.5 174.8L631.8 174.9L633.2 174.9L634.5 174.9L635.9 174.9L637.3 174.9L638.6 174.9L640.0 175.0L641.4 175.0L642.7 175.2L644.1 175.3L645.5 175.5L646.8 175.7L648.2 175.9L649.5 176.2L650.9 176.6L652.3 176.9L653.6 177.3L655.0 177.7L656.4 178.1L657.7 178.6L659.1 179.0L660.5 179.5L661.8 180.0L663.2 180.4L664.5 180.8L665.9 181.3L667.3 181.7L668.6 182.0L670.0 182.4L671.4 182.7L672.7 182.9L674.1 183.1L675.5 183.3L676.8 183.5L678.2 183.6L679.5 183.7L680.9 183.8L682.3 183.9L683.6 183.9L685.0 183.9L686.4 183.9L687.7 183.9L689.1 183.9L690.5 183.9L691.8 183.9L693.2 184.0L694.5 184.0L695.9 184.1L697.3 184.2L698.6 184.3L700.0 184.4L701.4 184.6L702.7 184.8L704.1 185.0L705.5 185.2L706.8 185.5L708.2 185.8L709.5 186.1L710.9 186.4L712.3 186.7L713.6 187.1L715.0 187.4L715.0 82.0H415.0Z" fill="#F3B98C" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round" opacity=".4"/><path d="M415.0 82.0L715.0 82.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M415.0 206.0L416.4 205.3L417.7 203.4L419.1 200.3L420.5 196.0L421.8 190.8L423.2 184.6L424.5 177.7L425.9 170.1L427.3 162.2L428.6 154.0L430.0 145.8L431.4 137.8L432.7 130.1L434.1 123.0L435.5 116.6L436.8 111.2L438.2 106.8L439.5 103.7L440.9 101.8L442.3 101.3L443.6 102.1L445.0 104.2L446.4 107.6L447.7 112.2L449.1 117.7L450.5 124.1L451.8 131.2L453.2 138.8L454.5 146.7L455.9 154.6L457.3 162.5L458.6 170.1L460.0 177.3L461.4 183.8L462.7 189.7L464.1 194.8L465.5 199.0L466.8 202.2L468.2 204.5L469.5 205.7L470.9 206.0L472.3 205.2L473.6 203.5L475.0 201.0L476.4 197.6L477.7 193.5L479.1 188.8L480.5 183.5L481.8 178.0L483.2 172.1L484.5 166.2L485.9 160.4L487.3 154.7L488.6 149.5L490.0 144.7L491.4 140.5L492.7 137.1L494.1 134.5L495.5 132.8L496.8 132.0L498.2 132.2L499.5 133.3L500.9 135.4L502.3 138.2L503.6 141.9L505.0 146.2L506.4 151.0L507.7 156.3L509.1 161.8L510.5 167.5L511.8 173.1L513.2 178.6L514.5 183.9L515.9 188.8L517.3 193.2L518.6 197.0L520.0 200.2L521.4 202.8L522.7 204.6L524.1 205.7L525.5 206.0L526.8 205.6L528.2 204.5L529.5 202.8L530.9 200.4L532.3 197.5L533.6 194.2L535.0 190.4L536.4 186.4L537.7 182.3L539.1 178.0L540.5 173.9L541.8 169.8L543.2 166.0L544.5 162.6L545.9 159.7L547.3 157.2L548.6 155.4L550.0 154.2L551.4 153.6L552.7 153.7L554.1 154.5L555.5 156.0L556.8 158.0L558.2 160.6L559.5 163.6L560.9 167.1L562.3 170.8L563.6 174.7L565.0 178.7L566.4 182.8L567.7 186.7L569.1 190.4L570.5 193.9L571.8 197.1L573.2 199.8L574.5 202.1L575.9 203.8L577.3 205.1L578.6 205.8L580.0 206.0L581.4 205.6L582.7 204.8L584.1 203.5L585.5 201.7L586.8 199.5L588.2 197.1L589.5 194.4L590.9 191.5L592.3 188.5L593.6 185.4L595.0 182.5L596.4 179.6L597.7 177.0L599.1 174.7L600.5 172.6L601.8 171.0L603.2 169.8L604.5 169.1L605.9 168.8L607.3 169.0L608.6 169.7L610.0 170.9L611.4 172.4L612.7 174.4L614.1 176.6L615.5 179.1L616.8 181.8L618.2 184.6L619.5 187.5L620.9 190.3L622.3 193.1L623.6 195.7L625.0 198.1L626.4 200.3L627.7 202.1L629.1 203.7L630.5 204.8L631.8 205.6L633.2 206.0L634.5 205.9L635.9 205.6L637.3 204.8L638.6 203.7L640.0 202.4L641.4 200.7L642.7 198.9L644.1 196.9L645.5 194.8L646.8 192.6L648.2 190.5L649.5 188.4L650.9 186.4L652.3 184.6L653.6 183.1L655.0 181.8L656.4 180.7L657.7 180.0L659.1 179.7L660.5 179.7L661.8 180.0L663.2 180.6L664.5 181.6L665.9 182.8L667.3 184.3L668.6 185.9L670.0 187.8L671.4 189.8L672.7 191.8L674.1 193.8L675.5 195.8L676.8 197.8L678.2 199.6L679.5 201.2L680.9 202.6L682.3 203.8L683.6 204.8L685.0 205.5L686.4 205.9L687.7 206.0L689.1 205.8L690.5 205.4L691.8 204.8L693.2 203.9L694.5 202.8L695.9 201.5L697.3 200.1L698.6 198.7L700.0 197.1L701.4 195.6L702.7 194.1L704.1 192.7L705.5 191.3L706.8 190.2L708.2 189.1L709.5 188.3L710.9 187.7L712.3 187.4L713.6 187.3L715.0 187.4" fill="none" stroke="#D63B3B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M415.0 82.0L416.4 82.7L417.7 84.6L419.1 87.8L420.5 92.2L421.8 97.7L423.2 104.2L424.5 111.6L425.9 119.6L427.3 128.3L428.6 137.3L430.0 146.5L431.4 155.6L432.7 164.6L434.1 173.1L435.5 180.9L436.8 188.0L438.2 194.0L439.5 198.9L440.9 202.6L442.3 205.0L443.6 206.0L445.0 205.6L446.4 204.0L447.7 201.1L449.1 197.1L450.5 192.2L451.8 186.5L453.2 180.2L454.5 173.4L455.9 166.4L457.3 159.4L458.6 152.5L460.0 145.9L461.4 139.7L462.7 134.2L464.1 129.3L465.5 125.3L466.8 122.2L468.2 120.0L469.5 118.7L470.9 118.5L472.3 119.2L473.6 121.0L475.0 123.6L476.4 127.1L477.7 131.4L479.1 136.4L480.5 141.9L481.8 147.9L483.2 154.3L484.5 160.9L485.9 167.5L487.3 173.9L488.6 180.2L490.0 186.0L491.4 191.2L492.7 195.8L494.1 199.7L495.5 202.6L496.8 204.7L498.2 205.8L499.5 205.9L500.9 205.2L502.3 203.5L503.6 201.0L505.0 197.8L506.4 193.9L507.7 189.6L509.1 184.9L510.5 179.9L511.8 174.9L513.2 169.9L514.5 165.1L515.9 160.6L517.3 156.4L518.6 152.8L520.0 149.7L521.4 147.2L522.7 145.5L524.1 144.4L525.5 144.1L526.8 144.5L528.2 145.6L529.5 147.4L530.9 149.8L532.3 152.8L533.6 156.3L535.0 160.3L536.4 164.6L537.7 169.2L539.1 173.8L540.5 178.5L541.8 183.2L543.2 187.6L544.5 191.8L545.9 195.5L547.3 198.8L548.6 201.5L550.0 203.6L551.4 205.1L552.7 205.9L554.1 206.0L555.5 205.4L556.8 204.2L558.2 202.5L559.5 200.2L560.9 197.4L562.3 194.4L563.6 191.0L565.0 187.5L566.4 183.9L567.7 180.4L569.1 176.9L570.5 173.7L571.8 170.7L573.2 168.1L574.5 166.0L575.9 164.2L577.3 163.0L578.6 162.3L580.0 162.1L581.4 162.5L582.7 163.3L584.1 164.7L585.5 166.5L586.8 168.8L588.2 171.4L589.5 174.3L590.9 177.4L592.3 180.7L593.6 184.0L595.0 187.4L596.4 190.6L597.7 193.8L599.1 196.6L600.5 199.2L601.8 201.4L603.2 203.3L604.5 204.6L605.9 205.5L607.3 206.0L608.6 205.9L610.0 205.4L611.4 204.4L612.7 203.1L614.1 201.4L615.5 199.4L616.8 197.1L618.2 194.7L619.5 192.2L620.9 189.6L622.3 187.1L623.6 184.7L625.0 182.4L626.4 180.4L627.7 178.6L629.1 177.2L630.5 176.0L631.8 175.3L633.2 174.9L634.5 174.9L635.9 175.3L637.3 176.1L638.6 177.2L640.0 178.6L641.4 180.3L642.7 182.3L644.1 184.4L645.5 186.7L646.8 189.1L648.2 191.5L649.5 193.8L650.9 196.1L652.3 198.3L653.6 200.2L655.0 201.9L656.4 203.4L657.7 204.5L659.1 205.4L660.5 205.9L661.8 206.0L663.2 205.8L664.5 205.3L665.9 204.5L667.3 203.4L668.6 202.1L670.0 200.6L671.4 198.9L672.7 197.1L674.1 195.3L675.5 193.5L676.8 191.7L678.2 190.1L679.5 188.5L680.9 187.2L682.3 186.0L683.6 185.1L685.0 184.4L686.4 184.0L687.7 183.9L689.1 184.1L690.5 184.5L691.8 185.2L693.2 186.1L694.5 187.2L695.9 188.5L697.3 190.0L698.6 191.6L700.0 193.3L701.4 195.0L702.7 196.7L704.1 198.3L705.5 199.9L706.8 201.4L708.2 202.7L709.5 203.8L710.9 204.7L712.3 205.3L713.6 205.8L715.0 206.0" fill="none" stroke="#1F78C8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M415.0 82.0L416.4 82.0L417.7 82.0L419.1 82.1L420.5 82.2L421.8 82.5L423.2 82.8L424.5 83.2L425.9 83.8L427.3 84.5L428.6 85.3L430.0 86.3L431.4 87.4L432.7 88.7L434.1 90.1L435.5 91.6L436.8 93.2L438.2 94.9L439.5 96.6L440.9 98.4L442.3 100.2L443.6 102.1L445.0 103.9L446.4 105.6L447.7 107.3L449.1 108.9L450.5 110.3L451.8 111.7L453.2 113.0L454.5 114.1L455.9 115.0L457.3 115.9L458.6 116.5L460.0 117.1L461.4 117.6L462.7 117.9L464.1 118.1L465.5 118.3L466.8 118.4L468.2 118.4L469.5 118.5L470.9 118.5L472.3 118.5L473.6 118.5L475.0 118.6L476.4 118.7L477.7 118.9L479.1 119.1L480.5 119.5L481.8 119.9L483.2 120.4L484.5 121.1L485.9 121.8L487.3 122.7L488.6 123.6L490.0 124.6L491.4 125.8L492.7 126.9L494.1 128.2L495.5 129.4L496.8 130.7L498.2 132.0L499.5 133.3L500.9 134.5L502.3 135.7L503.6 136.9L505.0 138.0L506.4 139.0L507.7 139.9L509.1 140.7L510.5 141.4L511.8 142.0L513.2 142.6L514.5 143.0L515.9 143.3L517.3 143.6L518.6 143.8L520.0 143.9L521.4 144.0L522.7 144.0L524.1 144.1L525.5 144.1L526.8 144.1L528.2 144.1L529.5 144.1L530.9 144.2L532.3 144.3L533.6 144.5L535.0 144.7L536.4 145.0L537.7 145.4L539.1 145.9L540.5 146.4L541.8 147.0L543.2 147.7L544.5 148.4L545.9 149.2L547.3 150.0L548.6 150.9L550.0 151.8L551.4 152.7L552.7 153.6L554.1 154.5L555.5 155.4L556.8 156.2L558.2 157.0L559.5 157.8L560.9 158.5L562.3 159.2L563.6 159.7L565.0 160.3L566.4 160.7L567.7 161.1L569.1 161.4L570.5 161.6L571.8 161.8L573.2 161.9L574.5 162.0L575.9 162.1L577.3 162.1L578.6 162.1L580.0 162.1L581.4 162.1L582.7 162.1L584.1 162.2L585.5 162.2L586.8 162.3L588.2 162.4L589.5 162.6L590.9 162.9L592.3 163.1L593.6 163.5L595.0 163.9L596.4 164.3L597.7 164.8L599.1 165.3L600.5 165.9L601.8 166.5L603.2 167.1L604.5 167.7L605.9 168.4L607.3 169.0L608.6 169.6L610.0 170.3L611.4 170.9L612.7 171.4L614.1 172.0L615.5 172.5L616.8 172.9L618.2 173.3L619.5 173.7L620.9 174.0L622.3 174.2L623.6 174.4L625.0 174.6L626.4 174.7L627.7 174.8L629.1 174.8L630.5 174.8L631.8 174.9L633.2 174.9L634.5 174.9L635.9 174.9L637.3 174.9L638.6 174.9L640.0 175.0L641.4 175.0L642.7 175.2L644.1 175.3L645.5 175.5L646.8 175.7L648.2 175.9L649.5 176.2L650.9 176.6L652.3 176.9L653.6 177.3L655.0 177.7L656.4 178.1L657.7 178.6L659.1 179.0L660.5 179.5L661.8 180.0L663.2 180.4L664.5 180.8L665.9 181.3L667.3 181.7L668.6 182.0L670.0 182.4L671.4 182.7L672.7 182.9L674.1 183.1L675.5 183.3L676.8 183.5L678.2 183.6L679.5 183.7L680.9 183.8L682.3 183.9L683.6 183.9L685.0 183.9L686.4 183.9L687.7 183.9L689.1 183.9L690.5 183.9L691.8 183.9L693.2 184.0L694.5 184.0L695.9 184.1L697.3 184.2L698.6 184.3L700.0 184.4L701.4 184.6L702.7 184.8L704.1 185.0L705.5 185.2L706.8 185.5L708.2 185.8L709.5 186.1L710.9 186.4L712.3 186.7L713.6 187.1L715.0 187.4" fill="none" stroke="#4C8A1F" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M415.0 206.0L415.0 66.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M415.0 60.0L419.2 68.4L410.8 68.4Z" fill="#94A3B8"/><path d="M415.0 206.0L722.3 206.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M729.0 206.0L720.6 210.2L720.6 201.8Z" fill="#94A3B8"/><text x="725" y="226" font-size="17" fill="#64748B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">t</text><text x="437.0" y="232.0" font-size="19.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.6">c</tspan></text><text x="481.0" y="232.0" font-size="19.0" fill="#1F78C8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.6">pp</tspan></text><text x="529.0" y="232.0" font-size="19.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.6">m</tspan></text><text x="625.0" y="108.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">chaleur</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Variation d'énergie mécanique</p>
<p>La variation d'énergie mécanique entre A et B est égale à la somme des travaux des forces <span class="imp nt-hole">non conservatives</span>&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\Delta E_m = E_{m,B} - E_{m,A} = \sum W_{AB}\!\left(\vec{F}_{nc}\right)$</p>
<ul class="nt-facts">
<li>un frottement fait <span class="imp nt-hole">diminuer</span> $E_m$&nbsp;: l'énergie est <b>dissipée</b> en chaleur&nbsp;;</li>
<li>un moteur, ou une main qui pousse, la fait <span class="imp nt-hole">augmenter</span>.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 220" role="img" aria-label="L’énergie mécanique de départ se retrouve à l’arrivée, moins ce que le frottement a transformé en chaleur" font-family="system-ui, sans-serif"><path d="M20.0 186.0L740.0 186.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="90.0" y="151.0" width="80.0" height="35.0" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="90.0" y="46.0" width="80.0" height="105.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="90.0" y="46.0" width="80.0" height="140.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="130.0" y="210.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">en A</text><rect x="430.0" y="109.0" width="80.0" height="77.0" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="430.0" y="81.0" width="80.0" height="28.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="430.0" y="46.0" width="80.0" height="35.0" rx="0" fill="#F3B98C" stroke="none" stroke-width="1"/><rect x="430.0" y="46.0" width="80.0" height="140.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="470.0" y="210.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">en B</text><text x="130.0" y="174.0" font-size="18.0" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.3">c</tspan></text><text x="130.0" y="104.0" font-size="18.0" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.3">pp</tspan></text><text x="470.0" y="154.0" font-size="18.0" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.3">c</tspan></text><text x="470.0" y="101.0" font-size="18.0" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.3">pp</tspan></text><path d="M264.0 110.0L365.8 110.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M374.0 110.0L363.8 115.1L363.8 104.9Z" fill="#64748B"/><path d="M178 46q10 0 10 8V108.0q0 8 8 8q-8 0 -8 8V178q0 8 -10 8" fill="none" stroke="#4C8A1F" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><text x="214.0" y="122.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.8">mA</tspan></text><path d="M518 81q10 0 10 8V125.5q0 8 8 8q-8 0 -8 8V178q0 8 -10 8" fill="none" stroke="#4C8A1F" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><text x="556.0" y="140.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">E<tspan font-size="68%" dy="4.8">mB</tspan></text><path d="M518 46q10 0 10 8V54.5q0 8 8 8q-8 0 -8 8V71q0 8 -10 8" fill="none" stroke="#C2590A" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><text x="542.0" y="68.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="600">chaleur : − W(f)</text></svg>

<p>C'est aussi un moyen de mesure. Un frottement se voit mal, mais deux vitesses et deux altitudes suffisent pour calculer son travail.</p>

<div class="nt-lab" id="lab-rebond">
<p class="nt-tag"><i class="fa-solid fa-volleyball"></i>Animation</p>
<p class="nt-lab-title">Où l'énergie s'en va</p>
<div class="le-w"></div>
</div>

### Mesurer avec un téléphone {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 292" role="img" aria-label="Montage : pendule devant un ruban gradué, téléphone fixe à la hauteur du point le plus bas" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="284" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M30.0 262.0L480.0 262.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><rect x="196.0" y="250.0" width="120.0" height="12.0" rx="3" fill="#A3AFBD" stroke="#475569" stroke-width="1.1"/><path d="M256.0 250.0L256.0 30.0" stroke="#A3AFBD" stroke-width="5.2" stroke-linecap="round" fill="none"/><path d="M256.0 34.0L330.0 34.0" stroke="#A3AFBD" stroke-width="4.4" stroke-linecap="round" fill="none"/><path d="M326.0 36.0L326.0 226.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M326.0 36.0L264.4 205.1" stroke="#1E293B" stroke-width="1.6500000000000001" stroke-linecap="round" fill="none"/><path d="M326.0 36.0L326.0 216.0" stroke="#1E293B" stroke-width="0.8800000000000001" stroke-linecap="round" fill="none"/><circle cx="326.0" cy="216.0" r="11" fill="none" stroke="#64748B" stroke-width="1.1"/><circle cx="264.4" cy="205.1" r="11" fill="#FBBF24" stroke="#475569" stroke-width="1.4300000000000002"/><rect x="400.0" y="40.0" width="20.0" height="206.0" rx="2" fill="#fff" stroke="#475569" stroke-width="1.1"/><path d="M400.0 50.0L416.0 50.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 69.0L412.0 69.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 88.0L416.0 88.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 107.0L412.0 107.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 126.0L416.0 126.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 145.0L412.0 145.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 164.0L416.0 164.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 183.0L412.0 183.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 202.0L416.0 202.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 221.0L412.0 221.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M400.0 240.0L416.0 240.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="430.0" y="74.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">ruban gradué,</text><text x="430.0" y="92.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">dans le plan du mouvement</text><text x="40.0" y="70.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">fil de 1,0 m</text><path d="M134.0 66.0L286.0 120.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="40.0" y="206.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">petit objet dense</text><path d="M170.0 202.0L250.0 205.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><rect x="640.0" y="176.0" width="28.0" height="56.0" rx="5" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="640.0" cy="192.0" r="4" fill="#FBBF24" stroke="#475569" stroke-width="1"/><path d="M654.0 232.0L630.0 262.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M654.0 232.0L678.0 262.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M600.0 262.0L730.0 262.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M632 192L436 150M632 192L436 236" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><text x="650.0" y="150.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">téléphone fixe</text><text x="650.0" y="166.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400"></text></svg>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: suivre l'énergie mécanique d'un pendule</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Fixer le téléphone sur un support, face au plan des oscillations</span>.</p>
<p class="nt-ece">Appareil horizontal, à la hauteur du point le plus bas et à deux mètres au moins, pour limiter les déformations.</p></li>
<li><p><span class="nt-must">Placer une règle ou un ruban gradué dans le plan du mouvement</span>.</p>
<p class="nt-ece">L'étalon doit être à la même distance de l'objectif que la boule, sinon toutes les longueurs sont fausses.</p></li>
<li><p><span class="nt-must">Filmer en lâchant la boule sans vitesse initiale</span>.</p>
<p class="nt-ece">Écarter le fil tendu, de 15° à 20°. Démarrer la vidéo avant de lâcher.</p></li>
<li><p><span class="nt-must">Étalonner l'image et placer l'origine du repère au point le plus bas</span>.</p>
<p class="nt-ece">L'axe des <i>z</i> est vertical, orienté vers le haut.</p></li>
<li><p><span class="nt-must">Pointer le centre de la boule, image par image</span>.</p>
<p class="nt-ece">Toujours viser le même point de la boule. Agrandir l'image.</p></li>
<li><p><span class="nt-must">Calculer <i>v</i>, puis <i>E</i><sub>c</sub>, <i>E</i><sub>pp</sub> et <i>E</i><sub>m</sub>, et les tracer en fonction du temps</span>.</p>
<p class="nt-ece">Au plus haut, <i>v</i>&nbsp;=&nbsp;0&nbsp;: <i>E</i><sub>m</sub>&nbsp;=&nbsp;<i>mgh</i>. Comparer deux sommets successifs donne l'énergie dissipée.</p></li>
</ol>
</div>

<p>Voici le même traitement pour le rebond d'une balle de tennis, en Python. Cherchez la marche sur la courbe verte.</p>

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt

m = 0.058     # masse de la balle (kg)
g = 9.8       # intensité de la pesanteur (N/kg)
Dt = 0.04     # durée entre deux images (s)

# Exemple de relevé : altitude de la balle (m), à remplacer par votre pointage
z = [1.5, 1.495, 1.467, 1.431, 1.374, 1.303, 1.222, 1.116, 0.998,
     0.866, 0.718, 0.551, 0.372, 0.173, 0.026, 0.176, 0.309, 0.428,
     0.531, 0.621, 0.693, 0.749, 0.791, 0.813, 0.825, 0.819]

t, Ec, Epp, Em = [], [], [], []
for i in range(1, len(z) - 1):
    v = (z[i+1] - z[i-1]) / (2 * Dt)     # vitesse à l'instant i
    t.append(i * Dt)
    Ec.append(0.5 * m * v**2)
    Epp.append(m * g * z[i])
    Em.append(Ec[-1] + Epp[-1])

plt.plot(t, Ec, 'r.-', label="Ec")
plt.plot(t, Epp, 'b.-', label="Epp")
plt.plot(t, Em, 'g.-', label="Em")
plt.xlabel("t (s)")
plt.ylabel("énergie (J)")
plt.legend()
plt.show()
{{< /runpython >}}

<p class="nt-note">Au moment du choc, la courbe verte plonge vers zéro. Ce creux n'est pas réel&nbsp;: la vitesse est calculée entre une image où la balle descend et une image où elle remonte, et les deux se compensent. Seuls les paliers, avant et après, ont un sens.</p>

<div class="nt-lab nt-quizlab" id="tr-meca">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Énergie potentielle, énergie mécanique</p>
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

## Exercices {.nt-h2}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: attraper un homme-canon</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 220" role="img" aria-label="Un homme-canon de 50 kg arrive à 10 m/s et se fait arrêter en un mètre" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="212" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M24.0 180.0L736.0 180.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M60 150L170 118L178 148L74 180Z" fill="#CBD5E1" stroke="#475569" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="84.0" cy="168.0" r="16" fill="#475569" stroke="#fff" stroke-width="2"/><g transform="translate(330 104) rotate(90)"><g transform="translate(0 26) scale(1)"><circle cx="0.0" cy="-52.0" r="9" fill="#F2C9A2" stroke="#64748B" stroke-width="1.1"/><path d="M0 -43V-16M0 -16L-9 4M0 -16L9 4M0 -36L-13 -24M0 -36L13 -26" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g></g><path d="M390.0 104.0L454.9 104.0" stroke="#D63B3B" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M466.0 104.0L452.2 110.9L452.2 97.1Z" fill="#D63B3B"/><text x="428.0" y="92.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">10 m/s</text><text x="330.0" y="146.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">50 kg</text><g transform="translate(560 176) scale(1.5)"><circle cx="0.0" cy="-52.0" r="9" fill="#F2C9A2" stroke="#64748B" stroke-width="1.1"/><path d="M0 -43V-16M0 -16L-9 4M0 -16L9 4M0 -36L-13 -24M0 -36L13 -26" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g><g opacity=".35" transform="translate(650 176) scale(1.5)"><circle cx="0.0" cy="-52.0" r="9" fill="#F2C9A2" stroke="#64748B" stroke-width="1.1"/><path d="M0 -43V-16M0 -16L-9 4M0 -16L9 4M0 -36L-13 -24M0 -36L13 -26" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g><path d="M560.0 198.0L641.8 198.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M650.0 198.0L639.8 203.1L639.8 192.9Z" fill="#1E293B"/><text x="662.0" y="204.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">1,0 m</text><path d="M546.0 116.0L499.5 116.0" stroke="#7C5AC2" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M488.0 116.0L502.4 108.8L502.4 123.2Z" fill="#7C5AC2"/><text x="508.0" y="142.0" font-size="21.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M501.7 123.1L511.6 123.1" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M516.8 123.1L510.2 126.4L510.2 119.8Z" fill="#7C5AC2"/></svg>
<p>L'hercule Alexander Zass, dit Samson, rattrapait au vol une personne tirée par un canon. Prenons une masse de $\pu{50 kg}$ et une vitesse horizontale de $\pu{10 m*s-1}$. Il l'arrête en reculant de $\pu{1,0 m}$.</p>
<ol class="le-num">
<li>Calculer l'énergie cinétique à absorber.</li>
<li>En déduire la valeur de la force $\vec{F}$, supposée constante et horizontale. La comparer au poids de la personne.</li>
<li>Que deviendrait cette force s'il s'arrêtait net, en $\pu{10 cm}$&nbsp;?</li>
<li>Quel rapport avec un airbag&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un quart de tonne sur les bras</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$E_c = \dfrac{1}{2} \times 50 \times 10^2 = \pu{2,5E3 J}$.</li>
<li>Le poids ne travaille pas, le déplacement étant horizontal. Le théorème donne $0 - \pu{2,5E3} = -F \times 1{,}0$, donc $F = \pu{2,5E3 N}$. Le poids vaut $50 \times 9{,}8 = \pu{4,9E2 N}$&nbsp;: la force est cinq fois plus grande.</li>
<li>Dix fois moins de distance, dix fois plus de force&nbsp;: $\pu{2,5E4 N}$. Le choc serait dangereux.</li>
<li>L'airbag allonge la distance d'arrêt, donc réduit la force, pour la même énergie à absorber.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: la luge</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Luge sur une pente de 60 m de long et 12 m de dénivelé" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M110 60L650 200H110Z" fill="#F4F8FC" stroke="#64748B" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(330 117.0) rotate(14.5)"><path d="M-44 -6H30Q44 -6 48 -18" fill="none" stroke="#C2590A" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M-30.0 -6.0L-30.0 -14.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M20.0 -6.0L20.0 -14.0" stroke="#475569" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M-38.0 -16.0L34.0 -16.0" stroke="#B98A5A" stroke-width="3.6" stroke-linecap="round" fill="none"/><circle cx="-10.0" cy="-62.0" r="10" fill="#F2C9A2" stroke="#475569" stroke-width="1.1"/><path d="M-12 -52L-16 -20H20L36 -24M-13 -44L14 -30" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-46.0 -22.0L-99.3 -22.0" stroke="#C2590A" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M-110.0 -22.0L-96.7 -28.7L-96.7 -15.3Z" fill="#C2590A"/></g><text x="222.0" y="72.0" font-size="21.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">f</text><path d="M215.7 53.1L225.6 53.1" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M230.8 53.1L224.2 56.4L224.2 49.8Z" fill="#C2590A"/><path d="M84.0 62.0L84.0 190.3" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M84.0 198.0L79.2 188.3L88.8 188.3Z" fill="#1E293B"/><text x="74.0" y="136.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="600">12 m</text><text x="470.0" y="140.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">60 m</text><text x="110.0" y="44.0" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">A</text><text x="668.0" y="206.0" font-size="19" fill="#1E293B" text-anchor="start" font-weight="600">B</text><text x="560.0" y="60.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">m = 50 kg</text><text x="560.0" y="82.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">départ arrêté</text><text x="560.0" y="102.0" font-size="15" fill="#D63B3B" text-anchor="start" font-weight="600">arrivée : 8,0 m/s</text></svg>
<ol class="le-num">
<li>Calculer la vitesse à l'arrivée si les frottements étaient négligeables.</li>
<li>Calculer l'énergie mécanique en A, puis en B, en prenant l'origine des altitudes en B.</li>
<li>En déduire le travail des frottements.</li>
<li>Déterminer la valeur $f$ de la force de frottement, supposée constante.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Trois quarts de l'énergie en chaleur</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$v = \sqrt{2 \times 9{,}8 \times 12} = \pu{15 m*s-1}$, presque le double de la vitesse réelle.</li>
<li>$E_{m,A} = 50 \times 9{,}8 \times 12 = \pu{5,9E3 J}$ et $E_{m,B} = \dfrac{1}{2} \times 50 \times 8{,}0^2 = \pu{1,6E3 J}$.</li>
<li>$W_{AB}\!\left(\vec{f}\right) = \Delta E_m = \pu{1,6E3} - \pu{5,9E3} = \pu{-4,3E3 J}$. La réaction normale ne travaille pas.</li>
<li>$-f \times AB = \pu{-4,3E3}$, donc $f = \dfrac{\pu{4,3E3}}{60} = \pu{71 N}$.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: le jet d'eau de Genève</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 290" role="img" aria-label="Jet d’eau de 140 mètres : cinétique à la sortie, potentielle au sommet" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="282" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="20.0" y="258.0" width="720.0" height="16.0" rx="2" fill="#BFE0F7" stroke="none" stroke-width="1"/><path d="M304 258Q316 130 322 54Q354 44 374 112Q394 190 400 258Z" fill="#BFE0F7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round" opacity=".45"/><path d="M296 258L311 58Q320 40 330 58L307 258Z" fill="#BFE0F7" stroke="#2A8FD6" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M240.0 258.0L240.0 56.2" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M240.0 48.0L245.1 58.2L234.9 58.2Z" fill="#1E293B"/><text x="228.0" y="158.0" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600">140 m</text><text x="452.0" y="72.0" font-size="16" fill="#1F78C8" text-anchor="start" font-weight="600">au sommet : v ≈ 0</text><rect x="424.0" y="40.0" width="16.0" height="44.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="424.0" y="40.0" width="16.0" height="44.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="452.0" y="226.0" font-size="16" fill="#D63B3B" text-anchor="start" font-weight="600">à la sortie : z = 0</text><rect x="424.0" y="194.0" width="16.0" height="44.0" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="424.0" y="194.0" width="16.0" height="44.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><rect x="150.0" y="231.0" width="30.0" height="27.0" rx="1" fill="#EEF2F7" stroke="#475569" stroke-width="1.1"/><text x="165.0" y="224.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">immeuble</text></svg>
<ol class="le-num">
<li>Quelle vitesse minimale l'eau doit-elle avoir à la sortie pour atteindre 140 m&nbsp;? L'exprimer en km/h.</li>
<li>La Ville de Genève annonce une vitesse de sortie de 200 km/h. Quelle hauteur l'eau atteindrait-elle sans frottement&nbsp;?</li>
<li>Quelle part de l'énergie mécanique est dissipée dans l'air&nbsp;?</li>
<li>Le jet projette $\pu{500 L}$ d'eau par seconde. Calculer la puissance fournie à l'eau. Les pompes consomment environ $\pu{1000 kW}$&nbsp;: estimer leur rendement.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">190 km/h au minimum</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$v = \sqrt{2\,g\,h} = \sqrt{2 \times 9{,}8 \times 140} = \pu{52 m*s-1}$, soit 190 km/h.</li>
<li>$v = \pu{55,6 m*s-1}$, donc $h = \dfrac{v^2}{2\,g} = \pu{158 m}$.</li>
<li>L'énergie finale est proportionnelle à 140, l'énergie initiale à 158&nbsp;: il en manque $\dfrac{18}{158} = 11\,\%$.</li>
<li>Chaque seconde, $\pu{500 kg}$ d'eau reçoivent $\dfrac{1}{2} \times 500 \times 55{,}6^2 = \pu{7,7E5 J}$. La puissance vaut $\pu{770 kW}$ et le rendement environ 77&nbsp;%.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 4&nbsp;: le saut à la perche</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 290" role="img" aria-label="Saut à la perche : course, perche pliée, passage de la barre" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="282" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M24.0 250.0L736.0 250.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M96 250V250" fill="none" stroke="#64748B" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(110 244) scale(1.05)"><circle cx="0.0" cy="-52.0" r="9" fill="#F2C9A2" stroke="#64748B" stroke-width="1.1"/><path d="M0 -43V-16M0 -16L-9 4M0 -16L9 4M0 -36L-13 -24M0 -36L13 -26" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g><path d="M116.0 208.0L216.0 193.0" stroke="#C2590A" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M140.0 223.0L195.3 223.0" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M206.0 223.0L192.7 229.7L192.7 216.3Z" fill="#D63B3B"/><circle cx="110.0" cy="218.5" r="6" fill="#FBBF24" stroke="#475569" stroke-width="1.1"/><path d="M392 250Q300 172.0 372 139.0" fill="none" stroke="#C2590A" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(0 0) scale(1)"><g transform="translate(372 145.0) rotate(-60)"><g transform="translate(0 26) scale(0.95)"><circle cx="0.0" cy="-52.0" r="9" fill="#F2C9A2" stroke="#64748B" stroke-width="1.1"/><path d="M0 -43V-16M0 -16L-9 4M0 -16L9 4M0 -36L-13 -24M0 -36L13 -26" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g></g></g><circle cx="368.0" cy="145.0" r="6" fill="#FBBF24" stroke="#475569" stroke-width="1.1"/><path d="M560.0 250.0L560.0 60.7" stroke="#64748B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M560.0 60.7L664.0 60.7" stroke="#D63B3B" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M588 85.0Q594 47.5 612 46.0Q634 47.5 642 79.0" fill="none" stroke="#1E293B" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="584.0" cy="89.5" r="8" fill="#F2C9A2" stroke="#475569" stroke-width="1.1"/><circle cx="614.0" cy="69.4" r="6" fill="#FBBF24" stroke="#475569" stroke-width="1.1"/><text x="548.0" y="65.7" font-size="17" fill="#1E293B" text-anchor="end" font-weight="600">6,31 m</text><text x="640.0" y="124.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">centre de masse</text><path d="M636.0 106.0L618.0 78.4" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><rect x="236.0" y="231.7" width="18.0" height="10.3" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="236.0" y="156.0" width="18.0" height="75.7" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="236.0" y="156.0" width="18.0" height="86.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><rect x="464.0" y="199.0" width="18.0" height="43.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="464.0" y="188.7" width="18.0" height="10.3" rx="0" fill="#E98B8B" stroke="none" stroke-width="1"/><rect x="464.0" y="156.0" width="18.0" height="32.7" rx="0" fill="#F3B98C" stroke="none" stroke-width="1"/><rect x="464.0" y="156.0" width="18.0" height="86.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><rect x="700.0" y="156.0" width="18.0" height="86.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="700.0" y="156.0" width="18.0" height="86.0" rx="3" fill="none" stroke="#64748B" stroke-width="1.1"/><text x="128.0" y="274.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">courir</text><text x="390.0" y="274.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">plier la perche</text><text x="612.0" y="274.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">franchir</text></svg>
<p>Armand Duplantis détient le record du monde avec $\pu{6,31 m}$. Il mesure $\pu{1,81 m}$ et court à environ $\pu{37 km/h}$ au moment de planter sa perche.</p>
<ol class="le-num">
<li>Si toute son énergie cinétique devient potentielle, de combien son centre de masse s'élève-t-il&nbsp;?</li>
<li>En course, le centre de masse est à peu près à 57&nbsp;% de la taille. Jusqu'à quelle altitude peut-il monter&nbsp;?</li>
<li>À quoi sert la perche&nbsp;?</li>
<li>Comment franchir une barre plus haute que son centre de masse&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Courir vite pour monter haut</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$v = \pu{10,3 m*s-1}$, donc $h = \dfrac{v^2}{2\,g} = \pu{5,4 m}$.</li>
<li>Il part de $0{,}57 \times 1{,}81 = \pu{1,0 m}$ et atteint environ $\pu{6,4 m}$. L'essentiel du record tient dans la course.</li>
<li>Elle met l'énergie cinétique en réserve en se pliant, puis la rend en se redressant, vers le haut. L'athlète ajoute un peu d'énergie en tirant sur ses bras.</li>
<li>En s'enroulant autour d'elle. Jambes d'un côté, bras de l'autre, le corps passe au-dessus alors que son centre de masse passe en dessous.</li>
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
  /* =================== Énergie mécanique : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Em = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  /* couleurs : énergie cinétique rouge, potentielle bleue, mécanique verte, chaleur orange, force violette */
  function it(T, x, y, s, z, c, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z * (T.zt || 1)) + '" fill="' + c + '" text-anchor="' + (a || 'middle') + '" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + s + '</text>'; }
  function ei(T, x, y, i, z, c, a) { return it(T, x, y, 'E<tspan font-size="68%" dy="' + f1(z * .24) + '">' + i + '</tspan>', z, c, a); }
  function vn(T, x, y, l, i, c, z, a) {
    z = (z || 18) * (T.zt || 1); var w = z * .52 * l.length, k = i ? z * .42 * String(i).length : 0;
    if (a === 'start') { x += (w + k) / 2; } if (a === 'end') { x -= (w + k) / 2; }
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" fill="' + c + '" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + l + (i ? '<tspan font-size="' + f1(z * .66) + '" dy="' + f1(z * .22) + '">' + i + '</tspan>' : '') + '</text>' + fleche(x - (w + k) / 2 - z * .04, y - z * .9, x + (w - k) / 2 + z * .16, y - z * .9, c, T.ep * .9);
  }
  function auto(T, x, y, k, c) { var o = T.blur ? T.surno : '#475569'; return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')"><path d="M-62 6Q-64 -10 -46 -13L-28 -17Q-14 -38 8 -38H24Q42 -38 52 -16Q66 -12 64 6Z" fill="' + c + '" stroke="' + o + '" stroke-width="2"/><path d="M-18 -18Q-8 -31 6 -31V-18ZM12 -31H24Q34 -30 41 -18H12Z" fill="' + (T.blur ? '#8fcdff' : '#fff') + '"/>' + [-36, 38].map(function (q) { return '<circle cx="' + q + '" cy="7" r="11" fill="' + o + '" stroke="' + (T.blur ? '#fff8e8' : '#fff') + '" stroke-width="2"/>'; }).join('') + '</g>'; }
  function joul(x) { return x >= 9950 ? dec(x / 1000, 0) + ' kJ' : x >= 995 ? dec(x / 1000, 1) + ' kJ' : dec(x, x < 10 ? 1 : 0) + ' J'; }
  function tiret(T) { return ' stroke-dasharray="4 5"'; }

  /* ---------- freiner : la distance suit le carré de la vitesse ---------- */
  Em.frein = function (el, T) {
    var v = 100, mode = 0, x = [0, 0], w = [0, 0], go = 0, t = 0, L, W, H, der = '';
    el.innerHTML = choixDe(T, 'm', ['route sèche', 'route mouillée']) + '<svg class="le-svg em-large" role="img" aria-label="Deux voitures freinent jusqu\u2019à l\u2019arrêt"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>voiture du bas</span><input type="range" min="30" max="150" value="100" step="10" data-prevent-swipe aria-label="vitesse de la voiture du bas"></label>' + bouton(T.go, 'data-n="1"', 'Freiner') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function a() { return mode ? 4 : 8; } function D(q) { return Math.pow(q / 3.6, 2) / 2 / a(); }
    function init() { x = [0, 0]; w = [50 / 3.6, v / 3.6]; go = 0; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 316 : 380; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', x0 = L ? 74 : 40, k = (W - x0 - (L ? 60 : 34)) / (mode ? 218 : 109), d = D(50) * k, i;
      [[50, L ? 104 : 116, T.fa], [v, L ? 236 : 282, T.fb]].forEach(function (r, j) {
        var y = r[1], X = x0 + x[j] * k, fini = w[j] === 0, n = D(r[0]) / D(50), e = .5 * 1200 * w[j] * w[j];
        b += boite(8, y + 6, W - 16, L ? 26 : 28, T.blur ? '#ffffff14' : '#F1F5F9', 'none', 0, 5);
        for (i = 0; i * d < x[j] * k - .5; i++) { b += boite(x0 + i * d, y + 9, Math.min(d, x[j] * k - i * d) - 1.5, L ? 20 : 22, i % 2 ? T.fl2 : T.fl1, 'none', 0, 3); }
        b += auto(T, X - (L ? 30 : 17), y - (L ? 3 : 0), L ? .5 : .42, r[2]);
        b += txt(T, L ? 14 : 12, y - (L ? 50 : 62), r[0] + ' km/h', 17, j ? T.b : T.a, 'start') + ei(T, L ? 128 : 124, y - (L ? 50 : 62), 'c', 18, T.imp) + txt(T, L ? 142 : 138, y - (L ? 50 : 62), '= ' + dec(e / 1000, 0) + ' kJ', 16, T.imp, 'start');
        if (fini) { b += txt(T, W - 14, y - (L ? 50 : 62), dec(x[j], 0) + ' m' + (j ? '  (× ' + dec(n, n < 9.95 && Math.abs(n - Math.round(n)) > .04 ? 1 : 0) + ')' : ''), 17, T.txt, 'end'); }
      });
      svg.innerHTML = b;
      var f = !go && x[1] === 0 ? 'Les deux voitures ont la même masse et freinent avec la même force.' : w[0] || w[1] ? 'La force de freinage reprend l\u2019énergie cinétique, mètre après mètre.' : v === 50 ? 'Même vitesse, même distance.' : 'Vitesse × ' + dec(v / 50, v % 50 ? 1 : 0) + ', énergie cinétique × ' + dec(v * v / 2500, v % 50 ? 1 : 0) + ', distance de freinage <b>× ' + dec(v * v / 2500, v % 50 ? 1 : 0) + '</b>.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { dessin(); } if (!go) { return false; }
      var q = CALME ? 9 : dt * 1.25, i; for (i = 0; i < 2; i++) { if (w[i] > 0) { var z = Math.min(q, w[i] / a()); x[i] += w[i] * z - .5 * a() * z * z; w[i] -= a() * z; if (w[i] < 1e-6) { w[i] = 0; x[i] = D(i ? v : 50); } } }
      if (!w[0] && !w[1]) { go = 0; if (v >= 100 && T.suite) { T.suite(); } } dessin(); return !!go;
    }
    $(el, 'input').addEventListener('input', function (e) { v = +e.target.value; init(); dessin(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-m')) { mode = +b.getAttribute('data-m'); actif(el, 'm', mode); init(); } if (b.hasAttribute('data-n')) { init(); go = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    init(); actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return x.map(function (q) { return q.toFixed(1); }).join(' '); } };
  };

  /* ---------- travail d'une force constante ---------- */
  Em.travail = function (el, T) {
    var al = 40, s = 0, F = 100, D = 5, L, W, H, der = '', vu = 0, pau = 0;
    el.innerHTML = '<svg class="le-svg em-large" role="img" aria-label="Un wagonnet se déplace de A à B sous l\u2019action d\u2019une force dont on règle la direction"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>angle <i>\u03b1</i></span><input type="range" min="0" max="180" value="40" step="5" data-prevent-swipe aria-label="angle entre la force et le déplacement"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 330 : 390; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', xA = L ? 150 : 104, xB = L ? 550 : 296, y = L ? 176 : 170, u = al * Math.PI / 180, c = Math.cos(u), X = lerp(xA, xB, s), l = L ? 112 : 84, yc = y - 34, px = X + l * c, py = yc - l * Math.sin(u), w = F * D * Math.round(c * 1000) / 1000 * s, coul = Math.abs(c) < .01 ? T.gris : c > 0 ? T.ok : T.ko;
      b += trait(14, y + 9, W - 14, y + 9, T.trait, T.epd) + trait(xA, y + 20, xA, y + 40, T.gris, T.ep) + trait(xB, y + 20, xB, y + 40, T.gris, T.ep) + fleche(xA, y + 30, xB, y + 30, T.txt, T.epd) + txt(T, xA - 12, y + 36, 'A', 17, T.txt, 'end') + txt(T, xB + 12, y + 36, 'B', 17, T.txt, 'start') + txt(T, (xA + xB) / 2, y + 52, 'AB = 5,0 m', 15, T.gris);
      b += boite(X - 36, yc - 18, 72, 40, T.creux, T.courbe, T.eps, 5) + rond(X - 22, y, 9, T.blur ? T.surno : '#fff', T.courbe, T.eps) + rond(X + 22, y, 9, T.blur ? T.surno : '#fff', T.courbe, T.eps);
      if (Math.abs(c) > .01) { b += trait(px, py, px, yc, T.gris, T.ep, tiret(T)) + '<path d="M' + f1(X) + ' ' + f1(yc) + 'H' + f1(px) + '" stroke="' + coul + '" stroke-width="' + T.epd * 3.4 + '" opacity=".75" fill="none"/>'; }
      if (al > 4) { var r = 30; b += '<path d="M' + f1(X + r) + ' ' + f1(yc) + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(X + r * c) + ' ' + f1(yc - r * Math.sin(u)) + '" fill="none" stroke="' + T.gris + '" stroke-width="' + T.ep + '"/>' + it(T, X + 45 * Math.cos(u / 2), yc - 45 * Math.sin(u / 2) + 5, '\u03b1', 17, T.gris); }
      b += fleche(X, yc, px, py, T.ch, T.epd * 1.5) + rond(X, yc, 4, T.ch) + vn(T, px + (al < 12 || al > 168 ? 0 : c >= 0 ? 16 : -16), py - (al < 12 || al > 168 ? 14 : 4), 'F', '', T.ch, 20);
      var by = L ? 274 : 278, bw = L ? 210 : 150, m = W / 2, q = w / (F * D) * bw; b += boite(m - bw, by, 2 * bw, 20, T.creux, 'none', 0, 4) + boite(q < 0 ? m + q : m, by, Math.abs(q), 20, coul, 'none', 0, 3) + trait(m, by - 6, m, by + 26, T.txt, T.eps);
      b += txt(T, m - bw - 8, by + 16, L ? '\u2212500 J' : '', 14, T.gris, 'end') + txt(T, m + bw + 8, by + 16, L ? '+500 J' : '', 14, T.gris, 'start') + txt(T, m, by + 46, 'W = 100 × 5,0 × cos ' + al + '\u00b0 = ' + (Math.abs(c) < .01 ? '0' : dec(F * D * c, 0)) + ' J', L ? 18 : 17, coul === T.gris ? T.txt : coul);
      svg.innerHTML = b;
      var g = al === 90 ? 'La force est perpendiculaire au déplacement&nbsp;: elle <b>ne travaille pas</b>.' : al < 90 ? (al === 0 ? 'Toute la force sert&nbsp;: le travail est maximal.' : 'Seule la part de la force couchée sur le déplacement compte. Elle <b>donne</b> de l\u2019énergie&nbsp;: travail moteur.') : al === 180 ? 'La force s\u2019oppose de front au déplacement, comme un frottement.' : 'La force tire en arrière. Elle <b>prend</b> de l\u2019énergie&nbsp;: travail résistant.';
      if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (CALME) { if (s !== 1) { s = 1; dessin(); } return false; } if (s >= 1) { pau += dt; if (pau > 1.2) { s = 0; pau = 0; } } else { s = Math.min(1, s + dt / 3); } dessin(); return true; }
    $(el, 'input').addEventListener('input', function (e) { al = +e.target.value; if (al === 90 && !vu) { vu = 1; if (T.suite) { T.suite(); } } dessin(); if (T.reveil) { T.reveil(); } });
    dessin(); return { pas: pas, etat: function () { return al + ' ' + (F * D * Math.cos(al * Math.PI / 180)).toFixed(0); } };
  };

  /* ---------- trois chemins de A à B ---------- */
  Em.chemins = function (el, T) {
    var n = 0, s = 0, go = 0, R = [null, null, null], L, W, H, der = '', P = [], cum = [], vu = 0;
    /* mètres : A(0,4) B(9,1) ; caisse de 2 kg, frottement de 3 N */
    function trace() { P = [[], [], []]; var i, u; for (i = 0; i <= 120; i++) { u = i / 120; P[0].push([9 * u, 4 - 3 * u]); P[1].push([9 * u + .9 * Math.sin(2 * Math.PI * u), 4 - 3 * u + 1.45 * Math.sin(2 * Math.PI * u)]); } [[0, 4], [1.6, 4], [1.6, .2], [4.4, .2], [4.4, 5.4], [7, 5.4], [7, 1], [9, 1]].forEach(function (p, j, A) { if (!j) { P[2].push(p); return; } for (i = 1; i <= 20; i++) { P[2].push([lerp(A[j - 1][0], p[0], i / 20), lerp(A[j - 1][1], p[1], i / 20)]); } }); cum = P.map(function (Q) { var c = [0], i; for (i = 1; i < Q.length; i++) { c.push(c[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); } return c; }); }
    trace();
    el.innerHTML = choixDe(T, 'c', ['chemin 1', 'chemin 2', 'chemin 3']) + '<svg class="le-svg em-large" role="img" aria-label="Trois chemins entre les mêmes points A et B, et les travaux du poids et du frottement"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Aller de A à B') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 340 : 520; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', k = L ? 40 : 34, ox = L ? 30 : 36, oy = L ? 276 : 236, X = function (p) { return ox + p[0] * k; }, Y = function (p) { return oy - p[1] * k; }, i, C = [T.txt, T.u, T.ch], l = cum[n][cum[n].length - 1], a = s * l, p = P[n][0];
      for (i = 1; i < P[n].length; i++) { if (cum[n][i] >= a) { var q = (a - cum[n][i - 1]) / (cum[n][i] - cum[n][i - 1] || 1); p = [lerp(P[n][i - 1][0], P[n][i][0], q), lerp(P[n][i - 1][1], P[n][i][1], q)]; break; } }
      b += trait(ox - 16, oy, ox + 9.6 * k, oy, T.trait, T.eps); [[0, 4], [9, 1]].forEach(function (z) { b += trait(ox - 16, Y(z), ox + 9.6 * k, Y(z), T.gris, T.ep, ' stroke-dasharray="3 6" opacity=".7"'); });
      P.forEach(function (Q, j) { if (j !== n) { b += chem('M' + Q.map(function (z) { return f1(X(z)) + ' ' + f1(Y(z)); }).join('L'), 'none', T.cour2, T.ep, ' opacity=".55"'); } });
      b += chem('M' + P[n].map(function (z) { return f1(X(z)) + ' ' + f1(Y(z)); }).join('L'), 'none', C[n], T.epd * 1.2);
      b += boite(X(p) - 12, Y(p) - 12, 24, 24, T.fl1, T.surno === '#fff' ? T.courbe : T.surno, T.eps, 4) + fleche(X(p), Y(p), X(p), Y(p) + 42, T.a, T.epd * 1.2) + vn(T, X(p) + 17, Y(p) + 40, 'P', '', T.a, 17);
      b += txt(T, X([0, 4]) - 16, Y([0, 4]) + 6, 'A', 18, T.txt) + txt(T, X([9, 1]) + 18, Y([9, 1]) - 16, 'B', 18, T.txt);
      var by = L ? [66, 212] : [306, 420], bx = L ? 466 : 40, bw = L ? 160 : 270, V = R.slice(); if (go || s > 0) { V[n] = [2 * 9.8 * (4 - p[1]), -3 * a]; }
      [['travail du poids', T.a, 0, 60], ['travail du frottement', T.b, 1, 72]].forEach(function (z, r) {
        b += txt(T, bx, by[r] - 10, z[0], 16, z[1], 'start'); var x0 = r ? bx + 24 + bw - 50 : bx + 24 + (L ? 34 : 60);
        for (i = 0; i < 3; i++) { var y = by[r] + 4 + i * 28, val = V[i] ? V[i][z[2]] : null, h; b += txt(T, bx + 8, y + 16, i + 1, 15, i === n ? T.txt : T.gris); if (val === null) { b += trait(bx + 24, y + 11, bx + 34, y + 11, T.gris, T.ep); continue; } h = Math.abs(val) / z[3] * (bw - 90); b += (r ? boite(bx + 24, y, h, 20, z[1], 'none', 0, 3) : boite(val < 0 ? x0 - h : x0, y, h, 20, z[1], 'none', 0, 3) + trait(x0, y - 3, x0, y + 23, T.gris, T.ep)) + txt(T, (r ? bx + 24 + h : x0 + Math.max(0, val < 0 ? 0 : h)) + 7, y + 16, dec(val, Math.abs(val) < 9.95 ? 1 : 0) + ' J', 15, T.txt, 'start'); }
      });
      svg.innerHTML = b;
      var f = R.every(Boolean) && !go ? 'Le travail du poids est <b>le même</b> sur les trois chemins. Celui du frottement grandit avec la longueur du trajet.' : go ? 'Quand la caisse monte, le poids travaille en négatif&nbsp;; quand elle descend, en positif. Le frottement, lui, retire toujours.' : R[n] ? 'Essayez un autre chemin.' : 'Une caisse de 2,0&nbsp;kg est guidée à la main de A vers B. Le frottement vaut 3,0&nbsp;N.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (!go) { return false; } s = Math.min(1, s + (CALME ? 1 : dt / (n === 2 ? 5 : 3.4))); if (s >= 1) { go = 0; R[n] = [2 * 9.8 * 3, -3 * cum[n][cum[n].length - 1]]; if (!vu && R.filter(Boolean).length > 1) { vu = 1; if (T.suite) { T.suite(); } } } dessin(); return !!go; }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-c')) { n = +b.getAttribute('data-c'); s = 0; go = 0; actif(el, 'c', n); } if (b.hasAttribute('data-n')) { s = 0; go = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 'c', 0); dessin(); return { pas: pas, etat: function () { return R.map(function (r) { return r ? r.map(function (x) { return x.toFixed(1); }).join('/') : '-'; }).join(' ') + ' lg ' + cum.map(function (c) { return c[c.length - 1].toFixed(1); }); } };
  };

  /* ---------- courbes d'énergie, communes au pendule et au rebond ---------- */
  function courbes(T, G, x, y, w, h, t0, d, E, chaleur) {
    var b = '', X = function (t) { return x + (t - t0) / d * w; }, Y = function (e) { return y - e / E * h; }, C = [T.imp, T.a, T.u], N = ['c', 'pp', 'm'], j;
    b += fleche(x, y, x, y - h - 24, T.trait, T.ep) + fleche(x, y, x + w + 14, y, T.trait, T.ep) + it(T, x + w + 8, y + 18, 't', 16, T.gris);
    if (chaleur && G.length > 1) { b += '<path d="M' + G.map(function (g) { return f1(X(g[0])) + ' ' + f1(Y(g[1] + g[2])); }).join('L') + 'L' + f1(X(G[G.length - 1][0])) + ' ' + f1(Y(E)) + 'L' + f1(X(G[0][0])) + ' ' + f1(Y(E)) + 'Z" fill="' + T.fb + '" opacity=".45"/>' + trait(x, Y(E), x + w, Y(E), T.gris, T.ep, tiret(T)); }
    for (j = 0; j < 3; j++) { if (G.length > 1) { b += chem('M' + G.map(function (g) { return f1(X(g[0])) + ' ' + f1(Y(j < 2 ? g[j + 1] : g[1] + g[2])); }).join('L'), 'none', C[j], T.epd * (j === 2 ? 1.25 : 1)); } b += ei(T, x + 26 + j * 46, y - h - 24, N[j], 17, C[j]); }
    if (chaleur) { b += txt(T, x + 156, y - h - 24, 'chaleur', 14, T.b, 'start'); } return b;
  }
  function pile(T, x, y, w, h, A) { var b = boite(x, y - h, w, h, 'none', T.gris, T.ep, 3), q = y; A.forEach(function (a) { var k = Math.max(0, Math.min(1, a[0])) * h; q -= k; if (k > .3) { b += boite(x, q, w, k, a[1], 'none', 0, 0); } }); return b; }

  /* ---------- pendule ---------- */
  Em.pendule = function (el, T) {
    var fr = 0, a0 = 50, th, om, t, G, L, W, H, der = '', vu = 0, go = 0, ret = 0, l = 2, g = 9.8;
    el.innerHTML = choixDe(T, 'f', ['sans frottement', 'avec frottement']) + '<svg class="le-svg em-large" role="img" aria-label="Un pendule oscille, ses énergies sont tracées au cours du temps"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>angle de départ</span><input type="range" min="20" max="70" value="50" step="5" data-prevent-swipe aria-label="angle de départ"></label>' + bouton(T.go, 'data-n="1"', 'Lâcher') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function init() { th = -a0 * Math.PI / 180; om = 0; t = 0; ret = 0; G = [[0, 0, l * g * (1 - Math.cos(th))]]; }
    function E0() { return l * g * (1 - Math.cos(a0 * Math.PI / 180)); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 306 : 480; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', px = L ? 180 : 170, py = 34, r = L ? 176 : 150, x = px + r * Math.sin(th), y = py + r * Math.cos(th), e = E0(), ec = .5 * l * l * om * om, ep = l * g * (1 - Math.cos(th)), xs = px - r * Math.sin(a0 * Math.PI / 180), ys = py + r * Math.cos(a0 * Math.PI / 180);
      b += boite(px - 44, py - 14, 88, 10, T.metal, 'none', 0, 2) + trait(px, py - 4, px, py + r + 16, T.gris, T.ep, tiret(T)) + '<path d="M' + f1(xs) + ' ' + f1(ys) + 'A' + r + ' ' + r + ' 0 0 0 ' + f1(2 * px - xs) + ' ' + f1(ys) + '" fill="none" stroke="' + T.cour2 + '" stroke-width="' + T.ep + '"' + tiret(T) + '/>' + trait(xs - 26, ys, 2 * px - xs + 26, ys, T.gris, T.ep, ' stroke-dasharray="2 6"');
      b += trait(px, py - 4, x, y, T.courbe, T.eps) + rond(px, py - 4, 4, T.courbe) + rond(x, y, 14, T.fl1, T.blur ? T.surno : T.courbe, T.eps) + rond(xs, ys, 14, 'none', T.gris, T.ep);
      var bx = L ? 350 : 340, bh = L ? 170 : 150; b += pile(T, bx, L ? 240 : 200, 30, bh, [[ec / e, T.imp], [ep / e, T.a], fr ? [1 - (ec + ep) / e, T.fb] : [0, 'none']]);
      var d = 6, t0 = Math.max(0, t - d), Q = G.filter(function (q) { return q[0] >= t0; }); b += L ? courbes(T, Q, 420, 240, 250, 170, t0, d, e, fr) : courbes(T, Q, 30, 440, 340, 150, t0, d, e, fr);
      svg.innerHTML = b;
      var f = !go ? 'La boule est retenue par la main. Toute son énergie est potentielle.' : fr ? 'La boule remonte de moins en moins haut. La somme des deux énergies diminue&nbsp;: le reste a <b>chauffé</b> l\u2019air.' : ret ? 'La boule revient à son point de départ, <b>jamais plus loin</b>. La somme des deux énergies n\u2019a pas bougé.' : 'En descendant, l\u2019énergie potentielle devient cinétique. En remontant, c\u2019est l\u2019inverse.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { dessin(); } if (!go) { return false; }
      var n = 8, i, h = Math.min(dt, .05) / n; function A(q, o) { return -g / l * Math.sin(q) - (fr ? .17 * o : 0); }
      for (i = 0; i < n; i++) { var k1 = om, m1 = A(th, om), k2 = om + h / 2 * m1, m2 = A(th + h / 2 * k1, k2), k3 = om + h / 2 * m2, m3 = A(th + h / 2 * k2, k3), k4 = om + h * m3, m4 = A(th + h * k3, k4), o = om; th += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); om += h / 6 * (m1 + 2 * m2 + 2 * m3 + m4); if (o < 0 && om >= 0) { ret++; if (!vu && !fr) { vu = 1; if (T.suite) { T.suite(); } } } }
      t += h * n; G.push([t, .5 * l * l * om * om, l * g * (1 - Math.cos(th))]); if (G.length > 900) { G.shift(); } if (fr && t > 30) { go = 0; } dessin(); return !!go;
    }
    $(el, 'input').addEventListener('input', function (e) { a0 = +e.target.value; go = 0; init(); dessin(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-f')) { fr = +b.getAttribute('data-f'); actif(el, 'f', fr); go = 0; init(); } if (b.hasAttribute('data-n')) { init(); go = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    init(); actif(el, 'f', 0); dessin(); return { pas: pas, etat: function () { return 't' + t.toFixed(1) + ' Em/E0 ' + ((.5 * l * l * om * om + l * g * (1 - Math.cos(th))) / E0()).toFixed(3); } };
  };

  /* ---------- deux pistes, même départ, même arrivée ---------- */
  Em.piste = function (el, T) {
    var P = [[[0, 6], [4, 0], [16, 0], [17, 1.5], [18, 3]], [[0, 6], [17, 1.5], [18, 3]]], s = [0, 0], go = 0, t = 0, tf = [0, 0], L, W, H, der = '', vu = 0;
    var C = P.map(function (Q) { var c = [0], i; for (i = 1; i < Q.length; i++) { c.push(c[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); } return c; });
    function pos(j, a) { var i, Q = P[j], c = C[j]; for (i = 1; i < Q.length - 1; i++) { if (a <= c[i]) { break; } } var q = (a - c[i - 1]) / (c[i] - c[i - 1]); return [lerp(Q[i - 1][0], Q[i][0], q), lerp(Q[i - 1][1], Q[i][1], q)]; }
    function vit(j) { return Math.sqrt(2 * 9.8 * Math.max(0, 6 - pos(j, s[j])[1])); }
    el.innerHTML = '<svg class="le-svg em-large" role="img" aria-label="Deux billes lâchées de la même hauteur sur deux pistes différentes"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Lâcher les billes') + bouton(T.bt, 'data-n="0"', 'Replacer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 330 : 310; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', k = L ? 33 : 19.4, ox = L ? 50 : 24, oy = L ? 246 : 176, X = function (p) { return ox + p[0] * k; }, Y = function (p) { return oy - p[1] * k; }, co = [T.imp, T.a], fi = [];
      [1, 0].forEach(function (j) { b += chem('M' + P[j].map(function (p) { return f1(X(p)) + ' ' + f1(Y(p)); }).join('L') + 'V' + (oy + 14) + 'H' + ox + 'Z', j ? (T.blur ? '#62baff33' : '#E3F0FB') : (T.blur ? '#ff6a5c2e' : '#FCE9E7'), 'none', 0) + chem('M' + P[j].map(function (p) { return f1(X(p)) + ' ' + f1(Y(p)); }).join('L'), 'none', co[j], T.epd); });
      b += trait(ox - 14, Y([0, 6]), ox + 18.6 * k, Y([0, 6]), T.gris, T.ep, ' stroke-dasharray="3 6"') + txt(T, ox + 18.4 * k, Y([0, 6]) - 8, 'hauteur de départ', 14, T.gris, 'end');
      [1, 0].forEach(function (j) { var p = pos(j, s[j]), v = vit(j), dp = Math.abs(s[j]) < .01, r = L ? 11 : 8, x = X(p) + (dp ? (j ? r * .9 : -r * .9) : 0), y = Y(p) - r - 1; b += rond(x, y, r, j ? T.a : T.imp, T.blur ? T.surno : T.courbe, T.eps); });
      [0, 1].forEach(function (j) { var fx = L ? (j ? 390 : 60) : 14, fy = L ? 296 : (j ? 270 : 222), a = s[j] >= C[j][C[j].length - 1] - 1e-6; b += rond(fx + 8, fy - 5, 7, co[j]) + txt(T, fx + 24, fy, (j ? 'pente douce' : 'creux') + '&#160;: ' + dec(vit(j), 1) + ' m/s' + (a ? ', en ' + dec(tf[j], 1) + ' s' : ''), 16, co[j], 'start'); });
      svg.innerHTML = b;
      var f1a = s[0] >= C[0][C[0].length - 1] - 1e-6, f2a = s[1] >= C[1][C[1].length - 1] - 1e-6, f = !go && !f1a ? 'Même départ, même arrivée, pas de frottement.' : f1a && f2a ? 'La bille du creux arrive la première, car elle est allée plus vite en bas. Mais à l\u2019arrivée, les deux ont <b>la même vitesse</b>&nbsp;: même dénivelé, même énergie cinétique.' : 'Plus une bille est bas, plus elle va vite.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { dessin(); } if (!go) { return false; }
      var n = 20, i, j, h = (CALME ? .2 : Math.min(dt, .05) * .8) / n; for (i = 0; i < n; i++) { t += h; for (j = 0; j < 2; j++) { var m = C[j][C[j].length - 1]; if (s[j] < m) { s[j] = Math.min(m, s[j] + Math.max(vit(j), 0) * h + (s[j] < .02 ? 1e-4 : 0)); if (s[j] >= m) { tf[j] = t; } } } }
      if (tf[0] && tf[1]) { go = 0; if (!vu) { vu = 1; if (T.suite) { T.suite(); } } } dessin(); return !!go;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } s = [0, 0]; t = 0; tf = [0, 0]; go = +b.getAttribute('data-n'); dessin(); if (T.reveil) { T.reveil(); } });
    dessin(); return { pas: pas, etat: function () { return 't ' + tf.map(function (x) { return x.toFixed(2); }) + ' v ' + vit(0).toFixed(2) + ' ' + vit(1).toFixed(2); } };
  };

  /* ---------- rebonds ---------- */
  Em.rebond = function (el, T) {
    var n = 1, K = [.85, .55, 0], z, v, t, G, go = 0, nb = 0, L, W, H, der = '', h0 = 1, g = 9.8, m = .1, q = 0, vu = 0;
    el.innerHTML = choixDe(T, 'b', ['balle magique', 'balle de tennis', 'pâte à modeler']) + '<svg class="le-svg em-large" role="img" aria-label="Une balle rebondit, ses énergies sont tracées au cours du temps"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Lâcher') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function init() { z = h0; v = 0; t = 0; nb = 0; q = 0; G = [[0, 0, m * g * h0]]; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 306 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', y0 = L ? 258 : 214, h = L ? 190 : 150, x = L ? 118 : 120, r = 15, E = m * g * h0, i, co = [T.ch, T.blur ? '#d7f04a' : '#CFE36A', T.b][n], y = y0 - r - z * h, sq = q > 0 ? 1 - .35 * q : 1;
      b += boite(40, y0, L ? 170 : 170, 8, T.metal, 'none', 0, 2); for (i = 0; i <= 4; i++) { b += trait(46, y0 - r - i * h / 4, 54, y0 - r - i * h / 4, T.gris, T.ep) + (i % 2 ? '' : txt(T, 40, y0 - r - i * h / 4 + 5, dec(i / 4, 1) + ' m', 13, T.gris, 'end').replace('x="40.0"', 'x="42.0"')); }
      b += '<ellipse cx="' + x + '" cy="' + f1(y + r * (1 - sq)) + '" rx="' + f1(r / Math.sqrt(sq)) + '" ry="' + f1(r * sq) + '" fill="' + co + '" stroke="' + (T.blur ? T.surno : T.courbe) + '" stroke-width="' + T.eps + '"/>';
      b += pile(T, L ? 260 : 280, y0, 30, h - 10, [[.5 * m * v * v / E, T.imp], [m * g * z / E, T.a], [1 - (.5 * m * v * v + m * g * z) / E, T.fb]]);
      b += L ? courbes(T, G, 350, y0, 310, h - 10, 0, 3.4, E, 1) : courbes(T, G, 30, 436, 340, 150, 0, 3.4, E, 1);
      svg.innerHTML = b;
      var f = !go && !nb ? 'La balle, de masse 100&nbsp;g, est lâchée de 1,0&nbsp;m.' : n === 2 ? (nb ? 'Aucun rebond&nbsp;: toute l\u2019énergie mécanique a déformé et chauffé la pâte.' : 'En l\u2019air, l\u2019énergie mécanique reste constante.') : nb ? 'Entre deux rebonds, l\u2019énergie mécanique est constante. À chaque choc, elle perd ' + Math.round(100 - 100 * K[n]) + '&nbsp;%&nbsp;: une <b>marche d\u2019escalier</b>.' : 'En l\u2019air, l\u2019énergie mécanique reste constante.';
      if (f !== der) { der = f; msg.innerHTML = f; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { dessin(); } if (!go) { return false; }
      var N = 10, i, h = (CALME ? .05 : Math.min(dt, .04) * .6) / N; q = Math.max(0, q - dt * 9);
      for (i = 0; i < N; i++) { if (z <= 0 && v === 0) { z = 0; } else { var z1 = z + v * h - g * h * h / 2, v1 = v - g * h; if (z1 <= 0 && v1 < 0) { var e = .5 * m * v1 * v1 + m * g * z1; G.push([t, e, 0]); e *= K[n]; nb++; q = 1; if (e < 1.5e-3) { e = 0; } v = Math.sqrt(2 * e / m); z = 0; G.push([t, e, 0]); if (nb > 1 - (n === 2) && !vu) { vu = 1; if (T.suite) { T.suite(); } } } else { z = z1; v = v1; } } t += h; }
      G.push([t, .5 * m * v * v, m * g * z]); if (t > 3.35) { go = 0; q = 0; } dessin(); return !!go;
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-b')) { n = +b.getAttribute('data-b'); actif(el, 'b', n); go = 0; init(); } if (b.hasAttribute('data-n')) { init(); go = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    init(); actif(el, 'b', 1); dessin(); return { pas: pas, etat: function () { return 'nb' + nb + ' E ' + (.5 * m * v * v + m * g * z).toFixed(3); } };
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
  [['lab-frein', 'frein', 'une voiture roule deux fois plus vite. Sa distance de freinage est multipliée par&nbsp;:', ['2', '3', '4'], 2],
    ['lab-travail', 'travail', 'une force perpendiculaire au déplacement fournit une énergie&nbsp;:', ['maximale', 'moitié moindre', 'nulle'], 2],
    ['lab-chemins', 'chemins', 'de A à B, le chemin 3 est bien plus long que le chemin 1. Le travail du poids y est&nbsp;:', ['plus grand', 'le même', 'plus petit'], 1],
    ['lab-pendule', 'pendule', 'on lâche la boule au ras de son menton, sans élan ni frottement. Elle revient&nbsp;:', ['un peu avant le menton', 'juste au menton', 'un peu plus loin'], 1],
    ['lab-piste', 'piste', 'deux billes partent ensemble, l\u2019une par un creux, l\u2019autre par une pente douce. Arrive la première&nbsp;:', ['celle du creux', 'celle de la pente douce', 'aucune, elles arrivent ensemble'], 0],
    ['lab-rebond', 'rebond', 'une balle qui rebondit perd son énergie mécanique&nbsp;:', ['peu à peu, pendant tout le vol', 'par à-coups, à chaque choc', 'seulement en montant'], 1]].forEach(function (d) {
    var root = document.getElementById(d[0]), a, pred; if (!root) { return; }
    var boucle; a = Em[d[1]]($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } }, reveil: function () { if (boucle) { boucle.kick(); } } }));
    pred = Prediction(root, $(root, '.le-w').firstElementChild, d[2], d[3], d[4]);
    boucle = Loop(root, function (dt) { return a.pas(dt); }); boucle.kick();
  });

  function u(x, n, w) { return '$\\pu{' + x.toFixed(n).replace('.', ',') + ' ' + w + '}$'; }

  /* =================== énergie cinétique et travail =================== */
  (function () {
    var root = document.getElementById('tr-travail'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var m = hasard([2, 4, 10]), v = hasard([3, 5, 10]), k = hasard([3, 4, 5]), F = hasard([20, 50, 200]), d = hasard([3, 4, 5]), f = hasard([5, 8, 30]), h = hasard([2, 3, 5]), M = hasard([1, 2, 10]);
      return shuffle([
        ['Un objet de ' + u(m, 0, 'kg') + ' se déplace à ' + u(v, 0, 'm*s-1') + '. Son énergie cinétique vaut…', [u(m * v * v / 2, 0, 'J'), u(m * v * v, 0, 'J'), u(m * v / 2, 0, 'J')], '$E_c = \\dfrac{1}{2} \\times ' + m + ' \\times ' + v + '^2$. Seule la vitesse est au carré.'],
        ['La vitesse d\u2019un objet est multipliée par ' + k + '. Son énergie cinétique est multipliée par…', ['' + k * k, '' + k, '' + 2 * k], 'Elle est proportionnelle au <b>carré</b> de la vitesse.'],
        ['Une force de ' + u(F, 0, 'N') + ' tire un objet sur ' + u(d, 0, 'm') + ', dans le sens du déplacement. Son travail vaut…', [u(F * d, 0, 'J'), u(-F * d, 0, 'J'), u(F / d, 1, 'J')], '$W = F \\times AB \\times \\cos 0^\\circ = ' + F + ' \\times ' + d + '$.'],
        ['Une force de ' + u(F, 0, 'N') + ' fait un angle de $60^\\circ$ avec un déplacement de ' + u(d, 0, 'm') + '. Son travail vaut…', [u(F * d / 2, 0, 'J'), u(F * d, 0, 'J'), u(0, 0, 'J')], '$\\cos 60^\\circ = 0{,}5$&nbsp;: la moitié de la force sert.'],
        ['Un frottement constant de ' + u(f, 0, 'N') + ' agit sur ' + u(d * 10, 0, 'm') + ' en ligne droite. Son travail vaut…', [u(-f * d * 10, 0, 'J'), u(f * d * 10, 0, 'J'), u(0, 0, 'J')], 'Il s\u2019oppose au déplacement&nbsp;: $\\cos 180^\\circ = -1$.'],
        ['Un objet de ' + u(M, 0, 'kg') + ' <b>monte</b> de ' + u(h, 0, 'm') + ' ($g = \\pu{9,8 N*kg-1}$). Le travail de son poids vaut…', [u(-M * 9.8 * h, M === 10 ? 0 : 1, 'J'), u(M * 9.8 * h, M === 10 ? 0 : 1, 'J'), u(0, 0, 'J')], '$W = m\\,g\\,(z_A - z_B)$ avec $z_B > z_A$&nbsp;: le poids s\u2019oppose à la montée.'],
        ['Une valise est portée à l\u2019horizontale sur ' + u(d * 10, 0, 'm') + '. Le travail de son poids est…', ['nul', 'moteur', 'résistant'], 'Le poids est vertical, le déplacement horizontal&nbsp;: $\\cos 90^\\circ = 0$.']]);
    });
  })();

  /* =================== énergie potentielle et mécanique =================== */
  (function () {
    var root = document.getElementById('tr-meca'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var m = hasard([2, 5, 10]), z = hasard([3, 4, 6]), E = hasard([50, 80, 200]), c = hasard([10, 20, 30]), q = hasard([15, 25, 40]), L = hasard([2, 4, 5]), v = hasard([7, 14, 21]);
      return shuffle([
        ['Un objet de ' + u(m, 0, 'kg') + ' est à ' + u(z, 0, 'm') + ' au-dessus de l\u2019origine ($g = \\pu{9,8 N*kg-1}$). Son énergie potentielle de pesanteur vaut…', [u(m * 9.8 * z, 0, 'J'), u(m * z, 0, 'J'), u(m * 9.8 * z / 2, 0, 'J')], '$E_{pp} = m\\,g\\,z = ' + m + ' \\times 9{,}8 \\times ' + z + '$.'],
        ['Un objet a une énergie cinétique de ' + u(c, 0, 'J') + ' et une énergie potentielle de ' + u(E, 0, 'J') + '. Son énergie mécanique vaut…', [u(E + c, 0, 'J'), u(E - c, 0, 'J'), u(E, 0, 'J')], '$E_m = E_c + E_{pp}$.'],
        ['En chute libre, un objet perd ' + u(E, 0, 'J') + ' d\u2019énergie potentielle. Son énergie cinétique…', ['augmente de ' + u(E, 0, 'J'), 'diminue de ' + u(E, 0, 'J'), 'ne change pas'], 'Sans frottement, la somme est constante&nbsp;: ce que l\u2019une perd, l\u2019autre le gagne.'],
        ['L\u2019énergie mécanique passe de ' + u(E, 0, 'J') + ' à ' + u(E - q, 0, 'J') + '. Le travail des frottements vaut…', [u(-q, 0, 'J'), u(q, 0, 'J'), u(2 * E - q, 0, 'J')], '$\\Delta E_m = W(\\vec{f}) = ' + (E - q) + ' - ' + E + '$.'],
        ['Sur ' + u(L, 0, 'm') + ' en ligne droite, l\u2019énergie mécanique diminue de ' + u(q * L, 0, 'J') + '. La force de frottement, constante, vaut…', [u(q, 0, 'N'), u(q * L * L, 0, 'N'), u(q * L, 0, 'N')], '$-f \\times AB = \\Delta E_m$, donc $f = \\dfrac{' + q * L + '}{' + L + '}$.'],
        ['Un objet est lancé vers le haut à ' + u(v, 0, 'm*s-1') + ', sans frottement ($g = \\pu{9,8 N*kg-1}$). Il monte de…', [u(v * v / 19.6, v === 21 ? 1 : v === 7 ? 1 : 0, 'm'), u(v * v / 9.8, 0, 'm'), u(v / 9.8, 1, 'm')], '$\\dfrac{1}{2}\\,m\\,v^2 = m\\,g\\,h$ donne $h = \\dfrac{v^2}{2\\,g}$. La masse se simplifie.']]);
    });
  })();

  /* =================== quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['L\u2019énergie cinétique d\u2019un point matériel vaut…', ['$\\dfrac{1}{2}\\,m\\,v^2$', '$m\\,v^2$', '$\\dfrac{1}{2}\\,m\\,v$'], 'Elle s\u2019exprime en joules si $m$ est en kilogrammes et $v$ en mètres par seconde.'],
      ['De 50 à 100 km/h, la distance de freinage est multipliée par…', ['4', '2', '8'], 'L\u2019énergie à dissiper est quatre fois plus grande, avec la même force.'],
      ['Le travail d\u2019une force constante de A à B vaut…', ['$\\vec{F} \\cdot \\overrightarrow{AB}$', '$F + AB$', '$\\dfrac{F}{AB}$'], 'C\u2019est un produit scalaire&nbsp;: $F \\times AB \\times \\cos\\alpha$.'],
      ['Une force perpendiculaire au déplacement…', ['ne travaille pas', 'a un travail moteur', 'a un travail résistant'], '$\\cos 90^\\circ = 0$.'],
      ['Le travail d\u2019une force qui s\u2019oppose au déplacement est…', ['négatif', 'positif', 'nul'], 'Il est résistant&nbsp;: la force retire de l\u2019énergie au système.'],
      ['La variation d\u2019énergie cinétique entre A et B est égale…', ['à la somme des travaux de toutes les forces', 'au travail du poids', 'à la somme des forces'], 'C\u2019est le théorème de l\u2019énergie cinétique.'],
      ['Un satellite en orbite circulaire garde la même vitesse parce que…', ['l\u2019attraction de la Terre est perpendiculaire à son déplacement', 'aucune force n\u2019agit sur lui', 'ses moteurs compensent l\u2019attraction'], 'La force existe et dévie le satellite, mais elle ne travaille pas.'],
      ['Une force est conservative si son travail…', ['ne dépend pas du chemin suivi', 'est toujours positif', 'est toujours nul'], 'On peut alors lui associer une énergie potentielle.'],
      ['Le frottement est une force non conservative parce que…', ['son travail dépend de la longueur du chemin', 'il n\u2019est pas constant', 'il conserve l\u2019énergie mécanique'], 'Un détour coûte plus cher.'],
      ['Si l\u2019on change l\u2019origine des altitudes, la variation d\u2019énergie potentielle entre A et B…', ['ne change pas', 'change de signe', 's\u2019annule'], 'Seule la différence d\u2019altitude compte.'],
      ['L\u2019énergie mécanique se conserve si…', ['les forces non conservatives ne travaillent pas', 'la vitesse est constante', 'la somme des forces est nulle'], '$\\Delta E_m = \\sum W(\\vec{F}_{nc})$.'],
      ['Deux billes de masses différentes glissent sans frottement de la même hauteur. En bas, la plus lourde…', ['a la même vitesse que l\u2019autre', 'va plus vite', 'va moins vite'], '$v = \\sqrt{2\\,g\\,h}$&nbsp;: la masse se simplifie.'],
      ['Un pendule finit par s\u2019arrêter. Son énergie mécanique…', ['a été convertie en chaleur', 'a disparu', 'est devenue potentielle'], 'L\u2019air et le point d\u2019attache se sont très légèrement réchauffés.'],
      ['Un skieur descend à vitesse constante. Son énergie mécanique…', ['diminue', 'est constante', 'augmente'], 'L\u2019énergie cinétique ne change pas, l\u2019énergie potentielle diminue&nbsp;: les frottements dissipent.']
    ], 8);
  })();

})();
</script>
