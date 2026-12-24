+++
title = "Cohésion et solubilité"
draft = false
+++

<link rel="stylesheet" href="/css/cours.css">
<link rel="stylesheet" href="/css/cours-1spe.css">
<script src="/js/cours.js" defer></script>
<script src="/js/cours-1spe.js" defer></script>

<style>
.nt-lab [hidden] { display: none !important; }
.nt-lab .nt-msg { margin-top: 0.8em !important; }
.nt-lab > .nt-btns { margin-bottom: 0.7em; }
.nt-seg { justify-content: center; }
.nt-champ input[type="text"] { width: 6em !important; }
.nt-tr-ans { display: flex; align-items: center; justify-content: center; gap: 0.5em; flex-wrap: wrap; margin: 0.6em 0; }
.nt-ql-q { font-size: 1.05em; text-align: center; margin: 0.5em 0 0.7em !important; min-height: 1.6em; }
.nt-etapes-calc p { margin: 0.35em 0 !important; }
/* animations du chapitre : doublets liants en ambre, non liants en bleu */
.le-l { color: #9A5F05 !important; } .le-n { color: #17609F !important; }
.le-w { text-align: center; }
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
/* cohésion : eau et têtes en bleu, graisses et queues en ambre */
.co-e { color: #17609F !important; } .co-h { color: #8A5E00 !important; } .co-f { font-size: 1.25em; }
.co-large { max-width: 640px; } .co-amp { max-width: 440px; } .le-m b.ko { color: #BE123C; }
.co-t { font-size: 0.95em; } .co-t :is(th, td):nth-child(2) { border-right: 0 !important; } .co-t :is(th, td):first-child { border-right: 1px solid #CBD5E1 !important; }
.av-t { width: auto !important; margin: 0.9em auto !important; border-collapse: collapse !important; background: #fff; }
.av-t :is(th, td) { padding: 0.5em 1em !important; border: 0; border-bottom: 1px solid var(--line) !important; background: none !important; color: var(--ink); text-align: center !important; white-space: nowrap; font-weight: 400; }
.av-t thead th { border-bottom: 1.5px solid #64748B !important; font-weight: 600; } .av-t tbody th { color: var(--slate); }
.co-lib td { white-space: normal !important; } .co-lib :is(td, th):last-child { white-space: nowrap !important; }
@media (max-width: 620px) { #tr-eq .nt-ql-btns { flex-direction: column; } #tr-eq .nt-ql-btns button { padding-inline: 0.3em; font-size: 0.75em; } .co-lib { min-width: 34em; } }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Un cristal de sel résiste à une flamme de 700&nbsp;°C, mais disparaît dans un verre d'eau. La cire fond à la chaleur d'une allumette, et l'eau n'y peut rien. Dans les deux cas, il s'agit de séparer des particules qui s'attirent&nbsp;: tout dépend de ce qui les retient, et de ce qu'on leur propose à la place.</p>

## Ce qui fait tenir un solide {.nt-h2}

### La cohésion {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La <span class="imp nt-hole">cohésion</span> d'un solide ou d'un liquide est due à des forces <b>attractives</b> entre ses entités (ions ou molécules). Elles sont d'origine <span class="imp nt-hole">électrique</span> et de courte portée, et n'impliquent pas de mise en commun d'électrons.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Trois sortes d'attractions</p>
<div class="nt-scroll"><table class="nt-t"><thead><tr><th>Interaction</th><th>Entre</th><th>Force</th></tr></thead><tbody><tr><td><b>attraction entre ions</b></td><td>un cation et un anion</td><td><span class="imp nt-hole">forte</span>&nbsp;: le sel fond à 801 °C</td></tr><tr><td><b>pont hydrogène</b></td><td>un H lié à N, O ou F, et un doublet non liant de N, O ou F</td><td><span class="imp nt-hole">intermédiaire</span></td></tr><tr><td><b>Van der Waals</b></td><td>toutes les molécules, polaires ou apolaires</td><td><span class="imp nt-hole">faible</span>, mais croissante avec la taille</td></tr></tbody></table></div>
</div>

### Des ions en rangs serrés {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un <span class="imp nt-hole">solide ionique</span> est un empilement régulier de cations et d'anions, globalement neutre. Sa cohésion est due à l'<span class="imp nt-hole">attraction électrique</span> entre ions de signes opposés, qui l'emporte sur les répulsions entre ions de même signe.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 250" role="img" aria-label="Cristal ionique : autour d’un ion, les plus proches voisins sont de signe opposé" font-family="system-ui, sans-serif"><path d="M196.0 132.0L196.0 182.0" stroke="#047857" stroke-width="4.840000000000001" stroke-linecap="round" fill="none"/><path d="M196.0 132.0L196.0 82.0" stroke="#047857" stroke-width="4.840000000000001" stroke-linecap="round" fill="none"/><path d="M196.0 132.0L246.0 132.0" stroke="#047857" stroke-width="4.840000000000001" stroke-linecap="round" fill="none"/><path d="M196.0 132.0L146.0 132.0" stroke="#047857" stroke-width="4.840000000000001" stroke-linecap="round" fill="none"/><path d="M196.0 132.0L246.0 182.0" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round" fill="none" stroke-dasharray="4 7"/><path d="M196.0 132.0L246.0 82.0" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round" fill="none" stroke-dasharray="4 7"/><path d="M196.0 132.0L146.0 182.0" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round" fill="none" stroke-dasharray="4 7"/><path d="M196.0 132.0L146.0 82.0" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round" fill="none" stroke-dasharray="4 7"/><circle cx="46.0" cy="26.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M37.7 26.0L54.3 26.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M46.0 17.7L46.0 34.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="46.0" cy="76.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M37.7 76.0L54.3 76.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="46.0" cy="126.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M37.7 126.0L54.3 126.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M46.0 117.7L46.0 134.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="46.0" cy="176.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M37.7 176.0L54.3 176.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="46.0" cy="226.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M37.7 226.0L54.3 226.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M46.0 217.7L46.0 234.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="96.0" cy="26.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M87.7 26.0L104.3 26.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="96.0" cy="76.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M87.7 76.0L104.3 76.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M96.0 67.7L96.0 84.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="96.0" cy="126.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M87.7 126.0L104.3 126.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="96.0" cy="176.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M87.7 176.0L104.3 176.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M96.0 167.7L96.0 184.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="96.0" cy="226.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M87.7 226.0L104.3 226.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="146.0" cy="26.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M137.7 26.0L154.3 26.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M146.0 17.7L146.0 34.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="146.0" cy="76.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M137.7 76.0L154.3 76.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="146.0" cy="126.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M137.7 126.0L154.3 126.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M146.0 117.7L146.0 134.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="146.0" cy="176.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M137.7 176.0L154.3 176.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="146.0" cy="226.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M137.7 226.0L154.3 226.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M146.0 217.7L146.0 234.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="196.0" cy="26.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M187.7 26.0L204.3 26.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="196.0" cy="76.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M187.7 76.0L204.3 76.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M196.0 67.7L196.0 84.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="196.0" cy="126.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M187.7 126.0L204.3 126.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="196.0" cy="176.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M187.7 176.0L204.3 176.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M196.0 167.7L196.0 184.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="196.0" cy="226.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M187.7 226.0L204.3 226.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="246.0" cy="26.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M237.7 26.0L254.3 26.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M246.0 17.7L246.0 34.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="246.0" cy="76.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M237.7 76.0L254.3 76.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="246.0" cy="126.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M237.7 126.0L254.3 126.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M246.0 117.7L246.0 134.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="246.0" cy="176.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M237.7 176.0L254.3 176.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="246.0" cy="226.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M237.7 226.0L254.3 226.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M246.0 217.7L246.0 234.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="296.0" cy="26.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M287.7 26.0L304.3 26.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="296.0" cy="76.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M287.7 76.0L304.3 76.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M296.0 67.7L296.0 84.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="296.0" cy="126.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M287.7 126.0L304.3 126.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="296.0" cy="176.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M287.7 176.0L304.3 176.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M296.0 167.7L296.0 184.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="296.0" cy="226.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M287.7 226.0L304.3 226.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="346.0" cy="26.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M337.7 26.0L354.3 26.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M346.0 17.7L346.0 34.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="346.0" cy="76.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M337.7 76.0L354.3 76.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="346.0" cy="126.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M337.7 126.0L354.3 126.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M346.0 117.7L346.0 134.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="346.0" cy="176.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M337.7 176.0L354.3 176.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="346.0" cy="226.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M337.7 226.0L354.3 226.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M346.0 217.7L346.0 234.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><text x="392.0" y="82.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">4 voisins tout proches,</text><text x="392.0" y="104.0" font-size="15" fill="#047857" text-anchor="start" font-weight="600">de signe opposé : ils attirent.</text><text x="392.0" y="150.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">4 voisins un peu plus loin,</text><text x="392.0" y="172.0" font-size="15" fill="#E11D48" text-anchor="start" font-weight="600">de même signe :</text><text x="392.0" y="194.0" font-size="15" fill="#E11D48" text-anchor="start" font-weight="600">ils repoussent moins fort.</text></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Pourquoi l'attraction l'emporte-t-elle&nbsp;?</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-m" viewBox="0 0 640 176" role="img" aria-label="Deux charges de même signe se repoussent, deux charges de signes opposés s’attirent, et l’effet faiblit avec la distance" font-family="system-ui, sans-serif"><rect x="5" y="6" width="202" height="164" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M56.0 74.0L30.1 74.0" stroke="#E11D48" stroke-width="1.9500000000000002" stroke-linecap="round" fill="none"/><path d="M22.0 74.0L32.1 69.0L32.1 79.0Z" fill="#E11D48"/><path d="M156.0 74.0L181.9 74.0" stroke="#E11D48" stroke-width="1.9500000000000002" stroke-linecap="round" fill="none"/><path d="M190.0 74.0L179.9 79.0L179.9 69.0Z" fill="#E11D48"/><circle cx="76.0" cy="74.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M67.7 74.0L84.3 74.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M76.0 65.7L76.0 82.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="136.0" cy="74.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M127.7 74.0L144.3 74.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M136.0 65.7L136.0 82.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><text x="106.0" y="148.0" font-size="15" fill="#E11D48" text-anchor="middle" font-weight="600">même signe : répulsion</text><rect x="219" y="6" width="202" height="164" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M300.0 74.0L309.9 74.0" stroke="#047857" stroke-width="1.9500000000000002" stroke-linecap="round" fill="none"/><path d="M318.0 74.0L307.9 79.0L307.9 69.0Z" fill="#047857"/><path d="M340.0 74.0L330.1 74.0" stroke="#047857" stroke-width="1.9500000000000002" stroke-linecap="round" fill="none"/><path d="M322.0 74.0L332.1 69.0L332.1 79.0Z" fill="#047857"/><circle cx="282.0" cy="74.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M273.7 74.0L290.3 74.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M282.0 65.7L282.0 82.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="358.0" cy="74.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M349.7 74.0L366.3 74.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><text x="320.0" y="148.0" font-size="15" fill="#047857" text-anchor="middle" font-weight="600">signes opposés : attraction</text><rect x="433" y="6" width="202" height="164" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M490.0 74.0L496.9 74.0" stroke="#047857" stroke-width="1.9500000000000002" stroke-linecap="round" fill="none"/><path d="M505.0 74.0L494.9 79.0L494.9 69.0Z" fill="#047857"/><path d="M578.0 74.0L571.1 74.0" stroke="#047857" stroke-width="1.9500000000000002" stroke-linecap="round" fill="none"/><path d="M563.0 74.0L573.1 69.0L573.1 79.0Z" fill="#047857"/><circle cx="472.0" cy="74.0" r="18" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M463.7 74.0L480.3 74.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M472.0 65.7L472.0 82.3" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="596.0" cy="74.0" r="18" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M587.7 74.0L604.3 74.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><text x="534.0" y="148.0" font-size="15" fill="#047857" text-anchor="middle" font-weight="600">plus loin : plus faible</text></svg>
<p>Un grain de sel contient des ions $\ce{Na+}$ et des ions $\ce{Cl-}$ en nombres égaux. Mais une interaction électrique faiblit quand la distance augmente&nbsp;: les voisins les <b>plus proches</b> comptent le plus. Il suffit donc que chaque ion s'entoure d'ions de signe opposé, et rejette un peu plus loin ceux du même signe. Dans le sel, chaque ion a six plus proches voisins, tous de signe opposé.</p>
</div>
</details>

<div class="nt-lab" id="lab-cristal">
<p class="nt-tag"><i class="fa-solid fa-gem"></i>Animation</p>
<p class="nt-lab-title">Décaler un cristal</p>
<div class="le-w"></div>
<div class="nt-cle"><i class="fa-solid fa-lightbulb"></i><div><b>Le cristal se fend net.</b> Un seul rang de décalage suffit pour que les ions de même signe se retrouvent face à face, et se repoussent.</div></div>
</div>

### Les interactions de Van der Waals {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Des molécules voisines, <b>polaires ou apolaires</b>, s'attirent toujours un peu. Ces attractions entre charges partielles, permanentes ou passagères, sont les <span class="imp nt-hole">interactions de Van der Waals</span>.</p>
<p>Elles sont d'autant plus fortes que les nuages électroniques se déforment facilement&nbsp;: on dit qu'ils sont plus <span class="imp nt-hole">polarisables</span>. C'est le cas des <b>grosses</b> molécules, dont les électrons externes sont loin des noyaux.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 600 200" role="img" aria-label="Molécules polaires rangées : chaque côté δ− fait face à un côté δ+" font-family="system-ui, sans-serif"><path d="M84 14.0H49.0a20.0 20.0 0 0 0 0 40H84Z" fill="#DCEBF9"/><path d="M84 14.0H119.0a20.0 20.0 0 0 1 0 40H84Z" fill="#FDE2E1"/><rect x="29.0" y="14.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="51.0" y="40.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="117.0" y="40.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M228 14.0H193.0a20.0 20.0 0 0 0 0 40H228Z" fill="#DCEBF9"/><path d="M228 14.0H263.0a20.0 20.0 0 0 1 0 40H228Z" fill="#FDE2E1"/><rect x="173.0" y="14.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="195.0" y="40.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="261.0" y="40.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M372 14.0H337.0a20.0 20.0 0 0 0 0 40H372Z" fill="#DCEBF9"/><path d="M372 14.0H407.0a20.0 20.0 0 0 1 0 40H372Z" fill="#FDE2E1"/><rect x="317.0" y="14.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="339.0" y="40.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="405.0" y="40.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M516 14.0H481.0a20.0 20.0 0 0 0 0 40H516Z" fill="#DCEBF9"/><path d="M516 14.0H551.0a20.0 20.0 0 0 1 0 40H516Z" fill="#FDE2E1"/><rect x="461.0" y="14.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="483.0" y="40.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="549.0" y="40.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M84 76.0H49.0a20.0 20.0 0 0 0 0 40H84Z" fill="#FDE2E1"/><path d="M84 76.0H119.0a20.0 20.0 0 0 1 0 40H84Z" fill="#DCEBF9"/><rect x="29.0" y="76.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="51.0" y="102.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="117.0" y="102.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><path d="M228 76.0H193.0a20.0 20.0 0 0 0 0 40H228Z" fill="#FDE2E1"/><path d="M228 76.0H263.0a20.0 20.0 0 0 1 0 40H228Z" fill="#DCEBF9"/><rect x="173.0" y="76.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="195.0" y="102.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="261.0" y="102.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><path d="M372 76.0H337.0a20.0 20.0 0 0 0 0 40H372Z" fill="#FDE2E1"/><path d="M372 76.0H407.0a20.0 20.0 0 0 1 0 40H372Z" fill="#DCEBF9"/><rect x="317.0" y="76.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="339.0" y="102.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="405.0" y="102.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><path d="M516 76.0H481.0a20.0 20.0 0 0 0 0 40H516Z" fill="#FDE2E1"/><path d="M516 76.0H551.0a20.0 20.0 0 0 1 0 40H516Z" fill="#DCEBF9"/><rect x="461.0" y="76.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="483.0" y="102.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="549.0" y="102.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><path d="M84 138.0H49.0a20.0 20.0 0 0 0 0 40H84Z" fill="#DCEBF9"/><path d="M84 138.0H119.0a20.0 20.0 0 0 1 0 40H84Z" fill="#FDE2E1"/><rect x="29.0" y="138.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="51.0" y="164.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="117.0" y="164.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M228 138.0H193.0a20.0 20.0 0 0 0 0 40H228Z" fill="#DCEBF9"/><path d="M228 138.0H263.0a20.0 20.0 0 0 1 0 40H228Z" fill="#FDE2E1"/><rect x="173.0" y="138.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="195.0" y="164.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="261.0" y="164.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M372 138.0H337.0a20.0 20.0 0 0 0 0 40H372Z" fill="#DCEBF9"/><path d="M372 138.0H407.0a20.0 20.0 0 0 1 0 40H372Z" fill="#FDE2E1"/><rect x="317.0" y="138.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="339.0" y="164.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="405.0" y="164.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M516 138.0H481.0a20.0 20.0 0 0 0 0 40H516Z" fill="#DCEBF9"/><path d="M516 138.0H551.0a20.0 20.0 0 0 1 0 40H516Z" fill="#FDE2E1"/><rect x="461.0" y="138.0" width="110" height="40" rx="20.0" fill="none" stroke="#94A3B8" stroke-width="1.1"/><text x="483.0" y="164.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="549.0" y="164.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M143.0 34.0L169.0 34.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M287.0 34.0L313.0 34.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M431.0 34.0L457.0 34.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M143.0 96.0L169.0 96.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M287.0 96.0L313.0 96.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M431.0 96.0L457.0 96.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M143.0 158.0L169.0 158.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M287.0 158.0L313.0 158.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M431.0 158.0L457.0 158.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M50.0 57.0L50.0 73.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M118.0 57.0L118.0 73.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M194.0 57.0L194.0 73.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M262.0 57.0L262.0 73.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M338.0 57.0L338.0 73.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M406.0 57.0L406.0 73.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M482.0 57.0L482.0 73.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M550.0 57.0L550.0 73.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M50.0 119.0L50.0 135.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M118.0 119.0L118.0 135.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M194.0 119.0L194.0 135.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M262.0 119.0L262.0 135.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M338.0 119.0L338.0 135.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M406.0 119.0L406.0 135.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M482.0 119.0L482.0 135.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/><path d="M550.0 119.0L550.0 135.0" stroke="#047857" stroke-width="3.5200000000000005" stroke-linecap="round" fill="none"/></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Des molécules polaires</span></summary>
<div class="nt-d-body">
<p>Une molécule est neutre. Mais si elle est <a href="../lewis">polaire</a>, elle présente un côté $\delta+$ et un côté $\delta-$. Dans le solide, chaque molécule se tourne de façon à placer un côté $\delta-$ devant un côté $\delta+$ d'une voisine. Le principe est celui du cristal ionique, avec des charges bien plus petites&nbsp;: l'attraction est nettement plus faible.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Des molécules apolaires</span></summary>
<div class="nt-d-body">
<p>Rien, semble-t-il, ne devrait retenir les molécules apolaires de diiode $\ce{I2}$. Il forme pourtant, à température ambiante, de beaux cristaux gris violet. C'est que les électrons ne sont jamais immobiles. À un instant donné, le nuage électronique penche un peu d'un côté&nbsp;: la molécule est polaire pour un instant. Ce déséquilibre déforme le nuage de la voisine, <b>dans le même sens</b>.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 660 200" role="img" aria-label="Un nuage électronique centré, puis qui penche, puis le nuage voisin qui penche avec lui" font-family="system-ui, sans-serif"><rect x="5" y="6" width="210" height="188" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><ellipse cx="60" cy="92" rx="42" ry="30" fill="#7C5AC2" fill-opacity="0.16" stroke="#7C5AC2" stroke-width="1.1"/><path d="M45.0 92.0L75.0 92.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="45.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><circle cx="75.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><ellipse cx="158" cy="92" rx="42" ry="30" fill="#7C5AC2" fill-opacity="0.16" stroke="#7C5AC2" stroke-width="1.1"/><path d="M143.0 92.0L173.0 92.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="143.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><circle cx="173.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><text x="110.0" y="176.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1. en moyenne, apolaire</text><rect x="225" y="6" width="210" height="188" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><ellipse cx="289" cy="92" rx="42" ry="30" fill="#7C5AC2" fill-opacity="0.16" stroke="#7C5AC2" stroke-width="1.1"/><path d="M265.0 92.0L295.0 92.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="265.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><circle cx="295.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><text x="323.0" y="59.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="249.6" y="59.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><ellipse cx="378" cy="92" rx="42" ry="30" fill="#7C5AC2" fill-opacity="0.16" stroke="#7C5AC2" stroke-width="1.1"/><path d="M363.0 92.0L393.0 92.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="363.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><circle cx="393.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><text x="330.0" y="176.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">2. un nuage penche</text><rect x="445" y="6" width="210" height="188" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><ellipse cx="509" cy="92" rx="42" ry="30" fill="#7C5AC2" fill-opacity="0.16" stroke="#7C5AC2" stroke-width="1.1"/><path d="M485.0 92.0L515.0 92.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="485.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><circle cx="515.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><text x="543.0" y="59.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="469.6" y="59.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><ellipse cx="607" cy="92" rx="42" ry="30" fill="#7C5AC2" fill-opacity="0.16" stroke="#7C5AC2" stroke-width="1.1"/><path d="M583.0 92.0L613.0 92.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="583.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><circle cx="613.0" cy="92.0" r="10.0" fill="#EDE4FB" stroke="#7C5AC2" stroke-width="1.1"/><text x="641.0" y="59.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="567.6" y="59.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="550.0" y="176.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">3. le voisin penche aussi</text><path d="M498.0 142.0L525.3 142.0" stroke="#047857" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M532.0 142.0L523.6 146.2L523.6 137.8Z" fill="#047857"/><path d="M600.0 142.0L572.7 142.0" stroke="#047857" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M566.0 142.0L574.4 137.8L574.4 146.2Z" fill="#047857"/></svg>
<p>L'instant d'après, tout a changé de sens, mais ensemble&nbsp;: un côté $\delta+$ fait toujours face à un côté $\delta-$. L'attraction, elle, demeure.</p>
</div>
</details>

<div class="nt-lab" id="lab-london">
<p class="nt-tag"><i class="fa-solid fa-cloud"></i>Animation</p>
<p class="nt-lab-title">Deux nuages qui fluctuent</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>La colonne des halogènes</p>
<p>De haut en bas, les nuages grossissent, et l'attraction augmente. Elle se lit sur les changements d'état&nbsp;:</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 620 300" role="img" aria-label="Domaines solide, liquide et gazeux du difluor, du dichlore, du dibrome et du diiode : à 20 °C, gaz, gaz, liquide et solide" font-family="system-ui, sans-serif"><rect x="86" y="231.0" width="64" height="15.0" fill="#E2E8F0"/><rect x="86" y="215.0" width="64" height="16.0" fill="#93C5F1"/><rect x="86" y="11.0" width="64" height="204.0" fill="#F3F8FD"/><text x="118.0" y="272.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">F₂</text><text x="118.0" y="292.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">petite</text><rect x="190" y="171.5" width="64" height="74.5" fill="#E2E8F0"/><rect x="190" y="138.0" width="64" height="33.5" fill="#93C5F1"/><rect x="190" y="11.0" width="64" height="127.0" fill="#F3F8FD"/><text x="222.0" y="272.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">Cl₂</text><text x="222.0" y="292.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400"></text><rect x="294" y="124.5" width="64" height="121.5" fill="#E2E8F0"/><rect x="294" y="91.5" width="64" height="33.0" fill="#93C5F1"/><rect x="294" y="11.0" width="64" height="80.5" fill="#F3F8FD"/><text x="326.0" y="272.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">Br₂</text><text x="326.0" y="292.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400"></text><rect x="398" y="64.0" width="64" height="182.0" fill="#E2E8F0"/><rect x="398" y="29.0" width="64" height="35.0" fill="#93C5F1"/><rect x="398" y="11.0" width="64" height="18.0" fill="#F3F8FD"/><text x="430.0" y="272.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">I₂</text><text x="430.0" y="292.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">grosse</text><path d="M70.0 111.0L478.0 111.0" stroke="#E11D48" stroke-width="1.6900000000000002" stroke-linecap="round" fill="none" stroke-dasharray="6 7"/><text x="64.0" y="116.0" font-size="14" fill="#E11D48" text-anchor="end" font-weight="600">20 °C</text><rect x="87" y="99.0" width="62" height="24" rx="12" fill="#E11D48"/><text x="118.0" y="116.0" font-size="14" fill="#fff" text-anchor="middle" font-weight="600">gaz</text><rect x="191" y="99.0" width="62" height="24" rx="12" fill="#E11D48"/><text x="222.0" y="116.0" font-size="14" fill="#fff" text-anchor="middle" font-weight="600">gaz</text><rect x="295" y="99.0" width="62" height="24" rx="12" fill="#E11D48"/><text x="326.0" y="116.0" font-size="14" fill="#fff" text-anchor="middle" font-weight="600">liquide</text><rect x="399" y="99.0" width="62" height="24" rx="12" fill="#E11D48"/><text x="430.0" y="116.0" font-size="14" fill="#fff" text-anchor="middle" font-weight="600">solide</text><rect x="506" y="70" width="22" height="22" rx="5" fill="#F3F8FD" stroke="#94A3B8" stroke-width="0.77"/><text x="538.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">gaz</text><rect x="506" y="104" width="22" height="22" rx="5" fill="#93C5F1" stroke="#94A3B8" stroke-width="0.77"/><text x="538.0" y="120.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">liquide</text><rect x="506" y="138" width="22" height="22" rx="5" fill="#E2E8F0" stroke="#94A3B8" stroke-width="0.77"/><text x="538.0" y="154.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">solide</text></svg>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Quand le diiode fond, ses molécules se séparent les unes des autres, mais aucune ne se casse. La liaison covalente $\ce{I-I}$ est bien plus forte que l'attraction entre deux molécules $\ce{I2}$.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Le gecko au plafond</p>
<p>Le gecko marche au plafond, même sur du verre parfaitement propre. Ses doigts ne portent ni ventouse ni colle. Comment tient-il&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Des milliards de contacts</span></summary>
<div class="nt-d-body">
<p>Ses doigts sont couverts de poils microscopiques, eux-mêmes divisés en centaines de lamelles larges d'environ $\pu{0,2 μm}$. Ces lamelles épousent si bien la surface que leurs molécules touchent presque celles du plafond. Chaque attraction de Van der Waals est minuscule, mais il y en a des milliards.</p>
<p>Pour se décrocher, le gecko incline ses poils et les détache rangée après rangée, comme on décolle un ruban adhésif.</p>
</div>
</details>

### Le pont hydrogène {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un <span class="imp nt-hole">pont hydrogène</span> (ou <i>liaison hydrogène</i>) est une attraction entre&nbsp;:</p>
<ul class="nt-facts">
<li>un atome d'<b>hydrogène</b> lié à un atome très électronégatif&nbsp;: <span class="imp nt-hole">N, O ou F</span>&nbsp;;</li>
<li>un <b>doublet non liant</b> porté par un autre atome N, O ou F.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 196" role="img" aria-label="Pont hydrogène entre deux molécules d’eau : un hydrogène δ+ lié à un oxygène, face à un doublet non liant d’un autre oxygène" font-family="system-ui, sans-serif"><path d="M150.0 92.0L246.0 92.0" stroke="#C27A0E" stroke-width="2.8600000000000003" stroke-linecap="round" fill="none"/><path d="M150.0 92.0L96.0 150.0" stroke="#C27A0E" stroke-width="2.8600000000000003" stroke-linecap="round" fill="none"/><path d="M390.0 92.0L454.0 40.0" stroke="#C27A0E" stroke-width="2.8600000000000003" stroke-linecap="round" fill="none"/><path d="M390.0 92.0L454.0 144.0" stroke="#C27A0E" stroke-width="2.8600000000000003" stroke-linecap="round" fill="none"/><path d="M268.0 92.0L352.0 92.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M359.0 79.0L359.0 105.0" stroke="#1F78C8" stroke-width="2.8600000000000003" stroke-linecap="round" fill="none"/><circle cx="150.0" cy="92.0" r="24.0" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="150.0" y="100.2" font-size="22.8" fill="#A32626" text-anchor="middle" font-weight="400">O</text><circle cx="246.0" cy="92.0" r="16.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="246.0" y="97.4" font-size="15.2" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="96.0" cy="150.0" r="16.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="96.0" y="155.4" font-size="15.2" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="390.0" cy="92.0" r="24.0" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="390.0" y="100.2" font-size="22.8" fill="#A32626" text-anchor="middle" font-weight="400">O</text><circle cx="454.0" cy="40.0" r="16.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="454.0" y="45.4" font-size="15.2" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="454.0" cy="144.0" r="16.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="454.0" y="149.4" font-size="15.2" fill="#334155" text-anchor="middle" font-weight="400">H</text><text x="150.0" y="56.0" font-size="19" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="246.0" y="64.0" font-size="19" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="378.0" y="56.0" font-size="19" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="322.0" y="134.0" font-size="15" fill="#C2257A" text-anchor="middle" font-weight="600">pont hydrogène</text><text x="202.0" y="174.0" font-size="14" fill="#C27A0E" text-anchor="middle" font-weight="400">liaison covalente</text><path d="M198.0 158.0L198.0 102.0" stroke="#C27A0E" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="376.0" y="28.0" font-size="14" fill="#1F78C8" text-anchor="middle" font-weight="400">doublet non liant</text><path d="M359.0 36.0L359.0 72.0" stroke="#1F78C8" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="2 5"/></svg>

<svg class="nt-svg nt-svg-m" viewBox="0 0 660 206" role="img" aria-label="Trois molécules de 18 électrons : l’éthane bout à −89 °C, le fluorométhane à −78 °C, le méthanol à 65 °C" font-family="system-ui, sans-serif"><rect x="5" y="6" width="210" height="194" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="110.0" y="44.0" font-size="23" fill="#1E293B" text-anchor="middle" font-weight="600">CH₃–CH₃</text><text x="110.0" y="70.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">éthane</text><text x="110.0" y="98.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="600">apolaire</text><text x="110.0" y="148.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="600">−89 °C</text><text x="110.0" y="182.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">pour bouillir</text><rect x="225" y="6" width="210" height="194" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="330.0" y="44.0" font-size="23" fill="#1E293B" text-anchor="middle" font-weight="600">CH₃–F</text><text x="330.0" y="70.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">fluorométhane</text><text x="330.0" y="98.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="600">polaire</text><text x="330.0" y="148.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="600">−78 °C</text><text x="330.0" y="182.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">pour bouillir</text><rect x="445" y="6" width="210" height="194" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="550.0" y="44.0" font-size="23" fill="#1E293B" text-anchor="middle" font-weight="600">CH₃–O–H</text><text x="550.0" y="70.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">méthanol</text><text x="550.0" y="98.0" font-size="14" fill="#C2257A" text-anchor="middle" font-weight="600">polaire, pont hydrogène</text><text x="550.0" y="148.0" font-size="31" fill="#C2257A" text-anchor="middle" font-weight="600">65 °C</text><text x="550.0" y="182.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">pour bouillir</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>Un pont hydrogène est <span class="imp nt-hole">dix à vingt fois</span> moins solide qu'une liaison covalente, mais nettement plus que les autres attractions entre petites molécules.</li>
<li>Chaque molécule d'eau peut en former <span class="imp nt-hole">quatre</span>&nbsp;: deux par ses hydrogènes, deux par ses doublets non liants.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 290" role="img" aria-label="Une molécule d’eau reliée à quatre voisines par des ponts hydrogène" font-family="system-ui, sans-serif"><path d="M311.0 162.2L359.9 194.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="400.3" cy="198.5" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="380.3" cy="229.2" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="378.3" cy="206.0" r="18.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><path d="M249.0 162.2L200.1 194.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="179.7" cy="229.2" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="159.7" cy="198.5" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="181.7" cy="206.0" r="18.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><path d="M298.4 130.0L347.3 98.2" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="358.9" cy="90.7" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="370.7" cy="56.0" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="378.3" cy="78.0" r="18.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><path d="M261.6 130.0L212.7 98.2" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="189.3" cy="56.0" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="201.1" cy="90.7" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="181.7" cy="78.0" r="18.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="298.3" cy="156.3" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="261.7" cy="156.3" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="280.0" cy="142.0" r="18.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Pourquoi l'hydrogène est-il à part&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Il n'a qu'un électron. Lié à un atome très électronégatif, il en est presque dépouillé, et n'a pas de couche interne pour masquer son noyau. Ce noyau presque nu peut s'approcher <b>très près</b> d'un doublet non liant voisin.</p>
<p>Comparons trois molécules de 18 électrons, dont les nuages ont à peu près la même taille&nbsp;: être polaire ne fait gagner qu'une dizaine de degrés à la température d'ébullition, un pont hydrogène en fait gagner plus de cent.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Sans ponts hydrogène, pas d'océans</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-m" viewBox="0 0 620 280" role="img" aria-label="Températures d’ébullition de H₂O, H₂S, H₂Se et H₂Te : l’eau bout près de 180 °C au-dessus de la valeur attendue" font-family="system-ui, sans-serif"><path d="M76.0 22.0L76.0 240.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M76.0 240.0L560.0 240.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M71.0 52.0L76.0 52.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="66.0" y="57.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">100</text><path d="M71.0 144.0L76.0 144.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="66.0" y="149.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">0</text><path d="M71.0 236.0L76.0 236.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="66.0" y="241.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">−100</text><path d="M230 199.2L340 181.7L450 145.8" fill="none" stroke="#64748B" stroke-width="2.2"/><path d="M120.0 216.7L230.0 199.2" stroke="#64748B" stroke-width="1.56" stroke-linecap="round" fill="none" stroke-dasharray="5 7"/><path d="M120.0 208.4L120.0 73.2" stroke="#C2257A" stroke-width="2.08" stroke-linecap="round" fill="none"/><path d="M120.0 64.9L125.2 75.3L114.8 75.3Z" fill="#C2257A"/><circle cx="120" cy="216.7" r="6" fill="#fff" stroke="#64748B" stroke-width="1.56"/><circle cx="120" cy="52.0" r="7" fill="#1F78C8"/><text x="120.0" y="262.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">H₂O</text><circle cx="230" cy="199.2" r="7" fill="#64748B"/><text x="230.0" y="262.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">H₂S</text><circle cx="340" cy="181.7" r="7" fill="#64748B"/><text x="340.0" y="262.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">H₂Se</text><circle cx="450" cy="145.8" r="7" fill="#64748B"/><text x="450.0" y="262.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">H₂Te</text><text x="136.0" y="57.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">100 °C</text><text x="136.0" y="134.8" font-size="15" fill="#C2257A" text-anchor="start" font-weight="600">les ponts hydrogène</text><text x="84.0" y="18.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">température d’ébullition (°C)</text><text x="560.0" y="232.0" font-size="13.5" fill="#64748B" text-anchor="end" font-weight="400">molécules de plus en plus grosses →</text></svg>
<p>Sans eux, l'eau bouillirait vers $\pu{-80 °C}$.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>La glace flotte</p>
<p>Presque tous les solides coulent dans leur propre liquide. Un glaçon, lui, flotte. Pourquoi&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Des hexagones creux</span></summary>
<div class="nt-d-body">
<p>Dans la glace, chaque molécule forme ses quatre ponts hydrogène, dirigés vers les sommets d'un tétraèdre. L'assemblage est régulier, mais plein de vide. À la fusion, une partie des ponts se rompt, et des molécules viennent combler les trous&nbsp;: l'eau liquide est plus <b>dense</b>.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 620 256" role="img" aria-label="Dans la glace, les molécules forment des hexagones creux ; dans l’eau liquide, elles sont plus serrées" font-family="system-ui, sans-serif"><rect x="6" y="6" width="298" height="244" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="316" y="6" width="298" height="244" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M67.0 59.0L96.0 42.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M155.0 144.0L184.0 161.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M125.0 59.0L125.0 93.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M155.0 212.0L184.0 195.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M96.0 42.0L125.0 59.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M244.0 161.0L273.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M214.0 110.0L214.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M66.0 161.0L67.0 195.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M184.0 93.0L214.0 110.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M273.0 110.0L273.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M155.0 42.0L184.0 59.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M184.0 59.0L184.0 93.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M67.0 93.0L96.0 110.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M184.0 161.0L184.0 195.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M37.0 110.0L37.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M184.0 161.0L214.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M125.0 195.0L155.0 212.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M243.0 59.0L243.0 93.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M184.0 195.0L214.0 212.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M214.0 42.0L243.0 59.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M37.0 110.0L67.0 93.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M96.0 110.0L96.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M155.0 110.0L155.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M125.0 59.0L155.0 42.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M67.0 59.0L67.0 93.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M243.0 195.0L244.0 161.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M126.0 161.0L155.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M125.0 93.0L155.0 110.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M184.0 59.0L214.0 42.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M214.0 110.0L243.0 93.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M214.0 212.0L243.0 195.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M125.0 195.0L126.0 161.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M243.0 93.0L273.0 110.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M214.0 144.0L244.0 161.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M66.0 161.0L96.0 144.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M96.0 144.0L126.0 161.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M155.0 110.0L184.0 93.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M96.0 110.0L125.0 93.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M96.0 212.0L125.0 195.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M67.0 195.0L96.0 212.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M37.0 144.0L66.0 161.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="125.0" cy="93.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="96.0" cy="110.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="67.0" cy="93.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="67.0" cy="59.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="96.0" cy="42.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="125.0" cy="59.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="184.0" cy="93.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="155.0" cy="110.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="155.0" cy="42.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="184.0" cy="59.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="243.0" cy="93.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="214.0" cy="110.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="214.0" cy="42.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="243.0" cy="59.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="96.0" cy="144.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="66.0" cy="161.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="37.0" cy="144.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="37.0" cy="110.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="155.0" cy="144.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="126.0" cy="161.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="214.0" cy="144.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="184.0" cy="161.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="273.0" cy="144.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="244.0" cy="161.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="273.0" cy="110.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="125.0" cy="195.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="96.0" cy="212.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="67.0" cy="195.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="184.0" cy="195.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="155.0" cy="212.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="243.0" cy="195.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="214.0" cy="212.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M376.4 205.5L403.2 187.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M376.4 205.5L343.1 204.6" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M361.6 178.5L343.1 204.6" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M361.6 178.5L376.4 205.5" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M581.3 173.9L553.6 187.5" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M420.0 80.3L452.4 82.5" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M420.0 80.3L399.4 104.7" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M584.2 107.3L584.8 74.2" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M524.4 97.9L552.6 86.4" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M555.9 121.3L545.3 148.7" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M526.8 166.5L545.3 148.7" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M526.8 166.5L520.9 198.5" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M475.8 103.3L497.5 78.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M371.1 35.9L346.5 46.7" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M560.1 52.5L587.7 35.8" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M468.6 169.5L496.4 178.8" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M468.6 169.5L480.1 140.5" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M370.3 101.6L399.4 104.7" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="400" cy="52" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="403" cy="187" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="585" cy="142" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="497" cy="78" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="496" cy="179" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="588" cy="36" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="342" cy="97" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="438" cy="128" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="357" cy="150" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="554" cy="187" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="343" cy="205" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="513" cy="131" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="553" cy="86" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="534" cy="41" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="477" cy="34" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="347" cy="47" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="452" cy="82" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="399" cy="105" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="396" cy="151" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="447" cy="197" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="373" cy="72" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="585" cy="74" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="440" cy="48" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="480" cy="141" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="545" cy="149" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="432" cy="160" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="376" cy="205" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="362" cy="179" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="521" cy="199" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="581" cy="174" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="420" cy="80" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="584" cy="107" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="524" cy="98" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="556" cy="121" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="378" cy="130" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="527" cy="167" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="476" cy="103" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="371" cy="36" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="494" cy="205" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="560" cy="52" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="515" cy="60" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="469" cy="169" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="370" cy="102" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="433" cy="100" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="155.0" y="238.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">glace : beaucoup de vide</text><text x="465.0" y="238.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">eau liquide : plus serrée</text></svg>
</div>
</details>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Les barreaux de l'ADN</span></summary>
<div class="nt-d-body">
<p>Les deux brins de l'ADN sont reliés par des ponts hydrogène. Les groupes d'atomes ne se font face correctement que pour deux couples de bases&nbsp;: A avec T, et G avec C.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 640 196" role="img" aria-label="Deux ponts hydrogène entre les bases A et T de l’ADN, trois entre G et C" font-family="system-ui, sans-serif"><rect x="6" y="6" width="310" height="184" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="18" y="26" width="62" height="118" rx="16" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="49.0" y="94.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="600">A</text><rect x="242" y="26" width="62" height="118" rx="16" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="273.0" y="94.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="600">T</text><text x="85.0" y="72.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">N–H</text><text x="237.0" y="72.0" font-size="14.5" fill="#1E293B" text-anchor="end" font-weight="400">O</text><path d="M123.0 67.0L220.0 67.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><text x="85.0" y="108.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">N</text><text x="237.0" y="108.0" font-size="14.5" fill="#1E293B" text-anchor="end" font-weight="400">H–N</text><path d="M102.0 103.0L199.0 103.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><text x="161.0" y="176.0" font-size="15" fill="#C2257A" text-anchor="middle" font-weight="600">2 ponts hydrogène</text><rect x="324" y="6" width="310" height="184" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="336" y="26" width="62" height="118" rx="16" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="367.0" y="94.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="600">G</text><rect x="560" y="26" width="62" height="118" rx="16" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="591.0" y="94.0" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="600">C</text><text x="403.0" y="54.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">O</text><text x="555.0" y="54.0" font-size="14.5" fill="#1E293B" text-anchor="end" font-weight="400">H–N</text><path d="M420.0 49.0L517.0 49.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><text x="403.0" y="90.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">N–H</text><text x="555.0" y="90.0" font-size="14.5" fill="#1E293B" text-anchor="end" font-weight="400">N</text><path d="M441.0 85.0L538.0 85.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><text x="403.0" y="126.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">N–H</text><text x="555.0" y="126.0" font-size="14.5" fill="#1E293B" text-anchor="end" font-weight="400">O</text><path d="M441.0 121.0L538.0 121.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><text x="479.0" y="176.0" font-size="15" fill="#C2257A" text-anchor="middle" font-weight="600">3 ponts hydrogène</text></svg>
<p>Le pont hydrogène a juste la bonne force&nbsp;: assez solide pour maintenir la double hélice, assez faible pour qu'on l'ouvre et qu'on la recopie sans abîmer les brins, dont les liaisons sont covalentes.</p>
</div>
</details>

### Expliquer une cohésion {.nt-h3}

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode</p>
<ol class="nt-steps">
<li><p>Le solide est-il formé d'<b>ions</b>&nbsp;? Sa cohésion est due à l'attraction entre ions de signes opposés.</p></li>
<li><p>Sinon, il est formé de molécules. Il y a toujours des interactions de <b>Van der Waals</b>, d'autant plus fortes que les molécules sont grosses, ou polaires.</p></li>
<li><p>Un hydrogène est-il lié à N, O ou F&nbsp;? Il s'y ajoute des <b>ponts hydrogène</b>.</p></li>
</ol>
</div>

<div class="nt-scroll"><table class="av-t co-t co-lib">
<thead><tr><th>Solide</th><th>Formé de</th><th>Cohésion assurée par</th><th>Fusion</th></tr></thead>
<tbody>
<tr><td>sel $\ce{NaCl}$</td><td>ions</td><td>attraction entre ions</td><td>801&nbsp;°C</td></tr>
<tr><td>sucre $\ce{C12H22O11}$</td><td>molécules polaires, 8&nbsp;groupes $\ce{O-H}$</td><td>ponts hydrogène et Van der Waals</td><td>186&nbsp;°C</td></tr>
<tr><td>naphtalène $\ce{C10H8}$</td><td>molécules apolaires</td><td>Van der Waals</td><td>80&nbsp;°C</td></tr>
</tbody></table></div>

<div class="nt-lab nt-quizlab" id="tr-inter">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Quelle interaction domine&nbsp;?</p>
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

## Dissoudre un solide ionique {.nt-h2}

### L'eau contre le cristal {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La dissolution d'un solide ionique dans l'eau se décrit en trois étapes&nbsp;:</p>
<ol class="nt-steps">
<li><p>la <span class="imp nt-hole">dissociation</span>&nbsp;: les molécules d'eau attirent les ions du bord et les arrachent au cristal&nbsp;;</p></li>
<li><p>la <span class="imp nt-hole">solvatation</span>&nbsp;: chaque ion s'entoure de molécules d'eau, qui l'isolent des autres&nbsp;;</p></li>
<li><p>la <span class="imp nt-hole">dispersion</span>&nbsp;: les ions solvatés se répartissent dans toute la solution.</p></li>
</ol>
<svg class="nt-svg nt-svg-m" viewBox="0 0 680 250" role="img" aria-label="Les trois étapes de la dissolution : dissociation, solvatation, dispersion" font-family="system-ui, sans-serif"><rect x="6" y="6" width="216" height="238" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="114.0" y="230.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">1. dissociation</text><circle cx="40.0" cy="180.0" r="14.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M33.3 180.0L46.7 180.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M40.0 173.3L40.0 186.7" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="40.0" cy="146.0" r="14.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M33.3 146.0L46.7 146.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="40.0" cy="112.0" r="14.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M33.3 112.0L46.7 112.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M40.0 105.3L40.0 118.7" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="74.0" cy="180.0" r="14.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M67.3 180.0L80.7 180.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="74.0" cy="146.0" r="14.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M67.3 146.0L80.7 146.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M74.0 139.3L74.0 152.7" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="74.0" cy="112.0" r="14.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M67.3 112.0L80.7 112.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="108.0" cy="180.0" r="14.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M101.3 180.0L114.7 180.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M108.0 173.3L108.0 186.7" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="108.0" cy="146.0" r="14.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M101.3 146.0L114.7 146.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="108.0" cy="112.0" r="14.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M101.3 112.0L114.7 112.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M108.0 105.3L108.0 118.7" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="142.0" cy="180.0" r="14.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M135.3 180.0L148.7 180.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="142.0" cy="146.0" r="14.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M135.3 146.0L148.7 146.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M142.0 139.3L142.0 152.7" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="176.0" cy="86.0" r="14.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M169.3 86.0L182.7 86.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="204.1" cy="80.6" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="196.1" cy="65.6" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="206.0" cy="70.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="191.7" cy="115.2" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="201.4" cy="101.2" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="202.0" cy="112.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="177.2" cy="56.0" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="160.5" cy="53.1" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="170.0" cy="48.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="170.8" cy="155.7" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="176.7" cy="139.7" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="180.0" cy="150.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="64.7" cy="71.5" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="50.0" cy="80.0" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="54.0" cy="70.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="113.5" cy="67.1" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="96.8" cy="70.0" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="104.0" cy="62.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><rect x="232" y="6" width="216" height="238" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="340.0" y="230.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">2. solvatation</text><circle cx="333.3" cy="66.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="333.3" cy="82.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="327.0" cy="74.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="320.6" cy="104.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="306.7" cy="112.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="310.5" cy="102.6" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="281.3" cy="112.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="267.4" cy="104.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="277.5" cy="102.6" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="254.7" cy="82.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="254.7" cy="66.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="261.0" cy="74.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="267.4" cy="44.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="281.3" cy="36.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="277.5" cy="45.4" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="306.7" cy="36.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="320.6" cy="44.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="310.5" cy="45.4" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="294.0" cy="74.0" r="13" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M288.0 74.0L300.0 74.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M294.0 68.0L294.0 80.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="418.7" cy="156.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="418.7" cy="140.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="425.0" cy="148.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="396.4" cy="178.6" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="410.3" cy="170.6" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="406.5" cy="180.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="365.7" cy="170.6" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="379.6" cy="178.6" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="369.5" cy="180.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="357.3" cy="140.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="357.3" cy="156.0" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="351.0" cy="148.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="379.6" cy="117.4" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="365.7" cy="125.4" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="369.5" cy="116.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="410.3" cy="125.4" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="396.4" cy="117.4" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="406.5" cy="116.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="388.0" cy="148.0" r="15" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M381.1 148.0L394.9 148.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="411.5" cy="44.2" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="403.4" cy="58.1" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="402.0" cy="48.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="265.3" cy="175.4" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="270.8" cy="160.3" r="5.1" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="274.0" cy="170.0" r="8.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><rect x="458" y="6" width="216" height="238" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="566.0" y="230.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">3. dispersion</text><circle cx="527.5" cy="56.2" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="523.7" cy="66.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="521.6" cy="59.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="504.5" cy="79.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="493.6" cy="79.0" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="499.2" cy="75.0" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="475.3" cy="64.7" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="472.3" cy="54.3" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="477.9" cy="58.3" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="480.3" cy="32.5" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="489.3" cy="26.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="487.1" cy="32.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="512.5" cy="27.2" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="521.1" cy="33.9" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="514.2" cy="33.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="500.0" cy="52.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M495.9 52.0L504.1 52.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M500.0 47.9L500.0 56.1" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="603.6" cy="76.2" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="607.4" cy="66.0" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="609.5" cy="72.6" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="579.8" cy="84.5" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="590.7" cy="84.9" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="585.1" cy="89.0" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="564.6" cy="64.5" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="567.6" cy="74.9" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="562.0" cy="70.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="578.9" cy="43.8" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="569.9" cy="49.8" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="572.0" cy="43.3" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="603.1" cy="51.0" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="594.5" cy="44.3" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="601.4" cy="44.3" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="586.0" cy="64.0" r="10.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M581.2 64.0L590.8 64.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="665.5" cy="134.2" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="661.7" cy="144.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="659.6" cy="137.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="642.5" cy="157.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="631.6" cy="157.0" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="637.2" cy="153.0" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="613.3" cy="142.7" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="610.3" cy="132.3" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="615.9" cy="136.3" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="618.3" cy="110.5" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="627.3" cy="104.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="625.1" cy="110.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="650.5" cy="105.2" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="659.1" cy="111.9" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="652.2" cy="111.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="638.0" cy="130.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M633.9 130.0L642.1 130.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M638.0 125.9L638.0 134.1" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="549.6" cy="144.2" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="553.4" cy="134.0" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="555.5" cy="140.6" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="525.8" cy="152.5" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="536.7" cy="152.9" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="531.1" cy="157.0" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="510.6" cy="132.5" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="513.6" cy="142.9" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="508.0" cy="138.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="524.9" cy="111.8" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="515.9" cy="117.8" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="518.0" cy="111.3" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="549.1" cy="119.0" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="540.5" cy="112.3" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="547.4" cy="112.3" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="532.0" cy="132.0" r="10.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M527.2 132.0L536.8 132.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="611.5" cy="180.2" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="607.7" cy="190.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="605.6" cy="183.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="588.5" cy="203.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="577.6" cy="203.0" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="583.2" cy="199.0" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="559.3" cy="188.7" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="556.3" cy="178.3" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="561.9" cy="182.3" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="564.3" cy="156.5" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="573.3" cy="150.4" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="571.1" cy="156.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="596.5" cy="151.2" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="605.1" cy="157.9" r="3.5" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="598.2" cy="157.9" r="5.5" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="584.0" cy="176.0" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M579.9 176.0L588.1 176.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M584.0 171.9L584.0 180.1" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/></svg>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 600 236" role="img" aria-label="Les molécules d’eau tournent leur oxygène vers un cation, leurs hydrogènes vers un anion" font-family="system-ui, sans-serif"><rect x="6" y="6" width="292" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><circle cx="213.7" cy="85.6" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="213.7" cy="110.4" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="204.0" cy="98.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="193.6" cy="145.2" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="172.1" cy="157.6" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="178.0" cy="143.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="131.9" cy="157.6" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="110.4" cy="145.2" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="126.0" cy="143.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="90.3" cy="110.4" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="90.3" cy="85.6" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="100.0" cy="98.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="110.4" cy="50.8" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="131.9" cy="38.4" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="126.0" cy="53.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="172.1" cy="38.4" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="193.6" cy="50.8" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="178.0" cy="53.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="152.0" cy="98.0" r="21" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M142.3 98.0L161.7 98.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M152.0 88.3L152.0 107.7" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><text x="252.0" y="36.0" font-size="20" fill="#D63B3B" text-anchor="middle" font-weight="600">Na⁺</text><text x="152.0" y="214.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">l’oxygène, δ−, vers le cation</text><rect x="302" y="6" width="292" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><circle cx="498.3" cy="110.4" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="498.3" cy="85.6" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="508.0" cy="98.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="462.4" cy="147.8" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="483.9" cy="135.4" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="478.0" cy="150.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="412.1" cy="135.4" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="433.6" cy="147.8" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="418.0" cy="150.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="397.7" cy="85.6" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="397.7" cy="110.4" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="388.0" cy="98.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="433.6" cy="48.2" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="412.1" cy="60.6" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="418.0" cy="46.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="483.9" cy="60.6" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="462.4" cy="48.2" r="7.9" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="478.0" cy="46.0" r="12.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="448.0" cy="98.0" r="25" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M436.5 98.0L459.5 98.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><text x="548.0" y="36.0" font-size="20" fill="#1F78C8" text-anchor="middle" font-weight="600">Cl⁻</text><text x="448.0" y="214.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">les hydrogènes, δ+, vers l’anion</text></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Comment l'eau remplace-t-elle une flamme&nbsp;?</span></summary>
<div class="nt-d-body">
<p>La molécule d'eau est polaire. Son oxygène porte une charge partielle $\delta-$, ses hydrogènes une charge partielle $\delta+$. Elle présente donc à chaque ion le côté qui l'attire.</p>
</div>
</details>

<div class="nt-lab" id="lab-dissoudre">
<p class="nt-tag"><i class="fa-solid fa-droplet"></i>Animation</p>
<p class="nt-lab-title">Dissoudre un cristal</p>
<div class="le-w"></div>
<div class="nt-cle"><i class="fa-solid fa-lightbulb"></i><div><b>L'eau tourne son oxygène vers les ions Na⁺, ses hydrogènes vers les ions Cl⁻.</b> Chaque ion attire le côté de charge opposée.</div></div>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarque</p>
<p>Quand le solvant est l'eau, on dit aussi que les ions sont <b>hydratés</b>, et on le signale par la notation (aq), pour <i>aqueux</i>.</p>
</div>

### Écrire l'équation {.nt-h3}

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode</p>
<ol class="nt-steps">
<li><p>Identifier le <b>cation</b> et l'<b>anion</b>, avec leurs charges.</p></li>
<li><p>Écrire le solide, suivi de (s), puis les ions séparés, suivis de (aq).</p></li>
<li><p>Ajuster les nombres d'ions pour conserver les <b>éléments</b>.</p></li>
<li><p>Vérifier que la somme des <b>charges</b> est nulle à droite, comme à gauche.</p></li>
</ol>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Le chlorure de calcium</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 620 176" role="img" aria-label="Un motif CaCl₂ donne un ion Ca²⁺ et deux ions Cl⁻ : la charge totale reste nulle" font-family="system-ui, sans-serif"><circle cx="66.0" cy="70.0" r="21" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M56.3 70.0L75.7 70.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="108.0" cy="70.0" r="17" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M100.2 70.0L115.8 70.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M108.0 62.2L108.0 77.8" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="150.0" cy="70.0" r="21" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M140.3 70.0L159.7 70.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M206.0 70.0L254.2 70.0" stroke="#94A3B8" stroke-width="1.8199999999999998" stroke-linecap="round" fill="none"/><path d="M262.0 70.0L252.3 74.9L252.3 65.1Z" fill="#94A3B8"/><circle cx="326.0" cy="70.0" r="17" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><path d="M318.2 70.0L333.8 70.0" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><path d="M326.0 62.2L326.0 77.8" stroke="#D63B3B" stroke-width="1.56" stroke-linecap="round" fill="none"/><text x="366.0" y="78.0" font-size="24" fill="#64748B" text-anchor="middle" font-weight="400">+</text><circle cx="410.0" cy="70.0" r="21" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M400.3 70.0L419.7 70.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><circle cx="468.0" cy="70.0" r="21" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M458.3 70.0L477.7 70.0" stroke="#1F78C8" stroke-width="1.56" stroke-linecap="round" fill="none"/><text x="326.0" y="42.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">2+</text><text x="410.0" y="38.0" font-size="19" fill="#1F78C8" text-anchor="middle" font-weight="600">−</text><text x="468.0" y="38.0" font-size="19" fill="#1F78C8" text-anchor="middle" font-weight="600">−</text><text x="108.0" y="126.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">CaCl₂ (s)</text><text x="326.0" y="126.0" font-size="18" fill="#D63B3B" text-anchor="middle" font-weight="600">Ca²⁺ (aq)</text><text x="440.0" y="126.0" font-size="18" fill="#1F78C8" text-anchor="middle" font-weight="600">2 Cl⁻ (aq)</text><text x="108.0" y="160.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">charge : 0</text><text x="390.0" y="160.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">charge : +2 − 1 − 1 = 0</text></svg>
<p class="nt-center">$\ce{CaCl2(s) -> {Ca}^2+(aq) + 2 {Cl}-(aq)}$</p>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Les ions chlorure restent séparés&nbsp;: on écrit $\ce{2 Cl-}$, et non $\ce{Cl2^2-}$. En revanche, un ion polyatomique comme $\ce{SO4^2-}$ ne se casse pas&nbsp;: ses atomes sont liés par des liaisons covalentes.</p>
</div>

### Calculer les concentrations {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La concentration d'un ion est égale à la concentration en soluté apporté, multipliée par le <span class="imp nt-hole">nombre stœchiométrique</span> de cet ion dans l'équation de dissolution.</p>
</div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Exemple du chlorure de calcium $\ce{CaCl2}$</p>
<p class="nt-f-math">$$[\ce{{Ca}^2+}] = C \qquad [\ce{{Cl}-}] = 2\,C \qquad C = \frac{n}{V}$$</p>
<div class="nt-f-units"><span>toutes les concentrations en <b>mol·L<sup>−1</sup></b></span><span>$n$, soluté apporté, en <b>mol</b></span><span>$V$, volume de solution, en <b>L</b></span></div>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-pen-nib"></i>Démonstration</span><span class="nt-sum">Avec un tableau d'avancement</span></summary>
<div class="nt-d-body">
<p>On dissout entièrement une quantité $n$ de chlorure de calcium, et l'on obtient un volume $V$ de solution.</p>
<div class="nt-scroll"><table class="av-t co-t">
<thead><tr><th>Équation</th><th>$\ce{CaCl2(s)}$</th><th>$\ce{->}$</th><th>$\ce{{Ca}^2+(aq)}$</th><th>$+\quad \ce{2 {Cl}-(aq)}$</th></tr></thead>
<tbody>
<tr><th>État initial</th><td>$n$</td><td></td><td>$0$</td><td>$0$</td></tr>
<tr><th>En cours</th><td>$n - x$</td><td></td><td>$x$</td><td>$2x$</td></tr>
<tr><th>État final</th><td>$0$</td><td></td><td>$n$</td><td>$2n$</td></tr>
</tbody></table></div>
<p>Le solide a entièrement disparu&nbsp;: ${x_\text{max} = n}$. En notant $C = \dfrac{n}{V}$ la concentration en <b>soluté apporté</b>&nbsp;:</p>
<p class="nt-center">$[\ce{{Ca}^2+}] = \dfrac{n}{V} = C \qquad\text{et}\qquad [\ce{{Cl}-}] = \dfrac{2n}{V} = 2C$</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-eq">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Équations et concentrations</p>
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

## Solubilité et miscibilité {.nt-h2}

### Qui se mélange avec qui&nbsp;? {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>La <span class="imp nt-hole">solubilité</span> d'une espèce dans un solvant est la masse maximale que l'on peut dissoudre dans un litre de solution. Elle s'exprime en $\pu{g/L}$, et dépend de la température.</li>
<li>Deux liquides sont <span class="imp nt-hole">miscibles</span> s'ils forment un mélange homogène.</li>
</ul>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Une espèce est en général bien soluble dans un solvant dont les molécules ont avec elle des interactions <span class="imp nt-hole">semblables</span> à celles qu'elles ont entre elles.</p>
<ul class="nt-facts">
<li>Les espèces <b>ioniques</b>, ou capables de former des <b>ponts hydrogène</b>, sont plutôt solubles dans l'<b class="co-e">eau</b>.</li>
<li>Les espèces <b>apolaires</b> sont plutôt solubles dans un solvant <b class="co-h">apolaire</b>, comme l'hexane ou le cyclohexane.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 680 250" role="img" aria-label="Eau et hexane : l’eau garde ses ponts hydrogène ; eau et éthanol : ponts hydrogène mixtes ; hexane et diiode : interactions de Van der Waals" font-family="system-ui, sans-serif"><rect x="6" y="6" width="216" height="238" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="114.0" y="34.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">eau + hexane</text><text x="114.0" y="230.0" font-size="16" fill="#E11D48" text-anchor="middle" font-weight="600">non miscibles</text><rect x="232" y="6" width="216" height="238" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="340.0" y="34.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">eau + éthanol</text><text x="340.0" y="230.0" font-size="16" fill="#047857" text-anchor="middle" font-weight="600">miscibles</text><rect x="458" y="6" width="216" height="238" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="566.0" y="34.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">hexane + diiode</text><text x="566.0" y="230.0" font-size="16" fill="#047857" text-anchor="middle" font-weight="600">soluble</text><path d="M30.0 55.5L41.0 64.5L52.0 55.5L63.0 64.5L74.0 55.5L85.0 64.5L96.0 55.5L107.0 64.5L118.0 55.5L129.0 64.5L140.0 55.5L151.0 64.5L162.0 55.5L173.0 64.5L184.0 55.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M48.0 74.5L59.0 83.5L70.0 74.5L81.0 83.5L92.0 74.5L103.0 83.5L114.0 74.5L125.0 83.5L136.0 74.5L147.0 83.5L158.0 74.5L169.0 83.5L180.0 74.5L191.0 83.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M30.0 93.5L41.0 102.5L52.0 93.5L63.0 102.5L74.0 93.5L85.0 102.5L96.0 93.5L107.0 102.5L118.0 93.5L129.0 102.5L140.0 93.5L151.0 102.5L162.0 93.5L173.0 102.5L184.0 93.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M48.0 112.5L59.0 121.5L70.0 112.5L81.0 121.5L92.0 112.5L103.0 121.5L114.0 112.5L125.0 121.5L136.0 112.5L147.0 121.5L158.0 112.5L169.0 121.5L180.0 112.5L191.0 121.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M42.0 152.0L90.0 166.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M90.0 166.0L138.0 150.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M138.0 150.0L186.0 164.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M42.0 152.0L66.0 196.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M66.0 196.0L90.0 166.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M66.0 196.0L118.0 200.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M118.0 200.0L138.0 150.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M118.0 200.0L168.0 198.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M168.0 198.0L186.0 164.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="51.2" cy="146.3" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="45.3" cy="162.3" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="42.0" cy="152.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="95.1" cy="156.5" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="98.0" cy="173.2" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="90.0" cy="166.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="148.0" cy="146.0" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="139.5" cy="160.7" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="138.0" cy="150.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="193.9" cy="171.4" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="176.9" cy="169.9" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="186.0" cy="164.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="62.0" cy="186.0" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="76.7" cy="194.5" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="66.0" cy="196.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="121.3" cy="189.7" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="127.2" cy="205.7" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="118.0" cy="200.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><circle cx="165.8" cy="187.4" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="178.8" cy="198.4" r="5.4" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="168.0" cy="198.0" r="8.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><path d="M250.0 72.0L264.0 84.0L278.0 72.0" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M278.0 84.0L295.0 75.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="298" cy="74" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="311" cy="80" r="6" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><path d="M334.0 116.0L348.0 128.0L362.0 116.0" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M362.0 128.0L379.0 119.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="382" cy="118" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="395" cy="124" r="6" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><path d="M262.0 170.0L276.0 182.0L290.0 170.0" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M290.0 182.0L307.0 173.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="310" cy="172" r="9" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="323" cy="178" r="6" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><path d="M320.0 82.0L354.0 92.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="374.9" cy="84.0" r="6.0" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="371.6" cy="102.6" r="6.0" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="366.0" cy="92.0" r="9.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><path d="M384.0 101.0L384.0 108.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M306.0 166.0L306.0 140.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="295.8" cy="134.4" r="6.0" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="302.3" cy="116.6" r="6.0" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="306.0" cy="128.0" r="9.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><path d="M404.0 128.0L410.0 150.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="423.9" cy="163.7" r="6.0" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="407.5" cy="173.1" r="6.0" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="412.0" cy="162.0" r="9.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><path d="M332.0 180.0L360.0 190.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><circle cx="377.6" cy="183.4" r="6.0" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="380.9" cy="202.0" r="6.0" fill="#fff" stroke="#94A3B8" stroke-width="1.0"/><circle cx="372.0" cy="194.0" r="9.6" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.0"/><path d="M386.0 184.0L402.0 172.0" stroke="#C2257A" stroke-width="2.4699999999999998" stroke-linecap="round" fill="none" stroke-dasharray="1 6"/><path d="M480.0 61.5L491.0 70.5L502.0 61.5L513.0 70.5L524.0 61.5L535.0 70.5L546.0 61.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M588.0 61.5L599.0 70.5L610.0 61.5L621.0 70.5L632.0 61.5L643.0 70.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M496.0 88.5L507.0 97.5L518.0 88.5L529.0 97.5L540.0 88.5L551.0 97.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M600.0 88.5L611.0 97.5L622.0 88.5L633.0 97.5L644.0 88.5L655.0 97.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M480.0 115.5L491.0 124.5L502.0 115.5L513.0 124.5L524.0 115.5L535.0 124.5L546.0 115.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M588.0 115.5L599.0 124.5L610.0 115.5L621.0 124.5L632.0 115.5L643.0 124.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M496.0 142.5L507.0 151.5L518.0 142.5L529.0 151.5L540.0 142.5L551.0 151.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M600.0 142.5L611.0 151.5L622.0 142.5L633.0 151.5L644.0 142.5L655.0 151.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M480.0 169.5L491.0 178.5L502.0 169.5L513.0 178.5L524.0 169.5L535.0 178.5L546.0 169.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M588.0 169.5L599.0 178.5L610.0 169.5L621.0 178.5L632.0 169.5L643.0 178.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M496.0 196.5L507.0 205.5L518.0 196.5L529.0 205.5L540.0 196.5L551.0 205.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M600.0 196.5L611.0 205.5L622.0 196.5L633.0 205.5L644.0 196.5L655.0 205.5" fill="none" stroke="#C27A0E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><rect x="535" y="65" width="66" height="30" rx="15" fill="#7C5AC2" stroke="#7C5AC2" stroke-width="1.1" fill-opacity="0.3"/><text x="568.0" y="86.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">I₂</text><rect x="513" y="119" width="66" height="30" rx="15" fill="#7C5AC2" stroke="#7C5AC2" stroke-width="1.1" fill-opacity="0.3"/><text x="546.0" y="140.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">I₂</text><rect x="551" y="173" width="66" height="30" rx="15" fill="#7C5AC2" stroke="#7C5AC2" stroke-width="1.1" fill-opacity="0.3"/><text x="584.0" y="194.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">I₂</text></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Ce qu'on perd, ce qu'on gagne</span></summary>
<div class="nt-d-body">
<p>Pour se glisser dans un liquide, une molécule doit se faire une place&nbsp;: il faut écarter des molécules qui s'attiraient. En échange, de nouvelles attractions apparaissent. Le mélange se fait bien si le gain compense la perte.</p>
<ul class="nt-facts">
<li>Les molécules d'<b>hexane</b> n'ont que de faibles attractions à offrir. En s'écartant pour elles, l'eau perdrait des ponts hydrogène, sans rien recevoir de comparable&nbsp;: l'hexane reste à part.</li>
<li>L'<b>éthanol</b>, avec son groupe $\ce{O-H}$, rend à l'eau les ponts hydrogène qu'il lui prend&nbsp;: les deux liquides se mélangent en toutes proportions.</li>
<li>Le <b>diiode</b> et l'hexane, tous deux apolaires, n'ont que des interactions de Van der Waals à échanger, et n'y perdent rien.</li>
</ul>
</div>
</details>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Le diiode</p>
<p>Un litre d'eau n'en dissout qu'environ $\pu{0,3 g}$, un litre d'hexane une dizaine de grammes.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-solv">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Dans l'eau ou dans l'hexane&nbsp;?</p>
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
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>L'anis qui se trouble</p>
<p>Une boisson anisée est limpide dans la bouteille. Dès qu'on y ajoute de l'eau, elle devient laiteuse. Son arôme vient de l'<b>anéthol</b>, une molécule très peu soluble dans l'eau et très soluble dans l'éthanol. Que se passe-t-il&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le solvant a changé</span></summary>
<div class="nt-d-body">
<p>Dans la bouteille, le solvant est un <b>mélange</b> d'eau et d'éthanol, assez riche en éthanol pour dissoudre tout l'anéthol. L'eau ajoutée change la composition de ce solvant, et la solubilité de l'anéthol <b>s'effondre</b>. Il se sépare en gouttelettes minuscules, qui diffusent la lumière dans toutes les directions&nbsp;: le liquide paraît blanc.</p>
</div>
</details>

### Faire changer une espèce de solvant {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<span class="imp nt-hole">extraction liquide-liquide</span> consiste à faire passer une espèce dissoute d'un solvant vers un autre, non miscible avec le premier, où elle est plus soluble.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Un bon <b>solvant extracteur</b>&nbsp;:</p>
<ul class="nt-facts">
<li>dissout l'espèce à extraire <span class="imp nt-hole">mieux</span> que le solvant de départ&nbsp;;</li>
<li>n'est <span class="imp nt-hole">pas miscible</span> avec le solvant de départ&nbsp;;</li>
<li>présente le moins de <b>dangers</b> possible, et s'élimine facilement ensuite, par exemple en s'évaporant.</li>
</ul>
<p>Le liquide de plus grande <span class="imp nt-hole">densité</span> se place en dessous.</p>
</div>

<div class="nt-lab" id="lab-ampoule">
<p class="nt-tag"><i class="fa-solid fa-flask"></i>Animation</p>
<p class="nt-lab-title">Agiter, puis laisser reposer</p>
<div class="le-w"></div>
<div class="nt-cle"><i class="fa-solid fa-lightbulb"></i><div><b>Presque tout le diiode passe dans l'hexane.</b> Il y est bien plus soluble que dans l'eau.</div></div>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 276" role="img" aria-label="Extraction liquide-liquide : verser et ajouter le solvant, agiter et dégazer, laisser décanter bouchon ôté, recueillir les deux phases" font-family="system-ui, sans-serif"><rect x="8" y="6" width="180" height="264" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="98.0" y="238.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1. verser</text><text x="98.0" y="258.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">les deux liquides</text><path d="M78 26L91 46H105L118 26" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round"/><g transform="translate(98 58) scale(1.12)"><clipPath id="a3289"><path d="M-7.0 -12.0L-7.0 2.0L-12.8 4.0L-21.6 8.0L-27.2 12.0L-31.3 16.0L-34.5 20.0L-36.9 24.0L-38.8 28.0L-40.2 32.0L-41.2 36.0L-41.8 40.0L-42.0 44.0L-41.8 48.0L-41.1 52.0L-40.0 56.0L-38.4 60.0L-36.4 64.0L-34.1 68.0L-31.4 72.0L-28.4 76.0L-25.2 80.0L-21.7 84.0L-18.1 88.0L-14.4 92.0L-10.8 96.0L-7.2 100.0L-4.0 104.0L-4.0 132.0L4.0 132.0L4.0 104.0L7.2 100.0L10.8 96.0L14.4 92.0L18.1 88.0L21.7 84.0L25.2 80.0L28.4 76.0L31.4 72.0L34.1 68.0L36.4 64.0L38.4 60.0L40.0 56.0L41.1 52.0L41.8 48.0L42.0 44.0L41.8 40.0L41.2 36.0L40.2 32.0L38.8 28.0L36.9 24.0L34.5 20.0L31.3 16.0L27.2 12.0L21.6 8.0L12.8 4.0L7.0 2.0L7.0 -12.0Z"/></clipPath><g clip-path="url(#a3289)"><rect x="-60" y="63.7" width="120" height="72.3" fill="#F3DC8A"/><rect x="-60" y="36.8" width="120" height="26.9" fill="#FBE7BF"/></g><path d="M-7.0 -12.0L-7.0 2.0L-12.8 4.0L-21.6 8.0L-27.2 12.0L-31.3 16.0L-34.5 20.0L-36.9 24.0L-38.8 28.0L-40.2 32.0L-41.2 36.0L-41.8 40.0L-42.0 44.0L-41.8 48.0L-41.1 52.0L-40.0 56.0L-38.4 60.0L-36.4 64.0L-34.1 68.0L-31.4 72.0L-28.4 76.0L-25.2 80.0L-21.7 84.0L-18.1 88.0L-14.4 92.0L-10.8 96.0L-7.2 100.0L-4.0 104.0L-4.0 132.0L4.0 132.0L4.0 104.0L7.2 100.0L10.8 96.0L14.4 92.0L18.1 88.0L21.7 84.0L25.2 80.0L28.4 76.0L31.4 72.0L34.1 68.0L36.4 64.0L38.4 60.0L40.0 56.0L41.1 52.0L41.8 48.0L42.0 44.0L41.8 40.0L41.2 36.0L40.2 32.0L38.8 28.0L36.9 24.0L34.5 20.0L31.3 16.0L27.2 12.0L21.6 8.0L12.8 4.0L7.0 2.0L7.0 -12.0" fill="none" stroke="#94A3B8" stroke-width="1.1700000000000002" stroke-linejoin="round" stroke-linecap="round"/><rect x="-10" y="111" width="20" height="7" rx="2" fill="#E11D48"/></g><rect x="196" y="6" width="180" height="264" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="286.0" y="238.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">2. agiter, dégazer</text><text x="286.0" y="258.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">vers un endroit dégagé</text><g transform="translate(304 116) rotate(152)"><g transform="translate(0 -52) scale(1.05)"><clipPath id="a14616"><path d="M-7.0 -12.0L-7.0 2.0L-12.8 4.0L-21.6 8.0L-27.2 12.0L-31.3 16.0L-34.5 20.0L-36.9 24.0L-38.8 28.0L-40.2 32.0L-41.2 36.0L-41.8 40.0L-42.0 44.0L-41.8 48.0L-41.1 52.0L-40.0 56.0L-38.4 60.0L-36.4 64.0L-34.1 68.0L-31.4 72.0L-28.4 76.0L-25.2 80.0L-21.7 84.0L-18.1 88.0L-14.4 92.0L-10.8 96.0L-7.2 100.0L-4.0 104.0L-4.0 132.0L4.0 132.0L4.0 104.0L7.2 100.0L10.8 96.0L14.4 92.0L18.1 88.0L21.7 84.0L25.2 80.0L28.4 76.0L31.4 72.0L34.1 68.0L36.4 64.0L38.4 60.0L40.0 56.0L41.1 52.0L41.8 48.0L42.0 44.0L41.8 40.0L41.2 36.0L40.2 32.0L38.8 28.0L36.9 24.0L34.5 20.0L31.3 16.0L27.2 12.0L21.6 8.0L12.8 4.0L7.0 2.0L7.0 -12.0Z"/></clipPath><g clip-path="url(#a14616)"><rect x="-60" y="-12.0" width="120" height="41.6" fill="#D9A9DB"/><rect x="-60" y="29.6" width="120" height="34.4" fill="#DCEBF9"/></g><path d="M-7.0 -12.0L-7.0 2.0L-12.8 4.0L-21.6 8.0L-27.2 12.0L-31.3 16.0L-34.5 20.0L-36.9 24.0L-38.8 28.0L-40.2 32.0L-41.2 36.0L-41.8 40.0L-42.0 44.0L-41.8 48.0L-41.1 52.0L-40.0 56.0L-38.4 60.0L-36.4 64.0L-34.1 68.0L-31.4 72.0L-28.4 76.0L-25.2 80.0L-21.7 84.0L-18.1 88.0L-14.4 92.0L-10.8 96.0L-7.2 100.0L-4.0 104.0L-4.0 132.0L4.0 132.0L4.0 104.0L7.2 100.0L10.8 96.0L14.4 92.0L18.1 88.0L21.7 84.0L25.2 80.0L28.4 76.0L31.4 72.0L34.1 68.0L36.4 64.0L38.4 60.0L40.0 56.0L41.1 52.0L41.8 48.0L42.0 44.0L41.8 40.0L41.2 36.0L40.2 32.0L38.8 28.0L36.9 24.0L34.5 20.0L31.3 16.0L27.2 12.0L21.6 8.0L12.8 4.0L7.0 2.0L7.0 -12.0" fill="none" stroke="#94A3B8" stroke-width="1.1700000000000002" stroke-linejoin="round" stroke-linecap="round"/><rect x="-3" y="107" width="6" height="16" rx="2" fill="#E11D48"/><rect x="-10" y="-20" width="20" height="10" rx="3" fill="#64748B"/></g></g><path d="M238 34q-10 -7 -5 -14m-6 24q-14 -2 -17 -10" fill="none" stroke="#64748B" stroke-width="1.3" stroke-linecap="round"/><path d="M220 150A72 72 0 0 0 256 196" fill="none" stroke="#E11D48" stroke-width="1.3"/><path d="M248.0 192.0L256.0 196.0" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M262.0 199.0L252.6 199.0L256.4 191.5Z" fill="#E11D48"/><path d="M222.0 158.0L219.7 149.5" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M218.0 143.0L224.2 150.0L216.1 152.2Z" fill="#E11D48"/><rect x="384" y="6" width="180" height="264" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="474.0" y="238.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">3. laisser décanter</text><text x="474.0" y="258.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">bouchon ôté</text><g transform="translate(474 58) scale(1.12)"><clipPath id="a5425"><path d="M-7.0 -12.0L-7.0 2.0L-12.8 4.0L-21.6 8.0L-27.2 12.0L-31.3 16.0L-34.5 20.0L-36.9 24.0L-38.8 28.0L-40.2 32.0L-41.2 36.0L-41.8 40.0L-42.0 44.0L-41.8 48.0L-41.1 52.0L-40.0 56.0L-38.4 60.0L-36.4 64.0L-34.1 68.0L-31.4 72.0L-28.4 76.0L-25.2 80.0L-21.7 84.0L-18.1 88.0L-14.4 92.0L-10.8 96.0L-7.2 100.0L-4.0 104.0L-4.0 132.0L4.0 132.0L4.0 104.0L7.2 100.0L10.8 96.0L14.4 92.0L18.1 88.0L21.7 84.0L25.2 80.0L28.4 76.0L31.4 72.0L34.1 68.0L36.4 64.0L38.4 60.0L40.0 56.0L41.1 52.0L41.8 48.0L42.0 44.0L41.8 40.0L41.2 36.0L40.2 32.0L38.8 28.0L36.9 24.0L34.5 20.0L31.3 16.0L27.2 12.0L21.6 8.0L12.8 4.0L7.0 2.0L7.0 -12.0Z"/></clipPath><g clip-path="url(#a5425)"><rect x="-60" y="56.0" width="120" height="80.0" fill="#DCEBF9"/><rect x="-60" y="29.1" width="120" height="26.9" fill="#D9A9DB"/></g><path d="M-7.0 -12.0L-7.0 2.0L-12.8 4.0L-21.6 8.0L-27.2 12.0L-31.3 16.0L-34.5 20.0L-36.9 24.0L-38.8 28.0L-40.2 32.0L-41.2 36.0L-41.8 40.0L-42.0 44.0L-41.8 48.0L-41.1 52.0L-40.0 56.0L-38.4 60.0L-36.4 64.0L-34.1 68.0L-31.4 72.0L-28.4 76.0L-25.2 80.0L-21.7 84.0L-18.1 88.0L-14.4 92.0L-10.8 96.0L-7.2 100.0L-4.0 104.0L-4.0 132.0L4.0 132.0L4.0 104.0L7.2 100.0L10.8 96.0L14.4 92.0L18.1 88.0L21.7 84.0L25.2 80.0L28.4 76.0L31.4 72.0L34.1 68.0L36.4 64.0L38.4 60.0L40.0 56.0L41.1 52.0L41.8 48.0L42.0 44.0L41.8 40.0L41.2 36.0L40.2 32.0L38.8 28.0L36.9 24.0L34.5 20.0L31.3 16.0L27.2 12.0L21.6 8.0L12.8 4.0L7.0 2.0L7.0 -12.0" fill="none" stroke="#94A3B8" stroke-width="1.1700000000000002" stroke-linejoin="round" stroke-linecap="round"/><rect x="-10" y="111" width="20" height="7" rx="2" fill="#E11D48"/></g><rect x="572" y="6" width="180" height="264" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="662.0" y="238.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">4. recueillir</text><text x="662.0" y="258.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">une phase, puis l’autre</text><g transform="translate(662 34) scale(1.02)"><clipPath id="a8069"><path d="M-7.0 -12.0L-7.0 2.0L-12.8 4.0L-21.6 8.0L-27.2 12.0L-31.3 16.0L-34.5 20.0L-36.9 24.0L-38.8 28.0L-40.2 32.0L-41.2 36.0L-41.8 40.0L-42.0 44.0L-41.8 48.0L-41.1 52.0L-40.0 56.0L-38.4 60.0L-36.4 64.0L-34.1 68.0L-31.4 72.0L-28.4 76.0L-25.2 80.0L-21.7 84.0L-18.1 88.0L-14.4 92.0L-10.8 96.0L-7.2 100.0L-4.0 104.0L-4.0 132.0L4.0 132.0L4.0 104.0L7.2 100.0L10.8 96.0L14.4 92.0L18.1 88.0L21.7 84.0L25.2 80.0L28.4 76.0L31.4 72.0L34.1 68.0L36.4 64.0L38.4 60.0L40.0 56.0L41.1 52.0L41.8 48.0L42.0 44.0L41.8 40.0L41.2 36.0L40.2 32.0L38.8 28.0L36.9 24.0L34.5 20.0L31.3 16.0L27.2 12.0L21.6 8.0L12.8 4.0L7.0 2.0L7.0 -12.0Z"/></clipPath><g clip-path="url(#a8069)"><rect x="-60" y="94.4" width="120" height="41.6" fill="#DCEBF9"/><rect x="-60" y="46.4" width="120" height="48.0" fill="#D9A9DB"/></g><path d="M-7.0 -12.0L-7.0 2.0L-12.8 4.0L-21.6 8.0L-27.2 12.0L-31.3 16.0L-34.5 20.0L-36.9 24.0L-38.8 28.0L-40.2 32.0L-41.2 36.0L-41.8 40.0L-42.0 44.0L-41.8 48.0L-41.1 52.0L-40.0 56.0L-38.4 60.0L-36.4 64.0L-34.1 68.0L-31.4 72.0L-28.4 76.0L-25.2 80.0L-21.7 84.0L-18.1 88.0L-14.4 92.0L-10.8 96.0L-7.2 100.0L-4.0 104.0L-4.0 132.0L4.0 132.0L4.0 104.0L7.2 100.0L10.8 96.0L14.4 92.0L18.1 88.0L21.7 84.0L25.2 80.0L28.4 76.0L31.4 72.0L34.1 68.0L36.4 64.0L38.4 60.0L40.0 56.0L41.1 52.0L41.8 48.0L42.0 44.0L41.8 40.0L41.2 36.0L40.2 32.0L38.8 28.0L36.9 24.0L34.5 20.0L31.3 16.0L27.2 12.0L21.6 8.0L12.8 4.0L7.0 2.0L7.0 -12.0" fill="none" stroke="#94A3B8" stroke-width="1.1700000000000002" stroke-linejoin="round" stroke-linecap="round"/><rect x="-3" y="107" width="6" height="16" rx="2" fill="#E11D48"/></g><path d="M640 193.6V220H684V193.6Z" fill="#DCEBF9"/><path d="M637 170L640 174V220H684V170" fill="none" stroke="#94A3B8" stroke-width="1.1700000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="662" cy="180" r="3" fill="#1F78C8"/></svg>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: utiliser une ampoule à décanter</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Robinet fermé, verser la solution, puis le solvant extracteur</span>, dans l'ampoule posée sur son support.</p>
<p class="nt-ece">Placer un bécher sous l'ampoule, en cas de fuite. Verser à l'aide d'un entonnoir, sans dépasser les deux tiers de l'ampoule&nbsp;: il faut de la place pour agiter.</p></li>
<li><p><span class="nt-must">Boucher, agiter, et dégazer régulièrement</span>.</p>
<p class="nt-ece">Tenir le bouchon d'une main et le robinet de l'autre. Retourner l'ampoule, puis ouvrir aussitôt le robinet, pointe vers le fond de la hotte, loin de soi et des autres. Refermer, agiter, et recommencer jusqu'à ce qu'aucun gaz ne sorte plus. Une agitation trop vive forme une émulsion, longue à disparaître.</p></li>
<li><p><span class="nt-must">Laisser décanter, bouchon ôté</span>, jusqu'à ce que les deux phases soient bien séparées.</p>
<p class="nt-ece">Reposer l'ampoule sur son support. En cas de doute sur la phase aqueuse, ajouter quelques gouttes d'eau, et regarder dans quelle phase elles se fondent.</p></li>
<li><p><span class="nt-must">Recueillir la phase inférieure par le robinet, puis la phase supérieure dans un autre bécher</span>.</p>
<p class="nt-ece">Ralentir l'écoulement quand la surface de séparation descend, et fermer dès qu'elle atteint le robinet. Vider la phase supérieure par le haut&nbsp;: elle ne passe pas par le robinet, encore mouillé de l'autre phase. Étiqueter les béchers, et ne rien jeter avant la fin.</p></li>
</ol>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Le geste expliqué</span><span class="nt-sum">Pourquoi dégazer, pourquoi déboucher</span></summary>
<div class="nt-d-body">
<p>L'agitation fait évaporer un peu de solvant&nbsp;: la pression monte dans l'ampoule, et pourrait chasser le bouchon. On l'évacue en ouvrant le robinet, tourné vers le haut.</p>
<p>À l'inverse, si l'ampoule reste bouchée pendant qu'on la vide, l'air ne peut pas remplacer le liquide qui s'écoule. La pression baisse au-dessus du liquide, et l'écoulement s'arrête.</p>
</div>
</details>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Deux petites extractions valent mieux qu'une grande</span></summary>
<div class="nt-d-body">
<p>À l'équilibre, une espèce est quatre fois plus concentrée dans le solvant extracteur que dans l'eau. On dispose d'autant de solvant que d'eau.</p>
<ul class="nt-facts">
<li><b>En une fois.</b> Sur 5&nbsp;parts, 4&nbsp;passent dans le solvant&nbsp;: il en reste $\dfrac{1}{5} = 20\ \%$ dans l'eau.</li>
<li><b>En deux fois</b>, avec la moitié du solvant à chaque fois. Le volume étant moitié moindre, 2&nbsp;parts passent pour 1&nbsp;qui reste&nbsp;: il en reste $\dfrac{1}{3}$, puis le tiers de ce tiers, soit $\dfrac{1}{9} \approx 11\ \%$.</li>
</ul>
<p>Avec la même quantité de solvant, on extrait davantage.</p>
</div>
</details>

## Les savons {.nt-h2}

### Une tête et une queue {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li><b class="co-e">Hydrophile</b>&nbsp;: qui a de l'affinité pour l'eau. Contraire&nbsp;: <span class="imp nt-hole">hydrophobe</span>.</li>
<li><b class="co-h">Lipophile</b>&nbsp;: qui a de l'affinité pour les graisses. Contraire&nbsp;: <span class="imp nt-hole">lipophobe</span>.</li>
<li><b>Amphiphile</b>&nbsp;: qui possède à la fois une partie <span class="imp nt-hole">hydrophile</span> et une partie <span class="imp nt-hole">lipophile</span>.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 660 206" role="img" aria-label="Ion stéarate : une longue chaîne carbonée apolaire et une tête chargée" font-family="system-ui, sans-serif"><rect x="22" y="42" width="446" height="64" rx="32" fill="#FBE7BF" fill-opacity="0.6"/><rect x="480" y="26" width="136" height="98" rx="34" fill="#DCEBF9" fill-opacity="0.8"/><path d="M48.0 66.0L74.0 82.0L100.0 66.0L126.0 82.0L152.0 66.0L178.0 82.0L204.0 66.0L230.0 82.0L256.0 66.0L282.0 82.0L308.0 66.0L334.0 82.0L360.0 66.0L386.0 82.0L412.0 66.0L438.0 82.0L464.0 66.0" fill="none" stroke="#C27A0E" stroke-width="2.64" stroke-linejoin="round" stroke-linecap="round"/><path d="M464.0 66.0L506.0 76.0" stroke="#C27A0E" stroke-width="2.64" stroke-linecap="round" fill="none"/><text x="520.0" y="85.0" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><path d="M530.0 68.0L552.0 50.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M526.0 64.0L548.0 46.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M533.0 83.0L554.0 98.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="566.0" y="50.0" font-size="24" fill="#D63B3B" text-anchor="middle" font-weight="400">O</text><text x="568.0" y="114.0" font-size="24" fill="#D63B3B" text-anchor="middle" font-weight="400">O</text><circle cx="590.0" cy="92.0" r="8" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M586.0 92.0L594.0 92.0" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="245.0" y="140.0" font-size="15" fill="#8A5E00" text-anchor="middle" font-weight="600">queue : chaîne carbonée, apolaire</text><text x="245.0" y="166.0" font-size="15" fill="#8A5E00" text-anchor="middle" font-weight="400">lipophile et hydrophobe</text><text x="548.0" y="150.0" font-size="15" fill="#17609F" text-anchor="middle" font-weight="600">tête : chargée</text><text x="548.0" y="176.0" font-size="15" fill="#17609F" text-anchor="middle" font-weight="400">hydrophile et lipophobe</text></svg>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>L'ion stéarate</p>
<p>Un savon contient des ions <b>carboxylate</b> à longue chaîne, accompagnés d'ions $\ce{Na+}$ ou $\ce{K+}$&nbsp;:</p>
<p class="nt-center co-f"><b class="co-h">CH<sub>3</sub>–(CH<sub>2</sub>)<sub>16</sub></b>–<b class="co-e">COO<sup>−</sup></b></p>
<p>La tête porte une charge&nbsp;: l'eau la solvate comme n'importe quel ion. La queue est faite de C et de H, dont les liaisons sont presque apolaires&nbsp;: l'eau la tolère mal.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Deux façons de mettre les queues à l'abri</p>
<ul class="nt-facts">
<li>À la <span class="imp nt-hole">surface</span>, les têtes trempent et les queues dépassent dans l'air.</li>
<li>Au cœur de l'eau, les ions se regroupent en <span class="imp nt-hole">micelles</span>, queues à l'intérieur et têtes à l'extérieur.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 620 246" role="img" aria-label="À gauche, un film d’ions à la surface de l’eau, queues dans l’air ; à droite, une micelle, queues à l’intérieur" font-family="system-ui, sans-serif"><rect x="6" y="6" width="298" height="234" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="316" y="6" width="298" height="234" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M6 104H304V226a14 14 0 0 1 -14 14H20a14 14 0 0 1 -14 -14Z" fill="#E8F1FB"/><path d="M8.0 104.0L302.0 104.0" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><rect x="316" y="6" width="298" height="234" rx="14" fill="#E8F1FB"/><path d="M24.8 102.8L29.4 94.7L23.5 87.6L28.0 79.6L22.2 72.5L26.7 64.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="28.0" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M45.7 102.3L51.7 95.2L47.3 87.1L53.2 80.1L48.9 72.0L54.8 65.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="47.6" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M64.0 102.8L68.6 94.7L62.7 87.6L67.2 79.6L61.4 72.5L65.9 64.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="67.2" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M84.9 102.3L90.9 95.2L86.5 87.1L92.4 80.1L88.1 72.0L94.0 65.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="86.8" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M103.2 102.8L107.8 94.7L101.9 87.6L106.4 79.6L100.6 72.5L105.1 64.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="106.4" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M124.1 102.3L130.1 95.2L125.7 87.1L131.6 80.1L127.3 72.0L133.2 65.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="126.0" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M142.4 102.8L147.0 94.7L141.1 87.6L145.6 79.6L139.8 72.5L144.3 64.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="145.6" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M163.3 102.3L169.3 95.2L164.9 87.1L170.8 80.1L166.5 72.0L172.4 65.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="165.2" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M181.6 102.8L186.2 94.7L180.3 87.6L184.8 79.6L179.0 72.5L183.5 64.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="184.8" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M202.5 102.3L208.5 95.2L204.1 87.1L210.0 80.1L205.7 72.0L211.6 65.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="204.4" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M220.8 102.8L225.4 94.7L219.5 87.6L224.0 79.6L218.2 72.5L222.7 64.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="224.0" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M241.7 102.3L247.7 95.2L243.3 87.1L249.2 80.1L244.9 72.0L250.8 65.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="243.6" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M260.0 102.8L264.6 94.7L258.7 87.6L263.2 79.6L257.4 72.5L261.9 64.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="263.2" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M280.9 102.3L286.9 95.2L282.5 87.1L288.4 80.1L284.1 72.0L290.0 65.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="282.8" cy="109.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M516.5 108.6L508.5 103.4L500.5 108.6L492.5 103.4L484.5 108.6L476.5 103.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="523.0" cy="106.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M511.6 128.1L506.2 120.2L496.8 122.0L491.4 114.1L482.0 115.9L476.6 108.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="518.6" cy="128.2" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M499.6 144.3L497.6 134.9L488.3 132.9L486.3 123.6L477.0 121.6L475.0 112.3" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="506.0" cy="147.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M482.3 154.6L484.0 145.2L476.2 139.8L477.9 130.4L470.1 125.0L471.8 115.6" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="487.2" cy="159.6" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M462.4 157.5L467.6 149.5L462.4 141.5L467.6 133.5L462.4 125.5L467.6 117.5" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="465.0" cy="164.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M442.9 152.6L450.8 147.2L449.0 137.8L456.9 132.4L455.1 123.0L463.0 117.6" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="442.8" cy="159.6" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M426.7 140.6L436.1 138.6L438.1 129.3L447.4 127.3L449.4 118.0L458.7 116.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="424.0" cy="147.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M416.4 123.3L425.8 125.0L431.2 117.2L440.6 118.9L446.0 111.1L455.4 112.8" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="411.4" cy="128.2" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M413.5 103.4L421.5 108.6L429.5 103.4L437.5 108.6L445.5 103.4L453.5 108.6" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="407.0" cy="106.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M418.4 83.9L423.8 91.8L433.2 90.0L438.6 97.9L448.0 96.1L453.4 104.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="411.4" cy="83.8" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M430.4 67.7L432.4 77.1L441.7 79.1L443.7 88.4L453.0 90.4L455.0 99.7" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="424.0" cy="65.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M447.7 57.4L446.0 66.8L453.8 72.2L452.1 81.6L459.9 87.0L458.2 96.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="442.8" cy="52.4" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M467.6 54.5L462.4 62.5L467.6 70.5L462.4 78.5L467.6 86.5L462.4 94.5" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="465.0" cy="48.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M487.1 59.4L479.2 64.8L481.0 74.2L473.1 79.6L474.9 89.0L467.0 94.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="487.2" cy="52.4" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M503.3 71.4L493.9 73.4L491.9 82.7L482.6 84.7L480.6 94.0L471.3 96.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="506.0" cy="65.0" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M513.6 88.7L504.2 87.0L498.8 94.8L489.4 93.1L484.0 100.9L474.6 99.2" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="518.6" cy="83.8" r="6.5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="60.0" y="42.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">air</text><text x="60.0" y="150.0" font-size="15" fill="#17609F" text-anchor="middle" font-weight="400">eau</text><text x="155.0" y="220.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">film en surface</text><text x="465.0" y="220.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">micelle</text></svg>

### Pourquoi un savon lave {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Les ions carboxylate plantent leur queue <span class="imp nt-hole">lipophile</span> dans la graisse et laissent leur tête <span class="imp nt-hole">hydrophile</span> dans l'eau. La tache, couverte de têtes, se décroche en gouttelettes que l'eau emporte.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 680 226" role="img" aria-label="Le savon et la graisse : les queues se plantent dans la tache, elle s’arrondit, puis se décroche" font-family="system-ui, sans-serif"><rect x="6" y="6" width="216" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="6" y="20" width="216" height="142" fill="#E8F1FB"/><rect x="6" y="162" width="216" height="18" fill="#EFE6DC"/><path d="M43.1 162A77.6 77.6 0 0 1 184.9 162Z" fill="#FBE7BF" stroke="#C27A0E" stroke-width="1.1"/><path d="M46.6 153.1L47.9 159.8L54.3 157.4L55.6 164.1L61.9 161.6L63.3 168.3" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="40.9" cy="152.9" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M54.8 141.8L54.9 148.6L61.6 147.4L61.7 154.2L68.4 153.0L68.5 159.8" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="49.2" cy="140.7" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M64.8 132.2L63.7 138.9L70.5 138.9L69.4 145.6L76.3 145.6L75.2 152.3" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="59.6" cy="130.1" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M76.4 124.5L74.1 130.9L80.9 132.1L78.6 138.5L85.3 139.7L83.1 146.1" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="71.6" cy="121.5" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M89.2 118.9L85.8 124.9L92.2 127.2L88.9 133.1L95.3 135.4L91.9 141.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="85.0" cy="115.2" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M102.7 115.7L98.4 121.0L104.3 124.4L99.9 129.6L105.8 133.1L101.5 138.3" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="99.3" cy="111.3" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M116.6 115.0L111.4 119.4L116.6 123.8L111.4 128.2L116.6 132.6L111.4 137.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="114.0" cy="110.0" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M130.4 116.6L124.5 120.1L128.9 125.3L123.0 128.7L127.3 134.0L121.4 137.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="128.7" cy="111.3" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M143.7 120.7L137.3 123.1L140.7 129.0L134.3 131.3L137.6 137.3L131.2 139.6" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="143.0" cy="115.2" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M156.1 127.1L149.4 128.3L151.6 134.7L144.9 135.9L147.2 142.3L140.5 143.5" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="156.4" cy="121.5" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M167.1 135.6L160.3 135.5L161.4 142.3L154.6 142.2L155.7 148.9L148.9 148.9" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="168.4" cy="130.1" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M176.5 145.9L169.8 144.6L169.7 151.4L163.0 150.2L162.9 157.0L156.2 155.8" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="178.8" cy="140.7" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M184.0 157.6L177.6 155.2L176.3 161.9L169.9 159.5L168.6 166.2L162.2 163.8" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="187.1" cy="152.9" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="114.0" y="206.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">1. les queues s’ancrent</text><rect x="232" y="6" width="216" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="232" y="20" width="216" height="142" fill="#E8F1FB"/><rect x="232" y="162" width="216" height="18" fill="#EFE6DC"/><path d="M307.2 162A41.6 41.6 0 1 1 372.8 162Z" fill="#FBE7BF" stroke="#C27A0E" stroke-width="1.1"/><path d="M298.1 144.2L303.6 148.2L306.6 142.1L312.1 146.0L315.1 139.9L320.7 143.9" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="293.8" cy="147.9" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M297.5 132.3L301.8 137.7L306.3 132.6L310.6 138.0L315.1 132.9L319.3 138.3" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="292.5" cy="134.7" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M300.3 120.8L302.9 127.1L308.7 123.5L311.3 129.8L317.1 126.2L319.6 132.5" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="294.8" cy="121.7" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M306.2 110.4L306.9 117.2L313.5 115.4L314.2 122.1L320.7 120.3L321.5 127.1" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="300.6" cy="109.8" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M314.6 102.1L313.5 108.8L320.3 108.9L319.1 115.6L325.9 115.6L324.8 122.3" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="309.4" cy="100.0" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M325.1 96.5L322.1 102.6L328.6 104.5L325.7 110.6L332.2 112.5L329.3 118.7" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="320.6" cy="92.9" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M336.6 93.9L332.1 99.0L337.9 102.6L333.3 107.7L339.1 111.3L334.6 116.4" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="333.4" cy="89.3" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M348.5 94.6L342.7 98.2L347.3 103.3L341.5 107.0L346.1 112.0L340.3 115.7" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="346.6" cy="89.3" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M359.7 98.6L353.2 100.5L356.1 106.6L349.6 108.5L352.5 114.6L346.0 116.6" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="359.4" cy="92.9" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M369.4 105.5L362.5 105.5L363.7 112.2L356.9 112.2L358.0 118.9L351.2 119.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="370.6" cy="100.0" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M376.8 114.8L370.2 112.9L369.5 119.7L362.9 117.8L362.2 124.6L355.6 122.7" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="379.4" cy="109.8" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M381.3 125.7L375.5 122.1L372.9 128.4L367.1 124.9L364.6 131.2L358.8 127.6" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="385.2" cy="121.7" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M382.6 137.5L378.1 132.5L373.8 137.8L369.3 132.8L365.1 138.1L360.5 133.1" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="387.5" cy="134.7" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M380.7 149.2L377.7 143.1L372.1 147.1L369.1 141.0L363.6 145.0L360.6 138.9" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="386.2" cy="147.9" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="340.0" y="206.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">2. la tache s’arrondit</text><rect x="458" y="6" width="216" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="458" y="20" width="216" height="142" fill="#E8F1FB"/><rect x="458" y="162" width="216" height="18" fill="#EFE6DC"/><circle cx="566" cy="81.3" r="38.7" fill="#FBE7BF" stroke="#C27A0E" stroke-width="1.1"/><path d="M556.2 119.8L562.1 116.5L557.8 111.2L563.7 107.8L559.4 102.5L565.3 99.2" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="557.8" cy="125.2" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M542.9 113.7L549.6 112.7L547.5 106.2L554.3 105.2L552.2 98.7L558.9 97.7" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="542.5" cy="119.3" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M532.8 103.2L539.4 104.7L539.8 97.9L546.4 99.4L546.8 92.6L553.5 94.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="530.3" cy="108.2" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M527.1 89.7L532.8 93.5L535.6 87.3L541.2 91.1L544.1 84.9L549.7 88.7" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="523.0" cy="93.5" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M526.7 75.1L530.6 80.7L535.5 75.9L539.4 81.5L544.3 76.7L548.2 82.3" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="521.5" cy="77.2" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M531.6 61.3L533.3 67.9L539.5 65.2L541.1 71.8L547.4 69.2L549.0 75.8" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="526.0" cy="61.4" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M541.2 50.2L540.3 57.0L547.1 56.7L546.2 63.5L553.0 63.3L552.2 70.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="535.9" cy="48.3" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M554.1 43.4L550.8 49.4L557.3 51.6L554.0 57.6L560.4 59.8L557.2 65.8" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="549.9" cy="39.7" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M568.6 41.6L563.4 46.0L568.6 50.4L563.4 54.8L568.6 59.2L563.4 63.6" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="566.0" cy="36.6" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M582.8 45.3L576.3 47.5L579.6 53.5L573.1 55.7L576.4 61.7L570.0 63.9" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="582.1" cy="39.7" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M594.7 53.7L587.8 53.5L588.7 60.3L581.9 60.0L582.8 66.8L576.0 66.5" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="596.1" cy="48.3" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M602.7 66.0L596.4 63.3L594.8 69.9L588.5 67.2L586.9 73.8L580.7 71.1" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="606.0" cy="61.4" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M605.7 80.2L600.9 75.5L597.0 81.1L592.1 76.3L588.2 81.9L583.4 77.1" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="610.5" cy="77.2" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M603.5 94.7L600.6 88.5L595.0 92.3L592.2 86.1L586.5 89.9L583.7 83.7" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="609.0" cy="93.5" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M596.1 107.3L595.7 100.5L589.1 102.0L588.7 95.2L582.1 96.7L581.7 89.9" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="601.7" cy="108.2" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M584.7 116.4L586.8 109.9L580.0 108.9L582.1 102.5L575.4 101.5L577.5 95.0" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="589.5" cy="119.3" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><path d="M570.7 120.8L575.0 115.5L569.1 112.2L573.4 106.9L567.5 103.5L571.8 98.2" fill="none" stroke="#C27A0E" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/><circle cx="574.2" cy="125.2" r="5" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="566.0" y="206.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">3. elle se décroche</text></svg>
</div>

<div class="nt-lab" id="lab-savon">
<p class="nt-tag"><i class="fa-solid fa-shirt"></i>Animation</p>
<p class="nt-lab-title">Décrocher une tache</p>
<div class="le-w"></div>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Pourquoi les gouttelettes ne se rejoignent-elles pas&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Les têtes, toutes négatives, se <b>repoussent</b>.</p>
</div>
</details>

### D'autres tensioactifs {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Tensioactif</p>
<p>Espèce <span class="imp nt-hole">amphiphile</span> qui se place à la frontière entre deux milieux.</p>
</div>

<div class="nt-scroll"><table class="nt-t"><thead><tr><th>Où&nbsp;?</th><th>Rôle</th><th>Exemples</th></tr></thead><tbody><tr><td><b>détergents</b></td><td>décrocher les graisses</td><td>lessives, liquides vaisselle, shampooings, dentifrices</td></tr><tr><td><b>émulsions</b></td><td>empêcher l'huile et l'eau de se séparer</td><td>lécithine du jaune d'œuf dans la mayonnaise, crèmes cosmétiques, peintures</td></tr><tr><td><b>mousses</b></td><td>tapisser la mince couche d'eau qui entoure chaque bulle</td><td>mousse à raser, mousse des extincteurs</td></tr></tbody></table></div>

## Exercices {.nt-h2}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: une solution verte</p>
<p>On dissout $n = \pu{3,5 mmol}$ de chlorure de cuivre(II) $\ce{CuCl2}$ dans l'eau, pour obtenir $V = \pu{70 mL}$ de solution.</p>
<ol class="le-num">
<li>Écrire l'équation de la dissolution.</li>
<li>Calculer la concentration de chaque ion.</li>
<li>Vérifier que la solution est électriquement neutre.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Deux fois plus d'ions chlorure</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$\ce{CuCl2(s) -> {Cu}^2+(aq) + 2 {Cl}-(aq)}$</li>
<li>$C = \dfrac{n}{V} = \dfrac{\pu{3,5E-3 mol}}{\pu{70E-3 L}} = \pu{5,0E-2 mol/L}$. Donc $[\ce{{Cu}^2+}] = C = \pu{5,0E-2 mol/L}$ et $[\ce{{Cl}-}] = 2C = \pu{1,0E-1 mol/L}$.</li>
<li>Dans un litre, les cations apportent ${2 \times \pu{5,0E-2 mol}}$ de charges positives, et les anions $\pu{1,0E-1 mol}$ de charges négatives. Les deux sont égales.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: l'arôme du clou de girofle</p>
<p>En chauffant des clous de girofle dans l'eau, puis en condensant la vapeur, on obtient de l'eau qui contient un peu d'<b>eugénol</b>, une huile parfumée.</p>
<div class="nt-scroll"><table class="av-t co-t">
<thead><tr><th></th><th>eau</th><th>éthanol</th><th>cyclohexane</th><th>dichlorométhane</th></tr></thead>
<tbody>
<tr><th>Solubilité de l'eugénol</th><td>faible</td><td>grande</td><td>grande</td><td>grande</td></tr>
<tr><th>Miscible avec l'eau</th><td></td><td>oui</td><td>non</td><td>non</td></tr>
<tr><th>Densité</th><td>1,00</td><td>0,79</td><td>0,78</td><td>1,33</td></tr>
<tr><th>Danger particulier</th><td></td><td>inflammable</td><td>inflammable</td><td>cancérogène suspecté</td></tr>
</tbody></table></div>
<ol class="le-num">
<li>Quels solvants permettent une extraction&nbsp;?</li>
<li>Lequel choisir&nbsp;?</li>
<li>Dans l'ampoule à décanter, où se trouve la phase qui contient l'eugénol&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le cyclohexane, au-dessus</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>L'éthanol dissout bien l'eugénol, mais il est miscible avec l'eau&nbsp;: on n'aurait qu'une seule phase. Restent le <b>cyclohexane</b> et le <b>dichlorométhane</b>.</li>
<li>Le <b>cyclohexane</b>, moins dangereux pour la santé. Il est inflammable&nbsp;: on travaille loin de toute flamme.</li>
<li>Sa densité est inférieure à celle de l'eau. La phase organique, qui contient l'eugénol, est <b>au-dessus</b>.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: savon et eau calcaire</p>
<p>Le savon de Marseille contient des ions oléate, de formule semi-développée</p>
<p class="nt-center">CH<sub>3</sub>–(CH<sub>2</sub>)<sub>7</sub>–CH=CH–(CH<sub>2</sub>)<sub>7</sub>–COO<sup>−</sup></p>
<ol class="le-num">
<li>Repérer la partie hydrophile et la partie lipophile. Comment qualifie-t-on cet ion&nbsp;?</li>
<li>Dans une eau calcaire, riche en ions $\ce{Ca^2+}$, il se forme un solide blanc. On note $\ce{R-COO-}$ l'ion oléate. Écrire l'équation de la réaction.</li>
<li>Pourquoi le savon lave-t-il moins bien dans cette eau&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Des ions mis hors jeu</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Le groupe <b class="co-e">–COO<sup>−</sup></b>, chargé, est hydrophile. La longue chaîne <b class="co-h">de C et de H</b> est lipophile. L'ion est <b>amphiphile</b>.</li>
<li>Il faut deux ions oléate pour compenser la charge d'un ion calcium&nbsp;: $\ce{{Ca}^2+(aq) + 2 R-COO^-(aq) -> Ca(R-COO)2(s)}$.</li>
<li>Les ions oléate pris dans le solide ne sont plus dans l'eau&nbsp;: ils ne peuvent ni entourer la graisse, ni la décrocher. Il faut davantage de savon.</li>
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
  /* =================== Cohésion : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Co = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + z + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }
  function signe(T, x, y, r, p, n) { var c = p ? T.plus : T.moins; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + T.fond + '" stroke="' + c + '" stroke-width="' + T.ep + '"/>' + trait(x - r * .5, y, x + r * .5, y, c, T.ep) + (p ? trait(x, y - r * .5, x, y + r * .5, c, T.ep) : '') + (n > 1 ? txt(T, x - r - 7, y + 5, n, 15, c) : ''); }
  function boule(T, x, y, r, e, k) { var a = T.at[e]; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + a[0] + '" stroke="' + a[1] + '" stroke-width="' + T.ep + '"/>' + (k === 0 ? '' : txt(T, x, y + r * .34, (e), f1(r * .95), a[2])); }

  function borne(x) { return Math.max(0, Math.min(1, x)); }
  function doux(x) { x = borne(x); return x * x * (3 - 2 * x); }
  function normale() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.28318 * Math.random()); }
  function actif(el, a, v) { $$(el, '[data-' + a + ']').forEach(function (x) { var on = x.getAttribute('data-' + a) === String(v); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }
  function choixDe(T, a, L) { return '<div class="' + T.seg + '">' + L.map(function (x, i) { return bouton('', 'data-' + a + '="' + i + '"', x); }).join('') + '</div>'; }
  function ion(T, x, y, r, p) { var c = p ? T.plus : T.moins, h = r * .45; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + (p ? T.fplus : T.fmoins) + '" stroke="' + (T.cerne || c) + '" stroke-width="' + T.ep + '"/>' + trait(x - h, y, x + h, y, T.cerne || c, T.eps) + (p ? trait(x, y - h, x, y + h, T.cerne || c, T.eps) : ''); }

  /* ------------------------------------------------------------------ décaler une couche d'un cristal : forces en 1/d² entre les deux moitiés */
  Co.cristal = function (el, T) {
    var N = 8, a = 46, W = 560, H = 290, d = 0, vise = 0, g = 0, der = '', X0 = W / 2 - 3.5 * a - 14;
    el.innerHTML = '<svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cristal ionique dont la moitié supérieure peut glisser sur la moitié inférieure"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>décalage</span><input type="range" min="0" max="1" step=".02" value="0"></label>' + bouton(T.go, 'data-choc', 'Donner un choc') + bouton(T.bt, 'data-raz', 'Remettre') + '</div>';
    var svg = $(el, 'svg'), inp = $(el, 'input'), msg = $(el, '.le-m');
    function force(dx, e) {   /* composante verticale moyenne sur un ion de la moitié haute ; positive : répulsion */
      var F = 0, i, j, r, s, x, y; for (i = 0; i < 2; i++) { for (r = 0; r < 2; r++) { for (s = 0; s < 2; s++) { for (j = -40; j <= 40; j++) { x = j - i - dx; y = 1 + r + s + e; F += ((i + j + r + s + 1) % 2 ? -1 : 1) * y / Math.pow(x * x + y * y, 1.5); } } } } return F / 4;
    }
    var F0 = Math.abs(force(0, 0));
    function dessin() {
      var b = '', i, r, y0 = 145, F = force(d, g * .5), L, x, p, h = g * 24;
      for (r = 0; r < 2; r++) { for (i = 0; i < N; i++) { b += ion(T, X0 + i * a, y0 + a / 2 + r * a + h / 2 + 4, 18, (i + r) % 2 === 0); b += ion(T, X0 + (i + d) * a, y0 - a / 2 - r * a - h / 2 + 4, 18, (i + r) % 2 === 1); } }
      L = Math.min(56, Math.sqrt(Math.abs(F) / F0) * 56); x = W - 46; p = F > 0 ? T.ko : T.ok;
      [-1, 1].forEach(function (s) { var y = y0 + 4 + s * (F > 0 ? 14 : 14 + L), z = y + s * (F > 0 ? L : -L); b += fleche(x, y, x, z, p, T.ep * 2.2); });
      svg.innerHTML = b;
      var m = d < .4 ? 'Face à chaque ion se trouve un ion de signe <b>opposé</b>&nbsp;: les deux moitiés s\u2019<b class="ok">attirent</b>.' : d < .62 ? 'À mi-chemin, attractions et répulsions se compensent&nbsp;: plus rien ne retient les deux moitiés.' : 'Face à chaque ion se trouve un ion de <b>même signe</b>&nbsp;: les deux moitiés se <b class="ko">repoussent</b>, et le cristal se fend net.';
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function pas(dt) {
      var F, v = Math.min(dt, .05), c = Math.abs(vise - d) > .003; d = c ? d + (vise - d > 0 ? 1 : -1) * Math.min(Math.abs(vise - d), v * 1.6) : vise; F = force(d, g);
      var g0 = g; g = Math.max(0, Math.min(1, g + (F > .05 ? 1 : F < -.05 || !vise ? -1 : 0) * v * 1.8)); if (c || g !== g0) { inp.value = d; dessin(); if (T.suite && d > .9) { T.suite(); } return true; } return false;
    }
    inp.addEventListener('input', function () { vise = d = +inp.value; dessin(); if (T.suite && d > .9) { T.suite(); } if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } vise = b.hasAttribute('data-choc') ? 1 : 0; if (T.reveil) { T.reveil(); } });
    dessin(); return { pas: pas };
  };

  /* ------------------------------------------------------------------ deux nuages qui fluctuent : oscillateurs couplés (modèle de London) */
  var HAL = [['F2', 'F', 40, .05, 'difluor', 'gaz', '\u2212220'], ['Cl2', 'Cl', 50, .15, 'dichlore', 'gaz', '\u2212101'], ['Br2', 'Br', 58, .25, 'dibrome', 'liquide', '\u22127'], ['I2', 'I', 68, .36, 'diiode', 'solide', '114']];
  Co.london = function (el, T, debut) {
    var m = debut || 0, pres = true, W = 560, H = 252, w0 = 2.9, ga = 1.5, s0 = .1, P = [[0, 0, 0, 0], [0, 0, 0, 0]], e = 1, f = 0;
    el.innerHTML = choixDe(T, 'm', HAL.map(function (x) { return fh(x[0]); })) + '<svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Nuages électroniques de deux molécules voisines, qui se déforment sans cesse"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-pres', 'Éloigner') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), bp = $(el, '[data-pres]');
    function dessin() {
      var h = HAL[m], r = h[2], b = '', y = 108, D = 2 * r * 1.42 + 14 + e * 110, c = h[3] * (1 - e), A = 2 * 2 * c / (1 - 4 * c * c) + c / (1 - c * c), w = 210 * A / 3.4;
      P.forEach(function (p, k) {
        var x = W / 2 + (k ? .5 : -.5) * D, ox = p[0] * r, oy = p[1] * r, q = Math.hypot(p[0], p[1]), u = q ? p[0] / q : 1, v = q ? p[1] / q : 0, o = borne((q - .04) * 9), R = [r * 1.42, r];
        b += '<ellipse cx="' + f1(x + ox) + '" cy="' + f1(y + oy) + '" rx="' + f1(R[0]) + '" ry="' + f1(R[1]) + '" fill="' + T.nuage + '" fill-opacity="' + T.nua + '" stroke="' + T.nuage + '" stroke-width="' + T.ep + '"/>';
        b += trait(x - r * .5, y, x + r * .5, y, T.tige, T.epd) + boule(T, x - r * .52, y, 15, h[1]) + boule(T, x + r * .52, y, 15, h[1]);
        [[1, '\u03b4\u2212', T.moins], [-1, '\u03b4+', T.plus]].forEach(function (z) { b += txt(T, x + z[0] * u * (R[0] - 13) + (z[0] > 0 ? ox : 0), y + z[0] * v * (R[1] - 12) + 7 + (z[0] > 0 ? oy : 0) - (Math.abs(v) < .5 ? 24 : 0), z[1], 20, z[2], 'middle', ' opacity="' + o.toFixed(2) + '"'); });
      });
      var L = Math.max(-26, Math.min(40, f * 900)) * (1 - e); if (Math.abs(L) > 5) { [-1, 1].forEach(function (s) { var x = W / 2 + s * (D / 2), y2 = y + r + 14; b += fleche(x + (L < 0 ? -s * L : 0) * 0, y2, x - s * L, y2, L > 0 ? T.ok : T.ko, T.ep * 1.9); }); }
      b += txt(T, W / 2 - 112, 236, 'attraction moyenne', 15, T.gris, 'end') + '<rect x="' + (W / 2 - 100) + '" y="223" width="210" height="16" rx="8" fill="' + T.creux + '"/><rect x="' + (W / 2 - 100) + '" y="223" width="' + f1(Math.max(2, w)) + '" height="16" rx="8" fill="' + T.ok + '"/>';
      svg.innerHTML = b;
    }
    function maj() {
      var h = HAL[m]; actif(el, 'm', m); bp.innerHTML = pres ? 'Éloigner' : 'Rapprocher';
      msg.innerHTML = pres ? 'Quand un nuage penche, le voisin penche <b>avec lui</b>&nbsp;: δ+ se retrouve face à δ\u2212. <span class="nb">Le ' + h[4] + ' fond à <b>' + h[6] + '&nbsp;°C</b>&nbsp;:</span> <span class="nb">à 20&nbsp;°C, c\u2019est un <b>' + h[5] + '</b>.</span>' : 'Chaque nuage penche tantôt d\u2019un côté, tantôt de l\u2019autre&nbsp;: en moyenne, la molécule est bien <b>apolaire</b>. Trop éloignées, les deux molécules s\u2019ignorent.';
      if (T.suite) { T.suite(m); }
    }
    function pas(dt) {
      var n = 4, h = Math.min(dt, .05) / n, i, k, F, c = HAL[m][3] * w0 * w0, z = pres ? 0 : 1; e += (z - e) * Math.min(1, dt * 4);
      for (i = 0; i < n; i++) { F = P.map(function (p, j) { var o = P[1 - j], q = c * (1 - e); return [-w0 * w0 * p[0] + 2 * q * o[0], -w0 * w0 * p[1] - q * o[1]]; }); P.forEach(function (p, j) { for (k = 0; k < 2; k++) { p[k + 2] += F[j][k] * h - ga * p[k + 2] * h + s0 * w0 * Math.sqrt(2 * ga * h) * normale(); p[k] = Math.max(-.34, Math.min(.34, p[k] + p[k + 2] * h)); } }); }
      f += (2 * P[0][0] * P[1][0] - P[0][1] * P[1][1] - f) * Math.min(1, dt * 5); dessin(); return true;
    }
    el.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.dataset.m) { m = +b.dataset.m; pres = true; } if (b.hasAttribute('data-pres')) { pres = !pres; } maj(); });
    e = 0; maj(); dessin(); return { pas: pas };
  };

  /* ------------------------------------------------------------------ dissoudre un cristal : molécules d'eau mobiles, orientées par le champ des ions */
  var SEL = [['NaCl', 'Na^+', 'Cl^-', 4, 3, 2], ['CaCl2', 'Ca^2+', 'Cl^-', 8, 2, 3]];
  Co.dissoudre = function (el, T) {
    var W = 600, H = 330, s = 0, eau = true, I, M, t, NW = 64, NH = 24, a = 35, der = '';
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 's', SEL.map(function (x) { return fh(x[0]); })) + choixDe(T, 'v', ['eau', 'hexane']) + '</div><svg class="le-svg co-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cristal ionique entouré de molécules de solvant en mouvement"></svg><p class="le-cpt"></p><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), cpt = $(el, '.le-cpt');
    function raz() {
      var S = SEL[s], i, j, k, n, x, y, ok; I = []; M = []; t = 0; der = '';
      for (j = 0; j < S[4]; j++) { for (i = 0; i < S[3]; i++) { n = S[5]; k = (i + j) % 2 === 0; if (n > 2) { k = (i - j) % 4; if (k < 0 || k > 2) { continue; } k = k === 1; } I.push({ x: W / 2 + (i - (S[3] - 1) / 2) * a, y: H - 26 - j * a, i: i, j: j, p: k, q: k ? n - 1 : -1, r: k ? 13 : 16, l: false }); } }
      for (n = 0; M.length < (eau ? NW : NH) && n < 9000; n++) { x = 24 + Math.random() * (W - 48); y = 20 + Math.random() * (H - 40); ok = I.every(function (o) { return Math.hypot(o.x - x, o.y - y) > (eau ? 34 : 50); }) && M.every(function (o) { return Math.hypot(o.x - x, o.y - y) > (eau ? 24 : 38); }); if (ok) { M.push({ x: x, y: y, o: Math.random() * 6.28 }); } }
      actif(el, 's', s); actif(el, 'v', eau ? 0 : 1); dessin(); maj();
    }
    function vois(o) { return I.filter(function (z) { return !z.l && Math.abs(z.i - o.i) + Math.abs(z.j - o.j) === 1; }).length; }
    function pas1(h) {
      var D = eau ? 150 : 130, rm = eau ? 21 : 37; t += h;
      if (eau) { var L = []; I.forEach(function (o) { o.n = 0; }); M.forEach(function (m) { m.h = null; I.forEach(function (o) { if (o.l) { L.push([Math.hypot(m.x - o.x, m.y - o.y), m, o]); } }); }); L.sort(function (u, v) { return u[0] - v[0]; }).forEach(function (z) { if (!z[1].h && z[2].n < 5) { z[1].h = [z[2]]; z[2].n++; } }); }
      M.forEach(function (m) {
        var fx = 0, fy = 0, ex = 0, ey = 0, pr = null, pd = 1e9; I.forEach(function (o) { var r = Math.hypot(m.x - o.x, m.y - o.y); if (!o.l && r < pd) { pd = r; pr = o; } });
        I.forEach(function (o) {
          var dx = m.x - o.x, dy = m.y - o.y, r = Math.hypot(dx, dy) || 1, c = o.r + (eau ? 13 : 28), k; if (r > 126 && !(m.h && m.h[0] === o)) { return; } dx /= r; dy /= r;
          if (eau) { k = o.q * Math.exp(-r / 45) / (r * r) * 900; ex += k * dx; ey += k * dy; if (o.l ? m.h && m.h[0] === o && r > c : o === pr && r > c && r < c + 95) { k = o.l ? -190 * Math.min(1, (r - c) / 5 + .25) : -80 * (1 - (r - c) / 95); fx += k * dx; fy += k * dy; } else if (o.l && r < c + 20) { fx += 60 * dx; fy += 60 * dy; } }
          if (r < c) { k = (eau ? 40 : 26) * (c - r); fx += k * dx; fy += k * dy; }
        });
        M.forEach(function (n) { if (n === m) { return; } var dx = m.x - n.x, dy = m.y - n.y, r, k; if (dx > rm || dx < -rm || dy > rm || dy < -rm) { return; } r = Math.hypot(dx, dy) || 1; if (r < rm) { k = 13 * (rm - r) / r; fx += k * dx; fy += k * dy; } });
        var v = Math.hypot(fx, fy), z = v > 260 ? 260 / v : 1, q = Math.sqrt(2 * D * h); m.x = Math.max(14, Math.min(W - 14, m.x + fx * z * h + q * normale())); m.y = Math.max(14, Math.min(H - 12, m.y + fy * z * h + q * normale()));
        var E = Math.hypot(ex, ey), d = Math.atan2(ey, ex) - m.o; d = Math.atan2(Math.sin(d), Math.cos(d)); m.o += d * Math.min(1, E * h * 22) + normale() * Math.sqrt(h) * (eau ? 1.1 : .8);
      });
      if (!eau) { return; }
      I.forEach(function (o) {
        if (!o.l) { var n = vois(o), w = M.filter(function (m) { return Math.hypot(m.x - o.x, m.y - o.y) < o.r + 25; }).length, p = t < 1.5 ? 0 : (n <= 1 ? 1.1 : n === 2 ? .5 : n === 3 && w > 2 ? .05 : 0) * (w > 1 ? 1 : w || t > 9 ? .7 : 0); if (Math.random() < p * h) { o.l = true; o.t = t; } return; }
        var fx = 0, fy = 0; I.forEach(function (z) { if (z === o) { return; } var dx = o.x - z.x, dy = o.y - z.y, r = Math.hypot(dx, dy) || 1; if (r < 112) { fx += dx / r * (112 - r) * 1.1; fy += dy / r * (112 - r) * 1.1; } });
        o.x = Math.max(34, Math.min(W - 34, o.x + fx * h + Math.sqrt(90 * h) * normale())); o.y = Math.max(34, Math.min(H - 32, o.y + fy * h + Math.sqrt(90 * h) * normale()));
      });
    }
    function dessin() {
      var b = '<rect x="2" y="2" width="' + (W - 4) + '" height="' + (H - 4) + '" rx="18" fill="' + (eau ? T.feau : T.fhuile) + '" stroke="' + T.bord + '"/>';
      M.forEach(function (m) {
        var c = Math.cos(m.o), n = Math.sin(m.o), k, z = '';
        if (eau) { [-.91, .91].forEach(function (u) { b += '<circle cx="' + f1(m.x + 9.5 * Math.cos(m.o + u) - 2 * c) + '" cy="' + f1(m.y + 9.5 * Math.sin(m.o + u) - 2 * n) + '" r="5" fill="' + T.at.H[0] + '" stroke="' + T.at.H[1] + '" stroke-width="' + T.ep * .8 + '"/>'; }); b += '<circle cx="' + f1(m.x - 2 * c) + '" cy="' + f1(m.y - 2 * n) + '" r="8" fill="' + T.at.O[0] + '" stroke="' + T.at.O[1] + '" stroke-width="' + T.ep * .8 + '"/>'; }
        else { for (k = 0; k < 6; k++) { z += (k ? 'L' : 'M') + f1(m.x + c * (k - 2.5) * 10 - n * (k % 2 ? 4 : -4)) + ' ' + f1(m.y + n * (k - 2.5) * 10 + c * (k % 2 ? 4 : -4)); } b += '<path d="' + z + '" fill="none" stroke="' + T.huile + '" stroke-width="' + T.epd * 1.3 + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
      });
      I.forEach(function (o) { b += ion(T, o.x, o.y, o.r, o.p); }); svg.innerHTML = b;
    }
    function maj() {
      var S = SEL[s], L = I.filter(function (o) { return o.l; }), p = L.filter(function (o) { return o.p; }).length, n = L.length - p, m;
      if (!eau) { m = 'Les molécules d\u2019hexane, <b>apolaires</b>, n\u2019attirent pas les ions&nbsp;: le cristal reste entier.'; }
      else if (!L.length) { m = 'Les molécules d\u2019eau se <b>tournent</b> avant de se coller aux ions&nbsp;: l\u2019oxygène vers ' + fh(S[1]) + ', les hydrogènes vers ' + fh(S[2]) + '.'; }
      else if (L.length < I.length) { m = '<b>Dissociation</b>&nbsp;: les ions des coins, les moins retenus, partent les premiers. Des molécules d\u2019eau les entourent aussitôt&nbsp;: ils sont <b>solvatés</b>.'; }
      else { m = '<b class="ok">Tout est dissous.</b> Les ions solvatés se <b>dispersent</b> dans la solution. ' + (S[5] > 2 ? 'Il y a deux fois plus d\u2019ions ' + fh(S[2]) + ' que d\u2019ions ' + fh(S[1]) + '&nbsp;: la solution est <b>neutre</b>.' : 'Il y a autant d\u2019ions de chaque signe&nbsp;: la solution est <b>neutre</b>.'); }
      m = [m, 'En solution&nbsp;: <b>' + p + '</b>&nbsp;' + fh(S[1]) + ' et <b>' + n + '</b>&nbsp;' + fh(S[2])]; if (m.join() !== der) { der = m.join(); msg.innerHTML = m[0]; cpt.innerHTML = m[1]; } if (T.suite && L.length > 1) { T.suite(); }
    }
    function pas(dt) { var i; dt = Math.min(dt, .05); for (i = 0; i < 2; i++) { pas1(dt / 2); } dessin(); maj(); return true; }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.dataset.s) { s = +b.dataset.s; } if (b.dataset.v) { eau = b.dataset.v === '0'; } raz(); });
    raz(); return { pas: pas, etat: function () { return I.filter(function (o) { return o.l; }).length + '/' + I.length + ' t=' + t.toFixed(0); } };
  };

  /* ------------------------------------------------------------------ ampoule à décanter : gaz sur réseau, chaque cellule échange sa place avec une voisine si l'énergie y gagne */
  var SOLV = [['hexane', .66, .42, 'l\u2019hexane'], ['dichlorométhane', 1.33, .42, 'le dichlorométhane'], ['éthanol', .79, 0, 'l\u2019éthanol']], SOLU = [['diiode', 3.5], ['ions ' + 'Cu<sup>2+</sup>', -7]];
  Co.ampoule = function (el, T) {
    var W = 420, H = 330, v = 0, u = 0, c = 8, nc = 25, nl = 22, x0 = 40, y0 = 92, G, S, choc = 0, repos = 0, der = '', fini = false, vu = false, sec = 0;
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'v', SOLV.map(function (x) { return x[0]; })) + choixDe(T, 'u', SOLU.map(function (x) { return x[0]; })) + '</div><canvas class="le-svg co-amp" role="img" aria-label="Ampoule à décanter contenant de l’eau et un second solvant"></canvas><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-choc', 'Agiter') + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var cv = $(el, 'canvas'), ctx, msg = $(el, '.le-m'), cx = x0 + nc * c / 2;
    cv.width = W * 2; cv.height = H * 2; ctx = cv.getContext('2d'); ctx.scale(2, 2);
    function demi(y) { var z; if (y < 145) { z = (145 - y) / 95; return 98 * Math.sqrt(Math.max(0, 1 - z * z)); } z = Math.min(1, (y - 145) / 123); return 7 + 91 * Math.pow(Math.cos(z * Math.PI / 2), 1.1); }
    function raz() {
      var i, j, L = [], haut = SOLV[v][1] < 1, n; G = []; S = []; choc = 0; repos = 0; fini = false; vu = false; der = '';
      for (j = 0; j < nl; j++) { for (i = 0; i < nc; i++) { if (Math.abs(x0 + (i + .5) * c - cx) < demi(y0 + (j + .5) * c) + 1) { L.push(j * nc + i); } G.push(0); } }
      L.forEach(function (k, q) { G[k] = (q < L.length / 2) === haut ? 2 : 1; });
      n = L.filter(function (k) { return G[k] === 1; }); for (i = n.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); L = n[i]; n[i] = n[j]; n[j] = L; } S = n.slice(0, 40); maj(); dessin();
    }
    var V8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    function g(i, j) { return i < 0 || j < 0 || i >= nc || j >= nl ? 0 : G[j * nc + i]; }
    function pas(dt) {
      var n, q, i, j, k, z, a, b, l, m, E, K = SOLV[v][2], gr = K ? (SOLV[v][1] < 1 ? 1 : -1) * .5 : 0, x, y, occ = {}, sh = choc > 0;
      dt = Math.min(dt, .05); if (choc > 0) { choc -= dt; } else if (vu) { repos += dt; }
      if (!vu) { return true; }
      n = Math.round((sh ? 9000 : 90000) * dt * 1.6);
      for (q = 0; q < n; q++) {
        i = Math.floor(Math.random() * nc); j = Math.floor(Math.random() * nl); a = g(i, j); if (!a) { continue; } z = V8[Math.floor(Math.random() * 8)]; x = i + z[0]; y = j + z[1]; b = g(x, y); if (!b || a === b) { continue; }
        if (!sh && K) {
          E = 0; for (k = 0; k < 8; k++) { l = g(i + V8[k][0], j + V8[k][1]); m = g(x + V8[k][0], y + V8[k][1]); if (l) { E += l === a ? 1 : -1; } if (m) { E += m === b ? 1 : -1; } } E += 2;   /* liens rompus par l'échange */
          l = (a === 1 ? 1 : -1) * z[1] * gr;   /* l'eau gagne à descendre si elle est la plus dense */
          E = 2 * K * E - 2 * l; if (E > 0 && Math.random() > Math.exp(-E)) { continue; }
        }
        G[j * nc + i] = b; G[y * nc + x] = a;
      }
      S.forEach(function (k) { occ[k] = 1; });
      n = sh ? 3 : 14; while (n--) { S.forEach(function (k, q) { i = k % nc; j = (k - i) / nc; z = V8[Math.floor(Math.random() * 8)]; x = i + z[0]; y = j + z[1]; b = g(x, y); if (!b || occ[y * nc + x]) { return; } E = K ? (G[k] === b ? 0 : (b === 1 ? 1 : -1) * SOLU[u][1]) : 0; if (E > 0 && !(sh && u === 0) && Math.random() > Math.exp(-E)) { return; } delete occ[k]; S[q] = y * nc + x; occ[S[q]] = 1; }); }
      if (repos > 2 && !fini) { fini = !K || net() > .96 || repos > 9; }
      dessin(); maj(); return true;
    }
    function net() { var o = 0, n = 0, h = SOLV[v][1] < 1 ? 2 : 1, L = [], d; G.forEach(function (z) { if (z) { L.push(z); } }); d = L.length / 2; L.forEach(function (z, k) { n++; if ((k < d) === (z === h)) { o++; } }); return o / n; }
    function contour() { var y; ctx.beginPath(); ctx.moveTo(cx - 13, 30); ctx.lineTo(cx - 13, 50); for (y = 54; y <= 268; y += 3) { ctx.lineTo(cx - Math.max(13 * (y < 60), demi(y)), y); } ctx.lineTo(cx - 7, 316); ctx.lineTo(cx + 7, 316); for (y = 267; y >= 54; y -= 3) { ctx.lineTo(cx + Math.max(13 * (y < 60), demi(y)), y); } ctx.lineTo(cx + 13, 50); ctx.lineTo(cx + 13, 30); }
    function mot(s, x, y, z, col, al) { ctx.font = T.gras + ' ' + z + 'px ' + T.police; ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    function dessin() {
      var i, j, k, x, y, haut, yb = y0 + nl * c, secoue = choc > 0 ? Math.sin(choc * 42) * 5 : 0;
      ctx.clearRect(0, 0, W, H); ctx.save(); ctx.translate(secoue, Math.abs(secoue) * -.5); ctx.save(); contour(); ctx.closePath(); ctx.fillStyle = T.verre; ctx.fill(); ctx.clip();
      for (k = 0; k < G.length; k++) { if (G[k]) { i = k % nc; j = (k - i) / nc; ctx.fillStyle = G[k] === 1 ? T.ceau : T.chuile; ctx.fillRect(x0 + i * c - .4, y0 + j * c - .4, c + .8, c + .8); } }
      if (!SOLV[v][2] && vu && choc <= 0) { ctx.globalAlpha = Math.min(1, repos / 1.6); ctx.fillStyle = T.cmel; ctx.fillRect(0, y0, W, H); ctx.globalAlpha = 1; } else { ctx.fillStyle = SOLV[v][1] < 1 ? T.ceau : T.chuile; } ctx.fillRect(cx - 9, yb, 18, 14);
      S.forEach(function (k) { i = k % nc; j = (k - i) / nc; ctx.beginPath(); ctx.arc(x0 + (i + .5) * c, y0 + (j + .5) * c, 3.1, 0, 7); ctx.fillStyle = u ? T.cuivre : G[k] === 1 || !SOLV[v][2] ? T.iodeau : T.iodorg; ctx.fill(); });
      ctx.restore(); contour(); ctx.strokeStyle = T.trait; ctx.lineWidth = T.epd; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
      ctx.fillStyle = T.ko; ctx.fillRect(cx - 15, 282, 30, 9); if (choc > 0 || !vu) { ctx.fillStyle = T.gris; ctx.fillRect(cx - 11, 20, 22, 14); } ctx.restore();
      if (choc <= 0 && (!vu || fini)) {
        haut = SOLV[v][1] < 1; x = cx + 118;
        if (vu && !SOLV[v][2]) { mot('eau + ' + SOLV[v][0], x, 160, 16, T.txt); mot('un seul liquide', x, 182, 14, T.gris); }
        else { [[haut ? 2 : 1, 122], [haut ? 1 : 2, 200]].forEach(function (z) { var e = z[0] === 1; mot(e ? 'eau' : SOLV[v][0], x, z[1], 16, e ? T.teau : T.thuile); mot('d = ' + (e ? '1,00' : dec(SOLV[v][1], 2)), x, z[1] + 21, 14, T.gris); }); }
      }
    }
    function maj() {
      var m; actif(el, 'v', v); actif(el, 'u', u);
      if (!vu) { m = (u ? 'L\u2019eau contient des ions cuivre, bleus.' : 'L\u2019eau contient un peu de diiode, qui la colore en jaune.') + ' On vient d\u2019ajouter ' + SOLV[v][3] + '&nbsp;: <b>agitez</b>.'; }
      else if (choc > 0) { m = 'L\u2019agitation multiplie les contacts entre les deux liquides.'; }
      else if (!fini) { m = 'On laisse <b>décanter</b>…'; }
      else if (!SOLV[v][2]) { m = 'L\u2019eau et l\u2019éthanol sont <b>miscibles</b>&nbsp;: ils ne forment qu\u2019un seul liquide. Il n\u2019y a rien à séparer, l\u2019extraction est impossible.'; }
      else { m = 'Les deux liquides ne sont <b>pas miscibles</b>. ' + (u ? 'Les ions sont restés dans l\u2019<b>eau</b>&nbsp;: ' + SOLV[v][3] + ' ne les solvate pas.' : 'Presque tout le diiode est passé dans ' + SOLV[v][3] + ', où il est violet&nbsp;: on l\u2019a <b>extrait</b> de l\u2019eau.'); if (T.suite && v === 0 && !u) { T.suite(); } }
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.dataset.v) { v = +b.dataset.v; raz(); } else if (b.dataset.u) { u = +b.dataset.u; raz(); } else if (b.hasAttribute('data-raz')) { raz(); } else { vu = true; choc = 1.3; repos = 0; fini = false; } if (T.reveil) { T.reveil(); } });
    raz(); return { pas: pas, etat: function () { return [net().toFixed(2), repos.toFixed(1), fini, S.filter(function (k) { return G[k] === 2; }).length].join(' '); } };
  };

  /* ------------------------------------------------------------------ savon : tache de graisse d'aire constante, dont le contour s'arrondit quand les ions la recouvrent */
  Co.savon = function (el, T) {
    var W = 600, H = 318, q = 0, vise = 0, t = 0, der = '', base = 268, A = 9400;
    el.innerHTML = '<svg class="le-svg co-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Tache de graisse sur un tissu, dans de l’eau à laquelle on ajoute du savon"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>savon ajouté</span><input type="range" min="0" max="100" step="1" value="0"></label></div>';
    var svg = $(el, 'svg'), inp = $(el, 'input'), msg = $(el, '.le-m');
    function amphi(x, y, u, L) {   /* tête en (x, y), queue dans la direction u */
      var c = Math.cos(u), s = Math.sin(u), z = 'M' + f1(x) + ' ' + f1(y), k, n = 5, o; for (k = 1; k <= n; k++) { o = k % 2 ? 2.6 : -2.6; z += 'L' + f1(x + c * L * k / n - s * o) + ' ' + f1(y + s * L * k / n + c * o); }
      return '<path d="' + z + '" fill="none" stroke="' + T.queue + '" stroke-width="' + T.epd + '" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="6" fill="' + T.tete + '" stroke="' + (T.cerne || T.moins) + '" stroke-width="' + T.ep * .8 + '"/>';
    }
    function dessin() {
      var b, th = (64 + 116 * doux((q - .42) / .4)) * Math.PI / 180, R = Math.sqrt(A / (th - Math.sin(th) * Math.cos(th))), lift = doux((q - .82) / .18), yc = base + R * Math.cos(th) - lift * 62, cx = W / 2 + Math.sin(t * .8) * 5 * lift, i, n, k, f, x, y, dg, ns;
      b = '<rect x="2" y="58" width="' + (W - 4) + '" height="' + (base - 58) + '" fill="' + T.feau + '"/><rect x="2" y="' + base + '" width="' + (W - 4) + '" height="' + (H - base - 2) + '" fill="' + T.tissu + '"/>' + trait(2, 58, W - 2, 58, T.eau, T.epd * .8);
      for (i = 0; i < 24; i++) { b += trait(12 + i * 25, H - 8, 24 + i * 25, base + 8, T.fil, T.ep); }
      x = R * Math.sin(th); b += '<path d="' + (th > 3.12 ? 'M' + f1(cx - R) + ' ' + f1(yc) + 'a' + f1(R) + ' ' + f1(R) + ' 0 1 1 ' + f1(2 * R) + ' 0a' + f1(R) + ' ' + f1(R) + ' 0 1 1 ' + f1(-2 * R) + ' 0Z' : 'M' + f1(cx - x) + ' ' + (base) + 'A' + f1(R) + ' ' + f1(R) + ' 0 ' + (th > Math.PI / 2 ? 1 : 0) + ' 1 ' + f1(cx + x) + ' ' + (base) + 'Z') + '" fill="' + T.fgraisse + '" stroke="' + T.huile + '" stroke-width="' + T.ep + '"/>';
      b += txt(T, cx, Math.min(yc + 6, base - 16) + (th < 1.6 ? 0 : 0), 'graisse', 16, T.tgraisse);
      n = Math.max(3, Math.round(2 * R * th / 21)); dg = doux((q - .12) / .4) * n; k = th > 3.1 ? 0 : .5;
      for (i = 0; i < n; i++) { if ((i * 7 + 3) % n >= dg) { continue; } f = -th + 2 * th * (i + .5) / n; x = cx + (R + 7) * Math.sin(f); y = yc - (R + 7) * Math.cos(f); if (y > base - 13 && lift < .02) { continue; } b += amphi(x, y, Math.atan2(yc - y, cx - x) + Math.sin(t * 2.2 + i * 1.7) * .09, 27); }
      ns = Math.round(20 * borne(q / .22)); for (i = 0; i < 20; i++) { if ((i * 7) % 20 >= ns) { continue; } b += amphi(30 + i * 28.4, 63, -Math.PI / 2 + Math.sin(t * 1.9 + i * 2.1) * .16, 27); }
      if (q > .86) { f = borne((q - .86) / .14); [[92, 176], [508, 160]].forEach(function (z, j) { for (i = 0; i < 11; i++) { if (i >= 11 * f) { continue; } var u = i / 11 * 6.283 + t * .15 * (j ? 1 : -1); b += amphi(z[0] + 37 * Math.cos(u), z[1] + 37 * Math.sin(u) + Math.sin(t + j) * 3, u + Math.PI, 25); } }); }
      svg.innerHTML = b;
      var m = q < .02 ? 'La graisse ne se mélange pas à l\u2019eau&nbsp;: elle reste étalée sur le tissu.' : q < .2 ? 'Les ions du savon se rangent à la <b>surface</b> de l\u2019eau, tête dans l\u2019eau et queue dehors.' : q < .5 ? 'D\u2019autres plantent leur <b class="co-h">queue</b> dans la graisse et laissent leur <b class="co-e">tête</b> dans l\u2019eau.' : q < .84 ? 'La graisse se couvre de têtes <b class="co-e">hydrophiles</b>&nbsp;: l\u2019eau se glisse dessous, et la tache s\u2019arrondit.' : '<b class="ok">La tache est décrochée.</b> Entourée de têtes hydrophiles, elle part avec l\u2019eau de rinçage. Les ions en trop se regroupent en <b>micelles</b>.';
      if (m !== der) { der = m; msg.innerHTML = m; } if (T.suite && q > .3) { T.suite(); }
    }
    function pas(dt) { t += Math.min(dt, .05); q += (vise - q) * Math.min(1, dt * 5); dessin(); return true; }
    inp.addEventListener('input', function () { vise = +inp.value / 100; if (CALME) { q = vise; dessin(); } });
    dessin(); return { pas: pas };
  };

  var T0 = {
      W: function (el) { return Math.min(560, el.clientWidth || 560); }, txt: INK, gris: '#64748B', plus: '#D63B3B', moins: '#1F78C8', fplus: '#FDE2E1', fmoins: '#DCEBF9', ok: '#10B981', ko: '#E11D48', fond: '#fff', tige: '#64748B', trait: '#94A3B8', bord: '#E2E8F0', creux: '#EEF2F7',
      eau: '#1F78C8', huile: '#C27A0E', nuage: '#7C5AC2', nua: .15, feau: '#F3F8FD', fhuile: '#FEFAF0', ceau: '#DCEBF9', chuile: '#FBE7BF', cmel: '#ECE8D4', teau: '#17609F', thuile: '#8A5E00', verre: '#fff', iodeau: '#B98600', iodorg: '#A3278F', cuivre: '#1F78C8', fgraisse: '#FBE3AE', tgraisse: '#8A5E00', tissu: '#F1EAE2', fil: '#D8CABB', queue: '#C27A0E', tete: '#DCEBF9',
      ep: 1.1, eps: 1.5, epd: 2, gras: 500, police: 'system-ui, sans-serif',
      at: { H: ['#fff', '#94A3B8', '#334155'], O: ['#FDE2E1', '#D63B3B', '#A32626'], F: ['#E3F6D8', '#5F9E2F', '#3F6E1B'], Cl: ['#DDF3DF', '#3F9B4F', '#2B6E38'], Br: ['#FCE7D6', '#B4552A', '#7E3A1B'], I: ['#EDE4FB', '#7C5AC2', '#553A94'] },
      go: 'nt-btn nt-btn-main', bt: 'nt-btn', seg: 'le-seg', rang: 'le-rang', msg: 'nt-msg le-m' };
  function theme(o) { var T = {}, k; for (k in T0) { T[k] = T0[k]; } for (k in o || {}) { T[k] = o[k]; } return T; }

  /* =================== 1. Décaler un cristal =================== */
  (function () {
    var root = document.getElementById('lab-cristal'), a, L; if (!root) { return; }
    a = Co.cristal($(root, '.le-w'), theme({ reveil: function () { if (L) { L.kick(); } } }));
    L = Loop(root, function (dt) { return a.pas(dt); }); L.kick();
  })();

  /* =================== 2. Deux nuages qui fluctuent =================== */
  (function () { var root = document.getElementById('lab-london'), a; if (!root) { return; } a = Co.london($(root, '.le-w'), theme(), 0); Loop(root, function (dt) { return a.pas(dt); }).kick(); })();

  /* =================== 3. Dissoudre un cristal =================== */
  (function () {
    var root = document.getElementById('lab-dissoudre'), a; if (!root) { return; }
    a = Co.dissoudre($(root, '.le-w'), theme({  }));
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  })();

  /* =================== 4. Agiter puis laisser reposer =================== */
  (function () {
    var root = document.getElementById('lab-ampoule'), a; if (!root) { return; }
    a = Co.ampoule($(root, '.le-w'), theme({  }));
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  })();

  /* =================== 5. Décrocher une tache =================== */
  (function () { var root = document.getElementById('lab-savon'), a; if (!root) { return; } a = Co.savon($(root, '.le-w'), theme()); Loop(root, function (dt) { return a.pas(dt); }).kick(); })();

  /* =================== 6. Entraînement : quelle interaction =================== */
  (function () {
    var root = document.getElementById('tr-inter'); if (!root) { return; }
    var C = ['entre ions', 'pont hydrogène', 'Van der Waals seulement'], L = [
      ['le chlorure de potassium $\\ce{KCl}$', 0, 'Il est formé d\u2019ions $\\ce{K+}$ et $\\ce{Cl-}$.'],
      ['l\u2019oxyde de magnésium $\\ce{MgO}$', 0, 'Il est formé d\u2019ions $\\ce{Mg^2+}$ et $\\ce{O^2-}$. Leurs charges doubles s\u2019attirent encore plus fort&nbsp;: il fond vers 2\u202f800&nbsp;°C.'],
      ['la glace $\\ce{H2O}$', 1, 'Chaque hydrogène, lié à un oxygène, fait face au doublet non liant d\u2019une voisine.'],
      ['l\u2019éthanol solide $\\ce{CH3-CH2-OH}$', 1, 'Le groupe $\\ce{O-H}$ fournit à la fois l\u2019hydrogène et les doublets non liants.'],
      ['le saccharose, dont la molécule porte huit groupes $\\ce{O-H}$', 1, 'Chaque groupe $\\ce{O-H}$ peut former des ponts avec les molécules voisines.'],
      ['l\u2019ammoniac solide $\\ce{NH3}$', 1, 'L\u2019hydrogène est lié à l\u2019azote, et l\u2019azote porte un doublet non liant.'],
      ['le diiode $\\ce{I2}$', 2, 'Molécules apolaires&nbsp;: seules leurs fluctuations les attirent.'],
      ['le méthane solide $\\ce{CH4}$', 2, 'L\u2019hydrogène est lié au carbone&nbsp;: pas de pont hydrogène.'],
      ['la glace carbonique $\\ce{CO2}$', 2, 'La molécule est apolaire et ne contient pas d\u2019hydrogène.'],
      ['la paraffine d\u2019une bougie, faite de longues chaînes de C et de H', 2, 'Chaque contact attire peu, mais les chaînes sont longues&nbsp;: la paraffine est solide à 20&nbsp;°C.'],
      ['le chlorure d\u2019hydrogène solide $\\ce{HCl}$', 2, 'La molécule est polaire, mais l\u2019hydrogène n\u2019y est lié ni à N, ni à O, ni à F.']];
    Quiz(root, null, 6, function () { return shuffle(L.slice()).slice(0, 6).map(function (x) { return ['Dans ' + x[0] + ', la cohésion est surtout due à une interaction&nbsp;:', C, x[2], true, x[1]]; }); });
  })();

  /* =================== 7. Entraînement : équation et concentrations =================== */
  (function () {
    var root = document.getElementById('tr-eq'); if (!root) { return; }
    /* [solide, cation (MathJax), nombre, anion, nombre] */
    var S = [['MgCl2', '{Mg}^2+', 1, 'Cl-', 2], ['Na2SO4', '{Na}+', 2, 'SO4^2-', 1], ['FeCl3', '{Fe}^3+', 1, 'Cl-', 3], ['K2CO3', '{K}+', 2, 'CO3^2-', 1], ['Al2(SO4)3', '{Al}^3+', 2, 'SO4^2-', 3], ['Cu(NO3)2', '{Cu}^2+', 1, 'NO3-', 2], ['K3PO4', '{K}+', 3, 'PO4^3-', 1], ['CuSO4', '{Cu}^2+', 1, 'SO4^2-', 1]];
    function c(s) { return s === 'Cl-' ? '{Cl}-' : s; }
    function eq(x, a, b) { return '$\\ce{' + x[0] + '(s) -> ' + (a > 1 ? a + ' ' : '') + x[1] + '(aq) + ' + (b > 1 ? b + ' ' : '') + c(x[3]) + '(aq)}$'; }
    function v(z) { return '$\\pu{' + dec(z, 2) + ' mol/L}$'; }
    Quiz(root, null, 6, function () {
      return shuffle(S.slice()).slice(0, 6).map(function (x, k) {
        var a = x[2], b = x[4], m, n, C0, A;
        if (k % 2 === 0) { m = a === b ? [[1, 2], [2, 1]] : [[b, a], [1, 1]]; return ['Quelle est l\u2019équation de dissolution de $\\ce{' + x[0] + '}$&nbsp;?', [eq(x, a, b), eq(x, m[0][0], m[0][1]), eq(x, m[1][0], m[1][1])], 'Les charges apportées par les cations et par les anions doivent se compenser.']; }
        C0 = [.02, .03, .04, .05][Math.floor(Math.random() * 4)]; m = b >= a; n = m ? b : a; A = n === 1 ? [C0, 2 * C0, C0 / 2] : [n * C0, C0, n === 2 ? C0 / 2 : 2 * C0];
        return ['On dissout $\\ce{' + x[0] + '}$ à la concentration en soluté apporté $C = \\pu{' + dec(C0, 2) + ' mol/L}$. Que vaut $[\\ce{' + (m ? c(x[3]) : x[1]) + '}]$&nbsp;?', A.map(function (z) { return '$\\pu{' + (Math.abs(z * 100 - Math.round(z * 100)) > .01 ? dec(z, 3) : dec(z, 2)) + ' mol/L}$'; }), eq(x, a, b) + '&nbsp;: chaque mole dissoute libère ' + n + '&nbsp;mol de cet ion.'];
      });
    });
  })();

  /* =================== 8. Entraînement : eau ou hexane =================== */
  (function () {
    var root = document.getElementById('tr-solv'); if (!root) { return; }
    var L = [
      ['Le chlorure de sodium', 0, 'L\u2019eau, polaire, solvate les ions. L\u2019hexane, apolaire, ne les attire pas.'],
      ['Le diiode $\\ce{I2}$', 1, 'Molécule apolaire, comme celles de l\u2019hexane.'],
      ['Le saccharose, qui porte huit groupes $\\ce{O-H}$', 0, 'Il forme des ponts hydrogène avec l\u2019eau.'],
      ['L\u2019huile de tournesol, aux longues chaînes de C et de H', 1, 'Ces chaînes apolaires n\u2019ont rien à offrir à l\u2019eau en échange de ses ponts hydrogène.'],
      ['L\u2019éthanol $\\ce{CH3-CH2-OH}$', 2, 'Son groupe $\\ce{O-H}$ s\u2019entend avec l\u2019eau, sa petite chaîne carbonée avec l\u2019hexane.'],
      ['La cire d\u2019abeille, aux très longues chaînes de C et de H', 1, 'C\u2019est aussi pourquoi elle imperméabilise.'],
      ['Le sulfate de cuivre $\\ce{CuSO4}$', 0, 'Il est formé d\u2019ions, que seule l\u2019eau solvate.'],
      ['La vitamine C, petite molécule à quatre groupes $\\ce{O-H}$', 0, 'Ses ponts hydrogène avec l\u2019eau la rendent très soluble&nbsp;: l\u2019excès part dans les urines.'],
      ['La vitamine A, longue chaîne de C et de H avec un seul groupe $\\ce{O-H}$', 1, 'La chaîne l\u2019emporte&nbsp;: cette vitamine se stocke dans les graisses.']];
    Quiz(root, null, 6, function () { return shuffle(L.slice()).slice(0, 6).map(function (x) { return [x[0] + ' se dissout bien…', ['dans l\u2019eau', 'dans l\u2019hexane', 'dans les deux'], x[2], true, x[1]]; }); });
  })();

  /* =================== 9. Quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Dans un cristal ionique, les plus proches voisins d\u2019un ion sont…', ['de signe opposé au sien', 'de même signe que lui', 'des électrons libres'], 'Les attractions, à courte distance, l\u2019emportent alors sur les répulsions.'],
      ['Quand la distance entre deux ions augmente, leur interaction…', ['faiblit', 'se renforce', 'ne change pas'], 'Elle est même divisée par 4 quand la distance double.'],
      ['Deux molécules apolaires voisines…', ['s\u2019attirent faiblement', 'ne s\u2019attirent pas du tout', 'se repoussent toujours'], 'Leurs nuages électroniques fluctuent ensemble. Sans cela, le diiode ne serait jamais solide.'],
      ['À 20&nbsp;°C, le diiode est solide et le difluor est un gaz, car…', ['le nuage électronique de $\\ce{I2}$ est plus polarisable', 'la molécule $\\ce{I2}$ est polaire', 'les liaisons $\\ce{I-I}$ sont plus solides'], 'Un gros nuage, loin des noyaux, se déforme plus facilement. Les liaisons, elles, ne se rompent pas à la fusion.'],
      ['Un pont hydrogène peut se former avec un hydrogène lié à…', ['N, O ou F', 'C', 'n\u2019importe quel atome'], 'Il faut un atome petit et très électronégatif, porteur de doublets non liants.'],
      ['Entre quelles molécules y a-t-il des ponts hydrogène&nbsp;?', ['$\\ce{CH3-OH}$', '$\\ce{CH3-CH3}$', '$\\ce{H2S}$'], 'Il faut un hydrogène lié à N, O ou F.'],
      ['Quand l\u2019eau bout, ce qui se rompt, ce sont…', ['les ponts hydrogène entre molécules', 'les liaisons covalentes $\\ce{O-H}$', 'les deux'], 'La vapeur est faite des mêmes molécules $\\ce{H2O}$.'],
      ['Autour d\u2019un anion, les molécules d\u2019eau présentent…', ['leurs hydrogènes', 'leur oxygène', 'l\u2019un ou l\u2019autre, au hasard'], 'Les hydrogènes portent les charges partielles positives.'],
      ['La dissolution de $\\ce{CaCl2}$ s\u2019écrit…', ['$\\ce{CaCl2(s) -> {Ca}^2+(aq) + 2 {Cl}-(aq)}$', '$\\ce{CaCl2(s) -> {Ca}^2+(aq) + Cl2^2-(aq)}$', '$\\ce{CaCl2(s) -> CaCl2(aq)}$'], 'Le cristal ne contient que des ions $\\ce{Ca^2+}$ et $\\ce{Cl-}$, deux fois plus nombreux.'],
      ['On dissout $\\pu{0,10 mol}$ de $\\ce{Na2SO4}$ dans $\\pu{1,0 L}$ de solution. $[\\ce{{Na}+}]$ vaut…', ['$\\pu{0,20 mol/L}$', '$\\pu{0,10 mol/L}$', '$\\pu{0,050 mol/L}$'], 'Chaque mole de solide libère deux moles d\u2019ions $\\ce{Na+}$.'],
      ['L\u2019huile et l\u2019eau ne se mélangent pas, surtout parce que…', ['l\u2019eau y perdrait des ponts hydrogène sans compensation', 'l\u2019huile est moins dense', 'leurs molécules se repoussent'], 'La densité décide seulement de qui se place au-dessus.'],
      ['Un bon solvant extracteur doit être…', ['non miscible avec le solvant de départ', 'miscible avec le solvant de départ', 'plus dense que l\u2019eau'], 'Sans deux phases distinctes, il n\u2019y a rien à séparer.'],
      ['Dans une ampoule contenant de l\u2019eau et du dichlorométhane ($d = 1{,}33$), l\u2019eau est…', ['au-dessus', 'en dessous', 'mélangée au dichlorométhane'], 'Le liquide le moins dense surnage.'],
      ['La queue d\u2019un ion carboxylate de savon est…', ['lipophile', 'hydrophile', 'lipophobe'], 'Cette longue chaîne carbonée est apolaire&nbsp;: elle se mêle aux graisses.'],
      ['Dans une micelle, au milieu de l\u2019eau, les queues sont…', ['à l\u2019intérieur', 'à l\u2019extérieur', 'réparties au hasard'], 'Elles se cachent de l\u2019eau, et les têtes restent à son contact.']
    ], 8);
  })();

})();
</script>
