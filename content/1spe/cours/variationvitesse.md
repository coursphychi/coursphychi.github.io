+++
title = "Variation de vitesse"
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
/* variation de vitesse */
.vv-large { max-width: 720px; } .le-w .vv-gl { touch-action: pan-y; cursor: grab; } .le-w .vv-gl:active { cursor: grabbing; } .le-w svg text { user-select: none; -webkit-user-select: none; }
.vv-curs { gap: 0.5em 1.4em; } .le-w .le-cur span { width: auto; min-width: 0; flex: none; white-space: nowrap; } .vv-curs i, .le-m i, .nt-ece i, .nt-must i { font-family: Georgia, serif; } .le-deuxch { display: grid; justify-items: center; gap: 0.2em; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">À vélo, vous faites le tour d'un rond-point. Le compteur reste bloqué sur 15 km/h. Pourtant, quelque chose vous pousse de côté sans arrêt&nbsp;: sans cette poussée, vous fileriez tout droit dans le décor. Quel est le lien entre les forces et la vitesse&nbsp;?</p>

## Décrire un mouvement {.nt-h2}

### Un point et un point de vue {.nt-h3}

<p>Une voiture qui roule, c'est une carrosserie qui avance, des roues qui tournent, des essuie-glaces qui battent. Pour savoir où elle va, un seul point suffit.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 190" role="img" aria-label="Une voiture remplacée par un seul point, son centre de masse" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="182" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><g transform="translate(150 120) scale(1.5)"><path d="M-62 6Q-64 -10 -46 -13L-28 -17Q-14 -38 8 -38H24Q42 -38 52 -16Q66 -12 64 6Z" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -18Q-8 -31 6 -31V-18ZM12 -31H24Q34 -30 41 -18H12Z" fill="#DDEFFB" stroke="#8A6414" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-36.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="-36.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/><circle cx="38.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="38.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/></g><circle cx="152.0" cy="96.0" r="6" fill="#1F78C8" stroke="#fff" stroke-width="1.5"/><path d="M290.0 100.0L433.3 100.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M440.0 100.0L431.6 104.2L431.6 95.8Z" fill="#94A3B8"/><text x="365.0" y="84.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">on ne garde</text><text x="365.0" y="126.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">qu’un point</text><circle cx="560.0" cy="100.0" r="9" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="580.0" y="92.0" font-size="18" fill="#1F78C8" text-anchor="start" font-weight="600">M</text><text x="580.0" y="114.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">toute la masse y est</text><text x="150.0" y="172.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">le système</text></svg>

<p>Reste à dire <b>par rapport à quoi</b> ce point bouge. Une passagère lâche une balle dans un train qui file à vitesse constante. Elle la voit tomber droit. Quelqu'un, resté sur le quai, la voit avancer en tombant.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Une balle lâchée dans un train : verticale vue du train, courbe vue du quai" font-family="system-ui, sans-serif"><rect x="4" y="4" width="370" height="262" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="386" y="4" width="370" height="262" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M92 60Q92 46 106 46H274Q288 46 288 60V196H92Z" fill="#fff" stroke="#64748B" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="1"/><circle cx="134.0" cy="206.0" r="11" fill="#475569" stroke="#64748B" stroke-width="1.1"/><circle cx="246.0" cy="206.0" r="11" fill="#475569" stroke="#64748B" stroke-width="1.1"/><g transform="translate(136 190) scale(1.05)"><circle cx="0.0" cy="-52.0" r="9" fill="#F2C9A2" stroke="#64748B" stroke-width="1.1"/><path d="M0 -43V-16M0 -16L-9 4M0 -16L9 4M0 -36L-13 -24M0 -36L13 -26" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></g><circle cx="206.0" cy="88.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="206.0" cy="94.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="206.0" cy="112.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="206.0" cy="142.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="206.0" cy="184.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="189.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">vue du train</text><text x="189.0" y="246.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">une droite verticale</text><path d="M400.0 218.0L742.0 218.0" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M400 60Q400 46 414 46H536Q550 46 550 60V196H400Z" fill="#fff" stroke="#64748B" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/><path d="M560 60Q560 46 574 46H716Q730 46 730 60V196H560Z" fill="#fff" stroke="#64748B" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="1"/><circle cx="602.0" cy="206.0" r="11" fill="#475569" stroke="#64748B" stroke-width="1.1"/><circle cx="688.0" cy="206.0" r="11" fill="#475569" stroke="#64748B" stroke-width="1.1"/><circle cx="452.0" cy="88.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="498.0" cy="94.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="544.0" cy="112.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="590.0" cy="142.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="636.0" cy="184.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M452 88Q544 88 636 184" fill="none" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><path d="M590.0 68.0L683.3 68.0" stroke="#64748B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M690.0 68.0L681.6 72.2L681.6 63.8Z" fill="#64748B"/><text x="571.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">vue du quai</text><text x="571.0" y="246.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">une courbe</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>Le <b>système</b> est l'objet étudié. On le modélise par un <span class="imp nt-hole">point matériel</span> M, situé en son centre de masse et portant toute sa masse.</li>
<li>Le <b>référentiel</b> est l'objet de <span class="imp nt-hole">référence</span> par rapport auquel on décrit le mouvement, muni d'une horloge&nbsp;: le sol, le train, le centre de la Terre…</li>
<li>La <b>trajectoire</b> est l'ensemble des <span class="imp nt-hole">positions</span> successives du point. Elle dépend du référentiel.</li>
</ul>
</div>

### Une flèche pour la vitesse {.nt-h3}

<p>Une valeur ne suffit pas pour la vitesse&nbsp;: à $\pu{50 km/h}$, on peut aller à Brest ou à Strasbourg. Il faut une flèche. Pour la trouver, notons la position M, attendons une durée $\Delta t$, notons la nouvelle position M′ et divisons le déplacement par la durée. Avec une durée trop longue, la flèche coupe les virages. Raccourcissons-la.</p>

<div class="nt-lab" id="lab-tangente">
<p class="nt-tag"><i class="fa-solid fa-compass"></i>Animation</p>
<p class="nt-lab-title">De plus en plus près de M</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <b>vecteur vitesse</b> au point M est approché par le vecteur <span class="imp nt-hole">déplacement</span> divisé par la durée, pour deux instants voisins&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\vec{v} \approx \dfrac{\overrightarrow{MM'}}{\Delta t}$</p>
<ul class="nt-facts">
<li>direction&nbsp;: <span class="imp nt-hole">tangente</span> à la trajectoire&nbsp;;</li>
<li>sens&nbsp;: celui du <span class="imp nt-hole">mouvement</span>&nbsp;;</li>
<li>valeur en $\pu{m/s}$, avec la distance en mètres et $\Delta t$ en secondes.</li>
</ul>
</div>

<p class="nt-note">Certains livres calculent la vitesse au point M<sub>2</sub> avec les points voisins des deux côtés, $\vec{v_2} \approx \dfrac{\overrightarrow{M_1M_3}}{2\,\Delta t}$. Les deux méthodes se rejoignent quand $\Delta t$ est petit.</p>

### Lire une chronophotographie {.nt-h3}

<p>Une photo tous les dixièmes de seconde, toutes superposées. Entre deux marques voisines, il s'écoule toujours la même durée&nbsp;: l'écartement des marques <b>est</b> la vitesse.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 292" role="img" aria-label="Quatre chronophotographies : rectiligne uniforme, accéléré, ralenti et circulaire uniforme" font-family="system-ui, sans-serif"><rect x="4" y="4" width="452" height="90" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="20.0" y="28.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">rectiligne uniforme</text><path d="M60.0 62.0L99.8 62.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M108.0 62.0L97.8 67.1L97.8 56.9Z" fill="#C2590A"/><path d="M124.8 62.0L164.6 62.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M172.8 62.0L162.6 67.1L162.6 56.9Z" fill="#C2590A"/><path d="M189.6 62.0L229.4 62.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M237.6 62.0L227.4 67.1L227.4 56.9Z" fill="#C2590A"/><path d="M254.4 62.0L294.2 62.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M302.4 62.0L292.2 67.1L292.2 56.9Z" fill="#C2590A"/><path d="M319.2 62.0L359.0 62.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M367.2 62.0L357.0 67.1L357.0 56.9Z" fill="#C2590A"/><circle cx="60.0" cy="62.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="124.8" cy="62.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="189.6" cy="62.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="254.4" cy="62.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="319.2" cy="62.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="384.0" cy="62.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><rect x="4" y="100" width="452" height="90" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="20.0" y="124.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">rectiligne accéléré</text><path d="M60.0 158.0L67.8 158.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M76.0 158.0L65.8 163.1L65.8 152.9Z" fill="#C2590A"/><path d="M81.6 158.0L105.4 158.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M113.6 158.0L103.4 163.1L103.4 152.9Z" fill="#C2590A"/><path d="M124.8 158.0L164.6 158.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M172.8 158.0L162.6 163.1L162.6 152.9Z" fill="#C2590A"/><path d="M189.6 158.0L245.4 158.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M253.6 158.0L243.4 163.1L243.4 152.9Z" fill="#C2590A"/><path d="M276.0 158.0L347.8 158.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M356.0 158.0L345.8 163.1L345.8 152.9Z" fill="#C2590A"/><circle cx="60.0" cy="158.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="81.6" cy="158.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="124.8" cy="158.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="189.6" cy="158.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="276.0" cy="158.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="384.0" cy="158.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><rect x="4" y="196" width="452" height="90" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="20.0" y="220.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">rectiligne ralenti</text><path d="M60.0 254.0L131.8 254.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M140.0 254.0L129.8 259.1L129.8 248.9Z" fill="#C2590A"/><path d="M168.0 254.0L223.8 254.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M232.0 254.0L221.8 259.1L221.8 248.9Z" fill="#C2590A"/><path d="M254.4 254.0L294.2 254.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M302.4 254.0L292.2 259.1L292.2 248.9Z" fill="#C2590A"/><path d="M319.2 254.0L343.0 254.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M351.2 254.0L341.0 259.1L341.0 248.9Z" fill="#C2590A"/><path d="M362.4 254.0L370.2 254.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M378.4 254.0L368.2 259.1L368.2 248.9Z" fill="#C2590A"/><circle cx="60.0" cy="254.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="168.0" cy="254.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="254.4" cy="254.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="319.2" cy="254.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="362.4" cy="254.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="384.0" cy="254.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><rect x="466" y="4" width="290" height="282" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="482.0" y="28.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">circulaire uniforme</text><circle cx="611.0" cy="164.0" r="84" fill="none" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 6"/><path d="M695.0 164.0L695.0 126.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M695.0 118.0L700.1 128.2L689.9 128.2Z" fill="#C2590A"/><circle cx="695.0" cy="164.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M670.4 104.6L643.6 77.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M637.9 72.1L648.7 75.7L641.5 82.9Z" fill="#C2590A"/><circle cx="670.4" cy="104.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M611.0 80.0L573.2 80.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M565.0 80.0L575.2 74.9L575.2 85.1Z" fill="#C2590A"/><circle cx="611.0" cy="80.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M551.6 104.6L524.8 131.4" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M519.1 137.1L522.7 126.3L529.9 133.5Z" fill="#C2590A"/><circle cx="551.6" cy="104.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M527.0 164.0L527.0 201.8" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M527.0 210.0L521.9 199.8L532.1 199.8Z" fill="#C2590A"/><circle cx="527.0" cy="164.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M551.6 223.4L578.4 250.2" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M584.1 255.9L573.3 252.3L580.5 245.1Z" fill="#C2590A"/><circle cx="551.6" cy="223.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M611.0 248.0L648.8 248.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M657.0 248.0L646.8 253.1L646.8 242.9Z" fill="#C2590A"/><circle cx="611.0" cy="248.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M670.4 223.4L697.2 196.6" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M702.9 190.9L699.3 201.7L692.1 194.5Z" fill="#C2590A"/><circle cx="670.4" cy="223.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>Marques alignées&nbsp;: mouvement <span class="imp nt-hole">rectiligne</span>. Marques sur un cercle&nbsp;: mouvement <span class="imp nt-hole">circulaire</span>.</li>
<li>Écartement constant&nbsp;: la valeur de la vitesse est constante, le mouvement est <span class="imp nt-hole">uniforme</span>.</li>
<li>Écartement qui augmente&nbsp;: mouvement <span class="imp nt-hole">accéléré</span>. Écartement qui diminue&nbsp;: mouvement <span class="imp nt-hole">ralenti</span>.</li>
</ul>
</div>

<p>Dans le mouvement circulaire uniforme, les flèches ont toutes la même longueur, mais aucune n'a la même direction. Le <b>vecteur</b> vitesse n'est donc pas constant.</p>

## Soustraire deux vitesses {.nt-h2}

### Ce qu'il faut ajouter {.nt-h3}

<p>Vous avez 12 €, puis 20 €. De combien votre fortune a-t-elle varié&nbsp;? De ce qu'il a fallu <b>ajouter</b> à 12 pour arriver à 20. Avec des flèches, la question reste la même&nbsp;: que faut-il ajouter à la première vitesse pour obtenir la seconde&nbsp;?</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 272" role="img" aria-label="Ce qu’il faut ajouter à la vitesse : vers l’avant pour accélérer, vers l’arrière pour freiner, de côté pour tourner" font-family="system-ui, sans-serif"><rect x="4" y="4" width="246" height="264" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="257" y="4" width="246" height="264" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="510" y="4" width="246" height="264" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="127.0" y="34.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">accélérer</text><path d="M52.0 106.0L132.8 106.0" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M142.0 106.0L130.5 111.8L130.5 100.2Z" fill="#C2590A"/><path d="M52.0 118.0L192.8 118.0" stroke="#C2257A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M202.0 118.0L190.5 123.8L190.5 112.2Z" fill="#C2257A"/><path d="M142.0 112.0L142.0 160.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><path d="M202.0 112.0L202.0 160.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><path d="M142.0 156.0L191.3 156.0" stroke="#4C8A1F" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M202.0 156.0L188.7 162.7L188.7 149.3Z" fill="#4C8A1F"/><text x="92.0" y="94.0" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M86.6 77.8L95.4 77.8" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M100.6 77.8L94.1 81.1L94.1 74.5Z" fill="#C2590A"/><text x="88.0" y="148.0" font-size="18.0" fill="#C2257A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v′</text><path d="M81.5 131.8L92.5 131.8" stroke="#C2257A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M97.7 131.8L91.1 135.1L91.1 128.5Z" fill="#C2257A"/><text x="172.0" y="190.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M159.4 172.0L182.9 172.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M188.2 172.0L181.6 175.3L181.6 168.7Z" fill="#4C8A1F"/><text x="127.0" y="246.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">ajouter vers l’avant</text><circle cx="52.0" cy="112.0" r="3.6" fill="#1E293B" stroke="none" stroke-width="1"/><text x="380.0" y="34.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">freiner</text><path d="M305.0 106.0L445.8 106.0" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M455.0 106.0L443.5 111.8L443.5 100.2Z" fill="#C2590A"/><path d="M305.0 118.0L375.8 118.0" stroke="#C2257A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M385.0 118.0L373.5 123.8L373.5 112.2Z" fill="#C2257A"/><path d="M455.0 112.0L455.0 160.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><path d="M385.0 112.0L385.0 160.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><path d="M455.0 156.0L395.7 156.0" stroke="#4C8A1F" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M385.0 156.0L398.3 149.3L398.3 162.7Z" fill="#4C8A1F"/><text x="345.0" y="94.0" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M339.6 77.8L348.4 77.8" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M353.6 77.8L347.1 81.1L347.1 74.5Z" fill="#C2590A"/><text x="341.0" y="148.0" font-size="18.0" fill="#C2257A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v′</text><path d="M334.5 131.8L345.5 131.8" stroke="#C2257A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M350.7 131.8L344.1 135.1L344.1 128.5Z" fill="#C2257A"/><text x="420.0" y="190.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M407.4 172.0L430.9 172.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M436.2 172.0L429.6 175.3L429.6 168.7Z" fill="#4C8A1F"/><text x="380.0" y="246.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">ajouter vers l’arrière</text><circle cx="305.0" cy="112.0" r="3.6" fill="#1E293B" stroke="none" stroke-width="1"/><text x="633.0" y="34.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">tourner</text><path d="M567.0 142.0L678.9 82.3" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M687.0 78.0L679.6 88.5L674.1 78.3Z" fill="#C2590A"/><path d="M567.0 142.0L678.9 201.7" stroke="#C2257A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M687.0 206.0L674.1 205.7L679.6 195.5Z" fill="#C2257A"/><path d="M687.0 78.0L687.0 195.3" stroke="#4C8A1F" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M687.0 206.0L680.3 192.7L693.7 192.7Z" fill="#4C8A1F"/><text x="615.0" y="100.0" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M609.6 83.8L618.4 83.8" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M623.6 83.8L617.1 87.1L617.1 80.5Z" fill="#C2590A"/><text x="615.0" y="198.0" font-size="18.0" fill="#C2257A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v′</text><path d="M608.5 181.8L619.5 181.8" stroke="#C2257A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M624.7 181.8L618.1 185.1L618.1 178.5Z" fill="#C2257A"/><text x="706.8" y="152.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M694.2 134.0L717.7 134.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M723.0 134.0L716.4 137.3L716.4 130.7Z" fill="#4C8A1F"/><text x="633.0" y="246.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">ajouter de côté</text><circle cx="567.0" cy="142.0" r="3.6" fill="#1E293B" stroke="none" stroke-width="1"/></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <b>vecteur variation de vitesse</b> entre deux instants voisins est la différence du vecteur vitesse <span class="imp nt-hole">final</span> et du vecteur vitesse <span class="imp nt-hole">initial</span>&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\overrightarrow{\Delta v}=\vec{v}\,' - \vec{v} \qquad\text{c'est-à-dire}\qquad \vec{v} + \overrightarrow{\Delta v}=\vec{v}\,'$</p>
</div>

<div class="nt-lab" id="lab-dv">
<p class="nt-tag"><i class="fa-solid fa-compass"></i>Animation</p>
<p class="nt-lab-title">Deux flèches à déplacer</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>La valeur de $\overrightarrow{\Delta v}$ n'est pas, en général, la différence des valeurs. Dans un virage à vitesse constante, les valeurs sont égales et $\overrightarrow{\Delta v} \neq \vec{0}$. Dans un rebond, elles s'ajoutent.</p>
</div>

### La construction {.nt-h3}

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: construire la variation de vitesse</p>
<ol class="nt-steps">
<li><p><b>Calculer</b> les valeurs $v_1 = \dfrac{M_1M_2}{\Delta t}$ et $v_2 = \dfrac{M_2M_3}{\Delta t}$, sans oublier l'échelle de la photo.</p></li>
<li><p><b>Tracer</b> $\vec{v_1}$ depuis M<sub>1</sub> et $\vec{v_2}$ depuis M<sub>2</sub>, avec la même échelle, par exemple $\pu{1 cm}$ pour $\pu{2 m/s}$.</p></li>
<li><p><b>Reporter</b> $\vec{v_2}$ en M<sub>1</sub>, sans changer ni sa direction, ni sa longueur.</p></li>
<li><p><b>Joindre</b> la pointe de $\vec{v_1}$ à la pointe de $\vec{v_2}$, puis mesurer la flèche obtenue et utiliser l'échelle.</p></li>
</ol>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 404" role="img" aria-label="Construire Δv en quatre étapes : tracer v1, tracer v2, reporter les deux à partir d’un même point, joindre les pointes" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="195" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="22.0" y="32.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">1. la vitesse en M₁</text><circle cx="96.0" cy="166.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="147.5" cy="107.8" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="199.0" cy="78.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="250.6" cy="78.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M96.0 166.0L159.5 94.3" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M165.6 87.4L162.2 99.8L153.6 92.2Z" fill="#C2590A"/><text x="110.8" y="124.7" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v<tspan font-size="11.9" dy="4.0">1</tspan></text><path d="M101.6 108.5L110.4 108.5" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M115.7 108.5L109.1 111.8L109.1 105.2Z" fill="#C2590A"/><circle cx="96.0" cy="166.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="80.0" y="170.0" font-size="15" fill="#1F78C8" text-anchor="end" font-weight="400">M₁</text><text x="133.5" y="101.8" font-size="15" fill="#1F78C8" text-anchor="end" font-weight="400">M₂</text><rect x="385" y="4" width="371" height="195" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="403.0" y="32.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">2. la vitesse en M₂</text><circle cx="477.0" cy="166.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="528.5" cy="107.8" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="580.0" cy="78.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="631.6" cy="78.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M477.0 166.0L540.5 94.3" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M546.6 87.4L543.2 99.8L534.6 92.2Z" fill="#C2590A"/><text x="491.8" y="124.7" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v<tspan font-size="11.9" dy="4.0">1</tspan></text><path d="M482.6 108.5L491.4 108.5" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M496.7 108.5L490.1 111.8L490.1 105.2Z" fill="#C2590A"/><path d="M528.5 107.8L590.1 73.0" stroke="#C2257A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M598.1 68.4L590.9 79.1L585.2 69.1Z" fill="#C2257A"/><text x="584.3" y="114.2" font-size="18.0" fill="#C2257A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v<tspan font-size="11.9" dy="4.0">2</tspan></text><path d="M575.1 98.0L583.9 98.0" stroke="#C2257A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M589.2 98.0L582.6 101.3L582.6 94.7Z" fill="#C2257A"/><circle cx="477.0" cy="166.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="461.0" y="170.0" font-size="15" fill="#1F78C8" text-anchor="end" font-weight="400">M₁</text><text x="516.5" y="101.8" font-size="15" fill="#1F78C8" text-anchor="end" font-weight="400">M₂</text><rect x="4" y="205" width="371" height="195" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="22.0" y="233.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">3. reporter v₂ en M₁</text><circle cx="96.0" cy="367.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="147.5" cy="308.8" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="199.0" cy="279.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="250.6" cy="279.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M96.0 367.0L159.5 295.3" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M165.6 288.4L162.2 300.8L153.6 293.2Z" fill="#C2590A"/><text x="110.8" y="325.7" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v<tspan font-size="11.9" dy="4.0">1</tspan></text><path d="M101.6 309.5L110.4 309.5" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M115.7 309.5L109.1 312.8L109.1 306.2Z" fill="#C2590A"/><path d="M96.0 367.0L157.5 332.2" stroke="#C2257A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M165.6 327.7L158.4 338.4L152.7 328.3Z" fill="#C2257A"/><text x="151.7" y="375.4" font-size="18.0" fill="#C2257A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v<tspan font-size="11.9" dy="4.0">2</tspan></text><path d="M142.5 359.2L151.3 359.2" stroke="#C2257A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M156.6 359.2L150.0 362.5L150.0 355.9Z" fill="#C2257A"/><path d="M195.5 310.8L186.9 328.9" stroke="#64748B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M184.0 335.0L183.8 325.6L191.4 329.2Z" fill="#64748B"/><circle cx="96.0" cy="367.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="80.0" y="371.0" font-size="15" fill="#1F78C8" text-anchor="end" font-weight="400">M₁</text><text x="133.5" y="302.8" font-size="15" fill="#1F78C8" text-anchor="end" font-weight="400">M₂</text><rect x="385" y="205" width="371" height="195" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="403.0" y="233.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">4. joindre les pointes</text><circle cx="477.0" cy="367.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="528.5" cy="308.8" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="580.0" cy="279.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="631.6" cy="279.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M477.0 367.0L540.5 295.3" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M546.6 288.4L543.2 300.8L534.6 293.2Z" fill="#C2590A"/><text x="491.8" y="325.7" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v<tspan font-size="11.9" dy="4.0">1</tspan></text><path d="M482.6 309.5L491.4 309.5" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M496.7 309.5L490.1 312.8L490.1 306.2Z" fill="#C2590A"/><path d="M477.0 367.0L538.5 332.2" stroke="#C2257A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M546.6 327.7L539.4 338.4L533.7 328.3Z" fill="#C2257A"/><text x="532.7" y="375.4" font-size="18.0" fill="#C2257A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v<tspan font-size="11.9" dy="4.0">2</tspan></text><path d="M523.5 359.2L532.3 359.2" stroke="#C2257A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M537.6 359.2L531.0 362.5L531.0 355.9Z" fill="#C2257A"/><path d="M546.6 288.4L546.6 316.6" stroke="#4C8A1F" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M546.6 327.7L539.6 313.8L553.5 313.8Z" fill="#4C8A1F"/><text x="574.6" y="306.4" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv<tspan font-size="13.2" dy="4.4">1</tspan></text><path d="M557.8 288.4L581.3 288.4" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M586.6 288.4L580.0 291.7L580.0 285.1Z" fill="#4C8A1F"/><circle cx="477.0" cy="367.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="461.0" y="371.0" font-size="15" fill="#1F78C8" text-anchor="end" font-weight="400">M₁</text></svg>
</div>

<div class="nt-lab" id="lab-chrono">
<p class="nt-tag"><i class="fa-solid fa-person-running"></i>Animation</p>
<p class="nt-lab-title">Trois mouvements à dépouiller</p>
<div class="le-w"></div>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Et avec $-\vec{v}$&nbsp;?</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="Deux constructions équivalentes : joindre les pointes, ou ajouter à v prime l’opposé de v" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="385" y="4" width="371" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="32.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">joindre les pointes</text><path d="M110.0 186.0L175.1 83.8" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M180.0 76.0L178.7 88.8L169.0 82.6Z" fill="#C2590A"/><path d="M110.0 186.0L210.0 130.5" stroke="#C2257A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M218.0 126.0L210.7 136.6L205.2 126.6Z" fill="#C2257A"/><path d="M180.0 76.0L211.3 117.2" stroke="#4C8A1F" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M218.0 126.0L204.1 119.2L215.1 110.8Z" fill="#4C8A1F"/><text x="128.0" y="124.0" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M122.6 107.8L131.4 107.8" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M136.6 107.8L130.1 111.1L130.1 104.5Z" fill="#C2590A"/><text x="182.0" y="172.0" font-size="18.0" fill="#C2257A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v′</text><path d="M175.5 155.8L186.5 155.8" stroke="#C2257A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M191.7 155.8L185.1 159.1L185.1 152.5Z" fill="#C2257A"/><text x="221.8" y="94.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M209.2 76.0L232.7 76.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M238.0 76.0L231.4 79.3L231.4 72.7Z" fill="#4C8A1F"/><text x="570.0" y="32.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">ajouter l’opposé</text><path d="M500.0 130.0L600.0 74.5" stroke="#C2257A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M608.0 70.0L600.7 80.6L595.2 70.6Z" fill="#C2257A"/><path d="M608.0 70.0L542.9 172.2" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M538.0 180.0L539.3 167.2L549.0 173.4Z" fill="#C2590A"/><path d="M500.0 130.0L531.3 171.2" stroke="#4C8A1F" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M538.0 180.0L524.1 173.2L535.1 164.8Z" fill="#4C8A1F"/><text x="540.0" y="90.0" font-size="18.0" fill="#C2257A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v′</text><path d="M533.5 73.8L544.5 73.8" stroke="#C2257A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M549.7 73.8L543.1 77.1L543.1 70.5Z" fill="#C2257A"/><text x="597.4" y="144.0" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">−v</text><path d="M587.3 127.8L605.4 127.8" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M610.7 127.8L604.1 131.1L604.1 124.5Z" fill="#C2590A"/><text x="484.2" y="174.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M471.6 156.0L495.1 156.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M500.4 156.0L493.8 159.3L493.8 152.7Z" fill="#4C8A1F"/><circle cx="110.0" cy="186.0" r="3.6" fill="#1E293B" stroke="none" stroke-width="1"/><circle cx="500.0" cy="130.0" r="3.6" fill="#1E293B" stroke="none" stroke-width="1"/></svg>
<p>Soustraire un vecteur, c'est ajouter son opposé&nbsp;: $\vec{v}\,' - \vec{v} = \vec{v}\,' + (-\vec{v})$. On place $-\vec{v}$ au bout de $\vec{v}\,'$ et on joint le départ à l'arrivée. La flèche obtenue est la même.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Un virage à angle droit</p>
<p>Une voiture roule vers le nord à $\pu{50 km/h}$, tourne, puis roule vers l'est à $\pu{50 km/h}$. Quelles sont la direction et la valeur de sa variation de vitesse&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Vers le sud-est, 71 km/h</span></summary>
<div class="nt-d-body">
<p>Il a fallu annuler les 50 km/h vers le nord, donc ajouter 50 vers le sud, et donner 50 vers l'est. $\overrightarrow{\Delta v}$ pointe vers le <b>sud-est</b>, vers l'intérieur du virage. C'est l'hypoténuse d'un triangle rectangle&nbsp;: $\sqrt{50^2 + 50^2} = \pu{71 km/h}$, soit $\pu{20 m/s}$. Et le compteur n'a pas bougé.</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-dv">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Trouver la variation de vitesse</p>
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

## Qui fait varier la vitesse&nbsp;? {.nt-h2}

### La bille de Galilée {.nt-h3}

<p>Une bille descend une rampe, puis en remonte une autre. Bien polie, elle remonte presque à la hauteur de départ. Couchons peu à peu la seconde rampe&nbsp;: la bille va chercher cette hauteur de plus en plus loin.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 316" role="img" aria-label="La bille remonte toujours à la hauteur de départ ; si la seconde pente est horizontale, elle ne s’arrête jamais" font-family="system-ui, sans-serif"><path d="M20.0 26.0L740.0 26.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6"/><path d="M40 32L130 86Q142 92 156 92H190Q204 92 216 87L366 32" fill="none" stroke="#64748B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="43.0" cy="24.0" r="9" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="362.0" cy="24.0" r="9" fill="none" stroke="#8A6414" stroke-width="1.1"/><text x="740.0" y="74.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">elle remonte à la même hauteur</text><path d="M20.0 126.0L740.0 126.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6"/><path d="M40 132L130 186Q142 192 156 192H190Q204 192 216 187L486 132" fill="none" stroke="#64748B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="43.0" cy="124.0" r="9" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="482.0" cy="124.0" r="9" fill="none" stroke="#8A6414" stroke-width="1.1"/><text x="740.0" y="174.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">plus la pente est douce, plus elle va loin</text><path d="M20.0 226.0L150.0 226.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 6"/><path d="M40 232L130 286Q142 292 156 292H740" fill="none" stroke="#64748B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="43.0" cy="224.0" r="9" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="300.0" cy="283.0" r="9" fill="none" stroke="#8A6414" stroke-width="1.1"/><circle cx="392.0" cy="283.0" r="9" fill="none" stroke="#8A6414" stroke-width="1.1"/><circle cx="484.0" cy="283.0" r="9" fill="none" stroke="#8A6414" stroke-width="1.1"/><circle cx="576.0" cy="283.0" r="9" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><path d="M585.0 283.0L659.8 283.0" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M669.0 283.0L657.5 288.8L657.5 277.2Z" fill="#C2590A"/><text x="420.0" y="258.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">et si la pente est nulle ? Rien ne l’arrête.</text></svg>

<p>Dans la vie courante, les objets s'arrêtent. On en a longtemps conclu qu'il fallait pousser pour maintenir un mouvement. C'est l'inverse&nbsp;: il faut une force pour l'<b>arrêter</b>, et c'est le travail des frottements.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 262" role="img" aria-label="Forces compensées : ligne droite et marques régulières ; forces non compensées : la vitesse varie" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="385" y="4" width="371" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">forces compensées</text><text x="570.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">forces non compensées</text><path d="M24.0 136.0L355.0 136.0" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="44.0" cy="130.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="106.0" cy="130.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="168.0" cy="130.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="230.0" cy="130.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="292.0" cy="130.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="230.0" cy="120.0" r="15" fill="#475569" stroke="#17242b" stroke-width="1.1"/><path d="M230.0 120.0L230.0 166.8" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M230.0 176.0L224.2 164.5L235.8 164.5Z" fill="#D63B3B"/><path d="M230.0 120.0L230.0 73.2" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M230.0 64.0L235.8 75.5L224.2 75.5Z" fill="#D63B3B"/><text x="252.0" y="182.0" font-size="18.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M246.6 165.8L255.4 165.8" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M260.6 165.8L254.1 169.1L254.1 162.5Z" fill="#D63B3B"/><text x="254.0" y="78.0" font-size="18.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">R</text><path d="M248.6 61.8L257.4 61.8" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M262.6 61.8L256.1 65.1L256.1 58.5Z" fill="#D63B3B"/><path d="M245.0 120.0L297.8 120.0" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M307.0 120.0L295.5 125.8L295.5 114.2Z" fill="#C2590A"/><text x="322.0" y="114.0" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M316.6 97.8L325.4 97.8" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M330.6 97.8L324.1 101.1L324.1 94.5Z" fill="#C2590A"/><text x="190.0" y="212.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">v ne varie pas</text><text x="190.0" y="236.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">ligne droite, marques régulières</text><circle cx="425.0" cy="78.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="479.0" cy="83.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="533.0" cy="100.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="587.0" cy="128.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="641.0" cy="167.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="479.0" cy="83.6" r="12" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><path d="M479.0 83.6L479.0 138.4" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M479.0 147.6L473.2 136.1L484.8 136.1Z" fill="#D63B3B"/><text x="459.0" y="139.6" font-size="18.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M453.6 123.4L462.4 123.4" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M467.6 123.4L461.1 126.7L461.1 120.1Z" fill="#D63B3B"/><path d="M491.0 85.6L548.0 97.7" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M557.0 99.6L544.6 102.8L546.9 91.6Z" fill="#C2590A"/><text x="575.0" y="101.6" font-size="18.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M569.6 85.4L578.4 85.4" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M583.6 85.4L577.1 88.7L577.1 82.1Z" fill="#C2590A"/><text x="570.0" y="212.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">v varie : ici, sa direction et sa valeur</text><text x="570.0" y="236.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">ce n’est plus une droite</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Principe d'inertie (première loi de Newton)</p>
<p>Dans le référentiel terrestre, à l'échelle d'une expérience courante&nbsp;:</p>
<ul class="nt-facts">
<li>si la somme des forces qui s'exercent sur un système est <span class="imp nt-hole">nulle</span>, il est au repos ou en mouvement <span class="imp nt-hole">rectiligne uniforme</span>&nbsp;;</li>
<li>et réciproquement.</li>
</ul>
<p class="nt-center nt-hole-bloc">$\sum \vec{F} = \vec{0} \iff \overrightarrow{\Delta v} = \vec{0}$</p>
</div>

<p>Prenons la phrase à l'envers. Si la vitesse varie, en valeur <b>ou</b> en direction, alors la somme des forces n'est pas nulle&nbsp;: quelqu'un pousse ou tire. Reste à savoir dans quel sens, et de combien.</p>

### Un palet sur la glace {.nt-h3}

<div class="nt-lab" id="lab-palet">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation</p>
<p class="nt-lab-title">Tirer, freiner, dévier</p>
<div class="le-w"></div>
</div>

<p>Quel que soit le mouvement, $\overrightarrow{\Delta v}$ a la <b>direction et le sens de la force</b>. La vitesse, elle, peut pointer ailleurs. Et la valeur&nbsp;?</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 262" role="img" aria-label="La variation de vitesse double si la force double ou si la durée double, elle est divisée par deux si la masse double" font-family="system-ui, sans-serif"><rect x="4" y="4" width="246" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="257" y="4" width="246" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="510" y="4" width="246" height="254" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="127.0" y="36.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">force double</text><circle cx="40.0" cy="82.0" r="13" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><text x="40.0" y="87.0" font-size="12" fill="#1E293B" text-anchor="middle" font-weight="400">m</text><path d="M53.0 82.0L97.8 82.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M107.0 82.0L95.5 87.8L95.5 76.2Z" fill="#D63B3B"/><path d="M60.0 112.0L85.8 112.0" stroke="#4C8A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M96.0 112.0L83.2 118.4L83.2 105.6Z" fill="#4C8A1F"/><text x="230.0" y="87.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">1 s</text><circle cx="40.0" cy="160.0" r="13" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><text x="40.0" y="165.0" font-size="12" fill="#1E293B" text-anchor="middle" font-weight="400">m</text><path d="M53.0 160.0L151.8 160.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M161.0 160.0L149.5 165.8L149.5 154.2Z" fill="#D63B3B"/><path d="M60.0 190.0L121.8 190.0" stroke="#4C8A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M132.0 190.0L119.2 196.4L119.2 183.6Z" fill="#4C8A1F"/><text x="230.0" y="165.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">1 s</text><text x="127.0" y="238.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">Δv double</text><text x="380.0" y="36.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">durée double</text><circle cx="293.0" cy="82.0" r="13" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><text x="293.0" y="87.0" font-size="12" fill="#1E293B" text-anchor="middle" font-weight="400">m</text><path d="M306.0 82.0L350.8 82.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M360.0 82.0L348.5 87.8L348.5 76.2Z" fill="#D63B3B"/><path d="M313.0 112.0L338.8 112.0" stroke="#4C8A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M349.0 112.0L336.2 118.4L336.2 105.6Z" fill="#4C8A1F"/><text x="483.0" y="87.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="600">1 s</text><circle cx="293.0" cy="160.0" r="13" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><text x="293.0" y="165.0" font-size="12" fill="#1E293B" text-anchor="middle" font-weight="400">m</text><path d="M306.0 160.0L350.8 160.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M360.0 160.0L348.5 165.8L348.5 154.2Z" fill="#D63B3B"/><path d="M313.0 190.0L374.8 190.0" stroke="#4C8A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M385.0 190.0L372.2 196.4L372.2 183.6Z" fill="#4C8A1F"/><text x="483.0" y="165.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="600">2 s</text><text x="380.0" y="238.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">Δv double</text><text x="633.0" y="36.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">masse double</text><circle cx="546.0" cy="82.0" r="13" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><text x="546.0" y="87.0" font-size="12" fill="#1E293B" text-anchor="middle" font-weight="400">m</text><path d="M559.0 82.0L603.8 82.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M613.0 82.0L601.5 87.8L601.5 76.2Z" fill="#D63B3B"/><path d="M566.0 112.0L591.8 112.0" stroke="#4C8A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M602.0 112.0L589.2 118.4L589.2 105.6Z" fill="#4C8A1F"/><text x="736.0" y="87.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">1 s</text><circle cx="546.0" cy="160.0" r="18" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><text x="546.0" y="165.0" font-size="12" fill="#1E293B" text-anchor="middle" font-weight="400">2m</text><path d="M564.0 160.0L608.8 160.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M618.0 160.0L606.5 165.8L606.5 154.2Z" fill="#D63B3B"/><path d="M566.0 190.0L573.8 190.0" stroke="#4C8A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M584.0 190.0L571.2 196.4L571.2 183.6Z" fill="#4C8A1F"/><text x="736.0" y="165.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">1 s</text><text x="633.0" y="238.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">Δv moitié</text></svg>

<p>Pousser deux fois plus fort, ou deux fois plus longtemps, double $\Delta v$. Doubler la masse le divise par deux. Il n'y a qu'une façon de réunir ces trois constats&nbsp;:</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Force et variation de vitesse</p>
<p>Pour deux instants voisins, séparés de $\Delta t$&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\sum \vec{F} \approx m\,\dfrac{\overrightarrow{\Delta v}}{\Delta t}$</p>
<ul class="nt-facts">
<li>$\sum \vec{F}$, somme des forces, en <span class="imp nt-hole">newtons</span> (N)&nbsp;;</li>
<li>$m$, masse du système, en <span class="imp nt-hole">kilogrammes</span> (kg)&nbsp;;</li>
<li>$\Delta v$ en $\pu{m/s}$ et $\Delta t$ en secondes (s).</li>
</ul>
<p>$\sum \vec{F}$ et $\overrightarrow{\Delta v}$ ont même <span class="imp nt-hole">direction</span> et même <span class="imp nt-hole">sens</span>.</p>
</div>

<p class="nt-note">D'où l'unité de force&nbsp;: $\pu{1 N} = \pu{1 kg*m*s-2}$. Un newton fait varier de $\pu{1 m/s}$, en une seconde, la vitesse d'une masse d'un kilogramme. Le signe ≈ rappelle que les forces peuvent changer pendant $\Delta t$&nbsp;: plus la durée est courte, meilleur est l'accord.</p>

### La force ne suit pas le mouvement {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Un ballon lancé : la vitesse suit la trajectoire, le poids et Δv restent verticaux du départ à l’arrivée" font-family="system-ui, sans-serif"><path d="M80.0 262.0L95.0 241.3L110.0 221.7L125.0 203.2L140.0 185.7L155.0 169.2L170.0 153.9L185.0 139.6L200.0 126.3L215.0 114.1L230.0 103.0L245.0 92.9L260.0 83.9L275.0 76.0L290.0 69.1L305.0 63.2L320.0 58.5L335.0 54.8L350.0 52.1L365.0 50.5L380.0 50.0L395.0 50.5L410.0 52.1L425.0 54.8L440.0 58.5L455.0 63.2L470.0 69.1L485.0 76.0L500.0 83.9L515.0 92.9L530.0 103.0L545.0 114.1L560.0 126.3L575.0 139.6L590.0 153.9L605.0 169.2L620.0 185.7L635.0 203.2L650.0 221.7L665.0 241.3L680.0 262.0" fill="none" stroke="#64748B" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 6"/><path d="M30.0 274.0L730.0 274.0" stroke="#64748B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M116.0 214.2L183.7 130.0" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M189.4 122.8L186.7 135.4L177.8 128.2Z" fill="#C2590A"/><path d="M116.0 214.2L116.0 251.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M116.0 260.2L110.2 248.7L121.8 248.7Z" fill="#D63B3B"/><circle cx="116.0" cy="214.2" r="8" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M242.0 94.9L307.7 52.1" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M315.4 47.1L308.9 58.2L302.7 48.6Z" fill="#C2590A"/><path d="M242.0 94.9L242.0 131.7" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M242.0 140.9L236.2 129.4L247.8 129.4Z" fill="#D63B3B"/><circle cx="242.0" cy="94.9" r="8" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M380.0 50.0L444.2 50.0" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M453.4 50.0L441.9 55.8L441.9 44.2Z" fill="#C2590A"/><path d="M380.0 50.0L380.0 86.8" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M380.0 96.0L374.2 84.5L385.8 84.5Z" fill="#D63B3B"/><circle cx="380.0" cy="50.0" r="8" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M518.0 94.9L583.7 137.6" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M591.4 142.6L578.7 141.2L584.9 131.5Z" fill="#C2590A"/><path d="M518.0 94.9L518.0 131.7" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M518.0 140.9L512.2 129.4L523.8 129.4Z" fill="#D63B3B"/><circle cx="518.0" cy="94.9" r="8" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M644.0 214.2L711.7 298.3" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M717.4 305.5L705.8 300.2L714.7 292.9Z" fill="#C2590A"/><path d="M644.0 214.2L644.0 251.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M644.0 260.2L638.2 248.7L649.8 248.7Z" fill="#D63B3B"/><circle cx="644.0" cy="214.2" r="8" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="472.0" y="38.0" font-size="20.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M466.0 20.0L476.3 20.0" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M481.6 20.0L475.0 23.3L475.0 16.7Z" fill="#C2590A"/><text x="360.0" y="96.0" font-size="20.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M354.0 78.0L364.3 78.0" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M369.6 78.0L363.0 81.3L363.0 74.7Z" fill="#D63B3B"/><text x="208.0" y="36.9" font-size="20.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M202.0 18.9L212.3 18.9" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M217.6 18.9L211.0 22.2L211.0 15.6Z" fill="#C2590A"/></svg>

<p>Ce ballon monte, passe au sommet, redescend. Une fois lâché, si l'on néglige l'air, seul le poids agit. Pendant la montée, aucune force ne pousse vers le haut&nbsp;: la vitesse acquise au départ <b>suffit</b>. Au sommet, le poids agit toujours, et c'est lui qui fait basculer la trajectoire.</p>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Une force «&nbsp;dans le sens du mouvement&nbsp;» n'est pas nécessaire. Cherchez les objets qui touchent le système, ajoutez le poids, et arrêtez-vous là. La main ne pousse plus une balle qu'elle a lâchée.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>La bille et le tube courbé</p>
<p>Un tube courbé est posé à plat sur une table. On y lance une bille. Quel chemin suit-elle en sortant&nbsp;?</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 420 250" role="img" aria-label="Vue de dessus : une bille sort d’un tube courbé, trois trajectoires proposées" font-family="system-ui, sans-serif"><path d="M102.6 183.4A67 67 0 1 1 217.0 136.0" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M84.2 201.8A93 93 0 1 1 243.0 136.0" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="230.0" cy="136.0" r="9" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><path d="M230 148Q228 192 178 228" fill="none" stroke="#C2590A" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M234 148Q248 202 316 218" fill="none" stroke="#7C5AC2" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M230.0 148.0L230.0 236.0" stroke="#1F78C8" stroke-width="2" stroke-linecap="round" fill="none"/><text x="164.0" y="232.0" font-size="20" fill="#C2590A" text-anchor="middle" font-weight="600">1</text><text x="246.0" y="242.0" font-size="20" fill="#1F78C8" text-anchor="middle" font-weight="600">2</text><text x="330.0" y="224.0" font-size="20" fill="#7C5AC2" text-anchor="middle" font-weight="600">3</text></svg>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le chemin 2</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-m" viewBox="0 0 420 250" role="img" aria-label="La bille sort en ligne droite, dans la direction de sa vitesse" font-family="system-ui, sans-serif"><path d="M102.6 183.4A67 67 0 1 1 217.0 136.0" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M84.2 201.8A93 93 0 1 1 243.0 136.0" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M91.0 82.0L109.1 98.6" stroke="#4C8A1F" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M116.1 104.9L103.4 101.3L111.4 92.6Z" fill="#4C8A1F"/><circle cx="91.0" cy="82.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M147.7 56.0L148.4 80.6" stroke="#4C8A1F" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M148.7 90.0L142.4 78.4L154.2 78.1Z" fill="#4C8A1F"/><circle cx="147.7" cy="56.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M205.7 78.6L188.6 96.3" stroke="#4C8A1F" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M182.0 103.0L186.0 90.5L194.5 98.7Z" fill="#4C8A1F"/><circle cx="205.7" cy="78.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M230.0 136.0L230.0 198.8" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M230.0 208.0L224.2 196.5L235.8 196.5Z" fill="#C2590A"/><circle cx="230.0" cy="136.0" r="7" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="248.0" y="196.0" font-size="20.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M242.0 178.0L252.3 178.0" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M257.6 178.0L251.0 181.3L251.0 174.7Z" fill="#C2590A"/><circle cx="230.0" cy="228.0" r="4" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="262.0" y="62.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">le tube pousse</text><text x="262.0" y="82.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">vers l’intérieur</text></svg>
<p>Dans le tube, la paroi pousse la bille vers l'intérieur et la fait tourner. À la sortie, plus rien ne la pousse de côté&nbsp;: elle garde la vitesse qu'elle avait, tangente au tube. La bille ne «&nbsp;se souvient&nbsp;» pas qu'elle tournait.</p>
</div>
</details>

### La masse résiste, la durée amortit {.nt-h3}

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: des forces à la vitesse</p>
<p>Un chariot de $\pu{20 kg}$ est à l'arrêt. Il subit pendant $\pu{0,50 s}$ une force résultante horizontale de $\pu{30 N}$.</p>
<ol class="nt-steps">
<li><p><b>Isoler</b> l'inconnue&nbsp;: $\Delta v \approx \dfrac{F \times \Delta t}{m}$.</p></li>
<li><p><b>Calculer</b>&nbsp;: $\Delta v \approx \dfrac{30 \times 0{,}50}{20} = \pu{0,75 m/s}$, dans le sens de la force.</p></li>
<li><p><b>Conclure</b>&nbsp;: parti de l'arrêt, le chariot avance à $\pu{0,75 m/s}$.</p></li>
</ol>
<p>Chargé à $\pu{60 kg}$, il n'atteindrait que $\pu{0,25 m/s}$. La <b>masse</b> mesure la résistance d'un corps au changement de vitesse, au démarrage comme au freinage.</p>
</div>

<p>Pour s'arrêter, un objet doit perdre toute sa vitesse, et $\Delta v$ est imposé. Mais on peut choisir la <b>durée</b>.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 236" role="img" aria-label="Même Δv, durée cinquante fois plus longue : force cinquante fois plus petite" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="228" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="385" y="4" width="371" height="228" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">sur le carrelage</text><rect x="64.0" y="150.0" width="250.0" height="16.0" rx="2" fill="#CBD5E1" stroke="none" stroke-width="1"/><path d="M114.0 150.0L114.0 166.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M164.0 150.0L164.0 166.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M214.0 150.0L214.0 166.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M264.0 150.0L264.0 166.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M190.0 128.0L190.0 46.6" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M190.0 36.0L196.7 49.3L183.3 49.3Z" fill="#D63B3B"/><path d="M190 150C172 150 170 130 178 116Q190 98 202 116C210 130 208 150 190 150Z" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><text x="190.0" y="192.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">arrêt en 1 ms</text><text x="190.0" y="216.0" font-size="15" fill="#E11D48" text-anchor="middle" font-weight="600">force énorme : il casse</text><text x="571.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">sur un matelas</text><path d="M445 128H525Q571 164 617 128H695V166H445Z" fill="#DDEFFB" stroke="#2A8FD6" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M571.0 124.0L571.0 105.0" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M571.0 94.4L577.7 107.7L564.3 107.7Z" fill="#D63B3B"/><path d="M571 146C553 146 551 126 559 112Q571 94 583 112C591 126 589 146 571 146Z" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><text x="571.0" y="192.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">arrêt en 50 ms</text><text x="571.0" y="216.0" font-size="15" fill="#047857" text-anchor="middle" font-weight="600">force 50 fois plus petite</text></svg>

<p>Plier les genoux en sautant d'un mur, reculer les mains en attrapant une balle, gonfler un airbag, froisser l'avant d'une voiture&nbsp;: à chaque fois, on allonge $\Delta t$ pour réduire la force.</p>

<div class="nt-lab nt-quizlab" id="tr-lien">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Forces, masse, variation de vitesse</p>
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

## Prévoir et expliquer {.nt-h2}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 196" role="img" aria-label="Des forces au mouvement et du mouvement aux forces" font-family="system-ui, sans-serif"><rect x="4" y="50" width="206" height="92" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="107.0" y="92.0" font-size="20" fill="#D63B3B" text-anchor="middle" font-weight="600">forces</text><text x="107.0" y="122.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">sur le système</text><rect x="277" y="50" width="206" height="92" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="380.0" y="96.0" font-size="26.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M363.6 72.6L395.8 72.6" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M401.1 72.6L394.5 75.9L394.5 69.3Z" fill="#4C8A1F"/><text x="380.0" y="122.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">en une durée Δt</text><rect x="550" y="50" width="206" height="92" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="653.0" y="92.0" font-size="20" fill="#1F78C8" text-anchor="middle" font-weight="600">mouvement</text><text x="653.0" y="122.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">positions, vitesses</text><path d="M216.0 78.0L264.3 78.0" stroke="#C2590A" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M271.0 78.0L262.6 82.2L262.6 73.8Z" fill="#C2590A"/><path d="M271.0 114.0L222.7 114.0" stroke="#C2257A" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M216.0 114.0L224.4 109.8L224.4 118.2Z" fill="#C2257A"/><path d="M489.0 78.0L537.3 78.0" stroke="#C2590A" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M544.0 78.0L535.6 82.2L535.6 73.8Z" fill="#C2590A"/><path d="M544.0 114.0L495.7 114.0" stroke="#C2257A" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M489.0 114.0L497.4 109.8L497.4 118.2Z" fill="#C2257A"/><text x="380.0" y="30.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">prévoir : que va-t-il se passer ?</text><text x="380.0" y="176.0" font-size="16" fill="#C2257A" text-anchor="middle" font-weight="600">expliquer : qui a poussé ?</text></svg>

### Prévoir&nbsp;: avancer pas à pas {.nt-h3}

<p>On connaît la position, la vitesse et les forces à un instant donné. Que se passe-t-il ensuite&nbsp;? Pendant une courte durée, l'objet avance de $\vec{v} \times \Delta t$. Puis les forces changent sa vitesse de $\overrightarrow{\Delta v} \approx \dfrac{\sum \vec{F}}{m} \times \Delta t$. Et l'on recommence.</p>

<div class="nt-lab" id="lab-pas">
<p class="nt-tag"><i class="fa-solid fa-shoe-prints"></i>Animation</p>
<p class="nt-lab-title">Construire l'avenir d'une balle</p>
<div class="le-w"></div>
</div>

<p>C'est ainsi que les ordinateurs calculent la course d'une sonde spatiale ou l'arrivée d'un cyclone&nbsp;: des pas minuscules, répétés des millions de fois.</p>

### Expliquer&nbsp;: remonter à la force {.nt-h3}

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: du mouvement à la force</p>
<p>Une balle de tennis de $\pu{58 g}$ arrive sur la raquette à $\pu{30 m/s}$ et repart en sens inverse à $\pu{25 m/s}$. Le contact dure $\pu{5,0 ms}$. Quelle force moyenne la raquette exerce-t-elle&nbsp;?</p>
<ol class="nt-steps">
<li><p><b>Construire</b> $\overrightarrow{\Delta v}$&nbsp;: demi-tour, donc $\Delta v = 30 + 25 = \pu{55 m/s}$, dans le sens du départ.</p></li>
<li><p><b>Convertir</b>&nbsp;: $m = \pu{0,058 kg}$, $\Delta t = \pu{5,0E-3 s}$.</p></li>
<li><p><b>Calculer</b>&nbsp;: $F \approx m\,\dfrac{\Delta v}{\Delta t} = 0{,}058 \times \dfrac{55}{5{,}0 \times 10^{-3}} = \pu{6,4E2 N}$.</p></li>
<li><p><b>Interpréter</b>&nbsp;: c'est le poids d'une personne de $\pu{65 kg}$. Le poids de la balle, $\pu{0,57 N}$, est négligeable devant cette force&nbsp;: la résultante est celle de la raquette.</p></li>
</ol>
</div>

### Tester la relation sur une chute {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Un téléphone immobile filme une balle lancée devant un mur, une règle placée dans le plan du mouvement" font-family="system-ui, sans-serif"><rect x="20.0" y="14.0" width="520.0" height="220.0" rx="8" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/><path d="M10.0 236.0L750.0 236.0" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M120.0 206.0L131.0 186.7L142.0 168.7L153.0 152.0L164.0 136.7L175.0 122.7L186.0 110.0L197.0 98.7L208.0 88.7L219.0 80.0L230.0 72.7L241.0 66.7L252.0 62.0L263.0 58.7L274.0 56.7L285.0 56.0L296.0 56.7L307.0 58.7L318.0 62.0L329.0 66.7L340.0 72.7L351.0 80.0L362.0 88.7L373.0 98.7L384.0 110.0L395.0 122.7L406.0 136.7L417.0 152.0L428.0 168.7L439.0 186.7L450.0 206.0" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 5"/><circle cx="120.0" cy="206.0" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="161.2" cy="140.4" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="202.5" cy="93.5" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="243.8" cy="65.4" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="285.0" cy="56.0" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="326.2" cy="65.4" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="367.5" cy="93.5" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="408.8" cy="140.4" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="450.0" cy="206.0" r="8" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="56.0" y="96.0" width="14.0" height="132.0" rx="2" fill="#FBE9B7" stroke="#B98A1C" stroke-width="1.1"/><path d="M56.0 108.0L62.0 108.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 120.0L62.0 120.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 132.0L62.0 132.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 144.0L62.0 144.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 156.0L66.0 156.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 168.0L62.0 168.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 180.0L62.0 180.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 192.0L62.0 192.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 204.0L62.0 204.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M56.0 216.0L66.0 216.0" stroke="#8A6414" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="63.0" y="84.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">règle</text><rect x="640.0" y="96.0" width="34.0" height="72.0" rx="6" fill="#334155" stroke="#1E293B" stroke-width="1.1"/><rect x="645.0" y="104.0" width="24.0" height="52.0" rx="2" fill="#DDEFFB" stroke="none" stroke-width="1"/><path d="M657.0 168.0L657.0 200.0" stroke="#64748B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M657.0 200.0L632.0 235.0" stroke="#64748B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M657.0 200.0L682.0 235.0" stroke="#64748B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M636 126L560 40M636 136L560 216" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="3 6"/><text x="752.0" y="82.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">téléphone fixe</text><text x="285.0" y="258.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">règle et balle à la même distance du téléphone</text></svg>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: vérifier la relation sur la vidéo d'un lancer</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Placer une règle verticale dans le plan du mouvement et fixer le téléphone, bien horizontal, face à ce plan</span>.</p>
<p class="nt-ece">Le téléphone ne doit pas bouger pendant la vidéo. Se placer assez loin pour limiter les déformations sur les bords de l'image.</p></li>
<li><p><span class="nt-must">Filmer un lancer complet, puis ouvrir la vidéo dans un logiciel de pointage</span>.</p>
<p class="nt-ece">Noter le nombre d'images par seconde&nbsp;: 30 images par seconde donnent Δ<i>t</i>&nbsp;=&nbsp;1/30&nbsp;s.</p></li>
<li><p><span class="nt-must">Choisir l'origine et les axes, puis indiquer l'échelle à l'aide de la règle</span>.</p>
<p class="nt-ece">Une erreur d'échelle fausse toutes les vitesses, donc le résultat final.</p></li>
<li><p><span class="nt-must">Pointer le centre de la balle, image par image</span>.</p>
<p class="nt-ece">Toujours viser le même point de la balle. Commencer après le lâcher&nbsp;: avant, la main pousse encore.</p></li>
<li><p><span class="nt-must">Calculer les vecteurs vitesse, puis les vecteurs variation de vitesse, et les représenter</span>.</p>
<p class="nt-ece">Avec <i>N</i> points, on obtient <i>N</i>&nbsp;−&nbsp;1 vitesses et <i>N</i>&nbsp;−&nbsp;2 variations.</p></li>
<li><p><span class="nt-must">Comparer <i>m</i>&nbsp;×&nbsp;Δ<i>v</i>&nbsp;/&nbsp;Δ<i>t</i> au poids <i>m</i>&nbsp;×&nbsp;<i>g</i>, en direction, en sens et en valeur</span>.</p>
<p class="nt-ece">Conclure en tenant compte de la dispersion des valeurs.</p></li>
</ol>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 340" role="img" aria-label="Positions relevées toutes les 66 millisecondes sur la vidéo d’un lancer et vecteurs variation de vitesse" font-family="system-ui, sans-serif"><path d="M90.0 296.0L730.0 296.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="82.0" y="301.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">0,2</text><path d="M90.0 214.0L730.0 214.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="82.0" y="219.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">0,6</text><path d="M90.0 132.0L730.0 132.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="82.0" y="137.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">1,0</text><path d="M90.0 50.0L730.0 50.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="82.0" y="55.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">1,4</text><path d="M139.8 296.0L139.8 302.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="139.8" y="320.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">0,0</text><path d="M285.8 296.0L285.8 302.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="285.8" y="320.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">0,2</text><path d="M431.8 296.0L431.8 302.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="431.8" y="320.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">0,4</text><path d="M577.8 296.0L577.8 302.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="577.8" y="320.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">0,6</text><path d="M723.8 296.0L723.8 302.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="723.8" y="320.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">0,8</text><path d="M90.0 296.0L737.3 296.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M744.0 296.0L735.6 300.2L735.6 291.8Z" fill="#94A3B8"/><path d="M90.0 296.0L90.0 20.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M90.0 14.0L94.2 22.4L85.8 22.4Z" fill="#94A3B8"/><text x="104.0" y="24.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">y (m)</text><text x="744.0" y="288.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">x (m)</text><path d="M112.8 258.5L112.8 301.7" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M112.8 310.7L107.2 299.4L118.4 299.4Z" fill="#4C8A1F"/><path d="M155.9 201.9L154.8 248.8" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M154.6 257.8L149.2 246.5L160.5 246.7Z" fill="#4C8A1F"/><path d="M198.9 153.9L203.0 192.2" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M203.9 201.1L197.1 190.6L208.3 189.4Z" fill="#4C8A1F"/><path d="M241.3 115.2L237.1 163.4" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M236.3 172.3L231.7 160.7L242.9 161.6Z" fill="#4C8A1F"/><path d="M286.5 84.2L288.6 126.2" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M289.0 135.2L282.9 124.2L294.1 123.7Z" fill="#4C8A1F"/><path d="M328.9 62.7L327.8 108.4" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M327.6 117.4L322.3 106.0L333.5 106.3Z" fill="#4C8A1F"/><path d="M372.7 49.6L372.7 94.0" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M372.7 103.0L367.1 91.8L378.3 91.8Z" fill="#4C8A1F"/><path d="M415.7 45.5L416.8 88.7" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M417.0 97.7L411.1 86.6L422.3 86.3Z" fill="#4C8A1F"/><path d="M458.8 50.2L457.8 94.6" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M457.6 103.6L452.2 92.3L463.4 92.5Z" fill="#4C8A1F"/><path d="M502.6 63.5L505.7 109.2" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M506.3 118.2L500.0 107.4L511.2 106.6Z" fill="#4C8A1F"/><path d="M545.7 85.7L542.6 126.4" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M542.0 135.4L537.2 123.7L548.4 124.6Z" fill="#4C8A1F"/><path d="M590.9 116.8L590.9 163.7" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M590.9 172.7L585.3 161.5L596.6 161.5Z" fill="#4C8A1F"/><circle cx="112.8" cy="258.5" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="155.9" cy="201.9" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="198.9" cy="153.9" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="241.3" cy="115.2" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="286.5" cy="84.2" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="328.9" cy="62.7" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="372.7" cy="49.6" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="415.7" cy="45.5" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="458.8" cy="50.2" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="502.6" cy="63.5" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="545.7" cy="85.7" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="590.9" cy="116.8" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="634.0" cy="156.2" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="677.1" cy="204.8" r="5.5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M594.0 60.0L594.0 104.1" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M594.0 113.1L588.4 101.8L599.6 101.8Z" fill="#4C8A1F"/><text x="608.0" y="84.0" font-size="15" fill="#4C8A1F" text-anchor="start" font-weight="600">Δv = 0,65 m/s</text><text x="608.0" y="106.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">en 0,066 s</text></svg>

<p>Voici de vraies mesures. Tous les $\overrightarrow{\Delta v}$ sont verticaux, dirigés vers le bas et de longueurs voisines, <b>comme le poids</b>. Les petits écarts viennent du pointage&nbsp;: une erreur d'un millimètre sur une position se retrouve, amplifiée, dans la différence de deux différences.</p>

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt

# Pointage de la vidéo : une position toutes les 0,066 s (en mètres)
Dt = 0.066
X = [-0.037, 0.022, 0.081, 0.139, 0.201, 0.259, 0.319,
     0.378, 0.437, 0.497, 0.556, 0.618, 0.677, 0.736]
Y = [0.383, 0.659, 0.893, 1.082, 1.233, 1.338, 1.402,
     1.422, 1.399, 1.334, 1.226, 1.074, 0.882, 0.645]
N = len(X)

# Vitesses : une de moins que de points
Vx = [(X[i+1] - X[i]) / Dt for i in range(N-1)]
Vy = [(Y[i+1] - Y[i]) / Dt for i in range(N-1)]

# Variations de vitesse : encore une de moins
DVx = [Vx[i+1] - Vx[i] for i in range(N-2)]
DVy = [Vy[i+1] - Vy[i] for i in range(N-2)]

# Valeur de Delta v / Delta t en chaque point
rapport = [(DVx[i]**2 + DVy[i]**2)**0.5 / Dt for i in range(N-2)]
print("Moyenne de Delta v / Delta t :", round(sum(rapport) / (N-2), 1), "m/s2")

plt.figure(figsize=(8, 5))
plt.plot(X, Y, 'o')
plt.quiver(X[:N-2], Y[:N-2], DVx, DVy, color='green',
           angles='xy', scale_units='xy', scale=3, width=0.005)
plt.xlabel("x (m)")
plt.ylabel("y (m)")
plt.ylim(0, 1.6)
plt.show()
{{< /runpython >}}

<p>La moyenne vaut $\pu{9,8 m*s-2}$, la valeur de $g$. La masse n'apparaît nulle part, et ce n'est pas un oubli&nbsp;:</p>

<div class="nt-scroll"><p class="nt-center sy-eq">$m\,\vec{g} \approx m\,\dfrac{\overrightarrow{\Delta v}}{\Delta t} \qquad\text{donc}\qquad \dfrac{\overrightarrow{\Delta v}}{\Delta t} \approx \vec{g}$</p></div>

<p>Un objet deux fois plus lourd est attiré deux fois plus fort, mais il est aussi deux fois plus difficile à mettre en mouvement. Sans air, tous les corps tombent de la même façon.</p>

<p class="nt-note">Pour écrire ces programmes pas à pas&nbsp;: <a href="/1spe/python/#vecteurs">construire les vecteurs vitesse et variation de vitesse en Python</a>.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">La Lune tombe-t-elle&nbsp;?</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="La Lune tombe vers la Terre sans jamais l’atteindre : Δv pointe toujours vers la Terre" font-family="system-ui, sans-serif"><circle cx="250.0" cy="150.0" r="116" fill="none" stroke="#64748B" stroke-width="1.32" stroke-dasharray="5 6"/><circle cx="250.0" cy="150.0" r="34" fill="#BFE0F7" stroke="#2A6BC4" stroke-width="1.4300000000000002"/><g transform="translate(250 150) scale(0.85)"><path d="M-26 -20Q-8 -34 4 -22Q0 -8 -12 -6Q-16 8 -24 2Q-34 -8 -26 -20ZM8 0Q24 -8 28 6Q18 26 10 18Q2 8 8 0Z" fill="#B9D9A6" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/></g><path d="M359.0 110.2L332.5 119.9" stroke="#4C8A1F" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M323.3 123.3L332.7 113.3L336.9 124.8Z" fill="#4C8A1F"/><circle cx="359.0" cy="110.2" r="10" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><path d="M270.0 35.7L265.2 63.5" stroke="#4C8A1F" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M263.5 73.2L259.5 60.0L271.6 62.1Z" fill="#4C8A1F"/><path d="M270.0 35.7L206.2 24.6" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M197.1 23.0L209.5 19.3L207.5 30.6Z" fill="#C2590A"/><text x="179.3" y="19.0" font-size="20.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M173.3 1.0L183.6 1.0" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M188.9 1.0L182.3 4.3L182.3 -2.3Z" fill="#C2590A"/><circle cx="270.0" cy="35.7" r="10" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><path d="M161.1 75.5L182.7 93.6" stroke="#4C8A1F" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M190.2 99.9L176.8 96.7L184.7 87.3Z" fill="#4C8A1F"/><circle cx="161.1" cy="75.5" r="10" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><path d="M141.0 189.8L167.5 180.1" stroke="#4C8A1F" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M176.7 176.7L167.3 186.7L163.1 175.2Z" fill="#4C8A1F"/><circle cx="141.0" cy="189.8" r="10" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><path d="M230.0 264.3L234.8 236.5" stroke="#4C8A1F" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M236.5 226.8L240.5 240.0L228.4 237.9Z" fill="#4C8A1F"/><circle cx="230.0" cy="264.3" r="10" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><path d="M338.9 224.5L317.3 206.4" stroke="#4C8A1F" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M309.8 200.1L323.2 203.3L315.3 212.7Z" fill="#4C8A1F"/><circle cx="338.9" cy="224.5" r="10" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="327.3" y="158.1" font-size="19.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M315.3 141.0L337.4 141.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M342.7 141.0L336.1 144.3L336.1 137.7Z" fill="#4C8A1F"/><path d="M470.0 72.0L470.0 232.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="500.0" y="96.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">Sans la Terre, la Lune</text><text x="500.0" y="120.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">filerait tout droit.</text><text x="500.0" y="168.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">Chaque Δv la ramène vers</text><text x="500.0" y="192.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">la Terre : elle tombe, et</text><text x="500.0" y="216.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">la manque toujours.</text></svg>
<p>Newton se demande pourquoi la pomme tombe et pas la Lune. Sa réponse&nbsp;: la Lune tombe aussi. Sans la Terre, elle filerait en ligne droite. En une seconde, elle avance d'un kilomètre et s'écarte de cette droite d'à peine $\pu{1,4 mm}$, vers la Terre. Cette chute suffit à refermer son orbite.</p>
</div>
</details>

## Exercices {.nt-h2}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: un virage sur le verglas</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 280" role="img" aria-label="Voiture dans un virage : la route pousse les pneus vers l’intérieur ; sur le verglas, la voiture va tout droit" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="272" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M70 30A232 232 0 0 1 302 262H220A150 150 0 0 0 70 112Z" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="92.9" cy="72.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="147.9" cy="87.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="195.9" cy="118.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="232.8" cy="162.0" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="255.0" cy="214.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M195.9 118.4L156.8 163.0" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M149.8 171.0L153.6 156.6L163.6 165.4Z" fill="#D63B3B"/><text x="135.7" y="173.0" font-size="20.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M129.7 155.0L140.0 155.0" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M145.3 155.0L138.7 158.3L138.7 151.7Z" fill="#D63B3B"/><path d="M195.9 118.4L245.7 162.0" stroke="#C2590A" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M253.1 168.5L239.8 165.0L247.9 155.8Z" fill="#C2590A"/><text x="268.1" y="162.5" font-size="20.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M262.1 144.5L272.4 144.5" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M277.7 144.5L271.1 147.8L271.1 141.2Z" fill="#C2590A"/><circle cx="195.9" cy="118.4" r="7" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="356.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="end" font-weight="600">route sèche</text><rect x="385" y="4" width="371" height="272" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M451 30A232 232 0 0 1 683 262H601A150 150 0 0 0 451 112Z" fill="#E6F4FC" stroke="#64748B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="473.9" cy="72.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="528.9" cy="87.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="576.9" cy="118.4" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="620.5" cy="156.6" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><circle cx="664.2" cy="194.9" r="5" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><path d="M576.9 118.4L626.7 162.0" stroke="#C2590A" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M634.1 168.5L620.8 165.0L628.9 155.8Z" fill="#C2590A"/><text x="637.1" y="146.5" font-size="20.0" fill="#C2590A" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">v</text><path d="M631.1 128.5L641.4 128.5" stroke="#C2590A" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M646.7 128.5L640.1 131.8L640.1 125.2Z" fill="#C2590A"/><circle cx="576.9" cy="118.4" r="7" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="737.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="end" font-weight="600">verglas</text></svg>
<p>Une voiture de $\pu{1200 kg}$ tourne de 90° en $\pu{3,0 s}$, à la vitesse constante de $\pu{50 km/h}$. On s'intéresse à la force horizontale moyenne exercée par la route sur les pneus.</p>
<ol class="le-num">
<li>Calculer la valeur de $\overrightarrow{\Delta v}$ entre le début et la fin du virage, en $\pu{m/s}$.</li>
<li>En déduire la valeur de la force moyenne. Vers où est-elle dirigée&nbsp;?</li>
<li>Sur une route sèche, les pneus peuvent fournir jusqu'à $\pu{9E3 N}$ environ. Sur le verglas, à peine $\pu{1E3 N}$. Que se passe-t-il dans chaque cas&nbsp;?</li>
<li>À $\pu{100 km/h}$, dans le même virage, la voiture met deux fois moins de temps à tourner. Par combien la force est-elle multipliée&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Huit mille newtons</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$v = \dfrac{50}{3{,}6} = \pu{13,9 m/s}$. Les deux vitesses sont perpendiculaires&nbsp;: $\Delta v = \sqrt{13{,}9^2 + 13{,}9^2} = \pu{20 m/s}$.</li>
<li>$F \approx m\,\dfrac{\Delta v}{\Delta t} = 1200 \times \dfrac{20}{3{,}0} = \pu{8E3 N}$, vers l'intérieur du virage, comme $\overrightarrow{\Delta v}$.</li>
<li>Sur route sèche, le virage passe, sans grande marge. Sur le verglas, la force disponible est huit fois trop petite&nbsp;: la voiture continue presque tout droit.</li>
<li>La vitesse double, donc $\Delta v$ double. La durée est divisée par deux. La force est multipliée par <b>quatre</b>.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: un ballon de baudruche</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Chute d’un ballon de baudruche : accélérée puis uniforme ; au départ le poids l’emporte, ensuite les forces se compensent" font-family="system-ui, sans-serif"><rect x="4" y="4" width="200" height="292" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><circle cx="84.0" cy="30.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="66.0" y="35.0" font-size="13" fill="#64748B" text-anchor="end" font-weight="400">1</text><circle cx="84.0" cy="60.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="66.0" y="65.0" font-size="13" fill="#64748B" text-anchor="end" font-weight="400">2</text><circle cx="84.0" cy="102.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="66.0" y="107.0" font-size="13" fill="#64748B" text-anchor="end" font-weight="400">3</text><circle cx="84.0" cy="150.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="66.0" y="155.0" font-size="13" fill="#64748B" text-anchor="end" font-weight="400">4</text><circle cx="84.0" cy="198.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="66.0" y="203.0" font-size="13" fill="#64748B" text-anchor="end" font-weight="400">5</text><circle cx="84.0" cy="246.0" r="6" fill="#1F78C8" stroke="#334155" stroke-width="1.1"/><text x="66.0" y="251.0" font-size="13" fill="#64748B" text-anchor="end" font-weight="400">6</text><path d="M112.0 30.0L112.0 102.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="122.0" y="70.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">accéléré</text><path d="M112.0 106.0L112.0 246.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="122.0" y="180.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">uniforme</text><rect x="214" y="4" width="268" height="292" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="348.0" y="32.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">au départ</text><path d="M332 162l-5 8h10Z" fill="#8CC06A" stroke="#3F6E1B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M332 98C368.0 98 362 149.0 332 162.5C302 149.0 296.0 98 332 98Z" fill="#D8F0D2" stroke="#4C8A1F" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><path d="M332.0 128.0L332.0 222.8" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M332.0 232.0L326.2 220.5L337.8 220.5Z" fill="#D63B3B"/><text x="312.0" y="224.0" font-size="18.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M306.6 207.8L315.4 207.8" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M320.6 207.8L314.1 211.1L314.1 204.5Z" fill="#D63B3B"/><path d="M323.0 128.0L323.0 113.4" stroke="#1F78C8" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M323.0 104.0L328.9 115.8L317.1 115.8Z" fill="#1F78C8"/><text x="286.0" y="108.0" font-size="18.0" fill="#1F78C8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F<tspan font-size="11.9" dy="4.0">A</tspan></text><path d="M276.8 91.8L285.6 91.8" stroke="#1F78C8" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M290.9 91.8L284.3 95.1L284.3 88.5Z" fill="#1F78C8"/><path d="M402.0 108.0L402.0 153.3" stroke="#4C8A1F" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M402.0 164.0L395.3 150.7L408.7 150.7Z" fill="#4C8A1F"/><text x="425.8" y="146.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M413.2 128.0L436.7 128.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M442.0 128.0L435.4 131.3L435.4 124.7Z" fill="#4C8A1F"/><text x="348.0" y="280.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">Δv vers le bas</text><rect x="488" y="4" width="268" height="292" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="622.0" y="32.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">à partir du point 3</text><path d="M606 162l-5 8h10Z" fill="#8CC06A" stroke="#3F6E1B" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M606 98C642.0 98 636 149.0 606 162.5C576 149.0 570.0 98 606 98Z" fill="#D8F0D2" stroke="#4C8A1F" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><path d="M606.0 128.0L606.0 222.8" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M606.0 232.0L600.2 220.5L611.8 220.5Z" fill="#D63B3B"/><text x="586.0" y="224.0" font-size="18.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M580.6 207.8L589.4 207.8" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M594.6 207.8L588.1 211.1L588.1 204.5Z" fill="#D63B3B"/><path d="M597.0 128.0L597.0 113.4" stroke="#1F78C8" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M597.0 104.0L602.9 115.8L591.1 115.8Z" fill="#1F78C8"/><text x="560.0" y="108.0" font-size="18.0" fill="#1F78C8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F<tspan font-size="11.9" dy="4.0">A</tspan></text><path d="M550.8 91.8L559.6 91.8" stroke="#1F78C8" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M564.9 91.8L558.3 95.1L558.3 88.5Z" fill="#1F78C8"/><path d="M615.0 128.0L615.0 57.2" stroke="#7C5AC2" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M615.0 48.0L620.8 59.5L609.2 59.5Z" fill="#7C5AC2"/><text x="634.0" y="66.0" font-size="18.0" fill="#7C5AC2" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">f</text><path d="M628.6 49.8L637.4 49.8" stroke="#7C5AC2" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M642.6 49.8L636.1 53.1L636.1 46.5Z" fill="#7C5AC2"/><text x="622.0" y="280.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">Δv nul</text></svg>
<p>Un ballon de $\pu{5,0 g}$ est lâché sans vitesse. Il subit son poids, la poussée d'Archimède, verticale vers le haut, de valeur $F_A = \pu{1,0E-2 N}$, et une force de frottement $\vec{f}$, opposée à la vitesse. Donnée&nbsp;: $g = \pu{9,81 N/kg}$.</p>
<ol class="le-num">
<li>Que vaut $\vec{f}$ au moment du lâcher&nbsp;? Calculer alors la somme des forces.</li>
<li>Estimer la vitesse du ballon après $\pu{0,050 s}$.</li>
<li>Pourquoi le même calcul, mené sur $\pu{0,50 s}$, donnerait-il un résultat faux&nbsp;?</li>
<li>À partir du point 3, les positions sont régulièrement espacées. Que vaut alors $f$&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Quatre centièmes de newton</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>À l'arrêt, il n'y a pas de frottement&nbsp;: $f = 0$. Le poids vaut $P = 5{,}0 \times 10^{-3} \times 9{,}81 = \pu{4,9E-2 N}$. La résultante est verticale, vers le bas&nbsp;: $P - F_A = \pu{3,9E-2 N}$.</li>
<li>$\Delta v \approx \dfrac{3{,}9 \times 10^{-2} \times 0{,}050}{5{,}0 \times 10^{-3}} = \pu{0,39 m/s}$.</li>
<li>Dès que le ballon prend de la vitesse, $f$ augmente et la résultante diminue. La force n'est pas constante pendant une demi-seconde&nbsp;: les deux instants ne sont plus «&nbsp;voisins&nbsp;». On trouverait $\pu{3,9 m/s}$, bien trop.</li>
<li>Mouvement rectiligne uniforme&nbsp;: $\overrightarrow{\Delta v} = \vec{0}$, donc $\sum \vec{F} = \vec{0}$. D'où $f = P - F_A = \pu{3,9E-2 N}$.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: le départ d'une fusée géante</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Au décollage, la poussée dépasse à peine le poids ; deux minutes plus tard, la fusée est plus légère et le poids est bien plus petit" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="262" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="385" y="4" width="371" height="262" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="32.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">au décollage</text><path d="M154 76Q170 96 170 120V172L182 188H126L138 172V120Q138 96 154 76Z" fill="#EEF2F7" stroke="#475569" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="154.0" cy="116.0" r="6" fill="#BBDCF5" stroke="#475569" stroke-width="1.1"/><path d="M142 189Q145 208 154 218Q163 208 166 189Z" fill="#F9D3B4" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M210.0 138.0L210.0 66.2" stroke="#D63B3B" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M210.0 56.0L216.4 68.8L203.6 68.8Z" fill="#D63B3B"/><text x="230.0" y="80.0" font-size="18.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M224.6 63.8L233.4 63.8" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M238.6 63.8L232.1 67.1L232.1 60.5Z" fill="#D63B3B"/><path d="M210.0 138.0L210.0 193.8" stroke="#1F78C8" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M210.0 204.0L203.6 191.2L216.4 191.2Z" fill="#1F78C8"/><text x="230.0" y="190.8" font-size="18.0" fill="#1F78C8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M224.6 174.6L233.4 174.6" stroke="#1F78C8" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M238.6 174.6L232.1 177.9L232.1 171.3Z" fill="#1F78C8"/><path d="M282.0 170.0L282.0 163.5" stroke="#4C8A1F" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M282.0 152.4L288.9 166.2L275.1 166.2Z" fill="#4C8A1F"/><text x="307.8" y="152.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M295.2 134.0L318.7 134.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M324.0 134.0L317.4 137.3L317.4 130.7Z" fill="#4C8A1F"/><text x="64.0" y="150.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">Δv petit</text><text x="571.0" y="32.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">deux minutes plus tard</text><path d="M535 76Q551 96 551 120V172L563 188H507L519 172V120Q519 96 535 76Z" fill="#EEF2F7" stroke="#475569" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="535.0" cy="116.0" r="6" fill="#BBDCF5" stroke="#475569" stroke-width="1.1"/><path d="M523 189Q526 208 535 218Q544 208 547 189Z" fill="#F9D3B4" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M591.0 138.0L591.0 66.2" stroke="#D63B3B" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M591.0 56.0L597.4 68.8L584.6 68.8Z" fill="#D63B3B"/><text x="611.0" y="80.0" font-size="18.0" fill="#D63B3B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">F</text><path d="M605.6 63.8L614.4 63.8" stroke="#D63B3B" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M619.6 63.8L613.1 67.1L613.1 60.5Z" fill="#D63B3B"/><path d="M591.0 138.0L591.0 157.8" stroke="#1F78C8" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M591.0 168.0L584.6 155.2L597.4 155.2Z" fill="#1F78C8"/><text x="611.0" y="162.0" font-size="18.0" fill="#1F78C8" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">P</text><path d="M605.6 145.8L614.4 145.8" stroke="#1F78C8" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M619.6 145.8L613.1 149.1L613.1 142.5Z" fill="#1F78C8"/><path d="M663.0 170.0L663.0 123.9" stroke="#4C8A1F" stroke-width="3.4" stroke-linecap="round" fill="none"/><path d="M663.0 112.8L669.9 126.6L656.1 126.6Z" fill="#4C8A1F"/><text x="688.8" y="152.0" font-size="20.0" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Δv</text><path d="M676.2 134.0L699.7 134.0" stroke="#4C8A1F" stroke-width="0.9900000000000001" stroke-linecap="round" fill="none"/><path d="M705.0 134.0L698.4 137.3L698.4 130.7Z" fill="#4C8A1F"/><text x="445.0" y="150.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">Δv grand</text></svg>
<p>Au décollage, la fusée lunaire Saturn V a une masse de $\pu{2,9E6 kg}$. Ses moteurs la poussent avec une force de $\pu{3,5E7 N}$. Elle brûle ses réserves si vite qu'il ne lui reste que $\pu{1,3E6 kg}$ deux minutes plus tard. On prend $g = \pu{9,8 N/kg}$ et on suppose la fusée verticale, sans frottements.</p>
<ol class="le-num">
<li>Calculer le poids de la fusée au décollage, puis la somme des forces.</li>
<li>De combien sa vitesse augmente-t-elle pendant la première seconde&nbsp;?</li>
<li>Même question pour une seconde, deux minutes plus tard, avec la même poussée.</li>
<li>Donner deux raisons de cette différence.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un départ au ralenti</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$P = 2{,}9 \times 10^{6} \times 9{,}8 = \pu{2,8E7 N}$. La résultante est dirigée vers le haut&nbsp;: $3{,}5 \times 10^{7} - 2{,}84 \times 10^{7} = \pu{6,6E6 N}$.</li>
<li>$\Delta v \approx \dfrac{6{,}6 \times 10^{6} \times 1{,}0}{2{,}9 \times 10^{6}} = \pu{2,3 m/s}$&nbsp;: l'allure d'un jogging tranquille.</li>
<li>$P = \pu{1,3E7 N}$, donc la résultante vaut $\pu{2,2E7 N}$ et $\Delta v \approx \dfrac{2{,}2 \times 10^{7}}{1{,}3 \times 10^{6}} = \pu{17 m/s}$.</li>
<li>La fusée est plus légère&nbsp;: son poids retient moins la poussée, donc la résultante est plus grande. Et sa masse plus petite résiste moins à la variation de vitesse.</li>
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
  /* =================== Variation de vitesse : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Vv = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  /* nom de vecteur, flèche à la bonne largeur */
  function vn(T, x, y, l, i, c, z, a) {
    z = (z || 18) * (T.zt || 1); var w = z * (.52 * l.replace(/\u2032/g, '').length + (/\u2032/.test(l) ? .12 : 0) + (/\u0394/.test(l) ? .14 : 0)), k = i ? z * .42 * String(i).length : 0;
    if (a === 'start') { x += (w + k) / 2; } if (a === 'end') { x -= (w + k) / 2; }
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z) + '" fill="' + c + '" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + l + (i ? '<tspan font-size="' + f1(z * .66) + '" dy="' + f1(z * .22) + '">' + i + '</tspan>' : '') + '</text>' + fleche(x - (w + k) / 2 - z * .04, y - z * .9, x + (w - k) / 2 + z * .22, y - z * .9, c, T.ep * .9);
  }
  function lerp(a, b, k) { return a + (b - a) * k; }

  /* ---------- le vecteur vitesse, limite de MM'/Δt ---------- */
  Vv.tangente = function (el, T) {
    var LD = [1.2, .9, .6, .4, .2, .1, .05], k = 0, d = 1.2, t0 = .75, der = '', L, W, H, u, ox, oy, vu = 0;
    el.innerHTML = '<svg class="le-svg vv-large vv-gl" data-prevent-swipe role="img" aria-label="Trajectoire, déplacement MM\u2032 et vecteur vitesse"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' vv-curs"><label class="le-cur"><span>réduire \u0394<i>t</i></span><input type="range" min="0" max="6" step="1" value="0"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input');
    function X(t) { return ox + u * (1.75 * t + .5 * Math.sin(1.9 * t)); } function Y(t) { return oy - u * 1.35 * Math.sin(1.35 * t + .1); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 410 : 420; u = L ? 102 : 60; ox = L ? 40 : 24; oy = L ? 196 : 190; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', q = '', t, x = X(t0), y = Y(t0), x2 = X(t0 + d), y2 = Y(t0 + d), vx = (x2 - x) / d, vy = (y2 - y) / d, e = .52, n = 1e-4, tx = (X(t0 + n) - x) / n, ty = (Y(t0 + n) - y) / n, m = Math.hypot(tx, ty), l = L ? 190 : 104, z = L ? 18 : 17;
      for (t = 0; t <= 3.25; t += .05) { q += (q ? 'L' : 'M') + f1(X(t)) + ' ' + f1(Y(t)); } b += chem(q, 'none', T.cour2, T.eps);
      b += trait(x - tx / m * l * .55, y - ty / m * l * .55, x + tx / m * l, y + ty / m * l, T.gris, T.ep, ' stroke-dasharray="5 6"');
      b += fleche(x, y, x2, y2, T.a, T.epd) + fleche(x, y, x + vx * e, y + vy * e, T.b, T.epd * 1.35) + rond(x2, y2, L ? 6 : 5, T.a, T.cT, T.ep) + rond(x, y, L ? 8 : 7, T.a, T.cT, T.ep);
      b += txt(T, x - 14, y - 12, 'M', 17, T.a, 'end') + (d > .15 ? txt(T, x2 + 13, y2 + (d > .5 ? 20 : 24), 'M\u2032', 17, T.a, 'start') : '') + vn(T, x + vx * e + (L ? 6 : 2), y + vy * e - 14, 'v', '', T.b, z + 3, 'start');
      var D = Math.hypot(x2 - x, y2 - y) / u, by = L ? 362 : 352, bx = L ? [150, 350, 550] : [66, 200, 334];
      [['\u0394t', dec(d, 2) + ' s', T.txt], ['MM\u2032', dec(D, 2) + ' m', T.a], ['MM\u2032 / \u0394t', dec(D / d, 2) + ' m/s', T.b]].forEach(function (a, i) { b += txt(T, bx[i], by, a[0], 14, T.gris) + txt(T, bx[i], by + 28, a[1], L ? 21 : 18, a[2]); });
      svg.innerHTML = b;
      var g = k === 0 ? 'M\u2032 est la position de M une durée \u0394<i>t</i> plus tard. Entre les deux, la bille a tourné&nbsp;: la flèche coupe le virage.' : d > .3 ? 'M\u2032 se rapproche de M. La flèche orange pivote et change de longueur.' : d > .07 ? 'Le rapport ne change presque plus.' : 'Le déplacement est minuscule, la durée aussi, mais leur rapport reste&nbsp;: un vecteur vitesse <b>tangent</b> à la trajectoire.'; if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { var c = LD[k]; if (d !== c) { d += (c - d) * (1 - Math.exp(-7 * dt)); if (CALME || Math.abs(c - d) < .002) { d = c; } } dessin(); return true; }
    r.addEventListener('input', function () { k = +r.value; if (k > 3 && !vu) { vu = 1; if (T.suite) { T.suite(); } } if (T.reveil) { T.reveil(); } });
    glisser(svg, function (x, y) { return y < (L ? 330 : 330) ? 0 : null; }, function (_, x) { var b = 9e9, t; for (t = .1; t <= 1.95; t += .02) { if (Math.abs(X(t) - x) < b) { b = Math.abs(X(t) - x); t0 = t; } } dessin(); });
    dessin(); return { pas: pas, etat: function () { return 'dt' + d.toFixed(2) + ' t0 ' + t0.toFixed(2); } };
  };

  /* ---------- soustraire deux vitesses : pointes à déplacer ---------- */
  Vv.dv = function (el, T) {
    var A = [4, 0], B = [6, 0], C = [[[4, 0], [6, 0]], [[6, 0], [2, 0]], [[4, 3], [4, -3]], [[5, 0], [-4, 0]]], but = null, der = '', L, W, H, u, ox, oy;
    el.innerHTML = choixDe(T, 'c', ['accélérer', 'freiner', 'tourner', 'rebondir']) + '<svg class="le-svg vv-large vv-gl" data-prevent-swipe role="img" aria-label="Deux vecteurs vitesse de même origine et leur différence"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function n(p) { return Math.hypot(p[0], p[1]); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 356 : 400; u = L ? 36 : 23; ox = L ? 236 : 172; oy = L ? 180 : 146; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', i, m = L ? 6 : 7, k = L ? 4 : 5, p = function (q) { return [ox + q[0] * u, oy - q[1] * u]; }, a = p(A), c = p(B), D = [B[0] - A[0], B[1] - A[1]], co = Math.abs(A[1]) < .3 && Math.abs(B[1]) < .3, e = co ? 7 : 0;
      for (i = -m; i <= (L ? 7 : 9); i++) { b += trait(ox + i * u, oy - k * u, ox + i * u, oy + k * u, T.bord === 'none' ? '#ffffff26' : T.bord, 1); } for (i = -k; i <= k; i++) { b += trait(ox - m * u, oy + i * u, ox + (L ? 7 : 9) * u, oy + i * u, T.bord === 'none' ? '#ffffff26' : T.bord, 1); }
      b += fleche(ox, oy - e, a[0], a[1] - e, T.b, T.epd * 1.3) + fleche(ox, oy + e, c[0], c[1] + e, T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', T.epd * 1.3) + fleche(a[0], a[1] + (co ? 30 : 0), c[0], c[1] + (co ? 30 : 0), T.u, T.epd * 1.5) + rond(ox, oy, 5, T.txt);
      if (co) { b += trait(a[0], a[1], a[0], a[1] + 34, T.gris, T.ep, ' stroke-dasharray="3 4"') + trait(c[0], c[1] + e, c[0], c[1] + 34, T.gris, T.ep, ' stroke-dasharray="3 4"'); }
      b += rond(a[0], a[1] - e, 11, 'transparent', T.b, T.ep) + rond(c[0], c[1] + e, 11, 'transparent', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', T.ep);
      function hors(p, q, o, l, col, z) { var dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1, X = -dy / d, Y = dx / d, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, g = X * (o[0] - mx) + Y * (o[1] - my) > 0 ? -1 : 1, e = z > 19 ? 1.25 : 1; return vn(T, mx + X * g * 21 * e, my + Y * g * 21 + 9, l, '', col, z); }
      var O = [ox, oy]; b += co ? vn(T, lerp(ox, a[0], .5), oy - 20, 'v', '', T.b, 19) + vn(T, B[0] * A[0] > 0 ? c[0] + (B[0] > A[0] ? 24 : 0) : lerp(ox, c[0], .5), B[0] * A[0] > 0 ? (B[0] > A[0] ? oy + 14 : oy - 999) : oy - 12, 'v\u2032', '', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', 19) : hors(O, a, c, 'v', T.b, 19) + hors(O, c, a, 'v\u2032', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', 19);
      if (co && B[0] * A[0] > 0 && B[0] <= A[0]) { b += vn(T, lerp(ox, c[0], .5), oy + 34, 'v\u2032', '', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A', 19); }
      if (n(D) > .4) { var mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2; b += co ? vn(T, mx, oy + 64, '\u0394v', '', T.u, 20) : hors(a, c, O, '\u0394v', T.u, 20); }
      var S = [['valeur de v', dec(n(A), 1) + ' m/s', T.b], ['valeur de v\u2032', dec(n(B), 1) + ' m/s', T.ko === '#ff7a66' ? '#ff95ca' : '#C2257A'], ['valeur de \u0394v', dec(n(D), 1) + ' m/s', T.u]];
      S.forEach(function (z, i) { if (L) { b += txt(T, 528, 80 + i * 78, z[0], 15, T.gris, 'start') + txt(T, 528, 108 + i * 78, z[1], 22, z[2], 'start'); } else { b += txt(T, [68, 200, 332][i], 340, z[0].replace('valeur de ', ''), 15, T.gris) + txt(T, [68, 200, 332][i], 366, z[1], 18, z[2]); } });
      if (!L) { b += txt(T, 200, 312, 'valeurs', 13, T.gris); }
      svg.innerHTML = b;
      var dn = n(B) - n(A), g; if (but) { g = der; } else if (n(D) < .4) { g = 'Même valeur, même direction, même sens&nbsp;: la vitesse n\u2019a <b>pas varié</b>.'; } else if (co) { g = A[0] * B[0] < 0 ? 'Demi-tour&nbsp;: les valeurs <b>s\u2019ajoutent</b>. Il faut annuler ' + dec(n(A), 1) + '&nbsp;m/s, puis en donner ' + dec(n(B), 1) + ' dans l\u2019autre sens.' : dn > 0 ? 'Ligne droite, plus vite&nbsp;: \u0394<i>v</i> est dans le <b>sens du mouvement</b>.' : 'Ligne droite, moins vite&nbsp;: \u0394<i>v</i> est dans le <b>sens opposé</b> au mouvement.'; } else if (Math.abs(dn) < .15) { g = 'La valeur est la même, et pourtant \u0394<i>v</i> n\u2019est <b>pas nul</b>&nbsp;: la direction a changé.'; } else { g = 'La valeur a changé de ' + dec(Math.abs(dn), 1) + '&nbsp;m/s, mais \u0394<i>v</i> vaut ' + dec(n(D), 1) + '&nbsp;m/s&nbsp;: on <b>ne soustrait pas les valeurs</b>.'; } if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (but) { var k = CALME ? 1 : 1 - Math.exp(-7 * dt), f = 0; [A, B].forEach(function (p, i) { [0, 1].forEach(function (j) { p[j] = lerp(p[j], but[i][j], k); f = Math.max(f, Math.abs(p[j] - but[i][j])); }); }); if (f < .03) { A = but[0].slice(); B = but[1].slice(); but = null; } dessin(); } else if (estLarge(el) !== L) { dessin(); } return true; }
    glisser(svg, function (x, y) { var a = Math.hypot(x - ox - A[0] * u, y - oy + A[1] * u), c = Math.hypot(x - ox - B[0] * u, y - oy + B[1] * u); return Math.min(a, c) > 34 ? null : a < c ? 0 : 1; }, function (k, x, y) { but = null; var q = [bornes(Math.round((x - ox) / u * 2) / 2, L ? -6 : -7, L ? 7 : 9), bornes(Math.round((oy - y) / u * 2) / 2, L ? -4.5 : -5, L ? 4.5 : 5)]; if (Math.hypot(q[0], q[1]) < .9) { return; } if (k) { B = q; } else { A = q; } actif(el, 'c', -1); if (T.suite) { T.suite(); } dessin(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || !b.hasAttribute('data-c')) { return; } if (T.blur) { b.blur(); } var i = +b.getAttribute('data-c'); but = [C[i][0], C[i][1]]; actif(el, 'c', i); if (i > 1 && T.suite) { T.suite(); } if (T.reveil) { T.reveil(); } });
    actif(el, 'c', 0); dessin(); return { pas: pas, etat: function () { return 'v ' + A.map(function (x) { return x.toFixed(1); }) + ' v\u2032 ' + B.map(function (x) { return x.toFixed(1); }); } };
  };

  /* ---------- construire Δv sur une chronophotographie ---------- */
  Vv.chrono = function (el, T) {
    var S = [], k = 0, i = 0, e = 0, a = 1, fini = {}, der = '', L, W, H, tout = 0, j;
    S[0] = []; for (j = 0; j < 8; j++) { S[0].push([j * 56, -(j * 7 - j * j) * 14.5]); }
    S[1] = []; for (j = 0; j < 8; j++) { var g = Math.PI * (.98 - .137 * j); S[1].push([200 + 196 * Math.cos(g), -186 * Math.sin(g) * 1.054]); }
    S[2] = []; for (j = 0; j < 7; j++) { S[2].push([j * (100 - 8.4 * (j - 1)), -80]); }
    el.innerHTML = choixDe(T, 's', ['un lancer', 'un virage', 'un freinage']) + '<svg class="le-svg vv-large" role="img" aria-label="Positions successives et construction du vecteur variation de vitesse"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Étape suivante') + bouton(T.bt, 'data-n="2"', 'Tous les points') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), Pr = '#C2257A'; if (T.zt || T.blur) { Pr = '#ff95ca'; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 340 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var P = S[k], b = '', N = P.length - 2, s = L ? 1 : .86, ox = L ? 26 : 26, oy = L ? 284 : 216, p = function (q) { return [ox + P[q][0] * s, oy + P[q][1] * s]; }, v = function (q) { return [(P[q + 1][0] - P[q][0]) * s, (P[q + 1][1] - P[q][1]) * s]; }, f = .82, z = k === 2 ? 1.5 : 1.75, cx, cy, q, m;
      var bx = L ? 462 : 10, by = L ? 26 : 246, bw = L ? 230 : 380, bh = L ? 288 : 218, vi = v(i), v2 = v(i + 1), o = f * z / s, mx = Math.max(0, vi[0], v2[0]) * o, nx = Math.min(0, vi[0], v2[0]) * o, my = Math.max(0, vi[1], v2[1]) * o, ny = Math.min(0, vi[1], v2[1]) * o; cx = bx + bw / 2 - (mx + nx) / 2; cy = by + bh / 2 + 12 - (my + ny) / 2;
      b += boite(bx, by, bw, bh, T.creux === '#EEF2F7' ? '#F8FAFC' : '#ffffff14', T.bord, T.ep, 12) + txt(T, bx + bw / 2, by + 24, 'même origine', 14, T.gris);
      for (q = 0; q < N; q++) { if (fini[k + '-' + q]) { var D = [v(q + 1)[0] - v(q)[0], v(q + 1)[1] - v(q)[1]]; b += fleche(p(q)[0], p(q)[1], p(q)[0] + D[0] * o, p(q)[1] + D[1] * o, T.u, T.epd * 1.2); } }
      function vol(q, col, d, h) { var u = v(q), k2 = doux(d), sc = lerp(f, o, k2), x = lerp(p(q)[0], cx, k2), y = lerp(p(q)[1] - (h || 0), cy - (h || 0), k2); return fleche(x, y, x + u[0] * sc, y + u[1] * sc, col, T.epd * 1.2); }
      var h = k === 2 ? 5 : 0; if (e > 0) { b += vol(i, T.b, 0, h); } if (e > 1) { b += vol(i + 1, Pr, 0, -h); }
      P.forEach(function (_, q) { b += rond(p(q)[0], p(q)[1], q === i && e > 0 ? 7 : 5.5, T.a, T.cT, T.ep); });
      if (e > 0) { b += vol(i, T.b, e === 1 ? a : 1, h); if (e > 1 || a > .9) { b += vn(T, cx + vi[0] * o * .5 + (k === 2 ? 0 : -(vi[1] < 0 ? 16 : -14)), cy + vi[1] * o * .5 + (k === 2 ? -16 : -4), 'v', i + 1, T.b, 18); } }
      if (e > 1) { b += vol(i + 1, Pr, e === 2 ? a : 1, -h); if (e > 2 || a > .9) { b += vn(T, cx + v2[0] * o * .5 + (k === 2 ? 0 : v2[1] < 0 ? 18 : -18), cy + v2[1] * o * .5 + (k === 2 ? 34 : 24), 'v', i + 2, Pr, 18); } }
      if (e > 2) { m = [(v2[0] - vi[0]) * o, (v2[1] - vi[1]) * o]; var et = function (x, y) { var a = x - cx, b = y - cy, d = Math.hypot(a, b) || 1; return k === 2 ? vn(T, x, y + 34, '\u0394v', i + 1, T.u, 18) : vn(T, x + a / d * 27 * (T.zt ? 1.4 : 1), y + b / d * 20 + 7, '\u0394v', i + 1, T.u, 18); }, kk = e === 3 ? doux(a) : 1, x0 = cx + vi[0] * o, y0 = cy + vi[1] * o + (k === 2 ? 48 : 0); if (k === 2) { b += trait(x0, cy, x0, y0 + 5, T.gris, T.ep, ' stroke-dasharray="3 4"') + trait(x0 + m[0], cy, x0 + m[0], y0 + 5, T.gris, T.ep, ' stroke-dasharray="3 4"'); } b += fleche(x0, y0, x0 + m[0] * kk, y0 + m[1] * kk, T.u, T.epd * 1.5) + (kk > .8 ? et(x0 + m[0] * .5, y0 + m[1] * .5) : ''); if (e === 4) { kk = doux(a); b += fleche(lerp(x0, p(i)[0], kk), lerp(y0, p(i)[1], kk), lerp(x0, p(i)[0], kk) + m[0], lerp(y0, p(i)[1], kk) + m[1], T.u, T.epd * 1.2); } }
      P.forEach(function (_, q) { if (L || q === i || q === i + 1 || q === P.length - 1) { var mil = k === 0 ? (q < 4 ? -16 : 15) : k === 1 ? (q < 4 ? -15 : 15) : 0; b += txt(T, p(q)[0] + mil, p(q)[1] + (k === 2 ? -16 : -8), q + 1, 14, T.gris); } });
      svg.innerHTML = b; $(el, '[data-n="1"]').disabled = i >= N && e === 0; $(el, '[data-n="1"]').textContent = e === 4 && a >= 1 && i < N - 1 ? 'Point suivant' : 'Étape suivante'; $(el, '[data-n="2"]').disabled = !!tout;
      var F = Object.keys(fini).filter(function (x) { return x[0] === String(k); }).length === N, t = F && e === 0 ? ['Tous les \u0394<i>v</i> sont <b>verticaux, vers le bas, et égaux</b>, à la montée comme à la descente. Une seule force agit ici&nbsp;: le poids.', 'La valeur de la vitesse ne change pas, mais tous les \u0394<i>v</i> pointent vers <b>l\u2019intérieur du virage</b>, là où les pneus poussent.', 'Tous les \u0394<i>v</i> sont <b>opposés au mouvement</b>, comme la force de freinage.'][k] : e === 0 ? 'Une photo à intervalles réguliers. Construisons \u0394<i>v</i> au point ' + (i + 1) + '.' : e === 1 ? 'Vitesse au point ' + (i + 1) + '&nbsp;: elle joint ce point au suivant. On la reporte à part, agrandie.' : e === 2 ? 'Vitesse au point ' + (i + 2) + ', reportée avec la <b>même origine</b> et la même échelle.' : e === 3 ? 'De la pointe de la <b>première</b> à la pointe de la <b>seconde</b>&nbsp;: c\u2019est \u0394<i>v</i>, ce qu\u2019il a fallu ajouter.' : 'On reporte \u0394<i>v</i> au point ' + (i + 1) + '.'; if (t !== der) { der = t; msg.innerHTML = t; }
    }
    function pas(dt) { if (a < 1) { a = CALME ? 1 : Math.min(1, a + dt / (e === 3 ? .6 : .9)); if (a >= 1 && e === 4) { fini[k + '-' + i] = 1; } } if (tout) { tout -= dt; if (tout <= 0) { fini[k + '-' + i] = 1; i++; if (i < S[k].length - 2) { tout = .16; } else { i = 0; tout = 0; e = 0; a = 1; } } } dessin(); return true; }
    function raz() { i = 0; e = 0; a = 1; tout = 0; Object.keys(fini).forEach(function (x) { if (x[0] === String(k)) { delete fini[x]; } }); }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'), n; if (!b || b.closest('.nt-predi')) { return; } if (T.blur) { b.blur(); }
      if (b.hasAttribute('data-s')) { k = +b.getAttribute('data-s'); actif(el, 's', k); raz(); }
      else { n = b.getAttribute('data-n'); if (n === '2') { raz(); tout = .16; if (k > 0 && T.suite) { T.suite(); } } else if (e === 4) { fini[k + '-' + i] = 1; if (i < S[k].length - 3) { i++; e = 1; a = 0; } else { e = 0; i = 0; } } else { if (e === 0) { raz(); } e++; a = 0; } }
      dessin(); if (T.reveil) { T.reveil(); }
    });
    actif(el, 's', 0); dessin(); return { pas: pas, etat: function () { return 's' + k + ' i' + i + ' e' + e + ' n' + Object.keys(fini).length; } };
  };

  /* ---------- pousser un palet sans frottement ---------- */
  Vv.palet = function (el, T) {
    var M = [1, 2, 4], mi = 0, mode = 0, F = [0, 0], dir = [1, 0], x, y, v, vm, tr, trs, t, main = null, der = '', L = null, W, H, u, tot = 0;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'f', ['aucune force', 'en avant', 'en arrière', 'de côté']) + choixDe(T, 'm', ['1 kg', '2 kg', '4 kg']) + '</div><svg class="le-svg vv-large vv-gl" data-prevent-swipe role="img" aria-label="Palet qui glisse sur la glace et marque sa position toutes les demi-secondes"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-r="1"', 'Relancer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cote() { L = estLarge(el); W = L ? 700 : 400; H = L ? 380 : 440; u = L ? 62 : 46; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); }
    function lance() { cote(); var ce = mode === 3 && !mi; x = ce ? W / u / 2 : .7; y = (H - 60) / u * (mode === 3 ? (mi ? .85 : .5) : .5) + (ce ? 2 : 0); v = [2, 0]; dir = [1, 0]; vm = v.slice(); tr = [[x, y, null, 0]]; trs = ''; t = 0; }
    function force() { if (main) { var a = main[0] / u - x, b = main[1] / u - y, d = Math.hypot(a, b); if (d < .3) { return [0, 0]; } var f = Math.min(2.5, d); return [a / d * f, b / d * f]; } var n = Math.hypot(v[0], v[1]) || 1; return mode === 1 ? [dir[0] * 1.2, dir[1] * 1.2] : mode === 2 ? [-dir[0] * 1.6, -dir[1] * 1.6] : mode === 3 ? [v[1] / n * 2, -v[0] / n * 2] : [0, 0]; }
    function dessin() {
      var b = boite(1, 1, W - 2, H - 62, T.creux === '#EEF2F7' ? '#F3F9FE' : '#ffffff14', T.bord, T.ep, 14), k = 44, r = L ? [17, 21, 26][mi] : [15, 18, 23][mi], n;
      tr.forEach(function (p) { if (p[2] && Math.hypot(p[2][0], p[2][1]) > .04) { b += fleche(p[0] * u, p[1] * u, p[0] * u + p[2][0] * k, p[1] * u + p[2][1] * k, T.u, T.epd); } b += rond(p[0] * u, p[1] * u, 4, T.a, T.cT, T.ep * .6); });
      b += rond(x * u, y * u, r, T.sombre === '#1E293B' ? '#475569' : '#fff8e8', T.cT, T.ep) + rond(x * u, y * u, r * .55, 'none', T.gris, T.ep);
      b += fleche(x * u, y * u, x * u + v[0] * k, y * u + v[1] * k, T.b, T.epd * 1.4); n = Math.hypot(F[0], F[1]); if (n > .05) { b += fleche(x * u, y * u, x * u + F[0] * 40, y * u + F[1] * 40, T.imp, T.epd * 1.4); }
      var by = H - 34, bx = L ? [70, 212, 354, 520] : [44, 130, 226, 336], D = tr.length > 1 ? tr[tr.length - 2][2] : null, dv = D ? Math.hypot(D[0], D[1]) : 0;
      [['force', dec(n, 1) + ' N', T.imp], ['masse', M[mi] + ' kg', T.txt], ['vitesse', dec(Math.hypot(v[0], v[1]), 1) + ' m/s', T.b], [L ? '\u0394v en 0,5 s' : '\u0394v', dec(dv, 1) + ' m/s', T.u]].forEach(function (a, i) { b += txt(T, bx[i], by, a[0], 14, T.gris) + txt(T, bx[i], by + 24, a[1], L ? 19 : 17, a[2]); });
      svg.innerHTML = b;
      var g = main ? 'La force tire le palet vers votre doigt. Regardez \u0394<i>v</i>&nbsp;: il la suit, mais la vitesse, elle, tarde à tourner.' : ['Sans force, le palet ne s\u2019arrête pas&nbsp;: <b>ligne droite, vitesse constante</b>. Posez le doigt sur la glace pour le tirer.', 'Force et \u0394<i>v</i> dans le sens du mouvement&nbsp;: les marques s\u2019écartent.', 'Force et \u0394<i>v</i> vers l\u2019arrière&nbsp;: le palet ralentit, s\u2019arrête, puis <b>repart en arrière</b>.', 'Force toujours de côté&nbsp;: le palet <b>tourne</b>, et la valeur de sa vitesse ne change pas.'][mode] + (mi && mode ? ' Avec ' + M[mi] + '&nbsp;kg, \u0394<i>v</i> est <b>' + M[mi] + ' fois plus petit</b>.' : ''); if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) {
      if (estLarge(el) !== L) { lance(); } dt = Math.min(dt, .05); var n = 4, i, h = dt / n; for (i = 0; i < n; i++) { F = force(); var a = 1 / M[mi]; if (mode === 3 && !main) { var s = Math.hypot(v[0], v[1]), w = -2 * a / (s || 1) * h, c = Math.cos(w), z = Math.sin(w); v = [v[0] * c - v[1] * z, v[0] * z + v[1] * c]; } else { v = [v[0] + F[0] * a * h, v[1] + F[1] * a * h]; } x += v[0] * h; y += v[1] * h; t += h; if (t >= .5) { t -= .5; tr[tr.length - 1][2] = [v[0] - vm[0], v[1] - vm[1]]; tr.push([x, y, null]); vm = v.slice(); if (tr.length > 26) { tr.shift(); } } }
      var hx = W / u, hy = (H - 60) / u, o = .5; if (x < -o || x > hx + o || y < -o || y > hy + o) { if (main || (mode === 0)) { x = x < -o ? hx + o * .9 : x > hx + o ? -o * .9 : x; y = y < -o ? hy + o * .9 : y > hy + o ? -o * .9 : y; tr = [[x, y, null]]; t = 0; vm = v.slice(); if (Math.hypot(v[0], v[1]) > 6) { lance(); } } else { lance(); } }
      dessin(); return true;
    }
    glisser(svg, function (a, b) { return b < H - 62 ? 0 : null; }, function (_, a, b) { main = [a, b]; if (T.suite) { T.suite(); } }, function () { main = null; mode = 0; actif(el, 'f', 0); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.closest('.nt-predi')) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-f')) { mode = +b.getAttribute('data-f'); actif(el, 'f', mode); lance(); if (mode === 3 && T.suite) { T.suite(); } } else if (b.hasAttribute('data-m')) { mi = +b.getAttribute('data-m'); actif(el, 'm', mi); lance(); } else { lance(); } F = force(); dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 'f', 0); actif(el, 'm', 0); lance(); dessin(); return { pas: pas, etat: function () { return 'f' + mode + ' m' + M[mi] + ' v' + v.map(function (q) { return q.toFixed(2); }) + ' x' + x.toFixed(1) + ' y' + y.toFixed(1) + ' dv ' + (tr.length > 1 ? tr[tr.length - 2][2].map(function (q) { return q.toFixed(2); }) : ''); } };
  };

  /* ---------- prévoir une trajectoire pas à pas ---------- */
  Vv.pas = function (el, T) {
    var LD = [.4, .3, .2, .1, .05, .02], kd = 0, f = 1, A = [[0, 0], [0, -9.81], [-2.5, -9.81]], pts, vs, n = 0, ac = 0, der = '', L, W, H, vu = 0;
    el.innerHTML = choixDe(T, 'f', ['aucune force', 'le poids', 'poids et vent']) + '<svg class="le-svg vv-large" role="img" aria-label="Trajectoire construite pas à pas comparée à la trajectoire réelle"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' vv-curs"><label class="le-cur"><span>réduire \u0394<i>t</i></span><input type="range" min="0" max="5" step="1" value="0"></label>' + bouton(T.go, 'data-n="1"', 'Un pas') + bouton(T.bt, 'data-n="2"', 'Jusqu\u2019au sol') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input'), auto = 0;
    function raz() { pts = [[0, 0]]; vs = [[3.6, 5.5]]; n = 0; auto = 0; }
    function fin() { var p = pts[pts.length - 1]; return pts.length > 1 && (p[1] < 0 || p[0] > 6.4 || p[1] > 3.4); }
    function un() { if (fin()) { return; } var p = pts[n], v = vs[n], d = LD[kd]; pts.push([p[0] + v[0] * d, p[1] + v[1] * d]); vs.push([v[0] + A[f][0] * d, v[1] + A[f][1] * d]); n++; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 372 : 330; var u = L ? 100 : 60, ox = L ? 44 : 26, oy = L ? 326 : 226, X = function (q) { return ox + q * u; }, Y = function (q) { return oy - q * u; }, b = '', q = '', t, i, d = LD[kd], e = L ? .1 : .12, z; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      b += trait(ox - 20, oy, W - 12, oy, T.trait, T.eps); for (t = 0; t < 2; t += .02) { var a = 3.6 * t + A[f][0] * t * t / 2, c = 5.5 * t + A[f][1] * t * t / 2; if (c < 0 || a > 6.4 || c > 3.4) { break; } q += (q ? 'L' : 'M') + f1(X(a)) + ' ' + f1(Y(c)); } b += chem(q, 'none', T.cour2, T.eps, ' stroke-dasharray="7 6"');
      q = ''; pts.forEach(function (p, i) { q += (i ? 'L' : 'M') + f1(X(p[0])) + ' ' + f1(Y(p[1])); }); b += chem(q, 'none', T.a, T.epd);
      if (kd < 3) { pts.forEach(function (p, i) { if (i < n) { z = [A[f][0] * d, A[f][1] * d]; b += fleche(X(p[0]), Y(p[1]), X(p[0] + z[0] * e), Y(p[1] + z[1] * e), T.u, T.epd); } }); }
      pts.forEach(function (p) { b += rond(X(p[0]), Y(p[1]), kd < 3 ? 6 : kd < 4 ? 4 : 2.6, T.a, T.cT, T.ep * .7); }); var p = pts[n], v = vs[n]; if (!fin()) { b += fleche(X(p[0]), Y(p[1]), X(p[0] + v[0] * e), Y(p[1] + v[1] * e), T.b, T.epd * 1.4) + rond(X(p[0]), Y(p[1]), 7, T.a, T.cT, T.ep); }
      var lx = L ? 500 : 16, ly = L ? 34 : 268; [[T.cour2, 'mouvement réel', ' stroke-dasharray="7 6"'], [T.a, 'construction pas à pas', '']].forEach(function (a, i) { var x1 = L ? lx : [16, 182][i], y1 = L ? ly + i * 26 : ly; b += trait(x1, y1 - 5, x1 + 26, y1 - 5, a[0], T.epd, a[2]) + txt(T, x1 + 34, y1, a[1].replace(L ? '~' : 'construction ', ''), 14, T.gris, 'start'); });
      b += txt(T, L ? lx : 16, L ? ly + 58 : ly + 36, '\u0394t = ' + dec(d, 2) + ' s', 18, T.txt, 'start') + txt(T, L ? lx : 182, L ? ly + 84 : ly + 36, n + (n > 1 ? ' pas' : ' pas'), 18, T.a, 'start'); svg.innerHTML = b;
      var g = f === 0 ? (n ? 'Aucune force, aucun \u0394<i>v</i>&nbsp;: les pas sont tous <b>identiques</b>, en ligne droite.' : 'On connaît la position et la vitesse de départ. Rien d\u2019autre n\u2019agit.') : !n ? 'On connaît la position, la vitesse de départ et ' + (f === 1 ? 'le poids' : 'les forces') + '. Construisons la suite.' : !fin() ? 'À chaque pas&nbsp;: avancer de <i>v</i>\u202f×\u202f\u0394<i>t</i>, puis ajouter \u0394<i>v</i> à la vitesse.' : kd < 2 ? 'L\u2019allure est bonne, mais on a fait comme si la vitesse restait constante pendant chaque pas. <b>Réduire \u0394<i>t</i>.</b>' : kd < 4 ? 'Pas plus courts, écart plus petit.' : 'Avec des pas très courts, la construction <b>rejoint le mouvement réel</b>.'; if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (auto) { ac += dt; var h = Math.max(.012, LD[kd] * .8); while (ac > h && !fin()) { ac -= h; un(); } if (fin()) { auto = 0; } dessin(); } else if (estLarge(el) !== L) { dessin(); } return true; }
    r.addEventListener('input', function () { kd = +r.value; raz(); auto = 1; ac = 0; if (kd > 2 && !vu) { vu = 1; if (T.suite) { T.suite(); } } dessin(); if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.closest('.nt-predi')) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-f')) { f = +b.getAttribute('data-f'); actif(el, 'f', f); raz(); } else if (b.getAttribute('data-n') === '1') { if (fin()) { raz(); } else { un(); } } else { raz(); auto = 1; ac = 0; } dessin(); if (T.reveil) { T.reveil(); } });
    raz(); actif(el, 'f', 1); dessin(); return { pas: pas, etat: function () { var p = pts[n]; return 'f' + f + ' dt' + LD[kd] + ' n' + n + ' fin ' + p.map(function (q) { return q.toFixed(2); }); } };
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
  [['lab-tangente', 'tangente', 'quand \u0394<i>t</i> devient très petit, le vecteur <i>v</i> se couche&nbsp;:', ['le long de la trajectoire', 'vers l\u2019intérieur du virage', 'à l\u2019horizontale'], 0],
    ['lab-dv', 'dv', 'une voiture tourne à vitesse constante. La valeur de \u0394<i>v</i> est&nbsp;:', ['nulle', 'non nulle', 'négative'], 1],
    ['lab-chrono', 'chrono', 'une voiture suit un virage à vitesse constante. \u0394<i>v</i> pointe&nbsp;:', ['vers l\u2019avant', 'vers l\u2019extérieur du virage', 'vers l\u2019intérieur du virage'], 2],
    ['lab-palet', 'palet', 'on pousse le palet en permanence de côté, à angle droit de sa vitesse. Il&nbsp;:', ['accélère', 'tourne en rond', 'finit par s\u2019arrêter'], 1],
    ['lab-pas', 'pas', 'pour prévoir un mouvement, il suffit de connaître les forces et&nbsp;:', ['la position de départ', 'la position et la vitesse de départ', 'toute la trajectoire'], 1]].forEach(function (d) {
    var root = document.getElementById(d[0]), a, pred; if (!root) { return; }
    a = Vv[d[1]]($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } } }));
    if (d[2]) { pred = Prediction(root, $(root, '.le-w').firstElementChild, d[2], d[3], d[4]); }
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  });


  function u(x, n, w) { return '$\\pu{' + x.toFixed(n).replace('.', ',') + ' ' + w + '}$'; }

  /* =================== variation de vitesse =================== */
  (function () {
    var root = document.getElementById('tr-dv'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var a = hasard([4, 5, 6]), b = a + hasard([2, 3]), c = hasard([8, 9, 10]), d = c - hasard([3, 5]), e = hasard([4, 6, 8]), g = hasard([3, 5]), t = hasard([[3, 4, 5], [6, 8, 10]]);
      return shuffle([
        ['En ligne droite, la vitesse passe de ' + u(a, 0, 'm/s') + ' à ' + u(b, 0, 'm/s') + ' sans changer de sens. $\\overrightarrow{\\Delta v}$ vaut…', [u(b - a, 0, 'm/s') + ', vers l\u2019avant', u(b - a, 0, 'm/s') + ', vers l\u2019arrière', u(a + b, 0, 'm/s') + ', vers l\u2019avant'], 'Il a fallu ajouter ' + (b - a) + ' à ' + a + '.'],
        ['Un vélo freine en ligne droite, de ' + u(c, 0, 'm/s') + ' à ' + u(d, 0, 'm/s') + '. $\\overrightarrow{\\Delta v}$ est dirigé…', ['vers l\u2019arrière', 'vers l\u2019avant', 'nulle part&nbsp;: il est nul'], 'Vers l\u2019arrière, avec une valeur de $' + c + ' - ' + d + ' = \\pu{' + (c - d) + ' m/s}$.'],
        ['Une balle arrive sur un mur à ' + u(e, 0, 'm/s') + ' et repart en sens inverse à ' + u(g, 0, 'm/s') + '. $\\overrightarrow{\\Delta v}$ a pour valeur…', [u(e + g, 0, 'm/s'), u(Math.abs(e - g), 0, 'm/s'), u(e, 0, 'm/s')], 'Il faut annuler ' + e + ', puis donner ' + g + ' dans l\u2019autre sens.'],
        ['$\\vec{v_1}$ et $\\vec{v_2}$ ont la même valeur mais pas la même direction. $\\overrightarrow{\\Delta v}$ est…', ['non nul', 'nul', 'impossible à construire'], 'Pour changer de direction, il faut bien ajouter quelque chose.'],
        ['Une voiture roule vers le nord à ' + u(t[0], 0, 'm/s') + ', puis vers l\u2019est à ' + u(t[1], 0, 'm/s') + '. $\\overrightarrow{\\Delta v}$ a pour valeur…', [u(t[2], 0, 'm/s'), u(t[1] - t[0], 0, 'm/s'), u(t[0] + t[1], 0, 'm/s')], 'Les deux flèches sont les côtés d\u2019un angle droit, $\\overrightarrow{\\Delta v}$ est l\u2019hypoténuse&nbsp;: $\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = ' + t[2] + '$.'],
        ['Pour construire $\\overrightarrow{\\Delta v}$, on trace $\\vec{v_1}$ et $\\vec{v_2}$ depuis le même point, puis une flèche…', ['de la pointe de $\\vec{v_1}$ à celle de $\\vec{v_2}$', 'de la pointe de $\\vec{v_2}$ à celle de $\\vec{v_1}$', 'qui prolonge $\\vec{v_2}$'], '$\\vec{v_1} + \\overrightarrow{\\Delta v} = \\vec{v_2}$&nbsp;: la flèche part de la fin de la première.']]);
    });
  })();

  /* =================== forces et variation de vitesse =================== */
  (function () {
    var root = document.getElementById('tr-lien'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var F = hasard([10, 20, 30]), m = hasard([2, 4, 5]), t = hasard([.1, .2, .5]), M = hasard([50, 60, 80]), w = hasard([2, 3]), D = hasard([.5, 2]), k = hasard([2, 3, 4]);
      return shuffle([
        ['Une force résultante de ' + u(F, 0, 'N') + ' agit pendant ' + u(t, 1, 's') + ' sur $\\pu{' + m + ' kg}$. La vitesse varie d\u2019environ…', [u(F * t / m, 2, 'm/s'), u(F * t * m, 0, 'm/s'), u(m / F / t, 2, 'm/s')], '$\\Delta v \\approx \\dfrac{F \\times \\Delta t}{m} = \\dfrac{' + F + ' \\times ' + virg(t, 1) + '}{' + m + '}$.'],
        ['La vitesse d\u2019un sprinteur de $\\pu{' + M + ' kg}$ augmente de ' + u(w, 0, 'm/s') + ' en ' + u(D, 1, 's') + '. La résultante des forces vaut environ…', [u(M * w / D, 0, 'N'), u(M * w * D, 0, 'N'), u(M / w, 0, 'N')], '$F \\approx m\\,\\dfrac{\\Delta v}{\\Delta t} = ' + M + ' \\times \\dfrac{' + w + '}{' + virg(D, 1) + '}$.'],
        ['Même force, même durée, mais une masse ' + k + ' fois plus grande. $\\Delta v$ est…', [k + ' fois plus petit', k + ' fois plus grand', 'inchangé'], 'La masse est au dénominateur&nbsp;: elle résiste à la variation de vitesse.'],
        ['Un train file en ligne droite à $\\pu{300 km/h}$, à vitesse constante. La somme des forces qu\u2019il subit est…', ['nulle', 'dirigée vers l\u2019avant', 'très grande'], 'La poussée du moteur compense exactement les frottements.'],
        ['Une balle lancée en l\u2019air est en train de monter. Sans frottements, la résultante des forces est dirigée…', ['vers le bas', 'vers le haut', 'dans le sens de la vitesse'], 'Seul le poids agit. C\u2019est lui qui ralentit la balle.'],
        ['Un système tourne à vitesse constante. La somme des forces est…', ['non nulle, vers l\u2019intérieur du virage', 'nulle', 'non nulle, vers l\u2019avant'], 'La direction de la vitesse change, donc $\\overrightarrow{\\Delta v} \\neq \\vec{0}$.']]);
    });
  })();

  /* =================== quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Le vecteur vitesse d\u2019un point est toujours…', ['tangent à la trajectoire', 'perpendiculaire à la trajectoire', 'dirigé comme la force'], 'C\u2019est la limite du déplacement pendant une durée très courte.'],
      ['Une balle tombe dans un train qui roule à vitesse constante. Vue du quai, sa trajectoire est…', ['une courbe', 'une droite verticale', 'une droite horizontale'], 'Elle avance avec le train pendant qu\u2019elle tombe.'],
      ['Sur une chronophotographie, les positions sont alignées et de plus en plus serrées. Le mouvement est…', ['rectiligne ralenti', 'rectiligne uniforme', 'circulaire'], 'Même durée, distance de plus en plus petite.'],
      ['Le vecteur variation de vitesse entre M\u2081 et M\u2082 est…', ['$\\vec{v_2} - \\vec{v_1}$', '$\\vec{v_1} - \\vec{v_2}$', '$\\vec{v_1} + \\vec{v_2}$'], 'Ce qu\u2019il faut ajouter à la première vitesse pour obtenir la seconde.'],
      ['Dans un virage pris à vitesse constante, $\\overrightarrow{\\Delta v}$ est…', ['dirigé vers l\u2019intérieur du virage', 'nul', 'dirigé vers l\u2019extérieur du virage'], 'La valeur ne change pas, la direction si.'],
      ['Si la somme des forces sur un système en mouvement devient nulle, il…', ['continue en ligne droite à vitesse constante', 's\u2019arrête aussitôt', 'ralentit doucement'], 'C\u2019est le principe d\u2019inertie.'],
      ['La somme des forces a la même direction et le même sens que…', ['$\\overrightarrow{\\Delta v}$', '$\\vec{v}$', 'le déplacement'], '$\\sum \\vec{F} \\approx m\\,\\dfrac{\\overrightarrow{\\Delta v}}{\\Delta t}$, et $\\dfrac{m}{\\Delta t}$ est positif.'],
      ['Un newton équivaut à…', ['$\\pu{1 kg*m*s-2}$', '$\\pu{1 kg*m*s-1}$', '$\\pu{1 kg*s-1}$'], 'Une masse, fois une vitesse, divisée par une durée.'],
      ['Au sommet de sa trajectoire, un ballon lancé en cloche subit une résultante…', ['verticale, vers le bas', 'nulle', 'horizontale'], 'Le poids ne prend pas de pause.'],
      ['On tombe moins durement sur un matelas parce que…', ['la vitesse s\u2019annule en une durée plus longue', 'la variation de vitesse est plus petite', 'la masse diminue'], 'Même $\\Delta v$, durée plus grande, donc force plus petite.'],
      ['Une même poussée agit sur un chariot vide et sur un chariot plein. Le chariot plein…', ['gagne moins de vitesse', 'gagne plus de vitesse', 'gagne autant de vitesse'], 'La masse résiste au changement de vitesse.'],
      ['Sans air, une plume et un marteau tombent ensemble parce que…', ['le poids et l\u2019inertie sont tous deux proportionnels à la masse', 'ils ont le même poids', 'ils n\u2019ont plus de poids'], '$m g \\approx m\\,\\dfrac{\\Delta v}{\\Delta t}$&nbsp;: la masse disparaît.'],
      ['La relation $\\sum \\vec{F} \\approx m\\,\\dfrac{\\overrightarrow{\\Delta v}}{\\Delta t}$ est d\u2019autant plus exacte que…', ['$\\Delta t$ est petit', '$\\Delta t$ est grand', 'la vitesse est grande'], 'Sur une durée courte, les forces n\u2019ont pas le temps de changer.'],
      ['La Lune ne s\u2019éloigne pas en ligne droite parce que…', ['la Terre l\u2019attire sans arrêt', 'aucune force n\u2019agit sur elle', 'elle est trop lourde'], 'Sa variation de vitesse est toujours dirigée vers la Terre.']
    ], 8);
  })();

})();
</script>
