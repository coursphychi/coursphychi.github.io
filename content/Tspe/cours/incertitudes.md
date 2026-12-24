+++
title = "Incertitudes"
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
/* incertitudes */
.ph-large { max-width: 760px; } .le-w svg text { user-select: none; -webkit-user-select: none; }
.le-w .le-cur span { width: auto; min-width: 0; flex: none; white-space: nowrap; } .le-w .le-rang { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.3em 1.2em; } .le-w .le-cur input { width: 13em; flex: 0 1 13em; min-width: 5em; } .le-w .le-cur { max-width: 100%; }
.le-w .in-nom { display: inline-block; font-size: 0.9em; color: #64748B; } .le-w button:disabled { opacity: 0.45; }
.ph-t td, .ph-t th { text-align: center; }
.le-w .le-m { min-height: 3.2em; }
.in-src { margin: 0 0 0.5em; font-style: italic; color: #475569; } .in-src a { font-style: normal; font-size: 0.9em; white-space: nowrap; }
.in-attend > :not(.nt-predi) { display: none; }
.in-voir a { display: inline-block; margin: 0.2em 0.5em 0.2em 0; padding: 0.3em 0.9em; border: 1px solid #CBD5E1; border-radius: 999px; font-size: 0.92em; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Deux chronomètres, un même coureur&nbsp;: 9,58 s pour l'un, 9,61 s pour l'autre. Aucun n'est en panne. Un nombre seul ne dit pas tout&nbsp;: il faut savoir à combien près.</p>

## Des mesures jamais tout à fait identiques {.nt-h2}

### Recommencer {.nt-h3}

<p>Un pendule oscille. Combien de temps dure une oscillation&nbsp;? Chronométrez, puis recommencez dans les mêmes conditions.</p>

<div class="nt-lab" id="lab-chrono">
<p class="nt-tag"><i class="fa-solid fa-stopwatch"></i>Animation</p>
<p class="nt-lab-title">Chronométrer un pendule</p>
<div class="le-w"></div>
</div>

<p>Le pendule n'a pas changé. Le chronomètre non plus. Pourtant les durées diffèrent&nbsp;: votre doigt part tantôt un peu trop tôt, tantôt un peu trop tard.</p>

<p>Il en va de même pour toute mesure. Huit élèves cherchent, chacun à leur tour, la position où l'image donnée par une même lentille est la plus nette. Ils notent la distance entre la lentille et l'écran&nbsp;:</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 640 112" role="img" aria-label="Huit distances mesurées, de 12,3 à 16,4 centimètres" font-family="system-ui, sans-serif"><path d="M40.0 78.0L600.0 78.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M40.0 78.0L40.0 83.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="40.0" y="99.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">12</text><path d="M152.0 78.0L152.0 83.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="152.0" y="99.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">13</text><path d="M264.0 78.0L264.0 83.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="264.0" y="99.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">14</text><path d="M376.0 78.0L376.0 83.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="376.0" y="99.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">15</text><path d="M488.0 78.0L488.0 83.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="488.0" y="99.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">16</text><path d="M600.0 78.0L600.0 83.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="600.0" y="99.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">17 cm</text><circle cx="73.6" cy="68.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="73.6" y="50.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">12,3</text><circle cx="163.2" cy="68.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="163.2" y="50.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">13,1</text><circle cx="241.6" cy="68.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="241.6" y="50.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">13,8</text><circle cx="286.4" cy="68.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="286.4" y="50.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">14,2</text><circle cx="342.4" cy="68.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="342.4" y="50.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">14,7</text><circle cx="364.8" cy="68.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="364.8" y="28.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">14,9</text><path d="M364.8 34.0L364.8 59.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><circle cx="443.2" cy="68.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="443.2" y="50.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">15,6</text><circle cx="532.8" cy="68.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="532.8" y="50.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">16,4</text></svg>

<p>Aucune de ces valeurs n'est «&nbsp;la bonne&nbsp;». Elles disent toutes la même chose&nbsp;: la distance cherchée est autour de $\pu{14 cm}$, et l'on ne peut pas être beaucoup plus précis.</p>

### Deux sortes d'erreurs {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 620 120" role="img" aria-label="L’erreur est l’écart entre la valeur mesurée et la valeur vraie, inconnue" font-family="system-ui, sans-serif"><path d="M30.0 76.0L590.0 76.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M400.0 24.0L400.0 76.0" stroke="#CF3F3F" stroke-width="1.2" stroke-linecap="round" fill="none" stroke-dasharray="4 4"/><text x="400.0" y="102.0" font-size="13.5" fill="#CF3F3F" text-anchor="middle" font-weight="400">valeur vraie, inconnue</text><circle cx="210.0" cy="76.0" r="5" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="210.0" y="102.0" font-size="13.5" fill="#2F7FC9" text-anchor="middle" font-weight="400">valeur mesurée</text><path d="M214.0 46.0L393.0 46.0" stroke="#64748B" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="M388.5 49.4L395.0 46.0L388.5 42.6" fill="none" stroke="#64748B" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><text x="305.0" y="36.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">erreur</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<b>erreur de mesure</b> est <span class="imp nt-hole">l'écart entre la valeur mesurée et la valeur vraie</span>.</p>
</div>

<p>La valeur vraie est justement ce que l'on cherche. On ne connaît donc jamais l'erreur commise. Mais on peut distinguer deux façons de se tromper.</p>

<p>Mesurer, c'est un peu tirer à l'arc. Le centre de la cible est la valeur vraie, et chaque flèche est une mesure. Un tir peut manquer le centre parce que la main tremble, ou parce que le viseur est déréglé.</p>

<div class="nt-lab" id="lab-cible">
<p class="nt-tag"><i class="fa-solid fa-bullseye"></i>Animation</p>
<p class="nt-lab-title">Viser juste, viser serré</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>Les <b>erreurs aléatoires</b> changent d'une mesure à l'autre, comme la main qui tremble. Elles <span class="imp nt-hole">dispersent</span> les résultats.</li>
<li>Les <b>erreurs systématiques</b> sont les mêmes à chaque mesure, comme le viseur déréglé. Elles <span class="imp nt-hole">décalent</span> tous les résultats dans le même sens.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 700 196" role="img" aria-label="Quatre cibles : fidèle et juste, fidèle seulement, juste seulement, ni l’un ni l’autre" font-family="system-ui, sans-serif"><circle cx="90.0" cy="76.0" r="66.0" fill="#FEF9F8" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="90.0" cy="76.0" r="49.5" fill="#fff" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="90.0" cy="76.0" r="33.0" fill="#FCEFED" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="90.0" cy="76.0" r="16.5" fill="#fff" stroke="#E9B9B3" stroke-width="0.9"/><path d="M86.0 76.0L94.0 76.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M90.0 72.0L90.0 80.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><circle cx="89.0" cy="82.4" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="82.9" cy="80.8" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="86.9" cy="73.4" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="99.7" cy="75.9" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="88.2" cy="79.3" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="95.1" cy="74.8" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="91.9" cy="69.2" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="86.3" cy="72.3" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="90.0" y="166.0" font-size="13.5" fill="#0E8F63" text-anchor="middle" font-weight="400">fidèle</text><text x="90.0" y="186.0" font-size="13.5" fill="#0E8F63" text-anchor="middle" font-weight="400">juste</text><circle cx="263.0" cy="76.0" r="66.0" fill="#FEF9F8" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="263.0" cy="76.0" r="49.5" fill="#fff" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="263.0" cy="76.0" r="33.0" fill="#FCEFED" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="263.0" cy="76.0" r="16.5" fill="#fff" stroke="#E9B9B3" stroke-width="0.9"/><path d="M259.0 76.0L267.0 76.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M263.0 72.0L263.0 80.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><circle cx="296.3" cy="56.0" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="290.2" cy="54.4" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="294.2" cy="47.0" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="307.0" cy="49.5" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="295.5" cy="52.9" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="302.4" cy="48.4" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="299.2" cy="42.8" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="293.6" cy="45.9" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="263.0" y="166.0" font-size="13.5" fill="#0E8F63" text-anchor="middle" font-weight="400">fidèle</text><text x="263.0" y="186.0" font-size="13.5" fill="#CF3F3F" text-anchor="middle" font-weight="400">pas juste</text><circle cx="436.0" cy="76.0" r="66.0" fill="#FEF9F8" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="436.0" cy="76.0" r="49.5" fill="#fff" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="436.0" cy="76.0" r="33.0" fill="#FCEFED" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="436.0" cy="76.0" r="16.5" fill="#fff" stroke="#E9B9B3" stroke-width="0.9"/><path d="M432.0 76.0L440.0 76.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M436.0 72.0L436.0 80.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><circle cx="407.4" cy="68.0" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="451.3" cy="40.8" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="432.0" cy="41.7" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="461.5" cy="100.1" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="467.6" cy="83.3" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="444.8" cy="88.5" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="417.8" cy="98.7" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="405.5" cy="86.9" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="436.0" y="166.0" font-size="13.5" fill="#CF3F3F" text-anchor="middle" font-weight="400">pas fidèle</text><text x="436.0" y="186.0" font-size="13.5" fill="#0E8F63" text-anchor="middle" font-weight="400">juste</text><circle cx="609.0" cy="76.0" r="66.0" fill="#FEF9F8" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="609.0" cy="76.0" r="49.5" fill="#fff" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="609.0" cy="76.0" r="33.0" fill="#FCEFED" stroke="#E9B9B3" stroke-width="0.9"/><circle cx="609.0" cy="76.0" r="16.5" fill="#fff" stroke="#E9B9B3" stroke-width="0.9"/><path d="M605.0 76.0L613.0 76.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M609.0 72.0L609.0 80.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><circle cx="638.5" cy="88.4" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="652.8" cy="60.3" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="643.9" cy="45.9" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="644.7" cy="38.2" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="617.3" cy="21.2" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="608.9" cy="45.0" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="644.3" cy="73.1" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="643.3" cy="46.0" r="3.9" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="609.0" y="166.0" font-size="13.5" fill="#CF3F3F" text-anchor="middle" font-weight="400">pas fidèle</text><text x="609.0" y="186.0" font-size="13.5" fill="#CF3F3F" text-anchor="middle" font-weight="400">pas juste</text></svg>

<div class="nt-scroll"><table class="av-t sy-tt ph-t">
<tbody>
<tr><th></th><th>Erreurs faibles</th><th>On dit que la mesure est</th><th>Exemples de causes</th></tr>
<tr><td>Erreurs aléatoires</td><td>résultats groupés</td><td><span class="imp nt-hole">fidèle</span></td><td>réflexes, appréciation de la netteté, lecture entre deux graduations</td></tr>
<tr><td>Erreurs systématiques</td><td>résultats centrés sur la valeur vraie</td><td><span class="imp nt-hole">juste</span></td><td>balance mal tarée, règle dont on part de 1 au lieu de 0, chronomètre qui avance</td></tr>
</tbody></table></div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Au laboratoire, la cible est invisible&nbsp;: on ne voit que les flèches. Répéter les mesures fait apparaître les erreurs aléatoires, jamais les erreurs systématiques. Une balance mal tarée se trompe toujours de la même façon&nbsp;: ses résultats sont bien groupés, et tous faux. Pour débusquer ce décalage, il faut changer de méthode ou d'appareil, ou mesurer un objet déjà connu.</p>
</div>

### L'incertitude-type {.nt-h3}

<p>On ne peut pas connaître l'erreur. On peut en revanche estimer sa taille habituelle.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<b>incertitude-type</b> d'une grandeur $x$, notée $u(x)$, estime <span class="imp nt-hole">la dispersion des valeurs que l'on peut raisonnablement attribuer à $x$</span>. Elle s'exprime <span class="imp nt-hole">dans la même unité</span> que $x$.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 620 132" role="img" aria-label="Intervalle centré sur la valeur mesurée, de largeur deux fois l’incertitude-type" font-family="system-ui, sans-serif"><rect x="180.0" y="46.0" width="260.0" height="40.0" rx="0" fill="#FBE6D8" stroke="none" stroke-width="1"/><path d="M180.0 46.0L180.0 86.0" stroke="#E3B08F" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M440.0 46.0L440.0 86.0" stroke="#E3B08F" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M30.0 86.0L590.0 86.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><circle cx="310.0" cy="86.0" r="5" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="310.0" y="114.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">x</text><text x="180.0" y="114.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">x − u(x)</text><text x="440.0" y="114.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">x + u(x)</text><path d="M245.0 34.0L184.0 34.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M188.5 30.6L182.0 34.0L188.5 37.4" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M245.0 34.0L306.0 34.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M301.5 37.4L308.0 34.0L301.5 30.6" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M375.0 34.0L314.0 34.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M318.5 30.6L312.0 34.0L318.5 37.4" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M375.0 34.0L436.0 34.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M431.5 37.4L438.0 34.0L431.5 30.6" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><text x="245.0" y="24.0" font-size="15" fill="#B9581B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">u(x)</text><text x="375.0" y="24.0" font-size="15" fill="#B9581B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">u(x)</text></svg>

<p>L'intervalle $[x - u(x)\,;\,x + u(x)]$ rassemble des valeurs plausibles. Ses bords ne sont pas des murs&nbsp;: la valeur vraie peut très bien se trouver un peu au-delà. Elle est en revanche très rarement à plus de deux ou trois incertitudes-types.</p>

<p class="nt-note">Le $u$ vient de l'anglais <i>uncertainty</i>. Et «&nbsp;type&nbsp;» a le même sens que dans «&nbsp;écart-type&nbsp;»&nbsp;: une valeur typique.</p>

## Évaluer une incertitude-type {.nt-h2}

<p>Il y a deux façons de faire. Si l'on dispose de plusieurs mesures, on regarde leur dispersion&nbsp;: c'est une évaluation de <b>type A</b>. Si l'on n'a qu'une mesure, on raisonne sur l'appareil&nbsp;: c'est une évaluation de <b>type B</b>.</p>

### Type A : répéter la mesure {.nt-h3}

<p>Quelle valeur annoncer à partir de huit résultats&nbsp;? Leur moyenne $\overline{x}$&nbsp;: les écarts vers le haut et vers le bas s'y compensent en grande partie.</p>

<p>Et avec quelle incertitude&nbsp;? Regardez ce qui change, et ce qui ne change pas, quand le nombre de mesures augmente.</p>

<div class="nt-lab" id="lab-releve">
<p class="nt-tag"><i class="fa-solid fa-ruler-horizontal"></i>Animation</p>
<p class="nt-lab-title">Accumuler les mesures</p>
<div class="le-w"></div>
</div>

<p>Deux nombres racontent deux choses différentes.</p>

<ul class="nt-facts">
<li>L'<b>écart-type expérimental</b> $s$ décrit la dispersion des mesures. Il dépend de l'adresse des expérimentateurs, pas du nombre de mesures.</li>
<li>L'<b>incertitude-type sur la moyenne</b> diminue quand le nombre de mesures augmente.</li>
</ul>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Évaluation de type A</p>
<p class="nt-center nt-hole-bloc">$u(\overline{x}) = \dfrac{s}{\sqrt{n}}$</p>
<p>$n$&nbsp;: <span class="imp nt-hole">nombre de mesures</span>&nbsp;; $s$&nbsp;: <span class="imp nt-hole">écart-type expérimental</span> des mesures, dans la même unité que $x$.</p>
</div>

<p>Quatre fois plus de mesures ne divise l'incertitude que par deux. C'est la racine carrée qui le dit&nbsp;: chaque progrès coûte plus cher que le précédent.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: évaluer une incertitude-type à partir d'une série</p>
<ol class="nt-steps">
<li><p><b>Entrer les mesures</b> dans une liste de la calculatrice. Voir <a href="https://presentationssite.github.io/1spe/calculette/">Calculette</a> pour les modèles TI, NumWorks et Casio.</p></li>
<li><p><b>Lire la moyenne et l'écart-type expérimental</b> ($Sx$ ou $s$, et non $\sigma$). Pour les huit distances&nbsp;: ${\overline{f'} = \pu{14,375 cm}}$ et ${s = \pu{1,324 cm}}$.</p></li>
<li><p><b>Diviser par $\sqrt{n}$</b>&nbsp;: $u(f') = \dfrac{\pu{1,324}}{\sqrt{8}} = \pu{0,468 cm}$.</p></li>
</ol>
<svg class="nt-svg nt-svg-l" viewBox="0 0 640 166" role="img" aria-label="Les huit mesures, leur moyenne, la bande de l’écart-type et celle, plus étroite, de l’incertitude-type" font-family="system-ui, sans-serif"><rect x="157.7" y="62.0" width="296.6" height="66.0" rx="0" fill="#DDF3E7" stroke="none" stroke-width="1"/><path d="M157.7 62.0L157.7 128.0" stroke="#A9DCC4" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M454.3 62.0L454.3 128.0" stroke="#A9DCC4" stroke-width="1" stroke-linecap="round" fill="none"/><rect x="253.6" y="62.0" width="104.9" height="66.0" rx="0" fill="#F9D9C4" stroke="none" stroke-width="1"/><path d="M253.6 62.0L253.6 128.0" stroke="#E3B08F" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M358.4 62.0L358.4 128.0" stroke="#E3B08F" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M306.0 26.0L306.0 128.0" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="306.0" y="17.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">moyenne</text><path d="M40.0 128.0L600.0 128.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M40.0 128.0L40.0 133.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="40.0" y="149.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">12</text><path d="M152.0 128.0L152.0 133.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="152.0" y="149.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">13</text><path d="M264.0 128.0L264.0 133.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="264.0" y="149.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">14</text><path d="M376.0 128.0L376.0 133.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="376.0" y="149.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">15</text><path d="M488.0 128.0L488.0 133.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="488.0" y="149.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">16</text><path d="M600.0 128.0L600.0 133.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="600.0" y="149.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">17 cm</text><circle cx="73.6" cy="118.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="163.2" cy="118.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="241.6" cy="118.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="286.4" cy="118.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="342.4" cy="118.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="364.8" cy="118.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="443.2" cy="118.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><circle cx="532.8" cy="118.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><path d="M306.0 52.0L160.7 52.0" stroke="#0E8F63" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M165.2 48.6L158.7 52.0L165.2 55.4" fill="none" stroke="#0E8F63" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M306.0 52.0L451.3 52.0" stroke="#0E8F63" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M446.8 55.4L453.3 52.0L446.8 48.6" fill="none" stroke="#0E8F63" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><text x="472.3" y="57.0" font-size="15" fill="#0E8F63" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">± s</text><path d="M306.0 38.0L256.6 38.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M261.1 34.6L254.6 38.0L261.1 41.4" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M306.0 38.0L355.4 38.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M350.9 41.4L357.4 38.0L350.9 34.6" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><text x="376.4" y="43.0" font-size="15" fill="#B9581B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">± u</text></svg>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi $n-1$ dans l'écart-type expérimental ?</span></summary>
<div class="nt-d-body">
<div class="nt-scroll"><p class="nt-center sy-eq">$s = \sqrt{\dfrac{(x_1 - \overline{x})^2 + (x_2 - \overline{x})^2 + \dots + (x_n - \overline{x})^2}{n - 1}}$</p></div>
<p>Il faudrait compter les écarts à partir de la valeur vraie. On ne la connaît pas, alors on les compte à partir de $\overline{x}$, qui se place toujours au milieu des mesures. Les écarts obtenus sont un peu trop petits. Diviser par $n - 1$ au lieu de $n$ compense exactement ce défaut sur les carrés.</p>
<p class="in-voir"><a href="https://presentationssite.github.io/1spe/incertitudes-ecart-type/"><i class="fas fa-person-chalkboard"></i>&nbsp;Pourquoi n − 1 ?</a> <a href="https://www.youtube.com/watch?v=bEDXykqj6o4"><i class="fa-brands fa-youtube"></i>&nbsp;la vidéo</a></p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi $\sqrt{n}$ ?</span></summary>
<div class="nt-d-body">
<p>Deux erreurs indépendantes ne s'ajoutent pas bout à bout&nbsp;: l'une peut être vers le haut, l'autre vers le bas. Elles se composent comme les deux côtés d'un angle droit. La somme de $n$ erreurs de taille $s$ ne vaut donc pas $n\,s$, mais $\sqrt{n}\,s$. Pour la moyenne, on divise par $n$&nbsp;: il reste $\dfrac{\sqrt{n}\,s}{n} = \dfrac{s}{\sqrt{n}}$.</p>
<p class="in-voir"><a href="https://presentationssite.github.io/1spe/incertitudes-moyenne/"><i class="fas fa-person-chalkboard"></i>&nbsp;Pourquoi répéter les mesures ?</a> <a href="https://www.youtube.com/watch?v=g5kIh7sjPwQ"><i class="fa-brands fa-youtube"></i>&nbsp;la vidéo</a></p>
</div>
</details>

### Type B : une seule mesure {.nt-h3}

<p>Une tige est posée contre une règle graduée en millimètres. On lit $\pu{52 mm}$. Que sait-on, au juste&nbsp;? Que son bout est plus proche de 52 que de 51 ou de 53.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 620 154" role="img" aria-label="Le bout d’une tige tombe quelque part dans une demi-graduation de part et d’autre de 52 mm" font-family="system-ui, sans-serif"><rect x="10.0" y="16.0" width="345.0" height="30.0" rx="2" fill="#FDF0E6" stroke="#DDB193" stroke-width="1"/><rect x="10.0" y="54.0" width="600.0" height="46.0" rx="3" fill="#FDF8E8" stroke="#CDB46C" stroke-width="1"/><rect x="235.0" y="54.5" width="150.0" height="45.0" rx="0" fill="#DDF3E7" stroke="none" stroke-width="1"/><path d="M355.0 12.0L355.0 54.0" stroke="#DDB193" stroke-width="1" stroke-linecap="round" fill="none" stroke-dasharray="4 4"/><path d="M160.0 54.0L160.0 69.0" stroke="#64748B" stroke-width="1" stroke-linecap="round" fill="none"/><text x="160.0" y="88.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">51</text><path d="M310.0 54.0L310.0 69.0" stroke="#64748B" stroke-width="1" stroke-linecap="round" fill="none"/><text x="310.0" y="88.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">52 mm</text><path d="M460.0 54.0L460.0 69.0" stroke="#64748B" stroke-width="1" stroke-linecap="round" fill="none"/><text x="460.0" y="88.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">53</text><path d="M272.5 114.0L238.0 114.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M242.5 110.6L236.0 114.0L242.5 117.4" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M272.5 114.0L307.0 114.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M302.5 117.4L309.0 114.0L302.5 110.6" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M347.5 114.0L313.0 114.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M317.5 110.6L311.0 114.0L317.5 117.4" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M347.5 114.0L382.0 114.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M377.5 117.4L384.0 114.0L377.5 110.6" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><text x="272.5" y="138.0" font-size="16" fill="#B9581B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">a</text><text x="347.5" y="138.0" font-size="16" fill="#B9581B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">a</text></svg>

<p>La valeur est quelque part entre $52 - a$ et $52 + a$, où ${a = \pu{0,5 mm}}$ est une demi-graduation. Rien ne permet de préférer un endroit à un autre. Quelle est l'erreur typique&nbsp;?</p>

<div class="nt-lab" id="lab-arrondi">
<p class="nt-tag"><i class="fa-solid fa-ruler"></i>Animation</p>
<p class="nt-lab-title">L'erreur de lecture</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Évaluation de type B</p>
<p class="nt-center nt-hole-bloc">$u(x) = \dfrac{a}{\sqrt{3}}$</p>
<p>$a$&nbsp;: <span class="imp nt-hole">demi-étendue</span> de l'intervalle où la valeur se trouve, toutes les positions étant supposées <span class="imp nt-hole">aussi probables</span>.</p>
</div>

<p>Ici, $u = \dfrac{\pu{0,5}}{\sqrt{3}} = \pu{0,29 mm}$. L'erreur typique est un peu plus grande que la moitié de l'erreur maximale.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">D'où vient $\sqrt{3}$ ?</span></summary>
<div class="nt-d-body">
<p>On modélise l'erreur par une variable aléatoire $X$ répartie uniformément sur $[-a\,;\,a]$. La hauteur du rectangle qui représente sa densité $f$ se déduit de son aire, égale à 1&nbsp;: sa largeur est $2a$, donc $f(x) = \dfrac{1}{2a}$.</p>
<p>Son espérance est nulle, par symétrie. Sa variance est la moyenne des carrés des écarts&nbsp;:</p>
<div class="nt-scroll"><p class="nt-center sy-eq">$V(X) = \displaystyle\int_{-a}^{a} x^2 \times \dfrac{1}{2a}\,\mathrm{d}x = \dfrac{1}{2a}\left[\dfrac{x^3}{3}\right]_{-a}^{a} = \dfrac{1}{2a} \times \dfrac{2a^3}{3} = \dfrac{a^2}{3}$</p></div>
<p>L'incertitude-type est l'écart-type&nbsp;: $u = \sqrt{V(X)} = \dfrac{a}{\sqrt{3}}$.</p>
</div>
</details>

<p>Reste à trouver $a$ selon l'appareil.</p>

<div class="nt-scroll"><table class="av-t sy-tt ph-t">
<tbody>
<tr><th>Appareil</th><th>Demi-étendue $a$</th><th>Exemple</th><th>$u$</th></tr>
<tr><td>appareil gradué</td><td><span class="imp nt-hole">une demi-graduation</span></td><td>règle au millimètre&nbsp;: ${a = \pu{0,5 mm}}$</td><td>$\pu{0,29 mm}$</td></tr>
<tr><td>verrerie jaugée</td><td><span class="imp nt-hole">la tolérance</span> inscrite sur le verre</td><td>pipette de $\pu{25 mL}$&nbsp;: ${a = \pu{0,030 mL}}$</td><td>$\pu{0,018 mL}$</td></tr>
<tr><td>appareil numérique</td><td><span class="imp nt-hole">à calculer avec la notice</span></td><td>multimètre</td><td>voir ci-dessous</td></tr>
</tbody></table></div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 420 232" role="img" aria-label="Pipette jaugée de 25 mL et la tolérance autour du trait de jauge" font-family="system-ui, sans-serif"><path d="M104.5 226L104.5 214Q104.5 204 98 196Q87 178 87 150Q87 122 98 108Q104.5 100 104.5 92V54H111.5V92Q111.5 100 118 108Q129 122 129 150Q129 178 118 196Q111.5 204 111.5 214V226Z" fill="#DCEDFA" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M104.5 226V214Q104.5 204 98 196Q87 178 87 150Q87 122 98 108Q104.5 100 104.5 92V8M111.5 8V92Q111.5 100 118 108Q129 122 129 150Q129 178 118 196Q111.5 204 111.5 214V226" fill="none" stroke="#7C8CA1" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M98.0 54.0L118.0 54.0" stroke="#CF3F3F" stroke-width="1.2" stroke-linecap="round" fill="none"/><text x="108.0" y="150.0" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="400">25</text><text x="108.0" y="166.0" font-size="12" fill="#64748B" text-anchor="middle" font-weight="400">mL</text><circle cx="108.0" cy="54.0" r="13" fill="none" stroke="#94A3B8" stroke-width="0.9"/><path d="M119.0 46.5L222.0 38.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M119.0 61.5L222.0 146.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><clipPath id="lp"><circle cx="284" cy="92" r="79.5"/></clipPath><circle cx="284.0" cy="92.0" r="80" fill="#FBFCFE" stroke="none" stroke-width="1"/><g clip-path="url(#lp)"><rect x="254.0" y="92.0" width="60.0" height="90.0" rx="0" fill="#DCEDFA" stroke="none" stroke-width="1"/><rect x="254.0" y="58.0" width="60.0" height="68.0" rx="0" fill="#F6DCCB" stroke="none" stroke-width="1" opacity=".75"/><path d="M254.0 0.0L254.0 190.0" stroke="#7C8CA1" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M314.0 0.0L314.0 190.0" stroke="#7C8CA1" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M232.0 92.0L336.0 92.0" stroke="#CF3F3F" stroke-width="1.3" stroke-linecap="round" fill="none"/></g><circle cx="284.0" cy="92.0" r="80" fill="none" stroke="#94A3B8" stroke-width="1"/><path d="M328.0 92.0L328.0 61.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M331.4 65.5L328.0 59.0L324.6 65.5" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M328.0 92.0L328.0 123.0" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M324.6 118.5L328.0 125.0L331.4 118.5" fill="none" stroke="#B9581B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><text x="284.0" y="198.0" font-size="14.5" fill="#B9581B" text-anchor="middle" font-weight="400">± 0,030 mL</text><text x="284.0" y="217.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">tolérance</text></svg>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Mesurer une longueur demande souvent deux lectures&nbsp;: une au zéro, une à l'autre bout. Si les deux sont incertaines, chacune compte.</p>
</div>

<p>Un appareil numérique affiche beaucoup de chiffres. Sa notice est plus modeste.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 600 132" role="img" aria-label="Afficheur indiquant 124,46 volts ; le dernier chiffre vaut un digit" font-family="system-ui, sans-serif"><rect x="100.0" y="8.0" width="400.0" height="78.0" rx="14" fill="#FDF6E0" stroke="#CDB46C" stroke-width="1"/><rect x="176.0" y="20.0" width="248.0" height="54.0" rx="6" fill="#F3F8EF" stroke="#B7C7AC" stroke-width="1"/><text x="256.5" y="59.0" font-size="35" fill="#1E293B" text-anchor="middle" font-weight="300">1</text><text x="277.5" y="59.0" font-size="35" fill="#1E293B" text-anchor="middle" font-weight="300">2</text><text x="298.5" y="59.0" font-size="35" fill="#1E293B" text-anchor="middle" font-weight="300">4</text><text x="313.5" y="59.0" font-size="35" fill="#1E293B" text-anchor="middle" font-weight="300">,</text><text x="328.5" y="59.0" font-size="35" fill="#1E293B" text-anchor="middle" font-weight="300">4</text><text x="349.5" y="59.0" font-size="35" fill="#1E293B" text-anchor="middle" font-weight="300">6</text><text x="396.0" y="58.0" font-size="25" fill="#64748B" text-anchor="middle" font-weight="300">V</text><path d="M341.0 66.0L358.0 66.0" stroke="#CF3F3F" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M349.5 66.0L349.5 100.0" stroke="#CF3F3F" stroke-width="1" stroke-linecap="round" fill="none"/><text x="349.5" y="119.0" font-size="13.5" fill="#CF3F3F" text-anchor="middle" font-weight="400">1 digit = 0,01 V</text><text x="138.0" y="52.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">lecture</text></svg>

<p>Elle donne en général une phrase comme «&nbsp;$0{,}3\,\%$ de la lecture + 30 digits&nbsp;». Le <b>digit</b> est <span class="imp nt-hole">la plus petite variation affichable</span>. Pour une lecture de $\pu{124,46 V}$, le digit vaut $\pu{0,01 V}$&nbsp;:</p>

<div class="nt-scroll"><p class="nt-center sy-eq">$a = \dfrac{\pu{0,3}}{100} \times \pu{124,46} + 30 \times \pu{0,01} = \pu{0,67 V} \qquad u(U) = \dfrac{\pu{0,67}}{\sqrt{3}} = \pu{0,39 V}$</p></div>

<p>Les centièmes de volt affichés n'avaient donc pas beaucoup de sens.</p>

<div class="nt-lab" id="lab-multimetre">
<p class="nt-tag"><i class="fa-solid fa-gauge-high"></i>Animation</p>
<p class="nt-lab-title">Choisir le bon calibre</p>
<div class="le-w"></div>
</div>

<div class="nt-lab nt-quizlab" id="tr-eval">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Type A, type B</p>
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

### Quand le résultat se calcule {.nt-h3}

<p class="nt-note">Au programme de terminale. Les formules sont fournies.</p>

<p>Une bille parcourt ${d = \pu{1,982 m}}$ en ${\Delta t = \pu{0,51 s}}$. Les incertitudes-types sont ${u(d) = \pu{0,021 m}}$ et ${u(\Delta t) = \pu{0,10 s}}$. Que vaut l'incertitude sur sa vitesse&nbsp;?</p>

<p>Des mètres et des secondes ne se comparent pas. Des pourcentages, si.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<b>incertitude relative</b> est le quotient <span class="imp nt-hole">$\dfrac{u(x)}{|x|}$</span>. Elle n'a pas d'unité et s'exprime souvent en pourcentage.</p>
</div>

<p>Ici, $1{,}1\,\%$ sur la distance et $20\,\%$ sur la durée. Ces deux erreurs n'ont aucune raison d'aller dans le même sens&nbsp;: elles se composent à angle droit.</p>

<div class="nt-lab" id="lab-compo">
<p class="nt-tag"><i class="fa-solid fa-draw-polygon"></i>Animation</p>
<p class="nt-lab-title">Composer deux incertitudes</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Incertitudes-types composées</p>
<ul class="nt-facts">
<li>Produit ou quotient, ${X = Y \times Z}$ ou $X = \dfrac{Y}{Z}$&nbsp;: <span class="imp nt-hole">les incertitudes relatives</span> se composent.</li>
</ul>
<div class="nt-scroll"><p class="nt-center sy-eq">$\dfrac{u(X)}{|X|} = \sqrt{\left(\dfrac{u(Y)}{Y}\right)^2 + \left(\dfrac{u(Z)}{Z}\right)^2}$</p></div>
<ul class="nt-facts">
<li>Somme ou différence, ${X = Y + Z}$ ou ${X = Y - Z}$&nbsp;: <span class="imp nt-hole">les incertitudes-types</span> se composent.</li>
</ul>
<div class="nt-scroll"><p class="nt-center sy-eq">$u(X) = \sqrt{u(Y)^2 + u(Z)^2}$</p></div>
</div>

<p>Pour la bille, $v = \dfrac{\pu{1,982}}{\pu{0,51}} = \pu{3,89 m*s-1}$ et&nbsp;:</p>

<div class="nt-scroll"><p class="nt-center sy-eq">$u(v) = \pu{3,89} \times \sqrt{\left(\dfrac{\pu{0,021}}{\pu{1,982}}\right)^2 + \left(\dfrac{\pu{0,10}}{\pu{0,51}}\right)^2} = \pu{0,76 m*s-1}$</p></div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 600 112" role="img" aria-label="Incertitudes relatives : 1,1 % pour la distance, 20 % pour la durée" font-family="system-ui, sans-serif"><path d="M150.0 10.0L150.0 102.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="138.0" y="28.0" font-size="13.5" fill="#1E293B" text-anchor="end" font-weight="400">distance</text><rect x="150.0" y="16.0" width="19.8" height="15.0" rx="2" fill="#7FB2E2" stroke="none" stroke-width="1"/><text x="179.8" y="28.0" font-size="13" fill="#64748B" text-anchor="start" font-weight="400">1,1&nbsp;%</text><text x="138.0" y="60.0" font-size="13.5" fill="#1E293B" text-anchor="end" font-weight="400">durée</text><rect x="150.0" y="48.0" width="360.0" height="15.0" rx="2" fill="#E6A57C" stroke="none" stroke-width="1"/><text x="520.0" y="60.0" font-size="13" fill="#64748B" text-anchor="start" font-weight="400">20&nbsp;%</text><text x="138.0" y="92.0" font-size="13.5" fill="#1E293B" text-anchor="end" font-weight="400">vitesse</text><rect x="150.0" y="80.0" width="360.0" height="15.0" rx="2" fill="#4C86CC" stroke="none" stroke-width="1"/><text x="520.0" y="92.0" font-size="13" fill="#64748B" text-anchor="start" font-weight="400">20&nbsp;%</text></svg>

<p>La distance pourrait être parfaite&nbsp;: l'incertitude sur la vitesse n'en serait pas changée. Pour améliorer l'expérience, il faut mieux mesurer la durée.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Une seule source d'erreur domine souvent toutes les autres. Il faut <span class="imp nt-hole">la repérer et l'améliorer en premier</span>.</p>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Avec des coefficients et des puissances</span></summary>
<div class="nt-d-body">
<p>Les deux relations précédentes sont des cas particuliers.</p>
<ul class="nt-facts">
<li>Si ${X = aY + bZ}$, alors $u(X) = \sqrt{a^2\,u(Y)^2 + b^2\,u(Z)^2}$.</li>
<li>Si ${X = k\,Y^a Z^b}$, alors $\dfrac{u(X)}{|X|} = \sqrt{\left(a\,\dfrac{u(Y)}{Y}\right)^2 + \left(b\,\dfrac{u(Z)}{Z}\right)^2}$.</li>
</ul>
<p>Exemple&nbsp;: pour le volume d'un cube, ${V = L^3}$. Une erreur de $1\,\%$ sur le côté devient une erreur de $3\,\%$ sur le volume.</p>
</div>
</details>

## Écrire un résultat {.nt-h2}

### Combien de chiffres ? {.nt-h3}

<p>La calculatrice donne ${\overline{f'} = \pu{14,375 cm}}$ et ${u(f') = \pu{0,468 cm}}$. L'incertitude est elle-même une estimation, faite avec huit mesures seulement. Son troisième chiffre ne veut rien dire. Et si l'on hésite déjà sur les dixièmes, les millièmes de la valeur n'intéressent personne.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 620 158" role="img" aria-label="L’incertitude 0,468 devient 0,47 et la valeur 14,375 devient 14,38 : même dernière décimale" font-family="system-ui, sans-serif"><rect x="214.0" y="12.0" width="21.0" height="112.0" rx="5" fill="#DDF3E7" stroke="none" stroke-width="1"/><rect x="434.0" y="12.0" width="21.0" height="112.0" rx="5" fill="#DDF3E7" stroke="none" stroke-width="1"/><text x="158.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">1</text><text x="177.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">4</text><text x="191.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">,</text><text x="205.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">3</text><text x="224.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">7</text><text x="243.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">5</text><text x="177.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">0</text><text x="191.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">,</text><text x="205.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">4</text><text x="224.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">6</text><text x="243.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">8</text><text x="378.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">1</text><text x="397.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">4</text><text x="411.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">,</text><text x="425.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">3</text><text x="444.5" y="54.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="300">8</text><text x="397.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">0</text><text x="411.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">,</text><text x="425.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">4</text><text x="444.5" y="106.0" font-size="31" fill="#B9581B" text-anchor="middle" font-weight="300">7</text><text x="110.0" y="51.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">valeur</text><text x="110.0" y="104.0" font-size="17" fill="#B9581B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">u</text><path d="M298.0 72.0L334.0 72.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M329.5 75.4L336.0 72.0L329.5 68.6" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><text x="466.0" y="52.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">cm</text><text x="466.0" y="104.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">cm</text><text x="334.0" y="147.0" font-size="13" fill="#0E8F63" text-anchor="middle" font-weight="400">même dernière décimale</text></svg>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: écrire un résultat de mesure</p>
<ol class="nt-steps">
<li><p><b>Arrondir l'incertitude-type</b> à deux chiffres significatifs, parfois un seul, par excès pour ne pas se vanter&nbsp;: $\pu{0,468}$ devient $\pu{0,47}$.</p></li>
<li><p><b>Arrondir la valeur</b> à la même décimale&nbsp;: $\pu{14,375}$ devient $\pu{14,38}$.</p></li>
<li><p><b>Donner l'unité</b>, la même pour les deux.</p></li>
</ol>
<p class="nt-center nt-hole-bloc">$f' = \pu{14,38 cm} \qquad u(f') = \pu{0,47 cm}$</p>
</div>

<p>On rencontre aussi l'écriture condensée ${f' = (\pu{14,38} \pm \pu{0,47})\,\pu{cm}}$. Il faut alors préciser que le nombre placé après le signe $\pm$ est l'incertitude-type.</p>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>En notation scientifique, la puissance de dix doit être commune&nbsp;: ${f' = \pu{1,438E-1 m}}$ et ${u(f') = \pu{0,047E-1 m}}$.</p>
</div>

### Sans incertitude : les chiffres significatifs {.nt-h3}

<p>Quand aucune incertitude n'est donnée, le nombre de chiffres écrits sert d'indication. Écrire $\pu{12,1 g}$, c'est dire que l'on ne sait rien des centièmes.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 620 112" role="img" aria-label="Une balance affiche 12,1 : la masse est quelque part entre 12,05 et 12,15 grammes" font-family="system-ui, sans-serif"><rect x="200.0" y="36.0" width="220.0" height="40.0" rx="0" fill="#FBE6D8" stroke="none" stroke-width="1"/><path d="M200.0 30.0L200.0 76.0" stroke="#B9581B" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M420.0 30.0L420.0 76.0" stroke="#B9581B" stroke-width="1" stroke-linecap="round" fill="none"/><text x="200.0" y="22.0" font-size="13" fill="#B9581B" text-anchor="middle" font-weight="400">12,05</text><text x="420.0" y="22.0" font-size="13" fill="#B9581B" text-anchor="middle" font-weight="400">12,15</text><text x="310.0" y="61.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">affiche 12,1</text><path d="M40.0 76.0L580.0 76.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M90.0 76.0L90.0 81.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="90.0" y="98.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">12,0</text><path d="M310.0 76.0L310.0 81.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="310.0" y="98.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">12,1</text><path d="M530.0 76.0L530.0 81.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="530.0" y="98.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">12,2 g</text></svg>

<svg class="nt-svg nt-svg-m" viewBox="0 0 420 138" role="img" aria-label="17 mm, 0,017 m et 0,000 017 km : les deux mêmes chiffres comptent" font-family="system-ui, sans-serif"><rect x="228.0" y="8.0" width="46.0" height="120.0" rx="8" fill="#FCF3D3" stroke="none" stroke-width="1"/><text x="241.5" y="38.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="400">1</text><text x="260.5" y="38.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="400">7</text><text x="288.0" y="38.0" font-size="20" fill="#64748B" text-anchor="start" font-weight="300">mm</text><text x="241.5" y="78.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="400">1</text><text x="260.5" y="78.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="400">7</text><text x="194.5" y="78.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">0</text><text x="208.5" y="78.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">,</text><text x="222.5" y="78.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">0</text><text x="288.0" y="78.0" font-size="20" fill="#64748B" text-anchor="start" font-weight="300">m</text><text x="241.5" y="118.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="400">1</text><text x="260.5" y="118.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="400">7</text><text x="129.5" y="118.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">0</text><text x="143.5" y="118.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">,</text><text x="157.5" y="118.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">0</text><text x="176.5" y="118.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">0</text><text x="195.5" y="118.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">0</text><text x="209.0" y="118.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300"> </text><text x="222.5" y="118.0" font-size="28" fill="#A9B4C3" text-anchor="middle" font-weight="300">0</text><text x="288.0" y="118.0" font-size="20" fill="#64748B" text-anchor="start" font-weight="300">km</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li><b>Produits et quotients</b>&nbsp;: le résultat n'a pas plus de <span class="imp nt-hole">chiffres significatifs</span> que la donnée qui en a le moins.</li>
<li><b>Sommes et différences</b>&nbsp;: le résultat n'a pas plus de <span class="imp nt-hole">décimales</span> que la donnée qui en a le moins.</li>
</ul>
</div>

<div class="nt-scroll"><table class="av-t sy-tt ph-t">
<tbody>
<tr><th>Calcul</th><th>La calculatrice affiche</th><th>On écrit</th></tr>
<tr><td>$\dfrac{\pu{5,23} \times \pu{2,728}}{\pu{0,032}}$</td><td>445,8575</td><td>$\pu{4,5E2}$</td></tr>
<tr><td>$\pu{5,23} + \pu{2,7} - \pu{0,03}$</td><td>7,9</td><td>$\pu{7,9}$</td></tr>
<tr><td>$\pu{52,1} + \pu{18,47}$</td><td>70,57</td><td>$\pu{70,6}$</td></tr>
</tbody></table></div>

<p class="in-voir"><a href="https://presentationssite.github.io/1spe/chiffres-significatifs/"><i class="fas fa-person-chalkboard"></i>&nbsp;D'où viennent ces règles ?</a> <a href="https://www.youtube.com/watch?v=KOvHirpl7vk"><i class="fa-brands fa-youtube"></i>&nbsp;la vidéo</a></p>

<div class="nt-lab nt-quizlab" id="tr-ecrire">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Écrire et arrondir</p>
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

## Comparer à une valeur de référence {.nt-h2}

<p>Le fabricant annonce une distance focale de $\pu{15,0 cm}$. Les élèves trouvent $\pu{14,38 cm}$. Se sont-ils trompés&nbsp;?</p>

<p>Un écart de $\pu{0,62 cm}$ n'est ni grand ni petit en soi. Tout dépend de l'incertitude&nbsp;: c'est elle qui sert de règle.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Écart en incertitudes-types</p>
<p class="nt-center nt-hole-bloc">$z = \dfrac{|x - x_{\text{réf}}|}{u(x)}$</p>
<p>$z$ compte <span class="imp nt-hole">le nombre d'incertitudes-types</span> qui séparent la mesure $x$ de la valeur de référence $x_{\text{réf}}$. C'est un nombre sans unité.</p>
</div>

<p>Pour la lentille, $z = \dfrac{|\pu{14,38} - \pu{15,0}|}{\pu{0,47}} = \pu{1,3}$. L'écart est à peine plus grand que l'incertitude-type. Rien d'anormal.</p>

<div class="nt-lab" id="lab-zscore">
<p class="nt-tag"><i class="fa-solid fa-scale-balanced"></i>Animation</p>
<p class="nt-lab-title">Compatible ou non ?</p>
<div class="le-w"></div>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 640 206" role="img" aria-label="Trois résultats à 0,6, 1,8 et 4 incertitudes-types de la référence" font-family="system-ui, sans-serif"><path d="M330.0 10.0L330.0 178.0" stroke="#CF3F3F" stroke-width="1.2" stroke-linecap="round" fill="none"/><text x="330.0" y="198.0" font-size="13" fill="#CF3F3F" text-anchor="middle" font-weight="400">référence</text><rect x="205.2" y="25.0" width="192.0" height="18.0" rx="9" fill="#EAF3FB" stroke="none" stroke-width="1"/><path d="M253.2 34.0L349.2 34.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M253.2 29.0L253.2 39.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M349.2 29.0L349.2 39.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="301.2" cy="34.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="470.0" y="35.0" font-size="14.5" fill="#0E8F63" text-anchor="start" font-weight="400"><tspan font-family="Georgia, serif" font-style="italic" font-size="16">z</tspan> = 0,6</text><text x="470.0" y="52.0" font-size="12.5" fill="#64748B" text-anchor="start" font-weight="400">compatible</text><rect x="147.6" y="81.0" width="192.0" height="18.0" rx="9" fill="#EAF3FB" stroke="none" stroke-width="1"/><path d="M195.6 90.0L291.6 90.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M195.6 85.0L195.6 95.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M291.6 85.0L291.6 95.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="243.6" cy="90.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="470.0" y="91.0" font-size="14.5" fill="#0E8F63" text-anchor="start" font-weight="400"><tspan font-family="Georgia, serif" font-style="italic" font-size="16">z</tspan> = 1,8</text><text x="470.0" y="108.0" font-size="12.5" fill="#64748B" text-anchor="start" font-weight="400">compatible, de justesse</text><rect x="42.0" y="137.0" width="192.0" height="18.0" rx="9" fill="#EAF3FB" stroke="none" stroke-width="1"/><path d="M90.0 146.0L186.0 146.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M90.0 141.0L90.0 151.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M186.0 141.0L186.0 151.0" stroke="#2F7FC9" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="138.0" cy="146.0" r="4.6" fill="#2F7FC9" stroke="#fff" stroke-width="1.4"/><text x="470.0" y="147.0" font-size="14.5" fill="#CF3F3F" text-anchor="start" font-weight="400"><tspan font-family="Georgia, serif" font-style="italic" font-size="16">z</tspan> = 4,0</text><text x="470.0" y="164.0" font-size="12.5" fill="#64748B" text-anchor="start" font-weight="400">incompatible</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>Si $z \leqslant 2$, le résultat est <span class="imp nt-hole">compatible</span> avec la référence.</li>
<li>Si $z &gt; 2$, il <span class="imp nt-hole">ne l'est pas</span>. Il faut chercher pourquoi.</li>
</ul>
</div>

<p>Pourquoi 2&nbsp;? Avec une incertitude bien évaluée et sans erreur systématique, le hasard écarte la mesure de plus de deux incertitudes-types environ une fois sur vingt.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 640 212" role="img" aria-label="Courbe en cloche : 68 % à moins d’une incertitude-type, 95 % à moins de deux" font-family="system-ui, sans-serif"><path d="M180.0 158L180.0 139.9L187.0 136.0L194.0 131.5L201.0 126.4L208.0 120.7L215.0 114.5L222.0 107.7L229.0 100.4L236.0 92.8L243.0 84.8L250.0 76.7L257.0 68.6L264.0 60.7L271.0 53.1L278.0 46.1L285.0 39.7L292.0 34.3L299.0 29.9L306.0 26.7L313.0 24.7L320.0 24.0L327.0 24.7L334.0 26.7L341.0 29.9L348.0 34.3L355.0 39.7L362.0 46.1L369.0 53.1L376.0 60.7L383.0 68.6L390.0 76.7L397.0 84.8L404.0 92.8L411.0 100.4L418.0 107.7L425.0 114.5L432.0 120.7L439.0 126.4L446.0 131.5L453.0 136.0L460.0 139.9L460.0 158Z" fill="#EAF3FB"/><path d="M250.0 158L250.0 76.7L253.5 72.7L257.0 68.6L260.5 64.6L264.0 60.7L267.5 56.9L271.0 53.1L274.5 49.5L278.0 46.1L281.5 42.8L285.0 39.7L288.5 36.9L292.0 34.3L295.5 32.0L299.0 29.9L302.5 28.1L306.0 26.7L309.5 25.5L313.0 24.7L316.5 24.2L320.0 24.0L323.5 24.2L327.0 24.7L330.5 25.5L334.0 26.7L337.5 28.1L341.0 29.9L344.5 32.0L348.0 34.3L351.5 36.9L355.0 39.7L358.5 42.8L362.0 46.1L365.5 49.5L369.0 53.1L372.5 56.9L376.0 60.7L379.5 64.6L383.0 68.6L386.5 72.7L390.0 76.7L390.0 158Z" fill="#CFE2F5"/><path d="M40.0 158.0L47.0 157.9L54.0 157.9L61.0 157.9L68.0 157.8L75.0 157.7L82.0 157.6L89.0 157.4L96.0 157.2L103.0 156.9L110.0 156.5L117.0 156.0L124.0 155.3L131.0 154.5L138.0 153.4L145.0 152.1L152.0 150.5L159.0 148.5L166.0 146.1L173.0 143.2L180.0 139.9L187.0 136.0L194.0 131.5L201.0 126.4L208.0 120.7L215.0 114.5L222.0 107.7L229.0 100.4L236.0 92.8L243.0 84.8L250.0 76.7L257.0 68.6L264.0 60.7L271.0 53.1L278.0 46.1L285.0 39.7L292.0 34.3L299.0 29.9L306.0 26.7L313.0 24.7L320.0 24.0L327.0 24.7L334.0 26.7L341.0 29.9L348.0 34.3L355.0 39.7L362.0 46.1L369.0 53.1L376.0 60.7L383.0 68.6L390.0 76.7L397.0 84.8L404.0 92.8L411.0 100.4L418.0 107.7L425.0 114.5L432.0 120.7L439.0 126.4L446.0 131.5L453.0 136.0L460.0 139.9L467.0 143.2L474.0 146.1L481.0 148.5L488.0 150.5L495.0 152.1L502.0 153.4L509.0 154.5L516.0 155.3L523.0 156.0L530.0 156.5L537.0 156.9L544.0 157.2L551.0 157.4L558.0 157.6L565.0 157.7L572.0 157.8L579.0 157.9L586.0 157.9L593.0 157.9L600.0 158.0" fill="none" stroke="#2F7FC9" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M30.0 158.0L610.0 158.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M110.0 158.0L110.0 163.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="110.0" y="181.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">−3u</text><path d="M180.0 158.0L180.0 163.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="180.0" y="181.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">−2u</text><path d="M250.0 158.0L250.0 163.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="250.0" y="181.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">−u</text><path d="M320.0 158.0L320.0 163.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="320.0" y="181.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">x</text><path d="M390.0 158.0L390.0 163.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="390.0" y="181.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">+u</text><path d="M460.0 158.0L460.0 163.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="460.0" y="181.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">+2u</text><path d="M530.0 158.0L530.0 163.0" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="530.0" y="181.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400" font-family="Georgia, serif" font-style="italic">+3u</text><text x="320.0" y="112.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">68&nbsp;%</text><text x="506.0" y="88.0" font-size="15" fill="#2F7FC9" text-anchor="middle" font-weight="400">95&nbsp;%</text><path d="M488.0 94.0L440.0 144.0" stroke="#9CC3E8" stroke-width="1" stroke-linecap="round" fill="none"/><text x="320.0" y="205.0" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">nombre d’incertitudes-types</text></svg>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Compatible ne veut pas dire exact. Une mesure très imprécise est compatible avec presque tout.</p>
</div>

<p>Quand $z$ dépasse 2, trois questions se posent&nbsp;: a-t-on oublié une erreur systématique&nbsp;? A-t-on sous-estimé l'incertitude&nbsp;? La référence s'applique-t-elle vraiment à cette expérience&nbsp;?</p>

<p class="in-voir"><a href="https://presentationssite.github.io/1spe/incertitudes-intervalle/"><i class="fas fa-person-chalkboard"></i>&nbsp;Que représente l'intervalle ± u ?</a> <a href="https://www.youtube.com/watch?v=k1y9h7c3yDo"><i class="fa-brands fa-youtube"></i>&nbsp;la vidéo</a></p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Plus vite que la lumière ?</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 640 186" role="img" aria-label="Des neutrinos traversent la croûte terrestre de Genève au Gran Sasso, sur 730 km" font-family="system-ui, sans-serif"><path d="M0 92Q320 24 640 92V186H0Z" fill="#FAF5EC" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 92Q320 24 640 92" fill="none" stroke="#C9B48F" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><path d="M90.0 75.0L550.0 75.0" stroke="#2F7FC9" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 4"/><path d="M530.0 75.0L541.0 75.0" stroke="#2F7FC9" stroke-width="1.2" stroke-linecap="round" fill="none"/><path d="M536.5 78.4L543.0 75.0L536.5 71.6" fill="none" stroke="#2F7FC9" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="90.0" cy="75.0" r="5" fill="#CF3F3F" stroke="#fff" stroke-width="1.4"/><circle cx="550.0" cy="75.0" r="5" fill="#CF3F3F" stroke="#fff" stroke-width="1.4"/><text x="90.0" y="50.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">Genève</text><text x="550.0" y="50.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">Gran Sasso</text><text x="320.0" y="96.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">neutrinos, 730 km sous terre</text><text x="320.0" y="132.0" font-size="16" fill="#B9581B" text-anchor="middle" font-weight="400">arrivée&nbsp;: 61 ns trop tôt</text><text x="320.0" y="157.0" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="400">incertitude-type&nbsp;: 10 ns</text></svg>
<p>En septembre 2011, des physiciens annoncent que des neutrinos envoyés du CERN au laboratoire du Gran Sasso sont arrivés $\pu{61 ns}$ plus tôt que ne l'aurait fait la lumière. L'incertitude-type est de $\pu{10 ns}$&nbsp;: ${z = 6}$. Le hasard ne pouvait presque plus expliquer un tel écart.</p>
<p>C'était une erreur systématique. Une fibre optique mal branchée retardait un signal d'horloge, et répéter la mesure des milliers de fois ne pouvait pas le montrer. L'erreur a été trouvée quelques mois plus tard, et Einstein a gardé raison.</p>
</div>
</details>

## Au bac : les bons réflexes {.nt-h2}

<p>Les questions sur les incertitudes se ressemblent d'un sujet à l'autre. Elles valent souvent des points rapides, à condition de reconnaître ce qui est demandé.</p>

### Formules données, formules à connaître {.nt-h3}

<div class="nt-scroll"><table class="av-t sy-tt ph-t">
<tbody>
<tr><th>Formule</th><th>Dans l'énoncé</th></tr>
<tr><td>incertitude composée<br>(formule de propagation)</td><td><span class="imp nt-hole">toujours donnée</span>&nbsp;: le programme le garantit</td></tr>
<tr><td>écart à une référence<br>$\dfrac{|x - x_{\text{réf}}|}{u(x)}$</td><td><span class="imp nt-hole">presque toujours rappelée</span></td></tr>
<tr><td>incertitude de type B<br>$\dfrac{a}{\sqrt{3}}$</td><td>donnée si besoin&nbsp;; le plus souvent, l'énoncé fournit directement <span class="imp nt-hole">l'incertitude-type</span></td></tr>
<tr><td>incertitude sur une moyenne<br>$\dfrac{s}{\sqrt{n}}$</td><td><span class="imp nt-hole">souvent rappelée</span>, mais rien ne le garantit</td></tr>
</tbody></table></div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Une seule formule est à savoir par cœur&nbsp;: <span class="imp nt-hole">$u(\overline{x}) = \dfrac{s}{\sqrt{n}}$</span>. La calculatrice donne $s$, jamais $u(\overline{x})$&nbsp;: si l'énoncé ne dit rien, c'est à vous de penser à diviser par $\sqrt{n}$.</p>
</div>

### Les questions classiques {.nt-h3}

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-table"></i>Plusieurs mesures dans un tableau</p>
<p class="in-src">«&nbsp;Calculer la valeur moyenne de l'acidité totale $A_T$ et l'incertitude-type $u(A_T)$ […] à partir des résultats précédents.&nbsp;» <a href="/act-kavin.pdf">Acidité d'un vin</a></p>
<ul class="nt-facts">
<li>Entrer la série dans la calculatrice, puis <span class="imp nt-hole">vérifier que $n$ est le bon</span>.</li>
<li>Relever $\overline{x}$ et $s$ (sur TI, $Sx$ et non $\sigma x$).</li>
<li>Ne pas s'arrêter à $s$&nbsp;: diviser par <span class="imp nt-hole">$\sqrt{n}$</span>.</li>
</ul>
<p><b>Exemple.</b> Dix titrages donnent ${\overline{x} = \pu{3,431 g*L-1}}$ et ${s = \pu{0,0384 g*L-1}}$, donc $u = \dfrac{\pu{0,0384}}{\sqrt{10}} = \pu{0,012 g*L-1}$. Avec un seul chiffre, arrondi par excès&nbsp;: $\pu{3,43 g*L-1}$ et ${u = \pu{0,02 g*L-1}}$.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-book"></i>Une notice ou une tolérance</p>
<p class="in-src">«&nbsp;Compléter le tableau avec les valeurs d'incertitude-type en ne gardant qu'un seul chiffre significatif.&nbsp;» <a href="/act-electrolyseur.pdf">Rendement d'un électrolyseur</a></p>
<ul class="nt-facts">
<li>Lire ce que donne l'énoncé. Une «&nbsp;tolérance&nbsp;» ou une «&nbsp;demi-étendue&nbsp;» $a$&nbsp;: <span class="imp nt-hole">diviser par $\sqrt{3}$</span>. Une «&nbsp;incertitude-type&nbsp;»&nbsp;: <span class="imp nt-hole">ne rien diviser</span>.</li>
<li>Pour «&nbsp;$p\,\%$ + $n$ digits&nbsp;», repérer la valeur d'un digit sur le dernier chiffre affiché.</li>
</ul>
<p><b>Exemple.</b> Une éprouvette porte ${a = \pu{0,3 mL}}$&nbsp;: $u(V) = \dfrac{\pu{0,3}}{\sqrt{3}} = \pu{0,17 mL}$, que l'on écrit $\pu{0,2 mL}$. Le voltmètre affiche $\pu{5,598 V}$ et l'énoncé donne directement ${u(U) = 0{,}2\,\%}$ de la lecture + 3 digits&nbsp;: $u(U) = \pu{0,002} \times \pu{5,598} + 3 \times \pu{0,001} = \pu{0,014 V}$, sans $\sqrt{3}$, que l'on écrit $\pu{0,02 V}$.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Une formule avec une grande racine</p>
<p class="in-src">«&nbsp;En déduire les valeurs des dimensions $b$ et $b'$ du voile utilisé, ainsi que leurs incertitudes associées […].&nbsp;» <a href="/act-laser.pdf">Le laser comme outil de mesure</a></p>
<ul class="nt-facts">
<li>Calculer d'abord <span class="imp nt-hole">chaque incertitude relative</span>, en vérifiant que le haut et le bas du quotient ont la même unité.</li>
<li>Mettre au carré, additionner, prendre la racine.</li>
<li>Ne pas oublier de <span class="imp nt-hole">multiplier par la valeur</span> à la fin&nbsp;: la racine ne donne qu'un pourcentage.</li>
</ul>
<p><b>Exemple.</b> Pour une maille ${b = \pu{6,27E-4 m}}$, les incertitudes relatives valent $0{,}5\,\%$ sur la distance, $1{,}6\,\%$ sur l'interfrange et $3{,}1\,\%$ sur la longueur d'onde. La racine donne $3{,}5\,\%$, donc $u(b) = \pu{0,035} \times \pu{6,27E-4} = \pu{2,2E-5 m}$.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-magnifying-glass-chart"></i>Quelle mesure améliorer ?</p>
<p class="in-src">«&nbsp;Montrer que l'incertitude sur le rendement est dominée par l'incertitude sur l'une des grandeurs entrant dans son calcul.&nbsp;» <a href="/act-electrolyseur.pdf">Rendement d'un électrolyseur</a></p>
<ul class="nt-facts">
<li>Comparer <span class="imp nt-hole">les incertitudes relatives</span>, jamais les incertitudes elles-mêmes&nbsp;: des millilitres et des volts ne se comparent pas.</li>
<li>La plus grande l'emporte. C'est cette mesure qu'il faut améliorer.</li>
</ul>
<p><b>Exemple.</b> $2\,\%$ sur le volume, contre $0{,}2$ à $0{,}4\,\%$ sur l'intensité, la tension et la durée. Le volume domine&nbsp;: l'incertitude relative sur le rendement vaut $2\,\%$, sans autre calcul.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-desktop"></i>Un affichage avec trop de chiffres</p>
<p class="in-src">«&nbsp;Écrire, avec un nombre adapté de chiffres significatifs, le résultat de la mesure du pourcentage de dioxygène dans l'air expiré.&nbsp;» <a href="/act-pilezincair.pdf">Pile zinc-air</a></p>
<ul class="nt-facts">
<li>Commencer par <span class="imp nt-hole">arrondir l'incertitude-type</span>, puis aligner la valeur dessus.</li>
<li>Garder un seul chiffre si l'énoncé le demande, ce qui est fréquent. Sinon, un ou deux conviennent.</li>
<li>Traduire la notation de Python&nbsp;: point décimal, et <code>e-05</code> pour $\times \pu{E-5}$. Ajouter l'unité.</li>
</ul>
<p><b>Exemple.</b> Un programme affiche 16.9788847662 et 0.9646096477, en pourcents. L'incertitude-type s'arrondit à 1, donc la valeur à l'unité&nbsp;: $17\,\%$, avec une incertitude-type de $1\,\%$.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-scale-balanced"></i>Compatible ou non ?</p>
<p class="in-src">«&nbsp;Discuter de l'accord du résultat de $T_{\text{Verrier}}$ avec la valeur de référence actuelle.&nbsp;» <a href="/ds-neptune.pdf">Neptune</a></p>
<ul class="nt-facts">
<li>Écrire le quotient $\dfrac{|x - x_{\text{réf}}|}{u(x)}$ avant de remplacer par les valeurs.</li>
<li>Chercher <span class="imp nt-hole">le critère dans l'énoncé</span>&nbsp;: souvent 2, mais parfois 3, comme dans <a href="/act-parapentiste.pdf">Parapentiste</a>. S'il n'y en a pas, annoncer que l'on choisit 2.</li>
<li>Conclure par une phrase qui répond à la question&nbsp;: l'étiquette dit-elle vrai&nbsp;? le vin est-il conforme&nbsp;?</li>
</ul>
<p><b>Exemple.</b> Le Verrier prévoyait pour Neptune une période de $218$ ans, avec ${u = 13}$ ans. La référence est de $165$ ans&nbsp;: $\dfrac{|218 - 165|}{13} = \pu{4,1}$. Ce nombre dépasse 2&nbsp;: la prévision n'est pas en accord avec la valeur actuelle.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-bullseye"></i>Obtenir la meilleure précision</p>
<p class="in-src">«&nbsp;Expliciter la méthode suivie pour obtenir la meilleure précision possible sur la mesure de $e$.&nbsp;» <a href="/DS-scarabe.pdf">Couleur des scarabées</a></p>
<ul class="nt-facts">
<li>Mesurer <span class="imp nt-hole">plusieurs motifs d'un coup</span> et diviser&nbsp;: dix périodes, sept interfranges, neuf couches. L'erreur de lecture est divisée d'autant.</li>
<li>Agrandir ce que l'on mesure&nbsp;: éloigner l'écran, choisir une plus grande verrerie.</li>
<li>Répéter, puis prendre la moyenne.</li>
<li>Une source d'erreur se cite précisément&nbsp;: «&nbsp;repérer le bord de la couche sur une photo floue&nbsp;», et non «&nbsp;erreur de l'expérimentateur&nbsp;».</li>
</ul>
<p><b>Exemple.</b> Sur une figure de diffraction, sept interfranges occupent $\pu{45 mm}$&nbsp;: $i = \dfrac{45}{7} = \pu{6,4 mm}$. Une erreur de $\pu{0,5 mm}$ sur l'ensemble ne fait que $\pu{0,07 mm}$ sur un interfrange.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-dice"></i>Un programme qui tire au hasard</p>
<p class="in-src">«&nbsp;Recopier la ligne 8 du programme puis la compléter avec des valeurs appropriées exprimées en cm.&nbsp;» <a href="/DS-scarabe.pdf">Couleur des scarabées</a></p>
<ul class="nt-facts">
<li>L'idée&nbsp;: tirer chaque grandeur au hasard <span class="imp nt-hole">dans son intervalle</span>, calculer le résultat, et recommencer des milliers de fois. L'<b>écart-type des résultats</b> est l'incertitude-type cherchée. C'est une <b>simulation de Monte-Carlo</b>.</li>
<li><code>rd.uniform(a, b, N)</code> attend les deux bornes&nbsp;: valeur moins demi-étendue, valeur plus demi-étendue, dans l'unité indiquée.</li>
</ul>
<p><b>Exemple.</b> Neuf couches mesurent $\pu{1,8 cm}$ à $\pu{0,1 cm}$ près sur une photo, où $\pu{1 µm}$ est représenté par une barre de $\pu{2,6}$ à $\pu{2,7 cm}$. Les bornes à écrire sont donc 1.7 et 1.9.</p>
</div>

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import numpy as np
import numpy.random as rd

N = 100000
d = rd.uniform(1.7, 1.9, N)         # neuf couches, en cm sur la photo
barre = rd.uniform(2.6, 2.7, N)     # 1 µm, en cm sur la photo
e = d / barre * 1000 / 9            # épaisseur d'une couche, en nm

print("moyenne :", np.mean(e), "nm")
print("incertitude-type :", np.std(e, ddof=1), "nm")
{{< /runpython >}}

<p>Quelle mesure faut-il améliorer ici&nbsp;? Réduisez l'un des intervalles, puis l'autre, et relancez.</p>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<ul class="nt-facts">
<li>Garder tous les chiffres pendant le calcul. On n'arrondit qu'à la fin.</li>
<li>Une incertitude-type est toujours positive, et bien plus petite que la valeur. Une incertitude plus grande que la valeur signale presque toujours un oubli.</li>
<li>La valeur et son incertitude ont la même unité et la même puissance de dix.</li>
<li>«&nbsp;Encadrer&nbsp;» le résultat, c'est écrire les deux bornes, $x - u(x)$ et $x + u(x)$.</li>
</ul>
</div>

<div class="nt-lab nt-quizlab" id="tr-bac">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Que faut-il faire ?</p>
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
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: la période du pendule</p>
<p>Neuf élèves chronomètrent la même oscillation d'un pendule. En secondes, ils trouvent&nbsp;: 1,58&nbsp;; 1,71&nbsp;; 1,62&nbsp;; 1,66&nbsp;; 1,55&nbsp;; 1,69&nbsp;; 1,64&nbsp;; 1,73&nbsp;; 1,60.</p>
<ol class="le-num">
<li>Déterminer la moyenne et l'écart-type expérimental.</li>
<li>En déduire l'incertitude-type sur la moyenne et écrire le résultat.</li>
<li>Un dixième élève propose de chronométrer dix oscillations d'un coup. Que devient l'incertitude-type d'une seule mesure de la période&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Dix fois mieux en une seule fois</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>${\overline{T} = \pu{1,6422 s}}$ et ${s = \pu{0,0608 s}}$.</li>
<li>$u(T) = \dfrac{\pu{0,0608}}{\sqrt{9}} = \pu{0,0203 s}$, arrondi par excès&nbsp;: ${T = \pu{1,642 s}}$ et ${u(T) = \pu{0,021 s}}$.</li>
<li>L'erreur de déclenchement est la même, environ $\pu{0,061 s}$, mais sur une durée de dix périodes. Divisée par 10, elle donne environ $\pu{0,006 s}$. C'est mieux que les neuf mesures réunies.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: deux lectures</p>
<p>On mesure la largeur d'une feuille avec une règle graduée en millimètres. On lit $\pu{10 mm}$ à gauche et $\pu{220 mm}$ à droite.</p>
<ol class="le-num">
<li>Évaluer l'incertitude-type sur chaque lecture.</li>
<li>La largeur est la différence des deux lectures&nbsp;: ${\ell = x_2 - x_1}$, avec $u(\ell) = \sqrt{u(x_1)^2 + u(x_2)^2}$. Écrire le résultat avec deux chiffres significatifs pour l'incertitude.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un peu plus qu'une seule lecture</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>${a = \pu{0,5 mm}}$, donc $u(x_1) = u(x_2) = \dfrac{\pu{0,5}}{\sqrt{3}} = \pu{0,289 mm}$.</li>
<li>$u(\ell) = \sqrt{2} \times \pu{0,289} = \pu{0,408 mm}$, arrondi par excès&nbsp;: ${\ell = \pu{210,00 mm}}$ et ${u(\ell) = \pu{0,41 mm}}$.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: fiole ou bécher ?</p>
<p>Sur une fiole jaugée de $\pu{100 mL}$, on lit «&nbsp;± $\pu{0,10 mL}$&nbsp;». Sur un bécher, la tolérance est de $5\,\%$ du volume.</p>
<ol class="le-num">
<li>Évaluer l'incertitude-type sur un volume de $\pu{100 mL}$ dans chaque cas.</li>
<li>Pourquoi ne prépare-t-on pas une solution de concentration précise dans un bécher&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Cinquante fois plus</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Fiole&nbsp;: $u(V) = \dfrac{\pu{0,10}}{\sqrt{3}} = \pu{0,058 mL}$. Bécher&nbsp;: ${a = \pu{5 mL}}$, donc ${u(V) = \pu{2,9 mL}}$.</li>
<li>L'incertitude relative passe de $0{,}06\,\%$ à $2{,}9\,\%$. Elle se retrouverait directement sur la concentration.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 4&nbsp;: la notice du multimètre</p>
<p>Sur le calibre $\pu{20 V}$, un multimètre affiche $\pu{6,14 V}$. La notice indique&nbsp;: ${a = 0{,}8\,\%}$ de la lecture + 2 digits.</p>
<ol class="le-num">
<li>Que vaut un digit sur ce calibre&nbsp;?</li>
<li>Calculer la demi-étendue $a$, puis l'incertitude-type, et écrire le résultat.</li>
<li>Lequel des deux termes de la notice pèse le plus&nbsp;? Un autre calibre changerait-il beaucoup le résultat&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le pourcentage l'emporte</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Le dernier chiffre affiché est celui des centièmes&nbsp;: $\pu{0,01 V}$.</li>
<li>$a = \pu{0,008} \times \pu{6,14} + 2 \times \pu{0,01} = \pu{0,0691 V}$, donc ${u(U) = \pu{0,0399 V}}$&nbsp;: ${U = \pu{6,140 V}}$ et ${u(U) = \pu{0,040 V}}$.</li>
<li>$\pu{0,049 V}$ pour le pourcentage, $\pu{0,020 V}$ pour les digits. Le calibre inférieur, $\pu{2 V}$, est trop petit. Le calibre supérieur, avec un digit de $\pu{0,1 V}$, ferait passer $a$ à $\pu{0,25 V}$.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 5&nbsp;: mesurer l'accélération de la pesanteur</p>
<p>Deux groupes mesurent $g$. Le premier trouve $\pu{9,5 m*s-2}$ avec ${u(g) = \pu{0,3 m*s-2}}$. Le second trouve $\pu{9,74 m*s-2}$ avec ${u(g) = \pu{0,02 m*s-2}}$. La valeur de référence est $\pu{9,81 m*s-2}$.</p>
<ol class="le-num">
<li>Quel groupe est le plus proche de la référence&nbsp;?</li>
<li>Calculer $z$ pour chaque groupe et conclure.</li>
<li>Que conseiller au second groupe&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le plus proche n'est pas compatible</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Le second&nbsp;: son écart est $\pu{0,07}$, contre $\pu{0,31}$ pour le premier.</li>
<li>$z_1 = \dfrac{\pu{0,31}}{\pu{0,3}} = \pu{1,0}$&nbsp;: compatible. $z_2 = \dfrac{\pu{0,07}}{\pu{0,02}} = \pu{3,5}$&nbsp;: incompatible.</li>
<li>Chercher une erreur systématique, par exemple une longueur de pendule mal repérée ou les frottements de l'air, ou vérifier que l'incertitude n'a pas été sous-estimée.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 6&nbsp;: la masse volumique d'un caillou</p>
<p>Un caillou a une masse ${m = \pu{48,3 g}}$ avec ${u(m) = \pu{0,1 g}}$. Plongé dans une éprouvette, il déplace ${V = \pu{18 mL}}$ d'eau avec ${u(V) = \pu{1 mL}}$. On cherche $\rho = \dfrac{m}{V}$.</p>
<ol class="le-num">
<li>Calculer les deux incertitudes relatives.</li>
<li>En déduire $u(\rho)$ et écrire le résultat.</li>
<li>Le quartz a une masse volumique de $\pu{2,65 g*mL-1}$. Le caillou peut-il être en quartz&nbsp;?</li>
<li>Faut-il une meilleure balance&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">La balance n'y est pour rien</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$\dfrac{\pu{0,1}}{\pu{48,3}} = 0{,}2\,\%$ et $\dfrac{1}{18} = 5{,}6\,\%$.</li>
<li>$\dfrac{u(\rho)}{\rho} = \sqrt{\pu{0,002}^2 + \pu{0,056}^2} = \pu{0,056}$. Avec ${\rho = \pu{2,683 g*mL-1}}$, ${u(\rho) = \pu{0,149}}$, soit ${\rho = \pu{2,68 g*mL-1}}$ et ${u(\rho) = \pu{0,15 g*mL-1}}$.</li>
<li>$z = \dfrac{|\pu{2,68} - \pu{2,65}|}{\pu{0,15}} = \pu{0,2}$&nbsp;: la mesure est compatible avec le quartz. Elle l'est aussi avec d'autres roches, comme le calcaire, à $\pu{2,7 g*mL-1}$.</li>
<li>Non. Presque toute l'incertitude vient du volume. Il vaudrait mieux plonger plusieurs cailloux identiques, ou utiliser une éprouvette plus fine.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-file-lines"></i>À imprimer</p>
<ul class="nt-facts">
<li><a href="/ecritureresultat.pdf">Écriture d'un résultat</a>&nbsp;: fiche de méthode et exercices, avec son <a href="/ecritureresultatcorr.pdf">corrigé</a>.</li>
<li><a href="/tp-tpsreac.pdf">Temps de réaction</a>&nbsp;: mesurer le sien, et son incertitude.</li>
</ul>
</div>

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
  /* =================== Incertitudes : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var In = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  /* boutons, montage et curseurs */
  function clic(el, T, f) { el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.closest('.nt-predi')) { return; } if (T.blur) { b.blur(); } f(b); if (T.reveil) { T.reveil(); } }); }
  function montage(el, T, haut, alt, bas) { el.innerHTML = haut + '<svg class="le-svg ph-large" role="img" aria-label="' + alt + '"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bas + '</div>'; }
  function curseur(nom, cle, a, b, v, p, dit) { return '<label class="le-cur"><span>' + nom + '</span><input type="range" min="' + a + '" max="' + b + '" value="' + v + '" step="' + p + '" data-c="' + cle + '" data-prevent-swipe aria-label="' + dit + '"></label>'; }
  function regle(el, T, f) { $$(el, 'input').forEach(function (x) { x.addEventListener('input', function (e) { f(e.target.getAttribute('data-c'), +e.target.value); if (T.reveil) { T.reveil(); } }); }); }
  function coupe(T, id, L, x, y, w, h, b, r) { var n = 'ph' + id + (L ? 'l' : 'e') + (T.blur ? 'p' : 'q'); return '<clipPath id="' + n + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/></clipPath><g clip-path="url(#' + n + ')">' + b + '</g>'; }
  function oeil(T, x, y, k) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')">' + chem('M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20', 'none', T.txt, T.eps) + rond(-8, 0, 9, T.a, T.txt, T.ep) + rond(-11, 0, 4, T.txt) + '</g>'; }

  function croix(x, y, r, c, w) { return trait(x - r, y - r, x + r, y + r, c, w) + trait(x - r, y + r, x + r, y - r, c, w); }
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
  function nb(x, n) { var s = Math.abs(x).toFixed(n), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F'); return (x < 0 && +s ? '\u2212' : '') + p.join(','); }
  function alea() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283185 * Math.random()); }
  function bilan(L) { var n = L.length, m = 0, q = 0; L.forEach(function (v) { m += v / n; }); L.forEach(function (v) { q += (v - m) * (v - m); }); return { n: n, m: m, q: q, s: n > 1 ? Math.sqrt(q / (n - 1)) : NaN }; }
  function dit(o, m) { if (o.der !== m) { o.der = m; o.msg.innerHTML = m; } }
  function bande(x, y, w, h, c, o) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(Math.max(0, w)) + '" height="' + f1(h) + '" fill="' + c + '" opacity="' + o + '"/>'; }
  /* point de mesure et barre : plus légers sur la page que dans les présentations (T.blur) */
  function bille(T, x, y, r, c, k) { return T.blur ? rond(x, y, r, c, T.sombre, T.ep * (k || .8)) : rond(x, y, r * .78, c, '#fff', 1.2); }
  function barre(T, x, y, w, h, c, k) { return boite(x, y, w, h, c, T.blur ? T.sombre : 'none', T.blur ? T.ep * k : 0, T.blur ? 0 : 1.5); }
  function trianglev(x, y, r, c) { return '<path d="M' + f1(x) + ' ' + f1(y) + 'l' + f1(-r) + ' ' + f1(r * 1.5) + 'h' + f1(2 * r) + 'Z" fill="' + c + '"/>'; }
  function axe(T, x0, x1, y, a, b, pas, d, u) { var s = trait(x0, y, x1, y, T.blur ? T.txt : T.trait, T.eps), v, X; for (v = a; v <= b + 1e-9; v += pas) { X = x0 + (v - a) / (b - a) * (x1 - x0); s += trait(X, y, X, y + 6, T.blur ? T.txt : T.trait, T.ep) + txt(T, X, y + 22, nb(v, d) + (u && v + pas > b + 1e-9 ? ' ' + u : ''), 13, T.gris); } return s; }

  /* ---------- chronométrer un pendule soi-même ---------- */
  In.chrono = function (el, T) {
    var PER = 1.64, mo = 0, dep = null, R = [[], []], L, W, H, o = { der: '' }, C = [0, 0, 0], N = [1, 5], avis = '', vu = 0;
    montage(el, T, choixDe(T, 'm', ['une oscillation', 'cinq oscillations']), 'Un pendule oscille devant un repère vertical ; vos mesures de sa période se rangent sur deux axes', bouton(T.go, 'data-g', 'Déclencher') + bouton(T.bt, 'data-r', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function cadre() {
      L = estLarge(el); W = L ? 760 : 400; H = L ? 260 : 400; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      C = L ? [140, 22, 172] : [200, 14, 150]; var b = trait(C[0] - 40, C[1], C[0] + 40, C[1], T.blur ? T.txt : T.gris, T.epd) + trait(C[0], C[1] + C[2] - 34, C[0], C[1] + C[2] + 34, T.vif, T.ep * 1.5, ' stroke-dasharray="5 4"') + txt(T, C[0], C[1] + C[2] + 50, 'repère', 13, T.gris) + '<g class="pe"></g><g class="me"></g>';
      svg.innerHTML = b; mesures(); pendule();
    }
    function pendule() { var t = performance.now() / 1000, a = .42 * Math.sin(6.283185 * t / PER), x = C[0] + C[2] * Math.sin(a), y = C[1] + C[2] * Math.cos(a), e = dep === null ? 0 : (performance.now() - dep) / 1000; $(svg, '.pe').innerHTML = trait(C[0], C[1], x, y, T.txt, T.eps) + bille(T, x, y, 13, T.a, 1) + (dep === null ? '' : txt(T, C[0] + (L ? 92 : 128), C[1] + 26, nb(e, 1) + ' s', 19, T.vif) + (N[mo] > 1 ? txt(T, C[0] + (L ? 92 : 128), C[1] + 48, 'oscillation ' + Math.min(9, Math.floor(e / PER) + 1), 13, T.gris) : '')); }
    function mesures() {
      var x0 = L ? 330 : 24, x1 = W - 26, X = function (v) { return x0 + (v - 1.3) / .7 * (x1 - x0); }, b = '';
      [0, 1].forEach(function (k) { var y = (L ? 96 : 268) + k * (L ? 112 : 98), r = bilan(R[k]), tas = {}; b += txt(T, x0, y - (L ? 66 : 54), ['une oscillation', 'cinq oscillations, durée divisée par 5'][k], 14, k === mo ? T.txt : T.gris, 'start'); if (r.n > 1) { b += bande(X(r.m - r.s), y - 48, X(r.m + r.s) - X(r.m - r.s), 48, T.ok, .28); } b += axe(T, x0, x1, y, 1.3, 2, .1, 1, 's'); R[k].forEach(function (v) { var q = Math.round(v / .02); tas[q] = (tas[q] || 0) + 1; }); var hm = Math.min(12, 40 / Math.max.apply(null, [1].concat(Object.keys(tas).map(function (q) { return tas[q] - 1; })))); tas = {}; R[k].forEach(function (v) { var q = Math.round(v / .02), h = tas[q] = (tas[q] || 0) + 1; b += bille(T, X(q * .02), y - 7 - (h - 1) * hm, 5.5, k ? T.b : T.a); }); if (r.n) { b += trait(X(r.m), y - 50, X(r.m), y, T.vif, T.eps); } });
      $(svg, '.me').innerHTML = b;
    }
    function parle() {
      var a = bilan(R[0]), b = bilan(R[1]), f = function (r) { return nb(r.m, 2) + ' s, écart-type ' + (r.n > 1 ? nb(r.s, 3) + ' s' : 'inconnu'); };
      dit(o, avis || (dep !== null ? 'Arrêtez quand la bille repasse devant le repère <b>dans le même sens</b>' + (mo ? ', cinq oscillations plus tard.' : '.') : !a.n && !b.n ? 'Déclenchez quand la bille passe devant le repère.' : (a.n > 2 && b.n > 2 ? 'Une à la fois\u00a0: ' + nb(a.s, 3) + ' s d\u2019écart-type. Cinq à la fois\u00a0: <b>' + nb(b.s, 3) + ' s</b>.' : [a, b][mo].n ? [a, b][mo].n + ' mesure' + ([a, b][mo].n > 1 ? 's' : '') + '\u00a0: moyenne ' + f([a, b][mo]) + '.' : 'Même geste, mais arrêtez après cinq oscillations.')));
      if (a.n >= 3 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    function top() {
      avis = ''; if (dep === null) { dep = performance.now(); } else { var v = (performance.now() - dep) / 1000 / N[mo]; dep = null; if (v < 1.3 || v > 2) { avis = nb(v * N[mo], 2) + ' s\u00a0: ce n\u2019est pas ' + (mo ? 'cinq oscillations' : 'une oscillation') + '. Mesure écartée, recommencez.'; } else { R[mo].push(v); if (R[mo].length > 30) { R[mo].shift(); } } mesures(); }
      $(el, '[data-g]').textContent = dep === null ? 'Déclencher' : 'Arrêter'; parle();
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-m')) { mo = +b.getAttribute('data-m'); dep = null; avis = ''; actif(el, 'm', mo); $(el, '[data-g]').textContent = 'Déclencher'; mesures(); parle(); } else if (b.hasAttribute('data-r')) { R = [[], []]; dep = null; avis = ''; $(el, '[data-g]').textContent = 'Déclencher'; mesures(); parle(); } else { top(); } });
    actif(el, 'm', 0); cadre(); parle();
    return { pas: function () { if (estLarge(el) !== L) { cadre(); } pendule(); return true; }, remplir: function () { var i; for (i = 0; i < 12; i++) { R[0].push(1.64 + .06 * alea()); R[1].push(1.64 + .012 * alea()); } mesures(); parle(); } };
  };

  /* ---------- la cible : erreurs aléatoires et systématique ---------- */
  In.cible = function (el, T) {
    var s = T.blur ? .5 : .16, d = 0, cache = 0, P = [], L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, choixDe(T, 'c', ['cible visible', 'cible cachée']), 'Une cible et des impacts plus ou moins dispersés et décalés', curseur(T.blur ? 'erreurs aléatoires' : 'tremblement de la main', 's', 0, 1, s, .02, 'dispersion des impacts') + curseur(T.blur ? 'erreur systématique' : 'dérèglement du viseur', 'd', 0, 1, 0, .02, 'décalage des impacts') + bouton(T.go, 'data-g', 'Autres tirs'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function tirs() { P = []; while (P.length < 14) { var a = [alea(), alea()]; if (Math.hypot(a[0], a[1]) < 2.2) { P.push(a); } } var m = [0, 0]; P.forEach(function (p) { m[0] += p[0] / 14; m[1] += p[1] / 14; }); P.forEach(function (p) { p[0] -= m[0]; p[1] -= m[1]; }); }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 280 : 372; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var cx = L ? 210 : 200, cy = L ? 140 : 138, R = 124, b = '', F = s < .42, J = d < .3, i, k = 6 + s * 44, X = cx + d * 78, Y = cy - d * 46;
      if (cache) { b += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + T.gris + '" stroke-width="' + T.ep + '" stroke-dasharray="4 7"/>' + txt(T, cx - 92, cy + 104, '?', 30, T.gris); }
      else { for (i = 4; i > 0; i--) { b += rond(cx, cy, R * i / 4, T.blur ? (i % 2 ? '#ff7a66' : '#fff8e8') : (i % 2 ? '#fff' : '#FDF3F1'), T.blur ? '#17242b' : '#E9B9B3', T.ep); } b += croix(cx, cy, T.blur ? 7 : 5, T.blur ? T.sombre : T.imp, T.eps); }
      P.forEach(function (p) { b += bille(T, X + p[0] * k, Y + p[1] * k, 6, T.blur ? '#5fb4ff' : T.a, 1); });
      if (!cache && d > .08) { b += fleche(cx, cy, X, Y, T.sombre, T.eps * 1.2); }
      var x = L ? 400 : 60, y = L ? 104 : 306, D = L ? 0 : 160; [['fidèle', F, 'impacts groupés', 'impacts dispersés', 0], ['juste', J, 'centrés sur la cible', 'décalés', 1]].forEach(function (q, n) { var a = x + n * D, c = y + (L ? n * 78 : 0), z = cache && q[4]; b += txt(T, a, c, z ? 'juste\u00a0?' : (q[1] ? '' : 'pas ') + q[0], T.blur ? 24 : 20, z ? T.gris : q[1] ? T.ok : T.ko, 'start') + txt(T, a, c + 24, z ? 'impossible à dire' : q[1] ? q[2] : q[3], 15, T.gris, 'start'); });
      svg.innerHTML = b;
      dit(o, cache ? '<b>Au laboratoire, la cible est cachée.</b> La dispersion se voit. Le décalage, non.' : F && J ? 'Peu dispersés et bien centrés\u00a0: la mesure est <b>fidèle et juste</b>.' : F ? 'Groupés, mais à côté\u00a0: la mesure est <b>fidèle, mais pas juste</b>.' : J ? 'Chaque tir est mauvais, mais leur moyenne est bonne\u00a0: la mesure est <b>juste, mais pas fidèle</b>.' : 'Dispersés et décalés\u00a0: la mesure n\u2019est <b>ni fidèle ni juste</b>.');
      if ((T.blur ? cache : F && d > .3) && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-c')) { cache = +b.getAttribute('data-c'); actif(el, 'c', cache); } else { tirs(); } dessin(); }); actif(el, 'c', 0);
    regle(el, T, function (c, x) { if (c === 's') { s = x; } else { d = x; } dessin(); });
    tirs(); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- répéter : moyenne, écart-type, incertitude-type ---------- */
  In.releve = function (el, T) {
    var D = [], L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Des mesures d\u2019une distance focale s\u2019empilent sur un axe gradué en centimètres', bouton(T.go, 'data-p="1"', '1 mesure') + bouton(T.go, 'data-p="10"', '10 mesures') + bouton(T.go, 'data-p="100"', '100 mesures') + bouton(T.bt, 'data-p="0"', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 300 : 316; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var x0 = 24, x1 = W - 34, y = L ? 212 : 222, r = bilan(D), X = function (v) { return x0 + (v - 10) / 9 * (x1 - x0); }, b = '', tas = {}, M = 1, k, u = r.s / Math.sqrt(r.n), q = L ? 0 : 1;
      D.forEach(function (v) { k = Math.round(v / .3); tas[k] = (tas[k] || 0) + 1; M = Math.max(M, tas[k]); });
      if (r.n > 1) { b += bande(X(r.m - r.s), 34, X(r.m + r.s) - X(r.m - r.s), y - 34, T.ok, .22); }
      b += axe(T, x0, x1, y, 10, 19, L ? 1 : 3, 0, 'cm'); var h = Math.min(14, (y - 60) / M), l = (x1 - x0) * .3 / 9;
      for (k in tas) { if (h > 9) { for (var i = 0; i < tas[k]; i++) { b += bille(T, X(k * .3), y - 7 - i * h, Math.min(6, l * .45), T.a); } } else { b += barre(T, X(k * .3) - l * .42, y - tas[k] * h, l * .84, tas[k] * h, T.blur ? T.a : '#7FB2E2', .6); } }
      if (r.n) { b += trait(X(r.m), 30, X(r.m), y, T.vif, T.epd) + txt(T, X(r.m), 22, 'moyenne ' + nb(r.m, 2) + ' cm', 15, T.vif); }
      if (r.n > 1) { var e = X(r.m) - X(r.m - u); b += trait(X(r.m - u), y + 46, X(r.m + u), y + 46, T.b, T.epd * 2.2) + txt(T, X(r.m) + e + 12, y + 51, '± u', 15, T.b, 'start') + txt(T, X(r.m + r.s) - 6, 52, 's', 16, T.ok, 'end'); }
      b += txt(T, W / 2 - (L ? 170 : 130), H - 12, 'n = ' + r.n, 16, T.txt) + txt(T, W / 2 - (L ? 0 : 20), H - 12, 's = ' + (r.n > 1 ? nb(r.s, 2) + ' cm' : '…'), 16, T.ok) + txt(T, W / 2 + (L ? 190 : 116), H - 12, 'u = s/√n = ' + (r.n > 1 ? nb(u, 2) + (L ? ' cm' : '') : '…'), 16, T.b);
      svg.innerHTML = b;
      dit(o, !r.n ? 'Une classe cherche l\u2019image la plus nette, et note chaque fois la distance.' : r.n === 1 ? 'Une seule mesure ne dit rien de la dispersion.' : r.n < 12 ? 'La moyenne bouge encore à chaque nouvelle mesure.' : r.n < 100 ? 'La largeur verte change peu. Le trait orange rétrécit.' : '<b>L\u2019écart-type se stabilise</b>\u00a0: les élèves ne sont pas devenus plus adroits. <b>La moyenne, elle, est de mieux en mieux connue.</b>');
      if (r.n >= 100 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
      $$(el, '[data-p]').forEach(function (g) { if (g.getAttribute('data-p') !== '0') { g.disabled = r.n >= 1000; } });
    }
    clic(el, T, function (b) { var p = +b.getAttribute('data-p'), v; if (!p) { D = []; } while (p-- > 0 && D.length < 1000) { do { v = 14.6 + 1.3 * alea(); } while (v < 10.3 || v > 18.8); D.push(Math.round(v * 10) / 10); } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- lire une graduation : une erreur uniforme ---------- */
  In.arrondi = function (el, T) {
    var x = 52.36, E = [], Q = 0, n = 0, L, W, H, NB = 20, HI = [], o = { der: '' }, vu = 0, i; for (i = 0; i < NB; i++) { HI.push(0); }
    montage(el, T, '', 'Une tige posée contre une règle graduée en millimètres, et la répartition des erreurs de lecture', bouton(T.go, 'data-p="1"', 'Une autre tige') + bouton(T.go, 'data-p="200"', '200 tiges') + bouton(T.bt, 'data-p="0"', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 320 : 330; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var a = L ? 49.4 : 50.4, z = L ? 55.6 : 54.6, X = function (v) { return 10 + (v - a) / (z - a) * (W - 20); }, b = '', k, m = Math.round(x), y = 74;
      b += boite(X(a), 28, X(x) - X(a), 40, T.blur ? T.fb : '#FDF0E6', T.blur ? T.sombre : '#DDB193', T.ep, 3) + boite(10, y, W - 20, 48, T.blur ? '#ffe27a' : '#FDF8E8', T.blur ? T.sombre : '#CDB46C', T.ep, 4) + bande(X(m - .5), y + (T.blur ? 0 : .6), X(m + .5) - X(m - .5), T.blur ? 48 : 46.8, T.ok, T.blur ? .35 : .16);
      for (k = Math.ceil(a); k <= z; k++) { b += trait(X(k), y, X(k), y + (k % 5 ? 16 : 22), T.blur ? T.sombre : T.gris, T.eps) + txt(T, X(k), y + 40, k + (k === m ? ' mm' : ''), 14, T.sombre, 'middle'); }
      b += trait(X(x), 18, X(x), y + 2, T.blur ? T.sombre : T.gris, T.ep, ' stroke-dasharray="3 3"') + txt(T, X(x), 14, 'bout de la tige', 13, T.gris);
      var c = W / 2, l = L ? 420 : 320, yb = H - 34, M = Math.max.apply(null, HI.concat([6])), A = function (e) { return c + e * l; }, s = Math.sqrt(Q / Math.max(1, n)), g = L ? 104 : 104;
      if (n > 30) { b += bande(A(-s), yb - g, A(s) - A(-s), g, T.b, T.blur ? .28 : .15); }
      HI.forEach(function (h, k) { if (h) { b += barre(T, A(-.5 + k / NB) + 1, yb - g * .86 * h / M, l / NB - 2, g * .86 * h / M, T.blur ? T.a : '#7FB2E2', .6); } });
      b += axe(T, A(-.5), A(.5), yb, -.5, .5, .5, 1, 'mm') + txt(T, A(-.5), yb - g - 6, 'erreur de lecture', 13.5, T.gris, 'start'); if (n > 30) { b += txt(T, A(s) + 5, yb - g - 6, '± ' + nb(s, 2) + ' mm', 15, T.b, 'start'); }
      svg.innerHTML = b;
      dit(o, n < 31 ? 'On lit ' + m + ' mm. Le bout est quelque part à moins d\u2019une <b>demi-graduation</b>, sans que rien ne dise où.' : n + ' lectures\u00a0: toutes les erreurs entre −0,5 et +0,5 mm sont aussi fréquentes. Leur écart-type vaut ' + nb(s, 2) + ' mm\u00a0; 0,5/√3 = <b>0,29 mm</b>.');
      if (n > 150 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { var p = +b.getAttribute('data-p'), e; if (!p) { n = 0; Q = 0; HI = HI.map(function () { return 0; }); } while (p-- > 0) { x = 51.2 + 2.6 * Math.random(); e = Math.round(x) - x; HI[Math.min(NB - 1, Math.floor((e + .5) * NB))]++; Q += e * e; n++; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- multimètre et sa notice ---------- */
  In.multimetre = function (el, T) {
    var CA = [[2, .001, 3], [20, .01, 2], [200, .1, 1]], k = 2, U = 1.543, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, choixDe(T, 'k', ['calibre 2 V', 'calibre 20 V', 'calibre 200 V']), 'Un multimètre, sa notice, et l\u2019incertitude pour chaque calibre', curseur('tension', 'u', .2, 19.5, 1.543, .001, 'tension mesurée, en volts'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function an(c) { var q = Math.round(U / c[1]) * c[1]; return U >= c[0] ? null : { x: q, p: .005 * q, d: 2 * c[1], a: .005 * q + 2 * c[1] }; }
    function sg(u) { var e = Math.floor(Math.log10(u)), d = 1 - e; return Math.ceil(u * Math.pow(10, d) - 1e-9) / Math.pow(10, d); }
    function fu(u) { var e = Math.floor(Math.log10(sg(u)) + 1e-9); return nb(sg(u), Math.max(0, 1 - e)); }
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 250 : 420; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', c = CA[k], r = an(c), A = CA.map(an), M = Math.max.apply(null, A.map(function (z) { return z ? z.a : 0; })), xm = L ? 20 : 100;
      b += boite(xm, 8, 200, 146, T.blur ? '#ffd84d' : '#FDF6E0', T.blur ? T.sombre : '#CDB46C', T.eps, 14) + boite(xm + 18, 24, 164, 54, T.blur ? '#cfe3c4' : '#F3F8EF', T.blur ? T.sombre : '#B7C7AC', T.ep, 5) + '<text x="' + (xm + 170) + '" y="65" font-size="' + (T.blur ? '36" font-family="DejaVu Sans Mono, Consolas, monospace" font-weight="700' : '34" font-weight="300" style="font-variant-numeric:tabular-nums') + '" fill="#17242b" text-anchor="end">' + (r ? nb(r.x, c[2]) : 'OL') + '</text>' + (T.blur ? rond(xm + 100, 118, 24, '#17242b') : rond(xm + 100, 118, 22, '#fff', '#CDB46C', T.eps)) + trait(xm + 100, 118, xm + 100 + [-15, 0, 15][k] * (T.blur ? 1 : .9), 118 - [12, 19, 12][k] * (T.blur ? 1 : .9), T.blur ? '#fff' : T.txt, T.blur ? 4 : 2) + txt(T, xm + 58, 112, '2', 13, T.sombre) + txt(T, xm + 100, 90, '20', 12, T.sombre) + txt(T, xm + 146, 112, '200', 13, T.sombre);
      b += txt(T, xm, 178, 'notice\u00a0: demi-étendue', 14, T.gris, 'start') + txt(T, xm, 202, 'a = 0,5 % × lecture + 2 × digit', 15, T.txt, 'start') + txt(T, xm, 226, 'digit\u00a0: ' + nb(c[1], c[2]) + ' V', 15, T.txt, 'start');
      var x0 = L ? 330 : 20, y0 = L ? 52 : 280, l = L ? 384 : 360; b += txt(T, x0, y0 - (L ? 30 : 20), 'demi-étendue a pour chaque calibre', 14, T.gris, 'start');
      A.forEach(function (z, i) { var y = y0 + i * (L ? 59 : 46), q = L ? 26 : 16; b += txt(T, x0, y + (L ? 4 : 2), ['2 V', '20 V', '200 V'][i], 14.5, i === k ? T.txt : T.gris, 'start') + (z ? barre(T, x0, y + 10, Math.max(1.5, l * z.p / M), T.blur ? q : q * .6, T.blur ? T.a : '#7FB2E2', .7) + barre(T, x0 + l * z.p / M, y + 10, Math.max(1.5, l * z.d / M), T.blur ? q : q * .6, T.blur ? T.b : '#E6A57C', .7) + txt(T, x0 + 60, y + (L ? 4 : 2), 'a = ' + nb(z.a, 4) + ' V', 14.5, i === k ? T.txt : T.gris, 'start') : txt(T, x0 + 60, y + 4, 'calibre dépassé', 14.5, T.ko, 'start')); });
      b += rond(x0 + 6, H - 14, 5, T.blur ? T.a : '#7FB2E2') + txt(T, x0 + 18, H - 9, '0,5 % de la lecture', 13, T.gris, 'start') + rond(x0 + 186, H - 14, 5, T.blur ? T.b : '#E6A57C') + txt(T, x0 + 198, H - 9, '2 digits', 13, T.gris, 'start');
      svg.innerHTML = b; var best = U < 2 ? 0 : U < 20 ? 1 : 2, u = r && r.a / Math.sqrt(3);
      dit(o, !r ? 'La tension dépasse le calibre\u00a0: l\u2019appareil n\u2019affiche rien d\u2019utile.' : '<i>u</i>(<i>U</i>) = a/√3 = <b>' + fu(u) + ' V</b>, soit ' + nb(u / r.x * 100, u / r.x < .1 ? 1 : 0) + ' % de la valeur lue. ' + (k === best ? 'C\u2019est le meilleur calibre pour cette tension.' : 'Un calibre plus petit ferait mieux.'));
      if (r && k === 0 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { k = +b.getAttribute('data-k'); actif(el, 'k', k); dessin(); }); actif(el, 'k', 2);
    regle(el, T, function (c, x) { U = x; dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- composer deux incertitudes : le triangle rectangle ---------- */
  In.compo = function (el, T) {
    var a = 3, c = 9, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Un triangle rectangle dont les côtés sont les incertitudes relatives', curseur('distance', 'a', 0, 10, 3, .1, 'incertitude relative sur la distance, en pourcent') + curseur('durée', 'c', 0, 10, 9, .1, 'incertitude relative sur la durée, en pourcent'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 330; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 25 : 20, x = L ? 40 : 62, y = L ? 262 : 262, h = Math.sqrt(a * a + c * c), b = '', X = x + c * k, Y = y - a * k, m = Math.max(a, c), p = Math.min(a, c);
      b += trait(x, y, X, y, T.b, T.epd * 1.7) + trait(X, y, X, Y, T.a, T.epd * 1.7); if (a > .6 && c > .6) { b += chem('M' + f1(X - 11) + ' ' + y + 'v-11h11', 'none', T.gris, T.ep); }
      b += fleche(x, y, X, Y, T.vif, T.epd * 1.6) + txt(T, (x + X) / 2, y + 24, 'durée\u00a0: ' + nb(c, 1) + ' %', 16, T.b) + txt(T, X + 12, (y + Y) / 2 + 5, (L ? 'distance\u00a0: ' : '') + nb(a, 1) + ' %', 16, T.a, 'start') + txt(T, L ? 470 : 20, L ? 60 : 26, 'vitesse\u00a0: ' + nb(h, 1) + ' %', T.blur ? 24 : 21, T.vif, 'start') + txt(T, L ? 470 : 20, L ? 88 : 50, 'et non ' + nb(a, 1) + ' + ' + nb(c, 1) + ' = ' + nb(a + c, 1) + ' %', 15, T.gris, 'start');
      if (L) { b += txt(T, 470, 136, 'v = d / Δt', T.blur ? 20 : 17, T.txt, 'start'); }
      svg.innerHTML = b;
      dit(o, m === 0 ? 'Deux mesures parfaites\u00a0: cela n\u2019existe pas.' : m > 2 * p ? '<b>La ' + (c > a ? 'durée' : 'distance') + ' domine.</b> Rendre l\u2019autre mesure parfaite ne ferait passer que de ' + nb(h, 1) + ' à ' + nb(m, 1) + ' %.' : 'Les deux mesures pèsent autant ou presque\u00a0: il faut améliorer les deux.');
      if (!vu && m > 3 * p) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (q, x) { if (q === 'a') { a = x; } else { c = x; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- comparer à une référence ---------- */
  In.zscore = function (el, T) {
    var m = 9.42, u = .25, L, W, H, o = { der: '' }, vu = 0, REF = 9.81;
    montage(el, T, '', 'Valeur mesurée, incertitude-type et valeur de référence sur un axe', curseur('valeur mesurée', 'm', 8.8, 10.8, 9.42, .01, 'valeur mesurée de g') + curseur('incertitude-type', 'u', .02, .4, .25, .01, 'incertitude-type sur g'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 250 : 250; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var a = 8.6, z = 11, x0 = 20, x1 = W - 40, y = 196, X = function (v) { return x0 + (v - a) / (z - a) * (x1 - x0); }, b = '', i, Z = Math.abs(m - REF) / u, C = function (v) { return Math.max(x0, Math.min(x1, X(v))); }, d = '';
      (T.blur ? [[2, .16], [1, .3]] : [[2, .09], [1, .16]]).forEach(function (q) { b += bande(C(m - q[0] * u), 60, C(m + q[0] * u) - C(m - q[0] * u), y - 60, T.a, q[1]); });
      for (i = -40; i <= 40; i++) { var t = i / 10; if (X(m + t * u) > x0 && X(m + t * u) < x1) { d += (d ? 'L' : 'M') + f1(X(m + t * u)) + ' ' + f1(y - 118 * Math.exp(-t * t / 2)); } }
      b += chem(d, 'none', T.a, T.epd) + axe(T, x0, x1, y, a, z, .4, 1, L ? 'm/s²' : '') + trait(X(m), 60, X(m), y, T.a, T.eps) + txt(T, X(m), 50, L ? 'mesure' : 'mesure', 15, T.a);
      b += trait(X(REF), 24, X(REF), y, T.imp, T.epd) + txt(T, X(REF), 16, 'référence\u00a0: 9,81', 15, T.blur ? '#ff9a8c' : T.imp); if (Z > .15) { b += fleche(X(m), 120, X(REF), 120, T.vif, T.eps * 1.2); }
      b += txt(T, W / 2, H - 8, 'z = |' + nb(m, 2) + ' − 9,81| / ' + nb(u, 2) + ' = ' + nb(Z, 1), 18, T.vif); svg.innerHTML = b;
      dit(o, Z <= 2 ? (u > .3 ? '<b>Compatible</b>, mais l\u2019incertitude est si grande que presque tout le serait.' : 'z ≤ 2\u00a0: la mesure est <b>compatible</b> avec la référence.') : Z < 5 ? 'z &gt; 2\u00a0: <b>pas compatible</b>. Erreur systématique\u00a0? Incertitude sous-estimée\u00a0?' : 'z &gt; 5\u00a0: <b>le hasard ne peut plus l\u2019expliquer.</b> Quelque chose a été oublié.');
      if (Z > 2 && u < .25 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (c, x) { if (c === 'm') { m = x; } else { u = x; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- la dispersion des moyennes ---------- */
  In.moyennes = function (el, T) {
    var NN = [1, 4, 16, 100], q = 1, S = [], MO = [], L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '<span class="in-nom">mesures par série\u00a0:</span>' + choixDe(T, 'n', NN), 'En haut, une série de mesures et sa moyenne ; en bas, les moyennes de toutes les séries', bouton(T.go, 'data-p="1"', 'Une série') + bouton(T.go, 'data-p="500"', '500 séries') + bouton(T.bt, 'data-p="0"', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 310 : 310; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var x0 = 20, x1 = W - 20, X = function (v) { return x0 + (v - 65) / 30 * (x1 - x0); }, b = '', y1 = 84, y2 = H - 34, n = NN[q], r = bilan(S), R = bilan(MO), h = [], k, M = 5, B = 90;
      b += txt(T, x0, 16, 'une série de ' + n + ' mesure' + (n > 1 ? 's' : ''), 14, T.gris, 'start') + bande(X(67), 46, X(93) - X(67), y1 - 46, T.a, .16) + trait(x0, y1, x1, y1, T.txt, T.eps);
      S.forEach(function (v, i) { b += rond(X(v), y1 - 9 - (i * 7 % 4) * (n > 4 ? 7 : 0), n > 16 ? 3.4 : 5.5, T.a, T.sombre, T.ep * .7); }); if (r.n) { b += trianglev(X(r.m), y1 + 3, 9, T.b); }
      b += txt(T, x0, 130, 'les moyennes de ' + (MO.length || '') + ' séries', 14, T.gris, 'start') + axe(T, x0, x1, y2, 65, 95, L ? 5 : 10, 0);
      for (k = 0; k < B; k++) { h.push(0); } MO.forEach(function (v) { k = Math.floor((v - 65) / 30 * B); h[k]++; M = Math.max(M, h[k]); });
      if (R.n > 20) { b += bande(X(R.m - R.s), 142, X(R.m + R.s) - X(R.m - R.s), y2 - 142, T.b, .25); }
      h.forEach(function (c, k) { if (c) { b += boite(X(65 + k * 30 / B), y2 - 118 * c / M, (x1 - x0) / B - .6, 118 * c / M, T.b, T.sombre, T.ep * .4); } });
      if (R.n > 20) { b += txt(T, x1, 130, 'écart-type ' + nb(R.s, 2), 16, T.b, 'end'); } svg.innerHTML = b;
      dit(o, R.n <= 20 ? 'Chaque mesure tombe n\u2019importe où entre 67 et 93, avec un écart-type <i>s</i> = 7,5.' : n === 1 ? 'Une seule mesure par série\u00a0: les «\u00a0moyennes\u00a0» sont aussi dispersées que les mesures.' : 'Avec ' + n + ' mesures par série, l\u2019écart-type des moyennes est divisé par ' + nb(7.506 / R.s, 1) + '. <b>√' + n + ' = ' + Math.sqrt(n) + '.</b>');
      if (n > 1 && R.n > 400 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-n')) { q = +b.getAttribute('data-n'); actif(el, 'n', q); S = []; MO = []; dessin(); return; } var p = +b.getAttribute('data-p'), i, m; if (!p) { S = []; MO = []; } while (p-- > 0 && MO.length < 5000) { S = []; m = 0; for (i = 0; i < NN[q]; i++) { S.push(67 + 26 * Math.random()); m += S[i] / NN[q]; } MO.push(m); } dessin(); });
    actif(el, 'n', 1); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- additionner n erreurs indépendantes : la spirale de Théodore ---------- */
  In.spirale = function (el, T) {
    var n = 1, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Une spirale de triangles rectangles\u00a0; chaque nouveau côté mesure s, et l\u2019hypoténuse s fois racine de n', curseur('nombre de mesures', 'n', 1, 16, 1, 1, 'nombre de mesures'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 760 : 400; H = L ? 330 : 440; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 40 : 38, cx = L ? 196 : 206, cy = L ? 152 : 142, a = 0, b = '', i, P = [[k, 0]], q = function (p) { return f1(cx + p[0]) + ' ' + f1(cy + p[1]); }, r;
      for (i = 1; i < n; i++) { a += Math.atan(1 / Math.sqrt(i)); r = k * Math.sqrt(i + 1); P.push([r * Math.cos(a), r * Math.sin(a)]); }
      for (i = 1; i < n; i++) { b += chem('M' + q([0, 0]) + 'L' + q(P[i - 1]) + 'L' + q(P[i]) + 'Z', i % 2 ? T.fa : T.fb, T.sombre, T.ep, ' opacity="' + (T.blur ? .8 : .7) + '"'); }
      b += trait(cx, cy, cx + P[0][0], cy, T.txt, T.epd * 1.4); for (i = 1; i < n; i++) { b += trait(cx + P[i - 1][0], cy + P[i - 1][1], cx + P[i][0], cy + P[i][1], T.txt, T.epd * 1.4); }
      b += fleche(cx, cy, cx + P[n - 1][0], cy + P[n - 1][1], T.vif, T.epd * 1.7);
      var x = L ? 420 : 24, y = L ? 74 : 344, l = L ? 256 : 350, R = Math.sqrt(n);
      b += txt(T, x, y - 12, 'erreur sur la somme\u00a0: √' + n + ' × s = ' + nb(R, 2) + ' s', 15.5, T.vif, 'start') + boite(x, y, l * R / 4, L ? 20 : 14, T.vif, T.sombre, T.ep, 3) + txt(T, x, y + (L ? 74 : 42), 'erreur sur la moyenne\u00a0: s/√' + n + ' = ' + nb(1 / R, 2) + ' s', 15.5, T.b, 'start') + boite(x, y + (L ? 86 : 52), l / 4 / R, L ? 20 : 14, T.b, T.sombre, T.ep, 3); if (L) { b += txt(T, x, 224, 'La somme de ' + n + ' mesure' + (n > 1 ? 's' : '') + ' se divise par ' + n + ',', 14, T.gris, 'start') + txt(T, x, 244, 'son erreur aussi.', 14, T.gris, 'start'); }
      svg.innerHTML = b;
      dit(o, n === 1 ? 'Une mesure\u00a0: une erreur de taille <i>s</i>.' : n === 2 ? 'Deux erreurs indépendantes sont perpendiculaires\u00a0: Pythagore donne √(<i>s</i>² + <i>s</i>²) = √2 <i>s</i>.' : n === 4 ? 'Quatre mesures\u00a0: l\u2019erreur sur la somme n\u2019a que doublé. Celle sur la moyenne est <b>divisée par 2</b>.' : n === 16 ? 'Seize mesures pour une erreur <b>divisée par 4</b>. Chaque progrès coûte plus cher que le précédent.' : 'Chaque erreur s\u2019ajoute à angle droit. L\u2019hypoténuse mesure √' + n + ' × <i>s</i>.');
      if (n === 16 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (c, x) { n = x; dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- d'où mesurer les écarts ? ---------- */
  In.centre = function (el, T) {
    var D = [3.1, 3.9, 5.2, 6.1], MU = 6, c = 8, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Quatre mesures sur un axe et la courbe de la moyenne des carrés des écarts selon le point de départ', curseur('point de départ des écarts', 'c', 1, 11, 8, .05, 'point à partir duquel on compte les écarts') + bouton(T.go, 'data-g', 'Autres mesures'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 720 : 400; H = L ? 310 : 310; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var x0 = 20, x1 = W - 20, X = function (v) { return x0 + v / 12 * (x1 - x0); }, r = bilan(D), v0 = r.q / 4, F = function (z) { return v0 + (z - r.m) * (z - r.m); }, yb = 206, Y = function (f) { return yb - f * 9; }, b = '', d = '', i, ya = 262, q = Math.abs(c - r.m) < .12, m = Math.abs(c - MU) < .12;
      for (i = 0; i <= 120; i++) { var z = i / 10; if (F(z) < 20) { d += (d ? 'L' : 'M') + f1(X(z)) + ' ' + f1(Y(F(z))); } }
      b += trait(x0, yb, x1, yb, T.gris, T.ep) + txt(T, x0, 16, 'moyenne des (écarts)²', 14, T.gris, 'start') + chem(d, 'none', T.a, T.epd) + trait(X(MU), 30, X(MU), ya + 14, T.imp, T.ep, ' stroke-dasharray="5 4"') + trait(X(r.m), Y(v0), X(r.m), ya + 14, T.ok, T.ep, ' stroke-dasharray="5 4"');
      b += rond(X(MU), Y(F(MU)), 5, T.imp) + rond(X(r.m), Y(v0), 5, T.ok);
      D.forEach(function (v, i) { var y = ya - 30 + i * 9; b += trait(X(c), y, X(v), y, T.vif, T.eps); });
      b += trait(x0, ya + 14, x1, ya + 14, T.txt, T.eps); D.forEach(function (v) { b += rond(X(v), ya + 14, 7, T.a, T.sombre, T.ep); });
      b += trait(X(c), Math.max(30, Y(F(c))), X(c), ya + 14, T.vif, T.eps) + rond(X(c), Math.max(30, Y(F(c))), 7, T.vif, T.sombre, T.ep);
      var g = Math.abs(X(MU) - X(r.m)) < (L ? 95 : 60), s = MU > r.m; b += txt(T, X(MU) + (g ? (s ? -3 : 3) : 0), ya + 40, 'μ', 18, T.blur ? '#ff9a8c' : T.imp, g ? (s ? 'start' : 'end') : 'middle') + txt(T, X(r.m) + (g ? (s ? 3 : -3) : 0), ya + 40, L ? 'moyenne des mesures' : 'moyenne', 14, T.ok, g ? (s ? 'end' : 'start') : 'middle'); svg.innerHTML = b;
      dit(o, 'Moyenne des carrés\u00a0: <b>' + nb(F(c), 2) + '</b>. ' + (q ? '<b>Le plus petit résultat possible</b> s\u2019obtient depuis la moyenne des mesures.' : m ? 'Depuis la vraie valeur μ, on trouve davantage que depuis la moyenne des mesures (' + nb(v0, 2) + ').' : 'Cherchez le point qui donne la plus petite valeur.'));
      if (q && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (k, x) { c = x; dessin(); }); clic(el, T, function () { do { D = [0, 0, 0, 0].map(function () { return bornes(MU + 1.8 * alea(), 1, 11); }).sort(function (a, b) { return a - b; }); } while (Math.abs(bilan(D).m - MU) < .5); dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- population et échantillons ---------- */
  In.population = function (el, T) {
    var P = [], NN = [2, 3, 5, 10], q = 0, E = [], K = 0, S0 = 0, L, W, H, o = { der: '' }, vu = 0, V = 0, G = [0, 0], g = 0;
    montage(el, T, '<span class="in-nom">taille de l\u2019échantillon\u00a0:</span>' + choixDe(T, 'n', NN), 'Cinquante points dans un plan, un échantillon tiré au hasard, et deux estimations de la variance', bouton(T.go, 'data-p="1"', 'Un échantillon') + bouton(T.go, 'data-p="2000"', '2000 échantillons') + bouton(T.bt, 'data-p="0"', 'Effacer'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    (function () { var s = 7, i; function a() { s = s * 16807 % 2147483647; return s / 2147483647; } for (i = 0; i < 50; i++) { P.push([.05 + .9 * a(), .06 + .88 * a()]); } P.forEach(function (p) { G[0] += p[0] / 50; G[1] += p[1] / 50; }); P.forEach(function (p) { V += (Math.pow(p[0] - G[0], 2) + Math.pow(p[1] - G[1], 2)) / 50; }); }());
    function tire() { var n = NN[q], m = [0, 0], v = 0; E = []; for (var i = 0; i < n; i++) { E.push(Math.floor(50 * Math.random())); } E.forEach(function (k) { m[0] += P[k][0] / n; m[1] += P[k][1] / n; }); E.forEach(function (k) { v += (Math.pow(P[k][0] - m[0], 2) + Math.pow(P[k][1] - m[1], 2)) / n; }); K++; S0 += v; g = m; }
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 300 : 440; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var c = L ? 280 : 270, x = L ? 10 : 65, y = 10, b = boite(x, y, c, c, T.creux, T.gris, T.ep, 8), X = function (p) { return x + p[0] * c; }, Y = function (p) { return y + p[1] * c; }, n = NN[q];
      if (E.length) { E.forEach(function (k) { b += trait(X(g), Y(g), X(P[k]), Y(P[k]), T.vif, T.ep); }); }
      P.forEach(function (p, i) { var e = E.indexOf(i) >= 0; b += rond(X(p), Y(p), e ? 6 : 3.4, e ? T.vif : T.gris, e ? T.sombre : null, T.ep); });
      b += croix(X(G), Y(G), 7, T.imp, T.epd); if (E.length) { b += rond(X(g), Y(g), 5, T.ok, T.sombre, T.ep); }
      var x0 = L ? 330 : 20, y0 = L ? 60 : 320, l = L ? 380 : 356, k = l / (V * 1.25), m = K ? S0 / K : 0; b += trait(x0 + V * k, y0 - 16, x0 + V * k, y0 + (L ? 150 : 100), T.imp, T.eps, ' stroke-dasharray="6 5"') + txt(T, x0 + V * k, y0 - 24, 'variance vraie', 14, T.blur ? '#ff9a8c' : T.imp);
      [['on divise par n', m, T.a], ['on divise par n − 1', m * n / (n - 1), T.ok]].forEach(function (z, i) { var yy = y0 + i * (L ? 80 : 54); b += txt(T, x0, yy + 6, z[0], 15, T.txt, 'start') + boite(x0, yy + 14, Math.min(l + 10, z[1] * k), L ? 30 : 20, z[2], T.sombre, T.ep, 3) + (K ? txt(T, x0 + 8, yy + (L ? 35 : 29), nb(100 * z[1] / V, 0) + ' %', 14, T.surno, 'start') : ''); });
      b += txt(T, x0, L ? 236 : 436, K ? 'moyenne sur ' + nb(K, 0) + ' échantillon' + (K > 1 ? 's' : '') : '', 14, T.gris, 'start'); if (L) { b += croix(x0 + 6, 262, 5, T.imp, T.epd) + txt(T, x0 + 18, 267, 'centre de tous les points', 13, T.gris, 'start') + rond(x0 + 198, 262, 5, T.ok, T.sombre, T.ep) + txt(T, x0 + 210, 267, 'centre de l\u2019échantillon', 13, T.gris, 'start'); }
      svg.innerHTML = b;
      dit(o, !K ? 'On ne connaît que quelques points, tirés au hasard. Que devine-t-on de la dispersion de tous\u00a0?' : K < 200 ? 'Le centre de l\u2019échantillon est toujours <b>au milieu de ses points</b>\u00a0: les écarts paraissent trop petits.' : 'En divisant par <i>n</i> = ' + n + ', on trouve en moyenne ' + nb(100 * m / V, 0) + ' % de la variance vraie. <b>(<i>n</i> − 1)/<i>n</i> = ' + nb(100 * (n - 1) / n, 0) + ' %.</b>');
      if (K > 1000 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-n')) { q = +b.getAttribute('data-n'); actif(el, 'n', q); K = 0; S0 = 0; E = []; } else { var p = +b.getAttribute('data-p'); if (!p) { K = 0; S0 = 0; E = []; } while (p-- > 0) { tire(); } } dessin(); });
    actif(el, 'n', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- des intervalles et une référence ---------- */
  In.intervalles = function (el, T) {
    var NN = [2, 5, 10, 100], q = 2, w = 1, cache = 0, S = [], tot = 0, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '<div class="in-deux"><span class="in-nom">mesures par série\u00a0:</span>' + choixDe(T, 'n', NN) + choixDe(T, 'w', ['± u', '± 2u']) + '</div>', 'Cinquante résultats avec leur intervalle, et la valeur de référence', bouton(T.go, 'data-g="1"', '50 séries') + bouton(T.go, 'data-g="20"', '1000 séries') + bouton(T.bt, 'data-h', 'Cacher la référence'));
    var svg = $(el, 'svg'), bons = [0, 0]; o.msg = $(el, '.le-m');
    function dedans(s) { return Math.abs(s[0]) <= w * s[1]; }
    function serie() { S = []; for (var i = 0; i < 50; i++) { var D = [], k; for (k = 0; k < NN[q]; k++) { D.push(alea()); } var r = bilan(D), s = [r.m, r.s / Math.sqrt(r.n)]; S.push(s); tot++; if (Math.abs(s[0]) <= s[1]) { bons[0]++; } if (Math.abs(s[0]) <= 2 * s[1]) { bons[1]++; } } }
    function dessin() {
      L = estLarge(el); W = L ? 760 : 400; H = L ? 270 : 280; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var y = H / 2, k = (L ? 52 : 52) * Math.sqrt(NN[q]) / (q ? 1 : 1.5), b = '', c = 0; if (!cache) { b += trait(6, y, W - 6, y, T.imp, T.epd); }
      S.forEach(function (s, i) { var x = 12 + (i + .5) * (W - 24) / 50, d = dedans(s), z = cache ? T.gris : d ? T.ok : T.ko; if (d) { c++; } b += trait(x, bornes(y - k * (s[0] + w * s[1]), 4, H - 4), x, bornes(y - k * (s[0] - w * s[1]), 4, H - 4), z, L ? 5 : 3.4) + rond(x, bornes(y - k * s[0], 4, H - 4), L ? 4 : 2.8, T.txt); });
      if (!cache) { b += txt(T, W - 8, y - 8, S.length ? '' : 'valeur de référence', 15, T.blur ? '#ff9a8c' : T.imp, 'end'); } svg.innerHTML = b;
      dit(o, !S.length ? 'Chaque trait vertical sera un résultat\u00a0: la moyenne d\u2019une série et son intervalle.' : cache ? '<b>Voilà ce que l\u2019on a vraiment.</b> Rien ne distingue les bons intervalles des mauvais.' : 'Sur l\u2019image\u00a0: ' + c + ' intervalles sur 50 contiennent la référence. Sur ' + nb(tot, 0) + ' séries\u00a0: <b>' + nb(100 * bons[w - 1] / tot, tot > 900 ? 1 : 0) + ' %</b>.');
      if (tot > 900 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-n')) { q = +b.getAttribute('data-n'); actif(el, 'n', q); S = []; tot = 0; bons = [0, 0]; serie(); } else if (b.hasAttribute('data-w')) { w = 1 + +b.getAttribute('data-w'); actif(el, 'w', w - 1); } else if (b.hasAttribute('data-h')) { cache = 1 - cache; b.textContent = cache ? 'Montrer la référence' : 'Cacher la référence'; } else { var p = +b.getAttribute('data-g'); while (p-- > 0) { serie(); } } dessin(); });
    actif(el, 'n', 2); actif(el, 'w', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- compter les grains de riz d'un tas ---------- */
  In.grains = function (el, T) {
    var MG = .0192, TAS = 435.5, k = 10, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Une balance au dixième de gramme, des grains comptés et l\u2019estimation du nombre de grains du tas', curseur('grains comptés et pesés', 'p', 0, 100, 11, 1, 'nombre de grains comptés'));
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 290 : 400; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var m = Math.round(k * MG * 10) / 10, lo = TAS * k / (m + .05), hi = TAS * k / (m - .05), e = TAS * k / m, b = '', i, s = 11, a = function () { s = s * 16807 % 2147483647; return s / 2147483647; }, cx = L ? 160 : 200, by = 190;
      b += boite(cx - 120, by, 240, 12, T.metal, T.sombre, T.ep, 4) + boite(cx - 104, by + 12, 208, 56, T.blur ? '#fff8e8' : '#EEF2F7', T.sombre, T.eps, 8) + boite(cx - 58, by + 22, 116, 36, T.blur ? '#cfe3c4' : '#E3EDDC', T.sombre, T.ep, 4) + '<text x="' + (cx + 46) + '" y="' + (by + 49) + '" font-size="25" fill="#17242b" text-anchor="end" font-family="DejaVu Sans Mono, Consolas, monospace" font-weight="700">' + nb(m, 1) + ' g</text>';
      var n = Math.min(k, 420), l = Math.min(100, 18 + 5.2 * Math.sqrt(n) * 1.1); for (i = 0; i < n; i++) { var u = a() * 2 - 1, h = a() * a() * (1 - u * u) * l * .95, r = a() * 180; b += '<ellipse cx="' + f1(cx + u * l) + '" cy="' + f1(by - 3 - h) + '" rx="6" ry="2.3" transform="rotate(' + f1((r - 90) * .5) + ' ' + f1(cx + u * l) + ' ' + f1(by - 3 - h) + ')" fill="' + (T.blur ? '#fff8e8' : '#fff') + '" stroke="' + (T.blur ? '#17242b' : '#B98A1C') + '" stroke-width=".9"/>'; }
      b += txt(T, cx, 20, k + ' grains', 17, T.txt);
      var x0 = L ? 340 : 20, x1 = W - 20, y = L ? 176 : 336, X = function (v) { return x0 + bornes((v - 13000) / 25000, 0, 1) * (x1 - x0); }; b += txt(T, x0, y - 110 + (L ? 0 : 60), 'grains dans le tas de 435,5 g', 14, T.gris, 'start') + (L ? txt(T, x0, y - 80, k + ' × 435,5 / ' + nb(m, 1), 16, T.txt, 'start') : '') + bande(X(lo), y - 34, Math.max(2, X(hi) - X(lo)), 34, T.b, .5) + trait(X(e), y - 40, X(e), y, T.vif, T.epd);
      [15000, 20000, 25000, 30000, 35000].slice(0, L ? 5 : 4).forEach(function (v) { b += trait(X(v), y, X(v), y + 6, T.txt, T.ep) + txt(T, X(v), y + 22, nb(v, 0), 13, T.gris); }); b += trait(x0, y, x1, y, T.txt, T.eps);
      var p = m < 1 ? 1 : m < 10 ? 2 : 3, d = Math.pow(10, 5 - p), z = Math.round(e / d) * d; b += txt(T, x0, y + (L ? 66 : 54), 'pesée\u00a0: ' + p + ' chiffre' + (p > 1 ? 's' : '') + ' significatif' + (p > 1 ? 's' : '') + '\u00a0→ ' + nb(z / 1e4, p - 1) + ' × 10⁴', 16, T.vif, 'start');
      svg.innerHTML = b;
      dit(o, 'La balance arrondit au dixième\u00a0: la masse réelle est entre ' + nb(m - .05, 2) + ' et ' + nb(m + .05, 2) + ' g. Le tas contient entre <b>' + nb(lo, 0) + '</b> et <b>' + nb(hi, 0) + '</b> grains.');
      if (k > 500 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    regle(el, T, function (c, x) { k = Math.round(8 * Math.pow(65.2, x / 100)); if (x === 11) { k = 10; } dessin(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  /* ---------- une aire dont les côtés sont mal connus ---------- */
  In.aire = function (el, T) {
    var A = [[5, 0], [5.2, 1], [5.23, 2], [5.235, 3]], B = [[3, 0], [2.7, 1], [2.73, 2], [2.728, 3]], a = 2, c = 1, L, W, H, o = { der: '' }, vu = 0;
    montage(el, T, '', 'Un rectangle dont les côtés sont connus avec un nombre fini de chiffres', '<div class="in-deux"><span class="in-nom">longueur (cm)</span>' + choixDe(T, 'a', A.map(function (x) { return nb(x[0], x[1]); })) + '</div><div class="in-deux"><span class="in-nom">largeur (cm)</span>' + choixDe(T, 'c', B.map(function (x) { return nb(x[0], x[1]); })) + '</div>');
    var svg = $(el, 'svg'); o.msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 740 : 400; H = L ? 250 : 360; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 62 : 60, x = L ? 20 : 20, y = 24, x_ = A[a], y_ = B[c], da = .5 * Math.pow(10, -x_[1]), dc = .5 * Math.pow(10, -y_[1]), lo = (x_[0] - da) * (y_[0] - dc), hi = (x_[0] + da) * (y_[0] + dc), b = '', p = Math.min(a, c) + 1, e = Math.floor(Math.log10(x_[0] * y_[0])), P = x_[0] * y_[0], d = p - 1 - e;
      b += boite(x, y, (x_[0] + da) * k, (y_[0] + dc) * k, T.fb, T.b, T.ep) + boite(x, y, (x_[0] - da) * k, (y_[0] - dc) * k, T.fa, T.a, T.ep) + txt(T, x + x_[0] * k / 2, y - 8, nb(x_[0], x_[1]) + ' cm', 15, T.txt) + txt(T, x + (x_[0] - da) * k / 2, y + (y_[0] - dc) * k / 2 + 5, 'aire certaine', 14.5, T.sombre);
      var z = L ? 420 : 20, q = L ? 50 : 246, r = Math.round(P * Math.pow(10, d)) / Math.pow(10, d); b += txt(T, z, q, 'au moins ' + nb(lo, 2) + ' cm²', 17, T.a, 'start') + txt(T, z, q + 28, 'au plus ' + nb(hi, 2) + ' cm²', 17, T.b, 'start') + txt(T, z, q + 68, nb(x_[0], x_[1]) + ' × ' + nb(y_[0], y_[1]) + ' = ' + nb(P, x_[1] + y_[1]), 16, T.gris, 'start') + txt(T, z, q + 98, '→ ' + (d < 0 ? nb(r / Math.pow(10, e), p - 1) + ' × 10¹' : nb(r, d)) + ' cm²', 22, T.vif, 'start');
      svg.innerHTML = b;
      dit(o, a === c ? 'Les deux côtés sont connus avec ' + p + ' chiffre' + (p > 1 ? 's' : '') + ' significatif' + (p > 1 ? 's' : '') + '\u00a0: le résultat aussi.' : 'Le côté le moins bien connu fait presque toute la bande orange. <b>Affiner l\u2019autre ne servirait à rien.</b>');
      if (a !== c && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-a')) { a = +b.getAttribute('data-a'); actif(el, 'a', a); } else { c = +b.getAttribute('data-c'); actif(el, 'c', c); } dessin(); }); actif(el, 'a', 2); actif(el, 'c', 1);
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; } };
  };

  var T0 = {
      txt: INK, gris: '#64748B', ok: '#10B981', ko: '#E11D48', fond: '#fff', trait: '#94A3B8', bord: '#E2E8F0', creux: '#EEF2F7',
      ep: .9, eps: 1.1, epd: 1.5, gras: 400, police: 'system-ui, sans-serif', surno: '#fff', sombre: INK, vif: '#2A6BC4',
      verre: '#F6FAFD', verre2: '#FBFDFE', vtr: '#64748B', liq: '#C4E1F6', eauf: '#DDEFFB', eaufl: '#2A8FD6', metal: '#A3AFBD', chauffe: '#F3DDCB', tchauffe: '#B4764A', ponce: '#fff', tuyau: '#E3B98F', filtrat: '#E9D5F2', joint: '#F0C7B8', papier: '#fff', cristal: '#F7E6B5', tcristal: '#B98A1C', rouge: '#D63B3B', eluant: '#D8F0D2', plaque: '#FDFDFB', organ: '#FBE9B7', cp: '#E4565C', cm: '#3B8BD9', ch: '#7C5AC2', fch: '#DDD3F7', u: '#3F8F2F', mas: '#EFC257', tmas: '#8A6414', gaz: '#1F78C8', gz2: '#D63B3B', eau: '#BFE0F7', huile: '#F8E3A0', miel: '#EFB457', merc: '#C3CBD6', air: '#F3F9FE', joi: '#475569', mer: '#8CC4EE', ter2: '#7FB069', cC: '#475569', cH: '#FFFFFF', cO: '#E4565C', cT: '#334155', fl1: '#FBBF24', fl2: '#F97316', fl3: '#3B82F6', tache: ['#7C5AC2', '#C2590A'],
      a: '#1F78C8', fa: '#BBDCF5', b: '#C2590A', fb: '#F9D3B4', imp: '#D63B3B', courbe: '#334155', cour2: '#94A3B8',
      go: 'nt-btn nt-btn-main', bt: 'nt-btn', seg: 'le-seg', rang: 'le-rang', msg: 'nt-msg le-m' };
  function theme(o) { var T = {}, k; for (k in T0) { T[k] = T0[k]; } for (k in o || {}) { T[k] = o[k]; } return T; }
  function hasard(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* =================== animations : [identifiant, fonction, question avant, choix, rang du bon, dessin caché jusqu'à la réponse] =================== */
  [['lab-chrono', 'chrono', 'on chronomètre trois fois la même oscillation. Les trois durées seront&nbsp;:', ['identiques', 'un peu différentes', 'de plus en plus justes'], 1],
    ['lab-cible', 'cible', 'un archer ne tremble presque pas, mais son viseur est déréglé. Où arrivent ses flèches&nbsp;?', ['groupées au centre', 'groupées, mais à côté du centre', 'éparpillées sur toute la cible'], 1, true],
    ['lab-releve', 'releve', 'on passe de 10 à 100 mesures. L\u2019écart-type des mesures&nbsp;:', ['devient dix fois plus petit', 'reste à peu près le même', 'tend vers zéro'], 1],
    ['lab-arrondi', 'arrondi', 'on lit 52 mm sur une règle au millimètre. L\u2019erreur la plus probable est&nbsp;:', ['0 mm', '0,5 mm', 'aucune ne l\u2019est plus qu\u2019une autre'], 2],
    ['lab-multimetre', 'multimetre', 'pour mesurer 1,5 V, le meilleur calibre est&nbsp;:', ['2 V', '20 V', '200 V'], 0],
    ['lab-compo', 'compo', 'l\u2019incertitude est de 9 % sur la durée et de 1 % sur la distance. Rendre la distance parfaite&nbsp;:', ['supprime l\u2019incertitude sur la vitesse', 'la réduit à 8 %', 'n\u2019y change presque rien'], 2],
    ['lab-zscore', 'zscore', 'on améliore l\u2019expérience&nbsp;: même valeur mesurée, incertitude quatre fois plus petite. Le résultat peut devenir&nbsp;:', ['incompatible avec la référence', 'plus proche de la référence', 'juste'], 0]].forEach(function (d) {
    var root = document.getElementById(d[0]), a, pred, boucle; if (!root) { return; }
    a = In[d[1]]($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } }, reveil: function () { if (boucle) { boucle.kick(); } } }));
    if (d[2]) { pred = Prediction(root, $(root, '.le-w').firstElementChild, d[2], d[3], d[4], d[5] ? function () { $(root, '.le-w').classList.remove('in-attend'); a.pas(0); } : null); if (d[5]) { $(root, '.le-w').classList.add('in-attend'); } }
    boucle = Loop(root, function (dt) { return a.pas(dt); }); boucle.kick();
    window.addEventListener('resize', function () { a.pas(0); });
  });

  /* arrondi par excès à n chiffres significatifs : [valeur, nombre de décimales] */
  function exces(u, n) { var e = Math.floor(Math.log10(u) + 1e-12), d = n - 1 - e, v = Math.ceil(u * Math.pow(10, d) - 1e-9) / Math.pow(10, d); if (Math.floor(Math.log10(v) + 1e-12) > e) { d--; } return [v, Math.max(0, d)]; }
  function deci(x, d) { return nb(x, d); }
  function U(u, n) { var r = exces(u, n); return nb(r[0], r[1]); }

  /* =================== type A, type B =================== */
  (function () {
    var root = document.getElementById('tr-eval'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var n = hasard([4, 9, 16, 25]), s = hasard([.12, .24, .36, .48, .6]), a = hasard([[.5, 'mm', 'au millimètre'], [.05, 'mL', 'tous les 0,1 mL'], [1, '°C', 'tous les 2 °C']]), t = hasard([.04, .06, .08, .1, .15]), V = hasard([[4.27, .01, 2], [12.4, .1, 1], [1.538, .001, 3]]), c = hasard([3, 4, 5]), A = .005 * V[0] + c * V[1];
      return shuffle([
        [n + ' mesures ont un écart-type expérimental <i>s</i> = ' + nb(s, 2) + '&nbsp;s. L\u2019incertitude-type sur la moyenne vaut…', [nb(s / Math.sqrt(n), 3) + '&nbsp;s', nb(s / n, 3) + '&nbsp;s', nb(s, 2) + '&nbsp;s'], '<i>u</i> = <i>s</i>/√<i>n</i> = ' + nb(s, 2) + '/' + Math.sqrt(n) + '.'],
        ['Pour diviser par deux l\u2019incertitude-type sur la moyenne, il faut…', ['quatre fois plus de mesures', 'deux fois plus de mesures', 'deux fois moins de mesures'], '√4 = 2.'],
        ['Un appareil est gradué ' + a[2] + '. L\u2019incertitude-type de lecture vaut…', [U(a[0] / Math.sqrt(3), 2) + '&nbsp;' + a[1], U(a[0] * 2, 2) + '&nbsp;' + a[1], U(a[0], 2) + '&nbsp;' + a[1]], 'Demi-graduation <i>a</i> = ' + nb(a[0], a[0] < .1 ? 2 : a[0] < 1 ? 1 : 0) + ' ' + a[1] + ', divisée par √3.'],
        ['Une fiole porte la mention «&nbsp;± ' + nb(t, 2) + '&nbsp;mL&nbsp;». L\u2019incertitude-type sur le volume vaut…', [U(t / Math.sqrt(3), 2) + '&nbsp;mL', U(t, 2) + '&nbsp;mL', U(t * Math.sqrt(3), 2) + '&nbsp;mL'], 'La tolérance est une demi-étendue&nbsp;: on divise par √3.'],
        ['Un voltmètre affiche ' + nb(V[0], V[2]) + '&nbsp;V. Un digit vaut…', [nb(V[1], V[2]) + '&nbsp;V', '1&nbsp;V', nb(V[1] * 10, Math.max(0, V[2] - 1)) + '&nbsp;V'], 'Une unité du dernier chiffre affiché.'],
        ['Un voltmètre affiche ' + nb(V[0], V[2]) + '&nbsp;V. Sa notice donne <i>a</i> = 0,5&nbsp;% de la lecture + ' + c + ' digits. Donc <i>a</i> vaut…', [U(A, 2) + '&nbsp;V', U(.005 * V[0], 2) + '&nbsp;V', U(.5 * V[0] + c * V[1], 2) + '&nbsp;V'], '0,005 × ' + nb(V[0], V[2]) + ' + ' + c + ' × ' + nb(V[1], V[2]) + '.'],
        ['Une seule mesure est possible. On évalue l\u2019incertitude-type…', ['à partir de l\u2019appareil et de sa notice', 'avec l\u2019écart-type de la mesure', 'on ne peut pas'], 'C\u2019est une évaluation de type B.']]);
    });
  })();

  /* =================== écrire et arrondir =================== */
  (function () {
    var root = document.getElementById('tr-ecrire'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var L = [[12.3472, .0823, 'g'], [3.8614, .1372, 'm/s'], [251.37, 3.42, 'mL'], [0.52184, .00716, 'mol/L'], [98.473, 1.262, 'kPa']], x = hasard(L), u = exces(x[1], 2), y = hasard(L), v = exces(y[1], 1), f = hasard([[1.52, 3.4, '×'], [0.027, 14.3, '×'], [6.022, 2.5, '×']]), F = { 1.52: 5.2, 0.027: .39, 6.022: 15 }[f[0]], z = hasard([['0,0450', 3, 2, 5], ['12,00', 4, 2, 3], ['0,007', 1, 4, 3], ['3,08', 3, 2, 1]]), g = hasard([[12.6, 3.27, 15.9], [48.1, 0.352, 48.5], [7.2, 1.888, 9.1]]);
      return shuffle([
        ['La calculatrice donne <i>u</i> = ' + String(x[1]).replace('.', ',') + '&nbsp;' + x[2] + '. Avec deux chiffres significatifs, par excès&nbsp;:', [nb(u[0], u[1]) + '&nbsp;' + x[2], nb(u[0] - Math.pow(10, -u[1]), u[1]) + '&nbsp;' + x[2], nb(u[0] * 10, Math.max(0, u[1] - 1)) + '&nbsp;' + x[2]], 'Les zéros de tête ne comptent pas, et l\u2019on arrondit vers le haut.'],
        ['Valeur calculée&nbsp;: ' + String(y[0]).replace('.', ',') + '&nbsp;' + y[2] + '. Incertitude-type&nbsp;: ' + nb(v[0], v[1]) + '&nbsp;' + y[2] + '. On écrit la valeur…', [nb(y[0], v[1]), nb(y[0], v[1] + 1), nb(y[0], v[1] + 2)], 'Même dernière décimale que l\u2019incertitude-type.'],
        ['Combien de chiffres significatifs dans ' + z[0] + '&nbsp;?', [z[1], z[2], z[3]], 'Les zéros du début ne comptent pas, ceux de la fin comptent.'],
        [String(f[0]).replace('.', ',') + ' × ' + String(f[1]).replace('.', ',') + ' s\u2019écrit…', [nb(F, F < 1 ? 2 : F < 10 ? 1 : 0), nb(f[0] * f[1], F < 1 ? 4 : 3), nb(f[0] * f[1], F < 1 ? 1 : F < 10 ? 0 : 1) + (F < 10 && F >= 1 ? '' : '')], 'Deux chiffres significatifs, comme la donnée qui en a le moins.'],
        [String(g[0]).replace('.', ',') + ' + ' + String(g[1]).replace('.', ',') + ' s\u2019écrit…', [nb(g[2], 1), nb(g[0] + g[1], 3), nb(g[0] + g[1], 0)], 'Une seule décimale, comme la donnée qui en a le moins.'],
        ['Quelle écriture est correcte&nbsp;?', ['<i>m</i> = 25,30&nbsp;g et <i>u</i> = 0,12&nbsp;g', '<i>m</i> = 25,3&nbsp;g et <i>u</i> = 0,12&nbsp;g', '<i>m</i> = 25,3024&nbsp;g et <i>u</i> = 0,12&nbsp;g'], 'La valeur et l\u2019incertitude s\u2019arrêtent à la même décimale.'],
        ['L\u2019incertitude-type sur une longueur en mètres s\u2019exprime…', ['en mètres', 'sans unité', 'en pourcent'], 'C\u2019est l\u2019incertitude <b>relative</b> qui n\u2019a pas d\u2019unité.']]);
    });
  })();

  /* =================== réflexes du bac =================== */
  (function () {
    var root = document.getElementById('tr-bac'); if (!root) { return; }
    Quiz(root, null, 7, function () {
      var r = hasard([[1.02, .98, .02, 2], [6.3, 6.5, .15, 1.3], [0.42, 0.51, .02, 4.5], [340, 334, 3, 2]]), d = function (x) { return String(x).replace('.', ','); }, ok = r[3] <= 2, p = shuffle([['la masse', '0,1&nbsp;%'], ['le volume', '2&nbsp;%'], ['la température', '0,3&nbsp;%']]), m = p.filter(function (q) { return q[1].charAt(0) === '2'; })[0][0], o = p.filter(function (q) { return q[0] !== m; });
      return shuffle([
        ['La notice donne «&nbsp;incertitude-type&nbsp;: 0,5&nbsp;% de la lecture + 2 digits&nbsp;». On calcule cette valeur, puis…', ['on ne fait rien de plus', 'on divise par √3', 'on divise par √2'], 'L\u2019énoncé donne déjà l\u2019incertitude-type. On ne divise par √3 qu\u2019une demi-étendue.'],
        ['On obtient <i>x</i> = ' + d(r[0]) + ' avec <i>u</i> = ' + d(r[2]) + '. La référence est ' + d(r[1]) + '. Sans critère dans l\u2019énoncé, on conclut que le résultat est…', [ok ? 'compatible' : 'incompatible', ok ? 'incompatible' : 'compatible'], '|<i>x</i> − <i>x</i><sub>réf</sub>|/<i>u</i> = ' + nb(r[3], 1) + ', à comparer à 2.'],
        ['Incertitudes relatives&nbsp;: ' + p.map(function (q) { return q[0] + ', ' + q[1]; }).join('&nbsp;; ') + '. Il faut améliorer en premier…', [m, o[0][0], o[1][0]], 'La plus grande incertitude relative domine.'],
        ['Un programme affiche <code>x = 0.04837261</code> et <code>u = 0.00118342</code>. Avec un seul chiffre pour l\u2019incertitude, par excès, on écrit…', ['0,048 et 0,002', '0,0484 et 0,002', '0,05 et 0,001'], 'On arrondit <i>u</i> d\u2019abord, puis on aligne la valeur.'],
        ['La formule fournie donne <i>u</i>(<i>C</i>)/<i>C</i> = 0,02, et <i>C</i> = 0,15&nbsp;mol/L. Alors <i>u</i>(<i>C</i>) vaut…', ['0,003&nbsp;mol/L', '0,02&nbsp;mol/L', '0,13&nbsp;mol/L'], 'Il reste à multiplier par <i>C</i>.'],
        ['«&nbsp;Proposer une méthode plus précise pour mesurer un interfrange.&nbsp;»', ['mesurer plusieurs interfranges et diviser', 'mesurer avec plus de décimales', 'rapprocher l\u2019écran'], 'L\u2019erreur de lecture se partage entre tous les interfranges.'],
        ['Dix élèves ont trouvé dix valeurs. L\u2019incertitude-type sur la moyenne est…', ['<i>s</i>/√10', '<i>s</i>', '<i>s</i>/10'], 'L\u2019écart-type expérimental <i>s</i> est l\u2019incertitude sur une seule mesure.'],
        ['On a mesuré 12,4&nbsp;cm avec une demi-étendue de 0,2&nbsp;cm. Dans une simulation, on complète <code>rd.uniform(…, …, N)</code> par…', ['12.2, 12.6', '0, 0.2', '12.4, 0.2'], 'Les deux bornes de l\u2019intervalle, avec des points décimaux.']]);
    });
  })();

  /* =================== quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Une balance mal tarée donne toujours 3&nbsp;g de trop. Ses mesures sont…', ['fidèles, mais pas justes', 'justes, mais pas fidèles', 'ni l\u2019un ni l\u2019autre'], 'Elles sont groupées, mais toutes décalées.'],
      ['Pour mettre en évidence une erreur systématique, on peut…', ['changer d\u2019appareil ou de méthode', 'répéter la mesure cent fois', 'calculer l\u2019écart-type'], 'Répéter ne montre que la dispersion.'],
      ['L\u2019erreur de mesure est…', ['inconnue, car la valeur vraie l\u2019est aussi', 'égale à l\u2019incertitude-type', 'toujours positive'], 'L\u2019incertitude-type n\u2019en estime que la taille habituelle.'],
      ['On passe de 10 à 1000 mesures. L\u2019écart-type expérimental…', ['reste à peu près le même', 'est divisé par 10', 'est divisé par 100'], 'C\u2019est l\u2019incertitude-type sur la moyenne qui est divisée par 10.'],
      ['Une burette est graduée tous les 0,1&nbsp;mL. L\u2019incertitude-type de lecture vaut environ…', ['0,03&nbsp;mL', '0,05&nbsp;mL', '0,1&nbsp;mL'], '0,05/√3 = 0,029&nbsp;mL.'],
      ['Diviser par √3 suppose que la valeur est…', ['n\u2019importe où dans l\u2019intervalle, avec la même probabilité', 'plutôt au centre de l\u2019intervalle', 'à l\u2019un des deux bords'], 'La répartition est uniforme.'],
      ['Un côté de carré est connu à 1&nbsp;% près. Son aire l\u2019est à…', ['2&nbsp;%', '1&nbsp;%', '1,4&nbsp;%'], 'La même erreur intervient deux fois dans le même sens&nbsp;: <i>A</i> = <i>L</i><sup>2</sup>, donc <i>u</i>(<i>A</i>)/<i>A</i> = 2 <i>u</i>(<i>L</i>)/<i>L</i>.'],
      ['La valeur 14,2371 a une incertitude-type de 0,06. On écrit la valeur…', ['14,24', '14,2', '14,237'], 'Deux décimales, comme l\u2019incertitude-type.'],
      ['Deux mesures de g&nbsp;: 9,6 avec <i>u</i> = 0,2, et 9,75 avec <i>u</i> = 0,02. Laquelle est compatible avec 9,81&nbsp;?', ['la première seulement', 'la seconde seulement', 'les deux'], '<i>z</i> = 1 pour la première, 3 pour la seconde.'],
      ['Un résultat est compatible avec la référence. Cela signifie que…', ['l\u2019écart peut s\u2019expliquer par les incertitudes', 'la mesure est exacte', 'l\u2019expérience est très précise'], 'Une mesure très imprécise est compatible avec presque tout.'],
      ['Une mesure sans erreur systématique tombe à plus de deux incertitudes-types de la référence…', ['environ une fois sur vingt', 'jamais', 'une fois sur deux'], 'D\u2019où le critère <i>z</i> ≤ 2.'],
      ['Pour connaître précisément la période d\u2019un pendule, il vaut mieux…', ['chronométrer dix oscillations d\u2019un coup', 'chronométrer une oscillation très soigneusement', 'chronométrer dix fois un dixième d\u2019oscillation'], 'L\u2019erreur de déclenchement se partage entre les dix oscillations.']
    ], 8);
  })();

})();
</script>
