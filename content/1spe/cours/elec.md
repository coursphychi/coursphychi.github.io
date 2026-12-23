+++
title = "Énergie électrique"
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
/* énergie électrique */
.el-large { max-width: 720px; } .le-w svg text { user-select: none; -webkit-user-select: none; }
.le-w .le-cur span { width: auto; min-width: 0; flex: none; white-space: nowrap; } .le-m i, .nt-ece i, .nt-must i { font-family: Georgia, serif; } .el-deux { display: grid; justify-items: center; gap: 0.2em; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Deux chargeurs, même prise, même téléphone. L'un le remplit en une heure, l'autre y passe la nuit et finit brûlant. Huit piles donnent 12 volts, comme une batterie de voiture, et ne feraient pas bouger le démarreur. Que vaut une tension, si elle ne dit pas tout&nbsp;?</p>

## Compter les charges {.nt-h2}

### Un fil toujours plein {.nt-h3}

<p>Vous appuyez sur l'interrupteur, la lampe s'allume aussitôt. Les électrons ont-ils traversé la pièce à toute allure&nbsp;? Pas du tout. Dans un fil de cuivre ordinaire, ils avancent d'environ un dixième de millimètre par seconde. Il leur faudrait plusieurs heures pour parcourir un mètre.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 232" role="img" aria-label="Un tuyau déjà plein de billes : on en pousse une à gauche, une autre sort aussitôt à droite ; de même, un fil est déjà plein d’électrons" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="108" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="4" y="120" width="752" height="108" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="120.0" y="44.0" width="500.0" height="34.0" rx="17" fill="#F1F5F9" stroke="#64748B" stroke-width="1.32"/><circle cx="140.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="169.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="198.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="227.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="256.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="285.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="314.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="343.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="372.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="401.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="430.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="459.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="488.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="517.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="546.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="575.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="604.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="86.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><circle cx="666.0" cy="61.0" r="13" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><path d="M24.0 61.0L54.8 61.0" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M64.0 61.0L52.5 66.8L52.5 55.2Z" fill="#1E293B"/><path d="M686.0 61.0L716.8 61.0" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M726.0 61.0L714.5 66.8L714.5 55.2Z" fill="#1E293B"/><text x="370.0" y="30.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">une bille entre, une autre sort aussitôt</text><rect x="120.0" y="158.0" width="500.0" height="34.0" rx="6" fill="#F6EDE4" stroke="#64748B" stroke-width="1.32"/><circle cx="142.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="180.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="218.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="256.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="294.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="332.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="370.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="408.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="446.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="484.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="522.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="560.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="598.0" cy="175.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="132.0" cy="168.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M129.0 168.0L135.0 168.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="163.0" cy="181.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M160.0 181.0L166.0 181.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="194.0" cy="172.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M191.0 172.0L197.0 172.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="225.0" cy="183.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M222.0 183.0L228.0 183.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="256.0" cy="168.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M253.0 168.0L259.0 168.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="287.0" cy="181.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M284.0 181.0L290.0 181.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="318.0" cy="172.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M315.0 172.0L321.0 172.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="349.0" cy="183.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M346.0 183.0L352.0 183.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="380.0" cy="168.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M377.0 168.0L383.0 168.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="411.0" cy="181.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M408.0 181.0L414.0 181.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="442.0" cy="172.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M439.0 172.0L445.0 172.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="473.0" cy="183.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M470.0 183.0L476.0 183.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="504.0" cy="168.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M501.0 168.0L507.0 168.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="535.0" cy="181.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M532.0 181.0L538.0 181.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="566.0" cy="172.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M563.0 172.0L569.0 172.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="597.0" cy="183.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M594.0 183.0L600.0 183.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><circle cx="680.0" cy="175.0" r="26.35" fill="#FBBF24" stroke="none" stroke-width="1" opacity=".3"/><circle cx="680.0" cy="175.0" r="17" fill="#FBBF24" stroke="#334155" stroke-width="1.9"/><path d="M668.0 163.0L692.0 187.0" stroke="#334155" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M668.0 187.0L692.0 163.0" stroke="#334155" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M60.0 175.0L96.8 175.0" stroke="#1F78C8" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M106.0 175.0L94.5 180.8L94.5 169.2Z" fill="#1F78C8"/><path d="M620.0 175.0L652.0 175.0" stroke="#334155" stroke-width="1.9" stroke-linecap="round" fill="none"/><text x="370.0" y="146.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">le fil est déjà plein : la lampe s’allume tout de suite</text><text x="370.0" y="216.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">pourtant chaque électron avance moins vite qu’un escargot</text></svg>

<p>Le fil est <b>déjà</b> plein d'électrons. Quand la source pousse les premiers, tous avancent ensemble, comme les billes d'un tuyau bien rempli ou les maillons d'une chaîne de vélo.</p>

<p>Pour qu'un courant circule, il faut donc des charges capables de se déplacer. On les appelle des porteurs de charge.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 212" role="img" aria-label="Dans un métal, des électrons ; dans une solution, des cations et des anions qui se croisent" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="204" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">dans un métal</text><rect x="30.0" y="66.0" width="319.0" height="84.0" rx="12" fill="#F6EDE4" stroke="#64748B" stroke-width="1.1"/><path d="M144.0 54.0L224.8 54.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M234.0 54.0L222.5 59.8L222.5 48.2Z" fill="#D63B3B"/><text x="252" y="60" font-size="17" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><circle cx="56.0" cy="90.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="56.0" cy="128.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="100.0" cy="90.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="100.0" cy="128.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="144.0" cy="90.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="144.0" cy="128.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="188.0" cy="90.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="188.0" cy="128.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="232.0" cy="90.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="232.0" cy="128.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="276.0" cy="90.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="276.0" cy="128.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="320.0" cy="90.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="320.0" cy="128.0" r="9" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="64.0" cy="82.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M60.5 82.0L67.5 82.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M54.0 82.0L39.3 82.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M32.0 82.0L41.2 77.4L41.2 86.6Z" fill="#1F78C8"/><circle cx="112.0" cy="111.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M108.5 111.0L115.5 111.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M102.0 111.0L87.3 111.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M80.0 111.0L89.2 106.4L89.2 115.6Z" fill="#1F78C8"/><circle cx="160.0" cy="84.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M156.5 84.0L163.5 84.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M150.0 84.0L135.3 84.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M128.0 84.0L137.2 79.4L137.2 88.6Z" fill="#1F78C8"/><circle cx="208.0" cy="113.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M204.5 113.0L211.5 113.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M198.0 113.0L183.3 113.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M176.0 113.0L185.2 108.4L185.2 117.6Z" fill="#1F78C8"/><circle cx="256.0" cy="86.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M252.5 86.0L259.5 86.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M246.0 86.0L231.3 86.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M224.0 86.0L233.2 81.4L233.2 90.6Z" fill="#1F78C8"/><circle cx="304.0" cy="115.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M300.5 115.0L307.5 115.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M294.0 115.0L279.3 115.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M272.0 115.0L281.2 110.4L281.2 119.6Z" fill="#1F78C8"/><text x="190.0" y="182.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">électrons, en sens inverse de I</text><rect x="385" y="4" width="371" height="204" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="571.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">dans une solution ionique</text><rect x="411.0" y="66.0" width="319.0" height="84.0" rx="12" fill="#EAF4FC" stroke="#64748B" stroke-width="1.1"/><path d="M525.0 54.0L605.8 54.0" stroke="#D63B3B" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M615.0 54.0L603.5 59.8L603.5 48.2Z" fill="#D63B3B"/><text x="633" y="60" font-size="17" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><circle cx="443.0" cy="84.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M439.5 84.0L446.5 84.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M433.0 84.0L420.3 84.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M413.0 84.0L422.2 79.4L422.2 88.6Z" fill="#1F78C8"/><circle cx="479.0" cy="115.0" r="7" fill="#D63B3B" stroke="none" stroke-width="1"/><path d="M475.5 115.0L482.5 115.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M479.0 111.5L479.0 118.5" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M489.0 115.0L501.7 115.0" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M509.0 115.0L499.8 119.6L499.8 110.4Z" fill="#D63B3B"/><circle cx="515.0" cy="94.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M511.5 94.0L518.5 94.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M505.0 94.0L492.3 94.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M485.0 94.0L494.2 89.4L494.2 98.6Z" fill="#1F78C8"/><circle cx="551.0" cy="125.0" r="7" fill="#D63B3B" stroke="none" stroke-width="1"/><path d="M547.5 125.0L554.5 125.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M551.0 121.5L551.0 128.5" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M561.0 125.0L573.7 125.0" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M581.0 125.0L571.8 129.6L571.8 120.4Z" fill="#D63B3B"/><circle cx="587.0" cy="104.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M583.5 104.0L590.5 104.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M577.0 104.0L564.3 104.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M557.0 104.0L566.2 99.4L566.2 108.6Z" fill="#1F78C8"/><circle cx="623.0" cy="135.0" r="7" fill="#D63B3B" stroke="none" stroke-width="1"/><path d="M619.5 135.0L626.5 135.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M623.0 131.5L623.0 138.5" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M633.0 135.0L645.7 135.0" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M653.0 135.0L643.8 139.6L643.8 130.4Z" fill="#D63B3B"/><circle cx="659.0" cy="114.0" r="7" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M655.5 114.0L662.5 114.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M649.0 114.0L636.3 114.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M629.0 114.0L638.2 109.4L638.2 118.6Z" fill="#1F78C8"/><circle cx="695.0" cy="93.0" r="7" fill="#D63B3B" stroke="none" stroke-width="1"/><path d="M691.5 93.0L698.5 93.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M695.0 89.5L695.0 96.5" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M705.0 93.0L717.7 93.0" stroke="#D63B3B" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M725.0 93.0L715.8 97.6L715.8 88.4Z" fill="#D63B3B"/><text x="571.0" y="182.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">cations et anions, en sens opposés</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>Dans un métal, les <b>porteurs de charge</b> sont des <span class="imp nt-hole">électrons</span>, de charge $-e = \pu{-1,60E-19 C}$.</li>
<li>Dans une solution, ce sont des <span class="imp nt-hole">ions</span>, cations et anions.</li>
<li>Le <b>sens conventionnel</b> du courant est celui des charges <span class="imp nt-hole">positives</span>&nbsp;: les électrons avancent en sens inverse.</li>
</ul>
</div>

### L'intensité est un débit {.nt-h3}

<p>Pour mesurer le trafic sur une route, on se place au bord et on compte les voitures. Pour le courant, choisissons une section du fil et comptons la charge qui la traverse. Vingt coulombs en dix secondes, cela fait deux coulombs par seconde.</p>

<div class="nt-lab" id="lab-debit">
<p class="nt-tag"><i class="fa-solid fa-stopwatch"></i>Animation</p>
<p class="nt-lab-title">Se poster au bord et compter</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Intensité d'un courant continu</p>
<p>L'<b>intensité</b> est le <span class="imp nt-hole">débit de charge</span> à travers une section du conducteur&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$I = \dfrac{\Delta q}{\Delta t}$</p>
<ul class="nt-facts">
<li>$\Delta q$, charge électrique qui traverse la section, en <span class="imp nt-hole">coulombs</span> (C)&nbsp;;</li>
<li>$\Delta t$, durée, en secondes (s)&nbsp;;</li>
<li>$I$ en <span class="imp nt-hole">ampères</span> (A)&nbsp;: $\pu{1 A} = \pu{1 C*s-1}$.</li>
</ul>
</div>

<p>Dans la solution, un cation qui part vers la droite et un anion qui part vers la gauche ont le même effet&nbsp;: le côté droit gagne une charge positive, ou perd une charge négative. Les deux contributions s'<b>ajoutent</b>.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Un ampère, combien d'électrons&nbsp;?</p>
<p>Un courant de $\pu{1,0 A}$ parcourt un fil de cuivre. Combien d'électrons traversent une section du fil chaque seconde&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Six milliards de milliards</span></summary>
<div class="nt-d-body">
<p>En une seconde, il passe $\Delta q = I \times \Delta t = \pu{1,0 C}$. Chaque électron en porte $\pu{1,60E-19 C}$ en valeur absolue&nbsp;:</p>
<div class="nt-scroll"><p class="nt-center sy-eq">$N = \dfrac{\Delta q}{e} = \dfrac{1{,}0}{1{,}60 \times 10^{-19}} = 6{,}3 \times 10^{18}$</p></div>
<p>Ils sont si nombreux qu'ils n'ont pas besoin de se presser.</p>
</div>
</details>

### Une réserve de charge&nbsp;: l'ampère-heure {.nt-h3}

<p>Une batterie de téléphone porte la mention $\pu{5000 mA*h}$. C'est une intensité multipliée par une durée, donc une <b>charge</b>&nbsp;: de quoi fournir $\pu{5 A}$ pendant une heure, ou $\pu{0,5 A}$ pendant dix heures.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>$\pu{1 A*h} = \pu{1 A} \times \pu{3600 s} = $ <span class="imp nt-hole">3600 C</span>. L'ampère-heure mesure une charge, pas une énergie.</p>
</div>

## Une source qui fatigue {.nt-h2}

### Les phares qui faiblissent {.nt-h3}

<p>Au moment où le démarreur d'une voiture s'enclenche, les phares baissent. La batterie affiche pourtant 12 V, démarreur ou non. Sa tension dépendrait-elle du courant qu'on lui demande&nbsp;? Mesurons.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Montage : la pile alimente un rhéostat, l’ampèremètre est en série, le voltmètre aux bornes de la pile" font-family="system-ui, sans-serif"><path d="M364.0 110.0L180.0 110.0L180.0 256.0L580.0 256.0L580.0 110.0L396.0 110.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><path d="M290.0 110.0L290.0 42.0L470.0 42.0L470.0 110.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="290.0" cy="110.0" r="4" fill="#334155" stroke="none" stroke-width="1"/><circle cx="470.0" cy="110.0" r="4" fill="#334155" stroke="none" stroke-width="1"/><rect x="373.0" y="90.0" width="14.0" height="40.0" rx="0" fill="#fff" stroke="none" stroke-width="1"/><path d="M374.0 99.0L374.0 121.0" stroke="#4C8A1F" stroke-width="3.8" stroke-linecap="round" fill="none"/><path d="M386.0 88.0L386.0 132.0" stroke="#4C8A1F" stroke-width="2" stroke-linecap="round" fill="none"/><text x="358.0" y="100.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">−</text><text x="403.0" y="100.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><circle cx="380.0" cy="42.0" r="18" fill="#fff" stroke="#4C8A1F" stroke-width="1.9"/><text x="380.0" y="48.0" font-size="17" fill="#4C8A1F" text-anchor="middle" font-weight="600">V</text><circle cx="180.0" cy="183.0" r="18" fill="#fff" stroke="#D63B3B" stroke-width="1.9"/><text x="180.0" y="189.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">A</text><rect x="338.0" y="241.0" width="84.0" height="30.0" rx="2" fill="#fff" stroke="#C2590A" stroke-width="1.9"/><path d="M340.0 288.0L418.8 224.2" stroke="#C2590A" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M424.0 220.0L420.1 228.5L414.9 222.0Z" fill="#C2590A"/><text x="352.0" y="30.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">COM</text><text x="410.0" y="30.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">V</text><text x="170.0" y="152.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">COM</text><text x="170.0" y="222.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">A</text><path d="M580.0 160.0L580.0 196.2" stroke="#D63B3B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M580.0 206.0L573.9 193.7L586.1 193.7Z" fill="#D63B3B"/><text x="602" y="190" font-size="20" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><text x="438.0" y="232.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="400">rhéostat</text><text x="30.0" y="190.0" font-size="15" fill="#D63B3B" text-anchor="start" font-weight="400">en série</text><text x="494.0" y="48.0" font-size="15" fill="#4C8A1F" text-anchor="start" font-weight="400">aux bornes de la pile</text></svg>

<p>Le rhéostat est une résistance réglable&nbsp;: c'est lui qui fixe l'intensité. Le voltmètre lit la tension $U$ aux bornes de la pile, l'ampèremètre l'intensité $I$ qu'elle débite. La courbe donnant $U$ en fonction de $I$ est la <b>caractéristique</b> de la source.</p>

<div class="nt-lab" id="lab-pile">
<p class="nt-tag"><i class="fa-solid fa-car-battery"></i>Animation</p>
<p class="nt-lab-title">Demander de plus en plus de courant</p>
<div class="le-w"></div>
</div>

<p>Plus la pile débite, plus sa tension baisse, et les points s'alignent. Une source <b>idéale</b> donnerait la même tension quelle que soit l'intensité.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Source idéale : la tension ne dépend pas de l’intensité ; source réelle : elle diminue" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">source idéale</text><path d="M68.0 212.0L68.0 68.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M68.0 62.0L72.2 70.4L63.8 70.4Z" fill="#94A3B8"/><path d="M68.0 212.0L311.3 212.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M318.0 212.0L309.6 216.2L309.6 207.8Z" fill="#94A3B8"/><text x="320" y="232" font-size="17" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><text x="54" y="72" font-size="17" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">U</text><path d="M68.0 100.0L290.0 100.0" stroke="#7C5AC2" stroke-width="2.8" stroke-linecap="round" fill="none"/><text x="48" y="106" font-size="20" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">E</text><path d="M194.0 64.0L266.0 64.0" stroke="#334155" stroke-width="1.9" stroke-linecap="round" fill="none"/><circle cx="230.0" cy="64.0" r="18" fill="#fff" stroke="#4C8A1F" stroke-width="1.9"/><path d="M212.0 64.0L248.0 64.0" stroke="#4C8A1F" stroke-width="1.9" stroke-linecap="round" fill="none"/><rect x="385" y="4" width="371" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="571.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">source réelle</text><path d="M449.0 212.0L449.0 68.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M449.0 62.0L453.2 70.4L444.8 70.4Z" fill="#94A3B8"/><path d="M449.0 212.0L692.3 212.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M699.0 212.0L690.6 216.2L690.6 207.8Z" fill="#94A3B8"/><text x="701" y="232" font-size="17" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><text x="435" y="72" font-size="17" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">U</text><path d="M449.0 100.0L671.0 160.0" stroke="#7C5AC2" stroke-width="2.8" stroke-linecap="round" fill="none"/><text x="429" y="106" font-size="20" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">E</text><path d="M575.0 64.0L605.0 64.0" stroke="#334155" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M617.0 64.0L647.0 64.0" stroke="#334155" stroke-width="1.9" stroke-linecap="round" fill="none"/><rect x="604.0" y="44.0" width="14.0" height="40.0" rx="0" fill="#fff" stroke="none" stroke-width="1"/><path d="M605.0 55.2L605.0 72.8" stroke="#4C8A1F" stroke-width="3.8" stroke-linecap="round" fill="none"/><path d="M617.0 46.4L617.0 81.6" stroke="#4C8A1F" stroke-width="2" stroke-linecap="round" fill="none"/><text x="589.0" y="54.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">−</text><text x="634.0" y="54.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><path d="M449.0 100.0L671.0 100.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/></svg>

### Que cache la pile&nbsp;? {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Caractéristique d’une pile : la droite coupe l’axe des tensions en E et descend avec une pente égale à moins r" font-family="system-ui, sans-serif"><path d="M110.0 286.0L700.0 286.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="98.0" y="291.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">0</text><path d="M110.0 236.0L700.0 236.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="98.0" y="241.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">1</text><path d="M110.0 186.0L700.0 186.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="98.0" y="191.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">2</text><path d="M110.0 136.0L700.0 136.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="98.0" y="141.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">3</text><path d="M110.0 86.0L700.0 86.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="98.0" y="91.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">4</text><path d="M110.0 36.0L700.0 36.0" stroke="#E2E8F0" stroke-width="1" stroke-linecap="round" fill="none"/><text x="98.0" y="41.0" font-size="15" fill="#64748B" text-anchor="end" font-weight="400">5</text><text x="110.0" y="308.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">0,0</text><text x="230.0" y="308.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">0,2</text><text x="350.0" y="308.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">0,4</text><text x="470.0" y="308.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">0,6</text><text x="590.0" y="308.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">0,8</text><path d="M110.0 286.0L110.0 22.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M110.0 16.0L114.2 24.4L105.8 24.4Z" fill="#94A3B8"/><path d="M110.0 286.0L723.3 286.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M730.0 286.0L721.6 290.2L721.6 281.8Z" fill="#94A3B8"/><text x="120.0" y="24.0" font-size="15" fill="#4C8A1F" text-anchor="start" font-weight="400">U (V)</text><text x="732.0" y="274.0" font-size="15" fill="#D63B3B" text-anchor="end" font-weight="400">I (A)</text><path d="M110.0 61.0L650.0 115.0" stroke="#7C5AC2" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M145.0 64.2L159.0 64.2" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M152.0 57.2L152.0 71.2" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M193.0 71.5L207.0 71.5" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M200.0 64.5L200.0 78.5" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M259.0 75.1L273.0 75.1" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M266.0 68.1L266.0 82.1" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M343.0 86.0L357.0 86.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M350.0 79.0L350.0 93.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M433.0 92.5L447.0 92.5" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M440.0 85.5L440.0 99.5" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M547.0 106.4L561.0 106.4" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M554.0 99.4L554.0 113.4" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="110.0" cy="61.0" r="8" fill="none" stroke="#4C8A1F" stroke-width="2"/><text x="130" y="47.0" font-size="19" fill="#4C8A1F" text-anchor="start" font-family="Georgia, serif" font-style="italic" font-weight="400">E = 4,5 V</text><path d="M290.0 79.00000000000003V115.0H650.0" fill="none" stroke="#C2590A" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="6 5"/><text x="280.0" y="106.0" font-size="15" fill="#C2590A" text-anchor="end" font-weight="400">−0,72 V</text><text x="470.0" y="139.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="400">+0,60 A</text><text x="470.0" y="176.0" font-size="17" fill="#C2590A" text-anchor="middle" font-weight="600">pente = −0,72 / 0,60 = −1,2 Ω</text></svg>

<p>La droite a pour ordonnée à l'origine $E = \pu{4,5 V}$ et pour pente $\pu{-1,2 V*A-1}$. Son équation est donc $U = 4{,}5 - 1{,}2 \times I$. Le nombre 1,2, une tension divisée par une intensité, se mesure en <b>ohms</b>&nbsp;: c'est une résistance. Tout se passe comme si une source idéale était enfermée avec une résistance dans la même boîte.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="La pile se comporte comme une source idéale de tension E en série avec une résistance r" font-family="system-ui, sans-serif"><rect x="4" y="4" width="300" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="396" y="4" width="360" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="350.0" y="112.0" font-size="31" fill="#1E293B" text-anchor="middle" font-weight="400">⇔</text><path d="M34.0 124.0L148.0 124.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><path d="M160.0 124.0L276.0 124.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><rect x="147.0" y="104.0" width="14.0" height="40.0" rx="0" fill="#fff" stroke="none" stroke-width="1"/><path d="M148.0 113.0L148.0 135.0" stroke="#4C8A1F" stroke-width="3.8" stroke-linecap="round" fill="none"/><path d="M160.0 102.0L160.0 146.0" stroke="#4C8A1F" stroke-width="2" stroke-linecap="round" fill="none"/><text x="132.0" y="114.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">−</text><text x="177.0" y="114.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><path d="M206.0 124.0L226.2 124.0" stroke="#D63B3B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M236.0 124.0L223.7 130.1L223.7 117.9Z" fill="#D63B3B"/><text x="222" y="150" font-size="19" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><path d="M96.0 62.0L202.8 62.0" stroke="#4C8A1F" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M212.0 62.0L200.5 67.8L200.5 56.2Z" fill="#4C8A1F"/><text x="154" y="48" font-size="20" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">U</text><text x="154.0" y="208.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">la vraie pile</text><path d="M414.0 124.0L738.0 124.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="490.0" cy="124.0" r="18" fill="#fff" stroke="#4C8A1F" stroke-width="1.9"/><path d="M472.0 124.0L508.0 124.0" stroke="#4C8A1F" stroke-width="1.9" stroke-linecap="round" fill="none"/><rect x="570.0" y="109.0" width="72.0" height="30.0" rx="2" fill="#fff" stroke="#C2590A" stroke-width="1.9"/><text x="462.0" y="112.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">−</text><text x="518.0" y="112.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><path d="M684.0 124.0L704.2 124.0" stroke="#D63B3B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M714.0 124.0L701.7 130.1L701.7 117.9Z" fill="#D63B3B"/><text x="700" y="150" font-size="19" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><path d="M444.0 82.0L526.8 82.0" stroke="#4C8A1F" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M536.0 82.0L524.5 87.8L524.5 76.2Z" fill="#4C8A1F"/><text x="490" y="70" font-size="20" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">E</text><path d="M652.0 82.0L569.2 82.0" stroke="#C2590A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M560.0 82.0L571.5 76.2L571.5 87.8Z" fill="#C2590A"/><text x="606" y="70" font-size="19" fill="#C2590A" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">r × I</text><path d="M444.0 180.0L640.8 180.0" stroke="#4C8A1F" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M650.0 180.0L638.5 185.8L638.5 174.2Z" fill="#4C8A1F"/><text x="548" y="204" font-size="19" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">U = E − r × I</text><text x="606" y="130" font-size="18" fill="#C2590A" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">r</text><text x="576.0" y="34.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">son modèle</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Modèle d'une source réelle de tension continue</p>
<p>On modélise une source réelle par l'association en <span class="imp nt-hole">série</span> d'une source idéale de tension $E$ et d'une résistance $r$&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$U = E - r \times I$</p>
<ul class="nt-facts">
<li>$E$, <b>tension à vide</b>, en volts&nbsp;: la tension quand l'intensité est <span class="imp nt-hole">nulle</span>&nbsp;;</li>
<li>$r$, <b>résistance interne</b>, en ohms&nbsp;: l'opposé de la <span class="imp nt-hole">pente</span> de la caractéristique.</li>
</ul>
</div>

<p class="nt-note">Personne n'a glissé de résistance dans la pile. Ce sont ses matériaux, et surtout la solution où circulent les ions, qui s'opposent au passage du courant. Quand la pile s'use, $r$ augmente.</p>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: tracer la caractéristique d'une pile</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Réaliser le circuit série&nbsp;: pile, rhéostat, ampèremètre, interrupteur ouvert</span>.</p>
<p class="nt-ece">L'ampèremètre se branche en série, le courant entrant par la borne A (ou mA) et sortant par COM.</p></li>
<li><p><span class="nt-must">Brancher le voltmètre en dérivation aux bornes de la pile</span>.</p>
<p class="nt-ece">Borne V du côté du pôle + de la pile, COM du côté du pôle −.</p></li>
<li><p><span class="nt-must">Régler le rhéostat à sa résistance maximale et choisir les plus grands calibres</span>.</p>
<p class="nt-ece">L'intensité de départ est alors la plus faible possible. On adapte ensuite les calibres aux valeurs lues.</p></li>
<li><p>Faire vérifier le montage, puis <span class="nt-must">fermer l'interrupteur</span>.</p>
<p class="nt-ece">Avant de fermer, relever la tension à vide&nbsp;: c'est le premier point, avec <i>I</i>&nbsp;=&nbsp;0.</p></li>
<li><p><span class="nt-must">Diminuer peu à peu la résistance et noter à chaque fois <i>I</i> et <i>U</i></span>.</p>
<p class="nt-ece">Viser six à huit points bien répartis. Ouvrir l'interrupteur entre deux mesures&nbsp;: une pile qui débite s'échauffe et s'use.</p></li>
<li><p><span class="nt-must">Tracer <i>U</i> en fonction de <i>I</i>, puis modéliser par une fonction affine</span>.</p>
<p class="nt-ece">Le coefficient directeur donne −<i>r</i>, l'ordonnée à l'origine donne <i>E</i>.</p></li>
</ol>
</div>

<p>Confions la modélisation à Python. Remplacez les mesures par les vôtres.</p>

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import numpy as np
import matplotlib.pyplot as plt

# Mesures : intensité (A) et tension aux bornes de la pile (V)
I = np.array([0.07, 0.15, 0.26, 0.40, 0.55, 0.74])
U = np.array([4.44, 4.29, 4.22, 4.00, 3.87, 3.59])

# Droite passant au plus près des points : U = a * I + b
a, b = np.polyfit(I, U, 1)
print("Tension à vide : E =", round(b, 2), "V")
print("Résistance interne : r =", round(-a, 2), "ohm")

plt.plot(I, U, 'k+', markersize=12, label="mesures")
x = np.array([0, 0.9])
plt.plot(x, a * x + b, label="modèle")
plt.xlabel("I (A)")
plt.ylabel("U (V)")
plt.ylim(0, 5)
plt.legend()
plt.show()
{{< /runpython >}}

### Ce que change la résistance interne {.nt-h3}

<ul class="nt-facts">
<li>La tension <b>baisse</b> quand la source débite davantage. Les phares faiblissent, un téléphone presque déchargé s'éteint d'un coup au moment de prendre une photo.</li>
<li>La source <b>chauffe</b>&nbsp;: une partie de l'énergie est perdue à l'intérieur.</li>
<li>L'intensité est <b>limitée</b>. Même en court-circuit, $U = 0$ et elle ne dépasse pas $\dfrac{E}{r}$.</li>
</ul>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Démarrer une voiture avec des piles</p>
<p>Huit piles rondes de $\pu{1,5 V}$ en série donnent bien 12 V, comme la batterie. Le démarreur demande $\pu{200 A}$. Peut-on démarrer la voiture avec les piles&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Impossible</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="Huit piles rondes et une batterie de voiture : même tension à vide, mais une résistance interne deux cents fois plus grande pour les piles" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">huit piles rondes</text><rect x="52.0" y="64.0" width="24.0" height="56.0" rx="4" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="60.0" y="58.0" width="8.0" height="7.0" rx="1" fill="#CBD5E1" stroke="#8A6414" stroke-width="1.1"/><rect x="52.0" y="98.0" width="24.0" height="22.0" rx="4" fill="#475569" stroke="none" stroke-width="1"/><rect x="88.0" y="64.0" width="24.0" height="56.0" rx="4" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="96.0" y="58.0" width="8.0" height="7.0" rx="1" fill="#CBD5E1" stroke="#8A6414" stroke-width="1.1"/><rect x="88.0" y="98.0" width="24.0" height="22.0" rx="4" fill="#475569" stroke="none" stroke-width="1"/><rect x="124.0" y="64.0" width="24.0" height="56.0" rx="4" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="132.0" y="58.0" width="8.0" height="7.0" rx="1" fill="#CBD5E1" stroke="#8A6414" stroke-width="1.1"/><rect x="124.0" y="98.0" width="24.0" height="22.0" rx="4" fill="#475569" stroke="none" stroke-width="1"/><rect x="160.0" y="64.0" width="24.0" height="56.0" rx="4" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="168.0" y="58.0" width="8.0" height="7.0" rx="1" fill="#CBD5E1" stroke="#8A6414" stroke-width="1.1"/><rect x="160.0" y="98.0" width="24.0" height="22.0" rx="4" fill="#475569" stroke="none" stroke-width="1"/><rect x="196.0" y="64.0" width="24.0" height="56.0" rx="4" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="204.0" y="58.0" width="8.0" height="7.0" rx="1" fill="#CBD5E1" stroke="#8A6414" stroke-width="1.1"/><rect x="196.0" y="98.0" width="24.0" height="22.0" rx="4" fill="#475569" stroke="none" stroke-width="1"/><rect x="232.0" y="64.0" width="24.0" height="56.0" rx="4" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="240.0" y="58.0" width="8.0" height="7.0" rx="1" fill="#CBD5E1" stroke="#8A6414" stroke-width="1.1"/><rect x="232.0" y="98.0" width="24.0" height="22.0" rx="4" fill="#475569" stroke="none" stroke-width="1"/><rect x="268.0" y="64.0" width="24.0" height="56.0" rx="4" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="276.0" y="58.0" width="8.0" height="7.0" rx="1" fill="#CBD5E1" stroke="#8A6414" stroke-width="1.1"/><rect x="268.0" y="98.0" width="24.0" height="22.0" rx="4" fill="#475569" stroke="none" stroke-width="1"/><rect x="304.0" y="64.0" width="24.0" height="56.0" rx="4" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.1"/><rect x="312.0" y="58.0" width="8.0" height="7.0" rx="1" fill="#CBD5E1" stroke="#8A6414" stroke-width="1.1"/><rect x="304.0" y="98.0" width="24.0" height="22.0" rx="4" fill="#475569" stroke="none" stroke-width="1"/><text x="190.0" y="154.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">E = 12 V</text><text x="190.0" y="182.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">r = 1,6 Ω</text><text x="190.0" y="222.0" font-size="18" fill="#D63B3B" text-anchor="middle" font-weight="600">au mieux 7,5 A</text><rect x="385" y="4" width="371" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="571.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">batterie de voiture</text><rect x="491.0" y="66.0" width="160.0" height="58.0" rx="6" fill="#CBD5E1" stroke="#475569" stroke-width="1.32"/><rect x="511.0" y="56.0" width="20.0" height="12.0" rx="2" fill="#94A3B8" stroke="#475569" stroke-width="1.1"/><rect x="611.0" y="56.0" width="20.0" height="12.0" rx="2" fill="#94A3B8" stroke="#475569" stroke-width="1.1"/><text x="521.0" y="96.0" font-size="23" fill="#1E293B" text-anchor="middle" font-weight="400">−</text><text x="621.0" y="96.0" font-size="23" fill="#1E293B" text-anchor="middle" font-weight="400">+</text><text x="571.0" y="154.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">E = 12 V</text><text x="571.0" y="182.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">r = 0,008 Ω</text><text x="571.0" y="222.0" font-size="18" fill="#D63B3B" text-anchor="middle" font-weight="600">plus de 1000 A</text></svg>
<p>Chaque pile a une résistance interne voisine de $\pu{0,2 \Omega}$, soit $\pu{1,6 \Omega}$ pour les huit. En court-circuit, elles ne fourniraient que $\dfrac{12}{1{,}6} = \pu{7,5 A}$. La batterie, elle, a une résistance interne de quelques milliohms. En débitant $\pu{200 A}$, elle garde une tension $U = 12 - 0{,}008 \times 200 = \pu{10,4 V}$. C'est assez pour le démarreur, et un peu juste pour les phares.</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-source">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Charge, tension à vide, résistance interne</p>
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

## Énergie et puissance {.nt-h2}

### La puissance est un débit d'énergie {.nt-h3}

<p>Une bouilloire et une lampe peuvent consommer la même énergie. La bouilloire s'en charge en trois minutes, la lampe y passe dix heures. La <b>puissance</b> mesure la rapidité avec laquelle l'énergie est transférée.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Puissance et énergie</p>
<p class="nt-center nt-hole-bloc">$E = P \times \Delta t$</p>
<ul class="nt-facts">
<li>$E$, énergie, en <span class="imp nt-hole">joules</span> (J)&nbsp;;</li>
<li>$P$, puissance, en <span class="imp nt-hole">watts</span> (W)&nbsp;: $\pu{1 W} = \pu{1 J*s-1}$&nbsp;;</li>
<li>$\Delta t$, durée, en secondes (s).</li>
</ul>
</div>

<p>Sur une facture d'électricité, le joule est bien trop petit. On compte en <b>kilowattheures</b>&nbsp;: l'énergie transférée en une heure avec une puissance d'un kilowatt.</p>

<div class="nt-scroll"><p class="nt-center sy-eq">$\pu{1 kW*h} = \pu{1E3 W} \times \pu{3600 s} = \pu{3,6E6 J}$</p></div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 240" role="img" aria-label="Un kilowattheure : un radiateur pendant une heure, une lampe pendant cent heures, ou une voiture d’une tonne hissée à plus de trois cents mètres" font-family="system-ui, sans-serif"><rect x="4" y="4" width="246" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="257" y="4" width="246" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="510" y="4" width="246" height="232" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="75.0" y="52.0" width="104.0" height="64.0" rx="8" fill="#F1F5F9" stroke="#C2590A" stroke-width="2"/><path d="M93.0 64.0L93.0 104.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M110.0 64.0L110.0 104.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M127.0 64.0L127.0 104.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M144.0 64.0L144.0 104.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M161.0 64.0L161.0 104.0" stroke="#C2590A" stroke-width="2" stroke-linecap="round" fill="none"/><text x="127.0" y="158.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">radiateur de 1000 W</text><text x="127.0" y="184.0" font-size="16" fill="#64748B" text-anchor="middle" font-weight="400">pendant 1 h</text><circle cx="380.0" cy="86.0" r="43.4" fill="#FBBF24" stroke="none" stroke-width="1" opacity=".3"/><circle cx="380.0" cy="86.0" r="28" fill="#FBBF24" stroke="#334155" stroke-width="1.9"/><path d="M360.2 66.2L399.8 105.8" stroke="#334155" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M360.2 105.8L399.8 66.2" stroke="#334155" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><text x="380.0" y="158.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">lampe de 10 W</text><text x="380.0" y="184.0" font-size="16" fill="#64748B" text-anchor="middle" font-weight="400">pendant 100 h</text><g transform="translate(639 84) scale(0.95)"><path d="M-60 40L-14 -36L6 -8L20 -26L62 40Z" fill="#CFE3BE" stroke="#4C8A1F" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><path d="M-14 -36L-26 -16L-16 -20L-8 -12L-3 -21Z" fill="#fff" stroke="#4C8A1F" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/></g><g transform="translate(587 112) scale(0.42)"></g><g transform="translate(563 112) scale(0.42)"><path d="M-62 6Q-64 -10 -46 -13L-28 -17Q-14 -38 8 -38H24Q42 -38 52 -16Q66 -12 64 6Z" fill="#F7E6B5" stroke="#8A6414" stroke-width="1.4300000000000002" stroke-linejoin="round" stroke-linecap="round"/><path d="M-18 -18Q-8 -31 6 -31V-18ZM12 -31H24Q34 -30 41 -18H12Z" fill="#DDEFFB" stroke="#8A6414" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-36.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="-36.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/><circle cx="38.0" cy="7.0" r="11" fill="#475569" stroke="#1E293B" stroke-width="1.1"/><circle cx="38.0" cy="7.0" r="4" fill="#CBD5E1" stroke="none" stroke-width="1"/></g><path d="M535.0 112.0L535.0 61.0" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M535.0 52.0L540.6 63.2L529.4 63.2Z" fill="#4C8A1F"/><text x="633.0" y="158.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">voiture d’une tonne</text><text x="633.0" y="184.0" font-size="16" fill="#64748B" text-anchor="middle" font-weight="400">hissée de 360 m</text><text x="380.0" y="222.0" font-size="17" fill="#4C8A1F" text-anchor="middle" font-weight="600">1 kWh = 3,6 MJ</text></svg>

<p>Un kilowattheure coûte une vingtaine de centimes et suffirait à hisser une voiture au sommet de la tour Eiffel. L'énergie électrique est étonnamment bon marché.</p>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Le kilowatt est une puissance, le kilowattheure une énergie. Écrire «&nbsp;kW/h&nbsp;» n'a pas de sens ici&nbsp;: on <b>multiplie</b> par la durée, on ne divise pas.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Échelle des puissances, du microwatt au gigawatt" font-family="system-ui, sans-serif"><path d="M50.0 170.0L732.0 170.0" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M50.0 162.0L50.0 178.0" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><text x="50.0" y="200.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">1 mW</text><path d="M215.0 162.0L215.0 178.0" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><text x="215.0" y="200.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">1 W</text><path d="M380.0 162.0L380.0 178.0" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><text x="380.0" y="200.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">1 kW</text><path d="M545.0 162.0L545.0 178.0" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><text x="545.0" y="200.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">1 MW</text><path d="M710.0 162.0L710.0 178.0" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" fill="none"/><text x="710.0" y="200.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">1 GW</text><path d="M50.0 166.0L50.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M105.0 166.0L105.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M160.0 166.0L160.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M215.0 166.0L215.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M270.0 166.0L270.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M325.0 166.0L325.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M380.0 166.0L380.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M435.0 166.0L435.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M490.0 166.0L490.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M545.0 166.0L545.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M600.0 166.0L600.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M655.0 166.0L655.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M710.0 166.0L710.0 174.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><path d="M121.5 170.0L121.5 130.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="121.5" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="121.5" y="106.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">laser</text><text x="121.5" y="124.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">de lecture</text><path d="M264.5 170.0L264.5 130.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="264.5" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="264.5" y="106.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">lampe</text><text x="264.5" y="124.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">à DEL</text><path d="M286.5 170.0L286.5 216.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="286.5" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="286.5" y="234.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">chargeur</text><text x="286.5" y="252.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">de téléphone</text><path d="M325.0 170.0L325.0 84.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="325.0" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="325.0" y="60.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">corps humain</text><text x="325.0" y="78.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">100 W</text><path d="M396.5 170.0L396.5 130.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="396.5" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="396.5" y="106.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">bouilloire</text><text x="396.5" y="124.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">2 kW</text><path d="M426.8 170.0L426.8 216.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="426.8" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="426.8" y="234.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">plaque</text><text x="426.8" y="252.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">de cuisson</text><path d="M490.0 170.0L490.0 130.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="490.0" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="490.0" y="106.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">moteur</text><text x="490.0" y="124.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">de voiture</text><path d="M572.5 170.0L572.5 216.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="572.5" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="572.5" y="234.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">éolienne</text><text x="572.5" y="252.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">terrestre</text><path d="M597.2 170.0L597.2 130.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="597.2" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="597.2" y="106.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">TGV</text><text x="597.2" y="124.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">9 MW</text><path d="M710.0 170.0L710.0 130.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="3 4"/><circle cx="710.0" cy="170.0" r="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="710.0" y="106.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">réacteur</text><text x="710.0" y="124.0" font-size="13.5" fill="#64748B" text-anchor="middle" font-weight="400">nucléaire</text></svg>

<p class="nt-note">Chaque graduation principale multiplie la puissance par mille. À retenir&nbsp;: quelques watts pour une lampe, 100 W pour un corps humain au repos, 2 kW pour une bouilloire, 1 GW pour un réacteur nucléaire.</p>

### Joules par coulomb {.nt-h3}

<p>Combien d'énergie une lampe reçoit-elle chaque seconde&nbsp;? Suivons les charges. Une tension de 12 V signifie que chaque coulomb cède 12 joules en traversant la lampe. L'intensité donne le nombre de coulombs qui passent chaque seconde. Il ne reste qu'à multiplier.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 220" role="img" aria-label="Chaque coulomb arrive avec douze joules, les dépose dans la lampe et repart" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="212" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M40.0 96.0L722.0 96.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="380.0" cy="96.0" r="52.7" fill="#FBBF24" stroke="none" stroke-width="1" opacity=".3"/><circle cx="380.0" cy="96.0" r="34" fill="#FBBF24" stroke="#334155" stroke-width="1.9"/><path d="M356.0 72.0L404.0 120.0" stroke="#334155" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M356.0 120.0L404.0 72.0" stroke="#334155" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><circle cx="110.0" cy="96.0" r="19" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.32"/><text x="110.0" y="101.0" font-size="14" fill="#17609F" text-anchor="middle" font-weight="600">1 C</text><rect x="88.0" y="46.0" width="44.0" height="24.0" rx="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="110.0" y="63.0" font-size="14" fill="#5B430C" text-anchor="middle" font-weight="600">12 J</text><circle cx="198.0" cy="96.0" r="19" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.32"/><text x="198.0" y="101.0" font-size="14" fill="#17609F" text-anchor="middle" font-weight="600">1 C</text><rect x="176.0" y="46.0" width="44.0" height="24.0" rx="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="198.0" y="63.0" font-size="14" fill="#5B430C" text-anchor="middle" font-weight="600">12 J</text><circle cx="286.0" cy="96.0" r="19" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.32"/><text x="286.0" y="101.0" font-size="14" fill="#17609F" text-anchor="middle" font-weight="600">1 C</text><rect x="264.0" y="46.0" width="44.0" height="24.0" rx="6" fill="#FBBF24" stroke="#8A6414" stroke-width="1.1"/><text x="286.0" y="63.0" font-size="14" fill="#5B430C" text-anchor="middle" font-weight="600">12 J</text><circle cx="478.0" cy="96.0" r="19" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.32"/><text x="478.0" y="101.0" font-size="14" fill="#17609F" text-anchor="middle" font-weight="600">1 C</text><circle cx="566.0" cy="96.0" r="19" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.32"/><text x="566.0" y="101.0" font-size="14" fill="#17609F" text-anchor="middle" font-weight="600">1 C</text><circle cx="654.0" cy="96.0" r="19" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.32"/><text x="654.0" y="101.0" font-size="14" fill="#17609F" text-anchor="middle" font-weight="600">1 C</text><path d="M24.0 150.0L74.6 150.0" stroke="#D63B3B" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M84.0 150.0L72.2 155.9L72.2 144.1Z" fill="#D63B3B"/><text x="102" y="157" font-size="19" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><text x="116.0" y="156.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">: coulombs par seconde</text><text x="488" y="157" font-size="19" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">U</text><text x="504.0" y="156.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">: joules par coulomb</text><text x="380.0" y="196.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">coulombs par seconde × joules par coulomb = joules par seconde</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Puissance électrique</p>
<p>Un dipôle soumis à la tension $U$ et parcouru par un courant d'intensité $I$ reçoit, ou fournit, la puissance&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$P = U \times I$</p>
<p>avec $P$ en watts, $U$ en <span class="imp nt-hole">volts</span> et $I$ en <span class="imp nt-hole">ampères</span>.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: exploiter une plaque signalétique</p>
<p>Une bouilloire porte l'indication «&nbsp;230 V, 2000 W&nbsp;». Elle met 3 min à faire bouillir l'eau.</p>
<ol class="nt-steps">
<li><p><b>Intensité</b>&nbsp;: $I = \dfrac{P}{U} = \dfrac{2000}{230} = \pu{8,7 A}$. Une prise en supporte 16.</p></li>
<li><p><b>Énergie en joules</b>&nbsp;: $\Delta t = \pu{180 s}$, donc $E = 2000 \times 180 = \pu{3,6E5 J}$.</p></li>
<li><p><b>Énergie en kilowattheures</b>&nbsp;: $E = 2{,}0 \times \dfrac{3}{60} = \pu{0,10 kW*h}$, soit environ deux centimes.</p></li>
</ol>
</div>

### Le compte est toujours juste {.nt-h3}

<p>L'énergie ne se crée pas et ne disparaît pas. Chaque seconde, ce que le générateur fournit se retrouve dans les récepteurs, au joule près.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Le générateur fournit exactement la somme des puissances reçues par les récepteurs" font-family="system-ui, sans-serif"><path d="M60.0 50.0L330.0 50.0L330.0 250.0L60.0 250.0L60.0 50.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="60.0" cy="150.0" r="18" fill="#fff" stroke="#4C8A1F" stroke-width="1.9"/><path d="M60.0 132.0L60.0 168.0" stroke="#4C8A1F" stroke-width="1.9" stroke-linecap="round" fill="none"/><rect x="163.0" y="36.0" width="66.0" height="28.0" rx="2" fill="#fff" stroke="#C2590A" stroke-width="1.9"/><circle cx="330.0" cy="104.0" r="31.0" fill="#FBBF24" stroke="none" stroke-width="1" opacity=".3"/><circle cx="330.0" cy="104.0" r="20" fill="#FBBF24" stroke="#334155" stroke-width="1.9"/><path d="M315.9 89.9L344.1 118.1" stroke="#334155" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><path d="M315.9 118.1L344.1 89.9" stroke="#334155" stroke-width="1.4300000000000002" stroke-linecap="round" fill="none"/><circle cx="330.0" cy="196.0" r="18" fill="#fff" stroke="#1F78C8" stroke-width="1.9"/><text x="330.0" y="202.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">M</text><text x="196" y="90" font-size="19" fill="#C2590A" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">R</text><text x="366.0" y="109.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">lampe</text><text x="366.0" y="201.0" font-size="15" fill="#64748B" text-anchor="start" font-weight="400">moteur</text><path d="M90.0 50.0L120.2 50.0" stroke="#D63B3B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M130.0 50.0L117.7 56.1L117.7 43.9Z" fill="#D63B3B"/><rect x="476.0" y="70.0" width="70.0" height="150.0" rx="0" fill="#8CC47A" stroke="none" stroke-width="1"/><path d="M546.0 70.0C603.0 70.0 603.0 44.0 660.0 44.0V84.0C603.0 84.0 603.0 110.0 546.0 110.0Z" fill="#FBBF24" opacity="0.85"/><path d="M546.0 110.0C603.0 110.0 603.0 112.0 660.0 112.0V192.0C603.0 192.0 603.0 190.0 546.0 190.0Z" fill="#7DB6E8" opacity="0.85"/><path d="M546.0 190.0C603.0 190.0 603.0 222.0 660.0 222.0V252.0C603.0 252.0 603.0 220.0 546.0 220.0Z" fill="#F0A56B" opacity="0.85"/><text x="511.0" y="150.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">15 W</text><text x="668.0" y="70.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">4 W</text><text x="668.0" y="158.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">8 W</text><text x="668.0" y="243.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">3 W</text><text x="511.0" y="246.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="400">fournie</text><text x="690.0" y="276.0" font-size="16" fill="#1E293B" text-anchor="end" font-weight="600">15 = 4 + 8 + 3</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p><b>Bilan de puissance</b>&nbsp;: la puissance électrique fournie par le générateur est égale à la <span class="imp nt-hole">somme</span> des puissances reçues par les récepteurs, qu'ils soient en série ou en dérivation.</p>
</div>

<div class="nt-lab" id="lab-bilan">
<p class="nt-tag"><i class="fa-solid fa-diagram-project"></i>Animation</p>
<p class="nt-lab-title">Où passe la puissance ?</p>
<div class="le-w"></div>
</div>

<p>Avec un générateur réel, la résistance interne $r$ compte comme un récepteur de plus. En multipliant $U = E - r\,I$ par $I$, on lit directement le bilan&nbsp;:</p>

<div class="nt-scroll"><p class="nt-center sy-eq">$\underbrace{E \times I}_{\text{source idéale}} = \underbrace{U \times I}_{\text{vers le circuit}} + \underbrace{r \times I^2}_{\text{chaleur dans la source}}$</p></div>

## L'effet Joule {.nt-h2}

### Des électrons qui se cognent {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 214" role="img" aria-label="Dans un conducteur, les électrons heurtent les ions du métal, qui s’agitent davantage : le conducteur chauffe" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="206" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">courant faible</text><rect x="30.0" y="54.0" width="319.0" height="100.0" rx="12" fill="#FBF5EE" stroke="#64748B" stroke-width="1.1"/><circle cx="62.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="62.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="113.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="113.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="164.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="164.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="215.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="215.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="266.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="266.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="317.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="317.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><circle cx="84.0" cy="104.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M81.0 104.0L87.0 104.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M75.0 104.0L70.3 104.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M63.0 104.0L72.2 99.4L72.2 108.6Z" fill="#1F78C8"/><circle cx="172.0" cy="102.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M169.0 102.0L175.0 102.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M163.0 102.0L158.3 102.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M151.0 102.0L160.2 97.4L160.2 106.6Z" fill="#1F78C8"/><circle cx="260.0" cy="104.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M257.0 104.0L263.0 104.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M251.0 104.0L246.3 104.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M239.0 104.0L248.2 99.4L248.2 108.6Z" fill="#1F78C8"/><text x="190.0" y="184.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">peu de chocs : le fil tiédit</text><rect x="385" y="4" width="371" height="206" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="571.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">courant fort</text><rect x="411.0" y="54.0" width="319.0" height="100.0" rx="12" fill="#FBDCC2" stroke="#64748B" stroke-width="1.1"/><circle cx="443.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M426 71Q421 80 426 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M460 71Q465 80 460 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="443.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M426 119Q421 128 426 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M460 119Q465 128 460 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="494.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M477 71Q472 80 477 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M511 71Q516 80 511 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="494.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M477 119Q472 128 477 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M511 119Q516 128 511 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="545.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M528 71Q523 80 528 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M562 71Q567 80 562 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="545.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M528 119Q523 128 528 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M562 119Q567 128 562 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="596.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M579 71Q574 80 579 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M613 71Q618 80 613 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="596.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M579 119Q574 128 579 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M613 119Q618 128 613 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="647.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M630 71Q625 80 630 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M664 71Q669 80 664 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="647.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M630 119Q625 128 630 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M664 119Q669 128 664 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="698.0" cy="80.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M681 71Q676 80 681 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M715 71Q720 80 715 89" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="698.0" cy="128.0" r="12" fill="#EBD9C6" stroke="none" stroke-width="1"/><path d="M681 119Q676 128 681 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><path d="M715 119Q720 128 715 137" fill="none" stroke="#C2590A" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round"/><circle cx="465.0" cy="104.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M462.0 104.0L468.0 104.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M456.0 104.0L443.3 104.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M436.0 104.0L445.2 99.4L445.2 108.6Z" fill="#1F78C8"/><circle cx="503.0" cy="102.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M500.0 102.0L506.0 102.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M494.0 102.0L481.3 102.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M474.0 102.0L483.2 97.4L483.2 106.6Z" fill="#1F78C8"/><circle cx="541.0" cy="104.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M538.0 104.0L544.0 104.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M532.0 104.0L519.3 104.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M512.0 104.0L521.2 99.4L521.2 108.6Z" fill="#1F78C8"/><circle cx="579.0" cy="102.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M576.0 102.0L582.0 102.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M570.0 102.0L557.3 102.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M550.0 102.0L559.2 97.4L559.2 106.6Z" fill="#1F78C8"/><circle cx="617.0" cy="104.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M614.0 104.0L620.0 104.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M608.0 104.0L595.3 104.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M588.0 104.0L597.2 99.4L597.2 108.6Z" fill="#1F78C8"/><circle cx="655.0" cy="102.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M652.0 102.0L658.0 102.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M646.0 102.0L633.3 102.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M626.0 102.0L635.2 97.4L635.2 106.6Z" fill="#1F78C8"/><circle cx="693.0" cy="104.0" r="6" fill="#1F78C8" stroke="none" stroke-width="1"/><path d="M690.0 104.0L696.0 104.0" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M684.0 104.0L671.3 104.0" stroke="#1F78C8" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M664.0 104.0L673.2 99.4L673.2 108.6Z" fill="#1F78C8"/><text x="571.0" y="184.0" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">plus de chocs, et plus violents : il chauffe</text></svg>

<p>Poussés par la source, les électrons heurtent sans arrêt les ions du métal et leur cèdent l'énergie qu'ils viennent de recevoir. Les ions s'agitent davantage&nbsp;: le conducteur <b>chauffe</b>. C'est l'effet Joule.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 190" role="img" aria-label="Conducteur ohmique : tension, intensité, chaleur" font-family="system-ui, sans-serif"><path d="M150.0 110.0L610.0 110.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><rect x="315.0" y="85.0" width="130.0" height="50.0" rx="2" fill="#fff" stroke="#C2590A" stroke-width="1.9"/><text x="380" y="118" font-size="22" fill="#C2590A" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">R</text><path d="M200.0 110.0L229.3 110.0" stroke="#D63B3B" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M240.0 110.0L226.7 116.7L226.7 103.3Z" fill="#D63B3B"/><text x="222" y="92" font-size="21" fill="#D63B3B" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">I</text><path d="M480.0 56.0L289.0 56.0" stroke="#4C8A1F" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M280.0 56.0L291.2 50.4L291.2 61.6Z" fill="#4C8A1F"/><text x="380" y="42" font-size="20" fill="#4C8A1F" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="400">U = R × I</text><path d="M340 146q8 8 0 16t0 16" fill="none" stroke="#C2590A" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M380 146q8 8 0 16t0 16" fill="none" stroke="#C2590A" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M420 146q8 8 0 16t0 16" fill="none" stroke="#C2590A" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="476.0" y="172.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="400">toute l’énergie reçue finit en chaleur</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Puissance dissipée par effet Joule</p>
<p>Un conducteur ohmique suit la loi d'Ohm, $U = R \times I$, et convertit toute l'énergie électrique reçue en énergie <span class="imp nt-hole">thermique</span>&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$P_J = U \times I = R\,I^2 = \dfrac{U^2}{R}$</p>
<p>avec $R$ en ohms (Ω), $I$ en ampères, $U$ en volts et $P_J$ en watts. Pendant une durée $\Delta t$, l'énergie dissipée vaut $E_J = R\,I^2\,\Delta t$.</p>
</div>

<p>Le <b>carré</b> est redoutable&nbsp;: doubler l'intensité, c'est quadrupler l'échauffement. Deux fois plus d'électrons se cognent, et chacun cède deux fois plus d'énergie.</p>

### Grande ou petite résistance&nbsp;? {.nt-h3}

<p>La relation $P = R\,I^2$ dit qu'une grande résistance chauffe plus. La relation $P = \dfrac{U^2}{R}$ dit le contraire. Laquelle croire&nbsp;?</p>

<div class="nt-lab" id="lab-joule">
<p class="nt-tag"><i class="fa-solid fa-fire"></i>Animation</p>
<p class="nt-lab-title">Deux résistances, un générateur</p>
<div class="le-w"></div>
</div>

<p>Les deux. Tout dépend de ce que les résistances ont en commun.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 250" role="img" aria-label="En série, même intensité : la grande résistance chauffe le plus ; en dérivation, même tension : la petite chauffe le plus" font-family="system-ui, sans-serif"><rect x="4" y="4" width="371" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="190.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">en série : même I</text><path d="M54.0 72.0L324.0 72.0L324.0 180.0L54.0 180.0L54.0 72.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="54.0" cy="126.0" r="18" fill="#fff" stroke="#4C8A1F" stroke-width="1.9"/><path d="M54.0 108.0L54.0 144.0" stroke="#4C8A1F" stroke-width="1.9" stroke-linecap="round" fill="none"/><rect x="114.0" y="59.0" width="40.0" height="26.0" rx="2" fill="#FCEBDD" stroke="#C2590A" stroke-width="1.9"/><rect x="202.0" y="59.0" width="84.0" height="26.0" rx="2" fill="#F0A56B" stroke="#C2590A" stroke-width="1.9"/><text x="134.0" y="108.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="400">2 Ω</text><text x="244.0" y="108.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="400">8 Ω</text><path d="M324.0 106.0L324.0 134.2" stroke="#D63B3B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M324.0 144.0L317.9 131.7L330.1 131.7Z" fill="#D63B3B"/><text x="190.0" y="226.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">la grande chauffe le plus</text><rect x="385" y="4" width="371" height="242" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="571.0" y="32.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">en dérivation : même U</text><path d="M435.0 58.0L685.0 58.0L685.0 194.0L435.0 194.0L435.0 58.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><path d="M565.0 58.0L565.0 194.0" fill="none" stroke="#334155" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><circle cx="435.0" cy="126.0" r="18" fill="#fff" stroke="#4C8A1F" stroke-width="1.9"/><path d="M435.0 108.0L435.0 144.0" stroke="#4C8A1F" stroke-width="1.9" stroke-linecap="round" fill="none"/><rect x="552.0" y="106.0" width="26.0" height="40.0" rx="2" fill="#F0A56B" stroke="#C2590A" stroke-width="1.9"/><rect x="672.0" y="84.0" width="26.0" height="84.0" rx="2" fill="#FCEBDD" stroke="#C2590A" stroke-width="1.9"/><text x="589.0" y="131.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="400">2 Ω</text><text x="709.0" y="131.0" font-size="15" fill="#C2590A" text-anchor="start" font-weight="400">8 Ω</text><text x="571.0" y="226.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">la petite chauffe le plus</text></svg>

<p>Un radiateur branché sur le secteur reçoit toujours 230 V&nbsp;: pour chauffer plus, il lui faut une résistance plus <b>petite</b>. Dans un grille-pain, le fil chauffant et le cordon sont en série&nbsp;: le fil, bien plus résistant, rougit pendant que le cordon reste froid.</p>

### Chasser les pertes {.nt-h3}

<p>Une ligne électrique est une longue résistance. Pour livrer la même puissance $P = U \times I$, on peut choisir une grande intensité ou une grande tension. Multiplier $U$ par 20 divise $I$ par 20, et les pertes $R\,I^2$ par 400.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 300" role="img" aria-label="Même puissance transportée : vingt fois plus de tension, vingt fois moins d’intensité, quatre cents fois moins de pertes" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="142" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><g transform="translate(190 80) scale(0.82)"><path d="M-16 60L0 -44L16 60M-30 -18H30M-22 -34H22M-10 20L12 34M10 20L-12 34" fill="none" stroke="#64748B" stroke-width="2.1951219512195124" stroke-linejoin="round" stroke-linecap="round"/></g><g transform="translate(430 80) scale(0.82)"><path d="M-16 60L0 -44L16 60M-30 -18H30M-22 -34H22M-10 20L12 34M10 20L-12 34" fill="none" stroke="#64748B" stroke-width="2.1951219512195124" stroke-linejoin="round" stroke-linecap="round"/></g><path d="M60 66Q125.0 80 171.96 66Q310.0 84 411.96 66Q495 80 560 66" fill="none" stroke="#334155" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><path d="M60 54Q125.0 68 176.06 54Q310.0 72 416.06 54Q495 68 560 54" fill="none" stroke="#334155" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><text x="310.0" y="38.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">U = 20 kV</text><text x="310.0" y="126.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">I = 5000 A</text><rect x="612.0" y="40.8" width="60.0" height="67.2" rx="2" fill="#F0A56B" stroke="none" stroke-width="1"/><text x="642.0" y="132.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">pertes : 100 MW</text><text x="34.0" y="108.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">100 MW</text><rect x="4" y="154" width="752" height="142" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><g transform="translate(190 230) scale(0.82)"><path d="M-16 60L0 -44L16 60M-30 -18H30M-22 -34H22M-10 20L12 34M10 20L-12 34" fill="none" stroke="#64748B" stroke-width="2.1951219512195124" stroke-linejoin="round" stroke-linecap="round"/></g><g transform="translate(430 230) scale(0.82)"><path d="M-16 60L0 -44L16 60M-30 -18H30M-22 -34H22M-10 20L12 34M10 20L-12 34" fill="none" stroke="#64748B" stroke-width="2.1951219512195124" stroke-linejoin="round" stroke-linecap="round"/></g><path d="M60 216Q125.0 230 171.96 216Q310.0 234 411.96 216Q495 230 560 216" fill="none" stroke="#334155" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><path d="M60 204Q125.0 218 176.06 204Q310.0 222 416.06 204Q495 218 560 204" fill="none" stroke="#334155" stroke-width="1.32" stroke-linejoin="round" stroke-linecap="round"/><text x="310.0" y="188.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">U = 400 kV</text><text x="310.0" y="276.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">I = 250 A</text><rect x="612.0" y="246.0" width="60.0" height="3.0" rx="2" fill="#F0A56B" stroke="none" stroke-width="1"/><text x="642.0" y="282.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="600">pertes : 0,25 MW</text><text x="34.0" y="258.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="600">100 MW</text></svg>

<p class="nt-note">Exemple pour une ligne de résistance 4 Ω, traitée ici comme une ligne en courant continu. À 20 kV, on perdrait autant de puissance qu'on en livre.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi dérouler entièrement une rallonge&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Une rallonge de 25 m a une résistance d'environ $\pu{0,6 \Omega}$, aller et retour. Avec un radiateur et un four branchés dessus, l'intensité atteint $\pu{16 A}$, et la rallonge dissipe $0{,}6 \times 16^2 = \pu{150 W}$. Déroulée, elle tiédit. Enroulée, la chaleur reste piégée au cœur de l'enrouleur et la gaine peut fondre.</p>
</div>
</details>

## Le rendement {.nt-h2}

### Utile ou perdue {.nt-h3}

<p>Une ampoule à filament sert à éclairer. Elle chauffe pourtant vingt fois plus qu'elle n'éclaire. L'énergie n'a pas disparu, mais elle n'a pas pris la forme voulue.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 230" role="img" aria-label="Convertisseur : l’énergie fournie se partage entre énergie utile et énergie dissipée" font-family="system-ui, sans-serif"><path d="M30.0 56.0C165.0 56.0 165.0 56.0 300.0 56.0V152.0C165.0 152.0 165.0 152.0 30.0 152.0Z" fill="#8CC47A" opacity="0.85"/><path d="M420.0 56.0C570.0 56.0 570.0 40.0 720.0 40.0V102.0C570.0 102.0 570.0 118.0 420.0 118.0Z" fill="#7DB6E8" opacity="0.85"/><path d="M420.0 118.0C535.0 118.0 535.0 168.0 650.0 168.0V202.0C535.0 202.0 535.0 152.0 420.0 152.0Z" fill="#F0A56B" opacity="0.85"/><rect x="290.0" y="36.0" width="140.0" height="136.0" rx="68" fill="#fff" stroke="#94A3B8" stroke-width="2"/><text x="360.0" y="110.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">convertisseur</text><text x="152.0" y="110.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">énergie fournie</text><text x="590.0" y="78.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">énergie utile</text><text x="590.0" y="216.0" font-size="15" fill="#C2590A" text-anchor="middle" font-weight="400">énergie dissipée : de la chaleur</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Rendement d'un convertisseur</p>
<p>Un <b>convertisseur</b> reçoit de l'énergie sous une forme et la restitue sous d'autres formes. Son <b>rendement</b> est la part de l'énergie fournie qui devient utile&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\eta = \dfrac{E_\text{utile}}{E_\text{fournie}} = \dfrac{P_\text{utile}}{P_\text{fournie}}$</p>
<ul class="nt-facts">
<li>$\eta$ («&nbsp;êta&nbsp;») est un nombre sans <span class="imp nt-hole">unité</span>, compris entre <span class="imp nt-hole">0 et 1</span>&nbsp;;</li>
<li>conservation de l'énergie&nbsp;: $E_\text{fournie} = E_\text{utile} + E_\text{dissipée}$.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Quatre convertisseurs et leur rendement : lampe à incandescence, lampe à DEL, moteur électrique, bouilloire" font-family="system-ui, sans-serif"><text x="20.0" y="46.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">ampoule à filament</text><rect x="210.0" y="22.0" width="18.0" height="40.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="228.0" y="22.0" width="342.0" height="40.0" rx="0" fill="#F0A56B" stroke="none" stroke-width="1"/><text x="588.0" y="38.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">lumière</text><text x="588.0" y="58.0" font-size="14" fill="#C2590A" text-anchor="start" font-weight="400">chaleur</text><text x="238.0" y="48.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">5 %</text><text x="20.0" y="126.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">lampe à DEL</text><rect x="210.0" y="102.0" width="126.0" height="40.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="336.0" y="102.0" width="234.0" height="40.0" rx="0" fill="#F0A56B" stroke="none" stroke-width="1"/><text x="588.0" y="118.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">lumière</text><text x="588.0" y="138.0" font-size="14" fill="#C2590A" text-anchor="start" font-weight="400">chaleur</text><text x="273.0" y="128.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">35 %</text><text x="20.0" y="206.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">moteur électrique</text><rect x="210.0" y="182.0" width="324.0" height="40.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="534.0" y="182.0" width="36.0" height="40.0" rx="0" fill="#F0A56B" stroke="none" stroke-width="1"/><text x="588.0" y="198.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">mouvement</text><text x="588.0" y="218.0" font-size="14" fill="#C2590A" text-anchor="start" font-weight="400">chaleur</text><text x="372.0" y="208.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">90 %</text><text x="20.0" y="286.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">bouilloire</text><rect x="210.0" y="262.0" width="324.0" height="40.0" rx="0" fill="#7DB6E8" stroke="none" stroke-width="1"/><rect x="534.0" y="262.0" width="36.0" height="40.0" rx="0" fill="#F0A56B" stroke="none" stroke-width="1"/><text x="588.0" y="278.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">chaleur de l’eau</text><text x="588.0" y="298.0" font-size="14" fill="#C2590A" text-anchor="start" font-weight="400">perdue dans l’air</text><text x="372.0" y="288.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">90 %</text></svg>

<p class="nt-note">«&nbsp;Utile&nbsp;» dépend de l'usage. La même résistance chauffante a un rendement voisin de 1 dans un radiateur et de 0,05 dans une ampoule.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: évaluer un rendement</p>
<p>Un moteur alimenté sous $\pu{6,0 V}$ est parcouru par $\pu{0,50 A}$. Il hisse une masse de $\pu{500 g}$ de $\pu{1,2 m}$ en $\pu{3,0 s}$. Pour cela, il doit lui fournir $m \times g \times h$, avec $g = \pu{9,8 N*kg-1}$.</p>
<ol class="nt-steps">
<li><p><b>Énergie utile</b>, celle qui hisse la masse&nbsp;: $E_\text{utile} = 0{,}500 \times 9{,}8 \times 1{,}2 = \pu{5,9 J}$.</p></li>
<li><p><b>Énergie fournie</b> au moteur&nbsp;: $E_\text{fournie} = U \times I \times \Delta t = 6{,}0 \times 0{,}50 \times 3{,}0 = \pu{9,0 J}$.</p></li>
<li><p><b>Rendement</b>&nbsp;: $\eta = \dfrac{5{,}9}{9{,}0} = 0{,}65$, soit 65&nbsp;%.</p></li>
<li><p><b>Contrôler</b>&nbsp;: un résultat supérieur à 1 signale une erreur, souvent un rapport inversé ou une conversion oubliée.</p></li>
</ol>
</div>

### Une chaîne de convertisseurs {.nt-h3}

<div class="nt-lab" id="lab-chaine">
<p class="nt-tag"><i class="fa-solid fa-link"></i>Animation</p>
<p class="nt-lab-title">Cent joules à travers la chaîne</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Quand des convertisseurs se suivent, leurs rendements se <span class="imp nt-hole">multiplient</span>&nbsp;: $\eta_\text{total} = \eta_1 \times \eta_2 \times \dots$ Chacun ne travaille que sur ce que le précédent lui laisse.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-puiss">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Puissance, énergie, effet Joule, rendement</p>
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
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: une pile trompeuse</p>
<p>Une pile neuve de $\pu{1,5 V}$ a une résistance interne $r = \pu{0,20 \Omega}$. Une pile usée affiche encore $\pu{1,4 V}$ au voltmètre, mais sa résistance interne atteint $\pu{12 \Omega}$. On branche chacune sur une lampe assimilée à une résistance $R = \pu{5,0 \Omega}$.</p>
<ol class="le-num">
<li>Pourquoi le voltmètre seul ne distingue-t-il presque pas les deux piles&nbsp;?</li>
<li>En écrivant que la tension aux bornes de la pile est aussi celle de la lampe, montrer que $I = \dfrac{E}{R + r}$.</li>
<li>Calculer l'intensité, puis la puissance reçue par la lampe dans les deux cas.</li>
<li>Proposer un test simple pour repérer une pile usée.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Douze fois moins de lumière</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>Un voltmètre ne laisse passer presque aucun courant. Avec $I \approx 0$, la chute de tension $r\,I$ est nulle&nbsp;: on lit $E$.</li>
<li>$E - r\,I = R\,I$, donc $E = (R + r)\,I$.</li>
<li>Pile neuve&nbsp;: $I = \dfrac{1{,}5}{5{,}2} = \pu{0,29 A}$ et $P = R\,I^2 = 5{,}0 \times 0{,}29^2 = \pu{0,42 W}$. Pile usée&nbsp;: $I = \dfrac{1{,}4}{17} = \pu{0,082 A}$ et $P = \pu{0,034 W}$, environ douze fois moins.</li>
<li>Mesurer la tension <b>pendant</b> que la pile alimente une lampe. La pile neuve garde $\pu{1,44 V}$, la pile usée tombe à $\pu{0,41 V}$.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: une trottinette électrique</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 190" role="img" aria-label="Trottinette électrique : batterie de 36 V et 10 A·h, moteur de 350 W" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="182" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M40.0 164.0L340.0 164.0" stroke="#64748B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M110 146H232L270 60H250M262 78L290 146" fill="none" stroke="#334155" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="110.0" cy="148.0" r="15" fill="#475569" stroke="#64748B" stroke-width="1.54"/><circle cx="290.0" cy="148.0" r="15" fill="#475569" stroke="#64748B" stroke-width="1.54"/><rect x="126.0" y="138.0" width="96.0" height="14.0" rx="4" fill="#8CC47A" stroke="#475569" stroke-width="1.1"/><text x="380.0" y="52.0" font-size="17" fill="#4C8A1F" text-anchor="start" font-weight="600">batterie : 36 V, 10 A·h</text><text x="380.0" y="84.0" font-size="17" fill="#1F78C8" text-anchor="start" font-weight="600">moteur : 350 W à pleine puissance</text><text x="380.0" y="116.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">chargeur : 42 V, 2,0 A</text><text x="380.0" y="148.0" font-size="17" fill="#64748B" text-anchor="start" font-weight="400">vitesse : 25 km/h</text></svg>
<ol class="le-num">
<li>Quelle charge, en coulombs, la batterie peut-elle fournir&nbsp;? Quelle énergie, en wattheures puis en joules&nbsp;?</li>
<li>Combien de temps le moteur peut-il fonctionner à pleine puissance&nbsp;? Quelle distance parcourt-on à $\pu{25 km/h}$&nbsp;?</li>
<li>Combien de temps dure une charge complète&nbsp;?</li>
<li>Quelle énergie le chargeur a-t-il alors fournie&nbsp;? En déduire le rendement de la charge.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Une heure de route, cinq heures de charge</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$\Delta q = 10 \times 3600 = \pu{3,6E4 C}$. $E = U \times \Delta q$, soit $36 \times 10 = \pu{360 W*h}$, ou $360 \times 3600 = \pu{1,3E6 J}$.</li>
<li>$\Delta t = \dfrac{E}{P} = \dfrac{360}{350} = \pu{1,0 h}$, donc environ 25 km. En pratique, le moteur tourne rarement à pleine puissance sur le plat, et l'autonomie est meilleure.</li>
<li>$\Delta t = \dfrac{\Delta q}{I} = \dfrac{10}{2{,}0} = \pu{5,0 h}$.</li>
<li>$E_\text{fournie} = 42 \times 2{,}0 \times 5{,}0 = \pu{420 W*h}$, d'où $\eta = \dfrac{360}{420} = 0{,}86$. Le reste a chauffé la batterie.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: un câble trop fin</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 150" role="img" aria-label="Un chargeur et un ordinateur reliés par un câble de résistance 0,20 ohm" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="142" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><g transform="translate(40 14) scale(1)"><rect x="30.0" y="32.0" width="56.0" height="46.0" rx="8" fill="#F1F5F9" stroke="#475569" stroke-width="1.32"/><path d="M18.0 46.0L30.0 46.0" stroke="#334155" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M18.0 64.0L30.0 64.0" stroke="#334155" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M86 55C200 30 330 80 520 55" fill="none" stroke="#334155" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><rect x="520.0" y="26.0" width="84.0" height="50.0" rx="5" fill="#F1F5F9" stroke="#475569" stroke-width="1.32"/><rect x="510.0" y="78.0" width="104.0" height="8.0" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><rect x="528.0" y="33.0" width="68.0" height="36.0" rx="2" fill="#DDEFFB" stroke="none" stroke-width="1"/><text x="300.0" y="30.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">câble : 0,20 Ω</text><text x="58.0" y="106.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">60 W</text><text x="300.0" y="106.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">U = 5 V, 9 V, 15 V ou 20 V</text></g></svg>
<p>Pour recharger un ordinateur, un chargeur USB doit fournir $\pu{60 W}$ à travers un câble de résistance totale $\pu{0,20 \Omega}$. Les chargeurs récents choisissent leur tension&nbsp;: 5 V, 9 V, 15 V ou 20 V.</p>
<ol class="le-num">
<li>Calculer l'intensité dans le câble pour 5 V, puis pour 20 V.</li>
<li>Calculer la puissance dissipée dans le câble dans les deux cas.</li>
<li>Le câble supporte au plus $\pu{3 A}$. Quelle tension choisir&nbsp;?</li>
<li>Quel rapport avec les lignes à haute tension&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Vingt volts</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 230" role="img" aria-label="Soixante watts dans un câble : à cinq volts, il fondrait ; à vingt volts, il tiédit" font-family="system-ui, sans-serif"><rect x="4" y="4" width="752" height="107" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="30.0" y="36.0" width="56.0" height="46.0" rx="8" fill="#F1F5F9" stroke="#475569" stroke-width="1.32"/><path d="M18.0 50.0L30.0 50.0" stroke="#334155" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M18.0 68.0L30.0 68.0" stroke="#334155" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M86 59C180 34 260 84 420 59" fill="none" stroke="#F0A56B" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><rect x="420.0" y="30.0" width="84.0" height="50.0" rx="5" fill="#F1F5F9" stroke="#475569" stroke-width="1.32"/><rect x="410.0" y="82.0" width="104.0" height="8.0" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><rect x="428.0" y="37.0" width="68.0" height="36.0" rx="2" fill="#DDEFFB" stroke="none" stroke-width="1"/><text x="200.0" y="36.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">5 V</text><text x="290.0" y="36.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">12 A</text><text x="540.0" y="64.0" font-size="18" fill="#C2590A" text-anchor="start" font-weight="600">29 W perdus</text><rect x="4" y="119" width="752" height="107" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="30.0" y="151.0" width="56.0" height="46.0" rx="8" fill="#F1F5F9" stroke="#475569" stroke-width="1.32"/><path d="M18.0 165.0L30.0 165.0" stroke="#334155" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M18.0 183.0L30.0 183.0" stroke="#334155" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M86 174C180 149 260 199 420 174" fill="none" stroke="#334155" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="420.0" y="145.0" width="84.0" height="50.0" rx="5" fill="#F1F5F9" stroke="#475569" stroke-width="1.32"/><rect x="410.0" y="197.0" width="104.0" height="8.0" rx="4" fill="#CBD5E1" stroke="#475569" stroke-width="1.1"/><rect x="428.0" y="152.0" width="68.0" height="36.0" rx="2" fill="#DDEFFB" stroke="none" stroke-width="1"/><text x="200.0" y="151.0" font-size="16" fill="#4C8A1F" text-anchor="middle" font-weight="600">20 V</text><text x="290.0" y="151.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">3 A</text><text x="540.0" y="179.0" font-size="18" fill="#C2590A" text-anchor="start" font-weight="600">1,8 W perdu</text></svg>
<ol class="le-num">
<li>$I = \dfrac{P}{U}$&nbsp;: $\pu{12 A}$ sous 5 V, $\pu{3,0 A}$ sous 20 V.</li>
<li>$P_J = R\,I^2$&nbsp;: $0{,}20 \times 12^2 = \pu{29 W}$ sous 5 V, $0{,}20 \times 3{,}0^2 = \pu{1,8 W}$ sous 20 V. Seize fois moins, pour une tension quatre fois plus grande.</li>
<li>Seuls 20 V conviennent. Sous 15 V, il faudrait déjà $\pu{4 A}$.</li>
<li>C'est la même idée&nbsp;: à puissance égale, augmenter la tension réduit l'intensité, et les pertes diminuent comme son carré.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 4&nbsp;: installer n'est pas produire</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Électricité en France en 2025 : parc installé et énergie produite, par filière" font-family="system-ui, sans-serif"><text x="20.0" y="34.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">puissance installée : 164,5 GW</text><rect x="20.0" y="48.0" width="275.7" height="50.0" rx="0" fill="#8FBFE8" stroke="#fff" stroke-width="1.5"/><text x="157.9" y="80.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">38 %</text><rect x="295.7" y="48.0" width="112.5" height="50.0" rx="0" fill="#A9D494" stroke="#fff" stroke-width="1.5"/><text x="352.0" y="80.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">16 %</text><rect x="408.2" y="48.0" width="112.9" height="50.0" rx="0" fill="#F4D58A" stroke="#fff" stroke-width="1.5"/><text x="464.7" y="80.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">16 %</text><rect x="521.2" y="48.0" width="133.1" height="50.0" rx="0" fill="#F2B27F" stroke="#fff" stroke-width="1.5"/><text x="587.7" y="80.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">18 %</text><rect x="654.2" y="48.0" width="54.3" height="50.0" rx="0" fill="#C3CBD6" stroke="#fff" stroke-width="1.5"/><text x="681.3" y="80.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">8 %</text><rect x="708.5" y="48.0" width="31.5" height="50.0" rx="0" fill="#EBB6D0" stroke="#fff" stroke-width="1.5"/><text x="20.0" y="152.0" font-size="17" fill="#1E293B" text-anchor="start" font-weight="600">énergie produite : 547,5 TWh</text><rect x="20.0" y="166.0" width="490.5" height="50.0" rx="0" fill="#8FBFE8" stroke="#fff" stroke-width="1.5"/><text x="265.3" y="198.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">68 %</text><rect x="510.5" y="166.0" width="82.1" height="50.0" rx="0" fill="#A9D494" stroke="#fff" stroke-width="1.5"/><text x="551.6" y="198.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">11 %</text><rect x="592.6" y="166.0" width="65.2" height="50.0" rx="0" fill="#F4D58A" stroke="#fff" stroke-width="1.5"/><text x="625.2" y="198.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">9 %</text><rect x="657.8" y="166.0" width="43.3" height="50.0" rx="0" fill="#F2B27F" stroke="#fff" stroke-width="1.5"/><text x="679.4" y="198.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">6 %</text><rect x="701.1" y="166.0" width="21.6" height="50.0" rx="0" fill="#C3CBD6" stroke="#fff" stroke-width="1.5"/><rect x="722.6" y="166.0" width="17.4" height="50.0" rx="0" fill="#EBB6D0" stroke="#fff" stroke-width="1.5"/><rect x="20.0" y="268.0" width="16.0" height="16.0" rx="3" fill="#8FBFE8" stroke="none" stroke-width="1"/><text x="42.0" y="281.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">nucléaire</text><rect x="145.4" y="268.0" width="16.0" height="16.0" rx="3" fill="#A9D494" stroke="none" stroke-width="1"/><text x="167.4" y="281.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">hydraulique</text><rect x="297.8" y="268.0" width="16.0" height="16.0" rx="3" fill="#F4D58A" stroke="none" stroke-width="1"/><text x="319.8" y="281.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">éolien</text><rect x="396.3" y="268.0" width="16.0" height="16.0" rx="3" fill="#F2B27F" stroke="none" stroke-width="1"/><text x="418.3" y="281.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">solaire</text><rect x="501.6" y="268.0" width="16.0" height="16.0" rx="3" fill="#C3CBD6" stroke="none" stroke-width="1"/><text x="523.6" y="281.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">gaz</text><rect x="586.7" y="268.0" width="16.0" height="16.0" rx="3" fill="#EBB6D0" stroke="none" stroke-width="1"/><text x="608.7" y="281.0" font-size="14.5" fill="#1E293B" text-anchor="start" font-weight="400">autres</text><text x="740.0" y="318.0" font-size="13" fill="#64748B" text-anchor="end" font-weight="400">France métropolitaine, fin 2025. Données : RTE</text></svg>
<ol class="le-num">
<li>Donner la puissance installée du nucléaire, de l'éolien et du solaire ($\pu{63,0 GW}$, $\pu{25,8 GW}$ et $\pu{30,4 GW}$) sous forme d'énergie&nbsp;: combien de térawattheures chaque filière produirait-elle en tournant à pleine puissance toute l'année, soit $\pu{8760 h}$&nbsp;?</li>
<li>Le nucléaire a produit $\pu{373 TW*h}$, l'éolien $\pu{49,6 TW*h}$ et le solaire $\pu{32,9 TW*h}$. Calculer le <b>facteur de charge</b> de chaque filière, rapport entre l'énergie produite et cette énergie maximale.</li>
<li>Proposer une explication pour chacune des trois valeurs.</li>
<li>Ce facteur est-il un rendement&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">68 %, 22 % et 12 %</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$63{,}0 \times 8760 = \pu{5,52E5 GW*h} = \pu{552 TW*h}$. De même, $\pu{226 TW*h}$ pour l'éolien et $\pu{266 TW*h}$ pour le solaire.</li>
<li>Nucléaire&nbsp;: $\dfrac{373}{552} = 68\,\%$. Éolien&nbsp;: $\dfrac{49{,}6}{226} = 22\,\%$. Solaire&nbsp;: $\dfrac{32{,}9}{266} = 12\,\%$.</li>
<li>Les réacteurs s'arrêtent pour l'entretien et le rechargement, et réduisent leur production quand la demande baisse. Le vent souffle rarement à la vitesse idéale. Le Soleil se couche, et reste bas en hiver. De plus, une partie du parc solaire a été installée en cours d'année.</li>
<li>Non. Il ne compare pas une énergie utile à une énergie fournie, mais une production réelle à une production maximale.</li>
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
  /* =================== Énergie électrique : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var El = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  /* ---------- briques de circuit ---------- */
  function it(T, x, y, s, z, c, a) { return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(z * (T.zt || 1)) + '" fill="' + c + '" text-anchor="' + (a || 'middle') + '" font-family="Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="' + (T.gras > 600 ? 700 : 400) + '">' + s + '</text>'; }
  function fil(T, P, c) { return '<path d="M' + P.map(function (p) { return f1(p[0]) + ' ' + f1(p[1]); }).join('L') + '" fill="none" stroke="' + (c || T.courbe) + '" stroke-width="' + T.epd + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function lampe(T, x, y, r, k) { var q = r * .707, h = ''; if (k > 0) { h = '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r * (1.15 + 1.1 * Math.min(1, k))) + '" fill="' + T.fl1 + '" opacity="' + (.16 + .34 * Math.min(1, k)).toFixed(2) + '"/>'; } return h + rond(x, y, r, k > .02 ? T.fl1 : T.blur ? T.fond : '#fff', T.courbe, T.eps) + trait(x - q, y - q, x + q, y + q, T.blur && k > .02 ? T.surno : T.courbe, T.eps) + trait(x - q, y + q, x + q, y - q, T.blur && k > .02 ? T.surno : T.courbe, T.eps); }
  function resis(T, x, y, w, h, f) { return boite(x - w / 2, y - h / 2, w, h, f || (T.blur ? T.fond : '#fff'), T.b, T.eps, 2); }
  function appareil(T, x, y, l, c) { return rond(x, y, 17, T.blur ? T.fond : '#fff', c, T.eps) + txt(T, x, y + 6, l, 16, c); }
  function ideal(T, x, y, v) { var a = v ? [x, y - 17, x, y + 17] : [x - 17, y, x + 17, y]; return rond(x, y, 17, T.blur ? T.fond : '#fff', T.u, T.eps) + trait(a[0], a[1], a[2], a[3], T.u, T.eps); }
  function watt(x) { return dec(x, x < 10 ? 1 : 0) + ' W'; }

  /* ---------- compter les charges qui traversent une section ---------- */
  El.debit = function (el, T) {
    var I = 1, mode = 0, t = 0, n = [0, 0], D = [], L, W, H, der = '', X0, X1, xs, y0 = 46, y1 = 176, rendu = 0;
    el.innerHTML = choixDe(T, 'm', ['fil métallique', 'solution ionique']) + '<svg class="le-svg el-large" role="img" aria-label="Porteurs de charge qui traversent une section d\u2019un conducteur"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>intensité</span><input type="range" min="2" max="20" value="10" step="1" data-prevent-swipe aria-label="intensité du courant"></label>' + bouton(T.go, 'data-z="1"', 'Remettre à zéro') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function sem() { var N = 48, i, o = [], j, k; for (i = 0; i < N; i++) { o.push(i); } for (i = N - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); k = o[i]; o[i] = o[j]; o[j] = k; } D = []; for (i = 0; i < N; i++) { D.push({ u: (i + Math.random() * .98) / N, y: .05 + .9 * (o[i] + Math.random()) / N, p: Math.random() * 6.3, s: mode && i % 2 ? 1 : -1 }); } t = 0; n = [0, 0]; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 300 : 330; X0 = 10; X1 = W - 10; xs = W / 2; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', q = (n[0] + n[1]) * .16, A = '#5fb4ff', R = '#ff8f7d', c = L ? [90, 260, 430, 610] : [100, 300, 100, 300];
      b += boite(X0, y0, X1 - X0, y1 - y0, mode ? (T.blur ? T.eauf : '#EAF4FC') : (T.blur ? '#ffffff1f' : '#F6EDE4'), T.vtr, T.ep, 14);
      if (!mode) { for (var i = 0; i < (L ? 14 : 8); i++) { for (var j = 0; j < 3; j++) { b += rond(X0 + 28 + i * (L ? 48 : 47), y0 + 26 + j * 40, 9, T.blur ? '#ffffff26' : '#EBD9C6'); } } }
      D.forEach(function (d) { var x = X0 + 8 + d.u * (X1 - X0 - 16) + (mode ? 0 : 4 * Math.sin(d.p * 3 + t * 9)), y = y0 + 10 + d.y * (y1 - y0 - 20) + 4 * Math.sin(d.p + t * 7), f = d.s > 0 ? (T.blur ? R : '#D63B3B') : (T.blur ? A : '#1F78C8'), k = T.blur ? '#17242b' : '#fff'; b += rond(x, y, 7, f) + trait(x - 3.4, y, x + 3.4, y, k, 1.6) + (d.s > 0 ? trait(x, y - 3.4, x, y + 3.4, k, 1.6) : ''); });
      b += trait(xs, y0 - 12, xs, y1 + 12, T.ch, T.epd, ' stroke-dasharray="6 5"') + txt(T, xs + 10, y1 + 24, 'section S', 14, T.ch, 'start') + fleche(L ? 60 : 40, 24, L ? 150 : 110, 24, T.imp, T.epd) + it(T, L ? 168 : 126, 30, 'I', 20, T.imp);
      [['durée', dec(t, 1) + ' s', T.txt], ['charge passée', dec(q, 1) + ' C', T.ch], ['charge / durée', t > .8 ? dec(q / t, 1) + ' A' : '\u2026', T.imp], [mode ? 'cations et anions' : 'électrons', mode ? n[1] + ' et ' + n[0] : n[0] + ' \u00d7 10\u00b9\u2078', T.a]].forEach(function (z, i) { var y = L ? 238 : i < 2 ? 230 : 290; b += txt(T, c[i], y, z[0], 14, T.gris) + txt(T, c[i], y + 27, z[1], 20, z[2]); });
      svg.innerHTML = b;
      var g = mode ? 'Les cations vont dans le sens du courant, les anions en sens inverse. Leurs effets <b>s\u2019ajoutent</b>.' : 'Les électrons avancent <b>en sens inverse</b> du courant. Un disque bleu représente 10<sup>18</sup> électrons, soit 0,16&nbsp;C.'; if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } t += dt; var v = I / .16 / D.length * dt; D.forEach(function (d) { var a = d.u; d.u += d.s * v; if ((a - .5) * (d.u - .5) < 0 || (a !== .5 && d.u === .5)) { n[d.s > 0 ? 1 : 0]++; } if (d.u > 1) { d.u -= 1; } if (d.u < 0) { d.u += 1; } }); rendu += dt; if (rendu > .03) { rendu = 0; dessin(); } return true; }
    $(el, 'input').addEventListener('input', function (e) { I = e.target.value / 10; t = 0; n = [0, 0]; if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-m')) { mode = +b.getAttribute('data-m'); actif(el, 'm', mode); sem(); if (mode && T.suite) { T.suite(); } } if (b.hasAttribute('data-z')) { t = 0; n = [0, 0]; } if (T.reveil) { T.reveil(); } });
    sem(); actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return 'q/t ' + ((n[0] + n[1]) * .16 / t).toFixed(2) + ' I ' + I; } };
  };

  /* ---------- caractéristique d'une source réelle ---------- */
  El.pile = function (el, T) {
    var G = [{ E: 4.5, r: 1.2 }, { E: 4.2, r: 5.5 }, { E: 4.5, r: 0.02 }], k = 0, R = 60, P = [], mod = 0, L, W, H, der = '', a = 0;
    var B = [100, 60, 40, 30, 22, 17, 13, 10, 8, 6, 5];
    el.innerHTML = choixDe(T, 'g', ['pile neuve', 'pile usée', 'alimentation de labo']) + '<svg class="le-svg el-large" role="img" aria-label="Montage et caractéristique tension intensité d\u2019un générateur"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>diminuer <i>R</i></span><input type="range" min="0" max="10" value="1" step="1" data-prevent-swipe aria-label="résistance du rhéostat"></label></div><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Noter la mesure') + bouton(T.bt, 'data-n="2"', 'Modéliser') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), cur = $(el, 'input');
    function mes() { var I = G[k].E / (R + G[k].r); return [I, G[k].E - G[k].r * I]; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 330 : 580; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var m = mes(), b = '', x0 = L ? 40 : 66, x1 = x0 + 250, yh = 104, yb = 288, xm = (x0 + x1) / 2, gx = L ? 392 : 58, gy = L ? 280 : 542, gw = L ? 286 : 320, gh = L ? 226 : 190, XI = function (i) { return gx + i / .9 * gw; }, YU = function (u) { return gy - u / 5 * gh; };
      b += fil(T, [[xm - 14, yh], [x0, yh], [x0, yb], [x1, yb], [x1, yh], [xm + 14, yh]]) + fil(T, [[xm - 62, yh], [xm - 62, 40], [xm + 62, 40], [xm + 62, yh]]) + rond(xm - 62, yh, 3.4, T.courbe) + rond(xm + 62, yh, 3.4, T.courbe);
      b += trait(xm - 7, yh - 12, xm - 7, yh + 12, T.u, T.epd * 1.9) + trait(xm + 7, yh - 24, xm + 7, yh + 24, T.u, T.epd) + trait(xm - 14, yh, xm - 7, yh, T.courbe, T.epd) + trait(xm + 7, yh, xm + 14, yh, T.courbe, T.epd) + txt(T, xm - 24, yh - 10, '\u2212', 17, T.txt) + txt(T, xm + 25, yh - 10, '+', 17, T.txt);
      b += appareil(T, xm, 40, 'V', T.u) + appareil(T, x0, (yh + yb) / 2, 'A', T.imp) + txt(T, xm, 14, dec(m[1], 2) + ' V', 17, T.u) + txt(T, x0 + 26, (yh + yb) / 2 + 6, dec(m[0], 2) + ' A', 17, T.imp, 'start');
      b += resis(T, xm, yb, 70, 26) + fleche(xm - 34, yb + 28, xm + 34, yb - 30, T.b, T.eps) + it(T, xm + 50, yb - 22, 'R', 18, T.b, 'start') + txt(T, xm + 64, yb - 22, '= ' + R + ' \u03a9', 15, T.b, 'start') + fleche(x1, yh + 60, x1, yh + 96, T.imp, T.epd * 1.2) + it(T, x1 - 16, yh + 84, 'I', 19, T.imp);
      [0, 1, 2, 3, 4, 5].forEach(function (u) { b += trait(gx, YU(u), gx + gw, YU(u), T.blur ? '#ffffff22' : T.bord, 1) + txt(T, gx - 9, YU(u) + 5, u, 13, T.gris, 'end'); }); [0, .2, .4, .6, .8].forEach(function (i) { b += txt(T, XI(i), gy + 20, dec(i, i ? 1 : 0), 13, T.gris); });
      b += fleche(gx, gy, gx, gy - gh - 22, T.trait, T.eps) + fleche(gx, gy, gx + gw + 10, gy, T.trait, T.eps) + txt(T, gx + 8, gy - gh - 12, 'U (V)', 14, T.u, 'start') + txt(T, gx + gw + 8, gy - 10, 'I (A)', 14, T.imp, 'end');
      if (mod) { var f = aj(), i2 = Math.min(.86, f[0] / Math.max(f[1], .01)) * doux(a); b += trait(XI(0), YU(f[0]), XI(i2), YU(f[0] - f[1] * i2), T.ch, T.epd) + rond(XI(0), YU(f[0]), 6, 'none', T.ch, T.eps) + (a > .95 ? it(T, gx + 16, YU(f[0]) - 12, 'E = ' + dec(f[0], 1) + ' V', 17, T.ch, 'start') + txt(T, XI(.86), YU(f[0] - f[1] * .43) + (f[1] < 3 ? 40 : -34), f[1] < .1 ? 'pente nulle' : 'pente : \u2212' + dec(f[1], 1) + ' \u03a9', 15, T.ch, 'end') : ''); }
      P.forEach(function (p) { b += trait(XI(p[0]) - 6, YU(p[1]), XI(p[0]) + 6, YU(p[1]), T.txt, T.epd) + trait(XI(p[0]), YU(p[1]) - 6, XI(p[0]), YU(p[1]) + 6, T.txt, T.epd); });
      b += rond(XI(m[0]), YU(m[1]), 5.5, T.a, T.cT, T.ep); svg.innerHTML = b;
      var f2 = P.length > 1 ? aj() : 0, g = mod && f2 ? (f2[1] < .1 ? 'La tension ne dépend pas de l\u2019intensité&nbsp;: cette alimentation est presque <b>idéale</b>.' : '<i>U</i>&nbsp;=&nbsp;' + dec(f2[0], 1) + '&nbsp;\u2212&nbsp;' + dec(f2[1], 1) + '&nbsp;\u00d7&nbsp;<i>I</i>. ' + (k ? 'La pile usée a presque la même tension à vide, mais elle <b>s\u2019effondre dès qu\u2019on la sollicite</b>.' : 'La tension baisse quand l\u2019intensité augmente.')) : P.length < 4 ? 'Diminuez <i>R</i>&nbsp;: l\u2019intensité augmente. Notez au moins quatre mesures bien espacées (' + P.length + ' pour l\u2019instant).' : 'Les points s\u2019alignent. <b>Modélisez</b> pour lire l\u2019ordonnée à l\u2019origine et la pente.'; if (g !== der) { der = g; msg.innerHTML = g; }
      $(el, '[data-n="2"]').disabled = P.length < 4;
    }
    function aj() { var n = P.length, sx = 0, sy = 0, xx = 0, xy = 0; P.forEach(function (p) { sx += p[0]; sy += p[1]; xx += p[0] * p[0]; xy += p[0] * p[1]; }); var s = (n * xy - sx * sy) / (n * xx - sx * sx); return [(sy - s * sx) / n, -s]; }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (mod && a < 1) { a = Math.min(1, CALME ? 1 : a + dt * 1.4); dessin(); return true; } return false; }
    cur.addEventListener('input', function () { R = B[+cur.value]; if (k === 1) { R += 2; } dessin(); if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-g')) { k = +b.getAttribute('data-g'); P = []; mod = 0; a = 0; actif(el, 'g', k); cur.value = 1; R = 60; } if (b.getAttribute('data-n') === '1') { var m = mes(); if (!P.some(function (p) { return Math.abs(p[0] - m[0]) < 1e-6; })) { P.push(m); } } if (b.getAttribute('data-n') === '2' && P.length > 3) { mod = 1; a = 0; if (T.suite) { T.suite(); } } dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 'g', 0); dessin(); return { pas: pas, etat: function () { return P.length + ' ' + (P.length > 1 ? aj().map(function (x) { return x.toFixed(2); }) : ''); } };
  };

  /* ---------- deux conducteurs ohmiques : lequel chauffe le plus ? ---------- */
  El.joule = function (el, T) {
    var m = 0, R2 = 8, R1 = 4, U = 12, L, W, H, der = '', p = [0, 0], but = [0, 0], t = 0;
    el.innerHTML = choixDe(T, 'm', ['en dérivation', 'en série']) + '<svg class="le-svg el-large" role="img" aria-label="Deux conducteurs ohmiques branchés sur le même générateur"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span>résistance <i>R</i><sub>2</sub></span><input type="range" min="2" max="16" value="8" step="1" data-prevent-swipe aria-label="résistance R2"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cal() { var I; if (m) { I = U / (R1 + R2); but = [R1 * I * I, R2 * I * I]; } else { but = [U * U / R1, U * U / R2]; } }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 310 : 520; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', x0 = 60, x1 = L ? 400 : 350, y0 = 40, y1 = 266, xa = m ? (x0 + x1) / 2 : x0 + (x1 - x0) * .5, xb = x1, ym = 153, I = m ? U / (R1 + R2) : 0, bx = L ? 462 : 40, by = L ? 262 : 490;
      function chaud(x, y, v, w, h, q) { var k = Math.min(1, v / 60), i, s = ''; s += '<rect x="' + f1(x - w / 2 - 9) + '" y="' + f1(y - h / 2 - 9) + '" width="' + (w + 18) + '" height="' + (h + 18) + '" rx="10" fill="' + T.fl2 + '" opacity="' + (.1 + .5 * k).toFixed(2) + '"/>' + resis(T, x, y, w, h, '#' + [255, Math.round(240 - 130 * k), Math.round(225 - 165 * k)].map(function (z) { return ('0' + z.toString(16)).slice(-2); }).join('')); for (i = 0; i < 3; i++) { var u = (t * .8 + i / 3 + q * .2) % 1, X = q ? x + (w > h ? (i - 1) * 24 : w / 2 + 16 + i * 5) : x; } return s; }
      if (m) { b += fil(T, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]) + chaud(xa - 74, y0, p[0], 64, 28, 0) + chaud(xa + 90, y0, p[1], 64, 28, 1) + ideal(T, x0, ym, 1) + it(T, xa - 74, y0 + 40, 'R\u2081', 18, T.b) + it(T, xa + 90, y0 + 40, 'R\u2082', 18, T.b) + fleche(x1, ym - 24, x1, ym + 14, T.imp, T.epd * 1.2) + it(T, x1 - 16, ym, 'I', 19, T.imp) + txt(T, (x0 + x1) / 2 + 8, y1 - 80, 'même intensité', 15, T.imp) + txt(T, (x0 + x1) / 2 + 8, y1 - 56, dec(I, 2) + ' A', 18, T.imp); }
      else { b += fil(T, [[x0, y0], [xb, y0], [xb, y1], [x0, y1], [x0, y0]]) + fil(T, [[xa, y0], [xa, y1]]) + rond(xa, y0, 3.6, T.courbe) + rond(xa, y1, 3.6, T.courbe) + chaud(xa, ym, p[0], 28, 64, 0) + chaud(xb, ym, p[1], 28, 64, 1) + ideal(T, x0, ym, 1) + it(T, xa - 40, ym + 6, 'R\u2081', 18, T.b) + it(T, xb - 40, ym + 6, 'R\u2082', 18, T.b); [[xa, U / R1], [xb, U / R2]].forEach(function (z) { b += fleche(z[0], y0 + 16, z[0], y0 + 50, T.imp, T.epd * 1.2) + txt(T, z[0] - 10, y0 + 40, dec(z[1], 1) + ' A', 14, T.imp, 'end'); }); b += txt(T, x0 + 26, y1 - 14, 'même tension', 14, T.u, 'start'); }
      b += txt(T, x0 - 22, ym + 6, '12 V', 14, T.u, 'end');
      var h = L ? 200 : 170, mx = m ? 18 : 80; [[R1, p[0], '\u2081'], [R2, p[1], '\u2082']].forEach(function (z, i) { var X = bx + 24 + i * (L ? 110 : 160), hh = Math.min(1, z[1] / mx) * (h - 20); b += boite(X, by - hh, 66, hh, T.fb, T.b, T.eps, 4) + txt(T, X + 33, by - hh - 9, watt(z[1]), 17, T.b) + it(T, X + 33, by + 22, 'R' + z[2], 17, T.b) + txt(T, X + 33, by + 41, z[0] + ' \u03a9', 14, T.gris); });
      b += trait(bx, by, bx + (L ? 222 : 300), by, T.trait, T.eps) + (L ? txt(T, bx + 111, 24, 'puissance dissipée', 14, T.gris) : txt(T, 200, by - 176, 'puissance dissipée', 14, T.gris)); svg.innerHTML = b;
      var g = R1 === R2 ? 'Résistances égales&nbsp;: elles chauffent autant.' : m ? 'En série, même intensité&nbsp;: <i>P</i>&nbsp;=&nbsp;<i>R</i>&nbsp;<i>I</i><sup>2</sup>. La plus <b>grande</b> résistance chauffe le plus.' : 'En dérivation, même tension&nbsp;: <i>P</i>&nbsp;=&nbsp;<i>U</i><sup>2</sup>/<i>R</i>. La plus <b>petite</b> résistance chauffe le plus.'; if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { t += dt; cal(); var k = CALME ? 1 : 1 - Math.exp(-6 * dt), f = Math.max(Math.abs(but[0] - p[0]), Math.abs(but[1] - p[1])); if (f > .02) { p = [lerp(p[0], but[0], k), lerp(p[1], but[1], k)]; dessin(); return true; } if (f > 0) { p = but.slice(); dessin(); } if (estLarge(el) !== L) { dessin(); } return false; }
    $(el, 'input').addEventListener('input', function (e) { R2 = +e.target.value; dessin(); if (T.reveil) { T.reveil(); } });
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || !b.hasAttribute('data-m')) { return; } if (T.blur) { b.blur(); } m = +b.getAttribute('data-m'); actif(el, 'm', m); cal(); if (m && T.suite) { T.suite(); } dessin(); if (T.reveil) { T.reveil(); } });
    cal(); p = but.slice(); actif(el, 'm', 0); dessin(); return { pas: pas, etat: function () { return p.map(function (x) { return x.toFixed(1); }).join(' '); } };
  };

  /* ---------- où va la puissance du générateur ? ---------- */
  El.bilan = function (el, T) {
    var m = 0, g = 1, L, W, H, der = '', v = [0, 0, 0], but = [0, 0, 0], I = 0, U = 0, E = 12, R = 5;
    el.innerHTML = '<div class="el-deux">' + choixDe(T, 'm', ['une lampe', 'deux en série', 'deux en dérivation']) + choixDe(T, 'g', ['générateur idéal', 'générateur réel']) + '</div><svg class="le-svg el-large" role="img" aria-label="Circuit et répartition de la puissance fournie par le générateur"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function cal() { var r = g ? 1 : 0, q = [R, 2 * R, R / 2][m]; I = E / (q + r); U = E - r * I; var tot = U * I; but = [r * I * I, m ? tot / 2 : tot, m ? tot / 2 : 0]; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 290 : 470; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var b = '', x0 = 54, x1 = L ? 290 : 340, y0 = 44, y1 = 250, ym = 147, k = function (p) { return p / 26; }, dx = L ? 366 : 34, dy = L ? 0 : 272, ec = 2.5, a = v[0] * ec, c1 = v[1] * ec, c2 = v[2] * ec, tot = a + c1 + c2, X = dx, Y = dy + 40, xs = dx + 100, x2 = dx + (L ? 214 : 226), f = function (z, y, h, yy, col, o) { return '<path d="M' + xs + ' ' + f1(y) + 'C' + (xs + 56) + ' ' + f1(y) + ' ' + (xs + 56) + ' ' + f1(yy) + ' ' + x2 + ' ' + f1(yy) + 'V' + f1(yy + h) + 'C' + (xs + 56) + ' ' + f1(yy + h) + ' ' + (xs + 56) + ' ' + f1(y + h) + ' ' + xs + ' ' + f1(y + h) + 'Z" fill="' + col + '" opacity="' + o + '"/>'; };
      if (m === 2) { b += fil(T, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]) + fil(T, [[x1 - 100, y0], [x1 - 100, y1]]) + rond(x1 - 100, y0, 3.6, T.courbe) + rond(x1 - 100, y1, 3.6, T.courbe) + lampe(T, x1, ym, 19, k(v[1])) + lampe(T, x1 - 100, ym, 19, k(v[2])); }
      else { b += fil(T, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]) + (m ? lampe(T, x1, ym - 48, 19, k(v[1])) + lampe(T, x1, ym + 48, 19, k(v[2])) : lampe(T, x1, ym, 19, k(v[1]))); }
      b += ideal(T, x0, g ? ym + 34 : ym, 1) + (g ? resis(T, x0, ym - 32, 22, 48) + it(T, x0 + 20, ym - 26, 'r', 19, T.b, 'start') : '') + it(T, x0 + 26, (g ? ym + 34 : ym) + 6, 'E', 18, T.u, 'start') + fleche(x0 + 40, y0, x0 + 84, y0, T.imp, T.epd * 1.2) + txt(T, x0 + 62, y0 - 13, dec(I, 1) + ' A', 15, T.imp);
      b += boite(X, Y, xs - X, tot, T.u, 'none', 0) + txt(T, X, Y - 12, 'E\u00a0×\u00a0I = ' + watt(v[0] + v[1] + v[2]), 15, T.u, 'start');
      var gap = L ? 26 : 26, Y1 = Y - (m ? 8 : 0), Y2 = Y1 + c1 + gap, Y3 = Math.max(Y1 + c1 + (m ? gap + c2 : 0) + gap, Y + c1 + c2 + 20);
      b += f(0, Y, c1, Y1, T.fl1, .85) + txt(T, x2 + 8, Y1 + c1 / 2 + 5, watt(v[1]), 15, T.txt, 'start'); if (m && c2 > .3) { b += f(0, Y + c1, c2, Y2, T.fl1, .85) + txt(T, x2 + 8, Y2 + c2 / 2 + 5, watt(v[2]), 15, T.txt, 'start'); } if (a > .5) { b += f(0, Y + c1 + c2, a, Y3, T.b, .85) + txt(T, x2 + 8, Y3 + a / 2 + 5, watt(v[0]), 15, T.b, 'start'); }
      b += txt(T, x2 + 64, Y1 + c1 / 2 + 5, m ? 'lampe 1' : 'lampe', 13, T.gris, 'start') + (m && c2 > .3 ? txt(T, x2 + 64, Y2 + c2 / 2 + 5, 'lampe 2', 13, T.gris, 'start') : '') + (a > .5 ? txt(T, x2 + 64, Y3 + a / 2 + 5, 'chaleur', 13, T.gris, 'start') : '');
      svg.innerHTML = b;
      var s = g ? ['La résistance interne prélève sa part&nbsp;: elle <b>chauffe le générateur</b>.', 'L\u2019intensité est plus faible&nbsp;: tout le monde reçoit moins, et <b>le total reste exact</b>.', 'Le générateur fournit plus. Mais il débite davantage, donc <b>il s\u2019échauffe beaucoup plus</b> et chaque lampe brille un peu moins.'][m] : ['Toute la puissance arrive à la lampe.', 'La même tension se partage&nbsp;: chaque lampe reçoit <b>quatre fois moins</b> que la lampe seule.', 'Chaque lampe brille comme si elle était seule&nbsp;: le générateur fournit <b>le double</b>.'][m]; if (s !== der) { der = s; msg.innerHTML = s; }
    }
    function pas(dt) { cal(); var k = CALME ? 1 : 1 - Math.exp(-7 * dt), f = 0; v = v.map(function (x, i) { f = Math.max(f, Math.abs(but[i] - x)); return lerp(x, but[i], k); }); if (f > .02) { dessin(); return true; } if (f > 0) { v = but.slice(); dessin(); } if (estLarge(el) !== L) { dessin(); } return false; }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); actif(el, 'm', m); if (m === 2 && T.suite) { T.suite(); } } if (b.hasAttribute('data-g')) { g = +b.getAttribute('data-g'); actif(el, 'g', g); } cal(); dessin(); if (T.reveil) { T.reveil(); } });
    g = 0; cal(); v = but.slice(); actif(el, 'm', 0); actif(el, 'g', 0); dessin(); return { pas: pas, etat: function () { return v.map(function (x) { return x.toFixed(2); }).join(' ') + ' I ' + I.toFixed(2); } };
  };

  /* ---------- cent joules à travers une chaîne de convertisseurs ---------- */
  El.chaine = function (el, T) {
    var S = [[['1', .8], ['2', .8], ['3', .8]], [['chargeur', .9], ['batterie', .9], ['moteur', .85]], [['moteur', .3], ['boîte', .9]], [['panneau', .2], ['batterie', .9], ['DEL', .35]]], N = ['trois à 80\u00a0%', 'voiture électrique', 'voiture à essence', 'lampe solaire'], M = ['', 'Du câble de recharge aux roues, environ <b>69\u00a0%</b> de l\u2019énergie arrive à destination.', 'Le moteur à essence disperse l\u2019essentiel en chaleur&nbsp;: il reste <b>27\u00a0%</b>.', 'Un maillon faible suffit&nbsp;: le panneau n\u2019en laisse passer que 20. Il reste <b>6\u00a0%</b> en lumière.'];
    var k = 0, e = 0, a = 1, L, W, H, der = '';
    el.innerHTML = choixDe(T, 's', N) + '<svg class="le-svg el-large" role="img" aria-label="Cent joules traversent une chaîne de convertisseurs"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-n="1"', 'Convertir') + bouton(T.bt, 'data-n="0"', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function reste(i) { var x = 100, j; for (j = 0; j < i; j++) { x *= S[k][j][1]; } return x; }
    function dessin() {
      L = estLarge(el); W = L ? 700 : 400; H = L ? 318 : 380; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var n = S[k].length, b = '', c = L ? 9.4 : 5, p = c + (L ? 1.6 : 1.1), G = 10 * p, w0 = L ? 12 : 4, dx = (W - 2 * w0 - G) / n, y0 = L ? 40 : 50, yc = L ? 200 : 210, i, q, X = function (j) { return w0 + j * dx; }, d = doux(a);
      for (i = 0; i < n; i++) { var xm = X(i) + G + (dx - G) / 2, on = i < e; b += fleche(X(i) + G + 4, y0 + G / 2, X(i + 1) - 4, y0 + G / 2, T.trait, T.eps) + rond(xm, y0 + G / 2, L ? 29 : 18, T.blur ? T.fond : '#fff', on ? T.a : T.trait, T.eps) + txt(T, xm, y0 + G / 2 + 6, Math.round(S[k][i][1] * 100) + '\u00a0%', L ? 16 : 12, on ? T.a : T.gris) + txt(T, xm, L ? y0 + G / 2 - 40 : y0 - 12, k ? S[k][i][0] : 'η = 0,80', 13, T.gris); }
      for (i = 0; i <= e; i++) { var nb = Math.round(reste(i)), av = i ? Math.round(reste(i - 1)) : 100; for (q = 0; q < (i ? av : 100); q++) { var cx = q % 10, cy = Math.floor(q / 10), x = X(i) + cx * p, y = y0 + cy * p, u = i === e && i ? d : 1, xa = i ? X(i - 1) + cx * p : x; if (q < nb) { b += boite(lerp(xa, x, u), y, c, c, i ? (T.blur ? T.fa : '#7DB6E8') : (T.blur ? T.u : '#8CC47A'), 'none', 0, 1.5); } else { var r = q - nb, xx = X(i - 1) + G + (dx - G) / 2 - 5 * p + (r % 10) * p, yy = yc + Math.floor(r / 10) * p; b += boite(lerp(xa, xx, u), lerp(y, yy, u * u), c, c, T.blur ? T.fb : '#F0A56B', 'none', 0, 1.5); } }
        b += txt(T, X(i) + G / 2, y0 + G + 22, (i === e && a < 1 ? '\u2026' : dec(reste(i), 0)) + ' J', 17, i ? T.a : T.u); if (i) { b += txt(T, X(i - 1) + G + (dx - G) / 2, yc - 9, (i === e && a < 1 ? '\u2026' : dec(reste(i - 1) - reste(i), 0)) + ' J', 14, T.b); } }
      b += txt(T, w0, H - 4, e ? '' : '1 carré = 1 joule', 13, T.gris, 'start'); svg.innerHTML = b; $(el, '[data-n="1"]').disabled = e >= n;
      var P = S[k].slice(0, e).map(function (z) { return dec(z[1], 2); }).join(' × '), g = !e ? 'Cent joules entrent dans la chaîne. À chaque étape, une partie finit en <b>chaleur</b>.' : 'η&nbsp;=&nbsp;' + P + (e > 1 ? '&nbsp;=&nbsp;' + dec(reste(e) / 100, 2) : '') + '. ' + (e < n ? 'Le convertisseur suivant ne travaille que sur <b>ce qui reste</b>.' : k ? M[k] : 'Trois bons convertisseurs, et <b>la moitié</b> est perdue.'); if (g !== der) { der = g; msg.innerHTML = g; }
    }
    function pas(dt) { if (estLarge(el) !== L) { dessin(); } if (a < 1) { a = CALME ? 1 : Math.min(1, a + dt * 1.1); dessin(); return true; } return false; }
    el.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-s')) { k = +b.getAttribute('data-s'); e = 0; a = 1; actif(el, 's', k); } if (b.getAttribute('data-n') === '1' && e < S[k].length && a >= 1) { e++; a = 0; if (e === S[k].length && T.suite) { T.suite(); } } if (b.getAttribute('data-n') === '0') { e = 0; a = 1; } dessin(); if (T.reveil) { T.reveil(); } });
    actif(el, 's', 0); dessin(); return { pas: pas, etat: function () { return e + ' ' + reste(e).toFixed(1); } };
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
  [['lab-debit', 'debit', 'dans une solution, cations et anions se croisent. Leurs effets sur le courant&nbsp;:', ['se compensent', 's\u2019ajoutent', 'dépendent de leur masse'], 1],
    ['lab-pile', 'pile', 'on demande de plus en plus de courant à une pile. Sa tension&nbsp;:', ['reste la même', 'augmente', 'diminue'], 2],
    ['lab-bilan', 'bilan', 'on ajoute une seconde lampe en dérivation. La puissance fournie par le générateur&nbsp;:', ['reste la même', 'augmente', 'diminue'], 1],
    ['lab-joule', 'joule', 'on passe du montage en dérivation au montage en série. La résistance qui chauffe le plus&nbsp;:', ['reste la même', 'change', 'dépend du générateur'], 1],
    ['lab-chaine', 'chaine', 'trois convertisseurs de rendement 80\u00a0% se suivent. À la sortie, il reste&nbsp;:', ['80\u00a0%', 'environ 50\u00a0%', '40\u00a0%'], 1]].forEach(function (d) {
    var root = document.getElementById(d[0]), a, pred; if (!root) { return; }
    var boucle; a = El[d[1]]($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } }, reveil: function () { if (boucle) { boucle.kick(); } } }));
    pred = Prediction(root, $(root, '.le-w').firstElementChild, d[2], d[3], d[4]);
    boucle = Loop(root, function (dt) { return a.pas(dt); }); boucle.kick();
  });

  function u(x, n, w) { return '$\\pu{' + x.toFixed(n).replace('.', ',') + ' ' + w + '}$'; }

  /* =================== charge, intensité, source réelle =================== */
  (function () {
    var root = document.getElementById('tr-source'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var I = hasard([2, 3, 5]), t = hasard([10, 20, 30]), C = hasard([2, 3, 4]), E = hasard([9, 12]), r = hasard([.5, 1.5, 2]), i = hasard([.4, 1.2, 2]), k = hasard([2, 4]);
      return shuffle([
        ['Un courant de ' + u(I, 0, 'A') + ' circule pendant ' + u(t, 0, 's') + '. La charge qui traverse une section du fil vaut…', [u(I * t, 0, 'C'), u(t / I, 1, 'C'), u(I, 0, 'C')], '$\\Delta q = I \\times \\Delta t = ' + I + ' \\times ' + t + '$.'],
        ['Une batterie affiche ' + u(C, 0, 'A*h') + '. La charge correspondante vaut…', [u(C * 3600, 0, 'C'), u(C * 60, 0, 'C'), u(C, 0, 'C')], 'Une heure compte $\\pu{3600 s}$&nbsp;: $' + C + ' \\times 3600$.'],
        ['Une source réelle a pour caractéristique $U = ' + E + ' - ' + virg(r, r % 1 ? 1 : 0) + ' \\times I$. Sa résistance interne vaut…', [u(r, r % 1 ? 1 : 0, '\\Omega'), u(E, 0, '\\Omega'), u(E / r, 1, '\\Omega')], 'C\u2019est l\u2019opposé de la pente. L\u2019ordonnée à l\u2019origine, ' + E + ', est la tension à vide.'],
        ['Une source de tension à vide ' + u(E, 0, 'V') + ' et de résistance interne ' + u(r, r % 1 ? 1 : 0, '\\Omega') + ' débite ' + u(i, 1, 'A') + '. La tension à ses bornes vaut…', [u(E - r * i, 1, 'V'), u(E + r * i, 1, 'V'), u(r * i, 1, 'V')], '$U = E - r\\,I = ' + E + ' - ' + virg(r, r % 1 ? 1 : 0) + ' \\times ' + virg(i, 1) + '$.'],
        ['Entre deux points de la caractéristique, $I$ augmente de ' + u(.5, 1, 'A') + ' et $U$ diminue de ' + u(k * .5, 1, 'V') + '. La résistance interne vaut…', [u(k, 0, '\\Omega'), u(k * .5, 1, '\\Omega'), u(1 / k, 2, '\\Omega')], '$r = \\dfrac{' + virg(k * .5, 1) + '}{0{,}5}$.'],
        ['La tension à vide d\u2019une source réelle se mesure…', ['quand elle ne débite aucun courant', 'quand elle débite le plus grand courant possible', 'avec un ampèremètre à ses bornes'], '$I = 0$, donc $U = E - r \\times 0 = E$.']]);
    });
  })();

  /* =================== puissance, énergie, effet Joule, rendement =================== */
  (function () {
    var root = document.getElementById('tr-puiss'); if (!root) { return; }
    Quiz(root, null, 6, function () {
      var U = hasard([6, 12, 24]), I = hasard([.5, 2, 3]), P = hasard([500, 1000, 2000]), h = hasard([2, 3, 4]), R = hasard([5, 10, 20]), i = hasard([2, 3]), f = hasard([50, 80, 200]), n = hasard([.6, .8, .9]), k = hasard([2, 3, 10]);
      return shuffle([
        ['Un appareil soumis à ' + u(U, 0, 'V') + ' est traversé par ' + u(I, 1, 'A') + '. Il reçoit une puissance de…', [u(U * I, 0, 'W'), u(U / I, 0, 'W'), u(U + I, 1, 'W')], '$P = U \\times I = ' + U + ' \\times ' + virg(I, 1) + '$.'],
        ['Un radiateur de ' + u(P, 0, 'W') + ' chauffe pendant ' + u(h, 0, 'h') + '. L\u2019énergie consommée vaut…', [u(P * h / 1000, 0, 'kW*h'), u(P / h / 1000, 2, 'kW*h'), u(P * h, 0, 'kW*h')], '$E = P \\times \\Delta t = ' + virg(P / 1000, P % 1000 ? 1 : 0) + ' \\times ' + h + '$, avec $P$ en kilowatts et $\\Delta t$ en heures.'],
        ['Un conducteur ohmique de ' + u(R, 0, '\\Omega') + ' est parcouru par ' + u(i, 0, 'A') + '. Il dissipe…', [u(R * i * i, 0, 'W'), u(R * i, 0, 'W'), u(R / i, 1, 'W')], '$P = R\\,I^2 = ' + R + ' \\times ' + i + '^2$.'],
        ['L\u2019intensité dans un fil est multipliée par ' + k + '. La puissance dissipée est multipliée par…', ['' + k * k, '' + k, '' + (k === 2 ? 8 : 2 * k)], 'Elle est proportionnelle au <b>carré</b> de l\u2019intensité.'],
        ['Un convertisseur reçoit ' + u(f, 0, 'J') + ' et fournit ' + u(f * n, 0, 'J') + ' utiles. Son rendement vaut…', [virg(n, 2).replace('{,}', ','), virg(1 / n, 2).replace('{,}', ','), virg(1 - n, 2).replace('{,}', ',')], '$\\eta = \\dfrac{' + (f * n).toFixed(0) + '}{' + f + '}$. Un rendement ne dépasse jamais 1.'],
        ['Un générateur alimente un moteur ' + u(8, 0, 'W') + ' et une lampe ' + u(k, 0, 'W') + '. Il fournit…', [u(8 + k, 0, 'W'), u(8, 0, 'W'), u(8 * k, 0, 'W')], 'Les puissances reçues s\u2019additionnent, en série comme en dérivation.']]);
    });
  })();

  /* =================== quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['L\u2019intensité d\u2019un courant continu mesure…', ['le débit de charge électrique', 'la vitesse des électrons', 'l\u2019énergie des électrons'], '$I = \\dfrac{\\Delta q}{\\Delta t}$, en coulombs par seconde.'],
      ['Dans un fil métallique, les électrons se déplacent…', ['dans le sens inverse du courant', 'dans le sens du courant', 'presque à la vitesse de la lumière'], 'Ils sont négatifs et avancent d\u2019une fraction de millimètre par seconde.'],
      ['L\u2019ampère-heure est une unité…', ['de charge électrique', 'd\u2019énergie', 'd\u2019intensité'], 'Une intensité multipliée par une durée&nbsp;: $\\pu{1 A*h} = \\pu{3600 C}$.'],
      ['On modélise une source réelle de tension continue par une source idéale…', ['en série avec une résistance', 'en dérivation avec une résistance', 'en série avec un voltmètre'], 'La tension $r\\,I$ aux bornes de cette résistance se retranche de $E$.'],
      ['Les phares d\u2019une voiture faiblissent quand on démarre parce que…', ['le démarreur demande un courant très intense à la batterie', 'la batterie est vide', 'le moteur consomme de la lumière'], 'La tension $U = E - r\\,I$ diminue quand $I$ augmente.'],
      ['Une pile usée affiche $\\pu{1,4 V}$ au voltmètre mais n\u2019allume plus la lampe. C\u2019est que…', ['sa résistance interne a beaucoup augmenté', 'le voltmètre est faux', 'elle ne contient plus d\u2019électrons'], 'Sans courant, $r$ ne se voit pas. Dès qu\u2019elle débite, la tension s\u2019effondre.'],
      ['Un volt équivaut à…', ['un joule par coulomb', 'un joule par seconde', 'un coulomb par seconde'], 'La tension est l\u2019énergie transférée par coulomb.'],
      ['Le kilowattheure est une unité…', ['d\u2019énergie', 'de puissance', 'de durée'], '$\\pu{1 kW*h} = \\pu{1E3 W} \\times \\pu{3600 s} = \\pu{3,6E6 J}$.'],
      ['Une bouilloire domestique a une puissance de l\u2019ordre de…', ['$\\pu{2 kW}$', '$\\pu{20 W}$', '$\\pu{2 MW}$'], 'Les appareils qui chauffent sont les plus gourmands de la maison.'],
      ['Deux résistances différentes sont en série. Celle qui chauffe le plus est…', ['la plus grande', 'la plus petite', 'la plus proche du générateur'], 'Même intensité, donc $P = R\\,I^2$.'],
      ['On transporte l\u2019électricité sous très haute tension pour…', ['réduire l\u2019intensité, donc les pertes', 'faire avancer les électrons plus vite', 'réduire la résistance des câbles'], 'À puissance égale, $I = P / U$ diminue, et les pertes valent $R\\,I^2$.'],
      ['Le rendement d\u2019un convertisseur est le rapport…', ['énergie utile sur énergie fournie', 'énergie fournie sur énergie utile', 'énergie dissipée sur énergie utile'], 'Il est toujours compris entre 0 et 1.'],
      ['Deux convertisseurs de rendements 0,9 et 0,5 se suivent. Le rendement total vaut…', ['0,45', '0,70', '1,4'], 'Le second ne travaille que sur ce que le premier lui laisse&nbsp;: les rendements se multiplient.'],
      ['Dans un circuit, la puissance fournie par le générateur est égale à…', ['la somme des puissances reçues par les récepteurs', 'la puissance du plus gros récepteur', 'la moyenne des puissances reçues'], 'L\u2019énergie se conserve.']
    ], 8);
  })();

})();
</script>
