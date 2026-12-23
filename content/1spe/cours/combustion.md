+++
title = "Combustions"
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
/* combustions */
.cb-large { max-width: 720px; } svg.cb-petit { max-width: 190px; } .cb-eq { margin: 0.2em 0 0.6em; text-align: center; font-weight: 600; } .le-w .le-svg { touch-action: manipulation; }
.cb-coefs { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.4em 0.55em; margin: 0.6em 0 0.9em; } .cb-c { display: inline-flex; align-items: center; gap: 0.35em; } .cb-c span { font-weight: 600; } .cb-c b { min-width: 1.4em; text-align: center; font-size: 1.15em; color: #1F78C8; } .cb-op { color: var(--slate); font-size: 1.15em; }
.cb-c button { width: 1.9em; height: 1.9em; padding: 0; border: 1px solid #CBD5E1; border-radius: 50%; background: #fff; color: var(--ink); font-size: 1em; line-height: 1; cursor: pointer; } .cb-c button:hover { background: #EEF2F7; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Se chauffer, cuisiner, rouler, voler&nbsp;: nous vivons du feu. D'où sort toute cette énergie, combien peut-on en tirer d'un gramme de matière, et que laisse-t-elle derrière elle&nbsp;?</p>

## Qu'est-ce qui brûle&nbsp;? {.nt-h2}

### Où passe la cire&nbsp;? {.nt-h3}

<p>Une bougie allumée raccourcit, et rien ne tombe dessous. La cire a-t-elle disparu&nbsp;? Soufflez la flamme&nbsp;: un filet blanc s'élève de la mèche. Approchez-en une allumette, sans toucher la mèche&nbsp;: la bougie se rallume. Ce filet est de la cire évaporée, recondensée en gouttelettes, et c'est <b>elle</b> qui brûle.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 760 330" role="img" aria-label="Une bougie : la cire fond, monte dans la mèche, s’évapore et brûle avec le dioxygène de l’air" font-family="system-ui, sans-serif"><path d="M380.0 196.0C319.3 196.0 331.4 133.0 380.0 46.0C428.6 133.0 440.8 196.0 380.0 196.0Z" fill="#F97316"/><path d="M380.0 196.0C335.6 196.0 344.5 153.2 380.0 94.0C415.5 153.2 424.4 196.0 380.0 196.0Z" fill="#FBBF24"/><path d="M380.0 196.0C353.3 196.0 358.6 173.3 380.0 142.0C401.4 173.3 406.7 196.0 380.0 196.0Z" fill="#FBBF24"/><path d="M363 192Q358 168 368 150Q374 178 380 180Q386 178 392 150Q402 168 397 192Q380 202 363 192Z" fill="#3B82F6" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round" opacity=".75"/><rect x="332.0" y="216.0" width="96.0" height="104.0" rx="5" fill="#fff" stroke="#64748B" stroke-width="1.5"/><path d="M334 219Q380 240 426 219Z" fill="#FBE9B7" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M380.0 228.0L380.0 184.0" stroke="#334155" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M260.0 206.0L321.5 199.0" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M330.0 198.0L320.0 204.5L318.7 193.9Z" fill="#1F78C8"/><path d="M500.0 206.0L438.5 199.0" stroke="#1F78C8" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M430.0 198.0L441.3 193.9L440.0 204.5Z" fill="#1F78C8"/><text x="252.0" y="211.0" font-size="15" fill="#1F78C8" text-anchor="end" font-weight="600">air</text><text x="508.0" y="211.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="600">air</text><path d="M392.0 92.0L465.0 70.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="392.0" cy="92.0" r="2.6" fill="#64748B" stroke="none" stroke-width="1"/><text x="470.0" y="75.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">suie incandescente : la lumière</text><path d="M366.0 180.0L295.0 150.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="366.0" cy="180.0" r="2.6" fill="#64748B" stroke="none" stroke-width="1"/><text x="290.0" y="155.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">zone bleue : assez d’air</text><path d="M384.0 170.0L465.0 140.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="384.0" cy="170.0" r="2.6" fill="#64748B" stroke="none" stroke-width="1"/><text x="470.0" y="145.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">vapeur de cire : c’est elle qui brûle</text><path d="M354.0 224.0L295.0 262.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="354.0" cy="224.0" r="2.6" fill="#64748B" stroke="none" stroke-width="1"/><text x="290.0" y="267.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">cire liquide, dans la mèche</text><path d="M410.0 280.0L465.0 280.0" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" fill="none"/><circle cx="410.0" cy="280.0" r="2.6" fill="#64748B" stroke="none" stroke-width="1"/><text x="470.0" y="285.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">cire solide</text></svg>

<p>Tenez maintenant un verre froid juste au-dessus de la flamme&nbsp;: il se couvre de buée. Versez-y un peu d'eau de chaux et agitez&nbsp;: elle se trouble. La flamme rejette donc de l'<b>eau</b> et du <b>dioxyde de carbone</b>. Les atomes de la cire n'ont pas disparu, ils sont partis dans l'air.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Plus lourd que la cire</p>
<p>Si l'on recueille tout ce qui sort de la flamme pendant que brûle $\pu{1,0 g}$ de cire, on trouve $\pu{3,1 g}$ de dioxyde de carbone et $\pu{1,3 g}$ d'eau. Comment une bougie peut-elle produire plus de matière qu'elle n'en contient&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Avec l'aide de l'air</span></summary>
<div class="nt-d-body">
<p>La cire a réagi avec $\pu{3,4 g}$ de dioxygène, pris dans l'air&nbsp;: $1{,}0 + 3{,}4 = 3{,}1 + 1{,}3$. La masse se conserve, à condition de compter tous les réactifs. Une bougie sous une cloche s'éteint, alors qu'il lui reste beaucoup de cire.</p>
</div>
</details>

### Un transfert d'électrons {.nt-h3}

<p>La cire et le dioxygène échangent des électrons, comme dans toute réaction d'<a href="../oxydo">oxydoréduction</a>. Le dioxygène les capte&nbsp;: c'est l'<b>oxydant</b>. La cire les cède&nbsp;: c'est le <b>réducteur</b>.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 680 210" role="img" aria-label="Le combustible cède des électrons au dioxygène" font-family="system-ui, sans-serif"><rect x="4" y="4" width="250" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="426" y="4" width="250" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><path d="M129.0 72.0L95.3 72.0" stroke="#1E293B" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M129.0 72.0L162.8 72.0" stroke="#1E293B" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M129.0 72.0L129.0 38.3" stroke="#1E293B" stroke-width="3.0" stroke-linecap="round" fill="none"/><path d="M129.0 72.0L129.0 105.8" stroke="#1E293B" stroke-width="3.0" stroke-linecap="round" fill="none"/><g><circle cx="129.0" cy="72.0" r="16.9" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="129.0" y="79.1" font-size="19.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><g><circle cx="95.3" cy="72.0" r="11.5" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="95.3" y="76.8" font-size="13.2" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="162.8" cy="72.0" r="11.5" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="162.8" y="76.8" font-size="13.2" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="129.0" cy="38.3" r="11.5" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="129.0" y="43.1" font-size="13.2" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="129.0" cy="105.8" r="11.5" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="129.0" y="110.6" font-size="13.2" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><path d="M532.8 42.4L569.2 42.4" stroke="#1E293B" stroke-width="2.9" stroke-linecap="round" fill="none"/><path d="M532.8 49.6L569.2 49.6" stroke="#1E293B" stroke-width="2.9" stroke-linecap="round" fill="none"/><g><circle cx="532.8" cy="46.0" r="15.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="532.8" y="52.6" font-size="17.9" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="569.2" cy="46.0" r="15.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="569.2" y="52.6" font-size="17.9" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><path d="M532.8 92.4L569.2 92.4" stroke="#1E293B" stroke-width="2.9" stroke-linecap="round" fill="none"/><path d="M532.8 99.6L569.2 99.6" stroke="#1E293B" stroke-width="2.9" stroke-linecap="round" fill="none"/><g><circle cx="532.8" cy="96.0" r="15.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="532.8" y="102.6" font-size="17.9" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="569.2" cy="96.0" r="15.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="569.2" y="102.6" font-size="17.9" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><text x="129.0" y="156.0" font-size="16" fill="#C2590A" text-anchor="middle" font-weight="600">combustible</text><text x="129.0" y="180.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">réducteur : il est oxydé</text><text x="551.0" y="156.0" font-size="16" fill="#1F78C8" text-anchor="middle" font-weight="600">comburant</text><text x="551.0" y="180.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">oxydant : il est réduit</text><circle cx="282.0" cy="86.0" r="5.4" fill="#FBBF24" stroke="#64748B" stroke-width="0.8"/><circle cx="298.5" cy="86.0" r="5.4" fill="#FBBF24" stroke="#64748B" stroke-width="0.8"/><circle cx="315.0" cy="86.0" r="5.4" fill="#FBBF24" stroke="#64748B" stroke-width="0.8"/><circle cx="331.5" cy="86.0" r="5.4" fill="#FBBF24" stroke="#64748B" stroke-width="0.8"/><circle cx="348.0" cy="86.0" r="5.4" fill="#FBBF24" stroke="#64748B" stroke-width="0.8"/><circle cx="364.5" cy="86.0" r="5.4" fill="#FBBF24" stroke="#64748B" stroke-width="0.8"/><circle cx="381.0" cy="86.0" r="5.4" fill="#FBBF24" stroke="#64748B" stroke-width="0.8"/><circle cx="397.5" cy="86.0" r="5.4" fill="#FBBF24" stroke="#64748B" stroke-width="0.8"/><path d="M266.0 110.0L407.4 110.0" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M416.0 110.0L405.3 115.4L405.3 104.6Z" fill="#1E293B"/><text x="340.0" y="64.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">8 électrons</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Une <b>combustion</b> est une réaction d'<span class="imp nt-hole">oxydoréduction</span> qui libère de l'énergie, entre&nbsp;:</p>
<ul class="nt-facts">
<li>un <span class="imp nt-hole">combustible</span>, qui est le réducteur&nbsp;;</li>
<li>un <span class="imp nt-hole">comburant</span>, qui est l'oxydant, le plus souvent le dioxygène de l'air.</li>
</ul>
</div>

<p>Le bois et l'air se côtoient pourtant sans s'enflammer. Il faut chauffer pour démarrer&nbsp;; ensuite, le feu fournit lui-même la chaleur dont il a besoin.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 290" role="img" aria-label="Triangle du feu : combustible, comburant, chaleur ; il suffit d’ôter un côté pour éteindre" font-family="system-ui, sans-serif"><path d="M280.0 22.0L140.0 246.0" stroke="#C2590A" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M280.0 22.0L420.0 246.0" stroke="#1F78C8" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M140.0 246.0L420.0 246.0" stroke="#D63B3B" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M280.0 216.0C231.4 216.0 241.1 165.6 280.0 96.0C318.9 165.6 328.6 216.0 280.0 216.0Z" fill="#F97316"/><path d="M280.0 216.0C244.5 216.0 251.6 181.7 280.0 134.4C308.4 181.7 315.5 216.0 280.0 216.0Z" fill="#FBBF24"/><path d="M280.0 216.0C258.6 216.0 262.9 197.9 280.0 172.8C297.1 197.9 301.4 216.0 280.0 216.0Z" fill="#FBBF24"/><text x="196.0" y="118.0" font-size="16" fill="#C2590A" text-anchor="end" font-weight="600">combustible</text><text x="196.0" y="138.0" font-size="14" fill="#64748B" text-anchor="end" font-weight="400">le réducteur</text><text x="364.0" y="118.0" font-size="16" fill="#1F78C8" text-anchor="start" font-weight="600">comburant</text><text x="364.0" y="138.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">l’oxydant</text><text x="280.0" y="278.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">chaleur, pour démarrer</text></svg>

<p>Il suffit d'ôter un seul côté du triangle pour éteindre un feu.</p>

<div class="nt-scroll"><table class="av-t sy-tt">
<tbody>
<tr><th>On ôte…</th><td>Comment</td></tr>
<tr><th>le comburant</th><td>couvercle sur une poêle en feu, couverture, extincteur à $\ce{CO2}$</td></tr>
<tr><th>la chaleur</th><td>eau sur du bois en feu</td></tr>
<tr><th>le combustible</th><td>fermer le robinet de gaz, tracer un coupe-feu en forêt</td></tr>
</tbody></table></div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Jamais d'eau sur de l'huile en feu&nbsp;: l'eau, plus dense, coule au fond de la poêle, s'y vaporise d'un coup et projette l'huile enflammée dans toute la pièce.</p>
</div>

### Les combustibles usuels {.nt-h3}

<p>La plupart sont des mélanges d'<b>alcanes</b>, tirés du gaz naturel et du pétrole. Plus la chaîne carbonée est longue, plus les molécules <a href="../cohesion">s'attirent</a>&nbsp;: les petites forment un gaz, les moyennes un liquide, les grandes un solide.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 740 236" role="img" aria-label="Combustibles usuels rangés selon le nombre d’atomes de carbone de leurs molécules" font-family="system-ui, sans-serif"><rect x="58.0" y="96.0" width="20.0" height="34.0" rx="6" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="68.0" y="62.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">méthane</text><text x="68.0" y="82.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">gaz de ville</text><rect x="102.0" y="96.0" width="42.0" height="34.0" rx="8" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="123.0" y="156.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">propane, butane</text><text x="123.0" y="175.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">bouteilles</text><rect x="146.0" y="96.0" width="127.0" height="34.0" rx="8" fill="#F9D3B4" stroke="none" stroke-width="1"/><text x="211.0" y="62.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">essence</text><text x="211.0" y="82.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">voitures</text><rect x="256.0" y="96.0" width="108.0" height="34.0" rx="8" fill="#F9D3B4" stroke="none" stroke-width="1"/><text x="310.0" y="156.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">kérosène</text><text x="310.0" y="175.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">avions</text><rect x="344.0" y="96.0" width="152.0" height="34.0" rx="8" fill="#F9D3B4" stroke="none" stroke-width="1"/><text x="420.0" y="62.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">gazole</text><text x="420.0" y="82.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">camions, fioul</text><rect x="520.0" y="96.0" width="196.0" height="34.0" rx="8" fill="#E8E0F8" stroke="none" stroke-width="1"/><text x="618.0" y="156.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">paraffine</text><text x="618.0" y="175.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">bougies</text><text x="68.0" y="118.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">1</text><text x="156.0" y="118.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">5</text><text x="266.0" y="118.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">10</text><text x="376.0" y="118.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">15</text><text x="486.0" y="118.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">20</text><text x="596.0" y="118.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">25</text><text x="706.0" y="118.0" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">30</text><rect x="184.0" y="212.0" width="16.0" height="16.0" rx="4" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="206.0" y="225.0" font-size="14" fill="#1E293B" text-anchor="start" font-weight="400">gaz</text><rect x="304.0" y="212.0" width="16.0" height="16.0" rx="4" fill="#F9D3B4" stroke="none" stroke-width="1"/><text x="326.0" y="225.0" font-size="14" fill="#1E293B" text-anchor="start" font-weight="400">liquide</text><rect x="444.0" y="212.0" width="16.0" height="16.0" rx="4" fill="#E8E0F8" stroke="none" stroke-width="1"/><text x="466.0" y="225.0" font-size="14" fill="#1E293B" text-anchor="start" font-weight="400">solide</text><text x="30.0" y="22.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">nombre d’atomes de carbone par molécule</text></svg>

<ul class="nt-facts">
<li>Les <b>alcools</b>, surtout l'éthanol $\ce{C2H6O}$, tiré de la betterave, du blé ou de la canne à sucre et mélangé à l'essence.</li>
<li>Le <b>bois</b>, fait surtout de cellulose, et le <b>charbon</b>, presque uniquement du carbone.</li>
<li>Le <b>dihydrogène</b> $\ce{H2}$, qui n'est pas une espèce organique&nbsp;: sans carbone, il brûle sans former de $\ce{CO2}$.</li>
</ul>

## Écrire l'équation {.nt-h2}

### La combustion complète {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Quand le dioxygène ne manque pas, la combustion d'un alcane ou d'un alcool est <span class="imp nt-hole">complète</span>. Elle ne forme que deux produits&nbsp;: le <span class="imp nt-hole">dioxyde de carbone</span> $\ce{CO2}$ et l'<span class="imp nt-hole">eau</span> $\ce{H2O}$.</p>
</div>

<p>Les réactifs et les produits sont donc connus d'avance. Il ne reste qu'à retrouver, à droite, chacun des atomes de gauche.</p>

<div class="nt-lab" id="lab-ajuster">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Animation</p>
<p class="nt-lab-title">Compter les atomes</p>
<div class="le-w"></div>
</div>

<p>L'ordre compte. Le carbone ne se trouve que dans une espèce de chaque côté, l'hydrogène aussi&nbsp;: on commence par eux. L'oxygène est partout, on le garde pour la fin&nbsp;: changer le nombre de $\ce{O2}$ ne dérange aucun autre atome.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: la combustion du propane $\ce{C3H8}$</p>
<svg class="nt-svg nt-svg-l" viewBox="0 0 740 300" role="img" aria-label="Ajuster la combustion du propane : carbone, puis hydrogène, puis oxygène" font-family="system-ui, sans-serif"><rect x="4" y="6" width="732" height="90" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><g><circle cx="36.0" cy="52.0" r="18.8" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="59.9" font-size="21.6" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><text x="64.0" y="58.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">carbone</text><rect x="4" y="104" width="732" height="90" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><g><circle cx="36.0" cy="150.0" r="12.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="155.4" font-size="14.7" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><text x="64.0" y="156.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">hydrogène</text><rect x="4" y="202" width="732" height="90" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><g><circle cx="36.0" cy="248.0" r="18.0" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="255.6" font-size="20.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><text x="64.0" y="254.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">oxygène</text><g><circle cx="232.0" cy="52.0" r="12.5" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="232.0" y="57.3" font-size="14.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><path d="M560.0 25.7L542.0 25.7" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 22.3L542.0 22.3" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 22.3L578.0 22.3" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 25.7L578.0 25.7" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><g><circle cx="560.0" cy="24.0" r="7.8" fill="#475569" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="542.0" cy="24.0" r="7.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="578.0" cy="24.0" r="7.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="263.0" cy="52.0" r="12.5" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="263.0" y="57.3" font-size="14.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><path d="M560.0 52.7L542.0 52.7" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 49.3L542.0 49.3" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 49.3L578.0 49.3" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 52.7L578.0 52.7" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><g><circle cx="560.0" cy="51.0" r="7.8" fill="#475569" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="542.0" cy="51.0" r="7.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="578.0" cy="51.0" r="7.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="294.0" cy="52.0" r="12.5" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="294.0" y="57.3" font-size="14.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><path d="M560.0 79.7L542.0 79.7" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 76.3L542.0 76.3" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 76.3L578.0 76.3" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M560.0 79.7L578.0 79.7" stroke="#1E293B" stroke-width="1.4" stroke-linecap="round" fill="none"/><g><circle cx="560.0" cy="78.0" r="7.8" fill="#475569" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="542.0" cy="78.0" r="7.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="578.0" cy="78.0" r="7.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/></g><g><circle cx="206.0" cy="150.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="206.0" y="153.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="227.0" cy="150.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="227.0" y="153.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="248.0" cy="150.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="248.0" y="153.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="269.0" cy="150.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="269.0" y="153.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="290.0" cy="150.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="290.0" y="153.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="311.0" cy="150.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="311.0" y="153.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="332.0" cy="150.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="332.0" y="153.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="353.0" cy="150.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="353.0" y="153.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><path d="M518.0 132.8L503.6 143.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M518.0 132.8L532.4 143.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="518.0" cy="132.8" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="518.0" y="136.8" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="503.6" cy="143.2" r="6.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="503.6" y="146.1" font-size="7.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="532.4" cy="143.2" r="6.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="532.4" y="146.1" font-size="7.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><path d="M598.0 132.8L583.6 143.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M598.0 132.8L612.4 143.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="598.0" cy="132.8" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="598.0" y="136.8" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="583.6" cy="143.2" r="6.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="583.6" y="146.1" font-size="7.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="612.4" cy="143.2" r="6.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="612.4" y="146.1" font-size="7.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><path d="M518.0 162.8L503.6 173.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M518.0 162.8L532.4 173.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="518.0" cy="162.8" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="518.0" y="166.8" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="503.6" cy="173.2" r="6.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="503.6" y="176.1" font-size="7.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="532.4" cy="173.2" r="6.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="532.4" y="176.1" font-size="7.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><path d="M598.0 162.8L583.6 173.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M598.0 162.8L612.4 173.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="598.0" cy="162.8" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="598.0" y="166.8" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="583.6" cy="173.2" r="6.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="583.6" y="176.1" font-size="7.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="612.4" cy="173.2" r="6.8" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="612.4" y="176.1" font-size="7.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><path d="M490.8 229.8L513.2 229.8" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M490.8 234.2L513.2 234.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="490.8" cy="232.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="490.8" y="236.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="513.2" cy="232.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="513.2" y="236.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><path d="M548.8 229.8L571.2 229.8" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M548.8 234.2L571.2 234.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="548.8" cy="232.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="548.8" y="236.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="571.2" cy="232.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="571.2" y="236.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><path d="M606.8 229.8L629.2 229.8" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M606.8 234.2L629.2 234.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="606.8" cy="232.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="606.8" y="236.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="629.2" cy="232.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="629.2" y="236.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><path d="M519.8 261.8L542.2 261.8" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M519.8 266.2L542.2 266.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="519.8" cy="264.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="519.8" y="268.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="542.2" cy="264.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="542.2" y="268.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><path d="M577.8 261.8L600.2 261.8" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M577.8 266.2L600.2 266.2" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" fill="none"/><g><circle cx="577.8" cy="264.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="577.8" y="268.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="600.2" cy="264.0" r="9.6" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="600.2" y="268.0" font-size="11.0" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="206.0" cy="234.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="206.0" y="238.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="235.0" cy="234.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="235.0" y="238.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="264.0" cy="234.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="264.0" y="238.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="293.0" cy="234.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="293.0" y="238.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="322.0" cy="234.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="322.0" y="238.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="351.0" cy="234.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="351.0" y="238.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="206.0" cy="263.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="206.0" y="267.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="235.0" cy="263.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="235.0" y="267.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="264.0" cy="263.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="264.0" y="267.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="293.0" cy="263.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="293.0" y="267.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><path d="M398.0 52.0L439.8 52.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M448.0 52.0L437.8 57.1L437.8 46.9Z" fill="#1E293B"/><path d="M398.0 150.0L439.8 150.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M448.0 150.0L437.8 155.1L437.8 144.9Z" fill="#1E293B"/><path d="M398.0 248.0L439.8 248.0" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M448.0 248.0L437.8 253.1L437.8 242.9Z" fill="#1E293B"/><text x="690.0" y="58.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">3 CO₂</text><text x="690.0" y="156.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">4 H₂O</text><text x="690.0" y="254.0" font-size="16" fill="#1E293B" text-anchor="middle" font-weight="600">5 O₂</text></svg>
<ol class="nt-steps">
<li><p>Le <b>carbone</b>. Trois atomes C donnent trois $\ce{CO2}$.</p></li>
<li><p>L'<b>hydrogène</b>. Huit atomes H, deux par molécule d'eau&nbsp;: quatre $\ce{H2O}$.</p></li>
<li><p>L'<b>oxygène</b>. À droite, il en faut $3 \times 2 + 4 \times 1 = 10$&nbsp;: ils viennent de cinq $\ce{O2}$.</p></li>
</ol>
<p class="nt-center sy-eq">$\ce{C3H8 + 5 O2 -> 3 CO2 + 4 H2O}$</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Et pour un alcool&nbsp;?</p>
<p>Ajuster l'équation de la combustion complète de l'éthanol $\ce{C2H6O}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">La molécule apporte un peu d'oxygène</span></summary>
<div class="nt-d-body">
<p>Deux C donnent $2\,\ce{CO2}$, six H donnent $3\,\ce{H2O}$. À droite, on compte $2 \times 2 + 3 = 7$ atomes d'oxygène. L'éthanol en apporte déjà un&nbsp;: il en manque six, soit $3\,\ce{O2}$.</p>
<p class="nt-center sy-eq">$\ce{C2H6O + 3 O2 -> 2 CO2 + 3 H2O}$</p>
</div>
</details>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>On trouve parfois un nombre <b>impair</b> d'atomes d'oxygène à fournir. Pour le butane, il en faut 13, donc $\dfrac{13}{2}$ molécules de $\ce{O2}$. On peut garder la fraction, ou tout doubler&nbsp;: $\ce{2 C4H10 + 13 O2 -> 8 CO2 + 10 H2O}$.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-eq">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Ajuster une combustion</p>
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
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Une seule équation pour tous les alcanes</span></summary>
<div class="nt-d-body">
<p>Dans une chaîne, chaque carbone porte deux hydrogènes, et il en faut un de plus à chaque bout&nbsp;: un alcane s'écrit $\ce{C_{$n$}H_{$2n+2$}}$. En suivant la même méthode avec des lettres&nbsp;: $n$ molécules de $\ce{CO2}$, $n + 1$ molécules de $\ce{H2O}$, donc $2n + n + 1 = 3n + 1$ atomes d'oxygène.</p>
<p class="nt-center sy-eq">$\ce{C_{$n$}H_{$2n+2$}} + \dfrac{3n+1}{2}\,\ce{O2} \to n\,\ce{CO2} + (n+1)\,\ce{H2O}$</p>
<p>Pour $n = 3$, on retrouve bien 5, 3 et 4.</p>
</div>
</details>

### Retrouver l'équation avec les électrons {.nt-h3}

<p>Les deux couples de la combustion du méthane sont $\ce{CO2}/\ce{CH4}$ et $\ce{O2}/\ce{H2O}$. Chacun a sa demi-équation.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: la combustion du méthane</p>
<ol class="nt-steps">
<li><p>Le méthane est <b>oxydé</b>. On équilibre l'oxygène avec $\ce{H2O}$, l'hydrogène avec $\ce{H+}$, la charge avec $\ce{e-}$&nbsp;:</p>
<p class="nt-center sy-eq">$\ce{CH4 + 2 H2O = CO2 + 8 H+ + 8 e-}$</p></li>
<li><p>Le dioxygène est <b>réduit</b>&nbsp;:</p>
<p class="nt-center sy-eq">$\ce{O2 + 4 H+ + 4 e- = 2 H2O}$</p></li>
<li><p>Le méthane cède huit électrons, une molécule $\ce{O2}$ n'en capte que quatre&nbsp;: il faut <b>deux</b> $\ce{O2}$. On additionne, et les $\ce{H+}$ disparaissent avec les électrons.</p>
<p class="nt-center sy-eq">$\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$</p></li>
</ol>
</div>

<p class="nt-note">Une flamme n'est pas une solution aqueuse&nbsp;: aucun ion $\ce{H+}$ libre n'y circule. Les demi-équations servent ici à compter les électrons.</p>

### Quand l'air manque {.nt-h3}

<p>Une flamme de gazinière est bleue. Une flamme de briquet est jaune et noircit ce qu'elle touche. Le combustible est presque le même&nbsp;: c'est l'arrivée d'air qui change.</p>

<div class="nt-lab" id="lab-air">
<p class="nt-tag"><i class="fa-solid fa-fire"></i>Animation</p>
<p class="nt-lab-title">Dix molécules de méthane, et de moins en moins d'air</p>
<div class="le-w"></div>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Si le dioxygène est en défaut, la combustion est <span class="imp nt-hole">incomplète</span>. Il se forme aussi du <span class="imp nt-hole">monoxyde de carbone</span> $\ce{CO}$ et du carbone, la <span class="imp nt-hole">suie</span>.</p>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Le monoxyde de carbone est invisible, inodore et mortel&nbsp;: il prend la place du dioxygène dans le sang. En France, il intoxique environ 3&nbsp;000 personnes par an, et en tue une centaine. Un chauffage ou un chauffe-eau mal entretenu, un barbecue à l'intérieur, une aération bouchée suffisent.</p>
</div>

## Combien d'énergie&nbsp;? {.nt-h2}

### Le pouvoir calorifique {.nt-h3}

<p>Pour faire bouillir l'eau des pâtes, faut-il emporter $\pu{20 g}$ de butane ou $\pu{200 g}$&nbsp;? La réponse dépend de l'énergie que chaque gramme peut libérer.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <b>pouvoir calorifique massique</b> $PC$ d'un combustible est l'<span class="imp nt-hole">énergie</span> libérée par la combustion complète d'un <span class="imp nt-hole">kilogramme</span> de ce combustible. Il s'exprime en $\pu{J/kg}$, ou plus souvent en $\pu{MJ/kg}$.</p>
<p>La combustion d'une masse $m$ libère donc&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$E = m \times PC$</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 720 300" role="img" aria-label="Pouvoirs calorifiques massiques, en mégajoules par kilogramme" font-family="system-ui, sans-serif"><text x="150.0" y="28.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">dihydrogène</text><rect x="162.0" y="8.0" width="468.0" height="28.0" rx="5" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="638.0" y="28.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">120</text><text x="150.0" y="66.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">méthane</text><rect x="162.0" y="46.0" width="195.0" height="28.0" rx="5" fill="#F9D3B4" stroke="none" stroke-width="1"/><text x="365.0" y="66.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">50</text><text x="150.0" y="104.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">butane</text><rect x="162.0" y="84.0" width="179.4" height="28.0" rx="5" fill="#F9D3B4" stroke="none" stroke-width="1"/><text x="349.4" y="104.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">46</text><text x="150.0" y="142.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">essence</text><rect x="162.0" y="122.0" width="171.6" height="28.0" rx="5" fill="#F9D3B4" stroke="none" stroke-width="1"/><text x="341.6" y="142.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">44</text><text x="150.0" y="180.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">charbon</text><rect x="162.0" y="160.0" width="117.0" height="28.0" rx="5" fill="#F9D3B4" stroke="none" stroke-width="1"/><text x="287.0" y="180.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">30</text><text x="150.0" y="218.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">éthanol</text><rect x="162.0" y="198.0" width="105.3" height="28.0" rx="5" fill="#D8F0D2" stroke="none" stroke-width="1"/><text x="275.3" y="218.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">27</text><text x="150.0" y="256.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">bois sec</text><rect x="162.0" y="236.0" width="70.2" height="28.0" rx="5" fill="#D8F0D2" stroke="none" stroke-width="1"/><text x="240.2" y="256.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">18</text><path d="M162.0 2.0L162.0 270.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="162.0" y="293.0" font-size="13.5" fill="#64748B" text-anchor="start" font-weight="400">énergie libérée par kilogramme (MJ/kg)</text></svg>

<p>Un repère&nbsp;: un corps humain dépense environ $\pu{10 MJ}$ par jour. C'est l'énergie d'un grand verre d'essence.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>L'eau des pâtes</p>
<p>Porter $\pu{1,0 L}$ d'eau de $\pu{20 °C}$ à $\pu{100 °C}$ demande $\pu{330 kJ}$. Quelle masse de butane faut-il au minimum&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Environ 7 grammes</span></summary>
<div class="nt-d-body">
<p>Le pouvoir calorifique du butane est de $\pu{46 MJ/kg}$, soit $\pu{46 kJ/g}$&nbsp;: $m = \dfrac{E}{PC} = \dfrac{330}{46} = \pu{7,2 g}$. En pratique, il en faut deux à trois fois plus&nbsp;: une grande partie de la chaleur contourne la casserole.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Deux valeurs pour le même combustible</span></summary>
<div class="nt-d-body">
<p>Selon les tables, le pouvoir calorifique du méthane vaut $\pu{50 MJ/kg}$ ou $\pu{55 MJ/kg}$. Les deux sont justes. Dans le premier cas, l'eau formée s'échappe à l'état de vapeur&nbsp;: c'est le pouvoir calorifique <b>inférieur</b>, celui du graphique. Dans le second, on la refroidit jusqu'à ce qu'elle devienne liquide, et elle libère alors un supplément d'énergie&nbsp;: c'est le pouvoir calorifique <b>supérieur</b>.</p>
<p>Les chaudières dites «&nbsp;à condensation&nbsp;» récupèrent ce supplément. On les reconnaît au petit tuyau qui évacue leur eau.</p>
</div>
</details>

### Le mesurer {.nt-h3}

<p>On ne sait pas mesurer directement l'énergie qui sort d'une flamme. Mais on sait très bien mesurer celle qui entre dans de l'eau&nbsp;: il faut $\pu{4,18 J}$ pour réchauffer $\pu{1 g}$ d'eau de $\pu{1 °C}$. Il suffit donc de placer de l'eau au-dessus du feu.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>L'énergie reçue par une masse $m_\text{eau}$ d'eau dont la température augmente de $\Delta T$ est&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$Q = m_\text{eau}\,c_\text{eau}\,\Delta T$ avec $c_\text{eau} = \pu{4,18 J.g^-1.°C^-1}$</p>
<p>Si l'eau reçoit <b>toute</b> l'énergie libérée par la masse $m$ de combustible brûlée&nbsp;: $PC = \dfrac{Q}{m}$.</p>
</div>

<div class="nt-lab" id="lab-canette">
<p class="nt-tag"><i class="fa-solid fa-fire"></i>Animation</p>
<p class="nt-lab-title">Une canette, une flamme, une balance</p>
<div class="le-w"></div>
</div>

<p>Avec une simple canette, l'eau ne reçoit qu'une petite part de l'énergie.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 680 240" role="img" aria-label="Sur 27 kilojoules libérés par gramme d’éthanol, 9 entrent dans l’eau et 18 chauffent l’air et la canette" font-family="system-ui, sans-serif"><path d="M190 60H330C400 60 400 40 470 40H500V84H470C420 84 400 104 330 104H190Z" fill="#BBDCF5" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M190 104H330C400 104 400 134 470 134H500V222H470C400 222 400 192 330 192H190Z" fill="#FAD0CE" stroke="none" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/><path d="M90.0 196.0C34.9 196.0 45.9 138.9 90.0 60.0C134.1 138.9 145.1 196.0 90.0 196.0Z" fill="#F97316"/><path d="M90.0 196.0C49.8 196.0 57.8 157.2 90.0 103.5C122.2 157.2 130.2 196.0 90.0 196.0Z" fill="#FBBF24"/><path d="M90.0 196.0C65.8 196.0 70.6 175.4 90.0 147.0C109.4 175.4 114.2 196.0 90.0 196.0Z" fill="#FBBF24"/><text x="90.0" y="222.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">1 g d’éthanol</text><text x="262.0" y="130.0" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">27 kJ</text><text x="516.0" y="58.0" font-size="18" fill="#1F78C8" text-anchor="start" font-weight="600">9 kJ</text><text x="516.0" y="80.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">dans l’eau</text><text x="516.0" y="168.0" font-size="18" fill="#D63B3B" text-anchor="start" font-weight="600">18 kJ</text><text x="516.0" y="190.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">dans l’air,</text><text x="516.0" y="210.0" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">dans la canette</text></svg>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: estimer un pouvoir calorifique</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en ECE</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Peser une canette vide, y verser environ 200 mL d'eau, la peser de nouveau</span>.</p>
<p class="nt-ece">La masse d'eau s'obtient par différence. Une canette en aluminium, très légère, absorbe peu de chaleur.</p></li>
<li><p><span class="nt-must">Peser le combustible</span> (bougie, lampe à alcool) et relever la température initiale de l'eau.</p>
<p class="nt-ece">Peser la bougie avec son support&nbsp;: la cire qui coule n'a pas brûlé, elle doit rester dans la pesée.</p></li>
<li><p><span class="nt-must">Allumer et placer la flamme sous la canette</span>, en agitant l'eau doucement.</p>
<p class="nt-ece">Lunettes, cheveux attachés, flacons d'alcool rebouchés et éloignés. Laisser environ $\pu{2 cm}$ entre la flamme et la canette. Entourer d'un écran en aluminium, ouvert en bas pour laisser entrer l'air.</p></li>
<li><p><span class="nt-must">Éteindre après une élévation de 20 à 30 °C, et relever la température maximale</span>.</p>
<p class="nt-ece">Agiter encore quelques instants&nbsp;: la température continue de monter un peu après l'extinction.</p></li>
<li><p><span class="nt-must">Peser de nouveau le combustible, puis calculer Q et le pouvoir calorifique</span>.</p>
<p class="nt-ece">Attendre que la bougie refroidisse&nbsp;: au-dessus d'elle, l'air chaud fausse la pesée. Comparer à la valeur de référence et nommer les pertes.</p></li>
</ol>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Une noix pour réchauffer l'eau</p>
<p>L'étiquette d'un sachet de noix indique $\pu{2920 kJ}$ pour $\pu{100 g}$. Une demi-noix de $\pu{2,0 g}$ brûle entièrement sous $\pu{200 g}$ d'eau. De combien la température augmenterait-elle si rien n'était perdu&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">De 70 °C</span></summary>
<div class="nt-d-body">
<p>Elle libère $\dfrac{2920}{100} \times 2{,}0 = \pu{58 kJ}$. Alors $\Delta T = \dfrac{Q}{m_\text{eau}\,c_\text{eau}} = \dfrac{58 \times 10^3}{200 \times 4{,}18} = \pu{70 °C}$.</p>
<p>On a longtemps mesuré ainsi la valeur énergétique des aliments, dans un calorimètre bien isolé et rempli de dioxygène. Le corps réalise le même bilan, sans flamme&nbsp;: nous absorbons des aliments et du dioxygène, nous rejetons de l'eau et du dioxyde de carbone. Une <b>calorie</b> est l'énergie qui réchauffe $\pu{1 g}$ d'eau de $\pu{1 °C}$, soit $\pu{4,18 J}$.</p>
</div>
</details>

<div class="nt-lab nt-quizlab" id="tr-pc">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Énergie, masse et pouvoir calorifique</p>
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

## D'où vient cette énergie&nbsp;? {.nt-h2}

### Rompre coûte, former rapporte {.nt-h3}

<p>Pendant une combustion, les atomes ne changent pas&nbsp;: ils changent de voisins. Des liaisons se rompent, d'autres se forment. L'énergie vient forcément de là. Mais de quelle étape&nbsp;?</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 700 236" role="img" aria-label="Séparer deux aimants demande un effort ; quand ils se rejoignent, ils claquent et libèrent de l’énergie" font-family="system-ui, sans-serif"><rect x="4" y="4" width="340" height="228" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="356" y="4" width="340" height="228" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="60.0" y="58.0" width="38.0" height="44.0" rx="4" fill="#FAD0CE" stroke="#D63B3B" stroke-width="1.1"/><rect x="98.0" y="58.0" width="38.0" height="44.0" rx="4" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><text x="79.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">N</text><text x="117.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">S</text><rect x="212.0" y="58.0" width="38.0" height="44.0" rx="4" fill="#FAD0CE" stroke="#D63B3B" stroke-width="1.1"/><rect x="250.0" y="58.0" width="38.0" height="44.0" rx="4" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><text x="231.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">N</text><text x="269.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">S</text><path d="M56.0 122.0L35.0 122.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M26.0 122.0L37.2 116.4L37.2 127.6Z" fill="#1F78C8"/><path d="M292.0 122.0L313.0 122.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M322.0 122.0L310.8 127.6L310.8 116.4Z" fill="#1F78C8"/><text x="174.0" y="127.0" font-size="15" fill="#1F78C8" text-anchor="middle" font-weight="600">il faut tirer</text><rect x="450.0" y="58.0" width="38.0" height="44.0" rx="4" fill="#FAD0CE" stroke="#D63B3B" stroke-width="1.1"/><rect x="488.0" y="58.0" width="38.0" height="44.0" rx="4" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><text x="469.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">N</text><text x="507.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">S</text><rect x="526.0" y="58.0" width="38.0" height="44.0" rx="4" fill="#FAD0CE" stroke="#D63B3B" stroke-width="1.1"/><rect x="564.0" y="58.0" width="38.0" height="44.0" rx="4" fill="#BBDCF5" stroke="#1F78C8" stroke-width="1.1"/><text x="545.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">N</text><text x="583.0" y="86.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">S</text><path d="M412.0 80.0L433.0 80.0" stroke="#D63B3B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M442.0 80.0L430.8 85.6L430.8 74.4Z" fill="#D63B3B"/><path d="M640.0 80.0L619.0 80.0" stroke="#D63B3B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M610.0 80.0L621.2 74.4L621.2 85.6Z" fill="#D63B3B"/><text x="526.0" y="127.0" font-size="16" fill="#D63B3B" text-anchor="middle" font-weight="600">clac !</text><path d="M508.0 50.0L492.0 36.0" stroke="#D63B3B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M517.0 50.0L509.0 32.0" stroke="#D63B3B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M526.0 50.0L526.0 28.0" stroke="#D63B3B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M535.0 50.0L543.0 32.0" stroke="#D63B3B" stroke-width="1.54" stroke-linecap="round" fill="none"/><path d="M544.0 50.0L560.0 36.0" stroke="#D63B3B" stroke-width="1.54" stroke-linecap="round" fill="none"/><text x="174.0" y="172.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">séparer</text><text x="174.0" y="198.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">coûte de l’énergie</text><text x="526.0" y="172.0" font-size="17" fill="#1E293B" text-anchor="middle" font-weight="600">rejoindre</text><text x="526.0" y="198.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">libère de l’énergie</text></svg>

<p>Deux atomes liés ressemblent à deux aimants collés. Pour les séparer, il faut tirer&nbsp;: on <b>fournit</b> de l'énergie. Quand ils se rejoignent, ils claquent, vibrent et s'échauffent&nbsp;: ils <b>libèrent</b> la même énergie.</p>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>On lit souvent que «&nbsp;l'énergie est stockée dans les liaisons, et libérée quand on les casse&nbsp;». C'est l'inverse&nbsp;: casser une liaison demande <b>toujours</b> de l'énergie. C'est la formation de nouvelles liaisons qui en libère.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<b>énergie de liaison</b> d'une liaison A–B est l'énergie qu'il faut fournir pour <span class="imp nt-hole">rompre</span> une <span class="imp nt-hole">mole</span> de liaisons A–B à l'état gazeux, chaque atome reprenant son électron. Elle s'exprime en $\pu{J/mol}$, ou en $\pu{kJ/mol}$.</p>
<p>Former une mole de ces liaisons <span class="imp nt-hole">libère</span> la même énergie.</p>
</div>

<svg class="nt-svg nt-svg-l" viewBox="0 0 700 270" role="img" aria-label="Énergies de liaison, en kilojoules par mole" font-family="system-ui, sans-serif"><path d="M40.0 24.0L78.0 24.0" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" fill="none"/><g><circle cx="36.0" cy="24.0" r="12.5" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="29.3" font-size="14.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><g><circle cx="80.0" cy="24.0" r="12.5" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="80.0" y="29.3" font-size="14.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><text x="122.0" y="29.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">C–C</text><rect x="158.0" y="11.0" width="193.8" height="26.0" rx="5" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="359.8" y="30.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">346</text><path d="M40.0 64.0L78.0 64.0" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" fill="none"/><g><circle cx="36.0" cy="64.0" r="12.5" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="69.3" font-size="14.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><g><circle cx="80.0" cy="64.0" r="12.0" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="80.0" y="69.0" font-size="13.8" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><text x="122.0" y="69.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">C–O</text><rect x="158.0" y="51.0" width="196.6" height="26.0" rx="5" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="362.6" y="70.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">351</text><path d="M40.0 104.0L78.0 104.0" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" fill="none"/><g><circle cx="36.0" cy="104.0" r="12.5" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="109.3" font-size="14.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><g><circle cx="80.0" cy="104.0" r="8.5" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="80.0" y="107.6" font-size="9.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><text x="122.0" y="109.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">C–H</text><rect x="158.0" y="91.0" width="230.7" height="26.0" rx="5" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="396.7" y="110.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">412</text><path d="M40.0 144.0L78.0 144.0" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" fill="none"/><g><circle cx="36.0" cy="144.0" r="12.0" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="149.0" font-size="13.8" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="80.0" cy="144.0" r="8.5" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="80.0" y="147.6" font-size="9.8" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><text x="122.0" y="149.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">O–H</text><rect x="158.0" y="131.0" width="259.8" height="26.0" rx="5" fill="#FAD0CE" stroke="none" stroke-width="1"/><text x="425.8" y="150.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">464</text><path d="M40.0 181.3L78.0 181.3" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" fill="none"/><path d="M40.0 186.8L78.0 186.8" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" fill="none"/><g><circle cx="36.0" cy="184.0" r="12.0" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="189.0" font-size="13.8" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="80.0" cy="184.0" r="12.0" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="80.0" y="189.0" font-size="13.8" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><text x="122.0" y="189.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">O=O</text><rect x="158.0" y="171.0" width="281.1" height="26.0" rx="5" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="447.1" y="190.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">502</text><path d="M40.0 221.3L78.0 221.3" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" fill="none"/><path d="M40.0 226.8L78.0 226.8" stroke="#1E293B" stroke-width="2.3" stroke-linecap="round" fill="none"/><g><circle cx="36.0" cy="224.0" r="12.5" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="36.0" y="229.3" font-size="14.4" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><g><circle cx="80.0" cy="224.0" r="12.0" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="80.0" y="229.0" font-size="13.8" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><text x="122.0" y="229.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">C=O</text><rect x="158.0" y="211.0" width="445.2" height="26.0" rx="5" fill="#FAD0CE" stroke="none" stroke-width="1"/><text x="611.2" y="230.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">795</text><rect x="440.0" y="20.0" width="16.0" height="16.0" rx="4" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="464.0" y="33.0" font-size="14" fill="#1E293B" text-anchor="start" font-weight="400">dans les combustibles et O₂</text><rect x="440.0" y="48.0" width="16.0" height="16.0" rx="4" fill="#FAD0CE" stroke="none" stroke-width="1"/><text x="464.0" y="61.0" font-size="14" fill="#1E293B" text-anchor="start" font-weight="400">dans CO₂ et H₂O</text><path d="M158.0 6.0L158.0 244.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="158.0" y="264.0" font-size="13.5" fill="#64748B" text-anchor="start" font-weight="400">énergie de liaison (kJ/mol)</text></svg>

<p>L'énergie de la liaison $\ce{H-H}$ vaut $\pu{436 kJ/mol}$. Séparer les atomes d'une mole de dihydrogène demande $\pu{436 kJ}$&nbsp;; former deux moles de $\ce{H2}$ à partir de quatre moles d'atomes H libère $2 \times 436 = \pu{872 kJ}$.</p>

### Faire le bilan {.nt-h3}

<div class="nt-lab" id="lab-energie">
<p class="nt-tag"><i class="fa-solid fa-play"></i>Animation</p>
<p class="nt-lab-title">Rompre d'abord, former ensuite</p>
<div class="le-w"></div>
</div>

<p>On dépense pour rompre, on récupère en formant. Dans une combustion, les liaisons $\ce{C=O}$ et $\ce{O-H}$ formées sont plus solides que celles qu'on a rompues&nbsp;: on récupère plus qu'on n'a dépensé.</p>

<svg class="nt-svg nt-svg-l" viewBox="0 0 680 210" role="img" aria-label="Exothermique : le système cède de l’énergie. Endothermique : il en reçoit" font-family="system-ui, sans-serif"><rect x="4" y="4" width="332" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="124.0" y="46.0" width="92.0" height="56.0" rx="12" fill="#FAD0CE" stroke="none" stroke-width="1"/><text x="170.0" y="79.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">système</text><path d="M116.0 74.0L71.0 74.0" stroke="#D63B3B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M62.0 74.0L73.2 68.4L73.2 79.6Z" fill="#D63B3B"/><path d="M224.0 74.0L269.0 74.0" stroke="#D63B3B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M278.0 74.0L266.8 79.6L266.8 68.4Z" fill="#D63B3B"/><path d="M170.0 40.0L170.0 21.0" stroke="#D63B3B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M170.0 12.0L175.6 23.2L164.4 23.2Z" fill="#D63B3B"/><text x="170.0" y="136.0" font-size="17" fill="#D63B3B" text-anchor="middle" font-weight="600">exothermique</text><text x="170.0" y="160.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">le système cède de l’énergie</text><text x="170.0" y="186.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">feu, chaufferette</text><rect x="344" y="4" width="332" height="202" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="464.0" y="46.0" width="92.0" height="56.0" rx="12" fill="#BBDCF5" stroke="none" stroke-width="1"/><text x="510.0" y="79.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">système</text><path d="M402.0 74.0L447.0 74.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M456.0 74.0L444.8 79.6L444.8 68.4Z" fill="#1F78C8"/><path d="M618.0 74.0L573.0 74.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M564.0 74.0L575.2 68.4L575.2 79.6Z" fill="#1F78C8"/><path d="M510.0 12.0L510.0 31.0" stroke="#1F78C8" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M510.0 40.0L504.4 28.8L515.6 28.8Z" fill="#1F78C8"/><text x="510.0" y="136.0" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="600">endothermique</text><text x="510.0" y="160.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">le système reçoit de l’énergie</text><text x="510.0" y="186.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">poche de froid</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Le sens de l'échange</p>
<ul class="nt-facts">
<li>Une transformation est <span class="imp nt-hole">exothermique</span> si le système cède de l'énergie au milieu extérieur, <span class="imp nt-hole">endothermique</span> s'il en reçoit.</li>
<li>Ce que le système reçoit est compté <b>positivement</b>, ce qu'il cède est compté <b>négativement</b>.</li>
</ul>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<b>énergie molaire de réaction</b> $E_\text{r}$ est l'énergie échangée entre le système et le milieu extérieur pour une <span class="imp nt-hole">mole</span> d'avancement. En phase gazeuse, on l'estime avec les énergies de liaison&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$E_\text{r} = \sum E_\text{liaisons rompues} - \sum E_\text{liaisons formées}$</p>
<p>Pour une combustion, $E_\text{r}$ est <span class="imp nt-hole">négative</span>.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: la combustion du méthane</p>
<ol class="nt-steps">
<li><p>Écrire l'<b>équation</b>, toutes les espèces étant gazeuses&nbsp;: $\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$.</p></li>
<li><p>Dessiner les molécules et compter les liaisons <b>rompues</b>&nbsp;: 4 liaisons $\ce{C-H}$ et 2 liaisons $\ce{O=O}$.</p>
<p class="nt-center sy-eq">$4 \times 412 + 2 \times 502 = \pu{2652 kJ/mol}$</p></li>
<li><p>Compter les liaisons <b>formées</b>&nbsp;: 2 liaisons $\ce{C=O}$ dans $\ce{CO2}$, et $2 \times 2 = 4$ liaisons $\ce{O-H}$ dans deux molécules d'eau.</p>
<p class="nt-center sy-eq">$2 \times 795 + 4 \times 464 = \pu{3446 kJ/mol}$</p></li>
<li><p>Faire la <b>différence</b>&nbsp;: $E_\text{r} = 2652 - 3446 = \pu{-794 kJ/mol}$. Le signe est négatif&nbsp;: la combustion est exothermique.</p></li>
</ol>
<svg class="nt-svg nt-svg-l" viewBox="0 0 720 360" role="img" aria-label="Bilan de la combustion du méthane : 2652 kilojoules pour rompre, 3446 libérés en formant, bilan moins 794" font-family="system-ui, sans-serif"><path d="M24.0 350.0L24.0 18.7" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="M24.0 12.0L28.2 20.4L19.8 20.4Z" fill="#94A3B8"/><text x="34.0" y="24.0" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">énergie</text><path d="M60.0 232.0L250.0 232.0" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M230.0 52.0L520.0 52.0" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M430.0 306.0L710.0 306.0" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M250.0 232.0L710.0 232.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none" stroke-dasharray="4 5"/><path d="M108.0 192.0L84.3 192.0" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M108.0 192.0L131.8 192.0" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M108.0 192.0L108.0 168.3" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M108.0 192.0L108.0 215.8" stroke="#1E293B" stroke-width="2.1" stroke-linecap="round" fill="none"/><g><circle cx="108.0" cy="192.0" r="11.9" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="108.0" y="197.0" font-size="13.7" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><g><circle cx="84.3" cy="192.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="84.3" y="195.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="131.8" cy="192.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="131.8" y="195.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="108.0" cy="168.3" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="108.0" y="171.6" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="108.0" cy="215.8" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="108.0" y="219.1" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><path d="M182.1 177.7L205.9 177.7" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M182.1 182.3L205.9 182.3" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><g><circle cx="182.1" cy="180.0" r="10.2" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="182.1" y="184.3" font-size="11.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="205.9" cy="180.0" r="10.2" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="205.9" y="184.3" font-size="11.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><path d="M182.1 209.7L205.9 209.7" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M182.1 214.3L205.9 214.3" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><g><circle cx="182.1" cy="212.0" r="10.2" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="182.1" y="216.3" font-size="11.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="205.9" cy="212.0" r="10.2" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="205.9" y="216.3" font-size="11.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><text x="150.0" y="256.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">réactifs</text><g><circle cx="258.0" cy="34.0" r="11.9" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="258.0" y="39.0" font-size="13.7" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><g><circle cx="287.0" cy="34.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="287.0" y="37.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="316.0" cy="34.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="316.0" y="37.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="345.0" cy="34.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="345.0" y="37.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="374.0" cy="34.0" r="8.1" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="374.0" y="37.4" font-size="9.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="403.0" cy="34.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="403.0" y="38.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="432.0" cy="34.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="432.0" y="38.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="461.0" cy="34.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="461.0" y="38.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="490.0" cy="34.0" r="11.4" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="490.0" y="38.8" font-size="13.1" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><text x="345.0" y="76.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">atomes séparés</text><path d="M498.0 288.3L473.4 288.3" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M498.0 283.7L473.4 283.7" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M498.0 283.7L522.6 283.7" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M498.0 288.3L522.6 288.3" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><g><circle cx="498.0" cy="286.0" r="10.6" fill="#475569" stroke="#334155" stroke-width="1.1"/><text x="498.0" y="290.5" font-size="12.2" font-weight="700" text-anchor="middle" fill="#fff">C</text></g><g><circle cx="473.4" cy="286.0" r="10.2" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="473.4" y="290.3" font-size="11.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="522.6" cy="286.0" r="10.2" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="522.6" y="290.3" font-size="11.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><path d="M586.0 284.6L570.7 295.6" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M586.0 284.6L601.3 295.6" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><g><circle cx="586.0" cy="284.6" r="10.2" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="586.0" y="288.9" font-size="11.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="570.7" cy="295.6" r="7.2" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="570.7" y="298.7" font-size="8.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="601.3" cy="295.6" r="7.2" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="601.3" y="298.7" font-size="8.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><path d="M644.0 284.6L628.7 295.6" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><path d="M644.0 284.6L659.3 295.6" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" fill="none"/><g><circle cx="644.0" cy="284.6" r="10.2" fill="#E4565C" stroke="#334155" stroke-width="1.1"/><text x="644.0" y="288.9" font-size="11.7" font-weight="700" text-anchor="middle" fill="#fff">O</text></g><g><circle cx="628.7" cy="295.6" r="7.2" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="628.7" y="298.7" font-size="8.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><g><circle cx="659.3" cy="295.6" r="7.2" fill="#FFFFFF" stroke="#334155" stroke-width="1.1"/><text x="659.3" y="298.7" font-size="8.3" font-weight="700" text-anchor="middle" fill="#334155">H</text></g><text x="570.0" y="330.0" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="600">produits</text><path d="M240.0 228.0L240.0 67.4" stroke="#1F78C8" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M240.0 58.0L245.9 69.8L234.1 69.8Z" fill="#1F78C8"/><text x="254.0" y="140.0" font-size="15" fill="#1F78C8" text-anchor="start" font-weight="400">rompre</text><text x="254.0" y="162.0" font-size="16" fill="#1F78C8" text-anchor="start" font-weight="600">+ 2652 kJ</text><path d="M444.0 56.0L444.0 290.6" stroke="#D63B3B" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M444.0 300.0L438.1 288.2L449.9 288.2Z" fill="#D63B3B"/><text x="456.0" y="140.0" font-size="15" fill="#D63B3B" text-anchor="start" font-weight="400">former</text><text x="456.0" y="162.0" font-size="16" fill="#D63B3B" text-anchor="start" font-weight="600">− 3446 kJ</text><path d="M692.0 234.0L692.0 292.6" stroke="#C2590A" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M692.0 302.0L686.1 290.2L697.9 290.2Z" fill="#C2590A"/><text x="700.0" y="220.0" font-size="16" fill="#C2590A" text-anchor="end" font-weight="600">bilan : − 794 kJ</text></svg>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Ne pas oublier les coefficients de l'équation, ni le nombre de liaisons <b>par molécule</b>&nbsp;: deux molécules d'eau contiennent quatre liaisons $\ce{O-H}$.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-liaison">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Compter les liaisons</p>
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

### Des liaisons au pouvoir calorifique {.nt-h3}

<p>Brûler une mole de méthane libère $\pu{794 kJ}$. Une mole de méthane pèse $\pu{16 g}$. Un kilogramme contient donc bien plus d'une mole&nbsp;:</p>
<p class="nt-center sy-eq">$PC = \dfrac{|E_\text{r}|}{M} = \dfrac{\pu{794 kJ/mol}}{\pu{16 g/mol}} = \pu{50 kJ/g} = \pu{50 MJ/kg}$</p>
<p>C'est la valeur du graphique. Compter des liaisons sur un dessin a suffi pour prévoir ce que mesure un calorimètre.</p>

<p class="nt-note">L'accord n'est pas toujours aussi bon&nbsp;: l'énergie d'une liaison dépend un peu de la molécule où elle se trouve, et les tables donnent des moyennes. La formule $PC = |E_\text{r}|/M$ suppose un coefficient 1 devant le combustible.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Le champion</p>
<p>Estimer de même le pouvoir calorifique du dihydrogène, à partir de $\ce{2 H2 + O2 -> 2 H2O}$. On donne $E_{\ce{H-H}} = \pu{436 kJ/mol}$. Pourquoi ne remplace-t-il pas partout l'essence&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">120 MJ/kg, mais bien peu de kilogrammes</span></summary>
<div class="nt-d-body">
<p>On rompt 2 liaisons $\ce{H-H}$ et 1 liaison $\ce{O=O}$&nbsp;; on forme 4 liaisons $\ce{O-H}$&nbsp;: $E_\text{r} = (2 \times 436 + 502) - 4 \times 464 = \pu{-482 kJ/mol}$, pour <b>deux</b> moles de $\ce{H2}$, soit $\pu{4,0 g}$. Donc $PC = \dfrac{482}{4{,}0} = \pu{120 kJ/g}$, presque trois fois plus que l'essence.</p>
<p>Mais c'est un gaz très léger&nbsp;: à la pression atmosphérique, un kilogramme occupe $\pu{12 m^3}$. Il faut le comprimer à plusieurs centaines de bars ou le liquéfier à $\pu{-253 °C}$. Et il n'en existe presque pas dans la nature&nbsp;: il faut d'abord dépenser de l'énergie pour le fabriquer.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Et si l'énergie venait surtout du dioxygène&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Calculons l'énergie libérée, non par mole de combustible, mais par mole de $\ce{O2}$ consommé.</p>
<div class="nt-scroll"><table class="av-t sy-tt">
<tbody>
<tr><th>Combustible</th><td>$|E_\text{r}|$ (kJ/mol)</td><td>$\ce{O2}$ consommé</td><td>énergie par mole de $\ce{O2}$</td></tr>
<tr><th>méthane</th><td>794</td><td>2</td><td>397 kJ</td></tr>
<tr><th>propane</th><td>1984</td><td>5</td><td>397 kJ</td></tr>
<tr><th>éthanol</th><td>1237</td><td>3</td><td>412 kJ</td></tr>
</tbody></table></div>
<p>Presque toujours <b>400&nbsp;kJ</b>&nbsp;! Le combustible change, le résultat ne bouge guère. C'est que l'ingrédient commun, le dioxygène, est le moins solide de tous&nbsp;: sa double liaison ne vaut que $\pu{502 kJ/mol}$, contre 795 pour $\ce{C=O}$. Dans une combustion, chaque atome d'oxygène quitte une liaison médiocre pour de bien meilleures.</p>
<p>On comprend du même coup pourquoi l'éthanol fournit moins d'énergie par kilogramme que l'essence&nbsp;: il contient déjà de l'oxygène, donc il en consomme moins. Et comment estimer la puissance d'un incendie&nbsp;: les laboratoires du feu mesurent le dioxygène qui a disparu des fumées.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi le bois ne s'enflamme-t-il pas tout seul&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Brûler rapporte beaucoup, mais il faut d'abord payer&nbsp;: rompre les premières liaisons. À température ambiante, les chocs entre molécules sont trop faibles pour cela. L'allumette avance la somme nécessaire. Les premières molécules brûlées en rendent bien plus, ce qui permet à leurs voisines de réagir à leur tour. Le feu se propage comme une rangée de dominos.</p>
</div>
</details>

## Des combustions partout {.nt-h2}

### À quoi servent-elles&nbsp;? {.nt-h3}

<p>Les combustions fournissent environ les quatre cinquièmes de l'énergie utilisée dans le monde.</p>

<div class="nt-scroll"><table class="av-t sy-tt">
<tbody>
<tr><th>Application</th><td>Combustible courant</td></tr>
<tr><th>chauffage, eau chaude, cuisson</th><td>gaz naturel, propane, butane, bois, fioul</td></tr>
<tr><th>voitures, camions, bateaux, avions</th><td>essence, gazole, fioul lourd, kérosène</td></tr>
<tr><th>centrales électriques thermiques</th><td>charbon, gaz naturel</td></tr>
<tr><th>industrie&nbsp;: acier, ciment, verre</th><td>charbon, gaz naturel, déchets</td></tr>
</tbody></table></div>

<p>Leur succès tient en un nombre. Un plein d'essence de $\pu{40 kg}$ contient $\pu{1800 MJ}$. Une batterie de voiture électrique, qui pèse dix fois plus, n'en stocke qu'environ $\pu{200 MJ}$. L'écart se réduit toutefois à l'usage&nbsp;: un moteur à essence perd les deux tiers de cette énergie en chaleur, un moteur électrique presque rien.</p>

### Les risques {.nt-h3}

<ul class="nt-facts">
<li>L'<b>incendie</b> et l'<b>explosion</b>&nbsp;: un gaz mélangé à l'air brûle en une fraction de seconde. L'odeur du «&nbsp;gaz de ville&nbsp;» est ajoutée pour que l'on détecte les fuites.</li>
<li>L'<b>intoxication</b> au monoxyde de carbone, quand l'air manque.</li>
<li>La <b>pollution de l'air</b>&nbsp;: particules fines, et oxydes d'azote formés dans les flammes très chaudes à partir du diazote de l'air.</li>
<li>Le <b>réchauffement climatique</b>&nbsp;: même parfaite, la combustion d'une espèce organique produit du $\ce{CO2}$, un gaz à effet de serre.</li>
</ul>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Un litre d'essence</p>
<p>On assimile l'essence à de l'octane $\ce{C8H18}$ ($M = \pu{114 g/mol}$, $\rho = \pu{0,75 kg/L}$). Quelle masse de $\ce{CO2}$ ($M = \pu{44 g/mol}$) la combustion d'un litre rejette-t-elle&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">2,3 kg, trois fois la masse de l'essence</span></summary>
<div class="nt-d-body">
<p>Un litre contient $n = \dfrac{750}{114} = \pu{6,6 mol}$ d'octane. Chaque molécule contient huit atomes de carbone, donc donne huit $\ce{CO2}$&nbsp;: $8 \times 6{,}6 = \pu{53 mol}$, soit $53 \times 44 = \pu{2,3E3 g}$. L'oxygène, plus lourd que le carbone, vient de l'air.</p>
</div>
</details>

<svg class="nt-svg nt-svg-l" viewBox="0 0 720 270" role="img" aria-label="Dioxyde de carbone rejeté par mégajoule obtenu" font-family="system-ui, sans-serif"><text x="140.0" y="28.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">bois</text><rect x="152.0" y="8.0" width="400.0" height="28.0" rx="5" fill="#D8F0D2" stroke="none" stroke-width="1"/><text x="560.0" y="28.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">100</text><text x="140.0" y="66.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">charbon</text><rect x="152.0" y="46.0" width="380.0" height="28.0" rx="5" fill="#CBD5E1" stroke="none" stroke-width="1"/><text x="540.0" y="66.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">95</text><text x="140.0" y="104.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">essence</text><rect x="152.0" y="84.0" width="284.0" height="28.0" rx="5" fill="#CBD5E1" stroke="none" stroke-width="1"/><text x="444.0" y="104.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">71</text><text x="140.0" y="142.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">éthanol</text><rect x="152.0" y="122.0" width="284.0" height="28.0" rx="5" fill="#D8F0D2" stroke="none" stroke-width="1"/><text x="444.0" y="142.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">71</text><text x="140.0" y="180.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">méthane</text><rect x="152.0" y="160.0" width="220.0" height="28.0" rx="5" fill="#CBD5E1" stroke="none" stroke-width="1"/><text x="380.0" y="180.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">55</text><text x="140.0" y="218.0" font-size="15" fill="#1E293B" text-anchor="end" font-weight="400">dihydrogène</text><rect x="152.0" y="198.0" width="0.0" height="28.0" rx="5" fill="#CBD5E1" stroke="none" stroke-width="1"/><text x="160.0" y="218.0" font-size="16" fill="#1E293B" text-anchor="start" font-weight="600">0</text><rect x="536.0" y="130.0" width="16.0" height="16.0" rx="4" fill="#CBD5E1" stroke="none" stroke-width="1"/><text x="560.0" y="143.0" font-size="14" fill="#1E293B" text-anchor="start" font-weight="400">carbone fossile</text><rect x="536.0" y="158.0" width="16.0" height="16.0" rx="4" fill="#D8F0D2" stroke="none" stroke-width="1"/><text x="560.0" y="171.0" font-size="14" fill="#1E293B" text-anchor="start" font-weight="400">carbone végétal</text><path d="M152.0 2.0L152.0 232.0" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" fill="none"/><text x="152.0" y="258.0" font-size="13.5" fill="#64748B" text-anchor="start" font-weight="400">grammes de CO₂ par mégajoule obtenu (environ)</text></svg>

<p>À énergie égale, le méthane rejette moins de $\ce{CO2}$ que l'essence, et l'essence moins que le charbon&nbsp;: plus un combustible contient d'hydrogène, plus une grande part de son énergie vient de la formation d'eau. Mais pourquoi développer le bois ou l'éthanol, qui ne font pas mieux&nbsp;?</p>

### D'où vient le carbone&nbsp;? {.nt-h3}

<svg class="nt-svg nt-svg-l" viewBox="0 0 720 280" role="img" aria-label="Carbone fossile : du sous-sol vers l’air, sans retour. Carbone végétal : il a été prélevé dans l’air" font-family="system-ui, sans-serif"><rect x="4" y="4" width="350" height="272" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="366" y="4" width="350" height="272" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="4.0" y="172.0" width="350.0" height="1.4" rx="0" fill="#94A3B8" stroke="none" stroke-width="1"/><rect x="366.0" y="172.0" width="350.0" height="1.4" rx="0" fill="#94A3B8" stroke="none" stroke-width="1"/><rect x="70.0" y="196.0" width="216.0" height="34.0" rx="14" fill="#475569" stroke="none" stroke-width="1"/><text x="178.0" y="218.0" font-size="14" fill="#fff" text-anchor="middle" font-weight="400">pétrole, gaz, charbon</text><text x="178.0" y="262.0" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">en réserve depuis 100 millions d’années</text><path d="M178.0 168.0C154.5 168.0 159.2 143.6 178.0 110.0C196.8 143.6 201.5 168.0 178.0 168.0Z" fill="#F97316"/><path d="M178.0 168.0C160.8 168.0 164.3 151.4 178.0 128.6C191.7 151.4 195.2 168.0 178.0 168.0Z" fill="#FBBF24"/><path d="M178.0 168.0C167.7 168.0 169.7 159.2 178.0 147.1C186.3 159.2 188.3 168.0 178.0 168.0Z" fill="#FBBF24"/><path d="M178.0 102.0L178.0 77.0" stroke="#D63B3B" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M178.0 68.0L183.6 79.2L172.4 79.2Z" fill="#D63B3B"/><text x="178.0" y="50.0" font-size="15" fill="#D63B3B" text-anchor="middle" font-weight="600">le CO₂ s’ajoute à l’air</text><g transform="translate(462 172) scale(0.86)"><rect x="-7.0" y="-46.0" width="14.0" height="46.0" rx="2" fill="#B4764A" stroke="none" stroke-width="1"/><circle cx="-24.0" cy="-62.0" r="25.1" fill="#4C8A1F" stroke="none" stroke-width="1"/><circle cx="24.0" cy="-62.0" r="25.1" fill="#4C8A1F" stroke="none" stroke-width="1"/><circle cx="0.0" cy="-88.0" r="29.1" fill="#4C8A1F" stroke="none" stroke-width="1"/><circle cx="0.0" cy="-66.0" r="23.1" fill="#4C8A1F" stroke="none" stroke-width="1"/><circle cx="-24.0" cy="-62.0" r="24" fill="#D8F0D2" stroke="none" stroke-width="1"/><circle cx="24.0" cy="-62.0" r="24" fill="#D8F0D2" stroke="none" stroke-width="1"/><circle cx="0.0" cy="-88.0" r="28" fill="#D8F0D2" stroke="none" stroke-width="1"/><circle cx="0.0" cy="-66.0" r="22" fill="#D8F0D2" stroke="none" stroke-width="1"/></g><path d="M618.0 168.0C594.5 168.0 599.2 143.6 618.0 110.0C636.8 143.6 641.5 168.0 618.0 168.0Z" fill="#F97316"/><path d="M618.0 168.0C600.8 168.0 604.3 151.4 618.0 128.6C631.7 151.4 635.2 168.0 618.0 168.0Z" fill="#FBBF24"/><path d="M618.0 168.0C607.7 168.0 609.7 159.2 618.0 147.1C626.3 159.2 628.3 168.0 618.0 168.0Z" fill="#FBBF24"/><path d="M600 90Q540 34 494 70" fill="none" stroke="#4C8A1F" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M488 76l3 -15l10 9Z" fill="#4C8A1F" stroke="#4C8A1F" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M500 158Q540 146 580 156" fill="none" stroke="#C2590A" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M588 159l-14 -8l-2 10Z" fill="#C2590A" stroke="#C2590A" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/><text x="541.0" y="36.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">CO₂</text><text x="540.0" y="140.0" font-size="14" fill="#C2590A" text-anchor="middle" font-weight="400">bois</text><text x="541.0" y="206.0" font-size="15" fill="#4C8A1F" text-anchor="middle" font-weight="600">le CO₂ rejeté venait de l’air</text><text x="541.0" y="232.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">il y retourne en quelques années,</text><text x="541.0" y="252.0" font-size="14" fill="#64748B" text-anchor="middle" font-weight="400">si l’on replante</text></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>Le carbone des combustibles <span class="imp nt-hole">fossiles</span> était enfoui depuis des millions d'années&nbsp;: les brûler <b>augmente</b> la quantité de $\ce{CO2}$ dans l'atmosphère.</li>
<li>Le carbone de la <span class="imp nt-hole">biomasse</span> (bois, plantes, déchets) venait d'être prélevé dans l'air par la photosynthèse&nbsp;: le bilan peut être équilibré, si l'on replante autant que l'on brûle.</li>
</ul>
</div>

### Les pistes d'aujourd'hui {.nt-h3}

<ul class="nt-facts">
<li>Les <b>agrocarburants</b>&nbsp;: éthanol, huiles végétales transformées. Les cultures dédiées concurrencent l'alimentation et les forêts&nbsp;; on cherche donc à employer la paille, les déchets de bois, les huiles usagées, les algues.</li>
<li>La <b>méthanisation</b>&nbsp;: des bactéries transforment lisiers et déchets alimentaires en méthane, injecté ensuite dans le réseau de gaz.</li>
<li>Le <b>dihydrogène</b>, obtenu par électrolyse de l'eau avec de l'électricité renouvelable, pour l'acier et les transports lourds. Aujourd'hui, il est encore presque toujours produit à partir de gaz naturel ou de charbon, en rejetant du $\ce{CO2}$.</li>
<li>Les <b>carburants de synthèse</b>, fabriqués à partir de dihydrogène et de $\ce{CO2}$ capté, notamment pour les avions.</li>
<li>Le <b>captage</b> du $\ce{CO2}$ à la sortie des usines, pour le stocker dans le sous-sol.</li>
<li>Et surtout, brûler <b>moins</b>&nbsp;: isoler les bâtiments, remplacer les moteurs et les chaudières par des appareils électriques lorsque c'est possible.</li>
</ul>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Méthane ou dioxyde de carbone&nbsp;?</p>
<p>Le méthane qui s'échappe d'une décharge réchauffe l'atmosphère environ trente fois plus, à masse égale et sur un siècle, que le dioxyde de carbone. Les décharges le recueillent et, à défaut de pouvoir l'utiliser, le brûlent dans une torchère. Est-ce raisonnable&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Oui, dix fois mieux</span></summary>
<div class="nt-d-body">
<p>D'après l'équation, une mole de $\ce{CH4}$ ($\pu{16 g}$) donne une mole de $\ce{CO2}$ ($\pu{44 g}$). Laissés dans l'air, les $\pu{16 g}$ de méthane auraient le même effet que $16 \times 30 = \pu{480 g}$ de $\ce{CO2}$. En les brûlant, on n'en rejette que $\pu{44 g}$&nbsp;: l'effet est divisé par onze. Mieux vaut toutefois que cette flamme serve à chauffer.</p>
</div>
</details>

## Exercices {.nt-h2}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: un réchaud de camping</p>
<p>Un réchaud à butane $\ce{C4H10}$ ($M = \pu{58 g/mol}$, $PC = \pu{46 MJ/kg}$) porte $\pu{1,0 L}$ d'eau de $\pu{20 °C}$ à $\pu{100 °C}$. Seuls 40&nbsp;% de l'énergie libérée sont transmis à l'eau.</p>
<ol class="le-num">
<li>Écrire l'équation de la combustion complète du butane.</li>
<li>Calculer l'énergie reçue par l'eau, puis l'énergie libérée par la combustion.</li>
<li>Quelle masse de butane a brûlé&nbsp;?</li>
<li>Quelle masse de $\ce{CO2}$ a été rejetée&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">18 g de butane, 55 g de CO₂</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$\ce{2 C4H10 + 13 O2 -> 8 CO2 + 10 H2O}$</li>
<li>$Q = 1000 \times 4{,}18 \times 80 = \pu{3,3E5 J} = \pu{334 kJ}$. C'est 40&nbsp;% du total&nbsp;: $E = \dfrac{334}{0{,}40} = \pu{836 kJ}$.</li>
<li>$m = \dfrac{E}{PC} = \dfrac{836}{46} = \pu{18 g}$.</li>
<li>$n(\ce{C4H10}) = \dfrac{18}{58} = \pu{0,31 mol}$. Une molécule de butane donne quatre $\ce{CO2}$&nbsp;: $\pu{1,25 mol}$, soit $1{,}25 \times 44 = \pu{55 g}$.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: l'éthanol dans le réservoir</p>
<p>Données&nbsp;: énergies de liaison du graphique plus haut&nbsp;; $M(\ce{C2H6O}) = \pu{46 g/mol}$. Masses volumiques&nbsp;: éthanol $\pu{0,79 kg/L}$, essence $\pu{0,75 kg/L}$. Pouvoir calorifique de l'essence&nbsp;: $\pu{44 MJ/kg}$.</p>
<ol class="le-num">
<li>Écrire l'équation de la combustion complète de l'éthanol, puis dénombrer les liaisons rompues et formées. La formule semi-développée de l'éthanol est $\ce{CH3-CH2-OH}$.</li>
<li>Estimer l'énergie molaire de réaction, puis le pouvoir calorifique de l'éthanol.</li>
<li>Quelle énergie libère un litre d'éthanol&nbsp;? Un litre d'essence&nbsp;?</li>
<li>Le carburant E85, très riche en éthanol, est moins cher au litre. Roule-t-on aussi loin avec un plein&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">27 MJ/kg, et un plein qui dure moins longtemps</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$\ce{C2H6O + 3 O2 -> 2 CO2 + 3 H2O}$. Rompues&nbsp;: 5 $\ce{C-H}$, 1 $\ce{C-C}$, 1 $\ce{C-O}$, 1 $\ce{O-H}$, 3 $\ce{O=O}$. Formées&nbsp;: 4 $\ce{C=O}$, 6 $\ce{O-H}$.</li>
<li>Rompues&nbsp;: $5 \times 412 + 346 + 351 + 464 + 3 \times 502 = \pu{4727 kJ/mol}$. Formées&nbsp;: $4 \times 795 + 6 \times 464 = \pu{5964 kJ/mol}$. Donc $E_\text{r} = \pu{-1237 kJ/mol}$ et $PC = \dfrac{1237}{46} = \pu{27 kJ/g} = \pu{27 MJ/kg}$.</li>
<li>Éthanol&nbsp;: $27 \times 0{,}79 = \pu{21 MJ}$. Essence&nbsp;: $44 \times 0{,}75 = \pu{33 MJ}$.</li>
<li>Non&nbsp;: à volume égal, l'éthanol libère un tiers d'énergie en moins. Avec l'E85, la consommation au kilomètre augmente nettement.</li>
</ol>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: une bougie sous une canette</p>
<svg class="nt-svg nt-svg-m cb-petit" viewBox="0 0 280 300" role="img" aria-label="Bougie sous une canette d’eau munie d’un thermomètre" font-family="system-ui, sans-serif"><g transform="translate(140 176) scale(1)"><rect x="-38.0" y="-56.0" width="76.0" height="54.0" rx="4" fill="#C4E1F6" stroke="none" stroke-width="0"/><path d="M-38 -110V-10Q-38 0 -30 0H30Q38 0 38 -10V-110" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><rect x="8.0" y="-150.0" width="8.0" height="130.0" rx="4" fill="#fff" stroke="#64748B" stroke-width="1.1"/><rect x="10.2" y="-90.0" width="3.6" height="70.0" rx="1.5" fill="#D63B3B" stroke="none" stroke-width="0"/><circle cx="12.0" cy="-22.0" r="6" fill="#D63B3B"/><path d="M0.0 72.0C-23.5 72.0 -18.8 47.6 0.0 14.0C18.8 47.6 23.5 72.0 0.0 72.0Z" fill="#F97316"/><path d="M0.0 72.0C-17.2 72.0 -13.7 55.4 0.0 32.6C13.7 55.4 17.2 72.0 0.0 72.0Z" fill="#FBBF24"/><path d="M0.0 72.0C-10.3 72.0 -8.3 63.2 0.0 51.1C8.3 63.2 10.3 72.0 0.0 72.0Z" fill="#FBBF24"/></g><rect x="112.0" y="252.0" width="56.0" height="40.0" rx="4" fill="#fff" stroke="#64748B" stroke-width="1.5"/><path d="M140.0 252.0L140.0 244.0" stroke="#334155" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>
<p>On chauffe $\pu{150 g}$ d'eau avec une bougie en paraffine. La température passe de $\pu{18 °C}$ à $\pu{41 °C}$, et la masse de la bougie de $\pu{24,62 g}$ à $\pu{23,90 g}$. Pouvoir calorifique de référence de la paraffine&nbsp;: $\pu{43 MJ/kg}$.</p>
<ol class="le-num">
<li>Calculer l'énergie reçue par l'eau.</li>
<li>En déduire le pouvoir calorifique expérimental de la paraffine.</li>
<li>Quelle part de l'énergie libérée l'eau a-t-elle reçue&nbsp;? Où est passé le reste&nbsp;?</li>
<li>Le dessous de la canette est couvert d'un dépôt noir. Qu'indique-t-il, et comment fausse-t-il encore la mesure&nbsp;?</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">À peine la moitié</span></summary>
<div class="nt-d-body">
<ol class="le-num">
<li>$Q = 150 \times 4{,}18 \times (41 - 18) = \pu{1,4E4 J} = \pu{14 kJ}$.</li>
<li>$m = 24{,}62 - 23{,}90 = \pu{0,72 g}$, donc $PC = \dfrac{14{,}4}{0{,}72} = \pu{20 kJ/g} = \pu{20 MJ/kg}$.</li>
<li>$\dfrac{20}{43} = 47\,\%$. Le reste a chauffé l'air, la canette, la bougie elle-même, et une partie a été émise sous forme de lumière.</li>
<li>C'est de la suie&nbsp;: la combustion est incomplète. Tout le carbone n'a pas été transformé en $\ce{CO2}$, donc la flamme a libéré moins d'énergie que prévu.</li>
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
  /* =================== Combustions : noyau commun aux animations =================== */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  var Cb = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
  function rond(x, y, r, f, s, e) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + e + '"' : '') + '/>'; }
  /* flamme de base (x, y), de hauteur h ; c : couleurs, de l'extérieur vers l'intérieur */
  function flamme(x, y, h, c, v) { v = v || 0; return c.map(function (k, i) { var H = h * [1, .68, .36][i], l = H * [.27, .29, .33][i], p = v * H * .12; return '<path d="M' + f1(x) + ' ' + f1(y) + 'C' + f1(x - l * 1.5) + ' ' + f1(y) + ' ' + f1(x - l * 1.2) + ' ' + f1(y - H * .42) + ' ' + f1(x + p) + ' ' + f1(y - H) + 'C' + f1(x + l * 1.2) + ' ' + f1(y - H * .42) + ' ' + f1(x + l * 1.5) + ' ' + f1(y) + ' ' + f1(x) + ' ' + f1(y) + 'Z" fill="' + k + '"/>'; }).join(''); }

  /* écran étroit : la moitié droite du dessin passe sous la gauche */
  function pose2(svg, large, g, d, W, H, dx, dy, w, h) { svg.setAttribute('viewBox', '0 0 ' + (large ? W + ' ' + H : w + ' ' + h)); svg.innerHTML = g + (large ? d : '<g transform="translate(' + dx + ' ' + dy + ')">' + d + '</g>'); }
  function estLarge(el) { return !el.clientWidth || el.clientWidth > 480; }

  /* ------------------------------------------------------------------ molécules : atomes [élément, x, y], liaisons [i, j, ordre, type] ; unité ≈ rayon d'un atome d'hydrogène */
  var MO = {
    H2: { a: [['H', -9, 0], ['H', 9, 0]], b: [[0, 1, 1, 'H–H']] },
    O2: { a: [['O', -14, 0], ['O', 14, 0]], b: [[0, 1, 2, 'O=O']] },
    H2O: { a: [['O', 0, -4], ['H', -18, 9], ['H', 18, 9]], b: [[0, 1, 1, 'O–H'], [0, 2, 1, 'O–H']] },
    CO2: { a: [['C', 0, 0], ['O', -29, 0], ['O', 29, 0]], b: [[0, 1, 2, 'C=O'], [0, 2, 2, 'C=O']] },
    CO: { a: [['C', -14, 0], ['O', 14, 0]], b: [[0, 1, 3, 'C≡O']] },
    C: { a: [['C', 0, 0]], b: [] },
    CH4: { a: [['C', 0, 0], ['H', -25, 0], ['H', 25, 0], ['H', 0, -25], ['H', 0, 25]], b: [[0, 1, 1, 'C–H'], [0, 2, 1, 'C–H'], [0, 3, 1, 'C–H'], [0, 4, 1, 'C–H']] },
    CH4O: chaine(1, 1), C2H6O: chaine(2, 1), C3H8: chaine(3, 0), C4H10: chaine(4, 0), C8H18: chaine(8, 0)
  };
  function chaine(n, ol) {   /* alcane linéaire, ou alcool en bout de chaîne */
    var m = { a: [], b: [] }, i, L = 30, x0 = -(n - 1 + (ol ? 1.5 : 0)) * L / 2, h; function H(j, x, y, t) { m.a.push(['H', x, y]); m.b.push([j, m.a.length - 1, 1, t]); }
    for (i = 0; i < n; i++) { m.a.push(['C', x0 + i * L, 0]); if (i) { m.b.push([i - 1, i, 1, 'C–C']); } } if (ol) { m.a.push(['O', x0 + n * L, 0]); m.b.push([n - 1, n, 1, 'C–O']); }
    for (i = 0; i < n; i++) { h = x0 + i * L; H(i, h, -25, 'C–H'); H(i, h, 25, 'C–H'); } H(0, x0 - 25, 0, 'C–H'); if (ol) { H(n, x0 + n * L + 23, -9, 'O–H'); } else { H(n - 1, x0 + (n - 1) * L + 25, 0, 'C–H'); } return m;
  }
  var RA = { H: 8.5, C: 12.5, O: 12 };
  function atome(T, e, x, y, k, o) { k = k || 1; var r = RA[e] * k; return '<g' + (o === undefined ? '' : ' opacity="' + o + '"') + '>' + rond(x, y, f1(r), T['c' + e], T.cT, T.ep) + (k > .75 ? '<text x="' + f1(x) + '" y="' + f1(y + r * .42) + '" font-size="' + f1(r * 1.15) + '" font-weight="700" text-anchor="middle" fill="' + (e === 'H' ? T.cT : '#fff') + '">' + e + '</text>' : '') + '</g>'; }
  function lien(T, x1, y1, x2, y2, n, k) { var d = Math.hypot(x2 - x1, y2 - y1) || 1, u = -(y2 - y1) / d, v = (x2 - x1) / d, i, s = '', e; for (i = 0; i < n; i++) { e = (i - (n - 1) / 2) * 5.5 * k; s += trait(x1 + u * e, y1 + v * e, x2 + u * e, y2 + v * e, T.txt, f1(T.eps * 1.5 * k)); } return s; }
  function molecule(T, n, x, y, k) { k = k || 1; var m = MO[n]; return m.b.map(function (l) { var p = m.a[l[0]], q = m.a[l[1]]; return lien(T, x + p[1] * k, y + p[2] * k, x + q[1] * k, y + q[2] * k, l[2], k); }).join('') + m.a.map(function (a) { return atome(T, a[0], x + a[1] * k, y + a[2] * k, k); }).join(''); }

  /* énergies de liaison, en kJ/mol */
  var EL = { 'H–H': 436, 'C–H': 412, 'C–C': 346, 'C–O': 351, 'O–H': 464, 'O=O': 502, 'C=O': 795 };
  function somme(L) { var s = 0; L.forEach(function (z) { MO[z[0]].b.forEach(function (l) { s += z[1] * EL[l[3]]; }); }); return s; }
  function bilan(r, p) { return somme(r) - somme(p); }

  /* ------------------------------------------------------------------ rompre, former : chaque liaison rompue fait monter l'énergie, chaque liaison formée la fait descendre */
  var RX = [
    { n: 'méthane', r: [['CH4', 70, 110], ['O2', 205, 80], ['O2', 205, 150]], p: [['CO2', 95, 95], ['H2O', 215, 70], ['H2O', 215, 150]], e: 'CH<sub>4</sub> + 2 O<sub>2</sub> \u2192 CO<sub>2</sub> + 2 H<sub>2</sub>O' },
    { n: 'dihydrogène', r: [['H2', 80, 75], ['H2', 80, 145], ['O2', 205, 110]], p: [['H2O', 95, 110], ['H2O', 215, 110]], e: '2 H<sub>2</sub> + O<sub>2</sub> \u2192 2 H<sub>2</sub>O' },
    { n: 'éthanol', r: [['C2H6O', 95, 110], ['O2', 250, 55], ['O2', 250, 110], ['O2', 250, 165]], p: [['CO2', 75, 65], ['CO2', 75, 150], ['H2O', 185, 45], ['H2O', 240, 110], ['H2O', 185, 175]], e: 'C<sub>2</sub>H<sub>6</sub>O + 3 O<sub>2</sub> \u2192 2 CO<sub>2</sub> + 3 H<sub>2</sub>O' }];
  function deploie(L) { var a = [], b = []; L.forEach(function (z) { var o = a.length; MO[z[0]].a.forEach(function (t) { a.push([t[0], z[1] + t[1], z[2] + t[2], z[1] + t[1] * (z[0] === 'C2H6O' ? 1.2 : 1.7), z[2] + t[2] * (z[0] === 'C2H6O' ? 1.5 : 1.7)]); }); MO[z[0]].b.forEach(function (l) { b.push([l[0] + o, l[1] + o, l[2], l[3]]); }); }); return { a: a, b: b }; }
  Cb.energie = function (el, T) {
    var W = 700, H = 400, q = 0, R, P, map, A, k, va, att, E, Ea, Em, der;
    el.innerHTML = choixDe(T, 'q', RX.map(function (r) { return r.n; })) + '<p class="cb-eq"></p><svg class="le-svg cb-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Molécules dont les liaisons sont rompues puis reformées, et axe des énergies"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-pas', 'Rompre une liaison') + bouton(T.bt, 'data-auto', 'Tout dérouler') + bouton(T.bt, 'data-raz', 'Recommencer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), eq = $(el, '.cb-eq'), bp = $(el, '[data-pas]'), ba = $(el, '[data-auto]');
    function raz() {
      R = deploie(RX[q].r); P = deploie(RX[q].p); map = {}; var pris = {}; k = 0; va = false; att = 0; der = '';
      A = R.a.map(function (a) { var j; for (j = 0; j < P.a.length; j++) { if (!pris[j] && P.a[j][0] === a[0]) { pris[j] = 1; break; } } return { e: a[0], x: a[1], y: a[2], r: [a[1], a[2]], s: [a[3], a[4]], p: [P.a[j][1], P.a[j][2]], j: j }; });
      A.forEach(function (a, i) { map[a.j] = i; }); P.b = P.b.map(function (l) { return [map[l[0]], map[l[1]], l[2], l[3]]; });
      Em = [0]; R.b.forEach(function (l) { Em.push(Em[Em.length - 1] + EL[l[3]]); }); P.b.forEach(function (l) { Em.push(Em[Em.length - 1] - EL[l[3]]); }); Ea = 0; actif(el, 'q', q); eq.innerHTML = RX[q].e; dessin();
    }
    function avance() { if (k < Em.length - 1) { k++; if (k === Em.length - 1) { va = false; if (T.suite) { T.suite(); } } } }
    function pas(dt) {
      if (va) { att += dt; if (att > .42) { att = 0; avance(); } } var nR = R.b.length;
      A.forEach(function (a, i) { var lie = R.b.some(function (l, z) { return z >= k && (l[0] === i || l[1] === i); }), fo = P.b.some(function (l, z) { return z < k - nR && (l[0] === i || l[1] === i); }), c = fo ? a.p : lie ? a.r : a.s, f = 1 - Math.exp(-7 * dt); a.x += (c[0] - a.x) * f; a.y += (c[1] - a.y) * f; });
      Ea += (Em[k] - Ea) * (1 - Math.exp(-7 * dt)); dessin(); return true;
    }
    function dessin() {
      var nR = R.b.length, nT = Em.length - 1, b = '', mx = Em[nR], mn = Em[nT], Y = function (e) { return 40 + (mx - e) / (mx - mn) * 316; }, i, x0 = 372;
      b += boite(6, 14, 296, 226, T.creux, 'none', 0, 16);
      R.b.forEach(function (l, z) { if (z >= k) { b += lien(T, A[l[0]].x, A[l[0]].y + 14, A[l[1]].x, A[l[1]].y + 14, l[2], 1); } }); P.b.forEach(function (l, z) { if (z < k - nR) { b += lien(T, A[l[0]].x, A[l[0]].y + 14, A[l[1]].x, A[l[1]].y + 14, l[2], 1); } }); A.forEach(function (a) { b += atome(T, a.e, a.x, a.y + 14, 1); });
      var dep = Em[Math.min(k, nR)], rec = k > nR ? Em[nR] - Em[k] : 0; b += txt(T, 14, 282, 'pour rompre', 15, T.a, 'start') + txt(T, 300, 282, dep + ' kJ', 17, T.a, 'end') + boite(14, 291, 286 * dep / (mx - mn), 13, T.fa, 'none', 0, 4) + txt(T, 14, 336, 'en formant', 15, T.rouge, 'start') + txt(T, 300, 336, rec + ' kJ', 17, T.rouge, 'end') + boite(14, 345, 286 * rec / (mx - mn), 13, T.rouge, 'none', 0, 4);
      var g0 = b; b = ''; b += fleche(x0 - 20, 376, x0 - 20, 14, T.trait, T.eps) + txt(T, x0 - 10, 20, 'énergie', 14, T.gris, 'start');
      b += trait(x0, Y(0), 690, Y(0), T.trait, T.ep, ' stroke-dasharray="4 5"') + trait(x0, Y(0), x0 + 78, Y(0), T.txt, T.epd * 1.3) + txt(T, x0 + 39, Y(0) + 21, 'réactifs', 14, T.txt);
      if (k >= nR) { b += trait(x0 + 96, Y(mx), x0 + 196, Y(mx), T.txt, T.epd * 1.3) + txt(T, x0 + 146, Y(mx) - 10, 'atomes séparés', 14, T.txt); }
      if (k === nT) { b += trait(x0 + 214, Y(mn), x0 + 318, Y(mn), T.txt, T.epd * 1.3) + txt(T, x0 + 266, Y(mn) + 20, 'produits', 14, T.txt); if (Math.abs(Ea - mn) < 60) { b += fleche(x0 + 312, Y(0), x0 + 312, Y(mn) - 2, T.b, T.epd) + txt(T, x0 + 304, (Y(0) + Y(mn)) / 2 + 6, (mn > 0 ? '+' : '\u2212') + Math.abs(mn) + ' kJ', 17, T.b, 'end'); } }
      for (i = 1; i <= Math.min(k, nR); i++) { b += boite(x0 + 78, Y(Em[i]) + 1, 14, Y(Em[i - 1]) - Y(Em[i]) - 2, T.a, 'none', 0, 3); } for (i = nR + 1; i <= k; i++) { b += boite(x0 + 199, Y(Em[i - 1]) + 1, 14, Y(Em[i]) - Y(Em[i - 1]) - 2, T.rouge, 'none', 0, 3); }
      b += rond(k <= nR ? x0 + 85 : x0 + 206, Y(Ea), 8, T.vif, T.txt, T.ep); pose2(svg, estLarge(el), g0, b, W, H, -340, 372, 362, 764);
      var l = k && k <= nR ? R.b[k - 1] : k ? P.b[k - nR - 1] : null, s = !k ? 'Trois sortes d\u2019atomes, des liaisons à rompre&nbsp;: les réactifs sont intacts.' : k < nR ? 'Rompre une liaison ' + l[3] + ' <b style="color:' + T.a + '">coûte</b> de l\u2019énergie&nbsp;: + ' + EL[l[3]] + '&nbsp;kJ par mole.' : k === nR ? 'Toutes les liaisons sont rompues. On a dépensé <b style="color:' + T.a + '">' + mx + '&nbsp;kJ</b>, et rien gagné.' : k < nT ? 'Former une liaison ' + l[3] + ' <b style="color:' + T.rouge + '">libère</b> de l\u2019énergie&nbsp;: \u2212 ' + EL[l[3]] + '&nbsp;kJ par mole.' : 'Bilan&nbsp;: ' + mx + ' \u2212 ' + (mx - mn) + ' = <b style="color:' + T.b + '">\u2212' + -mn + '&nbsp;kJ</b>. Les liaisons formées sont plus solides que les liaisons rompues.';
      if (q === 1 && !k) { s = 'Deux sortes d\u2019atomes, des liaisons à rompre&nbsp;: les réactifs sont intacts.'; }
      if (s !== der) { der = s; msg.innerHTML = s; bp.textContent = k < nR ? 'Rompre une liaison' : 'Former une liaison'; bp.disabled = ba.disabled = k === nT; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); raz(); } if (b.hasAttribute('data-pas')) { va = false; avance(); } if (b.hasAttribute('data-auto')) { va = true; att = 1; } if (b.hasAttribute('data-raz')) { raz(); } if (T.reveil) { T.reveil(); } });
    raz(); return { pas: pas, etat: function () { return RX[q].n + ' ' + Em[Em.length - 1] + ' k=' + k; } };
  };

  /* ------------------------------------------------------------------ ajuster une équation : autant d'atomes de chaque sorte des deux côtés */
  var EQ = [['CH4', 'méthane', 1, 2, 1, 2], ['C3H8', 'propane', 1, 5, 3, 4], ['C2H6O', 'éthanol', 1, 3, 2, 3], ['CH4O', 'méthanol', 2, 3, 2, 4], ['C4H10', 'butane', 2, 13, 8, 10]];
  function compte(n) { var c = { C: 0, H: 0, O: 0 }; MO[n].a.forEach(function (a) { c[a[0]]++; }); return c; }
  Cb.ajuster = function (el, T) {
    var W = 700, H = 330, q = 0, c, der, X = [95, 262, 440, 610], ok;
    el.innerHTML = choixDe(T, 'q', EQ.map(function (e) { return e[1]; })) + '<div class="cb-coefs">' + [0, 1, 2, 3].map(function (i) { return '<span class="cb-c">' + bouton('', 'data-m="' + i + '" aria-label="diminuer"', '\u2212') + '<b data-v="' + i + '">1</b>' + bouton('', 'data-p="' + i + '" aria-label="augmenter"', '+') + '<span data-f="' + i + '"></span></span>' + ['<span class="cb-op">+</span>', '<span class="cb-op">\u2192</span>', '<span class="cb-op">+</span>', ''][i]; }).join('') + '</div><svg class="le-svg cb-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Molécules et décompte des atomes de part et d\u2019autre de la flèche"></svg><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m');
    function raz() { c = [1, 1, 1, 1]; der = ''; ok = false; actif(el, 'q', q); [EQ[q][0], 'O2', 'CO2', 'H2O'].forEach(function (n, i) { $(el, '[data-f="' + i + '"]').innerHTML = fh(n); }); dessin(); }
    function dessin() {
      var N = [EQ[q][0], 'O2', 'CO2', 'H2O'], b = '', D = N.map(compte), G = {}, bon = true, L = estLarge(el), m0 = L ? 350 : 195, lg = L ? 276 : 136, w = L ? 700 : 390; svg.setAttribute('viewBox', '0 0 ' + w + ' ' + H); N.forEach(function (n, i) { $(el, '[data-v="' + i + '"]').textContent = c[i]; b += L ? molecule(T, n, n === 'C4H10' ? 80 : X[i], 62, n === 'C4H10' ? .95 : 1.1) : molecule(T, n, [58, 154, 256, 350][i], 62, MO[n].a.length > 8 ? .66 : .78); });
      b += txt(T, L ? 178 : 121, 68, '+', L ? 24 : 18, T.gris) + fleche(L ? 330 : 184, 62, L ? 366 : 212, 62, T.txt, T.epd) + txt(T, L ? 536 : 310, 68, '+', L ? 24 : 18, T.gris);
      ['C', 'H', 'O'].forEach(function (e, i) {
        var g = c[0] * D[0][e] + c[1] * D[1][e], d = c[2] * D[2][e] + c[3] * D[3][e], y = 158 + 62 * i, m = g === d, j, p = Math.min(11.4, lg / Math.max(g, d)); G[e] = [g, d]; bon = bon && m;
        b += boite(4, y - 25, w - 8, 50, m ? (T.surno === '#fff' ? '#ECFDF5' : '#9be86a33') : T.creux, 'none', 0, 12) + atome(T, e, m0, y, 1.15) + txt(T, m0 - 30, y + 6, g, 19, m ? T.ok : T.txt) + txt(T, m0 + 30, y + 6, d, 19, m ? T.ok : T.txt);
        for (j = 0; j < g; j++) { b += rond(m0 - 54 - j * p, y, f1(Math.min(5, p * .44)), T['c' + e], T.cT, T.ep * .7); } for (j = 0; j < d; j++) { b += rond(m0 + 54 + j * p, y, f1(Math.min(5, p * .44)), T['c' + e], T.cT, T.ep * .7); }
      });
      svg.innerHTML = b; var r = EQ[q].slice(2), s = c.join() === r.join(), l = ['C', 'H', 'O'].filter(function (e) { return G[e][0] !== G[e][1]; })[0], t = s ? '<b class="ok">Équation ajustée&nbsp;!</b> Chaque atome de départ se retrouve à l\u2019arrivée.' : bon ? 'Les atomes se conservent, mais on peut diviser tous les coefficients.' : l === 'C' ? 'Commencer par le <b>carbone</b>&nbsp;: chaque atome C donne une molécule ' + fh('CO2') + '.' : l === 'H' ? 'Au tour de l\u2019<b>hydrogène</b>&nbsp;: deux atomes H donnent une molécule ' + fh('H2O') + '.' : 'Finir par l\u2019<b>oxygène</b>&nbsp;: on ajuste avec ' + fh('O2') + ', qui ne contient rien d\u2019autre.' + (q > 2 && c[0] === 1 ? ' Un nombre impair&nbsp;? Doubler toute l\u2019équation.' : '');
      if (s && !ok && T.suite) { T.suite(); } ok = s; if (t !== der) { der = t; msg.innerHTML = t; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'), i; if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); raz(); return; } if (b.hasAttribute('data-m')) { i = +b.getAttribute('data-m'); c[i] = Math.max(1, c[i] - 1); } if (b.hasAttribute('data-p')) { i = +b.getAttribute('data-p'); c[i] = Math.min(16, c[i] + 1); } dessin(); });
    raz(); return { pas: function () { return true; }, etat: function () { return c.join(); } };
  };

  /* ------------------------------------------------------------------ manque d'air : devenir de dix molécules de méthane selon le nombre de molécules de dioxygène */
  function devenir(n) { return n >= 20 ? { CO2: 10, CO: 0, C: 0, O2: n - 20 } : n >= 15 ? { CO2: 2 * n - 30, CO: 40 - 2 * n, C: 0, O2: 0 } : { CO2: 0, CO: 2 * n - 20, C: 30 - 2 * n, O2: 0 }; }
  Cb.air = function (el, T) {
    var W = 680, H = 380, n = 20, t = 0, der = '', S = [], vu = {};
    el.innerHTML = '<svg class="le-svg cb-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bec de gaz dont l\u2019arrivée d\u2019air est réglable, et produits de la combustion"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '"><label class="le-cur"><span></span><input type="range" min="10" max="24" step="1" value="20"></label></div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), r = $(el, 'input'), et = $(el, '.le-cur span');
    function pas(dt) { t += dt; var d = devenir(n); if (d.C && Math.random() < dt * d.C * 1.2) { S.push({ x: 130 + normale() * 8, y: 60, r: 2 + Math.random() * 3 }); } S.forEach(function (s) { s.y -= 32 * dt; s.x += Math.sin(t * 3 + s.r * 9) * 14 * dt; s.r += dt * .8; }); S = S.filter(function (s) { return s.y > 6; }); dessin(d); return true; }
    function dessin(d) {
      var b = '', j = borne((20 - n) / 6), v = Math.sin(t * 9) * (.2 + j) * .5 + Math.sin(t * 23) * .2 * j, h = 130 + 62 * j, o = borne((n - 10) / 14);
      b += flamme(130, 246, h, [T.fl3, T.eaufl, T.fa], v) + (j ? flamme(130, 246, h * (.4 + .62 * j), [T.fl2, T.fl1, T.fl1], v) : ''); S.forEach(function (s) { b += rond(s.x, s.y, f1(s.r), T.cC); });
      b += boite(117, 246, 26, 92, T.metal, T.vtr, T.ep, 3) + boite(111, 300, 38, 26, T.metal, T.vtr, T.ep, 3) + boite(119, 306, 22 * o + 1, 14, T.sombre, 'none', 0, 2) + chem('M70 352Q74 338 104 338H156Q186 338 190 352Z', T.metal, T.vtr, T.ep) + chem('M186 345H232', 'none', T.tuyau, T.epd * 4);
      b += fleche(62, 313, 106, 313, T.a, f1(1 + o * 4)) + txt(T, 58, 318, 'air', 15, T.a, 'end') + txt(T, 218, 332, 'méthane', 14, T.gris);
      var g0 = b; b = '';
      [['CO2', d.CO2], ['H2O', 20], ['CO', d.CO], ['C', d.C]].forEach(function (z, i) {
        var y = 58 + 84 * i, k, g = T.surno === '#fff' ? ['#F1F5F9', '#F1F5F9', '#FEE2E2', '#E2E8F0'] : ['#ffffff1c', '#ffffff1c', '#ff5a4a44', '#0000003a']; b += boite(300, y - 36, 372, 72, z[1] ? g[i] : 'none', T.bord === 'none' ? '#ffffff2b' : T.bord, T.ep, 12) + '<g opacity="' + (z[1] ? 1 : .35) + '">' + txt(T, 330, y + 7, z[1], 20, i > 1 && z[1] ? T.ko : T.txt) + '</g>';
        for (k = 0; k < z[1]; k++) { b += molecule(T, z[0], 376 + (k % 10) * 29.5, y + (z[1] > 10 ? (k < 10 ? -15 : 15) : 0), z[0] === 'C' ? .8 : .36); } if (!z[1]) { b += txt(T, 380, y + 6, ['dioxyde de carbone', '', 'monoxyde de carbone', 'carbone (suie)'][i] + '\u00a0: aucun', 14, T.gris, 'start'); }
      });
      pose2(svg, estLarge(el), g0, b, W, H, -294, 356, 384, 730); et.innerHTML = 'air&nbsp;: ' + n + ' ' + fh('O2');
      var s = n >= 20 ? '<b class="ok">Combustion complète.</b> Dix ' + fh('CH4') + ' et vingt ' + fh('O2') + '&nbsp;: une flamme <b style="color:' + T.a + '">bleue</b>, du ' + fh('CO2') + ' et de l\u2019eau.' : n >= 15 ? '<b class="ko">Combustion incomplète.</b> Certains atomes de carbone n\u2019ont trouvé qu\u2019un atome d\u2019oxygène&nbsp;: c\u2019est le monoxyde de carbone CO, invisible, inodore et mortel.' : '<b class="ko">Presque pas d\u2019air.</b> Des atomes de carbone restent seuls&nbsp;: la suie. Chauffée, elle rend la flamme <b style="color:' + T.b + '">jaune</b>, et noircit les murs.';
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    r.addEventListener('input', function () { n = +r.value; vu[n > 19 ? 2 : n > 14 ? 1 : 0] = 1; if (vu[1] && T.suite) { T.suite(); } if (T.reveil) { T.reveil(); } });
    pas(0); return { pas: pas, etat: function () { return n + ' ' + JSON.stringify(devenir(n)); } };
  };

  /* ------------------------------------------------------------------ mesurer un pouvoir calorifique : chauffer 200 g d'eau, peser ce qui a brûlé */
  Cb.canette = function (el, T) {
    var FU = [['éthanol', 27, 1.1], ['paraffine (bougie)', 43, .8], ['noix', 29, .7]], MT = [['canette nue', .34], ['avec un écran', .58], ['calorimètre', .96]], W = 700, H = 400, q = 0, m = 0, v = false, dm, th, t = 0, C = [], D = [], der, M = 200, L = {};
    el.innerHTML = '<div class="le-deuxch">' + choixDe(T, 'q', FU.map(function (f) { return f[0]; })) + choixDe(T, 'm', MT.map(function (f) { return f[0]; })) + '</div><svg class="le-svg cb-large" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Combustible brûlant sous une canette d\u2019eau, thermomètre, balance et pouvoir calorifique obtenu"></svg><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Allumer') + '</div>';
    var svg = $(el, 'svg'), msg = $(el, '.le-m'), go = $(el, '[data-go]');
    function raz() { dm = 0; th = 20; v = false; C = []; der = ''; actif(el, 'q', q); actif(el, 'm', m); dessin(); }
    function Qu() { return M * 4.18 * (th - 20) / 1000; }
    function pas(dt) {
      t += dt; if (v) { var P = 7 * FU[q][2]; dm += P * dt / FU[q][1]; th += P * dt * MT[m][1] * 1000 / (M * 4.18); if (th >= 50) { th = 50; v = false; L[q + '-' + m] = Qu() / dm; if (T.suite) { T.suite(); } }
        if (Math.random() < dt * 26) { var p = Math.random() < MT[m][1]; C.push({ x: 150 + normale() * 9, y: 292, u: p ? normale() * 10 : (Math.random() < .5 ? -1 : 1) * (40 + Math.random() * 40), p: p }); } }
      C.forEach(function (c) { if (!c.p && m === 1 && Math.abs(c.x - 150) > 78) { c.u *= -.2; } if (!c.p && m === 2 && Math.abs(c.x - 150) > 60) { c.u *= -.5; } c.x += c.u * dt; c.y -= (c.p ? 62 : 56) * dt; }); C = C.filter(function (c) { return c.y > (c.p ? 150 + 40 * Math.abs(c.u) / 10 : 30) && c.x > 8 && c.x < 296; }); dessin(); return true;
    }
    function dessin() {
      var b = '', x = 150, PC = dm ? Qu() / dm : 0, i, Y = function (z) { return 340 - z * 5.6; };
      if (m === 1) { b += chem('M62 330V120M238 330V120', 'none', T.metal, T.epd * 3) + txt(T, 62, 108, 'écran', 14, T.gris); } if (m === 2) { b += chem('M50 336V98H250V336Z', T.creux, T.vtr, T.epd * 1.4) + txt(T, 50, 90, 'isolant', 14, T.gris, 'start'); }
      b += boite(x - 38, 142 + 24, 76, 74, T.liq, 'none', 0, 4) + chem('M' + (x - 38) + ' 104V232Q' + (x - 38) + ' 240 ' + (x - 30) + ' 240H' + (x + 30) + 'Q' + (x + 38) + ' 240 ' + (x + 38) + ' 232V104', 'none', T.vtr, T.epd * 1.2);
      b += boite(x + 8, 60, 8, 160, T.fond, T.vtr, T.ep, 4) + boite(x + 10.2, 216 - (th - 20) * 3.3 - 40, 3.6, (th - 20) * 3.3 + 40, T.rouge, 'none', 0, 1.5) + rond(x + 12, 216, 6, T.rouge) + txt(T, x + 24, 78, dec(th, 1) + ' °C', 17, T.rouge, 'start');
      C.forEach(function (c) { b += rond(c.x, c.y, 3, c.p ? T.fl2 : T.fl1); }); if (v) { b += flamme(x, 300, 52, [T.fl2, T.fl1, T.fl3], Math.sin(t * 11) * .5); }
      b += q === 0 ? chem('M' + (x - 26) + ' 330L' + (x - 22) + ' 312H' + (x + 22) + 'L' + (x + 26) + ' 330Z', T.liq, T.vtr, T.ep) + boite(x - 6, 302, 12, 11, T.papier, T.vtr, T.ep, 2) : q === 1 ? boite(x - 20, 306, 40, 24, T.papier, T.vtr, T.ep, 3) + trait(x, 306, x, 298, T.cT, T.eps) : '<ellipse cx="' + x + '" cy="315" rx="21" ry="14" fill="#B4764A" stroke="' + T.cT + '" stroke-width="' + T.ep + '"/>' + chem('M' + (x - 12) + ' 311Q' + (x - 4) + ' 320 ' + x + ' 311T' + (x + 13) + ' 312', 'none', T.cT, T.ep);
      b += boite(x - 62, 336, 124, 34, T.metal, T.vtr, T.ep, 7) + boite(x - 40, 342, 80, 22, T.cT, 'none', 0, 4) + txt(T, x, 359, '\u2212' + dec(dm, 2) + ' g', 16, '#9be86a');
      var g0 = b; b = ''; b += txt(T, 322, 44, 'énergie reçue par l\u2019eau', 15, T.gris, 'start') + txt(T, 322, 68, dec(Qu(), 1) + ' kJ', 21, T.a, 'start') + txt(T, 322, 116, 'masse brûlée', 15, T.gris, 'start') + txt(T, 322, 140, dec(dm, 2) + ' g', 21, T.txt, 'start') + txt(T, 322, 188, 'rapport des deux', 15, T.gris, 'start') + txt(T, 322, 214, dm ? dec(PC, 0) + ' kJ/g' : '\u2014', 23, T.b, 'start') + (dm ? txt(T, 322, 238, '= ' + dec(PC, 0) + ' MJ/kg', 15, T.b, 'start') : '');
      b += trait(520, Y(0), 694, Y(0), T.trait, T.eps) + txt(T, 607, 372, 'pouvoir calorifique', 14, T.gris) + txt(T, 607, 390, '(MJ/kg)', 14, T.gris); b += boite(616, Y(FU[q][1]), 62, FU[q][1] * 5.6, T.fb, T.b, T.ep, 5) + txt(T, 647, Y(FU[q][1]) - 9, FU[q][1], 17, T.txt) + txt(T, 647, 334, 'réel', 14, T.surno === '#fff' ? T.txt : T.surno);
      b += boite(536, Y(PC), 62, PC * 5.6, T.b, 'none', 0, 5) + (dm ? txt(T, 567, Y(PC) - 9, dec(PC, 0), 17, T.b) + txt(T, 567, 334, 'mesuré', 14, T.surno === '#fff' ? '#fff' : T.surno) : '');
      pose2(svg, estLarge(el), g0, b, W, H, -308, 378, 392, 780); go.disabled = v; go.textContent = v ? 'Combustion\u2026' : dm ? 'Recommencer' : 'Allumer';
      var s = !dm ? '200&nbsp;g d\u2019eau à 20&nbsp;°C. On arrête la combustion quand l\u2019eau atteint 50&nbsp;°C, et on pèse ce qui a brûlé.' : v ? 'Une partie de la chaleur entre dans l\u2019eau, l\u2019autre s\u2019échappe.' : m === 0 ? '<b class="ko">Bien trop peu&nbsp;!</b> Les deux tiers de la chaleur ont chauffé la pièce, pas l\u2019eau.' : m === 1 ? '<b>Mieux.</b> L\u2019écran rabat l\u2019air chaud vers la canette, mais elle reste ouverte.' : '<b class="ok">Presque juste.</b> Dans une enceinte isolante, la chaleur n\u2019a nulle part où aller.';
      if (s !== der) { der = s; msg.innerHTML = s; }
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); } if (b.hasAttribute('data-q')) { q = +b.getAttribute('data-q'); raz(); } if (b.hasAttribute('data-m')) { m = +b.getAttribute('data-m'); raz(); } if (b.hasAttribute('data-go')) { raz(); v = true; if (CALME) { while (v) { pas(.05); } C = []; } } if (T.reveil) { T.reveil(); } });
    raz(); return { pas: pas, etat: function () { return FU[q][0] + ' ' + MT[m][0] + ' PC=' + (dm ? (Qu() / dm).toFixed(1) : '-'); } };
  };

  var T0 = {
      txt: INK, gris: '#64748B', ok: '#10B981', ko: '#E11D48', fond: '#fff', trait: '#94A3B8', bord: '#E2E8F0', creux: '#EEF2F7',
      ep: 1.1, eps: 1.5, epd: 2, gras: 500, police: 'system-ui, sans-serif', surno: '#fff', sombre: INK, vif: '#2A6BC4',
      verre: '#F6FAFD', verre2: '#FBFDFE', vtr: '#64748B', liq: '#C4E1F6', eauf: '#DDEFFB', eaufl: '#2A8FD6', metal: '#A3AFBD', chauffe: '#F3DDCB', tchauffe: '#B4764A', ponce: '#fff', tuyau: '#E3B98F', filtrat: '#E9D5F2', joint: '#F0C7B8', papier: '#fff', cristal: '#F7E6B5', tcristal: '#B98A1C', rouge: '#D63B3B', eluant: '#D8F0D2', plaque: '#FDFDFB', organ: '#FBE9B7', cC: '#475569', cH: '#FFFFFF', cO: '#E4565C', cT: '#334155', fl1: '#FBBF24', fl2: '#F97316', fl3: '#3B82F6', tache: ['#7C5AC2', '#C2590A'],
      a: '#1F78C8', fa: '#BBDCF5', b: '#C2590A', fb: '#F9D3B4', imp: '#D63B3B', courbe: '#334155', cour2: '#94A3B8',
      go: 'nt-btn nt-btn-main', bt: 'nt-btn', seg: 'le-seg', rang: 'le-rang', msg: 'nt-msg le-m' };
  function theme(o) { var T = {}, k; for (k in T0) { T[k] = T0[k]; } for (k in o || {}) { T[k] = o[k]; } return T; }
  function hasard(a) { return a[Math.floor(Math.random() * a.length)]; }
  function virg(x, n) { return x.toFixed(n || 0).replace('.', '{,}'); }

  /* =================== animations : [identifiant, fonction, question avant, choix, rang du bon] =================== */
  [['lab-ajuster', 'ajuster'],
    ['lab-air', 'air', 'on réduit peu à peu l\u2019arrivée d\u2019air. Que devient la combustion&nbsp;?', ['elle ralentit, sans rien changer d\u2019autre', 'elle forme d\u2019autres produits', 'la flamme devient bleue'], 1],
    ['lab-canette', 'canette', 'on calcule le pouvoir calorifique à partir de l\u2019énergie reçue par l\u2019eau. Avec la canette nue, le résultat sera…', ['trop grand', 'à peu près juste', 'trop petit'], 2],
    ['lab-energie', 'energie', 'à quel moment l\u2019énergie est-elle libérée&nbsp;?', ['quand les liaisons du combustible se rompent', 'quand de nouvelles liaisons se forment', 'à chaque fois'], 1]].forEach(function (d) {
    var root = document.getElementById(d[0]), a, pred; if (!root) { return; }
    a = Cb[d[1]]($(root, '.le-w'), theme({ suite: function () { if (pred) { pred.montrer(); } } }));
    if (d[2]) { pred = Prediction(root, $(root, '.le-w').firstElementChild, d[2], d[3], d[4]); }
    Loop(root, function (dt) { return a.pas(dt); }).kick();
  });

  /* =================== équations de combustion =================== */
  (function () {
    var root = document.getElementById('tr-eq'); if (!root) { return; }
    function f(c, h, o) { return '\\ce{C' + (c > 1 ? c : '') + 'H' + h + (o ? 'O' : '') + '}'; }
    function k(x) { return x === 1 ? '' : x % 1 ? '\\tfrac{' + 2 * x + '}{2}\\,' : x + '\\,'; }
    function eq(c, h, a, x, y, o) { return '$' + f(c, h, o) + ' + ' + k(a) + '\\ce{O2} \\to ' + k(x) + '\\ce{CO2} + ' + k(y) + '\\ce{H2O}$'; }
    Quiz(root, null, 6, function () {
      var n = shuffle([2, 3, 5, 6, 7]), a = n[0], b = n[1], m = shuffle([1, 2, 3, 4])[0], A = ['', 'méthane', 'éthane', 'propane', 'butane', 'pentane', 'hexane', 'heptane'], O = ['', 'méthanol', 'éthanol', 'propan-1-ol', 'butan-1-ol'];
      return shuffle([
        ['La combustion complète d\u2019une molécule de $' + f(a, 2 * a + 2) + '$ donne…', ['$' + a + '\\,\\ce{CO2}$ et $' + (a + 1) + '\\,\\ce{H2O}$', '$' + a + '\\,\\ce{CO2}$ et $' + (2 * a + 2) + '\\,\\ce{H2O}$', '$' + (a + 1) + '\\,\\ce{CO2}$ et $' + a + '\\,\\ce{H2O}$'], 'Un $\\ce{CO2}$ par atome de carbone, un $\\ce{H2O}$ pour deux atomes d\u2019hydrogène.'],
        ['Équation de la combustion complète de l\u2019alcane $' + f(b, 2 * b + 2) + '$, le ' + A[b] + '&nbsp;:', [eq(b, 2 * b + 2, (3 * b + 1) / 2, b, b + 1), eq(b, 2 * b + 2, 3 * b + 1, b, b + 1), eq(b, 2 * b + 2, (3 * b + 1) / 2, b, 2 * b + 2)], 'À droite&nbsp;: $2 \\times ' + b + ' + ' + (b + 1) + ' = ' + (3 * b + 1) + '$ atomes d\u2019oxygène, donc $' + ((3 * b + 1) % 2 ? '\\tfrac{' + (3 * b + 1) + '}{2}' : (3 * b + 1) / 2) + '$ molécule' + ((3 * b + 1) / 2 > 2 ? 's' : '') + ' de $\\ce{O2}$.'],
        ['Équation de la combustion complète d\u2019un alcool $' + f(m, 2 * m + 2, 1) + '$, comme le ' + O[m] + '&nbsp;:', [eq(m, 2 * m + 2, 3 * m / 2, m, m + 1, 1), eq(m, 2 * m + 2, (3 * m + 1) / 2, m, m + 1, 1), eq(m, 2 * m + 2, 3 * m / 2 + 1, m, m + 1, 1)], 'La molécule d\u2019alcool apporte déjà <b>un</b> atome d\u2019oxygène&nbsp;: il n\u2019en reste que $' + (3 * m + 1) + ' - 1 = ' + 3 * m + '$ à fournir.'].map(function (v, i) { return i === 0 ? v.replace('le éthanol', 'l\u2019éthanol') : v; }),
        ['Quels sont les produits de la combustion <b>complète</b> d\u2019une espèce $\\ce{C_xH_yO_z}$&nbsp;?', ['$\\ce{CO2}$ et $\\ce{H2O}$', '$\\ce{CO}$ et $\\ce{H2O}$', '$\\ce{CO2}$ et $\\ce{H2}$'], 'Tout le carbone finit en $\\ce{CO2}$, tout l\u2019hydrogène en $\\ce{H2O}$.'],
        ['Dans la combustion du propane, le dioxygène est…', ['le comburant&nbsp;: il capte des électrons', 'le combustible&nbsp;: il capte des électrons', 'le comburant&nbsp;: il cède des électrons'], 'Un oxydant capte des électrons.'],
        ['Une flamme de gaz devient jaune et noircit les casseroles. Pourquoi&nbsp;?', ['l\u2019air manque&nbsp;: la combustion est incomplète', 'il y a trop d\u2019air', 'le gaz est plus chaud'], 'Le jaune vient de la suie, du carbone qui n\u2019a pas trouvé assez de dioxygène. Du monoxyde de carbone se forme sans doute aussi.']]);
    });
  })();

  /* =================== pouvoir calorifique =================== */
  (function () {
    var root = document.getElementById('tr-pc'); if (!root) { return; }
    Quiz(root, null, 5, function () {
      var F = hasard([['butane', 46], ['éthanol', 27], ['méthane', 50]]), m = hasard([2, 5, 10]), E = F[1] * m, g = hasard([10, 20, 50]), M = hasard([100, 200, 300]), D = hasard([10, 20, 30]), Q = M * 4.18 * D / 1000, z = hasard([.5, .8, 1.25]), P = z * 20;
      function e(x, u) { return '$\\pu{' + String(+x.toPrecision(3)).replace('.', ',') + ' ' + u + '}$'; }
      return shuffle([
        ['Le pouvoir calorifique du ' + F[0] + ' vaut ' + e(F[1], 'MJ/kg') + '. Quelle énergie libère la combustion de ' + e(m, 'kg') + '&nbsp;?', [e(E, 'MJ'), e(F[1] / m, 'MJ'), e(E * 10, 'MJ')], '$E = m \\times PC$.'].map(function (v, i) { return i ? v : v.replace('du éthanol', 'de l\u2019éthanol'); }),
        ['Combien de grammes d\u2019éthanol ($PC = \\pu{27 kJ/g}$) faut-il brûler pour libérer ' + e(27 * g, 'kJ') + '&nbsp;?', [e(g, 'g'), e(g * 2, 'g'), e(g / 10, 'g')], '$m = \\dfrac{E}{PC}$. Un $\\pu{MJ/kg}$ et un $\\pu{kJ/g}$, c\u2019est la même chose.'],
        ['On chauffe ' + e(M, 'g') + ' d\u2019eau de ' + e(D, '°C') + ' de plus. Il faut $\\pu{4,18 J}$ par gramme et par degré. L\u2019eau a reçu…', [e(Q, 'kJ'), e(Q * 10, 'kJ'), e(Q * 1000, 'kJ')], '$Q = m\\,c\\,\\Delta T = ' + M + ' \\times 4{,}18 \\times ' + D + '$, en joules. On divise par mille.'],
        ['La combustion de ' + e(z, 'g') + ' d\u2019un combustible apporte ' + e(P, 'kJ') + ' à l\u2019eau d\u2019une canette. Le pouvoir calorifique mesuré vaut…', [e(20, 'MJ/kg'), e(P * z === 20 ? 25 : P * z, 'MJ/kg'), e(200, 'MJ/kg')], '$\\dfrac{\\pu{' + String(P).replace('.', ',') + ' kJ}}{\\pu{' + String(z).replace('.', ',') + ' g}} = \\pu{20 kJ/g}$.'],
        ['Avec une canette, on trouve presque toujours un pouvoir calorifique…', ['trop petit, car l\u2019air est chauffé aussi', 'trop grand, car l\u2019eau s\u2019évapore', 'exact, si la balance est précise'], 'L\u2019énergie qui n\u2019entre pas dans l\u2019eau n\u2019est pas comptée.']]);
    });
  })();

  /* =================== liaisons rompues, liaisons formées =================== */
  (function () {
    var root = document.getElementById('tr-liaison'); if (!root) { return; }
    var N = { CH4: 'méthane', C3H8: 'propane', C4H10: 'butane', C2H6O: 'éthanol', CH4O: 'méthanol' };
    function des(n) { return '<svg class="sy-q" viewBox="0 0 210 80" role="img" aria-label="Molécule de ' + N[n] + '">' + molecule(theme(), n, 105, 40, 1.05) + '</svg>'; }
    function nb(n, t) { return MO[n].b.filter(function (l) { return l[3] === t; }).length; }
    Quiz(root, null, 6, function () {
      var a = hasard(['C3H8', 'C4H10']), b = hasard(['C2H6O', 'CH4O']), h = nb(a, 'C–H'), k = hasard([2, 3, 4]), w = hasard([2, 3, 4]), r = hasard([1200, 1500, 2100]), f = r + hasard([300, 500, 800]), S = nb(b, 'C–H') * 412 + nb(b, 'C–C') * 346 + 351 + 464;
      function kj(x) { return '$\\pu{' + x + ' kJ}$'; }
      return shuffle([
        [des(a) + 'Combien de liaisons $\\ce{C-H}$ et $\\ce{C-C}$ faut-il rompre dans une molécule de ' + N[a] + '&nbsp;?', [h + ' et ' + nb(a, 'C–C'), h + ' et ' + (nb(a, 'C–C') + 1), (h - 2) + ' et ' + nb(a, 'C–C')], 'On les compte sur le dessin. Une chaîne de $n$ atomes de carbone n\u2019a que $n - 1$ liaisons $\\ce{C-C}$.'],
        [des(b) + 'Quelle énergie faut-il pour rompre toutes les liaisons d\u2019une mole d' + (b === 'CH4O' ? 'e ' : '\u2019') + N[b] + '&nbsp;?', [kj(S), kj(S - 464), kj(S + 412)], nb(b, 'C–H') + ' liaisons $\\ce{C-H}$, ' + (nb(b, 'C–C') ? 'une $\\ce{C-C}$, ' : '') + 'une $\\ce{C-O}$ et une $\\ce{O-H}$.'],
        ['On forme ' + k + ' molécules $\\ce{CO2}$. Combien de liaisons $\\ce{C=O}$ se sont formées&nbsp;?', [String(2 * k), String(k), String(4 * k)], 'Deux par molécule&nbsp;: $\\ce{O=C=O}$.'],
        ['On forme ' + w + ' moles d\u2019eau. Quelle énergie est libérée&nbsp;?', [kj(2 * w * 464), kj(w * 464), kj(w * 502)], 'Deux liaisons $\\ce{O-H}$ par molécule&nbsp;: $' + 2 * w + ' \\times 464$.'],
        ['Rompre les liaisons coûte ' + kj(r) + ', en former libère ' + kj(f) + '. L\u2019énergie de réaction vaut…', [kj('-' + (f - r)), kj(f - r), kj('-' + (f + r))], 'Rompues moins formées&nbsp;: $' + r + ' - ' + f + '$. Le signe $-$ indique une réaction exothermique.'],
        ['Une réaction rompt des liaisons solides et en forme de plus fragiles. Elle est…', ['endothermique', 'exothermique', 'impossible'], 'On dépense plus que l\u2019on ne récupère&nbsp;: il faut un apport d\u2019énergie.']]);
    });
  })();

  /* =================== quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Dans une combustion, le combustible est…', ['le réducteur', 'l\u2019oxydant', 'le comburant'], 'Il cède des électrons au dioxygène.'],
      ['Que devient la cire d\u2019une bougie qui brûle&nbsp;?', ['du dioxyde de carbone et de l\u2019eau, gazeux', 'elle fond, puis disparaît', 'de la chaleur'], 'La matière ne disparaît pas&nbsp;: ses atomes partent dans l\u2019air. L\u2019énergie libérée n\u2019est pas faite de matière.'],
      ['La combustion de $\\pu{1 kg}$ d\u2019essence produit environ $\\pu{3 kg}$ de $\\ce{CO2}$. D\u2019où vient la masse en plus&nbsp;?', ['du dioxygène de l\u2019air', 'de l\u2019énergie libérée', 'c\u2019est impossible'], 'Chaque atome de carbone, de masse 12, emporte deux atomes d\u2019oxygène, de masse 32.'],
      ['L\u2019équation de combustion complète du méthane est…', ['$\\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$', '$\\ce{CH4 + O2 -> CO2 + 2 H2}$', '$\\ce{2 CH4 + 3 O2 -> 2 CO + 4 H2O}$'], 'Si l\u2019un des produits est $\\ce{CO}$, la combustion est incomplète.'],
      ['Le monoxyde de carbone est dangereux parce qu\u2019il est…', ['toxique et indétectable par nos sens', 'corrosif', 'très malodorant'], 'Il prend la place du dioxygène dans le sang.'],
      ['Le pouvoir calorifique massique s\u2019exprime en…', ['$\\pu{MJ/kg}$', '$\\pu{kJ/mol}$', '$\\pu{MJ}$'], 'C\u2019est une énergie par unité de masse de combustible.'],
      ['Rompre une liaison…', ['demande de l\u2019énergie', 'libère de l\u2019énergie', 'cela dépend de la liaison'], 'Toujours, comme séparer deux aimants.'],
      ['Une combustion est exothermique parce que…', ['les liaisons formées sont plus solides que les liaisons rompues', 'la rupture des liaisons libère de l\u2019énergie', 'il faut une flamme pour la démarrer'], 'On récupère plus en formant que l\u2019on n\u2019a dépensé pour rompre.'],
      ['L\u2019énergie molaire de réaction d\u2019une combustion est…', ['négative', 'positive', 'nulle'], 'Le système cède de l\u2019énergie au milieu extérieur.'],
      ['L\u2019énergie d\u2019une liaison $\\ce{H-H}$ vaut $\\pu{436 kJ/mol}$. Former deux moles de $\\ce{H2}$ à partir d\u2019atomes H…', ['libère $\\pu{872 kJ}$', 'coûte $\\pu{872 kJ}$', 'libère $\\pu{436 kJ}$'], 'Former libère autant que rompre coûte.'],
      ['Pour une même énergie, lequel rejette le moins de $\\ce{CO2}$&nbsp;?', ['le méthane', 'l\u2019essence', 'le charbon'], 'C\u2019est lui qui contient le plus d\u2019hydrogène par atome de carbone.'],
      ['Pourquoi le bois est-il classé parmi les énergies renouvelables, alors qu\u2019il rejette du $\\ce{CO2}$&nbsp;?', ['l\u2019arbre avait prélevé ce carbone dans l\u2019air', 'il en rejette moins que le gaz', 'son $\\ce{CO2}$ ne réchauffe pas'], 'À condition de laisser à la forêt le temps de repousser.'],
      ['Couvrir une casserole d\u2019huile en feu l\u2019éteint. On a supprimé…', ['le comburant', 'le combustible', 'la chaleur'], 'Le dioxygène n\u2019arrive plus. Surtout pas d\u2019eau&nbsp;: elle projetterait l\u2019huile enflammée.']
    ], 8);
  })();

})();
</script>
