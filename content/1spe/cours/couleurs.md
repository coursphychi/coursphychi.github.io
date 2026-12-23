+++
title = "Couleurs"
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
/* couleurs */
.co-large { max-width: 720px; } .le-w svg text { user-select: none; -webkit-user-select: none; }
.le-w .le-cur span { width: auto; min-width: 3.2em; flex: none; white-space: nowrap; } .le-w .le-rang { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.2em 1.6em; } #lab-ombres .le-cur span { min-width: 0; } #lab-ombres .le-cur input { flex: 0 1 8em; width: 8em; min-width: 4em; } .le-w .le-cur input { width: 9.5em; flex: none; }
.co-l { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.2em 0.6em; } .co-l > span { font-weight: 600; } .co-l > div { margin: 0.2em 0; }
.co-t td, .co-t th { text-align: center; } .co-p { display: inline-block; width: 1.1em; height: 1.1em; margin-right: 0.5em; border-radius: 50%; border: 1px solid #94A3B8; vertical-align: -0.18em; }
#lab-imite .le-m, #lab-ombres .le-m { min-height: 3.2em; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Un citron affiché sur un écran paraît aussi jaune que dans un panier. Pourtant l'écran n'émet pas de lumière jaune. Que voit-on, alors, quand on voit du jaune&nbsp;?</p>

## La couleur est dans l'œil {.nt-h2}

### Un jaune sans jaune {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 280" role="img" aria-label="Un carré jaune sur un écran ; à la loupe, des points rouges et verts allumés, des points bleus éteints" font-family="system-ui, sans-serif"><rect x="60.0" y="26.0" width="150.0" height="236.0" rx="18" fill="#334155" stroke="#94A3B8" stroke-width="1.6"/><rect x="70.0" y="42.0" width="130.0" height="204.0" rx="6" fill="#fff" stroke="none" stroke-width="1"/><rect x="92.0" y="94.0" width="86.0" height="86.0" rx="6" fill="#FFE600" stroke="none" stroke-width="1"/><path d="M150 118L372 44M150 156L372 236" fill="none" stroke="#64748B" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 6"/><clipPath id="lcpage"><circle cx="452" cy="140" r="112"/></clipPath><g clip-path="url(#lcpage)"><circle cx="452.0" cy="140.0" r="112" fill="#0B0F14" stroke="none" stroke-width="1"/><rect x="346.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="365.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="384.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="403.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="422.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="441.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="460.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="479.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="498.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="517.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="536.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="555.0" y="20.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="346.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="365.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="384.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="403.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="422.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="441.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="460.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="479.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="498.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="517.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="536.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="555.0" y="72.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="346.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="365.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="384.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="403.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="422.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="441.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="460.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="479.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="498.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="517.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="536.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="555.0" y="124.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="346.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="365.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="384.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="403.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="422.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="441.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="460.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="479.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="498.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="517.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="536.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="555.0" y="176.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="346.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="365.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="384.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="403.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="422.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="441.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="460.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="479.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="498.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/><rect x="517.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="536.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="555.0" y="228.0" width="15.0" height="46.0" rx="3" fill="#1B2027" stroke="none" stroke-width="1"/></g><circle cx="452.0" cy="140.0" r="112" fill="none" stroke="#64748B" stroke-width="6"/><path d="M534.0 218.0L590.0 268.0" stroke="#64748B" stroke-width="10" stroke-linecap="round" fill="none"/><text x="600.0" y="96.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">rouge : allumé</text><text x="600.0" y="126.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">vert : allumé</text><text x="600.0" y="156.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">bleu : éteint</text></svg>

<p>Affichez un carré jaune sur un téléphone et regardez-le à travers une loupe, ou une minuscule goutte d'eau posée sur l'écran. Le jaune disparaît. Il n'y a que des points rouges et des points verts.</p>

<p>Comparons avec une vraie lumière jaune, celle d'une lampe à vapeur de sodium. Un prisme n'y trouve qu'une seule radiation, à $\pu{589 nm}$. L'écran, lui, n'émet presque rien à cet endroit du spectre.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 290" role="img" aria-label="Une lampe au sodium et un écran donnent des spectres différents et la même sensation de jaune" font-family="system-ui, sans-serif"><rect x="48.0" y="40.0" width="44.0" height="66.0" rx="20" fill="#FFB81A" stroke="#64748B" stroke-width="1.6"/><rect x="58.0" y="106.0" width="24.0" height="18.0" rx="3" fill="#94A3B8" stroke="#64748B" stroke-width="1.6"/><text x="70.0" y="144.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lampe au sodium</text><path d="M136.0 84.0L181.8 84.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M190.0 84.0L179.8 89.1L179.8 78.9Z" fill="#64748B"/><defs><linearGradient id="sp21492page"><stop offset="0.000" stop-color="rgb(27,0,103)"/><stop offset="0.042" stop-color="rgb(134,0,255)"/><stop offset="0.083" stop-color="rgb(104,0,255)"/><stop offset="0.125" stop-color="rgb(104,0,255)"/><stop offset="0.167" stop-color="rgb(86,0,255)"/><stop offset="0.208" stop-color="rgb(0,0,255)"/><stop offset="0.250" stop-color="rgb(0,91,255)"/><stop offset="0.292" stop-color="rgb(0,209,255)"/><stop offset="0.333" stop-color="rgb(0,255,160)"/><stop offset="0.375" stop-color="rgb(0,255,50)"/><stop offset="0.417" stop-color="rgb(0,255,0)"/><stop offset="0.458" stop-color="rgb(0,255,0)"/><stop offset="0.500" stop-color="rgb(0,255,0)"/><stop offset="0.542" stop-color="rgb(183,255,0)"/><stop offset="0.583" stop-color="rgb(255,213,0)"/><stop offset="0.625" stop-color="rgb(255,138,0)"/><stop offset="0.667" stop-color="rgb(255,74,0)"/><stop offset="0.708" stop-color="rgb(255,0,0)"/><stop offset="0.750" stop-color="rgb(255,0,0)"/><stop offset="0.792" stop-color="rgb(255,0,0)"/><stop offset="0.833" stop-color="rgb(255,0,0)"/><stop offset="0.875" stop-color="rgb(255,0,0)"/><stop offset="0.917" stop-color="rgb(184,0,0)"/><stop offset="0.958" stop-color="rgb(85,14,0)"/><stop offset="1.000" stop-color="rgb(19,5,0)"/></linearGradient></defs><rect x="214.0" y="92.0" width="230.0" height="8.0" rx="2" fill="url(#sp21492page)" stroke="none" stroke-width="1"/><rect x="355.9" y="44" width="6" height="46" rx="2" fill="rgb(255,131,0)"/><text x="214.0" y="120.0" font-size="12" fill="#64748B" text-anchor="start" font-weight="400">400 nm</text><text x="444.0" y="120.0" font-size="12" fill="#64748B" text-anchor="end" font-weight="400">700 nm</text><path d="M466.0 84.0L511.8 84.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M520.0 84.0L509.8 89.1L509.8 78.9Z" fill="#64748B"/><g transform="translate(560.0 84.0) scale(1.15)"><path d="M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20" fill="none" stroke="#1E293B" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-8.0" cy="0.0" r="9.0" fill="#1F78C8" stroke="#1E293B" stroke-width="1.1"/><circle cx="-11.0" cy="0.0" r="4.0" fill="#1E293B"/></g><path d="M602.0 84.0L635.8 84.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M644.0 84.0L633.8 89.1L633.8 78.9Z" fill="#64748B"/><circle cx="696.0" cy="84.0" r="30" fill="#FFB81A" stroke="#94A3B8" stroke-width="1.6"/><rect x="24.0" y="184.0" width="92.0" height="62.0" rx="6" fill="#334155" stroke="#94A3B8" stroke-width="1.6"/><rect x="31.0" y="191.0" width="78.0" height="48.0" rx="2" fill="#FFB81A" stroke="none" stroke-width="1"/><path d="M70 246V260M48 260H92" fill="none" stroke="#94A3B8" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><text x="70.0" y="282.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">écran</text><path d="M136.0 222.0L181.8 222.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M190.0 222.0L179.8 227.1L179.8 216.9Z" fill="#64748B"/><defs><linearGradient id="sp214230page"><stop offset="0.000" stop-color="rgb(27,0,103)"/><stop offset="0.042" stop-color="rgb(134,0,255)"/><stop offset="0.083" stop-color="rgb(104,0,255)"/><stop offset="0.125" stop-color="rgb(104,0,255)"/><stop offset="0.167" stop-color="rgb(86,0,255)"/><stop offset="0.208" stop-color="rgb(0,0,255)"/><stop offset="0.250" stop-color="rgb(0,91,255)"/><stop offset="0.292" stop-color="rgb(0,209,255)"/><stop offset="0.333" stop-color="rgb(0,255,160)"/><stop offset="0.375" stop-color="rgb(0,255,50)"/><stop offset="0.417" stop-color="rgb(0,255,0)"/><stop offset="0.458" stop-color="rgb(0,255,0)"/><stop offset="0.500" stop-color="rgb(0,255,0)"/><stop offset="0.542" stop-color="rgb(183,255,0)"/><stop offset="0.583" stop-color="rgb(255,213,0)"/><stop offset="0.625" stop-color="rgb(255,138,0)"/><stop offset="0.667" stop-color="rgb(255,74,0)"/><stop offset="0.708" stop-color="rgb(255,0,0)"/><stop offset="0.750" stop-color="rgb(255,0,0)"/><stop offset="0.792" stop-color="rgb(255,0,0)"/><stop offset="0.833" stop-color="rgb(255,0,0)"/><stop offset="0.875" stop-color="rgb(255,0,0)"/><stop offset="0.917" stop-color="rgb(184,0,0)"/><stop offset="0.958" stop-color="rgb(85,14,0)"/><stop offset="1.000" stop-color="rgb(19,5,0)"/></linearGradient></defs><rect x="214.0" y="230.0" width="230.0" height="8.0" rx="2" fill="url(#sp214230page)" stroke="none" stroke-width="1"/><rect x="318.3" y="198" width="6" height="30" rx="2" fill="rgb(0,255,0)"/><rect x="387.3" y="190" width="6" height="38" rx="2" fill="rgb(255,0,0)"/><text x="214.0" y="258.0" font-size="12" fill="#64748B" text-anchor="start" font-weight="400">400 nm</text><text x="444.0" y="258.0" font-size="12" fill="#64748B" text-anchor="end" font-weight="400">700 nm</text><path d="M466.0 222.0L511.8 222.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M520.0 222.0L509.8 227.1L509.8 216.9Z" fill="#64748B"/><g transform="translate(560.0 222.0) scale(1.15)"><path d="M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20" fill="none" stroke="#1E293B" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-8.0" cy="0.0" r="9.0" fill="#1F78C8" stroke="#1E293B" stroke-width="1.1"/><circle cx="-11.0" cy="0.0" r="4.0" fill="#1E293B"/></g><path d="M602.0 222.0L635.8 222.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M644.0 222.0L633.8 227.1L633.8 216.9Z" fill="#64748B"/><circle cx="696.0" cy="222.0" r="30" fill="#FFB81A" stroke="#94A3B8" stroke-width="1.6"/><text x="748.0" y="152.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">la même sensation</text></svg>

<p>Deux lumières différentes, une seule sensation. La différence s'est perdue entre la lumière et le cerveau.</p>

### Trois sortes de cônes {.nt-h3}

<p>Le fond de l'œil est tapissé de cellules sensibles à la lumière. Celles qui servent à voir les couleurs s'appellent les <b>cônes</b>. Il en existe trois sortes seulement, notées S, M et L, qui absorbent surtout les longueurs d'onde courtes, moyennes ou longues.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 320" role="img" aria-label="Réponses des cônes S, M et L selon la longueur d’onde" font-family="system-ui, sans-serif"><defs><linearGradient id="copage"><stop offset="0.000" stop-color="rgb(27,0,103)"/><stop offset="0.042" stop-color="rgb(134,0,255)"/><stop offset="0.083" stop-color="rgb(104,0,255)"/><stop offset="0.125" stop-color="rgb(104,0,255)"/><stop offset="0.167" stop-color="rgb(86,0,255)"/><stop offset="0.208" stop-color="rgb(0,0,255)"/><stop offset="0.250" stop-color="rgb(0,91,255)"/><stop offset="0.292" stop-color="rgb(0,209,255)"/><stop offset="0.333" stop-color="rgb(0,255,160)"/><stop offset="0.375" stop-color="rgb(0,255,50)"/><stop offset="0.417" stop-color="rgb(0,255,0)"/><stop offset="0.458" stop-color="rgb(0,255,0)"/><stop offset="0.500" stop-color="rgb(0,255,0)"/><stop offset="0.542" stop-color="rgb(183,255,0)"/><stop offset="0.583" stop-color="rgb(255,213,0)"/><stop offset="0.625" stop-color="rgb(255,138,0)"/><stop offset="0.667" stop-color="rgb(255,74,0)"/><stop offset="0.708" stop-color="rgb(255,0,0)"/><stop offset="0.750" stop-color="rgb(255,0,0)"/><stop offset="0.792" stop-color="rgb(255,0,0)"/><stop offset="0.833" stop-color="rgb(255,0,0)"/><stop offset="0.875" stop-color="rgb(255,0,0)"/><stop offset="0.917" stop-color="rgb(184,0,0)"/><stop offset="0.958" stop-color="rgb(85,14,0)"/><stop offset="1.000" stop-color="rgb(19,5,0)"/></linearGradient></defs><rect x="70.0" y="254.0" width="640.0" height="12.0" rx="2" fill="url(#copage)" stroke="none" stroke-width="1"/><path d="M70.0 250.0L710.0 250.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M70.0 249.9L80.7 249.5L91.3 249.0L102.0 248.6L112.7 248.6L123.3 248.9L134.0 249.1L144.7 248.3L155.3 246.8L166.0 246.6L176.7 246.7L187.3 246.9L198.0 246.8L208.7 245.6L219.3 243.2L230.0 239.9L240.7 236.0L251.3 231.4L262.0 225.9L272.7 218.8L283.3 209.5L294.0 197.6L304.7 183.2L315.3 166.9L326.0 149.9L336.7 133.9L347.3 120.3L358.0 109.1L368.7 98.9L379.3 89.7L390.0 81.6L400.7 74.6L411.3 68.9L422.0 64.5L432.7 61.4L443.3 60.0L454.0 60.6L464.7 63.2L475.3 67.8L486.0 74.3L496.7 82.6L507.3 92.8L518.0 105.0L528.7 118.8L539.3 133.5L550.0 148.6L560.7 163.6L571.3 177.9L582.0 191.1L592.7 202.9L603.3 213.1L614.0 221.8L624.7 228.8L635.3 234.5L646.0 238.8L656.7 242.1L667.3 244.6L678.0 246.3L688.7 247.6L699.3 248.4L710.0 249.0" fill="none" stroke="#D63B3B" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M70.0 249.7L80.7 249.7L91.3 249.8L102.0 249.7L112.7 249.2L123.3 248.5L134.0 247.6L144.7 246.9L155.3 246.4L166.0 244.7L176.7 242.4L187.3 239.6L198.0 236.1L208.7 232.4L219.3 228.5L230.0 224.0L240.7 218.5L251.3 211.7L262.0 203.3L272.7 192.7L283.3 179.7L294.0 163.9L304.7 145.3L315.3 125.1L326.0 105.0L336.7 87.7L347.3 75.3L358.0 67.7L368.7 62.7L379.3 60.3L390.0 60.4L400.7 63.1L411.3 68.0L422.0 74.9L432.7 83.4L443.3 93.7L454.0 105.6L464.7 118.6L475.3 132.5L486.0 146.6L496.7 160.6L507.3 174.0L518.0 186.2L528.7 197.1L539.3 206.7L550.0 214.8L560.7 221.6L571.3 227.2L582.0 231.8L592.7 235.6L603.3 238.6L614.0 241.0L624.7 242.9L635.3 244.5L646.0 245.8L656.7 246.8L667.3 247.6L678.0 248.2L688.7 248.7L699.3 249.1L710.0 249.3" fill="none" stroke="#2E9A45" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M70.0 243.5L80.7 238.3L91.3 228.3L102.0 209.9L112.7 180.5L123.3 141.9L134.0 102.4L144.7 74.9L155.3 65.3L166.0 60.8L176.7 60.3L187.3 63.9L198.0 72.0L208.7 88.2L219.3 112.1L230.0 138.7L240.7 163.7L251.3 184.4L262.0 200.3L272.7 212.2L283.3 221.1L294.0 227.9L304.7 233.3L315.3 237.6L326.0 240.9L336.7 243.5L347.3 245.4L358.0 246.8L368.7 247.8L379.3 248.6L390.0 249.1L400.7 249.4L411.3 249.6L422.0 249.8L432.7 249.9L443.3 249.9L454.0 250.0L464.7 250.0L475.3 250.0L486.0 250.0L496.7 250.0L507.3 250.0L518.0 250.0L528.7 250.0L539.3 250.0L550.0 250.0L560.7 250.0L571.3 250.0L582.0 250.0L592.7 250.0L603.3 250.0L614.0 250.0L624.7 250.0L635.3 250.0L646.0 250.0L656.7 250.0L667.3 250.0L678.0 250.0L688.7 250.0L699.3 250.0L710.0 250.0" fill="none" stroke="#2F5FE0" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M70.0 266.0L70.0 272.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="70.0" y="290.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">400</text><path d="M176.7 266.0L176.7 272.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="176.7" y="290.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">450</text><path d="M283.3 266.0L283.3 272.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="283.3" y="290.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">500</text><path d="M390.0 266.0L390.0 272.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="390.0" y="290.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">550</text><path d="M496.7 266.0L496.7 272.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="496.7" y="290.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">600</text><path d="M603.3 266.0L603.3 272.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="603.3" y="290.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">650</text><path d="M710.0 266.0L710.0 272.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="710.0" y="290.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">700</text><text x="390.0" y="314.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">longueur d’onde (nm)</text><text x="172.4" y="46.0" font-size="19" fill="#2F5FE0" text-anchor="middle" font-weight="400">S</text><text x="355.9" y="46.0" font-size="19" fill="#2E9A45" text-anchor="middle" font-weight="400">M</text><text x="471.1" y="46.0" font-size="19" fill="#D63B3B" text-anchor="middle" font-weight="400">L</text></svg>

<p>Un cône est très peu bavard. Il ne dit pas quelle radiation l'a touché, il dit seulement s'il a beaucoup ou peu absorbé. Un cône M répond autant à un peu de vert qu'à beaucoup de rouge. Seul, il ne distingue aucune couleur.</p>

<p>C'est la <b>comparaison</b> des trois réponses qui renseigne le cerveau.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Quatre lumières et les réponses des trois cônes" font-family="system-ui, sans-serif"><circle cx="100.0" cy="32.0" r="20" fill="rgb(86,0,255)" stroke="#94A3B8" stroke-width="1.4"/><text x="100.0" y="76.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">450 nm</text><path d="M44.0 210.0L156.0 210.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><rect x="50.0" y="208.1" width="28.0" height="1.9" rx="2" fill="#D63B3B" stroke="none" stroke-width="1"/><text x="64.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">L</text><rect x="86.0" y="205.5" width="28.0" height="4.5" rx="2" fill="#2E9A45" stroke="none" stroke-width="1"/><text x="100.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">M</text><rect x="122.0" y="98.2" width="28.0" height="111.8" rx="2" fill="#2F5FE0" stroke="none" stroke-width="1"/><text x="136.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">S</text><circle cx="286.0" cy="32.0" r="20" fill="rgb(0,255,0)" stroke="#94A3B8" stroke-width="1.4"/><text x="286.0" y="76.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">540 nm</text><path d="M230.0 210.0L342.0 210.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><rect x="236.0" y="120.9" width="28.0" height="89.1" rx="2" fill="#D63B3B" stroke="none" stroke-width="1"/><text x="250.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">L</text><rect x="272.0" y="99.6" width="28.0" height="110.4" rx="2" fill="#2E9A45" stroke="none" stroke-width="1"/><text x="286.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">M</text><rect x="308.0" y="208.7" width="28.0" height="1.5" rx="2" fill="#2F5FE0" stroke="none" stroke-width="1"/><text x="322.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">S</text><circle cx="472.0" cy="32.0" r="20" fill="rgb(255,213,0)" stroke="#94A3B8" stroke-width="1.4"/><text x="472.0" y="76.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">575 nm</text><path d="M416.0 210.0L528.0 210.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><rect x="422.0" y="98.0" width="28.0" height="112.0" rx="2" fill="#D63B3B" stroke="none" stroke-width="1"/><text x="436.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">L</text><rect x="458.0" y="117.9" width="28.0" height="92.1" rx="2" fill="#2E9A45" stroke="none" stroke-width="1"/><text x="472.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">M</text><rect x="494.0" y="210.0" width="28.0" height="1.5" rx="2" fill="#2F5FE0" stroke="none" stroke-width="1"/><text x="508.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">S</text><circle cx="658.0" cy="32.0" r="20" fill="rgb(255,0,0)" stroke="#94A3B8" stroke-width="1.4"/><text x="658.0" y="76.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">630 nm</text><path d="M602.0 210.0L714.0 210.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><rect x="608.0" y="159.1" width="28.0" height="50.9" rx="2" fill="#D63B3B" stroke="none" stroke-width="1"/><text x="622.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">L</text><rect x="644.0" y="193.3" width="28.0" height="16.7" rx="2" fill="#2E9A45" stroke="none" stroke-width="1"/><text x="658.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">M</text><rect x="680.0" y="210.0" width="28.0" height="1.5" rx="2" fill="#2F5FE0" stroke="none" stroke-width="1"/><text x="694.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">S</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Une couleur perçue correspond à <span class="imp nt-hole">trois réponses</span>, une par sorte de cône. La vision humaine est <b>trichromatique</b>. Deux lumières qui provoquent les trois mêmes réponses ont la <span class="imp nt-hole">même couleur</span>, même si leurs spectres sont différents.</p>
</div>

### Fabriquer une sensation {.nt-h3}

<p>Trois réponses à régler, donc trois lampes suffisent&nbsp;: une rouge, une verte, une bleue. Chacune agit surtout sur une sorte de cônes.</p>

<div class="nt-lab" id="lab-imite">
<p class="nt-tag"><i class="fa-solid fa-sliders"></i>Animation</p>
<p class="nt-lab-title">Imiter une lumière</p>
<div class="le-w"></div>
</div>

<p>Un écran exploite ce principe. Il ne reproduit pas la lumière d'un citron. Il reproduit l'effet de cette lumière sur les cônes.</p>

<p class="nt-note">Les trois couleurs rouge, vert et bleu sont dites <b>primaires</b>. Leur choix ne vient pas de la lumière, dont le spectre est continu, mais de l'œil humain.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">D'autres yeux que les nôtres</span></summary>
<div class="nt-d-body">
<ul class="nt-facts">
<li><b>Le daltonisme.</b> Environ un homme sur douze et une femme sur deux cents distinguent mal certaines couleurs, le plus souvent le rouge et le vert. Une sorte de cônes manque, ou bien sa sensibilité est décalée et se confond presque avec une autre.</li>
<li><b>Les chiens</b> n'ont que deux sortes de cônes. Une balle rouge sur l'herbe se voit mal pour eux, une balle bleue se voit bien.</li>
<li><b>Les abeilles</b> ont trois sortes de récepteurs, sensibles à l'ultraviolet, au bleu et au vert. Des pétales uniformes à nos yeux leur montrent des motifs qui mènent au nectar.</li>
<li><b>Beaucoup d'oiseaux</b> ont quatre sortes de cônes. Nos écrans, réglés pour trois, doivent leur sembler faux.</li>
</ul>
</div>
</details>

## Ajouter des lumières {.nt-h2}

### La synthèse additive {.nt-h3}

<div class="nt-lab" id="lab-spots">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Animation</p>
<p class="nt-lab-title">Superposer trois faisceaux</p>
<div class="le-w"></div>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Trois faisceaux rouge, vert et bleu superposés sur un mur sombre" font-family="system-ui, sans-serif"><g style="isolation:isolate"><rect x="200.0" y="6.0" width="360.0" height="318.0" rx="14" fill="#07090C" stroke="none" stroke-width="1"/><circle cx="380.0" cy="116.0" r="96" fill="#ff0000" style="mix-blend-mode:screen"/><circle cx="432.2" cy="206.0" r="96" fill="#00ff00" style="mix-blend-mode:screen"/><circle cx="327.8" cy="206.0" r="96" fill="#0000ff" style="mix-blend-mode:screen"/></g><text x="380" y="68" font-size="15" fill="#fff" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">rouge</text><text x="476" y="250" font-size="15" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">vert</text><text x="284" y="250" font-size="15" fill="#fff" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">bleu</text><text x="439" y="147" font-size="15" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">jaune</text><text x="322" y="147" font-size="12.5" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">magenta</text><text x="380" y="266" font-size="15" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">cyan</text><text x="380" y="182" font-size="15" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">blanc</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <b>synthèse additive</b> consiste à <span class="imp nt-hole">superposer des lumières colorées</span>. La lumière reçue par l'œil est la somme de toutes ces lumières.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 236" role="img" aria-label="Sommes de lumières : rouge et vert donnent jaune, vert et bleu donnent cyan, rouge et bleu donnent magenta, les trois donnent blanc" font-family="system-ui, sans-serif"><circle cx="60.0" cy="58.0" r="28" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.2"/><circle cx="142.0" cy="58.0" r="28" fill="#19D22B" stroke="#94A3B8" stroke-width="1.2"/><text x="101.0" y="66.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><text x="183.0" y="66.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">=</text><circle cx="224.0" cy="58.0" r="28" fill="#FFE600" stroke="#94A3B8" stroke-width="1.2"/><text x="224.0" y="108.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">jaune</text><circle cx="440.0" cy="58.0" r="28" fill="#19D22B" stroke="#94A3B8" stroke-width="1.2"/><circle cx="522.0" cy="58.0" r="28" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.2"/><text x="481.0" y="66.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><text x="563.0" y="66.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">=</text><circle cx="604.0" cy="58.0" r="28" fill="#22E6F2" stroke="#94A3B8" stroke-width="1.2"/><text x="604.0" y="108.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">cyan</text><circle cx="60.0" cy="174.0" r="28" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.2"/><circle cx="142.0" cy="174.0" r="28" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.2"/><text x="101.0" y="182.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><text x="183.0" y="182.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">=</text><circle cx="224.0" cy="174.0" r="28" fill="#FF3DF2" stroke="#94A3B8" stroke-width="1.2"/><text x="224.0" y="224.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">magenta</text><circle cx="440.0" cy="174.0" r="28" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.2"/><circle cx="522.0" cy="174.0" r="28" fill="#19D22B" stroke="#94A3B8" stroke-width="1.2"/><text x="481.0" y="182.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><circle cx="604.0" cy="174.0" r="28" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.2"/><text x="563.0" y="182.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><text x="645.0" y="182.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">=</text><circle cx="686.0" cy="174.0" r="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/><text x="686.0" y="224.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">blanc</text></svg>

<p>Superposer du rouge, du vert et du bleu, en quantités égales, donne du <b>blanc</b>. N'en superposer aucune donne du noir.</p>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Rouge et vert donnent du marron avec de la peinture, mais du jaune avec des lumières. Une peinture n'ajoute pas de lumière&nbsp;: elle en retire.</p>
</div>

### Coder une couleur {.nt-h3}

<p>Un écran est couvert de <b>pixels</b>, formés chacun de trois petites sources, rouge, verte et bleue. L'intensité de chacune se règle de 0 à 255. Une couleur s'écrit donc avec trois nombres, le code RVB.</p>

<div class="nt-scroll"><table class="av-t sy-tt co-t">
<tbody>
<tr><th>Code</th><th>Couleur</th><th>Ce que le pixel émet</th></tr>
<tr><td>(255, 255, 0)</td><td><span class="co-p" style="background:rgb(255,255,0)"></span>jaune</td><td>rouge et vert à fond</td></tr>
<tr><td>(255, 128, 0)</td><td><span class="co-p" style="background:rgb(255,128,0)"></span>orange</td><td>deux fois moins de vert</td></tr>
<tr><td>(128, 64, 0)</td><td><span class="co-p" style="background:rgb(128,64,0)"></span>marron</td><td>le même orange, deux fois moins lumineux</td></tr>
<tr><td>(255, 170, 170)</td><td><span class="co-p" style="background:rgb(255,170,170)"></span>rose</td><td>du blanc, avec un excès de rouge</td></tr>
<tr><td>(128, 128, 128)</td><td><span class="co-p" style="background:rgb(128,128,128)"></span>gris</td><td>du blanc, deux fois moins lumineux</td></tr>
</tbody></table></div>

<p>Cela fait $256 \times 256 \times 256$ codes possibles, soit environ 16,8 millions.</p>

### Les couleurs complémentaires {.nt-h3}

<p>Partons du blanc et retirons une seule des trois lumières.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 236" role="img" aria-label="Le blanc privé de rouge est cyan, privé de vert magenta, privé de bleu jaune" font-family="system-ui, sans-serif"><rect x="60.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="97.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="134.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><text x="205.0" y="46.0" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">−</text><rect x="236.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="273.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="310.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><text x="381.0" y="46.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">=</text><rect x="412.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="449.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="486.0" y="20.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><path d="M540.0 37.0L571.8 37.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M580.0 37.0L569.8 42.1L569.8 31.9Z" fill="#64748B"/><rect x="596.0" y="20.0" width="56.0" height="34.0" rx="6" fill="#22E6F2" stroke="#94A3B8" stroke-width="1.4"/><text x="668.0" y="43.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">cyan</text><rect x="60.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="97.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="134.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><text x="205.0" y="120.0" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">−</text><rect x="236.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="273.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="310.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><text x="381.0" y="120.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">=</text><rect x="412.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="449.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="486.0" y="94.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><path d="M540.0 111.0L571.8 111.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M580.0 111.0L569.8 116.1L569.8 105.9Z" fill="#64748B"/><rect x="596.0" y="94.0" width="56.0" height="34.0" rx="6" fill="#FF3DF2" stroke="#94A3B8" stroke-width="1.4"/><text x="668.0" y="117.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">magenta</text><rect x="60.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="97.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="134.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><text x="205.0" y="194.0" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">−</text><rect x="236.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="273.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="310.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><text x="381.0" y="194.0" font-size="25" fill="#1E293B" text-anchor="middle" font-weight="400">=</text><rect x="412.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="449.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="486.0" y="168.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><path d="M540.0 185.0L571.8 185.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M580.0 185.0L569.8 190.1L569.8 179.9Z" fill="#64748B"/><rect x="596.0" y="168.0" width="56.0" height="34.0" rx="6" fill="#FFE600" stroke="#94A3B8" stroke-width="1.4"/><text x="668.0" y="191.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">jaune</text></svg>

<p>Le cyan est du blanc sans rouge. Ajoutons-lui du rouge&nbsp;: on retrouve du blanc.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Deux couleurs sont <b>complémentaires</b> si la superposition des lumières correspondantes donne du <span class="imp nt-hole">blanc</span>.</p>
<ul class="nt-facts">
<li>Le rouge et le <span class="imp nt-hole">cyan</span>.</li>
<li>Le vert et le <span class="imp nt-hole">magenta</span>.</li>
<li>Le bleu et le <span class="imp nt-hole">jaune</span>.</li>
</ul>
</div>

<p>Le <b>cercle chromatique</b> range les couleurs de façon que deux couleurs complémentaires soient face à face.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 360" role="img" aria-label="Cercle chromatique : les couleurs opposées sont complémentaires" font-family="system-ui, sans-serif"><path d="M367.5 84.8L361.7 41.2A140 140 0 0 1 399.2 41.3L393.2 84.9A96 96 0 0 0 367.5 84.8Z" fill="#ff0000"/><path d="M392.5 84.8L398.3 41.2A140 140 0 0 1 434.5 51.0L417.4 91.6A96 96 0 0 0 392.5 84.8Z" fill="#ff3f00"/><path d="M416.7 91.3L433.6 50.7A140 140 0 0 1 466.0 69.5L439.0 104.2A96 96 0 0 0 416.7 91.3Z" fill="#ff7f00"/><path d="M438.4 103.8L465.2 68.9A140 140 0 0 1 491.7 95.6L456.6 122.1A96 96 0 0 0 438.4 103.8Z" fill="#ffbf00"/><path d="M456.2 121.6L491.1 94.8A140 140 0 0 1 509.7 127.3L468.9 143.9A96 96 0 0 0 456.2 121.6Z" fill="#ffff00"/><path d="M468.7 143.3L509.3 126.4A140 140 0 0 1 518.9 162.7L475.3 168.1A96 96 0 0 0 468.7 143.3Z" fill="#bfff00"/><path d="M475.2 167.5L518.8 161.7A140 140 0 0 1 518.7 199.2L475.1 193.2A96 96 0 0 0 475.2 167.5Z" fill="#7fff00"/><path d="M475.2 192.5L518.8 198.3A140 140 0 0 1 509.0 234.5L468.4 217.4A96 96 0 0 0 475.2 192.5Z" fill="#3fff00"/><path d="M468.7 216.7L509.3 233.6A140 140 0 0 1 490.5 266.0L455.8 239.0A96 96 0 0 0 468.7 216.7Z" fill="#00ff00"/><path d="M456.2 238.4L491.1 265.2A140 140 0 0 1 464.4 291.7L437.9 256.6A96 96 0 0 0 456.2 238.4Z" fill="#00ff3f"/><path d="M438.4 256.2L465.2 291.1A140 140 0 0 1 432.7 309.7L416.1 268.9A96 96 0 0 0 438.4 256.2Z" fill="#00ff7f"/><path d="M416.7 268.7L433.6 309.3A140 140 0 0 1 397.3 318.9L391.9 275.3A96 96 0 0 0 416.7 268.7Z" fill="#00ffbf"/><path d="M392.5 275.2L398.3 318.8A140 140 0 0 1 360.8 318.7L366.8 275.1A96 96 0 0 0 392.5 275.2Z" fill="#00ffff"/><path d="M367.5 275.2L361.7 318.8A140 140 0 0 1 325.5 309.0L342.6 268.4A96 96 0 0 0 367.5 275.2Z" fill="#00bfff"/><path d="M343.3 268.7L326.4 309.3A140 140 0 0 1 294.0 290.5L321.0 255.8A96 96 0 0 0 343.3 268.7Z" fill="#007fff"/><path d="M321.6 256.2L294.8 291.1A140 140 0 0 1 268.3 264.4L303.4 237.9A96 96 0 0 0 321.6 256.2Z" fill="#003fff"/><path d="M303.8 238.4L268.9 265.2A140 140 0 0 1 250.3 232.7L291.1 216.1A96 96 0 0 0 303.8 238.4Z" fill="#0000ff"/><path d="M291.3 216.7L250.7 233.6A140 140 0 0 1 241.1 197.3L284.7 191.9A96 96 0 0 0 291.3 216.7Z" fill="#3f00ff"/><path d="M284.8 192.5L241.2 198.3A140 140 0 0 1 241.3 160.8L284.9 166.8A96 96 0 0 0 284.8 192.5Z" fill="#7f00ff"/><path d="M284.8 167.5L241.2 161.7A140 140 0 0 1 251.0 125.5L291.6 142.6A96 96 0 0 0 284.8 167.5Z" fill="#bf00ff"/><path d="M291.3 143.3L250.7 126.4A140 140 0 0 1 269.5 94.0L304.2 121.0A96 96 0 0 0 291.3 143.3Z" fill="#ff00ff"/><path d="M303.8 121.6L268.9 94.8A140 140 0 0 1 295.6 68.3L322.1 103.4A96 96 0 0 0 303.8 121.6Z" fill="#ff00bf"/><path d="M321.6 103.8L294.8 68.9A140 140 0 0 1 327.3 50.3L343.9 91.1A96 96 0 0 0 321.6 103.8Z" fill="#ff007f"/><path d="M343.3 91.3L326.4 50.7A140 140 0 0 1 362.7 41.1L368.1 84.7A96 96 0 0 0 343.3 91.3Z" fill="#ff003f"/><path d="M380.0 96.0L380.0 264.0" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" fill="none"/><text x="380.0" y="30.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">rouge</text><path d="M452.7 138.0L307.3 222.0" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" fill="none"/><text x="513.4" y="108.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">jaune</text><path d="M452.7 222.0L307.3 138.0" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" fill="none"/><text x="513.4" y="262.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">vert</text><text x="380.0" y="344.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">cyan</text><text x="246.6" y="262.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">bleu</text><text x="246.6" y="108.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">magenta</text><circle cx="380.0" cy="180.0" r="25" fill="#fff" stroke="#94A3B8" stroke-width="1.6"/><text x="380" y="185" font-size="13" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">blanc</text></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Le magenta, absent de l'arc-en-ciel</span></summary>
<div class="nt-d-body">
<p>L'arc-en-ciel s'arrête au rouge d'un côté, au violet de l'autre. Le magenta excite les cônes L et S sans exciter beaucoup les cônes M, qui sont entre les deux. Aucune radiation seule ne sait faire cela. Il faut au moins deux lumières pour voir du magenta, et c'est lui qui referme le cercle.</p>
</div>
</details>

### Des ombres en couleur {.nt-h3}

<p>Une ombre est un endroit privé de lumière. Mais de laquelle&nbsp;? Avec une seule lampe, l'ombre est noire. Avec trois lampes de couleurs différentes, un crayon ne les cache pas toutes au même endroit.</p>

<div class="nt-lab" id="lab-ombres">
<p class="nt-tag"><i class="fa-solid fa-masks-theater"></i>Animation</p>
<p class="nt-lab-title">Trois lampes et un crayon</p>
<div class="le-w"></div>
</div>

### Fatiguer ses cônes {.nt-h3}

<div class="nt-lab" id="lab-fatigue">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Animation</p>
<p class="nt-lab-title">Voir des couleurs absentes</p>
<div class="le-w"></div>
</div>

<p>Pendant vingt secondes, chaque zone de la rétine reçoit la même lumière. Les cônes les plus sollicités s'adaptent&nbsp;: ils répondent de moins en moins. Quand l'image devient blanche, toutes les zones reçoivent la même lumière, mais les cônes fatigués répondent moins que les autres. Là où il y avait du cyan, les cônes S et M sont émoussés, et les cônes L l'emportent&nbsp;: on voit du rouge.</p>

<p>L'image rémanente prend donc la couleur <b>complémentaire</b> de celle que l'on a fixée.</p>

<div class="nt-lab nt-quizlab" id="tr-add">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Additions et complémentaires</p>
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

## La couleur d'un objet {.nt-h2}

### Ce qui arrive à la lumière {.nt-h3}

<p>Un citron n'émet pas de lumière. Dans le noir complet, il n'est pas jaune&nbsp;: il est invisible. Sa couleur se joue dans ce qu'il fait de la lumière qu'il reçoit.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="La lumière peut être absorbée, diffusée ou transmise" font-family="system-ui, sans-serif"><rect x="46.0" y="120.0" width="168.0" height="44.0" rx="6" fill="#CBD5E1" stroke="#64748B" stroke-width="1.6"/><text x="130.0" y="232.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">absorbée</text><path d="M60.0 34.0L110.9 106.9" stroke="#D98A00" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M118.0 117.0L102.9 108.8L115.5 100.0Z" fill="#D98A00"/><path d="M120.0 130.0L136.0 146.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M120.0 146.0L136.0 130.0" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="296.0" y="120.0" width="168.0" height="44.0" rx="6" fill="#CBD5E1" stroke="#64748B" stroke-width="1.6"/><text x="380.0" y="232.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">diffusée</text><path d="M290.0 34.0L357.7 107.9" stroke="#D98A00" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M366.0 117.0L349.9 110.8L361.3 100.4Z" fill="#D98A00"/><path d="M395.2 112.1L446.4 95.4" stroke="#D98A00" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M454.2 92.9L446.1 100.9L442.9 91.2Z" fill="#D98A00"/><path d="M391.9 106.3L431.9 70.3" stroke="#D98A00" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M438.0 64.8L433.8 75.4L427.0 67.8Z" fill="#D98A00"/><path d="M386.5 102.4L408.4 53.2" stroke="#D98A00" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M411.7 45.7L412.2 57.1L402.9 53.0Z" fill="#D98A00"/><path d="M380.0 101.0L380.0 47.2" stroke="#D98A00" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M380.0 39.0L385.1 49.2L374.9 49.2Z" fill="#D98A00"/><rect x="546.0" y="120.0" width="168.0" height="44.0" rx="6" fill="#DDEFFB" stroke="#64748B" stroke-width="1.6"/><text x="630.0" y="232.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">transmise</text><path d="M560.0 34.0L618.0 118.0" stroke="#D98A00" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M618.0 120.0L648.0 164.0" stroke="#D98A00" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M648.0 164.0L667.0 191.8" stroke="#D98A00" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M674.0 202.0L658.9 193.6L671.7 184.9Z" fill="#D98A00"/></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li><b>Absorption</b>&nbsp;: la lumière <span class="imp nt-hole">disparaît dans l'objet</span> et lui cède son énergie.</li>
<li><b>Diffusion</b>&nbsp;: la lumière est <span class="imp nt-hole">renvoyée dans toutes les directions</span>.</li>
<li><b>Transmission</b>&nbsp;: la lumière <span class="imp nt-hole">traverse</span> l'objet.</li>
</ul>
</div>

<p>Un même objet trie les couleurs&nbsp;: il absorbe certaines radiations et diffuse les autres. Un objet opaque blanc diffuse tout, un objet noir absorbe tout. C'est pourquoi un tee-shirt noir chauffe plus au soleil.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 270" role="img" aria-label="Une tomate reçoit du rouge, du vert et du bleu ; elle ne diffuse que le rouge" font-family="system-ui, sans-serif"><path d="M120.0 22.0L306.1 138.6" stroke="#FF2A1F" stroke-width="4.8" stroke-linecap="round" fill="none"/><path d="M318.0 146.0L298.5 144.1L307.8 129.3Z" fill="#FF2A1F"/><path d="M146.0 26.0L319.9 127.0" stroke="#19D22B" stroke-width="4.8" stroke-linecap="round" fill="none"/><path d="M332.0 134.0L312.5 132.8L321.3 117.7Z" fill="#19D22B"/><path d="M172.0 30.0L333.6 115.5" stroke="#2B4BFF" stroke-width="4.8" stroke-linecap="round" fill="none"/><path d="M346.0 122.0L326.5 121.6L334.6 106.1Z" fill="#2B4BFF"/><path d="M445.8 171.4L519.4 166.3" stroke="#FF2A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M529.6 165.5L517.3 172.8L516.4 160.0Z" fill="#FF2A1F"/><path d="M438.3 145.0L503.4 110.4" stroke="#FF2A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M512.4 105.6L504.1 117.2L498.1 105.9Z" fill="#FF2A1F"/><path d="M420.6 124.0L466.0 65.9" stroke="#FF2A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M472.3 57.8L469.5 71.8L459.4 63.9Z" fill="#FF2A1F"/><path d="M396.0 112.0L413.8 40.4" stroke="#FF2A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M416.3 30.5L419.4 44.4L407.0 41.3Z" fill="#FF2A1F"/><path d="M368.5 111.0L355.7 38.4" stroke="#FF2A1F" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M354.0 28.3L362.5 39.8L349.9 42.0Z" fill="#FF2A1F"/><g transform="translate(380 176) scale(1.45)"><circle cx="0.0" cy="0.0" r="38" fill="#E5301F" stroke="#17242b" stroke-width="1.6"/><path d="M-6 -34L-20 -44M-6 -34L8 -44M-6 -34L-24 -32M-6 -34L12 -30M-6 -34V-50" fill="none" stroke="#2FA84A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g><text x="100.0" y="88.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière blanche</text><text x="640.0" y="120.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">rouge diffusé</text><text x="380.0" y="258.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">vert et bleu absorbés</text></svg>

<p>La tomate est rouge parce qu'elle absorbe le vert et le bleu de la lumière blanche. L'œil reçoit ce qu'elle a refusé.</p>

### Changer de lampe, changer de couleur {.nt-h3}

<p>Et si l'on éclaire la tomate avec une lampe verte&nbsp;? Elle ne peut pas diffuser du rouge, puisqu'elle n'en reçoit pas.</p>

<div class="nt-lab" id="lab-objet">
<p class="nt-tag"><i class="fa-solid fa-lemon"></i>Animation</p>
<p class="nt-lab-title">Une nature morte sous sept lumières</p>
<div class="le-w"></div>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 400" role="img" aria-label="Citron, tomate, feuille et myrtilles sous lumière blanche, rouge, verte et bleue" font-family="system-ui, sans-serif"><clipPath id="vu0page"><rect x="10" y="30" width="364" height="160" rx="10"/></clipPath><g clip-path="url(#vu0page)"><rect x="10.0" y="30.0" width="364.0" height="160.0" rx="0" fill="rgb(74,74,74)" stroke="none" stroke-width="1"/><g transform="translate(192 114) scale(1.17 .94)"><path d="M-160 34H160V100H-160Z" fill="rgb(247,247,247)" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M-160 34H160" fill="none" stroke="rgb(179,179,179)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 32Q26 -52 92 -66Q104 -6 40 40Z" fill="rgb(33,168,41)" stroke="rgb(13,13,13)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 34Q58 -4 88 -58M46 12L74 6M56 -6L82 -14M44 14L42 -10M56 -4L58 -30" fill="none" stroke="rgb(13,13,13)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-6.0" cy="26.0" r="38.0" fill="rgb(235,33,20)" stroke="rgb(13,13,13)" stroke-width="1.6"/><path d="M-6 -8L-20 -18M-6 -8L8 -18M-6 -8L-24 -6M-6 -8L12 -4M-6 -8V-24" fill="none" stroke="rgb(33,168,41)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><g transform="rotate(-14 -88 40)"><path d="M-138 40Q-132 6 -92 8Q-52 6 -46 32L-36 40L-46 48Q-52 72 -92 72Q-132 74 -138 40Z" fill="rgb(255,222,15)" stroke="rgb(13,13,13)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></g><circle cx="66.0" cy="62.0" r="14.0" fill="rgb(41,61,219)" stroke="rgb(13,13,13)" stroke-width="1.4"/><circle cx="64.0" cy="58.0" r="3.6" fill="none" stroke="rgb(13,13,13)" stroke-width="1.2"/><circle cx="92.0" cy="62.0" r="14.0" fill="rgb(41,61,219)" stroke="rgb(13,13,13)" stroke-width="1.4"/><circle cx="90.0" cy="58.0" r="3.6" fill="none" stroke="rgb(13,13,13)" stroke-width="1.2"/><circle cx="118.0" cy="62.0" r="14.0" fill="rgb(41,61,219)" stroke="rgb(13,13,13)" stroke-width="1.4"/><circle cx="116.0" cy="58.0" r="3.6" fill="none" stroke="rgb(13,13,13)" stroke-width="1.2"/><circle cx="79.0" cy="42.0" r="14.0" fill="rgb(41,61,219)" stroke="rgb(13,13,13)" stroke-width="1.4"/><circle cx="77.0" cy="38.0" r="3.6" fill="none" stroke="rgb(13,13,13)" stroke-width="1.2"/><circle cx="105.0" cy="42.0" r="14.0" fill="rgb(41,61,219)" stroke="rgb(13,13,13)" stroke-width="1.4"/><circle cx="103.0" cy="38.0" r="3.6" fill="none" stroke="rgb(13,13,13)" stroke-width="1.2"/></g></g><text x="192.0" y="21.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière blanche</text><clipPath id="vu1page"><rect x="386" y="30" width="364" height="160" rx="10"/></clipPath><g clip-path="url(#vu1page)"><rect x="386.0" y="30.0" width="364.0" height="160.0" rx="0" fill="rgb(74,33,33)" stroke="none" stroke-width="1"/><g transform="translate(568 114) scale(1.17 .94)"><path d="M-160 34H160V100H-160Z" fill="rgb(247,0,0)" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M-160 34H160" fill="none" stroke="rgb(179,0,0)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 32Q26 -52 92 -66Q104 -6 40 40Z" fill="rgb(33,0,0)" stroke="rgb(13,0,0)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 34Q58 -4 88 -58M46 12L74 6M56 -6L82 -14M44 14L42 -10M56 -4L58 -30" fill="none" stroke="rgb(13,0,0)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-6.0" cy="26.0" r="38.0" fill="rgb(235,0,0)" stroke="rgb(13,0,0)" stroke-width="1.6"/><path d="M-6 -8L-20 -18M-6 -8L8 -18M-6 -8L-24 -6M-6 -8L12 -4M-6 -8V-24" fill="none" stroke="rgb(33,0,0)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><g transform="rotate(-14 -88 40)"><path d="M-138 40Q-132 6 -92 8Q-52 6 -46 32L-36 40L-46 48Q-52 72 -92 72Q-132 74 -138 40Z" fill="rgb(255,0,0)" stroke="rgb(13,0,0)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></g><circle cx="66.0" cy="62.0" r="14.0" fill="rgb(41,0,0)" stroke="rgb(13,0,0)" stroke-width="1.4"/><circle cx="64.0" cy="58.0" r="3.6" fill="none" stroke="rgb(13,0,0)" stroke-width="1.2"/><circle cx="92.0" cy="62.0" r="14.0" fill="rgb(41,0,0)" stroke="rgb(13,0,0)" stroke-width="1.4"/><circle cx="90.0" cy="58.0" r="3.6" fill="none" stroke="rgb(13,0,0)" stroke-width="1.2"/><circle cx="118.0" cy="62.0" r="14.0" fill="rgb(41,0,0)" stroke="rgb(13,0,0)" stroke-width="1.4"/><circle cx="116.0" cy="58.0" r="3.6" fill="none" stroke="rgb(13,0,0)" stroke-width="1.2"/><circle cx="79.0" cy="42.0" r="14.0" fill="rgb(41,0,0)" stroke="rgb(13,0,0)" stroke-width="1.4"/><circle cx="77.0" cy="38.0" r="3.6" fill="none" stroke="rgb(13,0,0)" stroke-width="1.2"/><circle cx="105.0" cy="42.0" r="14.0" fill="rgb(41,0,0)" stroke="rgb(13,0,0)" stroke-width="1.4"/><circle cx="103.0" cy="38.0" r="3.6" fill="none" stroke="rgb(13,0,0)" stroke-width="1.2"/></g></g><text x="568.0" y="21.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière rouge</text><clipPath id="vu2page"><rect x="10" y="226" width="364" height="160" rx="10"/></clipPath><g clip-path="url(#vu2page)"><rect x="10.0" y="226.0" width="364.0" height="160.0" rx="0" fill="rgb(33,74,33)" stroke="none" stroke-width="1"/><g transform="translate(192 310) scale(1.17 .94)"><path d="M-160 34H160V100H-160Z" fill="rgb(0,247,0)" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M-160 34H160" fill="none" stroke="rgb(0,179,0)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 32Q26 -52 92 -66Q104 -6 40 40Z" fill="rgb(0,168,0)" stroke="rgb(0,13,0)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 34Q58 -4 88 -58M46 12L74 6M56 -6L82 -14M44 14L42 -10M56 -4L58 -30" fill="none" stroke="rgb(0,13,0)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-6.0" cy="26.0" r="38.0" fill="rgb(0,33,0)" stroke="rgb(0,13,0)" stroke-width="1.6"/><path d="M-6 -8L-20 -18M-6 -8L8 -18M-6 -8L-24 -6M-6 -8L12 -4M-6 -8V-24" fill="none" stroke="rgb(0,168,0)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><g transform="rotate(-14 -88 40)"><path d="M-138 40Q-132 6 -92 8Q-52 6 -46 32L-36 40L-46 48Q-52 72 -92 72Q-132 74 -138 40Z" fill="rgb(0,222,0)" stroke="rgb(0,13,0)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></g><circle cx="66.0" cy="62.0" r="14.0" fill="rgb(0,61,0)" stroke="rgb(0,13,0)" stroke-width="1.4"/><circle cx="64.0" cy="58.0" r="3.6" fill="none" stroke="rgb(0,13,0)" stroke-width="1.2"/><circle cx="92.0" cy="62.0" r="14.0" fill="rgb(0,61,0)" stroke="rgb(0,13,0)" stroke-width="1.4"/><circle cx="90.0" cy="58.0" r="3.6" fill="none" stroke="rgb(0,13,0)" stroke-width="1.2"/><circle cx="118.0" cy="62.0" r="14.0" fill="rgb(0,61,0)" stroke="rgb(0,13,0)" stroke-width="1.4"/><circle cx="116.0" cy="58.0" r="3.6" fill="none" stroke="rgb(0,13,0)" stroke-width="1.2"/><circle cx="79.0" cy="42.0" r="14.0" fill="rgb(0,61,0)" stroke="rgb(0,13,0)" stroke-width="1.4"/><circle cx="77.0" cy="38.0" r="3.6" fill="none" stroke="rgb(0,13,0)" stroke-width="1.2"/><circle cx="105.0" cy="42.0" r="14.0" fill="rgb(0,61,0)" stroke="rgb(0,13,0)" stroke-width="1.4"/><circle cx="103.0" cy="38.0" r="3.6" fill="none" stroke="rgb(0,13,0)" stroke-width="1.2"/></g></g><text x="192.0" y="217.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière verte</text><clipPath id="vu3page"><rect x="386" y="226" width="364" height="160" rx="10"/></clipPath><g clip-path="url(#vu3page)"><rect x="386.0" y="226.0" width="364.0" height="160.0" rx="0" fill="rgb(33,33,74)" stroke="none" stroke-width="1"/><g transform="translate(568 310) scale(1.17 .94)"><path d="M-160 34H160V100H-160Z" fill="rgb(0,0,247)" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M-160 34H160" fill="none" stroke="rgb(0,0,179)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 32Q26 -52 92 -66Q104 -6 40 40Z" fill="rgb(0,0,41)" stroke="rgb(0,0,13)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 34Q58 -4 88 -58M46 12L74 6M56 -6L82 -14M44 14L42 -10M56 -4L58 -30" fill="none" stroke="rgb(0,0,13)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-6.0" cy="26.0" r="38.0" fill="rgb(0,0,20)" stroke="rgb(0,0,13)" stroke-width="1.6"/><path d="M-6 -8L-20 -18M-6 -8L8 -18M-6 -8L-24 -6M-6 -8L12 -4M-6 -8V-24" fill="none" stroke="rgb(0,0,41)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><g transform="rotate(-14 -88 40)"><path d="M-138 40Q-132 6 -92 8Q-52 6 -46 32L-36 40L-46 48Q-52 72 -92 72Q-132 74 -138 40Z" fill="rgb(0,0,15)" stroke="rgb(0,0,13)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></g><circle cx="66.0" cy="62.0" r="14.0" fill="rgb(0,0,219)" stroke="rgb(0,0,13)" stroke-width="1.4"/><circle cx="64.0" cy="58.0" r="3.6" fill="none" stroke="rgb(0,0,13)" stroke-width="1.2"/><circle cx="92.0" cy="62.0" r="14.0" fill="rgb(0,0,219)" stroke="rgb(0,0,13)" stroke-width="1.4"/><circle cx="90.0" cy="58.0" r="3.6" fill="none" stroke="rgb(0,0,13)" stroke-width="1.2"/><circle cx="118.0" cy="62.0" r="14.0" fill="rgb(0,0,219)" stroke="rgb(0,0,13)" stroke-width="1.4"/><circle cx="116.0" cy="58.0" r="3.6" fill="none" stroke="rgb(0,0,13)" stroke-width="1.2"/><circle cx="79.0" cy="42.0" r="14.0" fill="rgb(0,0,219)" stroke="rgb(0,0,13)" stroke-width="1.4"/><circle cx="77.0" cy="38.0" r="3.6" fill="none" stroke="rgb(0,0,13)" stroke-width="1.2"/><circle cx="105.0" cy="42.0" r="14.0" fill="rgb(0,0,219)" stroke="rgb(0,0,13)" stroke-width="1.4"/><circle cx="103.0" cy="38.0" r="3.6" fill="none" stroke="rgb(0,0,13)" stroke-width="1.2"/></g></g><text x="568.0" y="217.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière bleue</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La couleur perçue d'un objet dépend de <span class="imp nt-hole">l'objet</span>, de la <span class="imp nt-hole">lumière qui l'éclaire</span> et de l'œil qui le regarde. Un objet ne peut diffuser que des lumières <span class="imp nt-hole">qu'il reçoit</span>.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: prévoir la couleur perçue d'un objet</p>
<p>Quelle est la couleur d'un citron éclairé par une lumière magenta&nbsp;?</p>
<ol class="nt-steps">
<li><p><b>Décomposer la lumière reçue</b>&nbsp;: une lumière magenta contient du rouge et du bleu.</p></li>
<li><p><b>Retirer ce que l'objet absorbe</b>&nbsp;: un citron est jaune, donc il diffuse le rouge et le vert, et il absorbe le bleu.</p></li>
<li><p><b>Additionner ce qui reste</b>&nbsp;: seul le rouge est à la fois reçu et diffusé. Le citron paraît rouge.</p></li>
</ol>
</div>

<p>Les objets réels trient moins bien. Une tomate diffuse un peu de vert, et sous une lampe verte elle paraît plutôt vert très sombre que tout à fait noire.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Deux jaunes qui n'éclairent pas pareil</span></summary>
<div class="nt-d-body">
<p>La lampe au sodium et l'écran jaune semblaient identiques. Éclairons une tomate avec chacun. L'écran lui envoie du rouge et du vert&nbsp;: elle diffuse le rouge et paraît rouge. La lampe au sodium ne lui envoie que sa radiation à $\pu{589 nm}$&nbsp;: la tomate en diffuse une partie, et paraît d'un jaune sombre.</p>
<p>Deux lumières de même couleur peuvent donc donner des couleurs différentes au même objet. Voilà pourquoi un vêtement choisi dans un magasin peut surprendre une fois dehors.</p>
</div>
</details>

## Retirer des lumières {.nt-h2}

### Un filtre ne colore pas {.nt-h3}

<p>On croit volontiers qu'un filtre cyan «&nbsp;teinte&nbsp;» la lumière. Il n'ajoute rien&nbsp;: il absorbe le rouge et laisse passer le reste.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 190" role="img" aria-label="Un filtre cyan absorbe le rouge et transmet le vert et le bleu" font-family="system-ui, sans-serif"><rect x="90.0" y="42.0" width="240.6" height="20.0" rx="0" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="90.0" y="76.0" width="240.6" height="20.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="330.0" y="76.0" width="230.6" height="20.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="90.0" y="110.0" width="240.6" height="20.0" rx="0" fill="#2B4BFF" stroke="none" stroke-width="1"/><rect x="330.0" y="110.0" width="230.6" height="20.0" rx="0" fill="#2B4BFF" stroke="none" stroke-width="1"/><path d="M322 26L338 13V146L322 159Z" fill="#22E6F2" fill-opacity=".72" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/><path d="M90 28.200000000000003V143.8L58 118V54Z" fill="#E8EDF3" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="560.0" y="30.0" width="90.0" height="112.0" rx="10" fill="#22E6F2" stroke="#94A3B8" stroke-width="1.4"/><text x="330.0" y="182.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">filtre cyan</text><text x="605.0" y="182.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">cyan</text></svg>

<div class="nt-lab" id="lab-filtres">
<p class="nt-tag"><i class="fa-solid fa-layer-group"></i>Animation</p>
<p class="nt-lab-title">Deux filtres à la suite</p>
<div class="le-w"></div>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Cyan puis jaune laisse passer le vert ; cyan puis rouge ne laisse rien passer" font-family="system-ui, sans-serif"><rect x="80.0" y="40.5" width="180.6" height="15.0" rx="0" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="80.0" y="66.5" width="180.6" height="15.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="260.0" y="66.5" width="160.6" height="15.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="420.0" y="66.5" width="160.6" height="15.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="80.0" y="92.5" width="180.6" height="15.0" rx="0" fill="#2B4BFF" stroke="none" stroke-width="1"/><rect x="260.0" y="92.5" width="160.6" height="15.0" rx="0" fill="#2B4BFF" stroke="none" stroke-width="1"/><path d="M252 28L268 18V120L252 130Z" fill="#22E6F2" fill-opacity=".72" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/><path d="M412 28L428 18V120L412 130Z" fill="#FFE600" fill-opacity=".72" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/><path d="M80 29.800000000000004V118.19999999999999L48 98V50Z" fill="#E8EDF3" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="580.0" y="30.0" width="80.0" height="88.0" rx="10" fill="#19D22B" stroke="#94A3B8" stroke-width="1.4"/><text x="674.0" y="80.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">vert</text><text x="260.0" y="152.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">cyan</text><text x="420.0" y="152.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">jaune</text><rect x="80.0" y="202.5" width="180.6" height="15.0" rx="0" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="80.0" y="228.5" width="180.6" height="15.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="260.0" y="228.5" width="160.6" height="15.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="80.0" y="254.5" width="180.6" height="15.0" rx="0" fill="#2B4BFF" stroke="none" stroke-width="1"/><rect x="260.0" y="254.5" width="160.6" height="15.0" rx="0" fill="#2B4BFF" stroke="none" stroke-width="1"/><path d="M252 190L268 180V282L252 292Z" fill="#22E6F2" fill-opacity=".72" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/><path d="M412 190L428 180V282L412 292Z" fill="#FF2A1F" fill-opacity=".72" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/><path d="M80 191.8V280.2L48 260V212Z" fill="#E8EDF3" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="580.0" y="192.0" width="80.0" height="88.0" rx="10" fill="#0B0F14" stroke="#94A3B8" stroke-width="1.4"/><text x="674.0" y="242.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">noir</text><text x="260.0" y="314.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">cyan</text><text x="420.0" y="314.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">rouge</text></svg>

<p>Chaque filtre retire sa part. À la sortie, il ne reste que les lumières transmises par <b>tous</b> les filtres. L'ordre ne compte pas.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <b>synthèse soustractive</b> consiste à partir d'une lumière blanche et à en <span class="imp nt-hole">absorber</span> successivement une partie, avec des filtres, des encres ou des pigments.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Trois filtres cyan, magenta et jaune superposés devant une feuille blanche éclairée" font-family="system-ui, sans-serif"><g style="isolation:isolate"><rect x="200.0" y="6.0" width="360.0" height="318.0" rx="14" fill="#ffffff" stroke="#CBD5E1" stroke-width="1"/><circle cx="380.0" cy="116.0" r="96" fill="#ff00ff" style="mix-blend-mode:multiply"/><circle cx="432.2" cy="206.0" r="96" fill="#ffff00" style="mix-blend-mode:multiply"/><circle cx="327.8" cy="206.0" r="96" fill="#00ffff" style="mix-blend-mode:multiply"/></g><text x="380" y="68" font-size="15" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">magenta</text><text x="476" y="250" font-size="15" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">jaune</text><text x="284" y="250" font-size="15" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">cyan</text><text x="439" y="147" font-size="15" fill="#fff" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">rouge</text><text x="321" y="147" font-size="15" fill="#fff" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">bleu</text><text x="380" y="266" font-size="15" fill="#17242b" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">vert</text><text x="380" y="182" font-size="15" fill="#fff" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700">noir</text></svg>

<p>Un filtre cyan absorbe le rouge, un filtre magenta absorbe le vert, un filtre jaune absorbe le bleu. Les trois à la suite absorbent tout&nbsp;: c'est noir.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Un filtre absorbe la lumière de couleur <span class="imp nt-hole">complémentaire</span> de la sienne et transmet le reste.</p>
</div>

<p class="nt-note">Une solution colorée se comporte comme un filtre. C'est ce que mesure un spectrophotomètre&nbsp;: voir <a href="../spectro/">Spectrophotométrie</a>.</p>

### Imprimer et peindre {.nt-h3}

<p>Une feuille de papier n'émet pas de lumière. L'encre joue le rôle d'un filtre posé dessus&nbsp;: la lumière la traverse, se diffuse sur le papier blanc, puis la retraverse.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 230" role="img" aria-label="La lumière traverse l’encre jaune, se diffuse sur le papier et retraverse l’encre" font-family="system-ui, sans-serif"><rect x="90.0" y="150.0" width="580.0" height="44.0" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.4"/><rect x="90.0" y="122.0" width="580.0" height="28.0" rx="0" fill="#FFE93C" stroke="#64748B" stroke-width="1.0"/><path d="M144.0 24.0L196.0 148.0" stroke="#FF2A1F" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M196.0 148.0L396.1 31.8" stroke="#FF2A1F" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M406.0 26.0L397.2 39.4L390.0 27.0Z" fill="#FF2A1F"/><path d="M208.0 24.0L260.0 148.0" stroke="#19D22B" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M260.0 148.0L460.1 31.8" stroke="#19D22B" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M470.0 26.0L461.2 39.4L454.0 27.0Z" fill="#19D22B"/><path d="M272.0 24.0L313.5 121.4" stroke="#2B4BFF" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M318.0 132.0L305.8 121.6L319.0 116.0Z" fill="#2B4BFF"/><path d="M326.0 130.0L338.0 142.0" stroke="#17242b" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M326.0 142.0L338.0 130.0" stroke="#17242b" stroke-width="2.6" stroke-linecap="round" fill="none"/><text x="684.0" y="142.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">encre</text><text x="684.0" y="178.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">papier</text><text x="112.0" y="54.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">blanc</text><text x="560.0" y="54.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">jaune</text></svg>

<p>Pourquoi des encres cyan, magenta et jaune, et non rouge, verte et bleue&nbsp;? Une encre rouge absorbe déjà deux lumières sur trois. Ajoutez-lui n'importe quelle autre encre primaire&nbsp;: il ne reste rien. L'encre jaune n'en absorbe qu'une seule. Il faut partir des couleurs qui retirent le moins.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 260" role="img" aria-label="Une couleur imprimée, vue à la loupe : des points cyan, magenta, jaunes et noirs" font-family="system-ui, sans-serif"><clipPath id="trpage"><circle cx="330" cy="130" r="112"/></clipPath><g clip-path="url(#trpage)" style="isolation:isolate"><circle cx="330.0" cy="130.0" r="112" fill="#fff" stroke="none" stroke-width="1"/><g style="mix-blend-mode:multiply" transform="rotate(15 330 130)"><circle cx="186" cy="106" r="9.2" fill="#00AEEF"/><circle cx="186" cy="130" r="9.2" fill="#00AEEF"/><circle cx="186" cy="154" r="9.2" fill="#00AEEF"/><circle cx="210" cy="58" r="9.2" fill="#00AEEF"/><circle cx="210" cy="82" r="9.2" fill="#00AEEF"/><circle cx="210" cy="106" r="9.2" fill="#00AEEF"/><circle cx="210" cy="130" r="9.2" fill="#00AEEF"/><circle cx="210" cy="154" r="9.2" fill="#00AEEF"/><circle cx="210" cy="178" r="9.2" fill="#00AEEF"/><circle cx="210" cy="202" r="9.2" fill="#00AEEF"/><circle cx="234" cy="34" r="9.2" fill="#00AEEF"/><circle cx="234" cy="58" r="9.2" fill="#00AEEF"/><circle cx="234" cy="82" r="9.2" fill="#00AEEF"/><circle cx="234" cy="106" r="9.2" fill="#00AEEF"/><circle cx="234" cy="130" r="9.2" fill="#00AEEF"/><circle cx="234" cy="154" r="9.2" fill="#00AEEF"/><circle cx="234" cy="178" r="9.2" fill="#00AEEF"/><circle cx="234" cy="202" r="9.2" fill="#00AEEF"/><circle cx="234" cy="226" r="9.2" fill="#00AEEF"/><circle cx="258" cy="10" r="9.2" fill="#00AEEF"/><circle cx="258" cy="34" r="9.2" fill="#00AEEF"/><circle cx="258" cy="58" r="9.2" fill="#00AEEF"/><circle cx="258" cy="82" r="9.2" fill="#00AEEF"/><circle cx="258" cy="106" r="9.2" fill="#00AEEF"/><circle cx="258" cy="130" r="9.2" fill="#00AEEF"/><circle cx="258" cy="154" r="9.2" fill="#00AEEF"/><circle cx="258" cy="178" r="9.2" fill="#00AEEF"/><circle cx="258" cy="202" r="9.2" fill="#00AEEF"/><circle cx="258" cy="226" r="9.2" fill="#00AEEF"/><circle cx="258" cy="250" r="9.2" fill="#00AEEF"/><circle cx="282" cy="10" r="9.2" fill="#00AEEF"/><circle cx="282" cy="34" r="9.2" fill="#00AEEF"/><circle cx="282" cy="58" r="9.2" fill="#00AEEF"/><circle cx="282" cy="82" r="9.2" fill="#00AEEF"/><circle cx="282" cy="106" r="9.2" fill="#00AEEF"/><circle cx="282" cy="130" r="9.2" fill="#00AEEF"/><circle cx="282" cy="154" r="9.2" fill="#00AEEF"/><circle cx="282" cy="178" r="9.2" fill="#00AEEF"/><circle cx="282" cy="202" r="9.2" fill="#00AEEF"/><circle cx="282" cy="226" r="9.2" fill="#00AEEF"/><circle cx="282" cy="250" r="9.2" fill="#00AEEF"/><circle cx="306" cy="-14" r="9.2" fill="#00AEEF"/><circle cx="306" cy="10" r="9.2" fill="#00AEEF"/><circle cx="306" cy="34" r="9.2" fill="#00AEEF"/><circle cx="306" cy="58" r="9.2" fill="#00AEEF"/><circle cx="306" cy="82" r="9.2" fill="#00AEEF"/><circle cx="306" cy="106" r="9.2" fill="#00AEEF"/><circle cx="306" cy="130" r="9.2" fill="#00AEEF"/><circle cx="306" cy="154" r="9.2" fill="#00AEEF"/><circle cx="306" cy="178" r="9.2" fill="#00AEEF"/><circle cx="306" cy="202" r="9.2" fill="#00AEEF"/><circle cx="306" cy="226" r="9.2" fill="#00AEEF"/><circle cx="306" cy="250" r="9.2" fill="#00AEEF"/><circle cx="306" cy="274" r="9.2" fill="#00AEEF"/><circle cx="330" cy="-14" r="9.2" fill="#00AEEF"/><circle cx="330" cy="10" r="9.2" fill="#00AEEF"/><circle cx="330" cy="34" r="9.2" fill="#00AEEF"/><circle cx="330" cy="58" r="9.2" fill="#00AEEF"/><circle cx="330" cy="82" r="9.2" fill="#00AEEF"/><circle cx="330" cy="106" r="9.2" fill="#00AEEF"/><circle cx="330" cy="130" r="9.2" fill="#00AEEF"/><circle cx="330" cy="154" r="9.2" fill="#00AEEF"/><circle cx="330" cy="178" r="9.2" fill="#00AEEF"/><circle cx="330" cy="202" r="9.2" fill="#00AEEF"/><circle cx="330" cy="226" r="9.2" fill="#00AEEF"/><circle cx="330" cy="250" r="9.2" fill="#00AEEF"/><circle cx="330" cy="274" r="9.2" fill="#00AEEF"/><circle cx="354" cy="-14" r="9.2" fill="#00AEEF"/><circle cx="354" cy="10" r="9.2" fill="#00AEEF"/><circle cx="354" cy="34" r="9.2" fill="#00AEEF"/><circle cx="354" cy="58" r="9.2" fill="#00AEEF"/><circle cx="354" cy="82" r="9.2" fill="#00AEEF"/><circle cx="354" cy="106" r="9.2" fill="#00AEEF"/><circle cx="354" cy="130" r="9.2" fill="#00AEEF"/><circle cx="354" cy="154" r="9.2" fill="#00AEEF"/><circle cx="354" cy="178" r="9.2" fill="#00AEEF"/><circle cx="354" cy="202" r="9.2" fill="#00AEEF"/><circle cx="354" cy="226" r="9.2" fill="#00AEEF"/><circle cx="354" cy="250" r="9.2" fill="#00AEEF"/><circle cx="354" cy="274" r="9.2" fill="#00AEEF"/><circle cx="378" cy="10" r="9.2" fill="#00AEEF"/><circle cx="378" cy="34" r="9.2" fill="#00AEEF"/><circle cx="378" cy="58" r="9.2" fill="#00AEEF"/><circle cx="378" cy="82" r="9.2" fill="#00AEEF"/><circle cx="378" cy="106" r="9.2" fill="#00AEEF"/><circle cx="378" cy="130" r="9.2" fill="#00AEEF"/><circle cx="378" cy="154" r="9.2" fill="#00AEEF"/><circle cx="378" cy="178" r="9.2" fill="#00AEEF"/><circle cx="378" cy="202" r="9.2" fill="#00AEEF"/><circle cx="378" cy="226" r="9.2" fill="#00AEEF"/><circle cx="378" cy="250" r="9.2" fill="#00AEEF"/><circle cx="402" cy="10" r="9.2" fill="#00AEEF"/><circle cx="402" cy="34" r="9.2" fill="#00AEEF"/><circle cx="402" cy="58" r="9.2" fill="#00AEEF"/><circle cx="402" cy="82" r="9.2" fill="#00AEEF"/><circle cx="402" cy="106" r="9.2" fill="#00AEEF"/><circle cx="402" cy="130" r="9.2" fill="#00AEEF"/><circle cx="402" cy="154" r="9.2" fill="#00AEEF"/><circle cx="402" cy="178" r="9.2" fill="#00AEEF"/><circle cx="402" cy="202" r="9.2" fill="#00AEEF"/><circle cx="402" cy="226" r="9.2" fill="#00AEEF"/><circle cx="402" cy="250" r="9.2" fill="#00AEEF"/><circle cx="426" cy="34" r="9.2" fill="#00AEEF"/><circle cx="426" cy="58" r="9.2" fill="#00AEEF"/><circle cx="426" cy="82" r="9.2" fill="#00AEEF"/><circle cx="426" cy="106" r="9.2" fill="#00AEEF"/><circle cx="426" cy="130" r="9.2" fill="#00AEEF"/><circle cx="426" cy="154" r="9.2" fill="#00AEEF"/><circle cx="426" cy="178" r="9.2" fill="#00AEEF"/><circle cx="426" cy="202" r="9.2" fill="#00AEEF"/><circle cx="426" cy="226" r="9.2" fill="#00AEEF"/><circle cx="450" cy="58" r="9.2" fill="#00AEEF"/><circle cx="450" cy="82" r="9.2" fill="#00AEEF"/><circle cx="450" cy="106" r="9.2" fill="#00AEEF"/><circle cx="450" cy="130" r="9.2" fill="#00AEEF"/><circle cx="450" cy="154" r="9.2" fill="#00AEEF"/><circle cx="450" cy="178" r="9.2" fill="#00AEEF"/><circle cx="450" cy="202" r="9.2" fill="#00AEEF"/><circle cx="474" cy="106" r="9.2" fill="#00AEEF"/><circle cx="474" cy="130" r="9.2" fill="#00AEEF"/><circle cx="474" cy="154" r="9.2" fill="#00AEEF"/></g><g style="mix-blend-mode:multiply" transform="rotate(75 330 130)"><circle cx="186" cy="106" r="4.2" fill="#EC008C"/><circle cx="186" cy="130" r="4.2" fill="#EC008C"/><circle cx="186" cy="154" r="4.2" fill="#EC008C"/><circle cx="210" cy="58" r="4.2" fill="#EC008C"/><circle cx="210" cy="82" r="4.2" fill="#EC008C"/><circle cx="210" cy="106" r="4.2" fill="#EC008C"/><circle cx="210" cy="130" r="4.2" fill="#EC008C"/><circle cx="210" cy="154" r="4.2" fill="#EC008C"/><circle cx="210" cy="178" r="4.2" fill="#EC008C"/><circle cx="210" cy="202" r="4.2" fill="#EC008C"/><circle cx="234" cy="34" r="4.2" fill="#EC008C"/><circle cx="234" cy="58" r="4.2" fill="#EC008C"/><circle cx="234" cy="82" r="4.2" fill="#EC008C"/><circle cx="234" cy="106" r="4.2" fill="#EC008C"/><circle cx="234" cy="130" r="4.2" fill="#EC008C"/><circle cx="234" cy="154" r="4.2" fill="#EC008C"/><circle cx="234" cy="178" r="4.2" fill="#EC008C"/><circle cx="234" cy="202" r="4.2" fill="#EC008C"/><circle cx="234" cy="226" r="4.2" fill="#EC008C"/><circle cx="258" cy="10" r="4.2" fill="#EC008C"/><circle cx="258" cy="34" r="4.2" fill="#EC008C"/><circle cx="258" cy="58" r="4.2" fill="#EC008C"/><circle cx="258" cy="82" r="4.2" fill="#EC008C"/><circle cx="258" cy="106" r="4.2" fill="#EC008C"/><circle cx="258" cy="130" r="4.2" fill="#EC008C"/><circle cx="258" cy="154" r="4.2" fill="#EC008C"/><circle cx="258" cy="178" r="4.2" fill="#EC008C"/><circle cx="258" cy="202" r="4.2" fill="#EC008C"/><circle cx="258" cy="226" r="4.2" fill="#EC008C"/><circle cx="258" cy="250" r="4.2" fill="#EC008C"/><circle cx="282" cy="10" r="4.2" fill="#EC008C"/><circle cx="282" cy="34" r="4.2" fill="#EC008C"/><circle cx="282" cy="58" r="4.2" fill="#EC008C"/><circle cx="282" cy="82" r="4.2" fill="#EC008C"/><circle cx="282" cy="106" r="4.2" fill="#EC008C"/><circle cx="282" cy="130" r="4.2" fill="#EC008C"/><circle cx="282" cy="154" r="4.2" fill="#EC008C"/><circle cx="282" cy="178" r="4.2" fill="#EC008C"/><circle cx="282" cy="202" r="4.2" fill="#EC008C"/><circle cx="282" cy="226" r="4.2" fill="#EC008C"/><circle cx="282" cy="250" r="4.2" fill="#EC008C"/><circle cx="306" cy="-14" r="4.2" fill="#EC008C"/><circle cx="306" cy="10" r="4.2" fill="#EC008C"/><circle cx="306" cy="34" r="4.2" fill="#EC008C"/><circle cx="306" cy="58" r="4.2" fill="#EC008C"/><circle cx="306" cy="82" r="4.2" fill="#EC008C"/><circle cx="306" cy="106" r="4.2" fill="#EC008C"/><circle cx="306" cy="130" r="4.2" fill="#EC008C"/><circle cx="306" cy="154" r="4.2" fill="#EC008C"/><circle cx="306" cy="178" r="4.2" fill="#EC008C"/><circle cx="306" cy="202" r="4.2" fill="#EC008C"/><circle cx="306" cy="226" r="4.2" fill="#EC008C"/><circle cx="306" cy="250" r="4.2" fill="#EC008C"/><circle cx="306" cy="274" r="4.2" fill="#EC008C"/><circle cx="330" cy="-14" r="4.2" fill="#EC008C"/><circle cx="330" cy="10" r="4.2" fill="#EC008C"/><circle cx="330" cy="34" r="4.2" fill="#EC008C"/><circle cx="330" cy="58" r="4.2" fill="#EC008C"/><circle cx="330" cy="82" r="4.2" fill="#EC008C"/><circle cx="330" cy="106" r="4.2" fill="#EC008C"/><circle cx="330" cy="130" r="4.2" fill="#EC008C"/><circle cx="330" cy="154" r="4.2" fill="#EC008C"/><circle cx="330" cy="178" r="4.2" fill="#EC008C"/><circle cx="330" cy="202" r="4.2" fill="#EC008C"/><circle cx="330" cy="226" r="4.2" fill="#EC008C"/><circle cx="330" cy="250" r="4.2" fill="#EC008C"/><circle cx="330" cy="274" r="4.2" fill="#EC008C"/><circle cx="354" cy="-14" r="4.2" fill="#EC008C"/><circle cx="354" cy="10" r="4.2" fill="#EC008C"/><circle cx="354" cy="34" r="4.2" fill="#EC008C"/><circle cx="354" cy="58" r="4.2" fill="#EC008C"/><circle cx="354" cy="82" r="4.2" fill="#EC008C"/><circle cx="354" cy="106" r="4.2" fill="#EC008C"/><circle cx="354" cy="130" r="4.2" fill="#EC008C"/><circle cx="354" cy="154" r="4.2" fill="#EC008C"/><circle cx="354" cy="178" r="4.2" fill="#EC008C"/><circle cx="354" cy="202" r="4.2" fill="#EC008C"/><circle cx="354" cy="226" r="4.2" fill="#EC008C"/><circle cx="354" cy="250" r="4.2" fill="#EC008C"/><circle cx="354" cy="274" r="4.2" fill="#EC008C"/><circle cx="378" cy="10" r="4.2" fill="#EC008C"/><circle cx="378" cy="34" r="4.2" fill="#EC008C"/><circle cx="378" cy="58" r="4.2" fill="#EC008C"/><circle cx="378" cy="82" r="4.2" fill="#EC008C"/><circle cx="378" cy="106" r="4.2" fill="#EC008C"/><circle cx="378" cy="130" r="4.2" fill="#EC008C"/><circle cx="378" cy="154" r="4.2" fill="#EC008C"/><circle cx="378" cy="178" r="4.2" fill="#EC008C"/><circle cx="378" cy="202" r="4.2" fill="#EC008C"/><circle cx="378" cy="226" r="4.2" fill="#EC008C"/><circle cx="378" cy="250" r="4.2" fill="#EC008C"/><circle cx="402" cy="10" r="4.2" fill="#EC008C"/><circle cx="402" cy="34" r="4.2" fill="#EC008C"/><circle cx="402" cy="58" r="4.2" fill="#EC008C"/><circle cx="402" cy="82" r="4.2" fill="#EC008C"/><circle cx="402" cy="106" r="4.2" fill="#EC008C"/><circle cx="402" cy="130" r="4.2" fill="#EC008C"/><circle cx="402" cy="154" r="4.2" fill="#EC008C"/><circle cx="402" cy="178" r="4.2" fill="#EC008C"/><circle cx="402" cy="202" r="4.2" fill="#EC008C"/><circle cx="402" cy="226" r="4.2" fill="#EC008C"/><circle cx="402" cy="250" r="4.2" fill="#EC008C"/><circle cx="426" cy="34" r="4.2" fill="#EC008C"/><circle cx="426" cy="58" r="4.2" fill="#EC008C"/><circle cx="426" cy="82" r="4.2" fill="#EC008C"/><circle cx="426" cy="106" r="4.2" fill="#EC008C"/><circle cx="426" cy="130" r="4.2" fill="#EC008C"/><circle cx="426" cy="154" r="4.2" fill="#EC008C"/><circle cx="426" cy="178" r="4.2" fill="#EC008C"/><circle cx="426" cy="202" r="4.2" fill="#EC008C"/><circle cx="426" cy="226" r="4.2" fill="#EC008C"/><circle cx="450" cy="58" r="4.2" fill="#EC008C"/><circle cx="450" cy="82" r="4.2" fill="#EC008C"/><circle cx="450" cy="106" r="4.2" fill="#EC008C"/><circle cx="450" cy="130" r="4.2" fill="#EC008C"/><circle cx="450" cy="154" r="4.2" fill="#EC008C"/><circle cx="450" cy="178" r="4.2" fill="#EC008C"/><circle cx="450" cy="202" r="4.2" fill="#EC008C"/><circle cx="474" cy="106" r="4.2" fill="#EC008C"/><circle cx="474" cy="130" r="4.2" fill="#EC008C"/><circle cx="474" cy="154" r="4.2" fill="#EC008C"/></g><g style="mix-blend-mode:multiply" transform="rotate(0 330 130)"><circle cx="186" cy="106" r="9.6" fill="#FFF200"/><circle cx="186" cy="130" r="9.6" fill="#FFF200"/><circle cx="186" cy="154" r="9.6" fill="#FFF200"/><circle cx="210" cy="58" r="9.6" fill="#FFF200"/><circle cx="210" cy="82" r="9.6" fill="#FFF200"/><circle cx="210" cy="106" r="9.6" fill="#FFF200"/><circle cx="210" cy="130" r="9.6" fill="#FFF200"/><circle cx="210" cy="154" r="9.6" fill="#FFF200"/><circle cx="210" cy="178" r="9.6" fill="#FFF200"/><circle cx="210" cy="202" r="9.6" fill="#FFF200"/><circle cx="234" cy="34" r="9.6" fill="#FFF200"/><circle cx="234" cy="58" r="9.6" fill="#FFF200"/><circle cx="234" cy="82" r="9.6" fill="#FFF200"/><circle cx="234" cy="106" r="9.6" fill="#FFF200"/><circle cx="234" cy="130" r="9.6" fill="#FFF200"/><circle cx="234" cy="154" r="9.6" fill="#FFF200"/><circle cx="234" cy="178" r="9.6" fill="#FFF200"/><circle cx="234" cy="202" r="9.6" fill="#FFF200"/><circle cx="234" cy="226" r="9.6" fill="#FFF200"/><circle cx="258" cy="10" r="9.6" fill="#FFF200"/><circle cx="258" cy="34" r="9.6" fill="#FFF200"/><circle cx="258" cy="58" r="9.6" fill="#FFF200"/><circle cx="258" cy="82" r="9.6" fill="#FFF200"/><circle cx="258" cy="106" r="9.6" fill="#FFF200"/><circle cx="258" cy="130" r="9.6" fill="#FFF200"/><circle cx="258" cy="154" r="9.6" fill="#FFF200"/><circle cx="258" cy="178" r="9.6" fill="#FFF200"/><circle cx="258" cy="202" r="9.6" fill="#FFF200"/><circle cx="258" cy="226" r="9.6" fill="#FFF200"/><circle cx="258" cy="250" r="9.6" fill="#FFF200"/><circle cx="282" cy="10" r="9.6" fill="#FFF200"/><circle cx="282" cy="34" r="9.6" fill="#FFF200"/><circle cx="282" cy="58" r="9.6" fill="#FFF200"/><circle cx="282" cy="82" r="9.6" fill="#FFF200"/><circle cx="282" cy="106" r="9.6" fill="#FFF200"/><circle cx="282" cy="130" r="9.6" fill="#FFF200"/><circle cx="282" cy="154" r="9.6" fill="#FFF200"/><circle cx="282" cy="178" r="9.6" fill="#FFF200"/><circle cx="282" cy="202" r="9.6" fill="#FFF200"/><circle cx="282" cy="226" r="9.6" fill="#FFF200"/><circle cx="282" cy="250" r="9.6" fill="#FFF200"/><circle cx="306" cy="-14" r="9.6" fill="#FFF200"/><circle cx="306" cy="10" r="9.6" fill="#FFF200"/><circle cx="306" cy="34" r="9.6" fill="#FFF200"/><circle cx="306" cy="58" r="9.6" fill="#FFF200"/><circle cx="306" cy="82" r="9.6" fill="#FFF200"/><circle cx="306" cy="106" r="9.6" fill="#FFF200"/><circle cx="306" cy="130" r="9.6" fill="#FFF200"/><circle cx="306" cy="154" r="9.6" fill="#FFF200"/><circle cx="306" cy="178" r="9.6" fill="#FFF200"/><circle cx="306" cy="202" r="9.6" fill="#FFF200"/><circle cx="306" cy="226" r="9.6" fill="#FFF200"/><circle cx="306" cy="250" r="9.6" fill="#FFF200"/><circle cx="306" cy="274" r="9.6" fill="#FFF200"/><circle cx="330" cy="-14" r="9.6" fill="#FFF200"/><circle cx="330" cy="10" r="9.6" fill="#FFF200"/><circle cx="330" cy="34" r="9.6" fill="#FFF200"/><circle cx="330" cy="58" r="9.6" fill="#FFF200"/><circle cx="330" cy="82" r="9.6" fill="#FFF200"/><circle cx="330" cy="106" r="9.6" fill="#FFF200"/><circle cx="330" cy="130" r="9.6" fill="#FFF200"/><circle cx="330" cy="154" r="9.6" fill="#FFF200"/><circle cx="330" cy="178" r="9.6" fill="#FFF200"/><circle cx="330" cy="202" r="9.6" fill="#FFF200"/><circle cx="330" cy="226" r="9.6" fill="#FFF200"/><circle cx="330" cy="250" r="9.6" fill="#FFF200"/><circle cx="330" cy="274" r="9.6" fill="#FFF200"/><circle cx="354" cy="-14" r="9.6" fill="#FFF200"/><circle cx="354" cy="10" r="9.6" fill="#FFF200"/><circle cx="354" cy="34" r="9.6" fill="#FFF200"/><circle cx="354" cy="58" r="9.6" fill="#FFF200"/><circle cx="354" cy="82" r="9.6" fill="#FFF200"/><circle cx="354" cy="106" r="9.6" fill="#FFF200"/><circle cx="354" cy="130" r="9.6" fill="#FFF200"/><circle cx="354" cy="154" r="9.6" fill="#FFF200"/><circle cx="354" cy="178" r="9.6" fill="#FFF200"/><circle cx="354" cy="202" r="9.6" fill="#FFF200"/><circle cx="354" cy="226" r="9.6" fill="#FFF200"/><circle cx="354" cy="250" r="9.6" fill="#FFF200"/><circle cx="354" cy="274" r="9.6" fill="#FFF200"/><circle cx="378" cy="10" r="9.6" fill="#FFF200"/><circle cx="378" cy="34" r="9.6" fill="#FFF200"/><circle cx="378" cy="58" r="9.6" fill="#FFF200"/><circle cx="378" cy="82" r="9.6" fill="#FFF200"/><circle cx="378" cy="106" r="9.6" fill="#FFF200"/><circle cx="378" cy="130" r="9.6" fill="#FFF200"/><circle cx="378" cy="154" r="9.6" fill="#FFF200"/><circle cx="378" cy="178" r="9.6" fill="#FFF200"/><circle cx="378" cy="202" r="9.6" fill="#FFF200"/><circle cx="378" cy="226" r="9.6" fill="#FFF200"/><circle cx="378" cy="250" r="9.6" fill="#FFF200"/><circle cx="402" cy="10" r="9.6" fill="#FFF200"/><circle cx="402" cy="34" r="9.6" fill="#FFF200"/><circle cx="402" cy="58" r="9.6" fill="#FFF200"/><circle cx="402" cy="82" r="9.6" fill="#FFF200"/><circle cx="402" cy="106" r="9.6" fill="#FFF200"/><circle cx="402" cy="130" r="9.6" fill="#FFF200"/><circle cx="402" cy="154" r="9.6" fill="#FFF200"/><circle cx="402" cy="178" r="9.6" fill="#FFF200"/><circle cx="402" cy="202" r="9.6" fill="#FFF200"/><circle cx="402" cy="226" r="9.6" fill="#FFF200"/><circle cx="402" cy="250" r="9.6" fill="#FFF200"/><circle cx="426" cy="34" r="9.6" fill="#FFF200"/><circle cx="426" cy="58" r="9.6" fill="#FFF200"/><circle cx="426" cy="82" r="9.6" fill="#FFF200"/><circle cx="426" cy="106" r="9.6" fill="#FFF200"/><circle cx="426" cy="130" r="9.6" fill="#FFF200"/><circle cx="426" cy="154" r="9.6" fill="#FFF200"/><circle cx="426" cy="178" r="9.6" fill="#FFF200"/><circle cx="426" cy="202" r="9.6" fill="#FFF200"/><circle cx="426" cy="226" r="9.6" fill="#FFF200"/><circle cx="450" cy="58" r="9.6" fill="#FFF200"/><circle cx="450" cy="82" r="9.6" fill="#FFF200"/><circle cx="450" cy="106" r="9.6" fill="#FFF200"/><circle cx="450" cy="130" r="9.6" fill="#FFF200"/><circle cx="450" cy="154" r="9.6" fill="#FFF200"/><circle cx="450" cy="178" r="9.6" fill="#FFF200"/><circle cx="450" cy="202" r="9.6" fill="#FFF200"/><circle cx="474" cy="106" r="9.6" fill="#FFF200"/><circle cx="474" cy="130" r="9.6" fill="#FFF200"/><circle cx="474" cy="154" r="9.6" fill="#FFF200"/></g><g style="mix-blend-mode:multiply" transform="rotate(45 330 130)"><circle cx="186" cy="106" r="2" fill="#17242b"/><circle cx="186" cy="130" r="2" fill="#17242b"/><circle cx="186" cy="154" r="2" fill="#17242b"/><circle cx="210" cy="58" r="2" fill="#17242b"/><circle cx="210" cy="82" r="2" fill="#17242b"/><circle cx="210" cy="106" r="2" fill="#17242b"/><circle cx="210" cy="130" r="2" fill="#17242b"/><circle cx="210" cy="154" r="2" fill="#17242b"/><circle cx="210" cy="178" r="2" fill="#17242b"/><circle cx="210" cy="202" r="2" fill="#17242b"/><circle cx="234" cy="34" r="2" fill="#17242b"/><circle cx="234" cy="58" r="2" fill="#17242b"/><circle cx="234" cy="82" r="2" fill="#17242b"/><circle cx="234" cy="106" r="2" fill="#17242b"/><circle cx="234" cy="130" r="2" fill="#17242b"/><circle cx="234" cy="154" r="2" fill="#17242b"/><circle cx="234" cy="178" r="2" fill="#17242b"/><circle cx="234" cy="202" r="2" fill="#17242b"/><circle cx="234" cy="226" r="2" fill="#17242b"/><circle cx="258" cy="10" r="2" fill="#17242b"/><circle cx="258" cy="34" r="2" fill="#17242b"/><circle cx="258" cy="58" r="2" fill="#17242b"/><circle cx="258" cy="82" r="2" fill="#17242b"/><circle cx="258" cy="106" r="2" fill="#17242b"/><circle cx="258" cy="130" r="2" fill="#17242b"/><circle cx="258" cy="154" r="2" fill="#17242b"/><circle cx="258" cy="178" r="2" fill="#17242b"/><circle cx="258" cy="202" r="2" fill="#17242b"/><circle cx="258" cy="226" r="2" fill="#17242b"/><circle cx="258" cy="250" r="2" fill="#17242b"/><circle cx="282" cy="10" r="2" fill="#17242b"/><circle cx="282" cy="34" r="2" fill="#17242b"/><circle cx="282" cy="58" r="2" fill="#17242b"/><circle cx="282" cy="82" r="2" fill="#17242b"/><circle cx="282" cy="106" r="2" fill="#17242b"/><circle cx="282" cy="130" r="2" fill="#17242b"/><circle cx="282" cy="154" r="2" fill="#17242b"/><circle cx="282" cy="178" r="2" fill="#17242b"/><circle cx="282" cy="202" r="2" fill="#17242b"/><circle cx="282" cy="226" r="2" fill="#17242b"/><circle cx="282" cy="250" r="2" fill="#17242b"/><circle cx="306" cy="-14" r="2" fill="#17242b"/><circle cx="306" cy="10" r="2" fill="#17242b"/><circle cx="306" cy="34" r="2" fill="#17242b"/><circle cx="306" cy="58" r="2" fill="#17242b"/><circle cx="306" cy="82" r="2" fill="#17242b"/><circle cx="306" cy="106" r="2" fill="#17242b"/><circle cx="306" cy="130" r="2" fill="#17242b"/><circle cx="306" cy="154" r="2" fill="#17242b"/><circle cx="306" cy="178" r="2" fill="#17242b"/><circle cx="306" cy="202" r="2" fill="#17242b"/><circle cx="306" cy="226" r="2" fill="#17242b"/><circle cx="306" cy="250" r="2" fill="#17242b"/><circle cx="306" cy="274" r="2" fill="#17242b"/><circle cx="330" cy="-14" r="2" fill="#17242b"/><circle cx="330" cy="10" r="2" fill="#17242b"/><circle cx="330" cy="34" r="2" fill="#17242b"/><circle cx="330" cy="58" r="2" fill="#17242b"/><circle cx="330" cy="82" r="2" fill="#17242b"/><circle cx="330" cy="106" r="2" fill="#17242b"/><circle cx="330" cy="130" r="2" fill="#17242b"/><circle cx="330" cy="154" r="2" fill="#17242b"/><circle cx="330" cy="178" r="2" fill="#17242b"/><circle cx="330" cy="202" r="2" fill="#17242b"/><circle cx="330" cy="226" r="2" fill="#17242b"/><circle cx="330" cy="250" r="2" fill="#17242b"/><circle cx="330" cy="274" r="2" fill="#17242b"/><circle cx="354" cy="-14" r="2" fill="#17242b"/><circle cx="354" cy="10" r="2" fill="#17242b"/><circle cx="354" cy="34" r="2" fill="#17242b"/><circle cx="354" cy="58" r="2" fill="#17242b"/><circle cx="354" cy="82" r="2" fill="#17242b"/><circle cx="354" cy="106" r="2" fill="#17242b"/><circle cx="354" cy="130" r="2" fill="#17242b"/><circle cx="354" cy="154" r="2" fill="#17242b"/><circle cx="354" cy="178" r="2" fill="#17242b"/><circle cx="354" cy="202" r="2" fill="#17242b"/><circle cx="354" cy="226" r="2" fill="#17242b"/><circle cx="354" cy="250" r="2" fill="#17242b"/><circle cx="354" cy="274" r="2" fill="#17242b"/><circle cx="378" cy="10" r="2" fill="#17242b"/><circle cx="378" cy="34" r="2" fill="#17242b"/><circle cx="378" cy="58" r="2" fill="#17242b"/><circle cx="378" cy="82" r="2" fill="#17242b"/><circle cx="378" cy="106" r="2" fill="#17242b"/><circle cx="378" cy="130" r="2" fill="#17242b"/><circle cx="378" cy="154" r="2" fill="#17242b"/><circle cx="378" cy="178" r="2" fill="#17242b"/><circle cx="378" cy="202" r="2" fill="#17242b"/><circle cx="378" cy="226" r="2" fill="#17242b"/><circle cx="378" cy="250" r="2" fill="#17242b"/><circle cx="402" cy="10" r="2" fill="#17242b"/><circle cx="402" cy="34" r="2" fill="#17242b"/><circle cx="402" cy="58" r="2" fill="#17242b"/><circle cx="402" cy="82" r="2" fill="#17242b"/><circle cx="402" cy="106" r="2" fill="#17242b"/><circle cx="402" cy="130" r="2" fill="#17242b"/><circle cx="402" cy="154" r="2" fill="#17242b"/><circle cx="402" cy="178" r="2" fill="#17242b"/><circle cx="402" cy="202" r="2" fill="#17242b"/><circle cx="402" cy="226" r="2" fill="#17242b"/><circle cx="402" cy="250" r="2" fill="#17242b"/><circle cx="426" cy="34" r="2" fill="#17242b"/><circle cx="426" cy="58" r="2" fill="#17242b"/><circle cx="426" cy="82" r="2" fill="#17242b"/><circle cx="426" cy="106" r="2" fill="#17242b"/><circle cx="426" cy="130" r="2" fill="#17242b"/><circle cx="426" cy="154" r="2" fill="#17242b"/><circle cx="426" cy="178" r="2" fill="#17242b"/><circle cx="426" cy="202" r="2" fill="#17242b"/><circle cx="426" cy="226" r="2" fill="#17242b"/><circle cx="450" cy="58" r="2" fill="#17242b"/><circle cx="450" cy="82" r="2" fill="#17242b"/><circle cx="450" cy="106" r="2" fill="#17242b"/><circle cx="450" cy="130" r="2" fill="#17242b"/><circle cx="450" cy="154" r="2" fill="#17242b"/><circle cx="450" cy="178" r="2" fill="#17242b"/><circle cx="450" cy="202" r="2" fill="#17242b"/><circle cx="474" cy="106" r="2" fill="#17242b"/><circle cx="474" cy="130" r="2" fill="#17242b"/><circle cx="474" cy="154" r="2" fill="#17242b"/></g></g><circle cx="330.0" cy="130.0" r="112" fill="none" stroke="#64748B" stroke-width="6"/><rect x="60.0" y="84.0" width="92.0" height="92.0" rx="8" fill="#6DB563" stroke="#94A3B8" stroke-width="1.4"/><path d="M152 96L236 70M152 164L236 190" fill="none" stroke="#64748B" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 6"/><circle cx="520.0" cy="58.0" r="13" fill="#00AEEF" stroke="#94A3B8" stroke-width="1.4"/><text x="546.0" y="63.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">cyan</text><circle cx="520.0" cy="106.0" r="13" fill="#EC008C" stroke="#94A3B8" stroke-width="1.4"/><text x="546.0" y="111.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">magenta</text><circle cx="520.0" cy="154.0" r="13" fill="#FFF200" stroke="#94A3B8" stroke-width="1.4"/><text x="546.0" y="159.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">jaune</text><circle cx="520.0" cy="202.0" r="13" fill="#17242b" stroke="#94A3B8" stroke-width="1.4"/><text x="546.0" y="207.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">noir</text></svg>

<p>Une imprimante dépose des points minuscules de ces trois encres, et une encre noire pour les ombres et le texte. C'est la <b>quadrichromie</b>, ou CMJN. Là où les points se recouvrent, la synthèse est soustractive. Là où ils sont côte à côte, leurs lumières se mélangent dans l'œil.</p>

## Choisir le modèle {.nt-h2}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 260" role="img" aria-label="À gauche des lumières se rejoignent, à droite une lumière perd des couleurs" font-family="system-ui, sans-serif"><circle cx="40.0" cy="70.0" r="12" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.4"/><path d="M58.0 70.0L202.1 107.5" stroke="#FF2A1F" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M214.0 110.6L197.2 114.1L201.0 99.2Z" fill="#FF2A1F"/><circle cx="40.0" cy="122.0" r="12" fill="#19D22B" stroke="#94A3B8" stroke-width="1.4"/><path d="M58.0 122.0L201.7 122.0" stroke="#19D22B" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M214.0 122.0L198.6 129.7L198.6 114.3Z" fill="#19D22B"/><circle cx="40.0" cy="174.0" r="12" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.4"/><path d="M58.0 174.0L202.1 136.5" stroke="#2B4BFF" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M214.0 133.4L201.0 144.8L197.2 129.9Z" fill="#2B4BFF"/><circle cx="256.0" cy="122.0" r="36" fill="#fff" stroke="#94A3B8" stroke-width="1.6"/><rect x="430.0" y="88.5" width="90.6" height="15.0" rx="0" fill="#FF2A1F" stroke="none" stroke-width="1"/><rect x="430.0" y="114.5" width="90.6" height="15.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="520.0" y="114.5" width="80.6" height="15.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="600.0" y="114.5" width="72.6" height="15.0" rx="0" fill="#19D22B" stroke="none" stroke-width="1"/><rect x="430.0" y="140.5" width="90.6" height="15.0" rx="0" fill="#2B4BFF" stroke="none" stroke-width="1"/><rect x="520.0" y="140.5" width="80.6" height="15.0" rx="0" fill="#2B4BFF" stroke="none" stroke-width="1"/><path d="M512 76L528 66V168L512 178Z" fill="#22E6F2" fill-opacity=".72" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/><path d="M592 76L608 66V168L592 178Z" fill="#FFE600" fill-opacity=".72" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/><path d="M430 77.80000000000001V166.2L398 146V98Z" fill="#E8EDF3" stroke="#94A3B8" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="672.0" y="86.0" width="66.0" height="72.0" rx="8" fill="#19D22B" stroke="#94A3B8" stroke-width="1.4"/><path d="M354.0 30.0L354.0 220.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 6"/><text x="170.0" y="240.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">des lumières se rejoignent</text><text x="570.0" y="240.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">une lumière perd des couleurs</text></svg>

<p>Suivons la lumière jusqu'à l'œil et posons une seule question&nbsp;: est-ce que des lumières <b>se rejoignent</b>, ou est-ce qu'une lumière <b>perd</b> des couleurs en route&nbsp;?</p>

<div class="nt-scroll"><table class="av-t sy-tt co-t">
<tbody>
<tr><th>Synthèse additive</th><th>Synthèse soustractive</th></tr>
<tr><td>des lumières arrivent ensemble dans l'œil</td><td>une lumière traverse ou rencontre de la matière qui absorbe</td></tr>
<tr><td>écrans, projecteurs, éclairage de scène</td><td>filtres, encres, peintures, solutions, vitraux</td></tr>
<tr><td>on part du noir, tout ajouter donne du blanc</td><td>on part du blanc, tout retirer donne du noir</td></tr>
<tr><td>primaires&nbsp;: rouge, vert, bleu</td><td>primaires&nbsp;: cyan, magenta, jaune</td></tr>
</tbody></table></div>

<p>Trois cases, rouge, verte et bleue, suffisent pour faire tous les calculs. En additif, une case est allumée si <b>l'une au moins</b> des lumières la contient. En soustractif, elle ne reste allumée que si <b>tous</b> les filtres la laissent passer.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 230" role="img" aria-label="Deux lumières s’ajoutent, deux filtres se soustraient" font-family="system-ui, sans-serif"><text x="190.0" y="26.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">deux lumières : tout s’ajoute</text><rect x="110.0" y="48.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="147.0" y="48.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="184.0" y="48.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="234.0" y="48.0" width="34.0" height="34.0" rx="6" fill="#FFE600" stroke="#94A3B8" stroke-width="1.2"/><text x="280.0" y="71.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">jaune</text><rect x="110.0" y="106.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="147.0" y="106.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="184.0" y="106.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><rect x="234.0" y="106.0" width="34.0" height="34.0" rx="6" fill="#22E6F2" stroke="#94A3B8" stroke-width="1.2"/><text x="280.0" y="129.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">cyan</text><text x="98.0" y="130.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">+</text><rect x="110.0" y="172.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="147.0" y="172.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="184.0" y="172.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><rect x="234.0" y="172.0" width="34.0" height="34.0" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/><text x="280.0" y="195.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">blanc</text><path d="M100.0 156.0L340.0 156.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="570.0" y="26.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">deux filtres : seul reste le commun</text><rect x="490.0" y="48.0" width="34.0" height="34.0" rx="4" fill="#FF2A1F" stroke="#94A3B8" stroke-width="1.0"/><rect x="527.0" y="48.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="564.0" y="48.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="614.0" y="48.0" width="34.0" height="34.0" rx="6" fill="#FFE600" stroke="#94A3B8" stroke-width="1.2"/><text x="660.0" y="71.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">jaune</text><rect x="490.0" y="106.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="527.0" y="106.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="564.0" y="106.0" width="34.0" height="34.0" rx="4" fill="#2B4BFF" stroke="#94A3B8" stroke-width="1.0"/><rect x="614.0" y="106.0" width="34.0" height="34.0" rx="6" fill="#22E6F2" stroke="#94A3B8" stroke-width="1.2"/><text x="660.0" y="129.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">cyan</text><text x="478.0" y="130.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">puis</text><rect x="490.0" y="172.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="527.0" y="172.0" width="34.0" height="34.0" rx="4" fill="#19D22B" stroke="#94A3B8" stroke-width="1.0"/><rect x="564.0" y="172.0" width="34.0" height="34.0" rx="4" fill="#EEF2F7" stroke="#94A3B8" stroke-width="1.0"/><rect x="614.0" y="172.0" width="34.0" height="34.0" rx="6" fill="#19D22B" stroke="#94A3B8" stroke-width="1.2"/><text x="660.0" y="195.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">vert</text><path d="M480.0 156.0L720.0 156.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/></svg>

<div class="nt-lab nt-quizlab" id="tr-objet">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Objets et filtres</p>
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
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: au concert</p>
<p>Sur scène, une personne porte un tee-shirt. Il paraît rouge sous un projecteur rouge, vert sous un projecteur vert, et noir sous un projecteur bleu.</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 170" role="img" aria-label="Le même tee-shirt sous trois lumières : rouge, vert, puis noir" font-family="system-ui, sans-serif"><path d="M146 24Q170 40 194 24L228 44L214 74L202 68V126H138V68L126 74L112 44Z" fill="#FF2A1F" stroke="#94A3B8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="170.0" y="154.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière rouge</text><path d="M356 24Q380 40 404 24L438 44L424 74L412 68V126H348V68L336 74L322 44Z" fill="#19D22B" stroke="#94A3B8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="380.0" y="154.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière verte</text><path d="M566 24Q590 40 614 24L648 44L634 74L622 68V126H558V68L546 74L532 44Z" fill="#0B0F14" stroke="#475569" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="590.0" y="154.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">lumière bleue</text></svg>
<ol class="le-num">
<li>Quelles lumières le tee-shirt diffuse-t-il&nbsp;? Laquelle absorbe-t-il&nbsp;?</li>
<li>Quelle est sa couleur en lumière blanche&nbsp;?</li>
<li>Quelle est sa couleur sous un projecteur cyan&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un tee-shirt jaune</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Il diffuse le rouge et le vert, il absorbe le bleu.</li>
<li>Rouge et vert donnent du jaune.</li>
<li>Le projecteur cyan apporte du vert et du bleu. Le bleu est absorbé, le vert est diffusé&nbsp;: le tee-shirt paraît vert.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: une cartouche vide</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 190" role="img" aria-label="Drapeau de la Roumanie : bleu, jaune et rouge" font-family="system-ui, sans-serif"><rect x="260.0" y="12.0" width="80.5" height="160.0" rx="0" fill="#1438A6" stroke="none" stroke-width="1"/><rect x="340.0" y="12.0" width="80.5" height="160.0" rx="0" fill="#FFD91A" stroke="none" stroke-width="1"/><rect x="420.0" y="12.0" width="80.5" height="160.0" rx="0" fill="#D9222A" stroke="none" stroke-width="1"/><rect x="260.0" y="12.0" width="240.0" height="160.0" rx="0" fill="none" stroke="#94A3B8" stroke-width="1.4"/></svg>
<p>On imprime le drapeau de la Roumanie, bleu, jaune et rouge, avec une imprimante dont la cartouche magenta est vide.</p>
<ol class="le-num">
<li>Quelles encres faut-il superposer pour obtenir du bleu&nbsp;? du rouge&nbsp;?</li>
<li>Quelles couleurs l'imprimante donne-t-elle aux trois bandes&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Deux bandes jaunes</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Le bleu s'obtient en absorbant le rouge et le vert, donc avec du cyan et du magenta. Le rouge s'obtient en absorbant le vert et le bleu, donc avec du magenta et du jaune.</li>
<li>Sans magenta, la bande bleue ne reçoit que du cyan et la bande rouge que du jaune. Le drapeau sort cyan, jaune et jaune.</li>
</ol>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 190" role="img" aria-label="Le même drapeau sans encre magenta : cyan, jaune et jaune" font-family="system-ui, sans-serif"><rect x="260.0" y="12.0" width="80.5" height="160.0" rx="0" fill="#22D3EE" stroke="none" stroke-width="1"/><rect x="340.0" y="12.0" width="80.5" height="160.0" rx="0" fill="#FFE21A" stroke="none" stroke-width="1"/><rect x="420.0" y="12.0" width="80.5" height="160.0" rx="0" fill="#FFE21A" stroke="none" stroke-width="1"/><rect x="260.0" y="12.0" width="240.0" height="160.0" rx="0" fill="none" stroke="#94A3B8" stroke-width="1.4"/></svg>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: deux lampes, une main</p>
<p>Une lampe rouge et une lampe cyan éclairent un mur blanc. On place une main entre les lampes et le mur.</p>
<ol class="le-num">
<li>Quelle est la couleur du mur loin des ombres&nbsp;?</li>
<li>Quelle est la couleur du mur là où la main cache la lampe rouge&nbsp;? la lampe cyan&nbsp;? les deux&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">L'ombre du rouge est cyan</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Rouge et cyan sont complémentaires&nbsp;: le mur est blanc.</li>
<li>Là où la lampe rouge est cachée, le mur ne reçoit que du cyan. Là où la lampe cyan est cachée, il est rouge. Là où les deux ombres se recouvrent, il est noir.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 4&nbsp;: des lunettes de filtres</p>
<p>On superpose un filtre magenta et un filtre cyan devant un œil.</p>
<ol class="le-num">
<li>De quelle couleur voit-on une feuille blanche à travers ces filtres&nbsp;?</li>
<li>De quelle couleur voit-on un citron&nbsp;? une nappe cyan&nbsp;?</li>
<li>Peut-on remplacer ces deux filtres par un seul&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le monde en bleu</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Le filtre magenta absorbe le vert, le filtre cyan absorbe le rouge. Il ne reste que le bleu.</li>
<li>Le citron envoie du rouge et du vert, tous deux absorbés&nbsp;: on le voit noir. La nappe cyan envoie du vert et du bleu&nbsp;: on la voit bleue.</li>
<li>Oui, par un filtre bleu.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 5&nbsp;: sous une lampe au sodium</p>
<p>Une rue n'est éclairée que par des lampes au sodium, qui n'émettent qu'une seule radiation, à $\pu{589 nm}$, de couleur jaune.</p>
<ol class="le-num">
<li>De quelle couleur paraît une affiche blanche&nbsp;? une affiche noire&nbsp;?</li>
<li>Un panneau bleu absorbe presque toute cette radiation. Comment paraît-il&nbsp;?</li>
<li>Peut-on, sous cette lampe, distinguer deux objets autrement que par leur luminosité&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Une ville en jaune et noir</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>L'affiche blanche diffuse tout ce qu'elle reçoit&nbsp;: elle paraît jaune. L'affiche noire absorbe tout et reste noire.</li>
<li>Il ne renvoie presque rien&nbsp;: il paraît noir.</li>
<li>Non. Tous les objets renvoient la même radiation, en plus ou moins grande quantité. On ne voit que du jaune plus ou moins sombre.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 6&nbsp;: l'écran du soir</p>
<p>Le soir, un téléphone peut réduire l'intensité de toutes ses sources bleues. On suppose qu'il la divise par deux.</p>
<ol class="le-num">
<li>Écrire le code RVB d'une page blanche avant et après ce réglage. Vers quelle couleur la page vire-t-elle&nbsp;?</li>
<li>Que devient un pixel bleu $(0, 0, 255)$&nbsp;? Et un pixel jaune $(255, 255, 0)$&nbsp;?</li>
<li>L'écran a-t-il placé un filtre devant ses pixels&nbsp;? Quel filtre coloré produirait un effet semblable&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un peu de jaune</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>La page passe de $(255, 255, 255)$ à $(255, 255, 128)$. Elle contient trop peu de bleu pour rester blanche&nbsp;: elle vire au jaune, la couleur complémentaire du bleu.</li>
<li>Le pixel bleu devient $(0, 0, 128)$, un bleu plus sombre. Le pixel jaune ne change pas.</li>
<li>Non, l'écran émet simplement moins de bleu&nbsp;: c'est toujours une synthèse additive. Un filtre jaune pâle, qui absorbe une partie du bleu, produirait le même effet.</li>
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
  /* =================== Couleurs : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Co = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function montage(el, T, haut, alt, bas) { el.innerHTML = haut + '<svg class="le-svg co-large" role="img" aria-label="' + alt + '"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bas + '</div>'; }
  function curseur(nom, cle, a, b, v, p, dit) { return '<label class="le-cur"><span>' + nom + '</span><input type="range" min="' + a + '" max="' + b + '" value="' + v + '" step="' + p + '" data-c="' + cle + '" data-prevent-swipe aria-label="' + dit + '"></label>'; }
  function regle(el, T, f) { $$(el, 'input').forEach(function (x) { x.addEventListener('input', function (e) { f(e.target.getAttribute('data-c'), +e.target.value); if (T.reveil) { T.reveil(); } }); }); }
  function coupe(T, id, L, x, y, w, h, b, r) { var n = 'co' + id + (L ? 'l' : 'e') + (T.blur ? 'p' : 'q'); return '<clipPath id="' + n + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"/></clipPath><g clip-path="url(#' + n + ')">' + b + '</g>'; }
  function oeil(T, x, y, k) { return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + k + ')">' + chem('M-26 0Q-4 -22 24 -20M-26 0Q-4 22 24 20', 'none', T.txt, T.eps) + rond(-8, 0, 9, T.a, T.txt, T.ep) + rond(-11, 0, 4, T.txt) + '</g>'; }

  /* ---------- couleurs ---------- */
  var RVB = ['#FF2A1F', '#19D22B', '#2B4BFF'], NRVB = ['rouge', 'vert', 'bleu'];
  function rvb(a) { return 'rgb(' + a.map(function (v) { return Math.round(255 * Math.max(0, Math.min(1, v))); }).join(',') + ')'; }
  /* couleur affichée pour trois lumières allumées (1) ou éteintes (0) */
  function cou(a) { var s = a[0] + a[1] * 2 + a[2] * 4; return ['#0B0F14', '#FF2A1F', '#19D22B', '#FFE600', '#2B4BFF', '#FF3DF2', '#22E6F2', '#FFFFFF'][s]; }
  function nom8(a) { return ['noir', 'rouge', 'vert', 'jaune', 'bleu', 'magenta', 'cyan', 'blanc'][a[0] + a[1] * 2 + a[2] * 4]; }
  function nomC(a) {
    var M = Math.max(a[0], a[1], a[2]), m = Math.min(a[0], a[1], a[2]), h; if (M < .1) { return 'noir'; } if (M - m < .13) { return M > .85 ? 'blanc' : M > .5 ? 'gris clair' : 'gris'; }
    h = M === a[0] ? ((a[1] - a[2]) / (M - m) + 6) % 6 : M === a[1] ? (a[2] - a[0]) / (M - m) + 2 : (a[0] - a[1]) / (M - m) + 4; h *= 60;
    if (h > 16 && h < 46 && M < .65) { return 'marron'; } if ((h > 330 || h < 12) && m > .5) { return 'rose'; }
    var n = h < 14 ? 'rouge' : h < 46 ? 'orange' : h < 68 ? 'jaune' : h < 88 ? 'vert-jaune' : h < 160 ? 'vert' : h < 198 ? 'cyan' : h < 254 ? 'bleu' : h < 284 ? 'violet' : h < 324 ? 'magenta' : h < 346 ? 'rose vif' : 'rouge';
    return n + (M < .5 ? ' sombre' : m > .5 ? ' pâle' : '');
  }
  function bosse(l, m, a, b) { var t = (l - m) / (l < m ? a : b); return Math.exp(-t * t / 2); }
  /* fonctions colorimétriques CIE 1931 (approximation de Wyman, Sloan et Shirley, 2013), puis réponses des cônes */
  function xyz(l) { return [1.056 * bosse(l, 599.8, 37.9, 31) + .362 * bosse(l, 442, 16, 26.7) - .065 * bosse(l, 501.1, 20.4, 26.2), .821 * bosse(l, 568.8, 46.9, 40.5) + .286 * bosse(l, 530.9, 16.3, 31.1), 1.217 * bosse(l, 437, 11.8, 36) + .681 * bosse(l, 459, 26, 13.8)]; }
  function cones(c) { return [Math.max(0, .38971 * c[0] + .68898 * c[1] - .07868 * c[2]) / .963, Math.max(0, -.22981 * c[0] + 1.1834 * c[1] + .04641 * c[2]) / 1.08, c[2] / 1.784]; }
  function ecran(c, k) { var v = [3.2406 * c[0] - 1.5372 * c[1] - .4986 * c[2], -.9689 * c[0] + 1.8758 * c[1] + .0415 * c[2], .0557 * c[0] - .204 * c[1] + 1.057 * c[2]].map(function (x) { return Math.max(0, x * (k || 1)); }), M = Math.max(1, v[0], v[1], v[2]); return rvb(v.map(function (x) { x /= M; return x < .0031 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - .055; })); }
  function mono(l) { var c = xyz(l), s = Math.max(.12, c[0] * .5 + c[1] * .6 + c[2] * .35), f = Math.min(1, Math.min((l - 385) / 45, (705 - l) / 55)); return ecran(c, Math.max(0, f) / s * .75); }
  function degrade(id, a, b) { var i, s = ''; for (i = 0; i <= 24; i++) { s += '<stop offset="' + (i / 24).toFixed(3) + '" stop-color="' + mono(a + (b - a) * i / 24) + '"/>'; } return '<defs><linearGradient id="' + id + '">' + s + '</linearGradient></defs>'; }
  function croix(x, y, r, c, w) { return trait(x - r, y - r, x + r, y + r, c, w) + trait(x - r, y + r, x + r, y - r, c, w); }

  /* ---------- trois lumières imitent n'importe quelle couleur ---------- */
  Co.imite = function (el, T) {
    var n = 0, v = [20, 20, 0], L, W, H, der = '', vu = 0, KM = [1.7, 1.2, .9], LL = [630, 540, 450], P = LL.map(xyz), C = [xyz(575), xyz(600), [.9505, 1, 1.089]], NM = ['jaune (575 nm)', 'orange (600 nm)', 'blanche (Soleil)'];
    montage(el, T, choixDe(T, 'n', NM), 'En haut, la lumière à imiter et votre mélange, avec leurs spectres ; en bas, les réponses des trois sortes de cônes', curseur('rouge', 'r', 0, 100, 20, 1, 'intensité de la lumière rouge, 630 nanomètres') + curseur('vert', 'v', 0, 100, 20, 1, 'intensité de la lumière verte, 540 nanomètres') + curseur('bleu', 'b', 0, 100, 0, 1, 'intensité de la lumière bleue, 450 nanomètres'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 316; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', q = v.map(function (x, i) { return x / 100 * KM[i]; }), mel = [0, 1, 2].map(function (j) { return q[0] * P[0][j] + q[1] * P[1][j] + q[2] * P[2][j]; }), A = cones(C[n]), B = cones(mel), ok = A.every(function (a, i) { return Math.abs(a - B[i]) < .035; }), g = L ? 340 : 186, i, id = 'cosp' + (T.blur ? 'p' : 'q');
      b += degrade(id, 400, 700);
      [[8, C[n], 'à imiter', n < 2 ? [[n ? 600 : 575, 1]] : 0], [W - 8 - g, mel, 'votre mélange', LL.map(function (l, j) { return [l, v[j] / 100]; })]].forEach(function (s, k) {
        var x = s[0], X = function (l) { return x + 10 + (l - 400) / 300 * (g - 20); };
        b += txt(T, x + g / 2, 16, s[2], 15, T.txt) + boite(x, 24, g, 74, ecran(s[1], 1), ok ? T.ok : T.gris, ok ? T.epd * 1.5 : T.ep, 10);
        b += boite(x + 10, 134, g - 20, 7, 'url(#' + id + ')', 'none', 0, 2);
        if (!s[3]) { b += chem('M' + f1(X(400)) + ' 131V116' + 'Q' + f1(X(500)) + ' 106 ' + f1(X(700)) + ' 112V131Z', 'url(#' + id + ')', 'none', 0); }
        else { s[3].forEach(function (l) { if (l[1] > .01) { b += trait(X(l[0]), 131, X(l[0]), 131 - 24 * l[1], mono(l[0]), L ? 7 : 5, ' stroke-linecap="butt"'); } }); }
        if (!k) { b += txt(T, x + 10, 158, '400 nm', 12, T.gris, 'start') + txt(T, x + g - 10, 158, '700 nm', 12, T.gris, 'end'); } else { b += txt(T, x + 10, 158, '400 nm', 12, T.gris, 'start') + txt(T, x + g - 10, 158, '700 nm', 12, T.gris, 'end'); }
      });
      var xb = L ? 190 : 104, lb = W - xb - (L ? 90 : 30), CC = ['#E4483B', '#2FA84A', '#3B63E8'], NO = ['L (rouge)', 'M (vert)', 'S (bleu)'];
      b += txt(T, xb, 186, 'réponses des trois cônes', 14, T.gris, 'start');
      for (i = 0; i < 3; i++) {
        var y = 198 + i * 34, ex = lb / 1.35, okk = Math.abs(A[i] - B[i]) < .035;
        b += txt(T, xb - 10, y + 17, NO[i], 15, T.txt, 'end') + boite(xb, y, lb, 24, T.creux, 'none', 0, 4) + boite(xb, y + 4, Math.min(1.35, B[i]) * ex, 16, T.blur ? ['#ff7a66', '#9be86a', '#7fa8ff'][i] : CC[i], 'none', 0, 3);
        b += trait(xb + A[i] * ex, y - 2, xb + A[i] * ex, y + 26, okk ? T.ok : T.txt, T.epd * 1.3);
      }
      svg.innerHTML = b;
      var s = ok ? '<b>Les trois cônes répondent pareil</b>&nbsp;: l\u2019œil ne voit aucune différence. Les deux spectres n\u2019ont pourtant rien de commun.' : 'Amenez chaque barre jusqu\u2019au trait&nbsp;: c\u2019est la réponse à la lumière à imiter.';
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (ok && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { n = +b.getAttribute('data-n'); actif(el, 'n', n); dessin(); });
    regle(el, T, function (c, x) { v['rvb'.indexOf(c)] = x; dessin(); });
    actif(el, 'n', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return n + ' ' + v; } };
  };

  /* ---------- trois projecteurs, ou un pixel ---------- */
  Co.spots = function (el, T) {
    var m = 0, v = [100, 0, 0], L, W, H, der = '', vu = 0;
    montage(el, T, choixDe(T, 'm', ['trois projecteurs', 'un écran à la loupe']), 'Trois lumières colorées dont on règle l\u2019intensité, et la couleur perçue', curseur('rouge', 'r', 0, 100, 100, 5, 'intensité du rouge, en pour cent') + curseur('vert', 'v', 0, 100, 0, 5, 'intensité du vert, en pour cent') + curseur('bleu', 'b', 0, 100, 0, 5, 'intensité du bleu, en pour cent'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = 290; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var a = v.map(function (x) { return x / 100; }), b = '', cx = W / 2, i, j;
      if (!m) {
        var r = 84, d = 54, g = ''; [[0, -d], [d * .87, d * .5], [-d * .87, d * .5]].forEach(function (p, k) { var q = [0, 0, 0]; q[k] = a[k]; g += '<circle cx="' + f1(cx + p[0]) + '" cy="' + f1(152 + p[1]) + '" r="' + r + '" fill="' + rvb(q) + '" style="mix-blend-mode:screen"/>'; });
        b += boite(cx - 180, 4, 360, 282, '#07090C', T.blur ? '#ffffff55' : 'none', T.ep, 14) + '<g style="isolation:isolate"><rect x="' + (cx - 176) + '" y="8" width="352" height="274" fill="#07090C"/>' + g + '</g>';
      } else {
        var x0 = L ? 60 : 12, cw = L ? 26 : 17, ch = L ? 64 : 58, nx = 4, ny = 3, w = nx * (cw * 3 + 8), yy = 30;
        b += boite(x0 - 8, yy - 8, w + 8, ny * (ch + 8) + 8, '#07090C', T.blur ? '#ffffff55' : 'none', T.ep, 10);
        for (j = 0; j < ny; j++) { for (i = 0; i < nx * 3; i++) { var q = [0, 0, 0]; q[i % 3] = a[i % 3]; b += boite(x0 + i * cw + Math.floor(i / 3) * 8, yy + j * (ch + 8), cw - 3, ch, a[i % 3] > 0 ? rvb(q) : '#1B2027', 'none', 0, 4); } }
        b += txt(T, x0 + w / 2 - 4, yy + ny * (ch + 8) + 26, '12 pixels, à la loupe', 14, T.gris);
        var xr = x0 + w + (L ? 90 : 14), wr = W - xr - (L ? 60 : 8); b += (L ? fleche(x0 + w + 16, yy + 104, xr - 16, yy + 104, T.gris, T.eps) : '') + boite(xr, yy - 8, wr, ny * (ch + 8) + 8, rvb(a), T.gris, T.ep, 10) + txt(T, xr + wr / 2, yy + ny * (ch + 8) + 26, L ? 'les mêmes, de loin' : 'de loin', 14, T.gris);
      }
      svg.innerHTML = b;
      var s = '<span class="nb">rouge ' + v[0] + '&nbsp;%</span>, <span class="nb">vert ' + v[1] + '&nbsp;%</span>, <span class="nb">bleu ' + v[2] + '&nbsp;%</span> ' + (m ? '' : 'au centre') + '&nbsp;: <b>' + nomC(a) + '</b>.' + (nomC(a) === 'marron' ? ' Le marron est un orange peu lumineux.' : '');
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (v[0] > 85 && v[1] > 85 && v[2] < 15 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { m = +b.getAttribute('data-m'); actif(el, 'm', m); dessin(); });
    regle(el, T, function (c, x) { v['rvb'.indexOf(c)] = x; dessin(); });
    actif(el, 'm', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return m + ' ' + v; } };
  };

  /* ---------- ombres colorées ---------- */
  Co.ombres = function (el, T) {
    var on = [1, 1, 1], s = 45, L, W, H, der = '', vu = 0;
    montage(el, T, '<div class="' + T.seg + '">' + ['lampe rouge', 'lampe verte', 'lampe bleue'].map(function (t, i) { return bouton('on', 'data-l="' + i + '" aria-pressed="true"', t); }).join('') + '</div>', 'Vue de dessus : trois lampes éclairent un mur blanc, un crayon arrête une partie de leur lumière ; au-dessus, le mur vu de face', curseur('le crayon s\u2019approche du mur', 's', 25, 97, 45, 1, 'position du crayon entre les lampes et le mur'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 356 : 340; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var c = W / 2, yw = 104, yl = H - 30, e = L ? 92 : 62, hw = L ? 9 : 7, x0 = L ? 40 : 8, x1 = W - x0, ys = yl - (yl - yw) * s / 100, k = 100 / s, b = '', g = '', S = [], E = [x0, x1], i;
      for (i = 0; i < 3; i++) { var xl = c + (i - 1) * e, a = xl + (c - hw - xl) * k, z = xl + (c + hw - xl) * k; S.push([a, z]); if (on[i]) { E.push(a, z); g += '<path d="M' + f1(xl) + ' ' + yl + 'L' + x0 + ' ' + yw + 'H' + f1(a) + 'L' + f1(c - hw) + ' ' + f1(ys) + 'H' + f1(c + hw) + 'L' + f1(z) + ' ' + yw + 'H' + x1 + 'Z" fill="' + RVB[i] + '" fill-opacity=".62" style="mix-blend-mode:screen"/>'; } }
      E = E.map(function (x) { return bornes(x, x0, x1); }).sort(function (p, q) { return p - q; });
      b += boite(x0, 20, x1 - x0, 66, '#07090C', 'none', 0, 4); var vus = [], tot = [];
      for (i = 0; i < E.length - 1; i++) { if (E[i + 1] - E[i] < .5) { continue; } var mi = (E[i] + E[i + 1]) / 2, q = on.map(function (o, j) { return o && !(mi > S[j][0] && mi < S[j][1]) ? 1 : 0; }); b += '<rect x="' + f1(E[i]) + '" y="20" width="' + f1(E[i + 1] - E[i] + .4) + '" height="66" fill="' + cou(q) + '"/>'; if (tot.indexOf(nom8(q)) < 0) { tot.push(nom8(q)); } if (q.join() !== on.join() && vus.indexOf(nom8(q)) < 0) { vus.push(nom8(q)); } }
      b += boite(x0, 20, x1 - x0, 66, 'none', T.gris, T.ep, 0) + txt(T, x0, 14, 'le mur, vu de face', 14, T.gris, 'start');
      b += coupe(T, 'om', L, x0, yw, x1 - x0, H - yw, '<g style="isolation:isolate"><rect x="' + x0 + '" y="' + yw + '" width="' + (x1 - x0) + '" height="' + (H - yw) + '" fill="#07090C"/>' + g + '</g>', 0);
      b += boite(x0, yw - 6, x1 - x0, 8, '#E8EDF3', '#94A3B8', 1) + rond(c, ys, hw, '#F2C46B', '#17242b', 1.5) + '<text x="' + (x0 + 10) + '" y="' + (H - 12) + '" font-size="14" fill="#E8EDF3" font-family="' + T.police + '">vue de dessus</text>';
      for (i = 0; i < 3; i++) { b += rond(c + (i - 1) * e, yl, 11, on[i] ? RVB[i] : '#2B333D', '#E8EDF3', 1.6); }
      svg.innerHTML = b;
      var nb = on[0] + on[1] + on[2], M = !nb ? 'Tout est éteint&nbsp;: noir.' : 'Mur ' + nom8(on) + '. Dans l\u2019ombre, on voit&nbsp;: <b>' + vus.join(', ') + '</b>.' + (vus.length > 3 ? ' Là où les ombres se chevauchent, il manque plusieurs lumières.' : nb === 3 && vus.length === 3 ? ' Une seule lumière manque dans chaque ombre.' : '');
      if (M !== der) { der = M; msg.innerHTML = M; }
    }
    function fait() { if (!vu) { vu = 1; if (T.suite) { T.suite(); } } }
    clic(el, T, function (b) { var i = +b.getAttribute('data-l'); on[i] = 1 - on[i]; b.classList.toggle('on', !!on[i]); b.setAttribute('aria-pressed', on[i] ? 'true' : 'false'); dessin(); fait(); });
    regle(el, T, function (c, x) { s = x; dessin(); fait(); });
    dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return on + ' ' + s; } };
  };

  /* ---------- la couleur d'un objet ---------- */
  var OBJ = [['citron', [1, 1, 0], [1, .87, .06]], ['tomate', [1, 0, 0], [.92, .13, .08]], ['feuille', [0, 1, 0], [.13, .66, .16]], ['myrtilles', [0, 0, 1], [.16, .24, .86]], ['nappe', [1, 1, 1], [.97, .97, .97]]];
  /* nature morte ; F(c) : couleur vue pour une couleur propre c */
  function nature(F) {
    var o = F([.05, .05, .05]), c = OBJ.map(function (x) { return F(x[2]); }), b = '';
    b += chem('M-160 34H160V100H-160Z', c[4], 'none', 0) + chem('M-160 34H160', 'none', F([.7, .7, .7]), 1.5);
    b += chem('M20 32Q26 -52 92 -66Q104 -6 40 40Z', c[2], o, 1.6) + chem('M30 34Q58 -4 88 -58M46 12L74 6M56 -6L82 -14M44 14L42 -10M56 -4L58 -30', 'none', o, 1.4);
    b += rond(-6, 26, 38, c[1], o, 1.6) + chem('M-6 -8L-20 -18M-6 -8L8 -18M-6 -8L-24 -6M-6 -8L12 -4M-6 -8V-24', 'none', c[2], 5);
    b += '<g transform="rotate(-14 -88 40)">' + chem('M-138 40Q-132 6 -92 8Q-52 6 -46 32L-36 40L-46 48Q-52 72 -92 72Q-132 74 -138 40Z', c[0], o, 1.6) + '</g>';
    [[66, 62], [92, 62], [118, 62], [79, 42], [105, 42]].forEach(function (p) { b += rond(p[0], p[1], 14, c[3], o, 1.4) + rond(p[0] - 2, p[1] - 4, 3.6, 'none', o, 1.2); });
    return b;
  }
  Co.objet = function (el, T) {
    var l = 0, o = 0, L, W, H, der = '', vu = 0, LU = [['blanche', [1, 1, 1]], ['rouge', [1, 0, 0]], ['verte', [0, 1, 0]], ['bleue', [0, 0, 1]], ['jaune', [1, 1, 0]], ['cyan', [0, 1, 1]], ['magenta', [1, 0, 1]]], AR = ['un citron', 'une tomate', 'une feuille', 'des myrtilles', 'la nappe blanche'], CI = [[-90, -8], [-6, -40], [92, -84], [92, 14], [-128, 84]];
    montage(el, T, choixDe(T, 'l', LU.map(function (x) { return x[0]; })) + choixDe(T, 'o', OBJ.map(function (x) { return x[0]; })), 'À gauche, une nature morte sous la lumière choisie ; à droite, ce que l\u2019objet choisi fait des lumières rouge, verte et bleue', '');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 250 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var li = LU[l][1], ob = OBJ[o][1], b = '', F = function (c) { return rvb(c.map(function (x, i) { return x * li[i]; })); }, fond = rvb(li.map(function (x) { return .13 + .16 * x; })), pw = L ? 344 : 384, i;
      b += coupe(T, 'na', L, 8, 4, pw, 226, '<rect x="8" y="4" width="' + pw + '" height="226" fill="' + fond + '"/><g transform="translate(' + (8 + pw / 2) + ' 124) scale(' + (pw / 312).toFixed(3) + ')">' + nature(F) + '</g>', 12);
      b += '<g transform="translate(' + f1(8 + pw / 2 + CI[o][0] * pw / 312) + ' ' + f1(124 + CI[o][1] * pw / 312) + ')">' + chem('M0 0L-9 -16H9Z', '#fff', '#17242b', 1.5) + '</g>';
      var x0 = L ? 372 : 20, y0 = L ? 0 : 236, w = L ? 320 : 360, ys = y0 + 152, r = li.map(function (x, k) { return x && ob[k] ? 1 : 0; }), nt = L ? 1 : 1;
      b += boite(x0, y0 + 4, w, 226, '#10161D', T.blur ? '#ffffff55' : 'none', T.ep, 12) + boite(x0 + 14, ys, w - 28, 46, cou(r), '#E8EDF3', 1.4, 8);
      var tx = function (x, y, s, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (14 * (T.zt || 1)).toFixed(1) + '" fill="#E8EDF3" text-anchor="' + (a || 'middle') + '" font-family="' + T.police + '" font-weight="' + T.gras + '">' + s + '</text>'; };
      b += tx(x0 + 16, y0 + 26, 'reçue', 'start') + tx(x0 + w - 16, y0 + 26, 'diffusée', 'end') + tx(x0 + w / 2, ys + 66, AR[o] + ' ' + (o === 3 ? 'paraissent ' : 'paraît ') + nom8(r).replace('noir', o === 3 ? 'noires' : o === 1 || o === 2 || o === 4 ? 'noire' : 'noir').replace('blanc', o === 4 ? 'blanche' : 'blanc').replace('vert', o === 1 || o === 2 || o === 4 ? 'verte' : o === 3 ? 'vertes' : 'vert').replace('bleu', o === 3 ? 'bleues' : o === 4 || o < 3 && o > 0 ? 'bleue' : 'bleu').replace(/rouge|jaune|cyan|magenta/, function (z) { return z; }));
      for (i = 0; i < 3; i++) {
        if (!li[i]) { continue; } var xi = x0 + w / 2 - 34 + i * 24; b += fleche(xi - 92, y0 + 42, xi, ys - 3, RVB[i], 5);
        if (r[i]) { [0, 1].forEach(function (d) { var an = (24 + i * 12 + d * 36) * Math.PI / 180, x1 = xi + 16, le = d ? 96 : 112; b += fleche(x1, ys - 4, x1 + le * Math.cos(an), ys - 4 - le * Math.sin(an), RVB[i], 3); }); } else { b += croix(xi, ys + 14, 7, cou(r) === '#0B0F14' ? RVB[i] : '#17242b', 3.4); }
      }
      svg.innerHTML = b;
      var ls = function (q) { var z = NRVB.filter(function (_, k) { return q[k]; }); return z.length ? z.join(' et ').replace(' et ', z.length > 2 ? ', ' : ' et ') : 'rien'; }, ab = li.map(function (x, k) { return x && !ob[k] ? 1 : 0; });
      var s = 'Lumière reçue&nbsp;: ' + ls(li) + '. Absorbée&nbsp;: ' + ls(ab) + '. Diffusée vers l\u2019œil&nbsp;: <b>' + ls(r) + '</b>.';
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (l === 3 && o === 0 && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-l')) { l = +b.getAttribute('data-l'); actif(el, 'l', l); } else { o = +b.getAttribute('data-o'); actif(el, 'o', o); } dessin(); });
    actif(el, 'l', 0); actif(el, 'o', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return l + ' ' + o; } };
  };

  /* ---------- filtres superposés ---------- */
  Co.filtres = function (el, T) {
    var f = [6, 0], L, W, H, der = '', vu = 0, FI = [['aucun', [1, 1, 1]], ['rouge', [1, 0, 0]], ['vert', [0, 1, 0]], ['bleu', [0, 0, 1]], ['jaune', [1, 1, 0]], ['magenta', [1, 0, 1]], ['cyan', [0, 1, 1]]];
    montage(el, T, ['a', 'b'].map(function (k, i) { return '<div class="co-l"><span>filtre ' + (i + 1) + '</span>' + choixDe(T, k, FI.map(function (x) { return x[0]; })) + '</div>'; }).join(''), 'Une lumière blanche, dessinée comme trois faisceaux rouge, vert et bleu, traverse deux filtres', '');
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = 216; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = boite(4, 4, W - 8, 208, '#10161D', T.blur ? '#ffffff55' : 'none', T.ep, 12), X = L ? [70, 260, 430, 560] : [44, 142, 236, 306], A = [[1, 1, 1]], i, j, y; for (i = 0; i < 2; i++) { A.push(A[i].map(function (v, k) { return v * FI[f[i]][1][k]; })); }
      for (i = 0; i < 3; i++) { y = 66 + i * 42; for (j = 0; j < 3; j++) { if (A[j][i]) { b += '<rect x="' + X[j] + '" y="' + (y - 13) + '" width="' + (X[j + 1] - X[j] + (j < 2 && !A[j + 1][i] ? 0 : .5)) + '" height="26" fill="' + RVB[i] + '"/>'; } } }
      b += chem('M' + (X[0] + 2) + ' 40V176L' + (X[0] - 34) + ' 138V78Z', '#E8EDF3', '#94A3B8', 1.5) + '<path d="M' + (X[0] + 2) + ' 42V174" stroke="#fff" stroke-width="5"/>';
      for (i = 0; i < 2; i++) { if (f[i]) { b += '<path d="M' + (X[i + 1] - 9) + ' 40L' + (X[i + 1] + 9) + ' 28V176L' + (X[i + 1] - 9) + ' 188Z" fill="' + cou(FI[f[i]][1]) + '" fill-opacity=".72" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>'; } }
      b += boite(X[3], 40, L ? 110 : 82, 136, cou(A[2]), '#E8EDF3', 1.6, 10);
      svg.innerHTML = b;
      var no = function (q) { return NRVB.filter(function (_, k) { return !q[k]; }); }, s = '', dit = function (k) { return f[k] ? 'Le filtre ' + FI[f[k]][0] + ' absorbe ' + no(FI[f[k]][1]).map(function (z) { return 'le ' + z; }).join(' et ') + '. ' : ''; };
      s = (dit(0) + dit(1) || 'Aucun filtre. ') + 'Il sort&nbsp;: <b>' + nom8(A[2]) + '</b>.' + (nom8(A[2]) === 'noir' ? ' Plus rien ne passe.' : '');
      if (s !== der) { der = s; msg.innerHTML = s; }
      if (f[0] + f[1] === 10 && f[0] !== f[1] && f[0] && f[1] && !vu) { vu = 1; if (T.suite) { T.suite(); } }
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-a')) { f[0] = +b.getAttribute('data-a'); actif(el, 'a', f[0]); } else { f[1] = +b.getAttribute('data-b'); actif(el, 'b', f[1]); } dessin(); });
    actif(el, 'a', 6); actif(el, 'b', 0); dessin(); return { pas: function () { if (estLarge(el) !== L) { dessin(); } return false; }, etat: function () { return f + ''; } };
  };

  /* ---------- l'image qui reste ---------- */
  Co.fatigue = function (el, T) {
    var n = 0, ph = 0, t = 0, DU = 20, L, W, H, der = '', cle = '';
    montage(el, T, choixDe(T, 'n', ['drapeau', 'paysage']), 'Une image en négatif, à fixer vingt secondes, puis une page blanche ou une image grise', bouton(T.go, 'data-g="1"', 'Commencer'));
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), go = $(el, '[data-g]');
    function scene(F) {
      var b = '', r = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + F(c) + '"/>'; };
      if (!n) { return r(0, 0, 100.5, 200, [.1, .2, .75]) + r(100, 0, 100.5, 200, [1, 1, 1]) + r(200, 0, 100, 200, [.9, .12, .16]); }
      b += r(0, 0, 300, 200, [.45, .75, 1]) + '<circle cx="246" cy="40" r="22" fill="' + F([1, .85, .2]) + '"/>' + '<path d="M0 130Q80 84 170 126T300 112V200H0Z" fill="' + F([.4, .75, .3]) + '"/>';
      b += r(62, 92, 72, 58, [1, .93, .78]) + '<path d="M52 94L98 58L144 94Z" fill="' + F([.88, .25, .2]) + '"/>' + r(88, 116, 20, 34, [.55, .33, .2]);
      b += '<rect x="196" y="112" width="12" height="46" fill="' + F([.5, .33, .2]) + '"/><circle cx="202" cy="96" r="28" fill="' + F([.15, .52, .2]) + '"/>'; return b;
    }
    function dessin(force) {
      var l2 = estLarge(el), c2 = [l2, n, ph, ph === 1 ? Math.ceil(t) : 0].join(); if (!force && c2 === cle) { return; } cle = c2; L = l2; W = L ? 700 : 400; H = L ? 330 : 290; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var k = L ? 1.5 : 1.22, x = W / 2 - 150 * k, y = H / 2 - 100 * k, b = '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="12" fill="' + (ph === 2 ? '#fff' : '#8a9097') + '"/>', neg = function (c) { return rvb(c.map(function (v) { return 1 - v * .96; })); }, gri = function (c) { var v = .3 * c[0] + .59 * c[1] + .11 * c[2]; v = .35 + .6 * v; return rvb([v, v, v]); };
      if (ph < 2) { b += '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + scene(neg) + '</g>'; } else if (n) { b += '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + scene(gri) + '</g>'; }
      b += rond(W / 2, H / 2, 6, '#17242b', '#fff', 2.4); if (ph === 1) { b += '<text x="' + (W - 16) + '" y="32" text-anchor="end" font-size="24" font-weight="700" fill="#17242b" font-family="' + T.police + '">' + Math.ceil(t) + '</text>'; }
      svg.innerHTML = b;
      var s = ph === 1 ? 'Ne quittez pas le point des yeux.' : ph === 2 ? 'Gardez les yeux sur le point&nbsp;: ' + (n ? '<b>l\u2019image affichée est grise</b>.' : '<b>la page est blanche</b>.') : ph === 3 ? 'Les couleurs vues étaient les <b>complémentaires</b> de celles que vous fixiez.' : 'Lancez, puis fixez le point noir sans bouger les yeux, pendant 20&nbsp;secondes.';
      if (s !== der) { der = s; msg.innerHTML = s; } go.textContent = ph === 1 || ph === 2 ? 'Arrêter' : ph === 3 ? 'Recommencer' : 'Commencer';
    }
    clic(el, T, function (b) { if (b.hasAttribute('data-n')) { n = +b.getAttribute('data-n'); actif(el, 'n', n); ph = 0; } else if (ph === 1 || ph === 2) { ph = 0; } else { ph = 1; t = DU; } dessin(true); });
    actif(el, 'n', 0); dessin(true); return { pas: function (dt) { if (ph === 1 || ph === 2) { t -= dt; if (t <= 0) { if (ph === 1) { ph = 2; t = 9; } else { ph = 3; } } } dessin(); return ph === 1 || ph === 2; }, etat: function () { return ph + ' ' + t; }, saute: function () { t = .05; } };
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
  [['lab-imite', 'imite', 'avec une lampe rouge et une lampe verte, peut-on obtenir la même sensation qu\u2019avec une lampe jaune&nbsp;?', ['non, il manque le jaune', 'oui, en dosant bien', 'seulement de loin'], 1],
    ['lab-spots', 'spots', 'on superpose une lumière rouge et une lumière verte. On voit&nbsp;:', ['du marron', 'du gris', 'du jaune'], 2],
    ['lab-ombres', 'ombres', 'trois lampes, rouge, verte et bleue, éclairent un mur blanc. Un crayon cache la lampe verte à une partie du mur. Cette ombre est&nbsp;:', ['noire', 'verte', 'magenta'], 2],
    ['lab-objet', 'objet', 'on éclaire un citron avec une lumière bleue. Il paraît&nbsp;:', ['noir', 'bleu', 'vert'], 0],
    ['lab-filtres', 'filtres', 'une lumière blanche traverse un filtre cyan, puis un filtre jaune. Il en sort&nbsp;:', ['du blanc', 'du vert', 'rien'], 1],
    ['lab-fatigue', 'fatigue']].forEach(function (d) {
    var root = document.getElementById(d[0]), a, pred, boucle; if (!root) { return; }
    a = Co[d[1]]($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } }, reveil: function () { if (boucle) { boucle.kick(); } } }));
    if (d[2]) { pred = Prediction(root, $(root, '.le-w').firstElementChild, d[2], d[3], d[4]); }
    boucle = Loop(root, function (dt) { return a.pas(dt); }); boucle.kick();
    window.addEventListener('resize', function () { a.pas(0); });
  });

  /* une couleur est un trio (rouge, vert, bleu) de 0 et de 1 */
  var NOM = { '000': 'noir', '100': 'rouge', '010': 'vert', '001': 'bleu', '110': 'jaune', '101': 'magenta', '011': 'cyan', '111': 'blanc' }, FEM = { '100': 'rouge', '010': 'verte', '001': 'bleue', '110': 'jaune', '101': 'magenta', '011': 'cyan' };
  function ou(a, b) { return a.split('').map(function (x, i) { return +x || +b[i] ? 1 : 0; }).join(''); }
  function et(a, b) { return a.split('').map(function (x, i) { return +x && +b[i] ? 1 : 0; }).join(''); }
  function liste(a) { var r = ['du rouge', 'du vert', 'du bleu'].filter(function (x, i) { return +a[i]; }); return r.length ? r.join(r.length === 2 ? ' et ' : ', ') : 'rien'; }
  function trois(bon, C) { return [NOM[bon]].concat(shuffle(C.filter(function (c) { return c !== bon; })).slice(0, 2).map(function (c) { return NOM[c]; })); }
  var PRI = ['100', '010', '001'], SEC = ['110', '101', '011'], TOUT = ['000', '111'].concat(PRI, SEC);

  /* =================== additions et complémentaires =================== */
  (function () {
    var root = document.getElementById('tr-add'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var p = shuffle(PRI.slice()), s = shuffle(SEC.slice()), c = hasard(PRI), k = ou('000', c.split('').map(function (x) { return 1 - x; }).join('')), v = hasard([['(255, 0, 255)', '101'], ['(0, 255, 255)', '011'], ['(255, 255, 0)', '110']]), m = hasard(PRI), mk = m.split('').map(function (x) { return 1 - x; }).join('');
      return shuffle([
        ['On superpose une lumière ' + FEM[p[0]] + ' et une lumière ' + FEM[p[1]] + '. On voit du…', trois(ou(p[0], p[1]), SEC.concat(['111'])), 'Le blanc privé de ' + NOM[p[2]] + '.'],
        ['On superpose une lumière ' + FEM[s[0]] + ' et une lumière ' + FEM[s[1]] + '. On voit du…', trois('111', SEC.concat(['000'])), 'À elles deux, elles apportent les trois lumières&nbsp;: l\u2019une contient ce qui manque à l\u2019autre.'],
        ['La couleur complémentaire du ' + NOM[c] + ' est le…', trois(k, SEC.concat(PRI)), 'Le blanc privé de ' + NOM[c] + '&nbsp;: il reste ' + liste(k) + '.'],
        ['La couleur complémentaire du ' + NOM[s[2]] + ' est le…', trois(s[2].split('').map(function (x) { return 1 - x; }).join(''), PRI.concat(SEC)), 'Le ' + NOM[s[2]] + ' contient ' + liste(s[2]) + '&nbsp;: il manque une seule lumière pour faire du blanc.'],
        ['Un pixel a le code ' + v[0] + '. Il paraît…', trois(v[1], SEC.concat(['111'])), 'Il émet ' + liste(v[1]) + '.'],
        ['Trois lampes, rouge, verte et bleue, éclairent un mur blanc. Là où seule la lampe ' + FEM[m] + ' est cachée, on voit du…', trois(mk, SEC.concat(['000', m])), 'Le mur y reçoit encore ' + liste(mk) + '.'],
        ['Un pixel (128, 64, 0) paraît…', ['marron', 'orange', 'gris'], 'C\u2019est l\u2019orange (255, 128, 0), deux fois moins lumineux.']]);
    });
  })();

  /* =================== objets et filtres =================== */
  (function () {
    var root = document.getElementById('tr-objet'); if (!root) { return; }
    var OB = [['Un citron jaune', '110'], ['Une tomate rouge', '100'], ['Une feuille verte', '010'], ['Une nappe blanche', '111'], ['Un tee-shirt cyan', '011'], ['Un ruban magenta', '101']];
    function sous(o, l) { var r = et(o[1], l); return [o[0] + ' reçoit une lumière ' + FEM[l] + '. ' + (/^Une/.test(o[0]) ? 'Elle' : 'Il') + ' paraît…', trois(r, TOUT).map(function (n, i) { return { vert: 'vert', bleu: 'bleu', blanc: 'blanc', noir: 'noir' }[n] || n; }).map(function (n) { return /^Une/.test(o[0]) ? { vert: 'verte', bleu: 'bleue', blanc: 'blanche', noir: 'noire' }[n] || n : n; }), 'Lumière reçue&nbsp;: ' + liste(l) + '. Diffusée&nbsp;: ' + (r === '000' ? '' : '') + liste(r) + '.']; }
    Quiz(root, null, 6, function () {
      var o = shuffle(OB.slice()), l = shuffle(PRI.slice()), s = shuffle(SEC.slice()), f = shuffle(SEC.slice()), a = hasard(PRI), b = hasard(PRI.filter(function (x) { return x !== a; }));
      return shuffle([
        sous(o[0], l[0]), sous(o[1], s[0]), sous(o[2], s[1]),
        ['Une lumière blanche traverse un filtre ' + NOM[f[0]] + ', puis un filtre ' + NOM[f[1]] + '. Il sort du…', trois(et(f[0], f[1]), PRI.concat(['111', '000'])), 'Seule la lumière que les deux filtres laissent passer&nbsp;: ' + liste(et(f[0], f[1])) + '.'],
        ['Une lumière blanche traverse un filtre ' + NOM[a] + ', puis un filtre ' + NOM[b] + '. Il sort…', ['rien', 'du ' + NOM[ou(a, b)], 'du blanc'], 'Le second filtre absorbe la seule lumière que le premier a laissée passer.'],
        ['Un filtre ' + NOM[f[2]] + ' absorbe…', [liste(f[2].split('').map(function (x) { return 1 - x; }).join('')), liste(f[2]), 'toutes les lumières'].map(function (x) { return x.replace(/du /g, 'le '); }), 'Il absorbe la lumière de couleur complémentaire.'],
        ['On superpose de l\u2019encre ' + NOM[f[0]] + ' et de l\u2019encre ' + NOM[f[1]] + ' sur du papier blanc. On voit du…', trois(et(f[0], f[1]), PRI.concat(['111'])), 'Chaque encre absorbe une lumière. Il reste ' + liste(et(f[0], f[1])) + '.']]);
    });
  })();

  /* =================== quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['La vision des couleurs repose sur…', ['trois sortes de cônes', 'une sorte de cône par couleur', 'sept sortes de cônes'], 'Chaque couleur correspond à trois réponses, une par sorte de cône.'],
      ['Deux lumières de spectres différents peuvent-elles donner la même couleur&nbsp;?', ['oui, si les trois sortes de cônes répondent pareil', 'non, jamais', 'seulement si elles sont blanches'], 'C\u2019est ce que fait un écran quand il affiche du jaune.'],
      ['Un écran affiche du blanc. À la loupe, on voit…', ['des points rouges, verts et bleus', 'des points blancs', 'des points cyan, magenta et jaunes'], 'Aucun point blanc&nbsp;: les trois lumières s\u2019ajoutent dans l\u2019œil.'],
      ['Deux couleurs sont complémentaires quand leurs lumières superposées donnent…', ['du blanc', 'du noir', 'du gris foncé'], 'Rouge et cyan, vert et magenta, bleu et jaune.'],
      ['Une aubergine paraît noire sous une lumière verte. Elle…', ['absorbe le vert', 'diffuse le vert', 'transmet le vert'], 'Rien ne revient vers l\u2019œil.'],
      ['Une feuille d\u2019arbre éclairée en lumière blanche paraît verte, car elle…', ['absorbe le rouge et le bleu', 'absorbe le vert', 'émet du vert'], 'Elle diffuse ce qu\u2019elle n\u2019absorbe pas.'],
      ['Un tee-shirt rouge est éclairé en lumière magenta. Il paraît…', ['rouge', 'magenta', 'noir'], 'Il reçoit du rouge et du bleu, et ne diffuse que le rouge.'],
      ['Un filtre cyan absorbe…', ['le rouge', 'le vert et le bleu', 'le cyan'], 'Il transmet le vert et le bleu.'],
      ['Pour prévoir la couleur obtenue avec trois projecteurs dirigés vers une même scène, on utilise…', ['la synthèse additive', 'la synthèse soustractive', 'l\u2019une ou l\u2019autre'], 'Les lumières se rejoignent.'],
      ['Pour prévoir la couleur de deux encres superposées sur du papier, on utilise…', ['la synthèse soustractive', 'la synthèse additive', 'l\u2019une ou l\u2019autre'], 'Chaque encre retire quelque chose à la lumière blanche.'],
      ['Les trois encres d\u2019une imprimante couleur, en plus du noir, sont…', ['cyan, magenta, jaune', 'rouge, vert, bleu', 'rouge, jaune, bleu'], 'Chacune n\u2019absorbe qu\u2019une seule des trois lumières.'],
      ['On fixe un carré rouge pendant 20 s, puis une feuille blanche. On voit une tache…', ['cyan', 'rouge', 'noire'], 'Les cônes L, fatigués, répondent moins au rouge contenu dans le blanc.']
    ], 8);
  })();

})();
</script>
