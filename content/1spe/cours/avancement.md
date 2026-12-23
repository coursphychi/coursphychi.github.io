+++
title = "Avancement"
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
.nt-tr-ans label { white-space: normal; }
.nt-btn mjx-container { pointer-events: none; }   /* le clic va au bouton, pas à la formule */
/* symboles et tableau d'avancement */
.av-f { width: 0.92em; height: 0.92em; vertical-align: -0.1em; stroke-width: 1.1; overflow: visible; }
.av-t { width: auto !important; margin: 0.9em auto !important; border-collapse: collapse !important; font-size: 0.98em; background: #fff; }
.av-t :is(th, td) { position: relative; padding: 0.5em 1.05em !important; border: 0 !important; border-bottom: 1px solid var(--line) !important; background: none !important; color: var(--ink); text-align: center !important; white-space: nowrap; font-weight: 400; }
.av-t thead th { border-bottom: 1.5px solid #64748B !important; font-weight: 600; }
.av-t :is(th, td):nth-child(2) { border-right: 1px solid #CBD5E1 !important; }
.av-t tbody th { color: var(--slate); }
.av-op { position: absolute; left: 0; top: 50%; transform: translate(-50%, -52%); font-style: normal; font-weight: 400; color: var(--ink); }
.av-nul { padding: 0 0.45em; border-radius: 6px; background: #FEF3C7; color: #92400E !important; }
.av-t tr.av-cur > * { background: #F1F5F9 !important; font-variant-numeric: tabular-nums; }
.av-live .av-t { table-layout: fixed; }
.av-live .av-t :is(th, td) { min-width: 4.6em; padding: 0.38em 0.6em !important; }
@media (max-width: 560px) { .av-t { font-size: 0.86em; } .av-t :is(th, td) { padding: 0.45em 0.6em !important; } .av-live .av-t :is(th, td) { min-width: 0; padding: 0.35em 0.5em !important; } .av-live .av-t :is(th, td):first-child { display: none; } }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Sept tranches de jambon, douze tranches de pain&nbsp;: combien de croque-monsieur&nbsp;? Dès que l'un des ingrédients manque, la cuisine s'arrête, et l'on sait ce qui restera sur la table. Une transformation chimique se compte exactement de la même façon.</p>

## Compter les réactions {.nt-h2}

### Une fois, deux fois, trois fois {.nt-h3}

<p>Prenons une réaction imaginaire, entre des ronds et des carrés&nbsp;: 2&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="rond"><circle cx="8" cy="8" r="6.8" fill="#FBE3E0" stroke="#DC4A3D"/></svg> + 3&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="carré"><rect x="1.8" y="1.8" width="12.4" height="12.4" fill="#DCEBF9" stroke="#1F78C8"/></svg> ⟶ 1&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="triangle"><path d="M8 1.5L15 14H1Z" fill="#FFF3CC" stroke="#C98A00"/></svg> + 2&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="losange"><path d="M8 .6L14.6 8L8 15.4L1.4 8Z" fill="#DFF1DD" stroke="#3F9142"/></svg>. Les coefficients de l'équation disent ce qui se passe <b>chaque fois que la réaction a lieu</b>.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 526 136" role="img" aria-label="Une fois : deux ronds et trois carrés disparaissent, un triangle et deux losanges apparaissent" font-family="system-ui, sans-serif"><rect x="20" y="10" width="190" height="96" rx="8" fill="none" stroke="#CBD5E1" stroke-width="1"/><circle cx="100.0" cy="40.0" r="10" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><circle cx="130.0" cy="40.0" r="10" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><rect x="76.0" y="67.0" width="18.0" height="18.0" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="106.0" y="67.0" width="18.0" height="18.0" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="136.0" y="67.0" width="18.0" height="18.0" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><path d="M226.0 58.0L295.1 58.0" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M300.0 58.0L293.3 60.1L295.0 58.0L293.3 55.9Z" fill="#64748B"/><rect x="316" y="10" width="190" height="96" rx="8" fill="none" stroke="#CBD5E1" stroke-width="1"/><path d="M411.0 30.0L421.8 48.6H400.2Z" fill="#FFF3CC" stroke="#C98A00" stroke-width="1.1" stroke-linejoin="round"/><path d="M396.0 64.5L406.0 76.0L396.0 87.5L386.0 76.0Z" fill="#DFF1DD" stroke="#3F9142" stroke-width="1.1" stroke-linejoin="round"/><path d="M426.0 64.5L436.0 76.0L426.0 87.5L416.0 76.0Z" fill="#DFF1DD" stroke="#3F9142" stroke-width="1.1" stroke-linejoin="round"/><text x="263" y="46" font-size="13" fill="#64748B" text-anchor="middle">une fois</text><text x="115" y="126" font-size="13" fill="#64748B" text-anchor="middle">2 et 3 entités disparaissent</text><text x="411" y="126" font-size="13" fill="#64748B" text-anchor="middle">1 et 2 entités apparaissent</text></svg>
<p class="nt-cap">Les réactifs disparaissent et les produits apparaissent, toujours dans les mêmes proportions.</p>

<p>Avec 9&nbsp;ronds et 9&nbsp;carrés, combien de fois la réaction peut-elle avoir lieu&nbsp;?</p>

<div class="nt-lab" id="lab-pas">
<p class="nt-tag"><i class="fa-solid fa-shapes"></i>Animation</p>
<p class="nt-lab-title">La réaction, une fois après l'autre</p>
<canvas role="img" aria-label="Des ronds et des carrés réagissent et forment des triangles et des losanges"></canvas>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="go">La réaction a lieu une fois</button><button type="button" class="nt-btn" data-act="raz">Recommencer</button></div>
<div class="nt-ctrls">
<label class="nt-ctrl">Ronds au départ&nbsp;: <b class="out-a"></b><input type="range" data-in="a" min="0" max="12" step="1" value="9"></label>
<label class="nt-ctrl">Carrés au départ&nbsp;: <b class="out-b"></b><input type="range" data-in="b" min="0" max="12" step="1" value="9"></label>
</div>
<div class="nt-read"><span>la réaction a eu lieu&nbsp;: <b class="out-x"></b> fois</span></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

### Le réactif limitant {.nt-h3}

<p>La réaction s'arrête dès qu'il manque un réactif, même s'il reste beaucoup de l'autre.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">réactif limitant</span> est le réactif dont la disparition totale arrête la transformation. Les autres réactifs, dont il reste une partie, sont en <span class="imp nt-hole">excès</span>.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 480 116" role="img" aria-label="Neuf ronds et neuf carrés forment trois groupes de deux ronds et trois carrés ; il reste trois ronds" font-family="system-ui, sans-serif"><rect x="20" y="24" width="100" height="82" rx="8" fill="none" stroke="#94A3B8" stroke-width="1" stroke-dasharray="4 4"/><circle cx="57.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><circle cx="83.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><rect x="35.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="61.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="87.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><text x="70" y="16" font-size="12" fill="#64748B" text-anchor="middle">une fois</text><rect x="132" y="24" width="100" height="82" rx="8" fill="none" stroke="#94A3B8" stroke-width="1" stroke-dasharray="4 4"/><circle cx="169.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><circle cx="195.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><rect x="147.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="173.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="199.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><text x="182" y="16" font-size="12" fill="#64748B" text-anchor="middle">deux fois</text><rect x="244" y="24" width="100" height="82" rx="8" fill="none" stroke="#94A3B8" stroke-width="1" stroke-dasharray="4 4"/><circle cx="281.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><circle cx="307.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><rect x="259.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="285.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="311.9" y="73.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><text x="294" y="16" font-size="12" fill="#64748B" text-anchor="middle">trois fois</text><circle cx="390.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><circle cx="418.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><circle cx="446.0" cy="48.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><text x="418" y="84" font-size="13" fill="#DC4A3D" text-anchor="middle">3 ronds</text><text x="418" y="102" font-size="13" fill="#DC4A3D" text-anchor="middle">en excès</text></svg>
<p class="nt-cap">Avec 9&nbsp;ronds et 9&nbsp;carrés, on ne peut former que trois groupes complets. Les carrés sont limitants.</p>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Le réactif limitant n'est pas toujours le moins abondant. Ici, les deux quantités sont égales, mais les carrés partent 3&nbsp;par&nbsp;3 et les ronds seulement 2&nbsp;par&nbsp;2.</p>
</div>

### Le mélange stœchiométrique {.nt-h3}

<p>Avec 6&nbsp;ronds et 9&nbsp;carrés, les trois groupes sont complets et il ne reste rien. Les deux réactifs s'épuisent <b>en même temps</b>.</p>

<p>Le nombre de fois que la réaction peut avoir lieu avec les ronds est ${\dfrac{6}{2} = 3}$. Avec les carrés, c'est ${\dfrac{9}{3} = 3}$. Le mélange est bien dosé lorsque ces deux nombres sont <b>égaux</b>.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Pour la réaction $\ce{a A + b B -> c C + d D}$, un mélange initial est <span class="imp nt-hole">stœchiométrique</span> si&nbsp;:</p>
<p class="nt-center">$\dfrac{n_\text{A,i}}{a} = \dfrac{n_\text{B,i}}{b}$</p>
<p>Les réactifs sont alors introduits dans les <b>proportions stœchiométriques</b>, et ils sont tous limitants.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: une flamme bien réglée</p>
<p>Le méthane du gaz de ville brûle selon $\ce{CH4 + 2 O2 -> CO2 + 2 H2O}$. Pour brûler $\pu{1 mol}$ de méthane, il faut $\pu{2 mol}$ de dioxygène, soit environ $\pu{10 mol}$ d'air, qui ne contient que 20&nbsp;% de dioxygène. Si l'air manque, la combustion est incomplète&nbsp;: la flamme jaunit et du monoxyde de carbone, très toxique, peut se former.</p>
</div>

## L'avancement {.nt-h2}

### Compter par moles {.nt-h3}

<p>Dans un bécher, la réaction n'a pas lieu trois fois, mais des milliards de milliards de fois. On compte donc les réactions comme on compte les entités&nbsp;: par paquets de $\pu{6,02E23}$, c'est-à-dire en <a href="../moles">moles</a>.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 166" role="img" aria-label="Une fois : 2 et 3 entités ; dix fois : 20 et 30 entités ; une mole de fois : 2 mol et 3 mol" font-family="system-ui, sans-serif"><rect x="10" y="10" width="120" height="110" rx="8" fill="none" stroke="#CBD5E1" stroke-width="1"/><circle cx="55.0" cy="46.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><circle cx="85.0" cy="46.0" r="9" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><rect x="31.9" y="75.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="61.9" y="75.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="91.9" y="75.9" width="16.2" height="16.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><rect x="190" y="10" width="130" height="110" rx="8" fill="none" stroke="#CBD5E1" stroke-width="1"/><circle cx="224.6" cy="69.2" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="239.9" cy="75.0" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="266.0" y="19.7" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="194.9" y="93.8" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="223.5" y="35.9" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="312.5" cy="62.1" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="294.0" cy="62.7" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="267.0" y="96.7" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="254.1" y="84.6" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="281.4" y="70.1" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="231.9" cy="20.0" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="280.4" cy="101.4" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="239.2" y="90.3" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="245.0" y="103.2" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="295.3" y="22.8" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="212.8" cy="37.8" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="269.7" cy="45.9" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="252.2" y="50.4" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="292.7" y="108.5" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="271.3" y="29.1" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="301.9" cy="71.6" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="244.6" cy="31.5" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="227.5" y="87.2" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="276.7" y="45.2" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="216.3" y="52.6" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="233.4" cy="109.0" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="301.0" cy="53.3" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="246.8" y="63.3" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="268.1" y="70.6" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="258.3" y="72.9" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="260.6" cy="18.1" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="199.3" cy="76.1" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="266.2" y="58.2" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="275.4" y="84.3" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="196.0" y="19.2" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="239.2" cy="47.0" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="231.8" cy="53.2" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="283.0" y="16.0" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="286.6" y="36.3" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="219.5" y="25.0" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="258.4" cy="35.3" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="290.6" cy="97.5" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="286.9" y="46.5" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="242.1" y="52.7" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="193.9" y="104.0" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="304.6" cy="38.3" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="301.8" cy="83.6" r="4" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="300.6" y="99.5" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="222.7" y="96.1" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="213.3" y="89.4" width="7.2" height="7.2" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="380" y="10" width="170" height="110" rx="8" fill="none" stroke="#CBD5E1" stroke-width="1"/><circle cx="484.2" cy="88.2" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="511.1" cy="107.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="500.6" y="103.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="389.7" y="59.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="532.4" y="77.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="527.5" cy="27.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="460.2" cy="40.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="470.0" y="70.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="387.2" y="36.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="428.8" y="103.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="506.5" cy="32.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="511.4" cy="30.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="481.5" y="27.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="385.5" y="98.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="417.9" y="35.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="540.3" cy="100.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="471.1" cy="82.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="417.1" y="105.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="492.9" y="108.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="524.6" y="43.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="443.3" cy="32.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="409.7" cy="23.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="432.2" y="73.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="385.7" y="80.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="437.9" y="45.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="514.7" cy="63.2" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="436.3" cy="63.2" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="495.1" y="20.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="537.3" y="17.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="502.2" y="96.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="389.8" cy="92.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="444.1" cy="72.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="386.6" y="19.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="415.9" y="87.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="530.2" y="105.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="468.9" cy="91.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="403.9" cy="88.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="509.6" y="97.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="390.9" y="106.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="399.4" y="47.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="482.3" cy="105.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="440.0" cy="105.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="470.2" y="45.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="434.6" y="32.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="397.4" y="29.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="540.9" cy="68.2" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="450.3" cy="39.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="477.9" y="94.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="456.3" y="55.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="516.0" y="27.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="403.6" cy="58.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="410.3" cy="98.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="537.5" y="58.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="461.4" y="85.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="448.2" y="29.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="445.8" cy="111.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="464.9" cy="49.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="399.1" y="41.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="441.6" y="90.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="506.1" y="81.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="490.6" cy="89.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="443.7" cy="84.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="429.0" y="61.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="486.6" y="70.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="387.0" y="67.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="426.1" cy="81.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="459.2" cy="95.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="439.5" y="77.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="439.8" y="96.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="520.9" y="81.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="539.3" cy="108.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="467.8" cy="67.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="531.4" y="61.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="493.1" y="84.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="499.1" y="31.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="508.7" cy="72.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="490.8" cy="57.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="389.5" y="30.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="454.0" y="77.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="419.4" y="81.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="485.4" cy="21.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="417.2" cy="20.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="480.6" y="71.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="422.3" y="101.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="385.3" y="54.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="430.5" cy="56.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="405.0" cy="96.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="443.5" y="18.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="475.8" y="107.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="512.9" y="55.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="513.8" cy="78.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="481.9" cy="50.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="524.6" y="15.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="402.0" y="69.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="443.8" y="56.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="422.3" cy="45.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="538.7" cy="53.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="478.1" y="40.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="450.0" y="45.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="404.2" y="74.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="456.2" cy="45.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="509.0" cy="40.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="427.0" y="30.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="539.5" y="43.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="480.1" y="60.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="503.0" cy="28.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="505.6" cy="45.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="431.5" y="66.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="457.6" y="49.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="501.4" y="71.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="392.7" cy="41.2" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="458.1" cy="105.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="523.7" y="67.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="451.9" y="70.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="495.7" y="75.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="519.9" cy="35.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="433.2" cy="96.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="395.5" y="95.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="429.9" y="90.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="459.8" y="67.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="411.0" cy="73.2" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="513.6" cy="23.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="421.1" y="93.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="389.2" y="84.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="485.9" y="106.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="398.2" cy="22.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="476.7" cy="88.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="531.6" y="51.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="393.9" y="82.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="464.1" y="102.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="473.6" cy="76.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="428.1" cy="70.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="424.9" y="87.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="465.9" y="28.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="421.8" y="50.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="400.3" cy="81.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="523.8" cy="63.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="435.6" y="91.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="420.0" y="26.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="536.9" y="79.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="519.8" cy="66.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="502.5" cy="55.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="503.8" y="15.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="457.8" y="24.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="409.3" y="30.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="524.3" cy="31.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="412.2" cy="44.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="421.9" y="61.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="430.6" y="79.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="499.4" y="84.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="396.5" cy="91.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="451.0" cy="21.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="470.8" y="110.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="531.2" y="20.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="423.2" y="20.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="434.7" cy="21.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="415.0" cy="65.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="448.0" y="66.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="528.9" y="72.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="513.0" y="45.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="445.3" cy="26.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="526.8" cy="79.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="405.5" y="49.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="519.3" y="106.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="436.7" y="16.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="497.7" cy="59.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="533.4" cy="93.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="472.9" y="49.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="502.4" y="38.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="440.1" y="39.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="519.6" cy="76.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="527.4" cy="36.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="491.7" y="98.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="482.4" y="92.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="465.0" y="71.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="415.8" cy="54.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="435.7" cy="53.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="491.2" y="65.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="496.7" y="44.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="530.2" y="41.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="488.9" cy="103.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="434.7" cy="42.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="411.3" y="75.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="395.0" y="69.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="514.7" y="99.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="537.8" cy="35.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="479.7" cy="79.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="394.8" y="61.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="400.9" y="33.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="510.6" y="83.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="403.1" cy="26.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="397.1" cy="36.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="462.5" y="107.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="431.4" y="26.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="444.8" y="43.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="433.2" cy="49.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="394.9" cy="57.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="445.5" y="104.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="511.7" y="15.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="504.7" y="49.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="467.6" cy="22.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="456.1" cy="62.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="446.5" y="89.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="449.7" y="99.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="408.3" y="90.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="452.9" cy="110.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="542.1" cy="37.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="489.2" y="27.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="411.6" y="59.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="525.2" y="100.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="516.2" cy="109.2" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="487.4" cy="53.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="533.3" y="110.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="455.2" y="85.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="467.7" y="52.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="473.1" cy="96.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="419.3" cy="60.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="445.8" y="75.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="521.1" y="19.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="533.2" y="25.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="433.6" cy="17.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="505.3" cy="66.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="409.4" y="36.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="486.7" y="32.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="406.9" y="62.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="485.2" cy="78.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="403.8" cy="66.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="474.7" y="63.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="401.2" y="111.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="481.9" y="97.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="412.5" cy="84.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="439.5" cy="73.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="484.9" y="62.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="450.7" y="55.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="498.8" y="15.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="492.4" cy="49.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="464.1" cy="17.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="508.6" y="89.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="468.7" y="61.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="485.8" y="37.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="433.8" cy="87.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="535.7" cy="102.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="492.7" y="36.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="488.1" y="78.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="454.4" y="33.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="518.1" cy="52.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="403.4" cy="17.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="408.7" y="15.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="513.6" y="37.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="436.4" y="81.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="441.1" cy="65.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="483.0" cy="55.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="518.3" y="96.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="402.6" y="100.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="540.7" y="27.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="426.8" cy="76.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="412.3" cy="106.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="539.5" y="90.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="528.8" y="95.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="386.8" y="44.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="517.6" cy="88.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="485.1" cy="83.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="458.6" y="72.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="460.9" y="29.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="464.0" y="78.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="531.4" cy="84.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="499.7" cy="90.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="462.2" y="62.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="473.9" y="101.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="385.2" y="26.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="468.7" cy="42.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="526.7" cy="57.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="539.5" y="84.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="423.3" y="55.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="540.7" y="74.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="463.9" cy="37.1" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="394.2" cy="102.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="461.9" y="90.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="426.6" y="46.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="462.6" y="55.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="406.1" cy="108.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="476.9" cy="28.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="421.1" y="67.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="511.1" y="66.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="419.5" y="73.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="536.2" cy="73.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="460.9" cy="82.7" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="438.7" y="25.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="434.5" y="109.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="453.6" y="22.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="526.2" cy="108.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="481.0" cy="112.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="508.5" y="59.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="541.2" y="110.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="425.3" y="24.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="417.1" cy="33.0" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="473.7" cy="33.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="522.2" y="51.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="523.8" y="39.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="413.7" y="92.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="523.5" cy="112.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="491.5" cy="43.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="423.5" y="34.2" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="404.7" y="36.9" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="507.2" y="110.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="531.3" cy="67.5" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="392.0" cy="78.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="523.5" y="90.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="533.4" y="37.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="474.7" y="15.4" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="478.3" cy="22.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="534.8" cy="47.2" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="414.8" y="45.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="477.9" y="82.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="426.5" y="39.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="451.3" cy="95.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="496.8" cy="71.3" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="393.5" y="48.3" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="397.9" y="102.7" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="506.2" y="22.0" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="493.2" cy="94.8" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="487.1" cy="47.4" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="417.3" y="98.1" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="473.5" y="55.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="503.9" y="76.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><circle cx="542.5" cy="24.6" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><circle cx="483.1" cy="35.9" r="2" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="0.7" stroke-linejoin="round"/><rect x="390.0" y="95.6" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="414.4" y="25.8" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><rect x="520.0" y="24.5" width="3.6" height="3.6" fill="#DCEBF9" stroke="#1F78C8" stroke-width="0.7" stroke-linejoin="round"/><path d="M140.0 65.0L175.1 65.0" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 65.0L173.3 67.1L175.0 65.0L173.3 62.9Z" fill="#64748B"/><path d="M330.0 65.0L365.1 65.0" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M370.0 65.0L363.3 67.1L365.0 65.0L363.3 62.9Z" fill="#64748B"/><text x="70" y="140" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="600">1 fois</text><text x="70" y="158" font-size="12" fill="#64748B" text-anchor="middle">2 et 3 entités</text><text x="255" y="140" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="600">10 fois</text><text x="255" y="158" font-size="12" fill="#64748B" text-anchor="middle">20 et 30 entités</text><text x="465" y="140" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="600">6,02 × 10²³ fois = 1 mol</text><text x="465" y="158" font-size="12" fill="#64748B" text-anchor="middle">2 mol et 3 mol</text></svg>
<p class="nt-cap">Si la réaction a lieu une mole de fois, elle consomme 2&nbsp;moles de ronds et 3&nbsp;moles de carrés. Les coefficients restent valables.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<span class="imp nt-hole">avancement</span> $x$ d'une réaction indique où en est la transformation&nbsp;: c'est le nombre de fois que la réaction a eu lieu, exprimé en <span class="imp nt-hole">moles</span>. Il vaut <span class="imp nt-hole">0</span> à l'état initial, puis augmente.</p>
</div>

<p>L'avancement est commun à toutes les espèces&nbsp;: c'est un compteur, pas la quantité de l'une d'elles. Si ${x = \pu{2 mol}}$, il a disparu ${2 \times 2 = \pu{4 mol}}$ de ronds et ${3 \times 2 = \pu{6 mol}}$ de carrés.</p>

### Les quantités en fonction de $x$ {.nt-h3}

<p>Partons de $\pu{9 mol}$ de ronds et de $\pu{12 mol}$ de carrés, avec déjà $\pu{5 mol}$ de triangles et $\pu{3 mol}$ de losanges. Lorsque l'avancement vaut $x$, il a disparu $2\,x$ de ronds&nbsp;: il en reste $9 - 2\,x$. Il s'est formé $2\,x$ de losanges&nbsp;: il y en a $3 + 2\,x$.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>Pour un <b>réactif</b> de coefficient $a$&nbsp;: ${n = n_\text{i}}$ <span class="imp nt-hole">$- a\,x$</span></li>
<li>Pour un <b>produit</b> de coefficient $c$&nbsp;: ${n = n_\text{i}}$ <span class="imp nt-hole">$+ c\,x$</span></li>
</ul>
</div>

<p>Ce sont des fonctions affines&nbsp;: chaque quantité est représentée par une <b>droite</b>. Son ordonnée à l'origine est la quantité initiale, et son coefficient directeur est le coefficient de l'équation, précédé du signe $-$ pour un réactif.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 540 300" role="img" aria-label="Quatre segments de droite : les quantités de ronds et de carrés diminuent depuis 9 et 12 mol, celles de triangles et de losanges augmentent depuis 5 et 3 mol ; la droite des carrés atteint zéro pour x max = 4 mol" font-family="system-ui, sans-serif"><path d="M44 210.6H464.0" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="36" y="214.571" font-size="12" fill="#64748B" text-anchor="end">3</text><path d="M44 159.1H464.0" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="36" y="163.143" font-size="12" fill="#64748B" text-anchor="end">6</text><path d="M44 107.7H464.0" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="36" y="111.714" font-size="12" fill="#64748B" text-anchor="end">9</text><path d="M44 56.3H464.0" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="36" y="60.2857" font-size="12" fill="#64748B" text-anchor="end">12</text><path d="M44.0 262V46" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="44" y="279" font-size="12" fill="#64748B" text-anchor="middle">0</text><path d="M135.3 262V46" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="135.304" y="279" font-size="12" fill="#64748B" text-anchor="middle">1</text><path d="M226.6 262V46" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="226.609" y="279" font-size="12" fill="#64748B" text-anchor="middle">2</text><path d="M317.9 262V46" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="317.913" y="279" font-size="12" fill="#64748B" text-anchor="middle">3</text><path d="M409.2 262V46" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><text x="409.217" y="279" font-size="12" fill="#64748B" text-anchor="middle">4</text><path d="M44.0 107.7L409.2 244.9" fill="none" stroke="#DC4A3D" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="71.4" cy="105.0" r="6" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><path d="M44.0 56.3L409.2 262.0" fill="none" stroke="#1F78C8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="66.0" y="53.3" width="10.8" height="10.8" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><path d="M44.0 176.3L409.2 107.7" fill="none" stroke="#C98A00" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M71.4 152.1L77.9 163.3H64.9Z" fill="#FFF3CC" stroke="#C98A00" stroke-width="1.1" stroke-linejoin="round"/><path d="M44.0 210.6L409.2 73.4" fill="none" stroke="#3F9142" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M71.4 208.4L77.4 215.3L71.4 222.2L65.4 215.3Z" fill="#DFF1DD" stroke="#3F9142" stroke-width="1.1" stroke-linejoin="round"/><path d="M44.0 262.0L44.0 32.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M44.0 28.0L46.1 34.7L44.0 33.0L41.9 34.7Z" fill="#1E293B"/><path d="M44.0 262.0L483.1 262.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M488.0 262.0L481.3 264.1L483.0 262.0L481.3 259.9Z" fill="#1E293B"/><text x="52" y="36" font-size="13" fill="#64748B"><tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">n</tspan> (mol)</text><text x="488" y="295" font-size="13" fill="#64748B" text-anchor="end"><tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">x</tspan> (mol)</text><path d="M135.3 107.7H226.6V159.1" fill="none" stroke="#1F78C8" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="180.957" y="102.714" font-size="12" fill="#1F78C8" text-anchor="middle">+1</text><text x="232.609" y="123.714" font-size="12" fill="#1F78C8" text-anchor="start">−3</text><path d="M409.2 46.0V262.0" fill="none" stroke="#64748B" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"/><text x="416.21739130434787" y="54.0" font-size="15" fill="#1E293B" text-anchor="start"><tspan font-family="Georgia, serif" font-style="italic">x</tspan><tspan font-size="10.2" dy="3.75">max</tspan><tspan dy="-3.75"> = 4 mol</tspan></text><circle cx="409.2" cy="244.9" r="2.6" fill="#DC4A3D"/><circle cx="409.2" cy="262.0" r="2.6" fill="#1F78C8"/><circle cx="409.2" cy="107.7" r="2.6" fill="#C98A00"/><circle cx="409.2" cy="73.4" r="2.6" fill="#3F9142"/></svg>
<p class="nt-cap">Quand $x$ augmente de $\pu{1 mol}$, la quantité de carrés baisse de $\pu{3 mol}$. La première droite qui touche l'axe désigne le réactif limitant.</p>

### Le tableau d'avancement {.nt-h3}

<p>Pour ne rien oublier, on range ces expressions dans un tableau. Il se remplit ligne par ligne.</p>

<div class="nt-scroll"><table class="av-t">
<thead><tr><th>État</th><th>Avancement</th><th>2&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="rond"><circle cx="8" cy="8" r="6.8" fill="#FBE3E0" stroke="#DC4A3D"/></svg></th><th><i class="av-op">+</i>3&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="carré"><rect x="1.8" y="1.8" width="12.4" height="12.4" fill="#DCEBF9" stroke="#1F78C8"/></svg></th><th><i class="av-op">⟶</i>1&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="triangle"><path d="M8 1.5L15 14H1Z" fill="#FFF3CC" stroke="#C98A00"/></svg></th><th><i class="av-op">+</i>2&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="losange"><path d="M8 .6L14.6 8L8 15.4L1.4 8Z" fill="#DFF1DD" stroke="#3F9142"/></svg></th></tr></thead>
<tbody>
<tr><th>initial</th><th>$x = 0$</th><td>9</td><td>12</td><td>5</td><td>3</td></tr>
<tr><th>en cours</th><th>$x$</th><td>$9 - 2\,x$</td><td>$12 - 3\,x$</td><td>$5 + x$</td><td>$3 + 2\,x$</td></tr>
</tbody>
</table></div>
<p class="nt-cap">Une colonne par espèce, une ligne par état. Toutes les quantités sont en moles.</p>

<ol class="nt-steps">
<li><p class="nt-step-t">L'équation</p><p>Elle doit être ajustée. Les coefficients servent dans toute la suite.</p></li>
<li><p class="nt-step-t">L'état initial, ${x = 0}$</p><p>On y inscrit les quantités de matière <span class="imp nt-hole">initiales</span>, produits compris. Souvent, celles des produits sont nulles.</p></li>
<li><p class="nt-step-t">En cours de transformation, avancement $x$</p><p>On retire $a\,x$ aux réactifs et on ajoute $c\,x$ aux produits.</p></li>
<li><p class="nt-step-t">L'état final</p><p>On remplace $x$ par la valeur de l'avancement final. Il reste à la trouver.</p></li>
</ol>

<div class="nt-lab" id="lab-graphe">
<p class="nt-tag"><i class="fa-solid fa-chart-line"></i>Animation</p>
<p class="nt-lab-title">Le tableau et le graphe</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup" aria-label="Réaction">
<label><input type="radio" name="re" value="0" checked><span>ronds et carrés</span></label><label><input type="radio" name="re" value="1"><span>combustion du méthane</span></label><label><input type="radio" name="re" value="2"><span>soudure des rails</span></label>
</div></div>
<div class="av-live"></div>
<canvas role="img" aria-label="Quantités de matière des quatre espèces en fonction de l'avancement"></canvas>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="go"><i class="fa-solid fa-play"></i>&nbsp; Lancer la transformation</button></div>
<div class="nt-ctrls">
<label class="nt-ctrl"><span class="lab-a"></span>&nbsp;: <b class="out-a"></b><input type="range" data-in="a" min="0" max="12" step="1" value="9"></label>
<label class="nt-ctrl"><span class="lab-b"></span>&nbsp;: <b class="out-b"></b><input type="range" data-in="b" min="0" max="12" step="1" value="12"></label>
<label class="nt-ctrl">Avancement&nbsp;: <b class="out-x"></b><input type="range" data-in="x" min="0" max="100" step="1" value="0"></label>
</div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<div class="nt-lab nt-quizlab" id="tr-tableau">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Remplir une case du tableau</p>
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

## L'état final {.nt-h2}

### L'avancement maximal {.nt-h3}

<p>Avec $\pu{9 mol}$ de ronds, la réaction peut avoir lieu ${\dfrac{9}{2} = \pu{4,5 mol}}$ de fois. Avec $\pu{12 mol}$ de carrés, ${\dfrac{12}{3} = \pu{4 mol}}$ de fois. Les carrés manquent les premiers.</p>

<svg class="nt-svg nt-svg-s" viewBox="0 0 470 120" role="img" aria-label="9 mol de ronds forment 4,5 portions de 2 mol ; 12 mol de carrés forment 4 portions de 3 mol" font-family="system-ui, sans-serif"><circle cx="20.0" cy="40.0" r="8" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1" stroke-linejoin="round"/><text x="34" y="45" font-size="14" fill="#1E293B" text-anchor="start">9 mol</text><rect x="92" y="26" width="50" height="28" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1"/><text x="117" y="45" font-size="13" fill="#1E293B" text-anchor="middle">1</text><rect x="142" y="26" width="50" height="28" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1"/><text x="167" y="45" font-size="13" fill="#1E293B" text-anchor="middle">2</text><rect x="192" y="26" width="50" height="28" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1"/><text x="217" y="45" font-size="13" fill="#1E293B" text-anchor="middle">3</text><rect x="242" y="26" width="50" height="28" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1"/><text x="267" y="45" font-size="13" fill="#1E293B" text-anchor="middle">4</text><rect x="292" y="26" width="25" height="28" fill="none" stroke="#DC4A3D" stroke-width="1" stroke-dasharray="3 3"/><text x="304.5" y="45" font-size="13" fill="#64748B" text-anchor="middle">½</text><text x="329" y="45" font-size="14" fill="#DC4A3D" text-anchor="start" font-weight="600">4,5 fois</text><text x="117" y="19" font-size="12" fill="#64748B" text-anchor="middle">2 mol</text><rect x="12.8" y="94.8" width="14.4" height="14.4" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1" stroke-linejoin="round"/><text x="34" y="107" font-size="14" fill="#1E293B" text-anchor="start">12 mol</text><rect x="92" y="88" width="75" height="28" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1"/><text x="129.5" y="107" font-size="13" fill="#1E293B" text-anchor="middle">1</text><rect x="167" y="88" width="75" height="28" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1"/><text x="204.5" y="107" font-size="13" fill="#1E293B" text-anchor="middle">2</text><rect x="242" y="88" width="75" height="28" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1"/><text x="279.5" y="107" font-size="13" fill="#1E293B" text-anchor="middle">3</text><rect x="317" y="88" width="75" height="28" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1"/><text x="354.5" y="107" font-size="13" fill="#1E293B" text-anchor="middle">4</text><text x="404" y="107" font-size="14" fill="#1F78C8" text-anchor="start" font-weight="600">4 fois</text><text x="129.5" y="81" font-size="12" fill="#64748B" text-anchor="middle">3 mol</text></svg>
<p class="nt-cap">Chaque réactif est partagé en portions. Le nombre de portions le plus petit l'emporte.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<span class="imp nt-hole">avancement maximal</span> $x_\text{max}$ est l'avancement qui correspond à la disparition totale du réactif limitant. C'est le <span class="imp nt-hole">plus petit</span> des quotients $\dfrac{n_\text{A,i}}{a}$ et $\dfrac{n_\text{B,i}}{b}$.</p>
</div>

<p>On peut aussi le trouver à partir du tableau, en supposant tour à tour chaque réactif épuisé&nbsp;:</p>
<ul class="nt-facts">
<li>si les ronds sont limitants, ${9 - 2\,x = 0}$, donc ${x = \pu{4,5 mol}}$&nbsp;;</li>
<li>si les carrés sont limitants, ${12 - 3\,x = 0}$, donc ${x = \pu{4 mol}}$.</li>
</ul>
<p>On garde la plus petite valeur&nbsp;: ${x_\text{max} = \pu{4 mol}}$. Avec ${x = \pu{4,5 mol}}$, il resterait ${12 - 3 \times 4{,}5 = \pu{-1,5 mol}}$ de carrés, ce qui n'a aucun sens.</p>

<div class="nt-scroll"><table class="av-t">
<thead><tr><th>État</th><th>Avancement</th><th>2&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="rond"><circle cx="8" cy="8" r="6.8" fill="#FBE3E0" stroke="#DC4A3D"/></svg></th><th><i class="av-op">+</i>3&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="carré"><rect x="1.8" y="1.8" width="12.4" height="12.4" fill="#DCEBF9" stroke="#1F78C8"/></svg></th><th><i class="av-op">⟶</i>1&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="triangle"><path d="M8 1.5L15 14H1Z" fill="#FFF3CC" stroke="#C98A00"/></svg></th><th><i class="av-op">+</i>2&nbsp;<svg class="av-f" viewBox="0 0 16 16" role="img" aria-label="losange"><path d="M8 .6L14.6 8L8 15.4L1.4 8Z" fill="#DFF1DD" stroke="#3F9142"/></svg></th></tr></thead>
<tbody>
<tr><th>initial</th><th>$x = 0$</th><td>9</td><td>12</td><td>5</td><td>3</td></tr>
<tr><th>en cours</th><th>$x$</th><td>$9 - 2\,x$</td><td>$12 - 3\,x$</td><td>$5 + x$</td><td>$3 + 2\,x$</td></tr>
<tr><th>final</th><th>$x_\text{max} = \pu{4 mol}$</th><td>1</td><td><b class="av-nul">0</b></td><td>9</td><td>11</td></tr>
</tbody>
</table></div>
<p class="nt-cap">Si le réactif limitant est entièrement consommé, l'état final s'obtient en remplaçant $x$ par $x_\text{max}$.</p>

### Totale ou non totale&nbsp;? {.nt-h3}

<p>Rien n'oblige une transformation à aller jusqu'au bout. L'avancement atteint quand le système n'évolue plus est l'<span class="imp nt-hole">avancement final</span>, noté $x_\text{f}$. Il ne peut pas dépasser $x_\text{max}$.</p>

<svg class="nt-svg nt-svg-s" viewBox="0 0 440 172" role="img" aria-label="Transformation totale : l’avancement final est égal à x max. Transformation non totale : il est inférieur" font-family="system-ui, sans-serif"><text x="20" y="24" font-size="14" fill="#1E293B" text-anchor="start" font-weight="600">transformation totale</text><rect x="20" y="37" width="380" height="14" fill="#3F9142" fill-opacity=".16"/><path d="M20.0 44.0L419.1 44.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M424.0 44.0L417.3 46.1L419.0 44.0L417.3 41.9Z" fill="#1E293B"/><path d="M20 37v14M400 37v14" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><text x="20" y="70" font-size="13" fill="#64748B" text-anchor="middle">0</text><text x="400" y="28" font-size="16" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic">x</tspan><tspan font-size="10.9" dy="4">max</tspan></text><circle cx="400.0" cy="44" r="3.4" fill="#3F9142"/><text x="400" y="70" font-size="16" fill="#3F9142" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic">x</tspan><tspan font-size="10.9" dy="4">f</tspan></text><text x="20" y="116" font-size="14" fill="#1E293B" text-anchor="start" font-weight="600">transformation non totale</text><rect x="20" y="129" width="258" height="14" fill="#C2410C" fill-opacity=".16"/><path d="M20.0 136.0L419.1 136.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M424.0 136.0L417.3 138.1L419.0 136.0L417.3 133.9Z" fill="#1E293B"/><path d="M20 129v14M400 129v14" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><text x="20" y="162" font-size="13" fill="#64748B" text-anchor="middle">0</text><text x="400" y="120" font-size="16" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic">x</tspan><tspan font-size="10.9" dy="4">max</tspan></text><circle cx="278.4" cy="136" r="3.4" fill="#C2410C"/><text x="278.40000000000003" y="162" font-size="16" fill="#C2410C" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic">x</tspan><tspan font-size="10.9" dy="4">f</tspan></text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>Une transformation est <span class="imp nt-hole">totale</span> si le réactif limitant a entièrement disparu à l'état final&nbsp;: ${x_\text{f} = x_\text{max}}$.</li>
<li>Elle est <span class="imp nt-hole">non totale</span> s'il reste de tous les réactifs à l'état final&nbsp;: ${x_\text{f} \lt x_\text{max}}$.</li>
</ul>
</div>

<p>Pour le savoir, il suffit de mesurer la quantité finale d'<b>une seule espèce</b>. Le tableau donne $x_\text{f}$, que l'on compare à $x_\text{max}$.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: un solvant de dissolvant à ongles</p>
<p>L'éthanoate d'éthyle est obtenu à partir d'acide éthanoïque et d'éthanol&nbsp;:</p>
<p class="nt-center">$\ce{C2H4O2 + C2H6O -> C4H8O2 + H2O}$</p>
<p>On mélange $\pu{1,00 mol}$ de chaque réactif. Même après une très longue attente, on ne recueille que $\pu{0,67 mol}$ d'éthanoate d'éthyle.</p>
<ul class="nt-facts">
<li>D'après l'équation, ${n(\ce{C4H8O2}) = x}$, donc ${x_\text{f} = \pu{0,67 mol}}$.</li>
<li>Les deux quotients valent $\pu{1,00 mol}$, donc ${x_\text{max} = \pu{1,00 mol}}$.</li>
<li>${x_\text{f} \lt x_\text{max}}$&nbsp;: la transformation n'est pas totale. Il reste ${1{,}00 - 0{,}67 = \pu{0,33 mol}}$ de chaque réactif.</li>
</ul>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Le taux d'avancement final</span></summary>
<div class="nt-d-body">
<p>Pour dire à quel point une transformation est allée loin, on compare les deux avancements par un quotient, le <b>taux d'avancement final</b>&nbsp;: ${\tau = \dfrac{x_\text{f}}{x_\text{max}}}$.</p>
<p>Il est compris entre 0 et&nbsp;1. Dans l'exemple précédent, ${\tau = \dfrac{0{,}67}{1{,}00} = 67\ \%}$. Si ${\tau = 1}$, la transformation est totale.</p>
<p>Une transformation peut être non totale pour deux raisons&nbsp;: on l'a <b>interrompue</b> avant la fin, en la refroidissant par exemple, ou elle s'est <b>arrêtée d'elle-même</b> avant l'épuisement d'un réactif. Ce second cas est étudié en terminale.</p>
</div>
</details>

### La couleur désigne le réactif limitant {.nt-h3}

<p>Une solution de diiode est brune ou jaune. Les ions thiosulfate la décolorent&nbsp;: $\ce{I2 + 2 S2O3^2- -> 2 I- + S4O6^2-}$. Toutes les autres espèces sont incolores, et la transformation est totale. L'œil suffit alors pour savoir s'il reste du diiode.</p>

<div class="nt-lab" id="lab-iode">
<p class="nt-tag"><i class="fa-solid fa-flask"></i>Animation</p>
<p class="nt-lab-title">Ajouter de plus en plus de thiosulfate</p>
<p class="nt-note nt-center">Le bécher contient $\pu{2,0 mmol}$ de diiode. À chaque réglage, on observe l'état final.</p>
<canvas role="img" aria-label="Un bécher dont la couleur dépend du diiode restant, et les quantités finales en fonction de la quantité de thiosulfate introduite"></canvas>
<div class="nt-ctrls"><label class="nt-ctrl">Thiosulfate introduit&nbsp;: <b class="out-n"></b><input type="range" data-in="n" min="0" max="8" step="0.5" value="0"></label></div>
<div class="nt-read"><span><i>x</i><sub>max</sub> = <b class="out-x"></b></span><span>limitant&nbsp;: <b class="out-l"></b></span></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<p>Tant que les ions thiosulfate sont limitants, en ajouter fait augmenter $x_\text{max}$. Au-delà de $\pu{4,0 mmol}$, le diiode est épuisé&nbsp;: en ajouter encore ne change plus rien. Le changement de couleur repère donc le <b>mélange stœchiométrique</b>, et permet de retrouver une quantité inconnue de diiode. C'est le principe d'un <b>titrage colorimétrique</b>.</p>

### Prévoir une masse formée {.nt-h3}

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 110" role="img" aria-label="Masses et volumes initiaux, puis quantités initiales, puis avancement maximal, puis quantités finales" font-family="system-ui, sans-serif"><rect x="10" y="30" width="112" height="54" rx="8" fill="none" stroke="#64748B" stroke-width="1"/><text x="66" y="53" font-size="13" fill="#1E293B" text-anchor="middle">masses,</text><text x="66" y="71" font-size="13" fill="#1E293B" text-anchor="middle">volumes initiaux</text><rect x="152" y="30" width="112" height="54" rx="8" fill="none" stroke="#64748B" stroke-width="1"/><text x="208" y="53" font-size="13" fill="#1E293B" text-anchor="middle">quantités</text><text x="208" y="71" font-size="13" fill="#1E293B" text-anchor="middle">initiales</text><rect x="294" y="30" width="112" height="54" rx="8" fill="none" stroke="#64748B" stroke-width="1"/><text x="350" y="53" font-size="13" fill="#1E293B" text-anchor="middle">avancement</text><text x="350" y="71" font-size="13" fill="#1E293B" text-anchor="middle">maximal</text><rect x="436" y="30" width="112" height="54" rx="8" fill="none" stroke="#64748B" stroke-width="1"/><text x="492" y="53" font-size="13" fill="#1E293B" text-anchor="middle">quantités</text><text x="492" y="71" font-size="13" fill="#1E293B" text-anchor="middle">finales</text><path d="M124.0 57.0L145.1 57.0" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M150.0 57.0L143.3 59.1L145.0 57.0L143.3 54.9Z" fill="#64748B"/><path d="M266.0 57.0L287.1 57.0" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M292.0 57.0L285.3 59.1L287.0 57.0L285.3 54.9Z" fill="#64748B"/><path d="M408.0 57.0L429.1 57.0" fill="none" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M434.0 57.0L427.3 59.1L429.0 57.0L427.3 54.9Z" fill="#64748B"/><text x="137" y="14" font-size="12" fill="#64748B" text-anchor="middle">n = m / M ou C × V</text><text x="279" y="102" font-size="12" fill="#64748B" text-anchor="middle">le plus petit quotient</text><text x="421" y="14" font-size="12" fill="#64748B" text-anchor="middle">tableau d’avancement</text><path d="M137 19V50M279 90V64M421 19V50" fill="none" stroke="#64748B" stroke-width="0.7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 3"/></svg>
<p class="nt-cap">Les masses ne se comparent pas directement&nbsp;: on passe toujours par les quantités de matière.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice&nbsp;: souder deux rails</p>
<p>Pour souder deux rails, on enflamme dans un creuset un mélange de $\pu{3,2 kg}$ d'oxyde de fer $\ce{Fe2O3}$ et de $\pu{1,35 kg}$ d'aluminium. Le fer liquide formé coule entre les rails&nbsp;: $\ce{Fe2O3 + 2 Al -> 2 Fe + Al2O3}$. La transformation est totale.</p>
<p>${M(\ce{Fe2O3}) = \pu{159,7 g*mol-1}}$, ${M(\ce{Al}) = \pu{27,0 g*mol-1}}$, ${M(\ce{Fe}) = \pu{55,8 g*mol-1}}$.</p>
<ul class="nt-facts">
<li>Dresser le tableau d'avancement et trouver le réactif limitant.</li>
<li>Quelle masse de fer obtient-on&nbsp;?</li>
<li>Quelle masse d'aluminium reste-t-il&nbsp;?</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">2,2 kg de fer</span></summary>
<div class="nt-d-body">
<p><b>Quantités initiales&nbsp;:</b><br>
$n(\ce{Fe2O3}) = \dfrac{\pu{3,2E3 g}}{\pu{159,7 g*mol-1}} = \pu{20 mol}$ et $n(\ce{Al}) = \dfrac{\pu{1,35E3 g}}{\pu{27,0 g*mol-1}} = \pu{50,0 mol}$.</p>
<p><b>Avancement maximal&nbsp;:</b><br>
${\dfrac{20}{1} = \pu{20 mol}}$ et ${\dfrac{50{,}0}{2} = \pu{25,0 mol}}$. La plus petite valeur est ${x_\text{max} = \pu{20 mol}}$&nbsp;: l'oxyde de fer est limitant.</p>
<div class="nt-scroll"><table class="av-t">
<thead><tr><th>État</th><th>Avancement</th><th>$\ce{Fe2O3}$</th><th><i class="av-op">+</i>$\ce{2 Al}$</th><th><i class="av-op">⟶</i>$\ce{2 Fe}$</th><th><i class="av-op">+</i>$\ce{Al2O3}$</th></tr></thead>
<tbody>
<tr><th>initial</th><th>$x = 0$</th><td>20</td><td>50</td><td>0</td><td>0</td></tr>
<tr><th>en cours</th><th>$x$</th><td>$20 - x$</td><td>$50 - 2\,x$</td><td>$2\,x$</td><td>$x$</td></tr>
<tr><th>final</th><th>$x_\text{max} = \pu{20 mol}$</th><td><b class="av-nul">0</b></td><td>10</td><td>40</td><td>20</td></tr>
</tbody>
</table></div>
<p><b>Masse de fer&nbsp;:</b> $m = \pu{40 mol} \times \pu{55,8 g*mol-1} \approx \pu{2,2E3 g} = \pu{2,2 kg}$.</p>
<p><b>Aluminium restant&nbsp;:</b> $m = \pu{10 mol} \times \pu{27,0 g*mol-1} = \pu{2,7E2 g} = \pu{0,27 kg}$.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice&nbsp;: les réservoirs d'une fusée</p>
<p>L'étage principal d'Ariane&nbsp;5 emportait environ $\pu{25 t}$ de dihydrogène et $\pu{150 t}$ de dioxygène liquides, qui réagissaient selon $\ce{2 H2 + O2 -> 2 H2O}$. On suppose la transformation totale.</p>
<p>${M(\ce{H2}) = \pu{2,0 g*mol-1}}$, ${M(\ce{O2}) = \pu{32,0 g*mol-1}}$, ${M(\ce{H2O}) = \pu{18,0 g*mol-1}}$.</p>
<ul class="nt-facts">
<li>Quel est le réactif limitant&nbsp;?</li>
<li>Quelle masse de l'autre réactif n'a pas réagi&nbsp;? Quelle masse d'eau s'est formée&nbsp;?</li>
<li>Vérifier que la masse totale est conservée.</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Le dioxygène, malgré ses 150 t</span></summary>
<div class="nt-d-body">
<svg class="nt-svg nt-svg-m" viewBox="0 0 560 116" role="img" aria-label="En masse, 25 t de dihydrogène et 150 t de dioxygène ; en quantité de matière, 12,5 millions de moles de dihydrogène et 4,7 millions de moles de dioxygène" font-family="system-ui, sans-serif"><text x="20" y="18" font-size="14" fill="#1E293B" text-anchor="start" font-weight="600">en masse</text><text x="20" y="49" font-size="14" fill="#1E293B" text-anchor="start">H₂</text><rect x="48" y="32" width="21.7" height="24" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1"/><text x="77.6667" y="49" font-size="12.5" fill="#64748B" text-anchor="start">25 t</text><text x="20" y="91" font-size="14" fill="#1E293B" text-anchor="start">O₂</text><rect x="48" y="74" width="130.0" height="24" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1"/><text x="186" y="91" font-size="12.5" fill="#64748B" text-anchor="start">150 t</text><text x="310" y="18" font-size="14" fill="#1E293B" text-anchor="start" font-weight="600">en quantité de matière</text><text x="310" y="49" font-size="14" fill="#1E293B" text-anchor="start">H₂</text><rect x="338" y="32" width="130.0" height="24" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1"/><text x="476" y="49" font-size="12.5" fill="#64748B" text-anchor="start">12,5 × 10⁶ mol</text><text x="310" y="91" font-size="14" fill="#1E293B" text-anchor="start">O₂</text><rect x="338" y="74" width="48.8" height="24" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1"/><text x="394.776" y="91" font-size="12.5" fill="#64748B" text-anchor="start">4,7 × 10⁶ mol</text></svg>
<p><b>Quantités initiales&nbsp;:</b><br>
$n(\ce{H2}) = \dfrac{\pu{25E6 g}}{\pu{2,0 g*mol-1}} = \pu{12,5E6 mol}$ et $n(\ce{O2}) = \dfrac{\pu{150E6 g}}{\pu{32,0 g*mol-1}} = \pu{4,69E6 mol}$.</p>
<p><b>Réactif limitant&nbsp;:</b><br>
${\dfrac{12{,}5}{2} = 6{,}25}$ et ${\dfrac{4{,}69}{1} = 4{,}69}$. Donc ${x_\text{max} = \pu{4,69E6 mol}}$, et le <b>dioxygène</b> est limitant, alors qu'il représente 86&nbsp;% de la masse embarquée.</p>
<p><b>Dihydrogène restant&nbsp;:</b><br>
$n = 12{,}5 \times 10^6 - 2 \times 4{,}69 \times 10^6 = \pu{3,1E6 mol}$, soit environ $\pu{6 t}$.</p>
<p><b>Eau formée&nbsp;:</b><br>
$n = 2 \times 4{,}69 \times 10^6 = \pu{9,38E6 mol}$, soit environ $\pu{169 t}$.</p>
<p><b>Bilan&nbsp;:</b> ${25 + 150 = \pu{175 t}}$ au départ, ${6 + 169 = \pu{175 t}}$ à la fin.</p>
<p>Cet excès est volontaire. Mêlé à la vapeur d'eau, le dihydrogène allège les gaz éjectés, qui sortent plus vite du moteur.</p>
</div>
</details>

<div class="nt-lab nt-trainer" id="tr-xmax">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Déterminer un état final</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q nt-tr-q"></p>
<div class="nt-tr-ans"><span class="nt-champ"><label for="trx-x"><span class="out-g"></span>&nbsp;=</label><input id="trx-x" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 2,5"><span class="nt-u">mol</span></span><button type="button" class="nt-btn nt-btn-main" data-act="check"><i class="fa-solid fa-check"></i>&nbsp; Valider</button></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn" data-act="next">Question suivante</button></div>
</div>

### Avec Python {.nt-h3}

<p>Le calcul est toujours le même. On peut donc le confier à un programme, qui affiche la composition finale et trace les quantités de matière. Deux points suffisent pour tracer une droite&nbsp;: l'état initial et l'état final.</p>

{{< runpython lang="pyodide" height="auto" >}}
import matplotlib.pyplot as plt

# Coefficients : aA A + aB B -> aC C + aD D
aA, aB, aC, aD = 2, 3, 1, 2

# Quantités initiales (mol)
nA, nB, nC, nD = 9, 12, 5, 3

# Avancement maximal : le plus petit des deux quotients
xmax = min(nA / aA, nB / aB)

# Composition finale (mol)
fA = nA - aA * xmax
fB = nB - aB * xmax
fC = nC + aC * xmax
fD = nD + aD * xmax

print("xmax =", round(xmax, 4), "mol")
print("A :", round(fA, 4), "  B :", round(fB, 4))
print("C :", round(fC, 4), "  D :", round(fD, 4))

# Graphe
x = [0, xmax]
plt.plot(x, [nA, fA], 'r-', label='A')
plt.plot(x, [nB, fB], 'b-', label='B')
plt.plot(x, [nC, fC], 'y-', label='C')
plt.plot(x, [nD, fD], 'g-', label='D')
plt.xlabel('x (mol)')
plt.ylabel('n (mol)')
plt.grid(True)
plt.legend()
plt.show()
{{< /runpython >}}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Questions</p>
<ul class="nt-facts">
<li>Modifiez le programme pour traiter la soudure des rails.</li>
<li>Quelles quantités initiales de A et de B donnent un mélange stœchiométrique&nbsp;? À quoi le reconnaît-on sur le graphe&nbsp;?</li>
<li>Ajoutez deux lignes qui affichent le nom du réactif limitant.</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Voir les réponses</span></summary>
<div class="nt-d-body">
<p><b>Soudure des rails&nbsp;:</b> les coefficients deviennent <code>1, 2, 2, 1</code> et les quantités <code>20, 50, 0, 0</code>. Le programme affiche <code>xmax = 20.0 mol</code>.</p>
<p><b>Mélange stœchiométrique&nbsp;:</b> il faut ${\dfrac{n_\text{A}}{2} = \dfrac{n_\text{B}}{3}}$, par exemple $\pu{6 mol}$ de A et $\pu{9 mol}$ de B. Les droites des deux réactifs atteignent l'axe des abscisses au même point.</p>
<p><b>Réactif limitant&nbsp;:</b> on compare les deux quotients.</p>
<pre><code>if nA / aA &lt; nB / aB: print("A est limitant")
elif nA / aA &gt; nB / aB: print("B est limitant")
else: print("mélange stœchiométrique")</code></pre>
</div>
</details>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur l'avancement</p>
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

  /* =================== outils du chapitre =================== */
  var COL = ['#DC4A3D', '#1F78C8', '#C98A00', '#3F9142'], PALE = ['#FBE3E0', '#DCEBF9', '#FFF3CC', '#DFF1DD'];
  function choix(root, nom, f) { $$(root, 'input[name="' + nom + '"]').forEach(function (r) { r.addEventListener('change', function () { f(r.value); }); }); }
  function fond(o) { o.ctx.clearRect(0, 0, o.W, o.H); o.ctx.fillStyle = '#F8FAFC'; o.ctx.fillRect(0, 0, o.W, o.H); }
  function trait(ctx, x1, y1, x2, y2, col, e, d) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = e || 1; if (d) { ctx.setLineDash(d); } ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }
  function croix(ctx, x, y, col) { trait(ctx, x - 4, y, x + 4, y, col, 1.5); trait(ctx, x, y - 4, x, y + 4, col, 1.5); }
  function forme(ctx, k, x, y, r) {   /* 0 rond, 1 carré, 2 triangle, 3 losange */
    ctx.save(); ctx.beginPath(); ctx.fillStyle = PALE[k]; ctx.strokeStyle = COL[k]; ctx.lineWidth = 1.2; ctx.lineJoin = 'round';
    if (k === 0) { ctx.arc(x, y, r, 0, 7); }
    if (k === 1) { ctx.rect(x - r * .9, y - r * .9, r * 1.8, r * 1.8); }
    if (k === 2) { ctx.moveTo(x, y - r); ctx.lineTo(x + r * 1.08, y + r * .86); ctx.lineTo(x - r * 1.08, y + r * .86); ctx.closePath(); }
    if (k === 3) { ctx.moveTo(x, y - r * 1.15); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r * 1.15); ctx.lineTo(x - r, y); ctx.closePath(); }
    ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function lit(v) { return String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '\u2212'); }   /* sans zéro inutile */
  function m(v) { return lit(v).replace(',', '{,}'); }
  function s(n, mot) { return n + '&nbsp;' + mot + (n > 1 ? 's' : ''); }
  /* axes d'un graphe n(x) : coin (x, y), longueurs w et h ; valeurs maximales mx et my ; pas px et py */
  function reperes(ctx, x, y, w, h, mx, my, px, py, nx, ny) {
    var i;
    for (i = 1; i * py <= my + 1e-9; i++) { trait(ctx, x, y - h * i * py / my, x + w, y - h * i * py / my, GRID); txt(ctx, lit(i * py), x - 7, y - h * i * py / my, { align: 'right', col: SLATE }); }
    for (i = 0; i * px <= mx + 1e-9; i++) { trait(ctx, x + w * i * px / mx, y, x + w * i * px / mx, y - h, GRID); txt(ctx, lit(i * px), x + w * i * px / mx, y + 13, { col: SLATE }); }
    arrow(ctx, x, y, x, y - h - 16, INK, false, 7); arrow(ctx, x, y, x + w + 16, y, INK, false, 7);
    txt(ctx, ny, x + 9, y - h - 14, { size: 12, align: 'left', col: SLATE }); txt(ctx, nx, x + w + 14, y + 30, { size: 12, align: 'right', col: SLATE });
  }

  /* =================== 1. La réaction, une fois après l'autre =================== */
  (function () {
    var root = document.getElementById('lab-pas'); if (!root) { return; }
    var inA = $(root, '[data-in="a"]'), inB = $(root, '[data-in="b"]'), msg = $(root, '.nt-msg'), go = $(root, '[data-act="go"]'), D = [2, 3, -1, -2], n, fois, t = 1, cnv, boucle, pred;
    function fini() { return n[0] < 2 || n[1] < 3; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, pt = W < 560, w1 = pt ? W - 16 : (W - 24) * 0.56, x2 = pt ? 8 : 16 + w1, w2 = pt ? W - 16 : W - x2 - 8, y2 = pt ? 138 : 24; fond(o);
      [[8, 24, w1, 0, 'réactifs'], [x2, y2, w2, 2, 'produits']].forEach(function (g) {
        txt(ctx, g[4], g[0] + 4, g[1] - 11, { align: 'left', size: 12, col: SLATE });
        ctx.strokeStyle = GRID2; ctx.lineWidth = 1; rr(ctx, g[0], g[1], g[2], 92, 8); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();
        [0, 1].forEach(function (j) {
          var k = g[3] + j, y = g[1] + 26 + 40 * j, p = Math.min(27, (g[2] - 56) / 12), r = Math.min(9.5, p * .38), i;
          for (i = 0; i < n[k]; i++) { ctx.globalAlpha = 1; forme(ctx, k, g[0] + 20 + p * i, y, k > 1 && t < 1 && i >= n[k] + D[k] ? r * t : r); }
          if (k < 2 && t < 1) { for (i = 0; i < D[k]; i++) { ctx.globalAlpha = 1 - t; forme(ctx, k, g[0] + 20 + p * (n[k] + i), y - 8 * t, r); } ctx.globalAlpha = 1; }
          txt(ctx, String(n[k]), g[0] + g[2] - 18, y, { size: 16, col: COL[k] });
        });
      });
    }
    function maj() {
      var f = fini(), r;
      $(root, '.out-a').textContent = inA.value; $(root, '.out-b').textContent = inB.value; $(root, '.out-x').textContent = fois; go.disabled = f;
      if (!f) { msg.innerHTML = fois ? 'Il reste de quoi réagir encore.' : 'La réaction n\u2019a pas encore eu lieu.'; }
      else {
        r = n[0] < 2 && n[1] < 3 ? (n[0] + n[1] === 0 && fois ? 'Les deux réactifs sont épuisés en même temps&nbsp;: le mélange était <b>stœchiométrique</b>.' : 'Il manque des deux réactifs pour une fois de plus.') :
          (n[0] < 2 ? 'Il n\u2019y a plus assez de ronds&nbsp;: ils sont <b>limitants</b>. Il reste ' + s(n[1], 'carré') + '.' : 'Il n\u2019y a plus assez de carrés&nbsp;: ils sont <b>limitants</b>. Il reste ' + s(n[0], 'rond') + '.');
        msg.innerHTML = 'La réaction ne peut plus avoir lieu. ' + r;
        if (+inA.value === 9 && +inB.value === 9) { pred.montrer(); }
      }
    }
    function raz() { boucle.stop(); t = 1; n = [+inA.value, +inB.value, 0, 0]; fois = 0; maj(); draw(cnv); }
    n = [9, 9, 0, 0]; fois = 0;
    pred = Prediction(root, $(root, 'canvas'), 'avec 9 ronds et 9 carrés, que restera-t-il quand la réaction s\u2019arrêtera&nbsp;?', ['des ronds', 'des carrés', 'aucun des deux'], 0);
    cnv = Canvas($(root, 'canvas'), function (W) { return W < 560 ? 240 : 128; }, draw);
    boucle = Loop(root, function (dt) { t = Math.min(1, t + dt / 0.6); draw(cnv); return t < 1; });
    go.addEventListener('click', function () { if (fini()) { return; } n = n.map(function (v, k) { return v - D[k]; }); fois++; t = RM ? 1 : 0; maj(); draw(cnv); if (!RM) { boucle.kick(); } });
    $(root, '[data-act="raz"]').addEventListener('click', raz); [inA, inB].forEach(function (i) { i.addEventListener('input', raz); });
    maj();
  })();

  /* =================== 2. Le tableau et le graphe =================== */
  (function () {
    var root = document.getElementById('lab-graphe'); if (!root) { return; }
    var F = ['●', '■', '▲', '◆'], RE = [
      { a: [2, 3, 1, 2], e: F, n: ['Ronds', 'Carrés'], d: [9, 12], p: [5, 3], l: ['les ronds', 'les carrés'], v: 'sont' },
      { a: [1, 2, 1, 2], e: ['CH<sub>4</sub>', 'O<sub>2</sub>', 'CO<sub>2</sub>', 'H<sub>2</sub>O'], t: ['CH₄', 'O₂', 'CO₂', 'H₂O'], n: ['Méthane', 'Dioxygène'], d: [4, 5], p: [0, 0], l: ['le méthane', 'le dioxygène'], v: 'est' },
      { a: [1, 2, 2, 1], e: ['Fe<sub>2</sub>O<sub>3</sub>', 'Al', 'Fe', 'Al<sub>2</sub>O<sub>3</sub>'], t: ['Fe₂O₃', 'Al', 'Fe', 'Al₂O₃'], n: ['Oxyde de fer', 'Aluminium'], d: [4, 10], p: [0, 0], l: ['l\u2019oxyde de fer', 'l\u2019aluminium'], v: 'est' }];
    var inA = $(root, '[data-in="a"]'), inB = $(root, '[data-in="b"]'), inX = $(root, '[data-in="x"]'), msg = $(root, '.nt-msg'), liv = $(root, '.av-live'), go = $(root, '[data-act="go"]'), R = RE[0], cnv, boucle, X = '<i>x</i>';
    function ini() { return [+inA.value, +inB.value, R.p[0], R.p[1]]; }
    function xm() { var n = ini(); return Math.min(n[0] / R.a[0], n[1] / R.a[1]); }
    function q(k, x) { var v = ini()[k] + (k < 2 ? -1 : 1) * R.a[k] * x; return Math.abs(v) < 1e-9 ? 0 : v; }
    function av() { return xm() * inX.value / 100; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, M = xm(), x = av(), n = ini(), my = Math.max.apply(null, n.concat([0, 1, 2, 3].map(function (k) { return q(k, M); }), 4)), mx = Math.max(1, M * 1.12), x0 = 40, w = W - x0 - (W < 560 ? 52 : 74), y0 = o.H - 42, h = y0 - 36, k, px = mx > 6 ? 2 : (mx > 2.4 ? 1 : 0.5), py = my > 16 ? 5 : (my > 7 ? 2 : 1), pris = []; fond(o);
      function PX(v) { return x0 + w * v / mx; } function PY(v) { return y0 - h * v / my; }
      reperes(ctx, x0, y0, w, h, mx, my, px, py, 'x (mol)', 'n (mol)');
      for (k = 0; k < 4; k++) {
        trait(ctx, PX(0), PY(n[k]), PX(M), PY(q(k, M)), COL[k], 1, [3, 4]); trait(ctx, PX(0), PY(n[k]), PX(x), PY(q(k, x)), COL[k], 1.7);
        var ye = PY(q(k, M)) - (q(k, M) ? 0 : 9), d = pris.filter(function (y) { return Math.abs(y - ye) < 13; }).length; pris.push(ye);
        if (R.t) { txt(ctx, R.t[k], PX(M) + 8 + 42 * d, ye, { align: 'left', size: 12, col: COL[k] }); } else { forme(ctx, k, PX(M) + 14 + 18 * d, ye, 5); }
      }
      trait(ctx, PX(x), y0, PX(x), y0 - h, SLATE, 1, x >= M ? [4, 4] : null);
      for (k = 0; k < 4; k++) { ctx.fillStyle = COL[k]; ctx.beginPath(); ctx.arc(PX(x), PY(q(k, x)), 3.2, 0, 7); ctx.fill(); }
    }
    function maj() {
      var x = av(), M = xm(), n = ini(), fin = x >= M - 1e-9, op = ['', '+', '⟶', '+'];
      $(root, '.lab-a').textContent = R.n[0]; $(root, '.lab-b').textContent = R.n[1]; $(root, '.out-a').textContent = n[0] + ' mol'; $(root, '.out-b').textContent = n[1] + ' mol'; $(root, '.out-x').textContent = fmt(x, 2) + ' mol';
      function lig(c, a, f) { return '<tr' + (c ? ' class="' + c + '"' : '') + '>' + a + [0, 1, 2, 3].map(function (k) { return '<td>' + f(k) + '</td>'; }).join('') + '</tr>'; }
      liv.innerHTML = '<div class="nt-scroll"><table class="av-t"><thead><tr><th>État</th><th>' + X + ' (mol)</th>' + R.e.map(function (e, k) { return '<th style="color:' + COL[k] + '">' + (op[k] ? '<i class="av-op">' + op[k] + '</i>' : '') + (R.a[k] > 1 || !R.t ? R.a[k] + '&nbsp;' : '') + e + '</th>'; }).join('') + '</tr></thead><tbody>' +
        lig('', '<th>initial</th><th>0</th>', function (k) { return lit(n[k]); }) +
        lig('', '<th>en cours</th><th>' + X + '</th>', function (k) { return (n[k] || k < 2 ? lit(n[k]) + (k < 2 ? ' \u2212 ' : ' + ') : '') + (R.a[k] > 1 ? R.a[k] + '\u202F' : '') + X; }) +
        lig('av-cur', '<th>' + (fin ? 'final' : 'maintenant') + '</th><th>' + lit(+x.toFixed(2)) + '</th>', function (k) { var v = q(k, x); return v === 0 && k < 2 && fin ? '<b class="av-nul">0</b>' : lit(+v.toFixed(2)); }) + '</tbody></table></div>';
      var qa = n[0] / R.a[0], qb = n[1] / R.a[1];
      msg.innerHTML = !M ? 'Il manque un réactif&nbsp;: rien ne se passe.' : (!fin ? 'Faites progresser la transformation. Les pointillés annoncent la suite.' :
        '<i>x</i><sub>max</sub> = ' + lit(M) + '&nbsp;mol. ' + (Math.abs(qa - qb) < 1e-9 ? 'Les deux réactifs s\u2019épuisent ensemble&nbsp;: le mélange est <b>stœchiométrique</b>.' : 'Le réactif limitant&nbsp;: <b>' + R.l[qa < qb ? 0 : 1] + '</b>. La droite correspondante atteint l\u2019axe la première.'));
      draw(cnv);
    }
    cnv = Canvas($(root, 'canvas'), function (W) { return W < 560 ? 270 : 300; }, function (o) { draw(o); });
    boucle = Loop(root, function (dt) { inX.value = Math.min(100, +inX.value + Math.max(1, dt * 40)); maj(); return +inX.value < 100; });
    go.addEventListener('click', function () { if (RM) { inX.value = 100; maj(); return; } inX.value = 0; maj(); boucle.kick(); });
    [inA, inB].forEach(function (i) { i.addEventListener('input', function () { boucle.stop(); inX.value = 0; maj(); }); }); inX.addEventListener('input', function () { boucle.stop(); maj(); });
    choix(root, 're', function (v) { boucle.stop(); R = RE[+v]; inA.value = R.d[0]; inB.value = R.d[1]; inX.value = 0; maj(); });
    maj();
  })();

  /* réactions des entraînements : coefficients, formules, quantités faciles */
  var EQ = [
    { a: [1, 3, 2], e: ['N2', 'H2', 'NH3'] }, { a: [2, 1, 2], e: ['H2', 'O2', 'H2O'] }, { a: [4, 3, 2], e: ['Al', 'O2', 'Al2O3'] },
    { a: [2, 1, 2], e: ['CO', 'O2', 'CO2'] }, { a: [2, 3, 2], e: ['Fe', 'Cl2', 'FeCl3'] }, { a: [1, 2, 1], e: ['C', 'H2', 'CH4'] }, { a: [3, 2, 1], e: ['Fe', 'O2', 'Fe3O4'] }];
  function c(k) { return k > 1 ? k + ' ' : ''; }
  function eq(r) { return '$\\ce{' + c(r.a[0]) + r.e[0] + ' + ' + c(r.a[1]) + r.e[1] + ' -> ' + c(r.a[2]) + r.e[2] + '}$'; }
  function ce(f) { return '$\\ce{' + f + '}$'; }

  /* =================== 3. Entraînement : remplir une case =================== */
  (function () {
    var root = document.getElementById('tr-tableau'); if (!root) { return; }
    Quiz(root, null, 5, function () {
      var L = shuffle(EQ.slice());
      function expr(n, sg, a) { return '$' + (n ? n + ' ' + sg + ' ' : (sg === '-' ? '-' : '')) + (a > 1 ? a + '\\,' : '') + 'x$'; }
      function reactif(r, k) {
        var a = r.a[k], n = pick([5, 6, 8, 10]), f = a > 1 ? expr(n, '-', 1) : expr(n, '-', 2);
        return [eq(r) + '<br>On part de ' + n + '&nbsp;mol de ' + ce(r.e[k]) + '. Que faut-il écrire dans sa colonne, à l\u2019avancement $x$&nbsp;?', [expr(n, '-', a), f, expr(n, '+', a), expr(0, '-', a)], ce(r.e[k]) + ' est un réactif, de coefficient ' + a + '&nbsp;: il en a disparu ' + expr(0, '+', a) + '.'];
      }
      function produit(r, n) {
        var a = r.a[2];
        return [eq(r) + '<br>Au départ, ' + (n ? 'il y a déjà ' + n + '&nbsp;mol de ' : 'il n\u2019y a pas de ') + ce(r.e[2]) + '. Que faut-il écrire dans sa colonne, à l\u2019avancement $x$&nbsp;?', [expr(n, '+', a), a > 1 ? expr(n, '+', 1) : expr(n, '+', 2), n ? expr(n, '-', a) : '$0$', n ? expr(0, '+', a) : '$1 - x$'], ce(r.e[2]) + ' est un produit, de coefficient ' + a + '&nbsp;: il s\u2019en est formé ' + expr(0, '+', a) + '.'];
      }
      function consomme(r) {
        var k = r.a[1] > 1 ? 1 : 0, a = r.a[k], x = pick([2, 4]), v = a * x;
        return [eq(r) + '<br>L\u2019avancement vaut ' + x + '&nbsp;mol. Quelle quantité de ' + ce(r.e[k]) + ' a disparu&nbsp;?', [v + '&nbsp;mol', x + '&nbsp;mol', (a + x === v ? v + 1 : a + x) + '&nbsp;mol', (x / 2 === a ? 1 : x / 2) + '&nbsp;mol'], 'La réaction a eu lieu ' + x + '&nbsp;mol de fois, et consomme ' + a + ' ' + ce(r.e[k]) + ' à chaque fois&nbsp;: $' + a + ' \\times ' + x + ' = ' + v + '$.'];
      }
      return shuffle([reactif(L[0], 0), reactif(L[1], 1), produit(L[2], 0), produit(L[3], pick([1, 2, 3])), consomme(L[4])]);
    });
  })();

  /* =================== 4. Diiode et thiosulfate =================== */
  (function () {
    var root = document.getElementById('lab-iode'); if (!root) { return; }
    var inN = $(root, '[data-in="n"]'), msg = $(root, '.nt-msg'), VU = {}, cnv, pred, N0 = 2;
    var P = [[0, 246, 250, 252], [.25, 253, 236, 170], [.7, 246, 190, 80], [1.3, 214, 122, 40], [2, 160, 70, 24]];
    function teinte(u) { var i = 0; while (i < 3 && u > P[i + 1][0]) { i++; } var f = Math.min(1, (u - P[i][0]) / (P[i + 1][0] - P[i][0])); return 'rgb(' + [1, 2, 3].map(function (j) { return Math.round(P[i][j] + f * (P[i + 1][j] - P[i][j])); }).join(',') + ')'; }
    function etat(n) { var x = Math.min(N0, n / 2); return { x: x, i2: N0 - x, s: n - 2 * x, i: 2 * x }; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, pt = W < 560, n = +inN.value, e = etat(n), xb = pt ? W / 2 - 48 : 34, yb = pt ? 128 : 220, wb = 96, hb = 96, lv = 40 + 3.2 * n; fond(o);
      ctx.fillStyle = teinte(e.i2); ctx.fillRect(xb, yb - lv, wb, lv); trait(ctx, xb, yb - lv, xb + wb, yb - lv, '#94A3B8', .8);
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(xb - 6, yb - hb - 4); ctx.lineTo(xb, yb - hb + 3); ctx.lineTo(xb, yb); ctx.lineTo(xb + wb, yb); ctx.lineTo(xb + wb, yb - hb); ctx.stroke();
      txt(ctx, 'état final', xb + wb / 2, yb + 15, { size: 12, col: SLATE }); if (!pt) { txt(ctx, e.i2 > 0 ? 'il reste du diiode' : 'plus de diiode', xb + wb / 2, yb - hb - 22, { size: 12.5, col: e.i2 > 0 ? '#9A4B12' : SLATE }); }
      var x0 = pt ? 34 : 206, w = W - x0 - (pt ? 26 : 34), y0 = o.H - 42, h = pt ? 166 : y0 - 36;
      reperes(ctx, x0, y0, w, h, 8, 5, pt ? 2 : 1, 1, 'thiosulfate introduit (mmol)', 'n finale (mmol)');
      Object.keys(VU).forEach(function (v) { var q = etat(+v), X = x0 + w * v / 8; croix(ctx, X, y0 - h * q.i2 / 5, '#B45309'); croix(ctx, X, y0 - h * q.i / 5, COL[3]); croix(ctx, X, y0 - h * q.s / 5, COL[1]); });
      var X = x0 + w * n / 8; trait(ctx, X, y0, X, y0 - h, SLATE, 1, [3, 4]);
      [['I₂', '#B45309', e.i2], ['I⁻', COL[3], e.i], ['S₂O₃²⁻', COL[1], e.s]].forEach(function (g, i) { ctx.fillStyle = g[1]; ctx.beginPath(); ctx.arc(X, y0 - h * g[2] / 5, 3.4, 0, 7); ctx.fill(); txt(ctx, g[0], x0 + w - (pt ? 96 : 108) + [0, 32, 78][i], y0 - h - 12, { size: 12.5, col: g[1] }); });
    }
    function maj() {
      var n = +inN.value, e = etat(n); if (!pred || pred.choix >= 0) { VU[n] = 1; }
      $(root, '.out-n').textContent = fmt(n, 1) + ' mmol'; $(root, '.out-x').textContent = fmt(e.x, 2) + ' mmol'; $(root, '.out-l').textContent = n === 4 ? 'les deux réactifs' : (n < 4 ? 'thiosulfate' : 'diiode');
      msg.innerHTML = n === 0 ? 'Augmentez peu à peu la quantité de thiosulfate, et suivez la couleur.' : (n < 4 ? 'Le thiosulfate est entièrement consommé. Il reste ' + fmt(e.i2, 2) + '&nbsp;mmol de diiode&nbsp;: la solution est encore colorée.' : (n === 4 ? 'Les deux réactifs disparaissent ensemble&nbsp;: 2,0&nbsp;÷&nbsp;1 = 4,0&nbsp;÷&nbsp;2. La couleur vient de disparaître.' : 'La solution est incolore, et la quantité d\u2019ions iodure formés ne change plus&nbsp;: le thiosulfate est en excès.'));
      if (n >= 4) { pred.montrer(); } draw(cnv);
    }
    pred = Prediction(root, $(root, 'canvas'), 'à partir de quelle quantité de thiosulfate la solution devient-elle incolore&nbsp;?', ['1,0 mmol', '2,0 mmol', '4,0 mmol'], 2);
    cnv = Canvas($(root, 'canvas'), function (W) { return W < 560 ? 410 : 270; }, draw);
    inN.addEventListener('input', maj); maj();
  })();

  /* =================== 5. Entraînement : état final =================== */
  (function () {
    var root = document.getElementById('tr-xmax'); if (!root) { return; }
    var qEl = $(root, '.nt-tr-q'), inp = $(root, '#trx-x'), gE = $(root, '.out-g'), bt = $(root, '[data-act="check"]'), Q = [], P = null;
    function lot(r, stoe) {   /* quantités initiales donnant un avancement maximal simple ; k : indice du réactif limitant */
      var x = pick([0.5, 1, 1.5, 2, 3]), k = pick([0, 1]), n = [r.a[0] * x, r.a[1] * x]; if (!stoe) { n[1 - k] += r.a[1 - k] * pick([0.5, 1]); } return { x: x, k: k, n: n };
    }
    function don(r, d) { return eq(r) + '<br>On mélange ' + lit(d.n[0]) + '&nbsp;mol de ' + ce(r.e[0]) + ' et ' + lit(d.n[1]) + '&nbsp;mol de ' + ce(r.e[1]) + '. '; }
    function quot(r, d, i) { return '\\dfrac{' + m(d.n[i]) + '}{' + r.a[i] + '} = ' + m(d.n[i] / r.a[i]); }
    var GEN = [
      function (r) { var d = lot(r); return { q: don(r, d) + 'Que vaut l\u2019avancement maximal&nbsp;?', g: '$x_\\text{max}$', r: d.x, c: '$' + quot(r, d, 0) + '$ et $' + quot(r, d, 1) + '$&nbsp;: on garde la plus petite valeur. Le réactif limitant est ' + ce(r.e[d.k]) + '.' }; },
      function (r) { var d = lot(r), j = 1 - d.k; return { q: don(r, d) + 'La transformation est totale. Quelle quantité de ' + ce(r.e[j]) + ' reste-t-il&nbsp;?', g: '$n$', r: d.n[j] - r.a[j] * d.x, c: '$x_\\text{max} = \\pu{' + lit(d.x) + ' mol}$, et il reste $' + m(d.n[j]) + ' - ' + (r.a[j] > 1 ? r.a[j] + ' \\times ' : '') + m(d.x) + '$.' }; },
      function (r) { var d = lot(r); return { q: don(r, d) + 'La transformation est totale. Quelle quantité de ' + ce(r.e[2]) + ' obtient-on&nbsp;?', g: '$n$', r: r.a[2] * d.x, c: '$x_\\text{max} = \\pu{' + lit(d.x) + ' mol}$, et il se forme ' + (r.a[2] > 1 ? '$' + r.a[2] + '\\,x_\\text{max}$' : '$x_\\text{max}$') + '.' }; },
      function (r) { var n = r.a[0] * pick([2, 3]), v = n * r.a[1] / r.a[0]; return { q: eq(r) + '<br>Quelle quantité de ' + ce(r.e[1]) + ' faut-il ajouter à ' + lit(n) + '&nbsp;mol de ' + ce(r.e[0]) + ' pour que le mélange soit stœchiométrique&nbsp;?', g: '$n$', r: v, c: '$\\dfrac{' + m(n) + '}{' + r.a[0] + '} = \\dfrac{n}{' + r.a[1] + '}$, donc $n = ' + m(v) + '$.' }; },
      function (r) { var x = pick([0.2, 0.4, 0.6]), f = r.a[2] * x; return { q: eq(r) + '<br>Au départ, il n\u2019y a pas de ' + ce(r.e[2]) + '. À l\u2019état final, on en mesure ' + lit(f) + '&nbsp;mol. Que vaut l\u2019avancement final&nbsp;?', g: '$x_\\text{f}$', r: x, c: '$n = ' + (r.a[2] > 1 ? r.a[2] + '\\,' : '') + 'x_\\text{f}$, donc $x_\\text{f} = ' + (r.a[2] > 1 ? '\\dfrac{' + m(f) + '}{' + r.a[2] + '}' : m(f)) + '$.' }; }
    ];
    var S = Serie(root, 5, {
      init: function () { var L = shuffle(EQ.slice()); Q = shuffle(GEN.map(function (g, i) { return g(L[i]); })); },
      show: function (i) { P = Q[i]; qEl.innerHTML = P.q; gE.innerHTML = P.g; inp.value = ''; bt.disabled = false; typeset(qEl); typeset(gE); },
      bilan: function (g, t0) { qEl.innerHTML = '<span class="nt-big-score">' + g + '&nbsp;/&nbsp;5</span><br>' + t0; }
    });
    function verif() { if (S.answered || S.fini) { return; } var x = num(inp.value); if (isNaN(x)) { S.say('Entrez une valeur numérique, par exemple 2,5.'); return; } bt.disabled = true; S.answer(Math.abs(x - P.r) <= 0.011 * Math.max(P.r, 0.1), P.c + ' Réponse&nbsp;: <b>' + lit(P.r) + '&nbsp;mol</b>.', null); }
    bt.addEventListener('click', verif); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { verif(); } });
    S.start();
  })();

  /* =================== 6. Quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['L\u2019avancement d\u2019une réaction s\u2019exprime en…', ['moles', 'moles par litre', 'pourcentage'], 'C\u2019est un nombre de fois, compté par moles.'],
      ['À l\u2019état initial, l\u2019avancement vaut…', ['0', '1&nbsp;mol', 'la quantité du réactif limitant'], 'La réaction n\u2019a pas encore eu lieu, même si un produit est déjà présent.'],
      ['$\\ce{2 H2 + O2 -> 2 H2O}$<br>On mélange 1&nbsp;mol de $\\ce{H2}$ et 1&nbsp;mol de $\\ce{O2}$. Que reste-t-il&nbsp;?', ['0,5&nbsp;mol de $\\ce{O2}$', '0,5&nbsp;mol de $\\ce{H2}$', 'aucun réactif'], '$\\ce{H2}$ est limitant, avec $x_\\text{max} = \\pu{0,5 mol}$. Il reste $1 - 0{,}5 = \\pu{0,5 mol}$ de $\\ce{O2}$.'],
      ['Le réactif limitant est celui…', ['qui s\u2019épuise le premier', 'dont la masse est la plus petite', 'dont la quantité initiale est la plus petite'], 'Il faut tenir compte des coefficients&nbsp;: on compare les quotients $\\dfrac{n_\\text{i}}{a}$.'],
      ['$\\ce{N2 + 3 H2 -> 2 NH3}$<br>Quel mélange est stœchiométrique&nbsp;?', ['2&nbsp;mol de $\\ce{N2}$ et 6&nbsp;mol de $\\ce{H2}$', '3&nbsp;mol de $\\ce{N2}$ et 1&nbsp;mol de $\\ce{H2}$', '2&nbsp;mol de $\\ce{N2}$ et 2&nbsp;mol de $\\ce{H2}$'], '$\\dfrac{2}{1} = \\dfrac{6}{3}$&nbsp;: les deux réactifs s\u2019épuisent en même temps.'],
      ['Sur le graphe des quantités en fonction de $x$, la droite d\u2019un produit de coefficient 3 a pour coefficient directeur…', ['3', '−3', '1/3'], 'Il se forme 3&nbsp;mol de ce produit quand $x$ augmente de 1&nbsp;mol.'],
      ['Une transformation est totale si…', ['le réactif limitant a entièrement disparu', 'tous les réactifs ont disparu', 'la masse totale est conservée'], 'Le réactif en excès, lui, est encore présent. La masse se conserve dans toutes les transformations chimiques.'],
      ['À l\u2019état final, il reste de tous les réactifs. Alors…', ['$x_\\text{f} \\lt x_\\text{max}$', '$x_\\text{f} = x_\\text{max}$', '$x_\\text{f} \\gt x_\\text{max}$'], 'La transformation n\u2019est pas totale.'],
      ['On ajoute un excès du réactif déjà en excès. L\u2019avancement maximal…', ['ne change pas', 'augmente', 'diminue'], 'Il est fixé par le réactif limitant.'],
      ['Un produit est déjà présent à l\u2019état initial. L\u2019avancement maximal…', ['est le même', 'est plus petit', 'est plus grand'], 'Seuls les réactifs fixent $x_\\text{max}$. En revanche, la quantité finale de ce produit est plus grande.'],
      ['$\\ce{4 Al + 3 O2 -> 2 Al2O3}$<br>L\u2019avancement vaut 0,5&nbsp;mol. Combien d\u2019aluminium a disparu&nbsp;?', ['2&nbsp;mol', '0,5&nbsp;mol', '4&nbsp;mol'], '$4\\,x = 4 \\times 0{,}5 = \\pu{2 mol}$.'],
      ['Pour trouver le réactif limitant à partir de deux masses, il faut d\u2019abord…', ['calculer les quantités de matière', 'comparer les masses', 'additionner les masses'], 'Les coefficients de l\u2019équation relient des quantités de matière, pas des masses.'],
      ['En Python, quelle instruction calcule l\u2019avancement maximal&nbsp;?', ['<code>min(nA / aA, nB / aB)</code>', '<code>max(nA / aA, nB / aB)</code>', '<code>min(nA, nB)</code>'], 'C\u2019est le plus petit des deux quotients.'],
      ['Des ions thiosulfate sont ajoutés à une solution de diiode, qui devient incolore. Le réactif limitant&nbsp;?', ['le diiode, ou les deux', 'les ions thiosulfate seulement', 'on ne peut rien dire'], 'Il n\u2019y a plus de diiode, la seule espèce colorée&nbsp;: il est limitant. Les ions thiosulfate peuvent l\u2019être aussi, si le mélange est stœchiométrique.']
    ], 8);
  })();

})();
</script>
