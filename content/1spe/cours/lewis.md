+++
title = "De la structure à la polarité d'une entité"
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
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">L'eau $\ce{H2O}$ et le dioxyde de carbone $\ce{CO2}$ se ressemblent&nbsp;: un atome au centre, deux atomes identiques autour. Pourtant, à température ambiante, l'une est un liquide et l'autre un gaz, et un four à micro-ondes chauffe l'une sans agir sur l'autre. Tout vient de leur forme, et cette forme se devine en comptant des électrons.</p>

## Le schéma de Lewis {.nt-h2}

### Un doublet partagé {.nt-h3}

<p>Deux noyaux, tous deux positifs, se repoussent. Pourtant des atomes restent liés. C'est que des électrons se tiennent <b>entre</b> eux, et attirent les deux noyaux à la fois.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 600 190" role="img" aria-label="Deux noyaux positifs se repoussent ; le doublet d’électrons placé entre eux les attire tous les deux" font-family="system-ui, sans-serif"><ellipse cx="300" cy="90" rx="150" ry="52" fill="#C27A0E" fill-opacity="0.16" stroke="#C27A0E" stroke-width="1.1"/><circle cx="200" cy="90" r="20" fill="#D63B3B" fill-opacity="0.16" stroke="#D63B3B" stroke-width="1.1"/><text x="200.0" y="98.0" font-size="26" fill="#D63B3B" text-anchor="middle" font-weight="600">+</text><circle cx="400" cy="90" r="20" fill="#D63B3B" fill-opacity="0.16" stroke="#D63B3B" stroke-width="1.1"/><text x="400.0" y="98.0" font-size="26" fill="#D63B3B" text-anchor="middle" font-weight="600">+</text><circle cx="292" cy="78" r="9" fill="#C27A0E"/><circle cx="308" cy="102" r="9" fill="#C27A0E"/><path d="M287.5 78.0L296.5 78.0" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M303.5 102.0L312.5 102.0" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M228.0 90.0L267.3 90.0" stroke="#C27A0E" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M274.0 90.0L265.6 94.2L265.6 85.8Z" fill="#C27A0E"/><path d="M372.0 90.0L332.7 90.0" stroke="#C27A0E" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M326.0 90.0L334.4 85.8L334.4 94.2Z" fill="#C27A0E"/><path d="M176.0 90.0L122.7 90.0" stroke="#64748B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M116.0 90.0L124.4 85.8L124.4 94.2Z" fill="#64748B"/><path d="M424.0 90.0L477.3 90.0" stroke="#64748B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M484.0 90.0L475.6 94.2L475.6 85.8Z" fill="#64748B"/><text x="300.0" y="170.0" font-size="16" fill="#C27A0E" text-anchor="middle" font-weight="600">le doublet attire les deux noyaux</text><text x="72.0" y="66.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">répulsion</text><text x="528.0" y="66.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">répulsion</text></svg>

<p>Une liaison covalente est un <b>doublet d'électrons mis en commun</b>. Chacun des deux atomes profite alors d'un électron de plus autour de lui. C'est ainsi qu'il obtient l'entourage du gaz noble le plus proche&nbsp;: 2&nbsp;électrons pour l'hydrogène, comme l'hélium, et 8 pour les atomes $\ce{C}$, $\ce{N}$, $\ce{O}$ ou $\ce{F}$, comme le néon.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 230" role="img" aria-label="Hydrogène : une liaison ; carbone : quatre ; azote : trois et un doublet non liant ; oxygène : deux et deux doublets non liants ; fluor : une et trois doublets non liants" font-family="system-ui, sans-serif"><rect x="10" y="6" width="116" height="218" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="68.0" y="32.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">1 électron</text><text x="68.0" y="103.0" font-size="30" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M50.0 92.0L26.0 92.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="68.0" y="172.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">il en manque 1</text><text x="68.0" y="202.0" font-size="17" fill="#C27A0E" text-anchor="middle" font-weight="600">1 liaison</text><rect x="136" y="6" width="116" height="218" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="194.0" y="32.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">4 électrons</text><text x="194.0" y="103.0" font-size="30" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><path d="M176.0 92.0L152.0 92.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M194.0 74.0L194.0 50.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M212.0 92.0L236.0 92.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M194.0 110.0L194.0 134.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="194.0" y="172.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">il en manque 4</text><text x="194.0" y="202.0" font-size="17" fill="#C27A0E" text-anchor="middle" font-weight="600">4 liaisons</text><rect x="262" y="6" width="116" height="218" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="320.0" y="32.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">5 électrons</text><text x="320.0" y="103.0" font-size="30" fill="#1E293B" text-anchor="middle" font-weight="400">N</text><path d="M302.0 92.0L278.0 92.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M338.0 92.0L362.0 92.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M320.0 110.0L320.0 134.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M309.0 68.0L331.0 68.0" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="320.0" y="172.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">il en manque 3</text><text x="320.0" y="202.0" font-size="17" fill="#C27A0E" text-anchor="middle" font-weight="600">3 liaisons</text><rect x="388" y="6" width="116" height="218" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="446.0" y="32.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">6 électrons</text><text x="446.0" y="103.0" font-size="30" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><path d="M428.0 92.0L404.0 92.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M464.0 92.0L488.0 92.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M435.0 68.0L457.0 68.0" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M435.0 116.0L457.0 116.0" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="446.0" y="172.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">il en manque 2</text><text x="446.0" y="202.0" font-size="17" fill="#C27A0E" text-anchor="middle" font-weight="600">2 liaisons</text><rect x="514" y="6" width="116" height="218" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="572.0" y="32.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">7 électrons</text><text x="572.0" y="103.0" font-size="30" fill="#1E293B" text-anchor="middle" font-weight="400">F</text><path d="M554.0 92.0L530.0 92.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M561.0 68.0L583.0 68.0" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M596.0 81.0L596.0 103.0" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M561.0 116.0L583.0 116.0" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="572.0" y="172.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">il en manque 1</text><text x="572.0" y="202.0" font-size="17" fill="#C27A0E" text-anchor="middle" font-weight="600">1 liaison</text></svg>

<p>Un atome isolé apporte ses <a href="../../../2nde/cours/lewis">électrons de valence</a>. Autant il lui en manque, autant il établit de liaisons. Les électrons qui ne servent pas restent groupés par deux sur l'atome.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">schéma de Lewis</span> représente tous les <b>électrons de valence</b> d'une entité, groupés en doublets. Un trait vaut deux électrons.</p>
<ul class="nt-facts">
<li>Un <b class="le-l">doublet <span class="imp nt-hole">liant</span></b> est partagé entre deux atomes&nbsp;: c'est une liaison covalente.</li>
<li>Un <b class="le-n">doublet <span class="imp nt-hole">non liant</span></b> appartient à un seul atome.</li>
</ul>
</div>

### Compter les électrons {.nt-h3}

<p>Pour $\ce{H2O}$, le jeu des liaisons suffit&nbsp;: O en veut deux, chaque H en veut une. Pour $\ce{CO2}$, on hésite davantage. Un compte tranche.</p>
<p>Le carbone apporte 4&nbsp;électrons, chaque oxygène en apporte 6&nbsp;: ${4 + 2 \times 6 = 16}$&nbsp;électrons, soit <b>8&nbsp;doublets</b>. Ni un de plus, ni un de moins. Il reste à les placer.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 190" role="img" aria-label="Dioxyde de carbone : relier les atomes, compléter les atomes extérieurs, puis partager davantage" font-family="system-ui, sans-serif"><rect x="5" y="6" width="202" height="178" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="106.0" y="34.0" font-size="16.5" fill="#1E293B" text-anchor="middle" font-weight="600">1. relier</text><path d="M68.7 96.0L87.3 96.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M124.7 96.0L143.3 96.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="50.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="106.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><text x="162.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="106.0" y="166.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="600">reste 6 doublets</text><rect x="219" y="6" width="202" height="178" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="320.0" y="34.0" font-size="16.5" fill="#1E293B" text-anchor="middle" font-weight="600">2. compléter les bords</text><path d="M282.7 96.0L301.3 96.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M338.7 96.0L357.3 96.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="264.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="320.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><text x="376.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><path d="M253.1 72.1L274.9 72.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M253.1 119.9L274.9 119.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M240.1 85.1L240.1 106.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M365.1 72.1L386.9 72.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M365.1 119.9L386.9 119.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M399.9 85.1L399.9 106.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="320.0" y="166.0" font-size="14.5" fill="#E11D48" text-anchor="middle" font-weight="600">reste 0, mais C n’en a que 2</text><rect x="433" y="6" width="202" height="178" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="534.0" y="34.0" font-size="16.5" fill="#1E293B" text-anchor="middle" font-weight="600">3. partager davantage</text><path d="M496.7 93.2L515.3 93.2" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M496.7 98.8L515.3 98.8" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M552.7 93.2L571.3 93.2" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M552.7 98.8L571.3 98.8" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="478.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="534.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><text x="590.0" y="105.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><path d="M467.1 72.1L488.9 72.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M467.1 119.9L488.9 119.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M579.1 72.1L600.9 72.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M579.1 119.9L600.9 119.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="534.0" y="166.0" font-size="14.5" fill="#047857" text-anchor="middle" font-weight="600">4 doublets autour de chacun</text></svg>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode</p>
<ol class="nt-steps">
<li><p><b>Compter</b> les électrons de valence, puis diviser par deux&nbsp;: c'est le nombre de doublets. Pour un ion, retirer un électron par charge positive, en ajouter un par charge négative.</p></li>
<li><p><b>Relier</b> les atomes par des liaisons simples. L'hydrogène, qui ne forme qu'une liaison, est toujours au bord.</p></li>
<li><p><b>Compléter</b> les atomes du bord avec des doublets non liants, puis l'atome central s'il en reste.</p></li>
<li><p><b>Partager davantage</b> si l'atome central n'a pas ses 8&nbsp;électrons&nbsp;: un doublet non liant voisin devient une liaison de plus.</p></li>
</ol>
</div>

<div class="nt-lab" id="lab-lewis">
<p class="nt-tag"><i class="fa-solid fa-diagram-project"></i>Animation</p>
<p class="nt-lab-title">Construire un schéma de Lewis</p>
<div class="le-w"></div>
</div>

<p>Voici les schémas de quelques molécules courantes.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 312" role="img" aria-label="Schémas de Lewis de H₂, O₂, N₂, HCl, H₂O, NH₃, CH₄ et CO₂" font-family="system-ui, sans-serif"><path d="M70.3 50.0L89.7 50.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="53.0" y="58.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="107.0" y="58.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M222.3 47.2L241.7 47.2" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M222.3 52.8L241.7 52.8" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="205.0" y="58.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="259.0" y="58.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><path d="M194.9 27.9L215.1 27.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M194.9 72.1L215.1 72.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M248.9 27.9L269.1 27.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M248.9 72.1L269.1 72.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M390.3 44.5L409.7 44.5" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M390.3 50.0L409.7 50.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M390.3 55.5L409.7 55.5" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="373.0" y="58.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">N</text><text x="427.0" y="58.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">N</text><path d="M350.9 39.9L350.9 60.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M449.1 39.9L449.1 60.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M544.3 50.0L563.7 50.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="527.0" y="58.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="581.0" y="58.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">Cl</text><path d="M570.9 27.9L591.1 27.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M603.1 39.9L603.1 60.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M570.9 72.1L591.1 72.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M43.3 150.0L62.7 150.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M97.3 150.0L116.7 150.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="26.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="80.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="134.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M69.9 127.9L90.1 127.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M69.9 172.1L90.1 172.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M195.3 147.2L214.7 147.2" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M195.3 152.8L214.7 152.8" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M249.3 147.2L268.7 147.2" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M249.3 152.8L268.7 152.8" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="178.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="232.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><text x="286.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><path d="M167.9 127.9L188.1 127.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M167.9 172.1L188.1 172.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M275.9 127.9L296.1 127.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M275.9 172.1L296.1 172.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M363.3 150.0L382.7 150.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M417.3 150.0L436.7 150.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M400.0 167.3L400.0 186.7" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="346.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="400.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">N</text><text x="454.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="400.0" y="212.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M389.9 127.9L410.1 127.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M517.3 190.0L536.7 190.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M571.3 190.0L590.7 190.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M554.0 207.3L554.0 226.7" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M554.0 172.7L554.0 153.3" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="500.0" y="198.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="554.0" y="198.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><text x="608.0" y="198.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="554.0" y="252.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="554.0" y="144.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="80.0" y="96.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">dihydrogène</text><text x="232.0" y="96.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">dioxygène</text><text x="400.0" y="96.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">diazote</text><text x="554.0" y="96.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">chlorure d’hydrogène</text><text x="80.0" y="200.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">eau</text><text x="232.0" y="200.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">dioxyde de carbone</text><text x="400.0" y="238.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">ammoniac</text><text x="554.0" y="280.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">méthane</text></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Le nombre de liaisons, sans tâtonner</span></summary>
<div class="nt-d-body">
<p>Pour $\ce{CO2}$, trois atomes veulent chacun 8&nbsp;électrons autour d'eux, soit ${3 \times 8 = 24}$ places à remplir. Or il n'y a que 16&nbsp;électrons. Les 8 qui manquent doivent donc <b>compter deux fois</b>&nbsp;: ils sont partagés. Cela fait 4&nbsp;doublets liants, soit deux doubles liaisons.</p>
<p>Pour $\ce{N2}$&nbsp;: ${16 - 10 = 6}$, donc 3&nbsp;doublets liants. Pour $\ce{H2O}$&nbsp;: ${(2 + 2 + 8) - 8 = 4}$, donc 2.</p>
</div>
</details>

### Quand il manque un doublet {.nt-h3}

<p>Le bore n'a que 3&nbsp;électrons de valence. Dans le borane $\ce{BH3}$, il les partage tous, et n'a encore que 6&nbsp;électrons autour de lui.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 620 176" role="img" aria-label="Borane : trois doublets autour du bore et une lacune à la place du quatrième" font-family="system-ui, sans-serif"><path d="M89.4 70.0L110.6 70.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M149.4 70.0L170.6 70.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M130.0 89.4L130.0 110.6" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="70.0" y="79.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="130.0" y="79.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">B</text><text x="190.0" y="79.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="130.0" y="139.4" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><rect x="118.7" y="40.2" width="22.7" height="8.0" fill="none" stroke="#C2257A" stroke-width="1.5"/><path d="M160.0 40.0L262.0 40.0" stroke="#C2257A" stroke-width="1.2" stroke-linecap="round" fill="none" stroke-dasharray="2 6"/><text x="272.0" y="46.0" font-size="16" fill="#C2257A" text-anchor="start" font-weight="600">lacune : une place vide pour un doublet</text><text x="272.0" y="98.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">3 doublets, soit 6 électrons autour de B :</text><text x="272.0" y="122.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">il en manque 2 pour ressembler au néon.</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Une <span class="imp nt-hole">lacune électronique</span> signale qu'il <b>manque un doublet</b> à un atome pour avoir l'entourage du gaz noble qui le suit dans le tableau périodique. On la représente par un rectangle vide.</p>
</div>

<p>Une entité qui porte une lacune est en général très <b>réactive</b>&nbsp;: elle accepte volontiers le doublet non liant d'une autre.</p>

## Charges formelles et ions {.nt-h2}

### Un partage équitable {.nt-h3}

<p>Dans l'ion $\ce{H3O+}$, quel atome porte la charge&nbsp;? Coupons chaque liaison en deux, et donnons <b>un électron à chacun</b>. On compare ensuite avec ce que l'atome avait au départ&nbsp;: l'oxygène en avait 6.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 236" role="img" aria-label="Charge formelle de l’oxygène dans l’eau, l’ion oxonium et l’ion hydroxyde : on coupe chaque liaison en deux et on compte" font-family="system-ui, sans-serif"><rect x="5" y="6" width="202" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="106.0" y="32.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">H₂O</text><path d="M65.4 88.0L86.6 88.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M125.4 88.0L146.6 88.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="46.0" y="97.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="106.0" y="97.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="166.0" y="97.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M94.7 63.2L117.3 63.2" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M94.7 112.8L117.3 112.8" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M76.0 75.0L76.0 101.0" stroke="#E11D48" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M136.0 75.0L136.0 101.0" stroke="#E11D48" stroke-width="1.5" stroke-linecap="round" fill="none"/><text x="106.0" y="186.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">O garde 6 électrons</text><text x="106.0" y="214.0" font-size="17" fill="#64748B" text-anchor="middle" font-weight="600">6 − 6 = 0</text><rect x="219" y="6" width="202" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="320.0" y="32.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">H₃O⁺</text><path d="M279.4 88.0L300.6 88.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M339.4 88.0L360.6 88.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M320.0 107.4L320.0 128.6" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="260.0" y="97.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="320.0" y="97.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="380.0" y="97.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="320.0" y="157.4" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M308.7 63.2L331.3 63.2" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M290.0 75.0L290.0 101.0" stroke="#E11D48" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M350.0 75.0L350.0 101.0" stroke="#E11D48" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M307.0 118.0L333.0 118.0" stroke="#E11D48" stroke-width="1.5" stroke-linecap="round" fill="none"/><text x="320.0" y="186.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">O garde 5 électrons</text><text x="320.0" y="214.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">6 − 5 = +1</text><rect x="433" y="6" width="202" height="224" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="534.0" y="32.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">HO⁻</text><path d="M513.4 88.0L534.6 88.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="494.0" y="97.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="554.0" y="97.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><path d="M542.7 63.2L565.3 63.2" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M578.8 76.7L578.8 99.3" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M542.7 112.8L565.3 112.8" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M524.0 75.0L524.0 101.0" stroke="#E11D48" stroke-width="1.5" stroke-linecap="round" fill="none"/><text x="534.0" y="186.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">O garde 7 électrons</text><text x="534.0" y="214.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">6 − 7 = −1</text></svg>

<p>S'il a gardé un électron de moins, il porte une charge $+1$. S'il en a un de plus, sa charge est $-1$.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La <span class="imp nt-hole">charge formelle</span> d'un atome est la différence entre son nombre d'électrons de valence quand il est isolé et le nombre d'électrons qui lui reviennent après un partage équitable de chaque liaison&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$q = n_\text{v} - (\textcolor{#9A5F05}{n_\text{liants}} + 2 \times \textcolor{#17609F}{n_\text{non liants}})$</p>
<ul class="nt-facts">
<li>$n_\text{v}$&nbsp;: nombre d'électrons de valence de l'atome isolé&nbsp;;</li>
<li>$n_\text{liants}$ et $n_\text{non liants}$&nbsp;: nombres de doublets autour de lui.</li>
</ul>
<p>La somme des charges formelles est égale à la charge de l'entité.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-charge">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Trouver la charge formelle</p>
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

### Les ions à connaître {.nt-h3}

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 252" role="img" aria-label="Schémas de Lewis des ions H⁺, Na⁺, Cl⁻, O²⁻, HO⁻, H₃O⁺ et NH₄⁺" font-family="system-ui, sans-serif"><text x="82.0" y="59.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><rect x="70.7" y="20.2" width="22.7" height="8.0" fill="none" stroke="#C2257A" stroke-width="1.5"/><circle cx="112.2" cy="19.8" r="8" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M108.2 19.8L116.2 19.8" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M112.2 15.8L112.2 23.8" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="82.0" y="102.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">hydrogène</text><text x="242.0" y="59.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">Na</text><rect x="230.7" y="20.2" width="22.7" height="8.0" fill="none" stroke="#C2257A" stroke-width="1.5"/><rect x="230.7" y="71.8" width="22.7" height="8.0" fill="none" stroke="#C2257A" stroke-width="1.5"/><rect x="263.8" y="38.7" width="8.0" height="22.7" fill="none" stroke="#C2257A" stroke-width="1.5"/><rect x="212.2" y="38.7" width="8.0" height="22.7" fill="none" stroke="#C2257A" stroke-width="1.5"/><circle cx="272.2" cy="19.8" r="8" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M268.2 19.8L276.2 19.8" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M272.2 15.8L272.2 23.8" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="242.0" y="102.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">sodium</text><text x="402.0" y="59.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">Cl</text><path d="M390.7 25.2L413.3 25.2" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M390.7 74.8L413.3 74.8" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M426.8 38.7L426.8 61.3" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M377.2 38.7L377.2 61.3" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="432.2" cy="19.8" r="8" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M428.2 19.8L436.2 19.8" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="402.0" y="102.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">chlorure</text><text x="562.0" y="59.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><path d="M550.7 25.2L573.3 25.2" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M550.7 74.8L573.3 74.8" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M586.8 38.7L586.8 61.3" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M537.2 38.7L537.2 61.3" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="603.9" cy="19.8" r="8" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M599.9 19.8L607.9 19.8" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="588.9" y="24.8" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">2</text><text x="562.0" y="102.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">oxyde</text><path d="M95.3 160.0L112.7 160.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="78.0" y="168.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="130.0" y="168.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><path d="M119.9 137.9L140.1 137.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M152.1 149.9L152.1 170.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M119.9 182.1L140.1 182.1" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="156.9" cy="133.1" r="8" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M152.9 133.1L160.9 133.1" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="104.0" y="242.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">hydroxyde</text><path d="M287.3 150.0L302.7 150.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M337.3 150.0L352.7 150.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M320.0 167.3L320.0 182.7" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="270.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="320.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="370.0" y="158.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="320.0" y="208.4" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M309.9 127.9L330.1 127.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="346.9" cy="123.1" r="8" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M342.9 123.1L350.9 123.1" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M346.9 119.1L346.9 127.1" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="320.0" y="242.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">oxonium</text><path d="M497.1 166.0L514.9 166.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M545.1 166.0L562.9 166.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M530.0 181.1L530.0 198.9" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M530.0 150.9L530.0 133.1" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="482.0" y="173.3" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="530.0" y="173.3" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">N</text><text x="578.0" y="173.3" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="530.0" y="221.3" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="530.0" y="125.3" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><circle cx="553.5" cy="142.5" r="8" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M549.5 142.5L557.5 142.5" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M553.5 138.5L553.5 146.5" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="530.0" y="242.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">ammonium</text></svg>

<p>Un ion <b>monoatomique</b> suit la même règle. L'atome de chlore a 7&nbsp;électrons de valence, et l'ion $\ce{Cl-}$ en a 8, soit quatre doublets. L'ion $\ce{Na+}$ a perdu l'unique électron de sa dernière couche&nbsp;: cette couche est vide, ce que montrent quatre lacunes.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>L'ion $\ce{H+}$ dans l'eau</p>
<p>L'ion hydrogène n'a plus aucun électron. Dans l'eau, on ne le trouve jamais seul. Pourquoi&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un doublet l'attend</span></summary>
<div class="nt-d-body">
<p>L'ion $\ce{H+}$ porte une lacune, et l'oxygène de l'eau porte des doublets non liants. L'un comble l'autre, et il se forme un <b>ion oxonium</b> $\ce{H3O+}$.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 640 180" role="img" aria-label="Un doublet non liant de l’eau vient combler la lacune de l’ion hydrogène : il se forme un ion oxonium" font-family="system-ui, sans-serif"><path d="M57.4 84.0L76.6 84.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M115.4 84.0L134.6 84.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="38.0" y="93.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="96.0" y="93.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="154.0" y="93.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M84.7 59.2L107.3 59.2" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M84.7 108.8L107.3 108.8" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="196.0" y="94.0" font-size="26" fill="#64748B" text-anchor="middle" font-weight="400">+</text><text x="258.0" y="93.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><rect x="228.2" y="72.7" width="8.0" height="22.7" fill="none" stroke="#C2257A" stroke-width="1.5"/><circle cx="288.2" cy="53.8" r="8" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M284.2 53.8L292.2 53.8" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M288.2 49.8L288.2 57.8" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M100 118Q160 176 226 104" fill="none" stroke="#1F78C8" stroke-width="1.3" stroke-dasharray="5 5" stroke-linecap="round"/><path d="M231 97l-3 14l-10 -8Z" fill="#1F78C8"/><path d="M330.0 84.0L385.3 84.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M392.0 84.0L383.6 88.2L383.6 79.8Z" fill="#94A3B8"/><path d="M469.4 62.0L490.6 62.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M529.4 62.0L550.6 62.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M510.0 81.4L510.0 102.6" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="450.0" y="71.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="510.0" y="71.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="570.0" y="71.5" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="510.0" y="131.4" font-size="27" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M498.7 37.2L521.3 37.2" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="540.2" cy="31.8" r="8" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M536.2 31.8L544.2 31.8" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M540.2 27.8L540.2 35.8" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="152.0" y="172.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">le doublet comble la lacune</text><text x="510.0" y="166.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">ion oxonium</text></svg>
<p>L'oxygène a mis en commun un doublet qui était à lui seul&nbsp;: il y perd un électron dans le partage. C'est donc sur lui que se retrouve la charge $+1$.</p>
</div>
</details>

## La forme des molécules {.nt-h2}

### Quatre doublets dans l'espace {.nt-h3}

<p>Sur le papier, les quatre liaisons du méthane forment une croix. Mais les doublets sont tous négatifs&nbsp;: ils se <b>repoussent</b>, et rien ne les oblige à rester dans le plan de la feuille.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 600 226" role="img" aria-label="À gauche, quatre liaisons en croix dans un plan, à 90° ; à droite, quatre liaisons en tétraèdre, à 109,5°" font-family="system-ui, sans-serif"><rect x="6" y="6" width="286" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="308" y="6" width="286" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M149.0 104.0L149.0 44.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="149.0" cy="44.0" r="13.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="149.0" y="48.4" font-size="12.3" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M149.0 104.0L209.0 104.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="209.0" cy="104.0" r="13.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="209.0" y="108.4" font-size="12.3" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M149.0 104.0L149.0 164.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="149.0" cy="164.0" r="13.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="149.0" y="168.4" font-size="12.3" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M149.0 104.0L89.0 104.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="89.0" cy="104.0" r="13.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="89.0" y="108.4" font-size="12.3" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="149.0" cy="104.0" r="18.0" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="149.0" y="110.1" font-size="17.1" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><path d="M179 104A30 30 0 0 0 149 74" fill="none" stroke="#E11D48" stroke-width="1.3"/><text x="193.0" y="74.0" font-size="16" fill="#E11D48" text-anchor="middle" font-weight="600">90°</text><text x="149.0" y="206.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">à plat : trop serrés</text><circle cx="441.0" cy="147.1" r="11.6" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="441.0" y="151.1" font-size="11.0" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M446.1 129.3L444.2 136.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="451.0" cy="49.0" r="12.5" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="451.0" y="53.2" font-size="11.9" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M451.0 94.0L451.0 61.5" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="451.0" cy="112.0" r="18.0" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="451.0" y="118.1" font-size="17.1" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><path d="M468.4 116.5L501.2 125.1" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M433.4 115.7L411.4 120.4" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="514.4" cy="128.5" r="13.6" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="514.4" y="133.2" font-size="13.0" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="397.6" cy="123.3" r="14.1" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="397.6" y="128.1" font-size="13.4" fill="#334155" text-anchor="middle" font-weight="400">H</text><text x="546.0" y="58.0" font-size="16" fill="#047857" text-anchor="middle" font-weight="600">109,5°</text><text x="451.0" y="206.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">dans l’espace : plus loin</text></svg>

<div class="nt-lab" id="lab-nuages">
<p class="nt-tag"><i class="fa-solid fa-cubes"></i>Animation</p>
<p class="nt-lab-title">Des doublets qui se repoussent</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Autour d'un atome, les groupes d'électrons se placent <span class="imp nt-hole">le plus loin possible</span> les uns des autres. Un <b>doublet non liant</b> prend de la place comme les autres. Une liaison <b>double</b> ou <b>triple</b> compte pour un <span class="imp nt-hole">seul groupe</span>.</p>
</div>

### Cinq formes {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 640 452" role="img" aria-label="Cinq géométries : linéaire, triangulaire, tétraédrique, pyramidale à base triangulaire, coudée" font-family="system-ui, sans-serif"><rect x="5" y="6" width="202" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="106.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">CO₂</text><path d="M90.0 95.0L65.2 95.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M90.0 89.0L65.2 89.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M122.0 89.0L146.8 89.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M122.0 95.0L146.8 95.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="106.0" cy="92.0" r="16.0" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="106.0" y="97.4" font-size="15.2" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><circle cx="50.0" cy="92.0" r="15.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="50.0" y="97.2" font-size="14.4" fill="#A32626" text-anchor="middle" font-weight="400">O</text><circle cx="162.0" cy="92.0" r="15.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="162.0" y="97.2" font-size="14.4" fill="#A32626" text-anchor="middle" font-weight="400">O</text><text x="106.0" y="174.0" font-size="17" fill="#047857" text-anchor="middle" font-weight="600">linéaire</text><text x="106.0" y="208.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">2 groupes · 180°</text><rect x="219" y="6" width="202" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="320.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">CH₂O</text><path d="M317.0 92.0L317.0 71.2" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M323.0 92.0L323.0 71.2" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M306.1 116.0L284.9 128.2" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M333.9 116.0L355.1 128.2" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="320.0" cy="108.0" r="16.0" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="320.0" y="113.4" font-size="15.2" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><circle cx="320.0" cy="56.0" r="15.2" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="320.0" y="61.2" font-size="14.4" fill="#A32626" text-anchor="middle" font-weight="400">O</text><circle cx="275.0" cy="134.0" r="11.5" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="275.0" y="137.9" font-size="10.9" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="365.0" cy="134.0" r="11.5" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="365.0" y="137.9" font-size="10.9" fill="#334155" text-anchor="middle" font-weight="400">H</text><text x="320.0" y="174.0" font-size="17" fill="#047857" text-anchor="middle" font-weight="600">triangulaire</text><text x="320.0" y="208.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">3 groupes · ≈ 120°</text><rect x="433" y="6" width="202" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="534.0" y="30.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">CH₄</text><circle cx="526.4" cy="128.9" r="10.3" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="526.4" y="132.4" font-size="9.8" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M529.6 117.4L529.2 118.9" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="534.0" cy="53.8" r="11.1" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="534.0" y="57.6" font-size="10.6" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M534.0 86.0L534.0 64.9" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="534.0" cy="102.0" r="16.0" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="534.0" y="107.4" font-size="15.2" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><path d="M549.5 106.0L570.8 111.6" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M518.3 105.3L505.4 108.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="582.5" cy="114.6" r="12.1" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="582.5" y="118.8" font-size="11.5" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="493.1" cy="110.6" r="12.5" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="493.1" y="114.9" font-size="11.9" fill="#334155" text-anchor="middle" font-weight="400">H</text><text x="534.0" y="174.0" font-size="17" fill="#047857" text-anchor="middle" font-weight="600">tétraédrique</text><text x="534.0" y="208.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">4 doublets liants · 109,5°</text><rect x="112" y="232" width="202" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="213.0" y="256.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">NH₃</text><circle cx="205.5" cy="356.5" r="10.4" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="205.5" y="360.0" font-size="9.8" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M208.9 343.5L208.1 346.4" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><g transform="translate(213.0 328.0) rotate(-90.0)"><path d="M0 0C12.0 -14.0 40.0 -23.9 40.0 0C40.0 23.9 12.0 14.0 0 0Z" fill="#1F78C8" fill-opacity="0.16" stroke="#1F78C8" stroke-width="1.1"/><circle cx="26.4" cy="-5" r="2.6" fill="#1E293B"/><circle cx="26.4" cy="5" r="2.6" fill="#1E293B"/></g><circle cx="213.0" cy="328.0" r="16.0" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="213.0" y="333.4" font-size="15.2" fill="#17609F" text-anchor="middle" font-weight="400">N</text><path d="M228.3 332.7L249.3 339.1" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M197.5 332.1L184.8 335.5" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="260.9" cy="342.7" r="12.1" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="260.9" y="346.8" font-size="11.5" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="172.7" cy="338.8" r="12.5" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="172.7" y="343.0" font-size="11.9" fill="#334155" text-anchor="middle" font-weight="400">H</text><text x="213.0" y="333.4" font-size="15.2" fill="#17609F" text-anchor="middle" font-weight="400">N</text><text x="213.0" y="392.0" font-size="16" fill="#047857" text-anchor="middle" font-weight="600">pyramidale</text><text x="213.0" y="410.0" font-size="13.5" fill="#047857" text-anchor="middle" font-weight="600">à base triangulaire</text><text x="213.0" y="434.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">3 liants, 1 non liant · ≈ 107°</text><rect x="326" y="232" width="202" height="214" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="427.0" y="256.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">H₂O</text><circle cx="456.8" cy="345.5" r="10.8" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="456.8" y="349.2" font-size="10.2" fill="#334155" text-anchor="middle" font-weight="400">H</text><g transform="translate(427.0 316.0) rotate(-144.7)"><path d="M0 0C9.6 -14.0 32.1 -23.9 32.1 0C32.1 23.9 9.6 14.0 0 0Z" fill="#1F78C8" fill-opacity="0.16" stroke="#1F78C8" stroke-width="1.1"/><circle cx="21.2" cy="-5" r="2.6" fill="#1E293B"/><circle cx="21.2" cy="5" r="2.6" fill="#1E293B"/></g><path d="M438.4 327.3L449.2 338.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="427.0" cy="316.0" r="16.0" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="427.0" y="321.4" font-size="15.2" fill="#A32626" text-anchor="middle" font-weight="400">O</text><path d="M416.7 328.3L406.3 340.6" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><g transform="translate(427.0 316.0) rotate(-50.3)"><path d="M0 0C10.5 -14.0 34.9 -23.9 34.9 0C34.9 23.9 10.5 14.0 0 0Z" fill="#1F78C8" fill-opacity="0.16" stroke="#1F78C8" stroke-width="1.1"/><circle cx="23.1" cy="-5" r="2.6" fill="#1E293B"/><circle cx="23.1" cy="5" r="2.6" fill="#1E293B"/></g><circle cx="398.4" cy="350.1" r="12.4" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="398.4" y="354.3" font-size="11.8" fill="#334155" text-anchor="middle" font-weight="400">H</text><text x="427.0" y="321.4" font-size="15.2" fill="#A32626" text-anchor="middle" font-weight="400">O</text><text x="427.0" y="400.0" font-size="17" fill="#047857" text-anchor="middle" font-weight="600">coudée</text><text x="427.0" y="434.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">2 liants, 2 non liants · ≈ 104,5°</text></svg>

<p>La forme d'une molécule se décrit d'après la position de ses <b>atomes</b>. Dans l'eau, les quatre doublets pointent à peu près vers les sommets d'un tétraèdre, mais deux de ces sommets sont inoccupés&nbsp;: on ne voit qu'un <b>coude</b>.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi 104,5° et non 109,5°</span></summary>
<div class="nt-d-body">
<p>Un doublet liant est étiré entre deux noyaux. Un doublet non liant n'est retenu que par un seul&nbsp;: il s'étale davantage, et <b>repousse un peu plus</b> ses voisins. Les liaisons se resserrent alors, de 109,5° dans $\ce{CH4}$ à environ 107° dans $\ce{NH3}$, puis 104,5° dans $\ce{H2O}$.</p>
</div>
</details>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: prévoir une géométrie</p>
<ol class="nt-steps">
<li><p>Établir le schéma de Lewis.</p></li>
<li><p>Compter les groupes d'électrons autour de l'atome central&nbsp;: liaisons (simples ou multiples) et doublets non liants.</p></li>
<li><p>Les écarter au mieux&nbsp;: 2&nbsp;groupes sur une droite, 3&nbsp;dans un plan à 120°, 4&nbsp;en tétraèdre.</p></li>
<li><p>Ne regarder que les atomes, et nommer la forme.</p></li>
</ol>
</div>

## La polarité {.nt-h2}

### L'électronégativité {.nt-h3}

<p>Dans $\ce{H2}$, les deux atomes tirent sur le doublet avec la même force. Dans $\ce{HCl}$, le chlore tire plus fort&nbsp;: les électrons se trouvent plus souvent de son côté.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<span class="imp nt-hole">électronégativité</span> mesure la tendance d'un atome à <b>attirer à lui</b> les électrons d'une liaison. C'est un nombre sans unité, noté $\chi$ (khi).</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 262" role="img" aria-label="Électronégativités des trois premières lignes du tableau périodique : elles augmentent vers la droite et vers le haut" font-family="system-ui, sans-serif"><rect x="70" y="36" width="70" height="58" rx="8" fill="rgb(249,227,197)" stroke="#CBD5E1"/><text x="105.0" y="62.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="105.0" y="83.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">2,20</text><rect x="70" y="98" width="70" height="58" rx="8" fill="rgb(248,249,249)" stroke="#CBD5E1"/><text x="105.0" y="124.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">Li</text><text x="105.0" y="145.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">0,98</text><rect x="144" y="98" width="70" height="58" rx="8" fill="rgb(248,238,223)" stroke="#CBD5E1"/><text x="179.0" y="124.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">Be</text><text x="179.0" y="145.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">1,57</text><rect x="236" y="98" width="70" height="58" rx="8" fill="rgb(249,230,203)" stroke="#CBD5E1"/><text x="271.0" y="124.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">B</text><text x="271.0" y="145.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">2,04</text><rect x="310" y="98" width="70" height="58" rx="8" fill="rgb(249,221,182)" stroke="#CBD5E1"/><text x="345.0" y="124.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><text x="345.0" y="145.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">2,55</text><rect x="384" y="98" width="70" height="58" rx="8" fill="rgb(249,213,161)" stroke="#CBD5E1"/><text x="419.0" y="124.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">N</text><text x="419.0" y="145.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">3,04</text><rect x="458" y="98" width="70" height="58" rx="8" fill="rgb(250,206,144)" stroke="#CBD5E1"/><text x="493.0" y="124.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">O</text><text x="493.0" y="145.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">3,44</text><rect x="532" y="98" width="70" height="58" rx="8" fill="rgb(250,196,121)" stroke="#CBD5E1"/><text x="567.0" y="124.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">F</text><text x="567.0" y="145.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">3,98</text><rect x="70" y="160" width="70" height="58" rx="8" fill="rgb(248,249,251)" stroke="#CBD5E1"/><text x="105.0" y="186.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">Na</text><text x="105.0" y="207.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">0,93</text><rect x="144" y="160" width="70" height="58" rx="8" fill="rgb(248,243,235)" stroke="#CBD5E1"/><text x="179.0" y="186.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">Mg</text><text x="179.0" y="207.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">1,31</text><rect x="236" y="160" width="70" height="58" rx="8" fill="rgb(248,238,222)" stroke="#CBD5E1"/><text x="271.0" y="186.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">Al</text><text x="271.0" y="207.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">1,61</text><rect x="310" y="160" width="70" height="58" rx="8" fill="rgb(249,233,209)" stroke="#CBD5E1"/><text x="345.0" y="186.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">Si</text><text x="345.0" y="207.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">1,90</text><rect x="384" y="160" width="70" height="58" rx="8" fill="rgb(249,228,197)" stroke="#CBD5E1"/><text x="419.0" y="186.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">P</text><text x="419.0" y="207.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">2,19</text><rect x="458" y="160" width="70" height="58" rx="8" fill="rgb(249,221,180)" stroke="#CBD5E1"/><text x="493.0" y="186.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">S</text><text x="493.0" y="207.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">2,58</text><rect x="532" y="160" width="70" height="58" rx="8" fill="rgb(249,211,156)" stroke="#CBD5E1"/><text x="567.0" y="186.0" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="400">Cl</text><text x="567.0" y="207.0" font-size="14.5" fill="#1E293B" text-anchor="middle" font-weight="400">3,16</text><path d="M90.0 244.0L553.3 244.0" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M560.0 244.0L551.6 248.2L551.6 239.8Z" fill="#E11D48"/><text x="330.0" y="16.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">l’électronégativité augmente vers la droite et vers le haut</text><path d="M40.0 214.0L40.0 54.7" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M40.0 48.0L44.2 56.4L35.8 56.4Z" fill="#E11D48"/></svg>

<p>Vers la droite d'une ligne, le noyau porte davantage de protons et attire plus fort. Vers le bas d'une colonne, le doublet est plus loin du noyau, et l'attraction faiblit. Le <b>fluor</b>, en haut à droite, l'emporte sur tous. L'<b>oxygène</b> vient juste après.</p>

<div class="nt-lab" id="lab-corde">
<p class="nt-tag"><i class="fa-solid fa-magnet"></i>Animation</p>
<p class="nt-lab-title">Tirer sur un doublet</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Une liaison covalente entre deux atomes d'électronégativités <b>différentes</b> est <span class="imp nt-hole">polarisée</span>. L'atome le plus électronégatif porte une charge partielle <span class="imp nt-hole">négative</span>, notée $\delta-$, et l'autre une charge partielle positive, notée $\delta+$.</p>
</div>

<p>En pratique, on compare les électronégativités&nbsp;:</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 640 214" role="img" aria-label="Trois partages : équitable entre deux H, inégal entre H et Cl, nul entre Na et Cl" font-family="system-ui, sans-serif"><rect x="5" y="6" width="202" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="106.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">équitable</text><ellipse cx="106" cy="100" rx="76" ry="36" fill="#C27A0E" fill-opacity="0.16" stroke="#C27A0E" stroke-width="1.1"/><circle cx="68.0" cy="100.0" r="17.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="68.0" y="105.8" font-size="16.1" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="144.0" cy="100.0" r="17.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="144.0" y="105.8" font-size="16.1" fill="#334155" text-anchor="middle" font-weight="400">H</text><text x="106.0" y="172.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">H₂</text><text x="106.0" y="196.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">écart : 0</text><rect x="219" y="6" width="202" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="320.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">inégal</text><path d="M252 100C252 76 300 74 338 60C380 46 412 70 412 100C412 130 380 154 338 140C300 126 252 124 252 100Z" fill="#C27A0E" fill-opacity="0.16" stroke="#C27A0E" stroke-width="1.1"/><circle cx="282.0" cy="100.0" r="17.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="282.0" y="105.8" font-size="16.1" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="358.0" cy="100.0" r="17.0" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="358.0" y="105.8" font-size="16.1" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text><text x="268.0" y="64.0" font-size="19" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="390.0" y="52.0" font-size="19" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="320.0" y="172.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">HCl</text><text x="320.0" y="196.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">écart : 0,96</text><rect x="433" y="6" width="202" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="534.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">plus de partage</text><circle cx="586" cy="100" r="40" fill="#C27A0E" fill-opacity="0.16" stroke="#C27A0E" stroke-width="1.1"/><circle cx="482" cy="100" r="17" fill="#FCE7D6" stroke="#C46A2B" stroke-width="1.1"/><text x="482.0" y="106.0" font-size="16" fill="#8F4715" text-anchor="middle" font-weight="400">Na</text><circle cx="586.0" cy="100.0" r="17.0" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="586.0" y="105.8" font-size="16.1" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text><circle cx="476.0" cy="64.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M471.0 64.0L481.0 64.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M476.0 59.0L476.0 69.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="624.0" cy="62.0" r="10" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M619.0 62.0L629.0 62.0" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="534.0" y="172.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">NaCl</text><text x="534.0" y="196.0" font-size="14.5" fill="#64748B" text-anchor="middle" font-weight="400">écart : 2,23</text></svg>
<p>Ces valeurs sont des repères. En dessous de 0,5 environ, comme entre $\ce{C}$ et $\ce{H}$ (écart 0,35), la liaison est considérée comme <b>apolaire</b>. Au-delà de 1,7 environ, il s'agit le plus souvent d'ions. Entre les deux, la liaison est <b>polarisée</b>.</p>

### De la liaison à la molécule {.nt-h3}

<p>L'eau et le dioxyde de carbone ont tous deux deux liaisons polarisées. Mais une molécule réagit d'un seul bloc à ce qui l'entoure. Ce qui compte, c'est la position <b>moyenne</b> des charges positives, et celle des charges négatives.</p>

<div class="nt-lab" id="lab-plier">
<p class="nt-tag"><i class="fa-solid fa-up-down-left-right"></i>Animation</p>
<p class="nt-lab-title">Plier une molécule</p>
<div class="le-w"></div>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 214" role="img" aria-label="Eau et ammoniac : les centres des charges positives et négatives sont séparés ; dioxyde de carbone : ils sont confondus" font-family="system-ui, sans-serif"><rect x="5" y="6" width="202" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="106.0" y="32.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">H₂O</text><text x="106.0" y="196.0" font-size="17" fill="#047857" text-anchor="middle" font-weight="600">polaire</text><path d="M92.6 98.4L71.4 114.8" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M119.4 98.4L140.6 114.8" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="106.0" cy="88.0" r="17.0" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="106.0" y="93.8" font-size="16.1" fill="#A32626" text-anchor="middle" font-weight="400">O</text><circle cx="61.7" cy="122.3" r="12.2" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="61.7" y="126.4" font-size="11.6" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="150.3" cy="122.3" r="12.2" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="150.3" y="126.4" font-size="11.6" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="106.0" cy="124.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M101.0 124.0L111.0 124.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M106.0 119.0L106.0 129.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="106.0" cy="56.0" r="10" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M101.0 56.0L111.0 56.0" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="46.0" y="150.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="166.0" y="150.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="144.0" y="78.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">2δ−</text><rect x="219" y="6" width="202" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="320.0" y="32.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">CO₂</text><text x="320.0" y="196.0" font-size="17" fill="#64748B" text-anchor="middle" font-weight="600">apolaire</text><path d="M303.0 91.0L280.1 91.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M303.0 85.0L280.1 85.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M337.0 85.0L359.9 85.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M337.0 91.0L359.9 91.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="320.0" cy="88.0" r="17.0" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="320.0" y="93.8" font-size="16.1" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><circle cx="264.0" cy="88.0" r="16.1" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="264.0" y="93.5" font-size="15.3" fill="#A32626" text-anchor="middle" font-weight="400">O</text><circle cx="376.0" cy="88.0" r="16.1" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="376.0" y="93.5" font-size="15.3" fill="#A32626" text-anchor="middle" font-weight="400">O</text><circle cx="309.0" cy="122.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M304.0 122.0L314.0 122.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M309.0 117.0L309.0 127.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="331.0" cy="122.0" r="10" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M326.0 122.0L336.0 122.0" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="260.0" y="62.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="380.0" y="62.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">δ−</text><text x="320.0" y="60.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">2δ+</text><rect x="433" y="6" width="202" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="534.0" y="32.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">NH₃</text><text x="534.0" y="196.0" font-size="17" fill="#047857" text-anchor="middle" font-weight="600">polaire</text><circle cx="525.9" cy="118.6" r="11.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="525.9" y="122.4" font-size="10.5" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M529.6 104.4L528.7 108.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="534.0" cy="88.0" r="17.0" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="534.0" y="93.8" font-size="16.1" fill="#17609F" text-anchor="middle" font-weight="400">N</text><path d="M550.3 93.0L573.2 100.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M517.6 92.4L503.5 96.2" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="585.5" cy="103.8" r="12.9" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="585.5" y="108.2" font-size="12.2" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="490.6" cy="99.6" r="13.3" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="490.6" y="104.1" font-size="12.7" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="534.0" cy="144.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M529.0 144.0L539.0 144.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M534.0 139.0L534.0 149.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="534.0" cy="56.0" r="10" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M529.0 56.0L539.0 56.0" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><text x="574.0" y="78.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">3δ−</text><text x="462.0" y="126.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="606.0" y="126.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Une molécule est <span class="imp nt-hole">polaire</span> si le centre de ses charges partielles positives et celui de ses charges partielles négatives sont <span class="imp nt-hole">séparés</span>. Elle est <span class="imp nt-hole">apolaire</span> s'ils sont confondus.</p>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Des liaisons polarisées ne suffisent pas à rendre une molécule polaire&nbsp;: dans $\ce{CO2}$, la symétrie annule tout. En revanche, sans liaison polarisée, la molécule est apolaire.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: polaire ou apolaire</p>
<ol class="nt-steps">
<li><p>Repérer les liaisons polarisées, et écrire les charges partielles $\delta+$ et $\delta-$.</p></li>
<li><p>Aucune&nbsp;? La molécule est <b>apolaire</b>.</p></li>
<li><p>Sinon, prévoir la géométrie, puis situer le centre des charges de chaque signe.</p></li>
<li><p>Confondus&nbsp;: <b>apolaire</b>. Séparés&nbsp;: <b>polaire</b>.</p></li>
</ol>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>L'eau et l'huile au four à micro-ondes</p>
<p>Le champ électrique du four change de sens environ 5&nbsp;milliards de fois par seconde. Pourquoi l'eau chauffe-t-elle beaucoup plus vite que l'huile&nbsp;?</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 620 206" role="img" aria-label="Au four à micro-ondes, un verre d’eau devient brûlant, un verre d’huile seulement tiède" font-family="system-ui, sans-serif"><rect x="60" y="14" width="500" height="178" rx="16" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.3"/><path d="M462.0 14.0L462.0 192.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="512" cy="60" r="17" fill="none" stroke="#94A3B8" stroke-width="1.3"/><path d="M512.0 60.0L520.0 48.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M490.0 110.0L534.0 110.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M490.0 132.0L534.0 132.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M138 104H206L200 164H144Z" fill="#1F78C8" fill-opacity="0.25"/><path d="M132 82L144 164H200L212 82" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="172.0" y="184.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">eau</text><path d="M154 78q-9 -11 0 -21t0 -21" fill="none" stroke="#E11D48" stroke-width="1.56" stroke-linecap="round"/><path d="M172 78q-9 -11 0 -21t0 -21" fill="none" stroke="#E11D48" stroke-width="1.56" stroke-linecap="round"/><path d="M190 78q-9 -11 0 -21t0 -21" fill="none" stroke="#E11D48" stroke-width="1.56" stroke-linecap="round"/><path d="M306 104H374L368 164H312Z" fill="#D9A514" fill-opacity="0.25"/><path d="M300 82L312 164H368L380 82" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="340.0" y="184.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">huile</text><text x="340.0" y="60.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">tiède</text></svg>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">L'eau donne prise au champ</span></summary>
<div class="nt-d-body">
<p>La molécule d'eau est polaire&nbsp;: le champ tire ses côtés $+$ et $-$ en sens opposés, et la fait pivoter à chaque alternance. Bousculées sans cesse, les molécules heurtent leurs voisines, et cette agitation est de la chaleur.</p>
<p>Les molécules d'huile sont de longues chaînes de $\ce{C}$ et de $\ce{H}$, dont les liaisons sont presque apolaires. Le champ n'a guère de prise sur elles.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Une flèche pour la polarité</span></summary>
<div class="nt-d-body">
<p>On représente souvent la polarité par un vecteur, le <b>moment dipolaire</b> $\vec{p}$. Il va du centre des charges <b>négatives</b> vers celui des charges <b>positives</b>. Celui de la molécule est la somme de ceux des liaisons&nbsp;: dans $\ce{CO2}$, les deux flèches sont opposées et s'annulent.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 620 190" role="img" aria-label="Moment dipolaire de l’eau : une flèche de l’oxygène, chargé 2δ−, vers le milieu des hydrogènes, chargés δ+" font-family="system-ui, sans-serif"><path d="M125.8 79.0L87.0 109.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M154.2 79.0L193.0 109.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="140.0" cy="68.0" r="18.0" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><text x="140.0" y="74.1" font-size="17.1" fill="#A32626" text-anchor="middle" font-weight="400">O</text><circle cx="76.7" cy="117.0" r="13.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="76.7" y="121.4" font-size="12.3" fill="#334155" text-anchor="middle" font-weight="400">H</text><circle cx="203.3" cy="117.0" r="13.0" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="203.3" y="121.4" font-size="12.3" fill="#334155" text-anchor="middle" font-weight="400">H</text><text x="174.0" y="52.0" font-size="18" fill="#1F78C8" text-anchor="start" font-weight="600">2δ−</text><text x="48.0" y="122.0" font-size="18" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><text x="232.0" y="122.0" font-size="18" fill="#D63B3B" text-anchor="middle" font-weight="600">δ+</text><path d="M140.0 94.0L140.0 143.4" stroke="#047857" stroke-width="2.21" stroke-linecap="round" fill="none"/><path d="M140.0 152.0L134.6 141.3L145.4 141.3Z" fill="#047857"/><text x="156" y="132" font-size="19" fill="#047857" font-weight="600">p</text><path d="M155.0 114.0L163.9 114.0" stroke="#047857" stroke-width="1" stroke-linecap="round" fill="none"/><path d="M170.0 114.0L162.4 117.8L162.4 110.2Z" fill="#047857"/><text x="290.0" y="64.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">La flèche va des charges −</text><text x="290.0" y="88.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="400">vers les charges +.</text><text x="290.0" y="124.0" font-size="16" fill="#64748B" text-anchor="start" font-weight="400">Longueur nulle : molécule apolaire.</text></svg>
<p>Des livres de chimie, surtout anglo-saxons, dessinent une flèche de sens contraire, du $\delta^+$ vers le $\delta^-$. On la reconnaît à sa queue <b>barrée</b>, qui forme un «&nbsp;+&nbsp;» du côté positif. Elle indique vers où les électrons sont attirés.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Le mythe du filet d'eau</span></summary>
<div class="nt-d-body">
<p>Frottée avec un tissu, une règle en plastique se charge. Approchée d'un filet d'eau, elle le dévie. L'explication habituelle invoque la polarité&nbsp;: les molécules tourneraient vers la règle leur côté de signe opposé, et seraient attirées. Elle est fausse.</p>
<p>Dans un champ électrique uniforme, les deux côtés d'une molécule polaire subissent des forces <b>opposées</b>. La molécule <b>pivote</b>, mais n'avance pas. Près d'une règle, le champ varie bien un peu d'un point à l'autre, mais presque pas à l'échelle d'une molécule&nbsp;: la force qui reste est imperceptible.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 560 200" role="img" aria-label="Molécule d’eau dans un champ uniforme : la force sur le côté positif et la force sur le côté négatif sont opposées" font-family="system-ui, sans-serif"><path d="M20.0 22.0L58.1 22.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M64.0 22.0L56.6 25.7L56.6 18.3Z" fill="#64748B"/><path d="M130.0 22.0L168.1 22.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M174.0 22.0L166.6 25.7L166.6 18.3Z" fill="#64748B"/><path d="M390.0 22.0L428.1 22.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M434.0 22.0L426.6 25.7L426.6 18.3Z" fill="#64748B"/><path d="M500.0 22.0L538.1 22.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M544.0 22.0L536.6 25.7L536.6 18.3Z" fill="#64748B"/><path d="M20.0 100.0L58.1 100.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M64.0 100.0L56.6 103.7L56.6 96.3Z" fill="#64748B"/><path d="M130.0 100.0L168.1 100.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M174.0 100.0L166.6 103.7L166.6 96.3Z" fill="#64748B"/><path d="M390.0 100.0L428.1 100.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M434.0 100.0L426.6 103.7L426.6 96.3Z" fill="#64748B"/><path d="M500.0 100.0L538.1 100.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M544.0 100.0L536.6 103.7L536.6 96.3Z" fill="#64748B"/><path d="M20.0 178.0L58.1 178.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M64.0 178.0L56.6 181.7L56.6 174.3Z" fill="#64748B"/><path d="M130.0 178.0L168.1 178.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M174.0 178.0L166.6 181.7L166.6 174.3Z" fill="#64748B"/><path d="M390.0 178.0L428.1 178.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M434.0 178.0L426.6 181.7L426.6 174.3Z" fill="#64748B"/><path d="M500.0 178.0L538.1 178.0" stroke="#64748B" stroke-width="0.9099999999999999" stroke-linecap="round" fill="none"/><path d="M544.0 178.0L536.6 181.7L536.6 174.3Z" fill="#64748B"/><g transform="rotate(24 280 98)"><path d="M261.0 78.7L227.2 104.8" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M299.0 78.7L332.8 104.8" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="280.0" cy="64.0" r="24.0" fill="#FDE2E1" stroke="#D63B3B" stroke-width="1.1"/><circle cx="213.6" cy="115.4" r="17.3" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><circle cx="346.4" cy="115.4" r="17.3" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/></g><path d="M294.0 68.0L188.9 68.0" stroke="#1F78C8" stroke-width="2.3400000000000003" stroke-linecap="round" fill="none"/><path d="M180.0 68.0L191.1 62.5L191.1 73.5Z" fill="#1F78C8"/><path d="M266.0 142.0L371.1 142.0" stroke="#D63B3B" stroke-width="2.3400000000000003" stroke-linecap="round" fill="none"/><path d="M380.0 142.0L368.9 147.5L368.9 136.5Z" fill="#D63B3B"/><text x="176.0" y="52.0" font-size="16" fill="#1F78C8" text-anchor="middle" font-weight="600">force sur 2δ−</text><text x="392.0" y="147.0" font-size="16" fill="#D63B3B" text-anchor="start" font-weight="600">force sur 2 × δ+</text></svg>
<p>Deux expériences tranchent. Entre deux plaques, où le champ est uniforme, le jet est <b>quand même</b> dévié. Et si l'on protège du champ la sortie du robinet, il <b>ne l'est plus</b>, alors que ses molécules sont toujours aussi polaires.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 640 250" role="img" aria-label="Entre deux plaques, où le champ est uniforme, le jet est dévié ; si le robinet est protégé par un tube métallique relié à la terre, il ne l’est plus" font-family="system-ui, sans-serif"><rect x="6" y="6" width="308" height="238" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="326" y="6" width="308" height="238" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M66 26H146V48H166V72H138V56H66Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round"/><rect x="100" y="92" width="9" height="104" fill="#64748B"/><rect x="208" y="92" width="9" height="104" fill="#64748B"/><path d="M152 78V104C152 142 166 170 190 198" fill="none" stroke="#1F78C8" stroke-width="7.2" stroke-opacity="0.45" stroke-linecap="round"/><text x="88.0" y="150.0" font-size="22" fill="#D63B3B" text-anchor="middle" font-weight="600">+</text><text x="232.0" y="150.0" font-size="22" fill="#1F78C8" text-anchor="middle" font-weight="600">−</text><text x="160.0" y="232.0" font-size="15" fill="#047857" text-anchor="middle" font-weight="600">champ uniforme : dévié</text><path d="M366 26H446V48H466V72H438V56H366Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round"/><path d="M438 74V132M466 74V132" stroke="#94A3B8" stroke-width="2.6" stroke-linecap="round"/><path d="M438 104H398V122M386 122H410M390 129H406M394 136H402" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/><path d="M452 78V204" fill="none" stroke="#1F78C8" stroke-width="7.2" stroke-opacity="0.45" stroke-linecap="round"/><g transform="translate(478 164) rotate(-10)"><rect x="0" y="-13" width="128" height="26" rx="6" fill="#FEF3D8" stroke="#C27A0E" stroke-width="1.1"/><path d="M14.0 0.0L24.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M40.0 0.0L50.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M66.0 0.0L76.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M92.0 0.0L102.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/></g><text x="480.0" y="232.0" font-size="15" fill="#E11D48" text-anchor="middle" font-weight="600">robinet protégé : pas dévié</text></svg>
<p>Tout se joue donc à la sortie du robinet. L'eau contient des <b>ions</b>. Une règle négative repousse les ions négatifs vers le robinet et retient les positifs. Le jet qui se détache emporte un excès d'ions positifs&nbsp;: il est <b>chargé</b>, et la règle l'attire.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 620 300" role="img" aria-label="La règle, négative, repousse les ions négatifs vers le robinet ; le jet emporte un excès d’ions positifs et se courbe vers la règle" font-family="system-ui, sans-serif"><path d="M100 22H180V44H200V68H172V52H100Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round"/><path d="M186 76V112C186 176 218 226 262 286" fill="none" stroke="#1F78C8" stroke-width="20.7" stroke-opacity="0.45" stroke-linecap="round"/><path d="M186 120V286" fill="none" stroke="#64748B" stroke-width="0.9099999999999999" stroke-dasharray="3 7" stroke-linecap="round"/><circle cx="188.0" cy="122.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M183.0 122.0L193.0 122.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M188.0 117.0L188.0 127.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="194.0" cy="160.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M189.0 160.0L199.0 160.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M194.0 155.0L194.0 165.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="208.0" cy="198.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M203.0 198.0L213.0 198.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M208.0 193.0L208.0 203.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="230.0" cy="238.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M225.0 238.0L235.0 238.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M230.0 233.0L230.0 243.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="254.0" cy="272.0" r="10" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M249.0 272.0L259.0 272.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M254.0 267.0L254.0 277.0" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="120.0" cy="37.0" r="10" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M115.0 37.0L125.0 37.0" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="152.0" cy="37.0" r="10" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M147.0 37.0L157.0 37.0" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M162.0 100.0L162.0 69.5" stroke="#1F78C8" stroke-width="1.6900000000000002" stroke-linecap="round" fill="none"/><path d="M162.0 62.0L166.7 71.4L157.3 71.4Z" fill="#1F78C8"/><g transform="translate(272 132) rotate(-12)"><rect x="0" y="-13" width="190" height="26" rx="6" fill="#FEF3D8" stroke="#C27A0E" stroke-width="1.1"/><path d="M14.0 0.0L24.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M40.0 0.0L50.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M66.0 0.0L76.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M92.0 0.0L102.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M118.0 0.0L128.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M144.0 0.0L154.0 0.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/></g><text x="386.0" y="176.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="400">règle chargée −</text><text x="84.0" y="92.0" font-size="16" fill="#1F78C8" text-anchor="middle" font-weight="600">les ions −</text><text x="84.0" y="112.0" font-size="16" fill="#1F78C8" text-anchor="middle" font-weight="600">sont repoussés</text><text x="300.0" y="254.0" font-size="16" fill="#D63B3B" text-anchor="start" font-weight="600">le jet emporte trop d’ions +</text></svg>
<p>Il en faut très peu&nbsp;: un excès d'environ $3 \times 10^{-10}$ mole d'ions par litre suffit. Même l'eau pure en contient des centaines de fois plus.</p>
<p>Pourquoi un liquide apolaire, comme l'hexane, n'est-il pas ou presque pas dévié&nbsp;? Parce qu'il dissout très mal les ions&nbsp;: il n'a presque rien à trier. La polarité joue un rôle, mais indirect.</p>
<p>Source&nbsp;: M.&nbsp;Ziaei-Moayyed, E.&nbsp;Goodman et P.&nbsp;Williams, <a href="https://doi.org/10.1021/ed077p1520">Electrical Deflection of Polar Liquid Streams: A Misunderstood Demonstration</a>, <i>Journal of Chemical Education</i>, 2000.</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-polaire">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Polaire ou apolaire&nbsp;?</p>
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

### Exercices {.nt-h3}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: deux solvants</p>
<p>Le chloroforme $\ce{CHCl3}$ et le tétrachlorométhane $\ce{CCl4}$ sont deux liquides incolores.</p>
<ol class="le-num">
<li>Établir leurs schémas de Lewis.</li>
<li>Quelle est leur géométrie&nbsp;?</li>
<li>Sont-ils polaires&nbsp;?</li>
</ol>
<p>Données&nbsp;: $\chi(\ce{H}) = 2{,}20$&nbsp;; $\chi(\ce{C}) = 2{,}55$&nbsp;; $\chi(\ce{Cl}) = 3{,}16$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le premier est polaire, pas le second</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$\ce{CHCl3}$&nbsp;: ${4 + 1 + 3 \times 7 = 26}$&nbsp;électrons, soit 13&nbsp;doublets. Quatre liaisons autour de C, et trois doublets non liants sur chaque Cl&nbsp;: ${4 + 9 = 13}$. $\ce{CCl4}$&nbsp;: ${4 + 4 \times 7 = 32}$&nbsp;électrons, soit 16&nbsp;doublets, 4&nbsp;liants et 12&nbsp;non liants.</li>
<li>Quatre doublets liants entourent le carbone&nbsp;: les deux molécules sont <b>tétraédriques</b>.</li>
<li>Les liaisons $\ce{C-Cl}$ sont polarisées (écart 0,61), les liaisons $\ce{C-H}$ ne le sont presque pas (0,35). Dans $\ce{CCl4}$, les quatre chlores $\delta-$ entourent le carbone de façon symétrique&nbsp;: leur centre est sur lui, et la molécule est <b>apolaire</b>. Dans $\ce{CHCl3}$, les trois chlores sont du même côté&nbsp;: la molécule est <b>polaire</b>.</li>
</ol>
<svg class="nt-svg nt-svg-m" viewBox="0 0 560 210" role="img" aria-label="Chloroforme CHCl₃ et tétrachlorométhane CCl₄, tous deux tétraédriques" font-family="system-ui, sans-serif"><rect x="6" y="6" width="266" height="198" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="139.0" y="32.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">CHCl₃</text><circle cx="130.2" cy="143.0" r="15.3" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="130.2" y="148.2" font-size="14.6" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text><circle cx="139.0" cy="56.4" r="12.5" fill="#fff" stroke="#94A3B8" stroke-width="1.1"/><text x="139.0" y="60.7" font-size="11.9" fill="#334155" text-anchor="middle" font-weight="400">H</text><path d="M139.0 94.0L139.0 68.9" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="139.0" cy="112.0" r="18.0" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="139.0" y="118.1" font-size="17.1" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><path d="M156.4 116.5L177.5 122.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M121.4 115.7L110.1 118.1" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="194.9" cy="126.6" r="18.0" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="194.9" y="132.7" font-size="17.1" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text><circle cx="91.9" cy="122.0" r="18.6" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="91.9" y="128.3" font-size="17.7" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text><rect x="288" y="6" width="266" height="198" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="421.0" y="32.0" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">CCl₄</text><circle cx="412.2" cy="143.0" r="15.3" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="412.2" y="148.2" font-size="14.6" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text><circle cx="421.0" cy="56.4" r="16.5" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="421.0" y="62.0" font-size="15.7" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text><path d="M421.0 94.0L421.0 72.9" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="421.0" cy="112.0" r="18.0" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="421.0" y="118.1" font-size="17.1" fill="#1E293B" text-anchor="middle" font-weight="400">C</text><path d="M438.4 116.5L459.5 122.0" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M403.4 115.7L392.1 118.1" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="476.9" cy="126.6" r="18.0" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="476.9" y="132.7" font-size="17.1" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text><circle cx="373.9" cy="122.0" r="18.6" fill="#DDF3DF" stroke="#3F9B4F" stroke-width="1.1"/><text x="373.9" y="128.3" font-size="17.7" fill="#2B6E38" text-anchor="middle" font-weight="400">Cl</text></svg>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: une lacune et un doublet</p>
<p>En s'associant, l'ammoniac $\ce{NH3}$ et le borane $\ce{BH3}$ forment une entité unique, $\ce{NH3BH3}$, étudiée pour stocker le dihydrogène.</p>
<ol class="le-num">
<li>Pourquoi ces deux molécules s'associent-elles&nbsp;?</li>
<li>Calculer les charges formelles de l'azote et du bore dans le produit.</li>
<li>Le produit est-il un ion&nbsp;?</li>
<li>Quelle est la géométrie autour du bore, avant et après&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">L'azote partage, le bore reçoit</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>L'azote porte un doublet non liant, le bore une lacune. Le doublet devient une liaison $\ce{N-B}$.</li>
<li>Azote&nbsp;: 4&nbsp;doublets liants, donc 4&nbsp;électrons au lieu de 5, et ${q = +1}$. Bore&nbsp;: 4&nbsp;électrons au lieu de 3, et ${q = -1}$.</li>
<li>Non&nbsp;: les charges formelles se compensent. L'entité est neutre, mais très polaire.</li>
<li>Avant&nbsp;: 3&nbsp;groupes d'électrons, géométrie <b>triangulaire</b>. Après&nbsp;: 4&nbsp;groupes, géométrie <b>tétraédrique</b>.</li>
</ol>
<svg class="nt-svg nt-svg-m" viewBox="0 0 640 196" role="img" aria-label="L’ammoniac met en commun son doublet non liant avec la lacune du borane" font-family="system-ui, sans-serif"><path d="M86.0 56.7L86.0 75.3" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M86.0 112.7L86.0 131.3" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M67.3 94.0L48.7 94.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="86.0" y="47.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="86.0" y="103.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">N</text><text x="86.0" y="159.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="30.0" y="103.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><path d="M109.9 83.1L109.9 104.9" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="140.0" y="102.0" font-size="24" fill="#64748B" text-anchor="middle" font-weight="400">+</text><path d="M192.0 56.7L192.0 75.3" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M192.0 112.7L192.0 131.3" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M210.7 94.0L229.3 94.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="192.0" y="47.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="192.0" y="103.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">B</text><text x="192.0" y="159.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="248.0" y="103.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><rect x="163.1" y="83.1" width="8.0" height="21.8" fill="none" stroke="#C2257A" stroke-width="1.5"/><path d="M284.0 94.0L337.3 94.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M344.0 94.0L335.6 98.2L335.6 89.8Z" fill="#94A3B8"/><path d="M440.0 50.7L440.0 75.3" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M440.0 112.7L440.0 137.3" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M421.3 94.0L396.7 94.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M458.7 94.0L483.3 94.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M502.0 75.3L502.0 50.7" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M502.0 112.7L502.0 137.3" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M520.7 94.0L545.3 94.0" stroke="#C27A0E" stroke-width="2.2" stroke-linecap="round" fill="none"/><text x="440.0" y="41.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="440.0" y="103.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">N</text><text x="440.0" y="165.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="378.0" y="103.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="502.0" y="103.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">B</text><text x="502.0" y="41.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="502.0" y="165.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><text x="564.0" y="103.1" font-size="26" fill="#1E293B" text-anchor="middle" font-weight="400">H</text><circle cx="469.1" cy="64.9" r="8" fill="#fff" stroke="#D63B3B" stroke-width="1.3"/><path d="M465.1 64.9L473.1 64.9" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M469.1 60.9L469.1 68.9" stroke="#D63B3B" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="531.1" cy="64.9" r="8" fill="#fff" stroke="#1F78C8" stroke-width="1.3"/><path d="M527.1 64.9L535.1 64.9" stroke="#1F78C8" stroke-width="1.3" stroke-linecap="round" fill="none"/></svg>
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
    if ('IntersectionObserver' in window) { new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && want) { kick(); } }).observe(el); }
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
  /* =================== Lewis : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  /* électrons de valence, électronégativité (échelle de Pauling), nom avec article */
  var AT = { H: [1, 2.20, 'l\u2019hydrogène'], B: [3, 2.04, 'le bore'], C: [4, 2.55, 'le carbone'], N: [5, 3.04, 'l\u2019azote'], O: [6, 3.44, 'l\u2019oxygène'], F: [7, 3.98, 'le fluor'], Na: [1, 0.93, 'le sodium'], Cl: [7, 3.16, 'le chlore'] };
  var Le = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }
  function f1(x) { return x.toFixed(1); }
  function txt(T, x, y, s, z, c, a, o) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + z + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '"' + (o || '') + '>' + s + '</text>'; }
  function trait(x1, y1, x2, y2, c, w, o) { return '<path d="M' + f1(x1) + ' ' + f1(y1) + 'L' + f1(x2) + ' ' + f1(y2) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (o || '') + '/>'; }
  function fleche(x1, y1, x2, y2, c, w) { var d = Math.hypot(x2 - x1, y2 - y1), u, v, L = 4 + w * 2.6; if (d < L) { return ''; } u = (x2 - x1) / d; v = (y2 - y1) / d; return trait(x1, y1, x2 - u * L * .8, y2 - v * L * .8, c, w) + '<path d="M' + f1(x2) + ' ' + f1(y2) + 'L' + f1(x2 - u * L - v * L * .5) + ' ' + f1(y2 - v * L + u * L * .5) + 'L' + f1(x2 - u * L + v * L * .5) + ' ' + f1(y2 - v * L - u * L * .5) + 'Z" fill="' + c + '"/>'; }
  function signe(T, x, y, r, p, n) { var c = p ? T.plus : T.moins; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + T.fond + '" stroke="' + c + '" stroke-width="' + T.ep + '"/>' + trait(x - r * .5, y, x + r * .5, y, c, T.ep) + (p ? trait(x, y - r * .5, x, y + r * .5, c, T.ep) : '') + (n > 1 ? txt(T, x - r - 7, y + 5, n, 15, c) : ''); }
  function boule(T, x, y, r, e, k) { var a = T.at[e]; return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '" fill="' + a[0] + '" stroke="' + a[1] + '" stroke-width="' + T.ep + '"/>' + (k === 0 ? '' : txt(T, x, y + r * .34, (e), f1(r * .95), a[2])); }

  /* ------------------------------------------------------------------ construire un schéma de Lewis
     entité : formule, charge, atomes [symbole, x, y], liaisons [i, j], ordres de la solution, lacune éventuelle */
  var MOL = [
    ['H2O', 0, [['H', -1, 0], ['O', 0, 0], ['H', 1, 0]], [[0, 1], [1, 2]], [1, 1]],
    ['HCl', 0, [['H', -.5, 0], ['Cl', .5, 0]], [[0, 1]], [1]],
    ['NH3', 0, [['H', -1, 0], ['N', 0, 0], ['H', 1, 0], ['H', 0, 1]], [[0, 1], [1, 2], [1, 3]], [1, 1, 1]],
    ['CH4', 0, [['H', -1, 0], ['C', 0, 0], ['H', 1, 0], ['H', 0, 1], ['H', 0, -1]], [[0, 1], [1, 2], [1, 3], [1, 4]], [1, 1, 1, 1]],
    ['O2', 0, [['O', -.5, 0], ['O', .5, 0]], [[0, 1]], [2]],
    ['N2', 0, [['N', -.5, 0], ['N', .5, 0]], [[0, 1]], [3]],
    ['CO2', 0, [['O', -1, 0], ['C', 0, 0], ['O', 1, 0]], [[0, 1], [1, 2]], [2, 2]],
    ['CH2O', 0, [['H', -1, .5], ['C', 0, .5], ['H', 1, .5], ['O', 0, -.5]], [[0, 1], [1, 2], [1, 3]], [1, 1, 2]],
    ['HO^-', -1, [['H', -.5, 0], ['O', .5, 0]], [[0, 1]], [1]],
    ['H3O^+', 1, [['H', -1, 0], ['O', 0, 0], ['H', 1, 0], ['H', 0, 1]], [[0, 1], [1, 2], [1, 3]], [1, 1, 1]],
    ['NH4^+', 1, [['H', -1, 0], ['N', 0, 0], ['H', 1, 0], ['H', 0, 1], ['H', 0, -1]], [[0, 1], [1, 2], [1, 3], [1, 4]], [1, 1, 1, 1]],
    ['BH3', 0, [['H', -1, 0], ['B', 0, 0], ['H', 1, 0], ['H', 0, 1]], [[0, 1], [1, 2], [1, 3]], [1, 1, 1], 1]];
  var DIR = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  Le.schema = function (el, T, debut) {
    var m = debut || 0, M, ord, lib, W, PL, pose = false;
    el.innerHTML = '<div class="' + T.seg + ' le-mol">' + MOL.map(function (x, i) { return bouton('', 'data-m="' + i + '"', fh(x[0])); }).join('') + '</div><p class="le-cpt"></p><svg class="le-svg" role="group" aria-label="Schéma de Lewis à compléter : cliquer sur une liaison pour la doubler, autour d’un atome pour placer un doublet non liant"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-raz', 'Recommencer') + bouton(T.bt, 'data-sol', 'Solution') + '</div>';
    var svg = $(el, 'svg'), cpt = $(el, '.le-cpt'), msg = $(el, '.le-m');
    function libres(i) { return DIR.map(function (d, k) { return k; }).filter(function (k) { return !M[3].some(function (l) { if (l.indexOf(i) < 0) { return false; } var j = l[0] === i ? l[1] : l[0]; return Math.abs(M[2][j][1] - M[2][i][1] - DIR[k][0]) < .1 && Math.abs(M[2][j][2] - M[2][i][2] - DIR[k][1]) < .1; }); }); }
    function liants(i) { return M[3].reduce(function (s, l, k) { return s + (l.indexOf(i) >= 0 ? ord[k] : 0); }, 0); }
    function nonl(i) { return [0, 1, 2, 3].filter(function (k) { return lib[i + ':' + k]; }).length; }
    function total() { return M[2].reduce(function (s, a) { return s + AT[a[0]][0]; }, 0) - M[1]; }
    function bilan() {
      var D = total() / 2, P = ord.reduce(function (a, b) { return a + b; }, 0) + Object.keys(lib).filter(function (k) { return lib[k]; }).length, r = { D: D, R: D - P, trop: null, manque: [], q: [] };
      M[2].forEach(function (a, i) { var e = 2 * liants(i) + 2 * nonl(i), b = a[0] === 'H' ? 2 : 8; if (e > b) { r.trop = r.trop || [a[0], e, b]; } if (e < b) { r.manque.push(i); } r.q.push(AT[a[0]][0] - liants(i) - 2 * nonl(i)); });
      r.lac = M[5] !== undefined && r.manque.length === 1 && r.manque[0] === M[5]; r.pur = r.q.reduce(function (s, q) { return s + Math.abs(q); }, 0) === Math.abs(M[1]);
      r.ok = !r.R && !r.trop && (!r.manque.length || r.lac) && r.pur; return r;
    }
    function dessin() {
      var B = bilan(), u = 82, xs = M[2].map(function (a) { return a[1]; }), ys = M[2].map(function (a) { return a[2]; }), y0 = Math.min.apply(null, ys), h = Math.max.apply(null, ys) - y0, H = Math.max(180, h * u + 128), cx = W / 2, cy = H / 2 - (y0 + h / 2) * u, b = '', h2 = '';
      function X(i) { return cx + M[2][i][1] * u; } function Y(i) { return cy + M[2][i][2] * u; }
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      M[3].forEach(function (l, k) {
        var x1 = X(l[0]), y1 = Y(l[0]), x2 = X(l[1]), y2 = Y(l[1]), ux = (x2 - x1) / u, uy = (y2 - y1) / u, n = ord[k], i, e;
        for (i = 0; i < n; i++) { e = (i - (n - 1) / 2) * 9; b += trait(x1 + ux * 23 - uy * e, y1 + uy * 23 + ux * e, x2 - ux * 23 - uy * e, y2 - uy * 23 + ux * e, T.L, T.epd); }
        h2 += '<rect class="le-clic" tabindex="0" role="button" aria-label="Liaison ' + (M[2][l[0]][0]) + (M[2][l[1]][0]) + ', ordre ' + n + '" data-l="' + k + '" x="' + f1((x1 + x2) / 2 - (ux ? 21 : 19)) + '" y="' + f1((y1 + y2) / 2 - (ux ? 19 : 21)) + '" width="' + (ux ? 42 : 38) + '" height="' + (ux ? 38 : 42) + '" rx="8"/>';
      });
      M[2].forEach(function (a, i) {
        var x = X(i), y = Y(i), e = 2 * liants(i) + 2 * nonl(i), bes = a[0] === 'H' ? 2 : 8, c = e === bes ? T.ok : e > bes ? T.V : 'none', lac = false;
        b += '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="19" fill="' + c + '" fill-opacity=".2"/>' + txt(T, x, y + 9, (a[0]), 27);
        if (a[0] === 'H') { return; }
        libres(i).forEach(function (k) {
          var d = DIR[k], mx = x + d[0] * 27, my = y + d[1] * 27, on = lib[i + ':' + k], lx = Math.abs(d[1]) * 12, ly = Math.abs(d[0]) * 12;
          if (B.ok && B.lac && i === M[5] && !on && !lac) { lac = true; b += '<rect x="' + f1(mx - (lx || 4.5)) + '" y="' + f1(my - (ly || 4.5)) + '" width="' + 2 * (lx || 4.5) + '" height="' + 2 * (ly || 4.5) + '" fill="none" stroke="' + T.V + '" stroke-width="' + T.ep * 1.5 + '"/>'; }
          else if (on) { b += trait(mx - lx, my - ly, mx + lx, my + ly, T.N, T.epd); }
          else if (!B.ok) { b += trait(mx - lx, my - ly, mx + lx, my + ly, T.fantome, T.epd * .7, ' stroke-dasharray="1 6"'); }
          h2 += '<rect class="le-clic" tabindex="0" role="button" aria-label="' + (on ? 'Retirer un' : 'Placer un') + ' doublet non liant près de ' + (a[0]) + '" data-s="' + i + ':' + k + '" x="' + f1(mx + d[0] * 5 - 18) + '" y="' + f1(my + d[1] * 5 - 18) + '" width="36" height="36" rx="8"/>';
        });
        if (B.R === 0 && !B.trop && (!B.manque.length || B.lac) && B.q[i]) { b += signe(T, x + 30, y - 30, 9, B.q[i] > 0, Math.abs(B.q[i])); }
      });
      svg.innerHTML = b + h2;
      var par = {}; M[2].forEach(function (a) { par[a[0]] = (par[a[0]] || 0) + 1; });
      cpt.innerHTML = '<span class="nb">' + Object.keys(par).map(function (s) { return (par[s] > 1 ? par[s] + '&nbsp;×&nbsp;' : '') + AT[s][0]; }).join(' + ') + (M[1] ? (M[1] > 0 ? ' \u2212 ' : ' + ') + '1' : '') + ' = ' + total() + '&nbsp;électrons,</span> <span class="nb">soit <b>' + B.D + '&nbsp;doublets</b></span>';
      var s, z = B.manque.map(function (i) { return (M[2][i][0]); });
      if (B.ok) {
        s = '<b class="ok">C\u2019est le schéma de Lewis de ' + fh(M[0]) + '.</b> ' + (B.lac ? 'Il n\u2019y a plus de doublet à placer&nbsp;: il manque deux électrons au bore, qui porte une <b>lacune</b>.' : M[1] ? 'La charge de l\u2019ion est portée par ' + AT[M[2][B.q.findIndex(function (q) { return q; })][0]][2] + '.' : 'Les ' + B.D + (B.D > 1 ? ' doublets suffisent' : '') + ' à entourer chaque atome.');
      } else if (B.trop) { s = 'Trop d\u2019électrons autour de ' + (B.trop[0]) + '&nbsp;: ' + B.trop[1] + ' au lieu de ' + B.trop[2] + '.'; }
      else if (B.R > 0) { s = 'Encore <b>' + B.R + '&nbsp;doublet' + (B.R > 1 ? 's' : '') + '</b> à placer.' + (pose ? '' : ' Cliquez autour d\u2019un atome, ou sur une liaison.'); }
      else if (B.R < 0) { s = (-B.R) + '&nbsp;doublet' + (B.R < -1 ? 's' : '') + ' de trop&nbsp;: ces électrons n\u2019existent pas. Retirez un doublet non liant.'; }
      else if (B.manque.length) { s = 'Tout est placé, mais ' + z[0] + ' n\u2019a que ' + (2 * liants(B.manque[0]) + 2 * nonl(B.manque[0])) + '&nbsp;électrons autour de lui. Il faut <b>partager</b> davantage&nbsp;: retirez un doublet non liant voisin et renforcez une liaison.'; }
      else { s = 'Chaque atome est bien entouré, mais des charges apparaissent. Un autre partage les évite&nbsp;: cherchez-le.'; }
      msg.innerHTML = s;
      $$(el, '[data-m]').forEach(function (x) { x.classList.toggle('on', +x.dataset.m === m); x.setAttribute('aria-pressed', +x.dataset.m === m); });
    }
    function raz() { M = MOL[m]; ord = M[3].map(function () { return 1; }); lib = {}; W = T.W(el); dessin(); }
    function agir(c) {
      pose = true;
      if (c.dataset.l !== undefined) { ord[+c.dataset.l] = ord[+c.dataset.l] % 3 + 1; } else { lib[c.dataset.s] = !lib[c.dataset.s]; }
      var q = c.dataset.l !== undefined ? '[data-l="' + c.dataset.l + '"]' : '[data-s="' + c.dataset.s + '"]', f = document.activeElement === c; dessin(); if (f && !T.blur) { $(svg, q).focus({ preventScroll: true }); }
    }
    el.addEventListener('click', function (e) {
      var c = e.target.closest('.le-clic'), b = e.target.closest('button'); if (c) { agir(c); return; } if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.dataset.m) { m = +b.dataset.m; raz(); } if (b.hasAttribute('data-raz')) { raz(); }
      if (b.hasAttribute('data-sol')) { ord = M[4].slice(); lib = {}; M[2].forEach(function (a, i) { if (a[0] === 'H' || a[0] === 'B') { return; } libres(i).slice(0, 4 - liants(i)).forEach(function (k) { lib[i + ':' + k] = true; }); }); dessin(); }
    });
    svg.addEventListener('keydown', function (e) { var c = e.target.closest('.le-clic'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); agir(c); } });
    if (T.redim) { window.addEventListener('resize', function () { W = T.W(el); dessin(); }); }
    raz(); return { raz: raz };
  };

  /* ------------------------------------------------------------------ des doublets qui se repoussent (sphère, forces en 1/d²) */
  var GEO = [['CO2', 'C', [['O', 2], ['O', 2]], 0, 'linéaire'], ['CH2O', 'C', [['O', 2], ['H', 1], ['H', 1]], 0, 'triangulaire'], ['CH4', 'C', [['H', 1], ['H', 1], ['H', 1], ['H', 1]], 0, 'tétraédrique'], ['NH3', 'N', [['H', 1], ['H', 1], ['H', 1]], 1, 'pyramidale à base triangulaire'], ['H2O', 'O', [['H', 1], ['H', 1]], 2, 'coudée']];
  Le.nuages = function (el, T, debut) {
    var g = debut === undefined ? 2 : debut, P = [], R, vus = true, vit = 0, W = 330, H = 300, der = '', prise = null, auto = 0;
    el.innerHTML = '<div class="' + T.seg + '">' + GEO.map(function (x, i) { return bouton('', 'data-g="' + i + '"', fh(x[0])); }).join('') + '</div><svg class="le-svg le-3d" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Doublets d’électrons qui se repoussent autour d’un atome ; faire glisser pour tourner"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-choc', 'Bousculer') + bouton(T.bt, 'data-vus', 'Cacher les nuages') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function unite(a) { var r = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / r, a[1] / r, a[2] / r]; }
    function produit(A, B) { return A.map(function (l) { return [0, 1, 2].map(function (j) { return l[0] * B[0][j] + l[1] * B[1][j] + l[2] * B[2][j]; }); }); }
    function rot(ax, ay) { var c = Math.cos(ax), s = Math.sin(ax), C = Math.cos(ay), S = Math.sin(ay); return produit([[1, 0, 0], [0, c, -s], [0, s, c]], [[C, 0, S], [0, 1, 0], [-S, 0, C]]); }
    function app(M, p) { return M.map(function (l) { return l[0] * p[0] + l[1] * p[1] + l[2] * p[2]; }); }
    function choc() { var n = GEO[g][2].length + GEO[g][3], i, a = unite([Math.random() - .5, Math.random() - .5, Math.random() - .5]); P = []; for (i = 0; i < n; i++) { P.push(unite([a[0] + (Math.random() - .5) * .9, a[1] + (Math.random() - .5) * .9, a[2] + (Math.random() - .5) * .9])); } vit = 1; der = ''; }
    function relax(h) {
      var nl = GEO[g][2].length, F = P.map(function (a, i) { var s = [0, 0, 0]; P.forEach(function (b, j) { if (i === j) { return; } var d = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], r = Math.max(.35, Math.hypot(d[0], d[1], d[2])), q = (i < nl ? 1 : 1.24) * (j < nl ? 1 : 1.24) / (r * r * r); s[0] += q * d[0]; s[1] += q * d[1]; s[2] += q * d[2]; }); return s; });
      vit = 0; P = P.map(function (a, i) { var k = F[i][0] * a[0] + F[i][1] * a[1] + F[i][2] * a[2], t = [F[i][0] - k * a[0], F[i][1] - k * a[1], F[i][2] - k * a[2]]; vit = Math.max(vit, Math.hypot(t[0], t[1], t[2])); return unite([a[0] + h * t[0], a[1] + h * t[1], a[2] + h * t[2]]); });
    }
    function petale(d, c) {   /* nuage allongé dans la direction d, vu en perspective */
      var L = 92, w = 25, s = Math.hypot(d[0], d[1]), a = Math.atan2(d[1], d[0]) * 180 / Math.PI, k = 1 + d[2] * .16, l = L * s, e = w * (1 - s) * .9;
      return '<g transform="translate(' + W / 2 + ' ' + H / 2 + ') rotate(' + f1(a) + ') scale(' + k.toFixed(3) + ')" fill="' + c + '" fill-opacity="' + T.nua + '" stroke="' + c + '" stroke-width="' + T.ep + '"><path d="M' + f1(-e) + ' 0C' + f1(l * .28 - e) + ' ' + f1(-w * 1.05) + ' ' + f1(l * 1.02 + e) + ' ' + f1(-w * 1.5) + ' ' + f1(l + e) + ' 0C' + f1(l * 1.02 + e) + ' ' + f1(w * 1.5) + ' ' + f1(l * .28 - e) + ' ' + f1(w * 1.05) + ' ' + f1(-e) + ' 0Z"/></g>';
    }
    function dessin() {
      var G = GEO[g], nl = G[2].length, L = [], cx = W / 2, cy = H / 2;
      L.push([0, boule(T, cx, cy, 21, G[1])]);
      P.forEach(function (p, i) {
        var d = app(R, p), k = 1 + d[2] * .16, x = cx + d[0] * 104 * k, y = cy + d[1] * 104 * k, at = i < nl, b = '', n, j, e, px, py, s;
        if (vus) { L.push([d[2] * .55, petale(d, at ? T.L : T.N)]); }
        if (!at) { if (vus) { s = Math.hypot(d[0], d[1]) || 1; px = -d[1] / s; py = d[0] / s; [-1, 1].forEach(function (q) { b += '<circle cx="' + f1(cx + d[0] * 66 * k + px * q * 6) + '" cy="' + f1(cy + d[1] * 66 * k + py * q * 6) + '" r="3.2" fill="' + T.txt + '"/>'; }); L.push([d[2] * .6, b]); } return; }
        n = G[2][i][1]; s = Math.hypot(d[0], d[1]) || 1; px = -d[1] / s; py = d[0] / s;
        var D = Math.hypot(x - cx, y - cy) || 1, a0 = 21 / D, a1 = (D - (G[2][i][0] === 'H' ? 14 : 19) * k) / D;   /* la tige s'arrête au bord des boules */
        if (a1 - a0 > .04) { for (j = 0; j < n; j++) { e = (j - (n - 1) / 2) * 8; b += trait(cx + (x - cx) * a0 + px * e, cy + (y - cy) * a0 + py * e, cx + (x - cx) * a1 + px * e, cy + (y - cy) * a1 + py * e, T.tige, T.epd); } }
        L.push([d[2] * .5, b]); L.push([d[2] + .01, boule(T, x, y, (G[2][i][0] === 'H' ? 14 : 19) * k, G[2][i][0])]);
      });
      if (vus) { L.push([9, txt(T, cx, cy + 7, G[1], 20, T.at[G[1]][2])]); }
      L.sort(function (a, b) { return a[0] - b[0]; }); svg.innerHTML = L.map(function (x) { return x[1]; }).join('');
      var i1 = g === 1 ? 1 : 0, a = Math.acos(Math.max(-1, Math.min(1, P[i1][0] * P[i1 + 1][0] + P[i1][1] * P[i1 + 1][1] + P[i1][2] * P[i1 + 1][2]))) * 180 / Math.PI, cal = vit < .012, n = P.length, m = n + (n > nl ? '&nbsp;doublets, dont ' + G[3] + '&nbsp;non liant' + (G[3] > 1 ? 's' : '') : g < 2 ? '&nbsp;groupes d\u2019électrons' : '&nbsp;doublets liants') + '. Angle ' + G[2][i1][0] + '\u2013' + G[1] + '\u2013' + G[2][i1 + 1][0] + '&nbsp;: <b class="nb">' + (cal ? dec(Math.round(a * 2) / 2, 1).replace(',0', '') : Math.round(a)) + '°</b>.' + (cal ? ' ' + fh(G[0]) + ' est <b>' + G[4] + '</b>.' : ' Les électrons se repoussent…');
      if (m !== der) { der = m; msg.innerHTML = m; }
    }
    function choix() { $$(el, '[data-g]').forEach(function (x) { x.classList.toggle('on', +x.dataset.g === g); x.setAttribute('aria-pressed', +x.dataset.g === g); }); }
    function pas(dt) { var i; dt = Math.min(dt, .05); for (i = 0; i < 4; i++) { relax(dt * (vit < .3 ? 1.8 : .55)); } if (!prise && !CALME) { auto += dt; R = produit(rot(0, dt * .35), R); } dessin(); }
    svg.addEventListener('pointerdown', function (e) { prise = [e.clientX, e.clientY]; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove', function (e) { if (!prise) { return; } R = produit(rot(-(e.clientY - prise[1]) * .01, (e.clientX - prise[0]) * .01), R); prise = [e.clientX, e.clientY]; dessin(); });
    ['pointerup', 'pointercancel'].forEach(function (n) { svg.addEventListener(n, function () { prise = null; }); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.dataset.g) { g = +b.dataset.g; choix(); choc(); } if (b.hasAttribute('data-choc')) { choc(); }
      if (b.hasAttribute('data-vus')) { vus = !vus; b.innerHTML = vus ? 'Cacher les nuages' : 'Montrer les nuages'; } if (T.suite) { T.suite(g); } dessin();
    });
    R = rot(.45, .5); choix(); choc(); for (var i = 0; i < 4000; i++) { relax(.02); } dessin(); return { pas: pas };
  };

  /* ------------------------------------------------------------------ tirer sur un doublet liant */
  Le.corde = function (el, T) {
    var L = ['H', 'C', 'N', 'O', 'Cl', 'F'], A = 'H', B = 'H', p = .5, W, PT = [], i;
    for (i = 0; i < 190; i++) { PT.push([Math.random(), Math.sqrt(-2 * Math.log(1 - Math.random() * .97)) * .5, Math.random() * 6.283, Math.random()]); }
    function rang(n, c) { return '<div class="' + T.seg + ' le-ch">' + (n === 'a' ? L.concat('Na') : L).map(function (s) { return bouton('', 'data-' + n + '="' + s + '"', (s)); }).join('') + '</div>'; }
    el.innerHTML = '<div class="le-deuxch">' + rang('a') + rang('b') + '</div><svg class="le-svg" role="img" aria-label="Nuage d’électrons d’une liaison entre deux atomes"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cible() { var d = AT[B][1] - AT[A][1]; if (A === 'Na') { return 1; } return .5 + (d < 0 ? -.5 : .5) * (1 - Math.exp(-d * d / 4)); }
    function dessin() {
      var H = 258, cx = W / 2, y = 88, e = 66, xa = cx - e, xb = cx + e, d = AT[B][1] - AT[A][1], ad = Math.abs(d), b = '', q = p - .5, k, x0 = 26, w = W - 52, zt = W < 420 ? 13 : 14.5, yj = 214;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      PT.forEach(function (o) {   /* chaque point : une position possible d'un électron du doublet */
        var vb = Math.max(0, Math.min(1, (p - o[0]) * 9 + .5)), m = o[3] < .4 ? .5 + q * (1.1 + ad) * .8 : vb, x = xa + (xb - xa) * Math.max(0, Math.min(1, m)) + Math.cos(o[2]) * o[1] * 34, yy = y + Math.sin(o[2]) * o[1] * 38;
        b += '<circle cx="' + f1(x) + '" cy="' + f1(yy) + '" r="' + T.pt + '" fill="' + T.L + '" fill-opacity="' + T.pto + '"/>';
      });
      b += boule(T, xa, y, 21, A) + boule(T, xb, y, 21, B);
      if (A === 'Na') { b += signe(T, d > 0 ? xa - 32 : xb + 32, y - 40, 11, true) + signe(T, d > 0 ? xb + 32 : xa - 32, y - 40, 11, false); }
      else if (ad >= .5) { b += txt(T, d > 0 ? xa - 34 : xb + 34, y - 34, '\u03b4+', 23, T.plus) + txt(T, d > 0 ? xb + 34 : xa - 34, y - 34, '\u03b4\u2212', 23, T.moins); }
      b += txt(T, xa, y + 66, dec(AT[A][1], 2), 17, T.gris) + txt(T, xb, y + 66, dec(AT[B][1], 2), 17, T.gris);
      function X(v) { return x0 + w * v / 3.2; }
      [[0, .5, T.zone[0], 'apolaire'], [.5, 1.7, T.zone[1], 'polarisée'], [1.7, 3.2, T.zone[2], 'ionique']].forEach(function (z) { b += '<rect x="' + f1(X(z[0])) + '" y="' + (yj - 7) + '" width="' + f1(X(z[1]) - X(z[0]) - 2) + '" height="14" rx="4" fill="' + z[2] + '"/>' + txt(T, z[0] ? (X(z[0]) + X(z[1])) / 2 : X(0) - (W < 420 ? 18 : 2), yj + 27, z[3], zt, T.txt, z[0] ? 'middle' : 'start'); });
      [.5, 1.7].forEach(function (v) { b += txt(T, X(v) - 1, yj - 13, dec(v, 1), 14, T.gris); });
      k = X(Math.min(3.15, ad)); b += '<path d="M' + f1(k) + ' ' + (yj - 5) + 'l-8 -14h16Z" fill="' + T.txt + '"/>';
      svg.innerHTML = b;
    }
    function maj() {
      var d = AT[B][1] - AT[A][1], ad = Math.abs(d), f = d > 0 ? B : A, g = d > 0 ? A : B, s = '<span class="nb">Écart d\u2019électronégativité&nbsp;: <b>' + dec(ad, 2) + '</b>.</span> ';
      s += A === B ? 'Deux atomes identiques tirent aussi fort l\u2019un que l\u2019autre&nbsp;: le partage est équitable.'
        : A === 'Na' ? B + ' garde le doublet pour lui&nbsp;: il n\u2019y a plus de partage, mais deux <b>ions</b>.'
        : ad >= 1.7 ? 'L\u2019écart dépasse 1,7, et pourtant HF est une molécule&nbsp;: les seuils sont des repères, pas des frontières. La liaison est <b>très polarisée</b>.'
        : ad < .5 ? 'Le partage est presque équitable&nbsp;: la liaison est considérée comme <b>apolaire</b>' + (ad > .4 ? ', mais on est tout près du seuil.' : '.')
        : f + ' tire plus fort que ' + g + '&nbsp;: les électrons sont plus souvent de son côté. La liaison est <b>polarisée</b>.';
      msg.innerHTML = s;
      [['a', A], ['b', B]].forEach(function (z) { $$(el, '[data-' + z[0] + ']').forEach(function (x) { x.classList.toggle('on', x.dataset[z[0]] === z[1]); x.setAttribute('aria-pressed', x.dataset[z[0]] === z[1]); x.disabled = z[0] === 'b' && A === 'Na' && 'HCN'.indexOf(x.dataset.b) >= 0; }); });
    }
    function pas(dt) { var c = cible(), a = Math.abs(c - p) < .002; if (!a) { p += (c - p) * (CALME ? 1 : Math.min(1, dt * 5)); dessin(); } return !a; }
    function raz(a, b) { A = a || 'H'; B = b || 'H'; W = T.W(el); p = CALME ? cible() : p; dessin(); maj(); if (T.reveil) { T.reveil(); } }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } var a = b.dataset.a || A; raz(a, b.dataset.b || (a === 'Na' && 'HCN'.indexOf(B) >= 0 ? 'Cl' : B)); });
    if (T.redim) { window.addEventListener('resize', function () { W = T.W(el); dessin(); }); }
    raz('H', 'H'); return { pas: pas, raz: raz };
  };

  /* ------------------------------------------------------------------ plier une molécule à trois atomes, dans un champ qui change de sens */
  Le.plier = function (el, T) {
    var S = [['H2O', 'O', 'H', 104.5, -1], ['CO2', 'C', 'O', 180, 1]], m = 0, ang = 104.5, t = 0, champ = 1, Q = [], i, W = 320, H = 268;
    for (i = 0; i < 6; i++) { Q.push([58 + 102 * (i % 3), 74 + 118 * Math.floor(i / 3), Math.random() * 6.28, 0]); }
    el.innerHTML = '<div class="' + T.seg + '">' + S.map(function (x, k) { return bouton('', 'data-m="' + k + '"', fh(x[0])); }).join('') + '</div><div class="le-deux"><svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Molécule à trois atomes : charges partielles et leurs centres"></svg><svg class="le-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Six de ces molécules dans un champ électrique qui change sans cesse de sens"></svg></div><div class="' + T.rang + '"><label class="le-cur"><span>angle&nbsp;: <b></b></span><input type="range" min="90" max="180" step=".5"></label>' + bouton(T.bt, 'data-reel', 'Angle réel') + '</div><p class="' + T.msg + '" aria-live="polite"></p>';
    var sv = $$(el, 'svg'), inp = $(el, 'input'), lu = $(el, '.le-cur b'), msg = $(el, '.le-m');
    function geo() { var a = ang * Math.PI / 360; return [Math.sin(a), Math.cos(a)]; }   /* bras de part et d'autre de l'axe vertical, vers le haut */
    function dessin() {
      var M = S[m], g = geo(), l = 96, cx = W / 2, h = l * g[1], cy = 142 + h / 2, x = l * g[0], b = '', pc = M[4] > 0, cs = pc ? T.plus : T.moins, ct = pc ? T.moins : T.plus, n = m ? 2 : 1, e = h > 8;
      [-1, 1].forEach(function (s) { var j, k; for (j = 0; j < n; j++) { k = (j - (n - 1) / 2) * 10; b += trait(cx + g[1] * k * s, cy + g[0] * k, cx + s * x + g[1] * k * s, cy - h + g[0] * k, T.tige, T.epd); } });
      b += boule(T, cx, cy, 25, M[1]) + boule(T, cx - x, cy - h, 20, M[2]) + boule(T, cx + x, cy - h, 20, M[2]);
      b += txt(T, cx, cy + 50, pc ? '2\u03b4+' : '2\u03b4\u2212', 21, cs) + [-1, 1].map(function (s) { return txt(T, cx + s * x, cy - h - 30, pc ? '\u03b4\u2212' : '\u03b4+', 21, ct); }).join('');
      if (e) { b += trait(cx - x + 22, cy - h, cx + x - 22, cy - h, ct, T.ep, ' stroke-dasharray="2 6"') + signe(T, cx, cy - h, 12, !pc) + signe(T, cx + 44, cy, 12, pc) + trait(cx + 25, cy, cx + 31, cy, cs, T.ep); }
      else { b += signe(T, cx - 13, cy - 44, 12, true) + signe(T, cx + 13, cy - 44, 12, false); }
      sv[0].innerHTML = b; lu.textContent = dec(ang, ang % 1 ? 1 : 0) + '°'; inp.value = ang;
    }
    function dessinChamp() {
      var g = geo(), M = S[m], b = '', s = Math.sin(t * 2.6), k;
      for (k = 0; k < 3; k++) { b += fleche(W / 2 - s * 50 + (k - 1) * 104, 134, W / 2 + s * 50 + (k - 1) * 104, 134, T.champ, T.ep * 1.8); }
      Q.forEach(function (q) { var l = 30, x = l * g[0], h = l * g[1]; b += '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + f1(q[2] * 180 / Math.PI) + ')">' + trait(0, h / 2, -x, -h / 2, T.tige, T.epd * .8) + trait(0, h / 2, x, -h / 2, T.tige, T.epd * .8) + boule(T, 0, h / 2, 12, M[1], 0) + boule(T, -x, -h / 2, 9, M[2], 0) + boule(T, x, -h / 2, 9, M[2], 0) + '</g>'; });
      sv[1].innerHTML = b;
    }
    function maj() {
      var r = Math.abs(ang - 180) < .3, reel = Math.abs(ang - S[m][3]) < .3;
      msg.innerHTML = (r ? 'Le centre des charges positives et celui des charges négatives sont <b>confondus</b>&nbsp;: la molécule est <b>apolaire</b>, et le champ ne la fait pas tourner.' : 'Les deux centres sont <b>séparés</b>&nbsp;: la molécule est <b>polaire</b>, et le champ la fait tourner sans cesse.') + ' <span class="nb">' + (reel ? 'C\u2019est la forme réelle de ' + fh(S[m][0]) + '.' : 'Cette forme est imaginaire.') + '</span>';
      $$(el, '[data-m]').forEach(function (x) { x.classList.toggle('on', +x.dataset.m === m); x.setAttribute('aria-pressed', +x.dataset.m === m); }); dessin(); if (T.suite) { T.suite(m); }
    }
    function pas(dt) {
      dt = Math.min(dt, .05); t += dt; var g = geo(), E = Math.sin(t * 2.6), d = -S[m][4] * g[1];   /* moment dipolaire, orienté du - vers le + */
      Q.forEach(function (q, k) { var ax = q[2] - Math.PI / 2, c = d * E * -Math.sin(ax) * 60 + (Math.random() - .5) * 14 + Math.sin(t * .7 + k * 2) * .6; q[3] += (c - 2.4 * q[3]) * dt; q[2] += q[3] * dt; }); dessinChamp(); return true;
    }
    inp.addEventListener('input', function () { ang = +inp.value; if (ang > 177) { ang = 180; } maj(); });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.dataset.m) { m = +b.dataset.m; } ang = S[m][3]; maj(); });
    maj(); dessinChamp(); return { pas: pas };
  };

  /* habillage : trait fin, fond clair. Doublets liants en ambre, non liants en bleu, lacunes en rose */
  function theme(o) {
    var T = { W: function (el) { return Math.min(560, el.clientWidth || 560); }, txt: INK, gris: '#64748B', fantome: '#94A3B8', L: '#C27A0E', N: '#1F78C8', V: '#C2257A', ok: '#10B981', plus: '#D63B3B', moins: '#1F78C8', champ: '#A78BFA', fond: '#fff', tige: '#64748B', nua: .16, pto: .5, pt: 1.7, ep: 1.1, epd: 2.2, gras: 500,
      zone: ['#E2E8F0', '#FBD9A0', '#F6B6D2'],
      at: { H: ['#fff', '#94A3B8', '#334155'], C: ['#E2E8F0', '#64748B', '#1E293B'], N: ['#DCEBF9', '#1F78C8', '#17609F'], O: ['#FDE2E1', '#D63B3B', '#A32626'], B: ['#FCE7D6', '#C46A2B', '#8F4715'], F: ['#E3F6D8', '#5F9E2F', '#3F6E1B'], Cl: ['#DDF3DF', '#3F9B4F', '#2B6E38'], Na: ['#EDE4FB', '#7C5AC2', '#553A94'] },
      go: 'nt-btn nt-btn-main', bt: 'nt-btn', seg: 'le-seg', rang: 'le-rang', msg: 'nt-msg le-m', redim: true };
    for (var k in o || {}) { T[k] = o[k]; } return T;
  }

  /* =================== 1. Construire un schéma de Lewis =================== */
  (function () { var root = document.getElementById('lab-lewis'); if (root) { Le.schema($(root, '.le-w'), theme()); } })();

  /* =================== 2. Des doublets qui se repoussent =================== */
  (function () {
    var root = document.getElementById('lab-nuages'), a, pred; if (!root) { return; }
    a = Le.nuages($(root, '.le-w'), theme({ suite: function (g) { if (pred && g === 2) { pred.montrer(); } } }), 0);
    pred = Prediction(root, $(root, '.le-seg'), 'dans $\\ce{CH4}$, quatre doublets entourent le carbone. Comment se placent les quatre hydrogènes&nbsp;?', ['en croix, dans un plan', 'en tétraèdre', 'aux coins d\u2019une base carrée, C au sommet'], 1); typeset(pred.el);
    Loop(root, function (dt) { a.pas(dt); }).kick();
  })();

  /* =================== 3. Tirer sur un doublet =================== */
  (function () { var root = document.getElementById('lab-corde'), L, a; if (!root) { return; } a = Le.corde($(root, '.le-w'), theme({ reveil: function () { if (L) { L.kick(); } } })); L = Loop(root, function (dt) { return a.pas(Math.min(dt, .05)); }); a.raz('H', 'O'); L.kick(); })();

  /* =================== 4. Plier une molécule =================== */
  (function () {
    var root = document.getElementById('lab-plier'), a, pred; if (!root) { return; }
    a = Le.plier($(root, '.le-w'), theme({ suite: function (m) { if (pred && m === 1) { pred.montrer(); } } }));
    pred = Prediction(root, $(root, '.le-seg'), 'les deux liaisons de $\\ce{CO2}$ sont polarisées. Un champ électrique fera-t-il tourner la molécule&nbsp;?', ['oui', 'non'], 1); typeset(pred.el);
    Loop(root, function (dt) { a.pas(dt); }).kick();
  })();

  /* =================== 5. Entraînement : charge formelle =================== */
  (function () {
    var root = document.getElementById('tr-charge'); if (!root) { return; }
    var T = theme(), D = { N: [0, -1], S: [0, 1], E: [1, 0], O: [-1, 0] };
    /* [atome, directions des doublets liants, directions des non liants, lacunes, (doublet liant double)] */
    var L = [['N', 'NSEO', '', ''], ['N', 'OES', 'N', ''], ['N', 'OE', 'NS', ''], ['O', 'OE', 'NS', ''], ['O', 'OES', 'N', ''], ['O', 'O', 'NES', ''], ['O', '', 'NESO', ''], ['B', 'NSEO', '', ''], ['B', 'OES', '', 'N'], ['C', 'OES', 'N', ''], ['C', 'OES', '', 'N'], ['Cl', '', 'NESO', ''], ['Cl', 'O', 'NES', ''], ['H', '', '', 'N'], ['F', '', 'NESO', '']];
    function dessin(x) {
      var b = txt(T, 100, 71, x[0], 30); function c(s) { return s.split('').filter(Boolean); }
      c(x[1]).forEach(function (k) { var d = D[k]; b += trait(100 + d[0] * 21, 60 + d[1] * 21, 100 + d[0] * 48, 60 + d[1] * 48, T.L, 2.2); });
      c(x[2]).forEach(function (k) { var d = D[k], h = 12; b += trait(100 + d[0] * 25 - Math.abs(d[1]) * h, 60 + d[1] * 25 - Math.abs(d[0]) * h, 100 + d[0] * 25 + Math.abs(d[1]) * h, 60 + d[1] * 25 + Math.abs(d[0]) * h, T.N, 2.2); });
      c(x[3]).forEach(function (k) { var d = D[k]; b += '<rect x="88" y="' + (60 + d[1] * 25 - 4.5) + '" width="24" height="9" fill="none" stroke="' + T.V + '" stroke-width="1.6"/>'; });
      return '<svg class="le-petit" viewBox="0 0 200 120" role="img" aria-label="Atome ' + x[0] + ' entouré de ' + x[1].length + ' doublets liants et ' + x[2].length + ' doublets non liants">' + b + '</svg>';
    }
    function s(q) { return '<span class="nb">' + (q > 0 ? '+' : q < 0 ? '\u2212' : '') + Math.abs(q) + '</span>'; }
    Quiz(root, null, 6, function () {
      return shuffle(L.slice()).slice(0, 6).map(function (x) {
        var v = AT[x[0]][0], l = x[1].length, n = x[2].length, g = l + 2 * n, q = v - g, A = [-2, -1, 0, 1, 2].filter(function (z) { return z !== q && Math.abs(z - q) <= 2; }), C = shuffle(A).slice(0, 3).concat(q).sort(function (a, b) { return a - b; });
        return [dessin(x) + 'Un atome ' + ({ N: 'd\u2019azote', O: 'd\u2019oxygène', B: 'de bore', C: 'de carbone', Cl: 'de chlore', H: 'd\u2019hydrogène', F: 'de fluor' })[x[0]] + ' isolé a ' + v + '&nbsp;électron' + (v > 1 ? 's' : '') + ' de valence. Quelle est ici sa charge formelle&nbsp;?', C.map(s), 'Après partage, il lui reste <span class="nb">' + l + ' + 2 × ' + n + ' = ' + g + '</span>&nbsp;électron' + (g > 1 ? 's' : '') + ', et <span class="nb">' + v + ' \u2212 ' + g + ' = ' + s(q) + '</span>.', true, C.indexOf(q)];
      });
    });
  })();

  /* =================== 6. Entraînement : polaire ou apolaire =================== */
  (function () {
    var root = document.getElementById('tr-polaire'); if (!root) { return; }
    var P = 1, A = 0, L = [
      ['HCl', 'deux atomes', P, 'La liaison $\\ce{H-Cl}$ est polarisée (écart 0,96), et rien ne vient compenser.'],
      ['O2', 'deux atomes', A, 'Les deux atomes sont identiques&nbsp;: la liaison n\u2019est pas polarisée.'],
      ['H2O', 'coudée', P, 'Les liaisons $\\ce{O-H}$ sont polarisées, et les hydrogènes sont du même côté.'],
      ['CO2', 'linéaire', A, 'Les liaisons $\\ce{C=O}$ sont polarisées, mais les deux oxygènes sont de part et d\u2019autre du carbone.'],
      ['CH4', 'tétraédrique', A, 'L\u2019écart entre C et H est faible (0,35), et la molécule est symétrique.'],
      ['CCl4', 'tétraédrique', A, 'Les liaisons $\\ce{C-Cl}$ sont polarisées, mais le centre des quatre chlores est sur le carbone.'],
      ['CH3F', 'tétraédrique', P, 'Une seule liaison est polarisée, $\\ce{C-F}$&nbsp;: rien ne la compense.'],
      ['NH3', 'pyramidale à base triangulaire', P, 'Les trois hydrogènes sont du même côté de l\u2019azote.'],
      ['CH2O', 'triangulaire', P, 'La liaison $\\ce{C=O}$ est polarisée, les liaisons $\\ce{C-H}$ ne le sont presque pas.'],
      ['BF3', 'triangulaire', A, 'Les liaisons $\\ce{B-F}$ sont polarisées, mais le centre des trois fluors est sur le bore.'],
      ['N2', 'deux atomes', A, 'Les deux atomes sont identiques&nbsp;: la liaison n\u2019est pas polarisée.']];
    Quiz(root, null, 6, function () { return shuffle(L.slice()).slice(0, 6).map(function (x) { return ['$\\ce{' + x[0] + '}$, ' + x[1] + '&nbsp;:', ['apolaire', 'polaire'], x[3], true, x[2]]; }); });
  })();

  /* =================== 7. Quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Dans un schéma de Lewis, un trait représente…', ['deux électrons', 'un électron', 'un proton et un électron'], 'Qu\u2019il soit liant ou non liant, un doublet contient deux électrons.'],
      ['Le schéma de Lewis d\u2019une molécule montre…', ['les électrons de valence', 'tous les électrons', 'les électrons des seules liaisons'], 'Les électrons des couches internes n\u2019y figurent pas. Les doublets non liants, si.'],
      ['Combien de doublets faut-il placer pour $\\ce{H2O}$&nbsp;?', ['4', '8', '2'], '$2 \\times 1 + 6 = 8$&nbsp;électrons, soit 4&nbsp;doublets.'],
      ['Combien d\u2019électrons de valence compte l\u2019ion $\\ce{NH4+}$&nbsp;?', ['8', '9', '10'], '$5 + 4 \\times 1 = 9$, moins l\u2019électron perdu.'],
      ['Une lacune électronique représente…', ['un doublet manquant', 'une charge négative', 'un atome manquant'], 'Il manque deux électrons à l\u2019atome pour avoir le même entourage qu\u2019un gaz noble.'],
      ['Pour calculer une charge formelle, on attribue à l\u2019atome…', ['un électron par liaison et deux par doublet non liant', 'deux électrons par doublet', 'tous les électrons de ses liaisons'], 'Le doublet liant est partagé équitablement&nbsp;: un électron chacun.'],
      ['Dans $\\ce{H3O+}$, la charge formelle $+1$ est portée par…', ['l\u2019oxygène', 'l\u2019un des hydrogènes', 'les trois hydrogènes'], 'Il lui reste $3 + 2 = 5$&nbsp;électrons au lieu de 6.'],
      ['Dans $\\ce{CH4}$, l\u2019angle entre deux liaisons vaut environ…', ['109,5°', '90°', '120°'], 'Quatre doublets s\u2019écartent au mieux en formant un tétraèdre.'],
      ['L\u2019eau est coudée parce que…', ['l\u2019oxygène porte deux doublets non liants', 'les hydrogènes s\u2019attirent', 'l\u2019oxygène est plus lourd'], 'Les quatre doublets forment à peu près un tétraèdre, dont deux sommets seulement portent un atome.'],
      ['Une liaison double compte, pour la géométrie, comme…', ['un seul groupe d\u2019électrons', 'deux groupes d\u2019électrons', 'un doublet non liant'], 'Ses deux doublets sont dans la même région&nbsp;: ils repoussent les autres ensemble.'],
      ['L\u2019élément le plus électronégatif est…', ['le fluor', 'l\u2019oxygène', 'le sodium'], 'Il est en haut à droite du tableau périodique, sans compter les gaz nobles.'],
      ['Dans la liaison $\\ce{C-O}$, la charge partielle $\\delta-$ est portée par…', ['l\u2019oxygène', 'le carbone', 'aucun des deux'], 'L\u2019oxygène, plus électronégatif, attire davantage le doublet.'],
      ['Une molécule dont les liaisons sont polarisées…', ['peut être apolaire', 'est toujours polaire', 'est toujours apolaire'], 'Tout dépend de la géométrie&nbsp;: $\\ce{CO2}$ est apolaire.'],
      ['Une molécule dont aucune liaison n\u2019est polarisée est…', ['apolaire', 'polaire', 'polaire si elle est coudée'], 'Sans charges partielles, il n\u2019y a rien à séparer.']
    ], 8);
  })();

})();
</script>
