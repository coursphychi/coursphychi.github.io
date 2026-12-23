+++
title = "Titrage"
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
/* animations de titrage */
:root { --ti-a: #8A5E00; --ti-b: #A31B63; }
.ti-a { color: var(--ti-a) !important; } .ti-b { color: var(--ti-b) !important; }
.ti-w { text-align: center; } .ti-w .nt-predi-res { text-align: left; }
.ti-w .nb, .nt-msg .nb { white-space: nowrap; } .ti-w :is(sub, sup), .nt-msg :is(sub, sup) { font-size: 0.68em; line-height: 0; }
.ti-svg { display: block; width: 100%; height: auto; font-family: system-ui, sans-serif; }
.ti-rang { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.6em; margin: 0.8em 0 0.4em; }
.ti-rang .nt-btn { min-width: 3em; }
.ti-seg { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 0.4em 0 1em; }
.ti-seg button { padding: 0.32em 0.85em; border: 1px solid var(--line); border-radius: 999px; background: #fff; color: var(--ink); font: inherit; font-size: 0.92em; cursor: pointer; }
.ti-seg button.on { background: var(--blue); border-color: var(--blue); color: #fff; }
.ti-deux { display: grid; grid-template-columns: minmax(0, 320px) minmax(0, 1fr); gap: 0.6em 1.6em; align-items: center; }
.ti-lu { font-size: 1.15em; font-variant-numeric: tabular-nums; } .ti-pan .nt-msg { min-height: 7.4em; }
.ti-cal { display: inline-block; text-align: left; line-height: 1.75; }
.ti-leg { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.1em 1.4em; margin: 0 0 0.5em !important; } .ti-leg i { display: inline-block; width: 1.1em; height: 0.24em; margin-right: 0.4em; border-radius: 2px; vertical-align: 0.28em; }
.ti-cur { display: inline-flex; align-items: center; gap: 0.8em; } .ti-cur > span { min-width: 6.4em; text-align: right; font-variant-numeric: tabular-nums; } .ti-cur input { width: 210px; max-width: 46vw; }
.ti-num { margin: 0.3em 0; padding: 0; list-style: none; counter-reset: pas; } .ti-num li { position: relative; margin: 0.4em 0; padding-left: 1.7em; counter-increment: pas; } .ti-num li::before { content: counter(pas) '.'; position: absolute; left: 0.3em; font-weight: 700; }
.ti-somme { border: 0 !important; width: auto !important; margin: 0.6em auto !important; border-collapse: collapse !important; background: none !important; } .ti-somme :is(td, tr) { border: 0 !important; background: none !important; } .ti-somme td { padding: 0.35em 0.9em !important; text-align: center !important; white-space: nowrap; } .ti-somme .tot td { border-top: 1.2px solid #64748B !important; }
.nt-btn mjx-container { pointer-events: none; }
@media (max-width: 620px) { .ti-deux { grid-template-columns: minmax(0, 1fr); } .ti-deux .ti-svg { max-width: 300px; margin: 0 auto; } .ti-pan .nt-msg { min-height: 5em; } .ti-long { font-size: 0.86em; } .ti-somme { font-size: 0.74em !important; } .ti-somme td { padding: 0.25em 0.3em !important; } .ti-somme mjx-container { overflow: visible !important; } }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Une ampoule de complément alimentaire est censée contenir 80&nbsp;mg de fer. Comment le vérifier&nbsp;? Les ions fer sont trop petits pour être vus, et trop nombreux pour être comptés. Mais on peut leur envoyer un réactif violet, qu'ils font disparaître tant qu'il en reste.</p>

## Compter grâce à une réaction {.nt-h2}

### Le premier qui reste seul {.nt-h3}

<p>Un sac opaque contient des vis. On y glisse des écrous, un par un, et chacun se fixe sur une vis. Le premier écrou qui reste libre annonce qu'il n'y a plus de vis disponible&nbsp;: il suffit d'avoir compté les écrous.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 190" role="img" aria-label="Un sac opaque plein de vis ; on y glisse des écrous un par un ; le premier écrou qui reste libre signale que toutes les vis sont prises" font-family="system-ui, sans-serif"><path d="M40 60Q70 72 118 60Q150 110 138 160Q134 176 118 176H42Q26 176 22 160Q10 110 40 60Z" fill="#E2E8F0" stroke="#64748B" stroke-width="1.3"/><path d="M40 60Q34 44 46 40Q80 50 112 40Q124 44 118 60Q80 72 40 60Z" fill="#E2E8F0" stroke="#64748B" stroke-width="1.3"/><text x="80" y="132" font-size="46" fill="#475569" text-anchor="middle" font-weight="600">?</text><text x="80" y="24" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">combien de vis ?</text><path d="M160 118L203.3 118.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/><path d="M210 118L201.6 122.2L201.6 113.8Z" fill="#94A3B8"/><g transform="translate(250 104) scale(1)"><rect x="-4" y="-2" width="8" height="30" rx="2" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><rect x="-12" y="-12" width="24" height="11" rx="3" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><path d="M-4 6L4 9M-4 12L4 15M-4 18L4 21" stroke="#B7791F" stroke-width="0.66"/></g><g opacity="1"><polygon points="262.0,124.0 256.0,134.4 244.0,134.4 238.0,124.0 244.0,113.6 256.0,113.6" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><circle cx="250" cy="124" r="5.0" fill="#fff" stroke="#C2257A" stroke-width="1.1"/></g><g transform="translate(298 104) scale(1)"><rect x="-4" y="-2" width="8" height="30" rx="2" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><rect x="-12" y="-12" width="24" height="11" rx="3" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><path d="M-4 6L4 9M-4 12L4 15M-4 18L4 21" stroke="#B7791F" stroke-width="0.66"/></g><g opacity="1"><polygon points="310.0,124.0 304.0,134.4 292.0,134.4 286.0,124.0 292.0,113.6 304.0,113.6" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><circle cx="298" cy="124" r="5.0" fill="#fff" stroke="#C2257A" stroke-width="1.1"/></g><g transform="translate(346 104) scale(1)"><rect x="-4" y="-2" width="8" height="30" rx="2" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><rect x="-12" y="-12" width="24" height="11" rx="3" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><path d="M-4 6L4 9M-4 12L4 15M-4 18L4 21" stroke="#B7791F" stroke-width="0.66"/></g><g opacity="1"><polygon points="358.0,124.0 352.0,134.4 340.0,134.4 334.0,124.0 340.0,113.6 352.0,113.6" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><circle cx="346" cy="124" r="5.0" fill="#fff" stroke="#C2257A" stroke-width="1.1"/></g><g transform="translate(394 104) scale(1)"><rect x="-4" y="-2" width="8" height="30" rx="2" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><rect x="-12" y="-12" width="24" height="11" rx="3" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><path d="M-4 6L4 9M-4 12L4 15M-4 18L4 21" stroke="#B7791F" stroke-width="0.66"/></g><g opacity="1"><polygon points="406.0,124.0 400.0,134.4 388.0,134.4 382.0,124.0 388.0,113.6 400.0,113.6" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><circle cx="394" cy="124" r="5.0" fill="#fff" stroke="#C2257A" stroke-width="1.1"/></g><g transform="translate(442 104) scale(1)"><rect x="-4" y="-2" width="8" height="30" rx="2" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><rect x="-12" y="-12" width="24" height="11" rx="3" fill="#FEF0C7" stroke="#B7791F" stroke-width="0.8800000000000001"/><path d="M-4 6L4 9M-4 12L4 15M-4 18L4 21" stroke="#B7791F" stroke-width="0.66"/></g><g opacity="1"><polygon points="454.0,124.0 448.0,134.4 436.0,134.4 430.0,124.0 436.0,113.6 448.0,113.6" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><circle cx="442" cy="124" r="5.0" fill="#fff" stroke="#C2257A" stroke-width="1.1"/></g><g opacity="1"><polygon points="528.0,112.0 520.0,125.9 504.0,125.9 496.0,112.0 504.0,98.1 520.0,98.1" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><circle cx="512" cy="112" r="6.7" fill="#fff" stroke="#C2257A" stroke-width="1.1"/></g><text x="346" y="176" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">5 écrous trouvent leur vis</text><text x="512" y="152" font-size="15" fill="#C2257A" text-anchor="middle" font-weight="600">seul</text></svg>

<p>Les ions fer&nbsp;II $\ce{Fe^2+}$, presque incolores, sont les vis. Les ions permanganate $\ce{MnO4-}$, violets, seront les écrous. Ils réagissent ensemble selon&nbsp;:</p>
<div class="nt-scroll"><p class="nt-center ti-long">$\ce{MnO4- + 5 Fe^2+ + 8 H+ -> Mn^2+ + 5 Fe^3+ + 4 H2O}$</p></div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 150" role="img" aria-label="Un ion permanganate réagit avec cinq ions fer II et donne un ion manganèse II et cinq ions fer III" font-family="system-ui, sans-serif"><g><circle cx="46" cy="72" r="26" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="46" y="79.5" font-size="14.0" fill="#A31B63" text-anchor="middle" font-weight="400">MnO₄⁻</text></g><text x="92" y="80" font-size="26" fill="#64748B" text-anchor="middle" font-weight="400">+</text><g><circle cx="132" cy="48" r="19" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="132" y="53.5" font-size="12.9" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="176" cy="48" r="19" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="176" y="53.5" font-size="12.9" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="220" cy="48" r="19" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="220" y="53.5" font-size="12.9" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="154" cy="96" r="19" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="154" y="101.5" font-size="12.9" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="198" cy="96" r="19" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="198" y="101.5" font-size="12.9" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><path d="M252 72L299.3 72.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/><path d="M306 72L297.6 76.2L297.6 67.8Z" fill="#94A3B8"/><g><circle cx="344" cy="72" r="24" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="344" y="79.0" font-size="16.3" fill="#17609F" text-anchor="middle" font-weight="400">Mn²⁺</text></g><text x="388" y="80" font-size="26" fill="#64748B" text-anchor="middle" font-weight="400">+</text><g><circle cx="428" cy="48" r="19" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="428" y="53.5" font-size="12.9" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="472" cy="48" r="19" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="472" y="53.5" font-size="12.9" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="516" cy="48" r="19" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="516" y="53.5" font-size="12.9" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="450" cy="96" r="19" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="450" y="101.5" font-size="12.9" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="494" cy="96" r="19" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="494" y="101.5" font-size="12.9" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><text x="46" y="134" font-size="15" fill="#C2257A" text-anchor="middle" font-weight="600">violet</text><text x="430" y="140" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">incolores</text></svg>

<p>Un ion permanganate prend donc cinq ions $\ce{Fe^2+}$ à la fois, et la couleur violette disparaît avec lui.</p>

<div class="nt-lab" id="lab-compte">
<p class="nt-tag"><i class="fa-solid fa-magnifying-glass"></i>Animation</p>
<p class="nt-lab-title">Des ions que l'on ne voit pas</p>
<div class="ti-w"></div>
</div>

### Titré, titrant, équivalence {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>Un <span class="imp nt-hole">titrage</span> détermine la quantité de matière d'une espèce en la faisant <b>réagir</b> avec une autre, apportée peu à peu en quantité connue.</li>
<li>Le <b class="ti-a">réactif titré</b> est l'espèce dont on cherche la quantité.</li>
<li>Le <b class="ti-b">réactif titrant</b> est l'espèce que l'on ajoute.</li>
</ul>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<span class="imp nt-hole">équivalence</span> est l'état du mélange où les deux réactifs ont été introduits dans les <b>proportions stœchiométriques</b>. Ils sont alors tous deux <span class="imp nt-hole">épuisés</span>.</p>
</div>

<p>L'espèce titrée est consommée&nbsp;: le titrage est une méthode de dosage <b>destructive</b>. Le dosage par <a href="../spectro">spectrophotométrie</a>, lui, laisse l'échantillon intact.</p>

### Une réaction de confiance {.nt-h3}

<p>La réaction qui sert à compter s'appelle la <b>réaction support</b> du titrage. En première, c'est une <a href="../oxydo">réaction d'oxydo-réduction</a>. Toutes ne conviennent pas.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 620 226" role="img" aria-label="Trois réactions inutilisables : non totale, il reste des deux réactifs ; lente, il faudrait attendre à chaque goutte ; non unique, une autre espèce consomme du titrant" font-family="system-ui, sans-serif"><rect x="12" y="8" width="188" height="210" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="106" y="36" font-size="18" fill="#E11D48" text-anchor="middle" font-weight="600">pas totale</text><text x="106" y="206" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">il reste de tout</text><path d="M51 96.0H161V172Q161 180 153 180H59Q51 180 51 172Z" fill="#EDF4F8" fill-opacity="1"/><path d="M45 68H51V172Q51 180 59 180H153Q161 180 161 172V68H167" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><rect x="216" y="8" width="188" height="210" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="310" y="36" font-size="18" fill="#E11D48" text-anchor="middle" font-weight="600">lente</text><text x="310" y="206" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">attendre à chaque goutte</text><path d="M255 96.0H365V172Q365 180 357 180H263Q255 180 255 172Z" fill="#EDF4F8" fill-opacity="1"/><path d="M249 68H255V172Q255 180 263 180H357Q365 180 365 172V68H371" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><rect x="420" y="8" width="188" height="210" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="514" y="36" font-size="18" fill="#E11D48" text-anchor="middle" font-weight="600">pas unique</text><text x="514" y="206" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="400">un autre réactif se sert</text><path d="M459 96.0H569V172Q569 180 561 180H467Q459 180 459 172Z" fill="#EDF4F8" fill-opacity="1"/><path d="M453 68H459V172Q459 180 467 180H561Q569 180 569 172V68H575" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><g><circle cx="72" cy="122" r="14" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="72" y="126.1" font-size="10.6" fill="#8A5E00" text-anchor="middle" font-weight="400">A</text></g><g><circle cx="104" cy="154" r="14" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="104" y="158.1" font-size="10.6" fill="#8A5E00" text-anchor="middle" font-weight="400">A</text></g><g><circle cx="136" cy="124" r="14" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="136" y="128.1" font-size="10.6" fill="#A31B63" text-anchor="middle" font-weight="400">B</text></g><g><circle cx="70" cy="158" r="14" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="70" y="162.1" font-size="10.6" fill="#A31B63" text-anchor="middle" font-weight="400">B</text></g><g><circle cx="138" cy="160" r="14" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="138" y="164.1" font-size="10.6" fill="#17609F" text-anchor="middle" font-weight="400">P</text></g><g><circle cx="278" cy="150" r="14" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="278" y="154.1" font-size="10.6" fill="#8A5E00" text-anchor="middle" font-weight="400">A</text></g><g><circle cx="342" cy="130" r="14" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="342" y="134.1" font-size="10.6" fill="#A31B63" text-anchor="middle" font-weight="400">B</text></g><circle cx="310" cy="78" r="22" fill="#fff" stroke="#B7791F" stroke-width="1.3"/><path d="M310 78V64M310 78L319 84" stroke="#17242b" stroke-width="1.6" stroke-linecap="round"/><g><circle cx="476" cy="124" r="14" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="476" y="128.1" font-size="10.6" fill="#8A5E00" text-anchor="middle" font-weight="400">A</text></g><g><circle cx="478" cy="158" r="14" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="478" y="162.1" font-size="10.6" fill="#8A5E00" text-anchor="middle" font-weight="400">A</text></g><g><circle cx="514" cy="140" r="14" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="514" y="144.1" font-size="10.6" fill="#A31B63" text-anchor="middle" font-weight="400">B</text></g><g><circle cx="550" cy="140" r="14" fill="#E2E8F0" stroke="#64748B" stroke-width="1.1"/><text x="550" y="144.1" font-size="10.6" fill="#475569" text-anchor="middle" font-weight="400">C</text></g><path d="M526 122Q532 112 538 122" fill="none" stroke="#E11D48" stroke-width="1.3" stroke-linecap="round"/></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La réaction support d'un titrage doit être&nbsp;:</p>
<ul class="nt-facts">
<li><span class="imp nt-hole">totale</span>&nbsp;: tant qu'il reste du réactif titré, le réactif titrant versé disparaît entièrement&nbsp;;</li>
<li><span class="imp nt-hole">rapide</span>&nbsp;: la couleur observée après chaque goutte est la bonne&nbsp;;</li>
<li><span class="imp nt-hole">unique</span>&nbsp;: le réactif titrant ne réagit qu'avec le réactif titré.</li>
</ul>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Et l'alcool du vin&nbsp;?</p>
<p>L'éthanol réagit avec les ions permanganate. La transformation est totale, mais elle dure une demi-heure à $\pu{60 °C}$. Peut-elle servir de réaction support&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Non, mais on peut contourner la difficulté</span></summary>
<div class="nt-d-body">
<p>Il faudrait attendre une demi-heure après chaque goutte. On procède autrement&nbsp;: on verse d'un coup un <b>excès connu</b> d'ions permanganate, et on laisse tout l'éthanol réagir. On titre ensuite les ions permanganate <b>restants</b> par des ions $\ce{Fe^2+}$, dont la réaction est rapide. La différence donne ce que l'éthanol a consommé.</p>
</div>
</details>

## L'expérience {.nt-h2}

### Le montage {.nt-h3}

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 470" role="img" aria-label="Montage de titrage : une burette graduée contenant la solution titrante, au-dessus d’un erlenmeyer contenant la solution titrée, posé sur un agitateur magnétique" font-family="system-ui, sans-serif"><path d="M96 446V62" stroke="#94A3B8" stroke-width="3.3800000000000003" stroke-linecap="round"/><path d="M60 450H330" stroke="#94A3B8" stroke-width="3.9000000000000004" stroke-linecap="round"/><path d="M96 170H206" stroke="#94A3B8" stroke-width="2.3400000000000003"/><rect x="84" y="160" width="24" height="20" rx="4" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.1"/><rect x="194" y="160" width="42" height="20" rx="5" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.1"/><path d="M203 44H227V262H203Z" fill="#B0308A" fill-opacity=".85"/><path d="M211 262h8v26h-8z" fill="#B0308A" fill-opacity=".85"/><path d="M203 14V260Q203 266 211 268V292L215 302L219 292V268Q227 266 227 260V14" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M203 30.0h12" stroke="#94A3B8" stroke-width="0.8800000000000001"/><path d="M203 41.4h7" stroke="#94A3B8" stroke-width="0.8800000000000001"/><path d="M203 52.8h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 64.2h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 75.6h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 87.0h12" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 98.4h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 109.8h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 121.2h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 132.6h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 144.0h12" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 155.4h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 166.8h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 178.2h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 189.6h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 201.0h12" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 212.4h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 223.8h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 235.2h7" stroke="#fff" stroke-width="0.8800000000000001"/><path d="M203 246.6h7" stroke="#fff" stroke-width="0.8800000000000001"/><rect x="196" y="274" width="38" height="10" rx="4" fill="#E11D48"/><g transform="translate(215 408) scale(1.15)"><path d="M-31 -34H31L45 -9Q48 0 38 0H-38Q-48 0 -45 -9Z" fill="#EDF4F8" fill-opacity="1"/><path d="M-14 -84V-64L-45 -9Q-49 0 -38 0H38Q49 0 45 -9L14 -64V-84M-19 -84H-9M9 -84H19" fill="none" stroke="#94A3B8" stroke-width="1.13" stroke-linejoin="round" stroke-linecap="round"/></g><rect x="198" y="396" width="34" height="8" rx="4" fill="#64748B"/><rect x="150" y="411" width="130" height="33" rx="6" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.1"/><circle cx="178" cy="428" r="7" fill="#64748B"/><circle cx="250" cy="428" r="7" fill="#64748B"/><path d="M229 34L336 33" stroke="#64748B" stroke-width="1"/><text x="344" y="38" font-size="17" fill="#1E293B" text-anchor="start" font-weight="400">burette graduée</text><path d="M222 120L336 107" stroke="#64748B" stroke-width="1"/><text x="344" y="112" font-size="17" fill="#C2257A" text-anchor="start" font-weight="600">solution titrante</text><text x="344" y="133" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">concentration connue</text><path d="M236 279L336 227" stroke="#64748B" stroke-width="1"/><text x="344" y="232" font-size="17" fill="#1E293B" text-anchor="start" font-weight="400">robinet</text><path d="M244 384L336 325" stroke="#64748B" stroke-width="1"/><text x="344" y="330" font-size="17" fill="#B7791F" text-anchor="start" font-weight="600">solution titrée</text><text x="344" y="351" font-size="14" fill="#64748B" text-anchor="start" font-weight="400">volume connu</text><path d="M233 400L336 387" stroke="#64748B" stroke-width="1"/><text x="344" y="392" font-size="17" fill="#1E293B" text-anchor="start" font-weight="400">barreau aimanté</text><path d="M282 428L336 431" stroke="#64748B" stroke-width="1"/><text x="344" y="436" font-size="17" fill="#1E293B" text-anchor="start" font-weight="400">agitateur magnétique</text></svg>

<p>Deux grandeurs doivent être connues avec précision&nbsp;: la <b>concentration</b> $\textcolor{#A31B63}{C_\text{B}}$ de la solution titrante et le <b>volume</b> $\textcolor{#8A5E00}{V_\text{A}}$ de solution titrée, prélevé à la pipette jaugée. C'est la <b>prise d'essai</b>.</p>

### Le protocole {.nt-h3}

<ol class="nt-steps">
<li><p>Rincer la burette avec la solution titrante, la remplir, puis ajuster le niveau au zéro. Vérifier qu'aucune bulle ne reste sous le robinet.</p></li>
<li><p>Prélever la prise d'essai à la pipette jaugée et la verser dans un erlenmeyer. Lancer l'agitation.</p></li>
<li><p>Premier titrage, <b>rapide</b>&nbsp;: verser millilitre par millilitre pour encadrer l'équivalence.</p></li>
<li><p>Second titrage, <b>précis</b>&nbsp;: verser vite jusqu'à un ou deux millilitres avant, puis <b>goutte à goutte</b>, jusqu'au changement de couleur.</p></li>
<li><p>Lire sur la burette le volume versé à l'équivalence, $\textcolor{#A31B63}{V_\text{E}}$.</p></li>
</ol>

<div class="nt-lab" id="lab-burette">
<p class="nt-tag"><i class="fa-solid fa-flask"></i>Animation</p>
<p class="nt-lab-title">À la burette</p>
<div class="ti-w"></div>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Une erreur, quel effet&nbsp;?</p>
<p>Le volume $V_\text{E}$ sera-t-il trop grand, trop petit ou inchangé&nbsp;?</p>
<ol class="ti-num">
<li>On ajoute $\pu{20 mL}$ d'eau distillée dans l'erlenmeyer.</li>
<li>On a rincé l'erlenmeyer avec la solution à titrer.</li>
<li>On a rincé la burette à l'eau distillée seulement.</li>
<li>Une bulle d'air, sous le robinet, s'échappe pendant le titrage.</li>
</ol>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Inchangé, puis trois fois trop grand</span></summary>
<div class="nt-d-body">
<ol class="ti-num">
<li><b>Inchangé.</b> L'eau dilue la solution, mais n'apporte ni ne retire aucun ion $\ce{Fe^2+}$. Or c'est leur <b>nombre</b> qui compte.</li>
<li><b>Trop grand.</b> Les gouttes restées sur les parois ajoutent des ions $\ce{Fe^2+}$ à ceux de la prise d'essai.</li>
<li><b>Trop grand.</b> L'eau restée dans la burette dilue la solution titrante&nbsp;: il en faut davantage pour apporter autant d'ions.</li>
<li><b>Trop grand.</b> Le volume de la bulle est compté comme du liquide versé.</li>
</ol>
</div>
</details>

## Dans l'erlenmeyer {.nt-h2}

### Le réactif limitant change {.nt-h3}

<svg class="nt-svg nt-svg-m" viewBox="0 0 640 260" role="img" aria-label="Avant l’équivalence, il reste des ions fer II ; à l’équivalence, plus aucun réactif ; après, des ions permanganate s’accumulent et colorent le mélange" font-family="system-ui, sans-serif"><path d="M20 50.6H196V206Q196 214 188 214H28Q20 214 20 206Z" fill="#EDF4F8" fill-opacity="1"/><path d="M14 24H20V206Q20 214 28 214H188Q196 214 196 206V24H202" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="108" y="244" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">avant</text><g><circle cx="47" cy="76" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="47" y="80.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="88" cy="113" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="88" y="117.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="129" cy="76" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="129" y="80.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="170" cy="113" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="170" y="117.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="47" cy="150" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="47" y="154.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="88" cy="187" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="88" y="191.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="129" cy="150" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="129" y="154.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="170" cy="187" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="170" y="191.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="47" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="47" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="129" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="129" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="88" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="88" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Mn²⁺</text></g><path d="M232 50.6H408V206Q408 214 400 214H240Q232 214 232 206Z" fill="#EDF4F8" fill-opacity="1"/><path d="M226 24H232V206Q232 214 240 214H400Q408 214 408 206V24H414" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="320" y="244" font-size="18" fill="#047857" text-anchor="middle" font-weight="600">à l’équivalence</text><g><circle cx="259" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="259" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="300" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="300" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="341" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="341" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="382" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="382" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="259" cy="150" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="259" y="154.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="300" cy="187" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="300" y="191.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="341" cy="150" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="341" y="154.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="382" cy="187" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="382" y="191.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="259" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="259" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="341" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="341" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="300" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="300" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Mn²⁺</text></g><g><circle cx="382" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="382" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Mn²⁺</text></g><path d="M444 50.6H620V206Q620 214 612 214H452Q444 214 444 206Z" fill="#F3B7DA" fill-opacity="1"/><path d="M438 24H444V206Q444 214 452 214H612Q620 214 620 206V24H626" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="532" y="244" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="600">après</text><g><circle cx="471" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="471" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="512" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="512" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="553" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="553" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="594" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="594" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="471" cy="150" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="471" y="154.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="512" cy="187" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="512" y="191.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="553" cy="150" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="553" y="154.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="594" cy="187" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="594" y="191.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="471" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="471" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="553" cy="113" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="553" y="117.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Fe³⁺</text></g><g><circle cx="512" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="512" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Mn²⁺</text></g><g><circle cx="594" cy="76" r="17" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="594" y="80.9" font-size="11.6" fill="#17609F" text-anchor="middle" font-weight="400">Mn²⁺</text></g><g><circle cx="512" cy="150" r="17" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="512" y="154.9" font-size="9.2" fill="#A31B63" text-anchor="middle" font-weight="400">MnO₄⁻</text></g><g><circle cx="594" cy="150" r="17" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="594" y="154.9" font-size="9.2" fill="#A31B63" text-anchor="middle" font-weight="400">MnO₄⁻</text></g></svg>

<div class="nt-scroll"><table class="nt-t">
<thead><tr><th></th><th>avant l'équivalence</th><th>à l'équivalence</th><th>après l'équivalence</th></tr></thead>
<tbody>
<tr><th>réactif limitant</th><td><b class="ti-b">titrant</b></td><td>les deux</td><td><b class="ti-a">titré</b></td></tr>
<tr><th>titré</th><td>il en reste</td><td>épuisé</td><td>épuisé</td></tr>
<tr><th>titrant versé</th><td>disparaît aussitôt</td><td>épuisé</td><td>s'accumule</td></tr>
<tr><th>produits</th><td>se forment</td><td>au maximum</td><td>ne changent plus</td></tr>
</tbody>
</table></div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>À l'équivalence, il y a <span class="imp nt-hole">changement de réactif limitant</span>&nbsp;: c'était le réactif <b>titrant</b> avant, c'est le réactif <b>titré</b> après.</p>
</div>

### Les quantités, goutte après goutte {.nt-h3}

<div class="nt-lab" id="lab-courbes">
<p class="nt-tag"><i class="fa-solid fa-chart-line"></i>Animation</p>
<p class="nt-lab-title">Verser et suivre les quantités</p>
<div class="ti-w"></div>
</div>

<p>Chaque courbe est faite de deux segments, et toutes changent de direction au même volume, $V_\text{E}$. Les pentes, elles, dépendent des coefficients&nbsp;: chaque ion $\ce{MnO4-}$ versé fait disparaître <b>cinq</b> ions $\ce{Fe^2+}$, et la quantité d'ions $\ce{Fe^2+}$ chute cinq fois plus vite que celle des ions $\ce{MnO4-}$ ne montera.</p>

### Voir l'équivalence {.nt-h3}

<p>Les courbes indiquent aussi quand un changement de couleur est <b>net</b>. Il faut qu'une espèce colorée apparaisse, ou finisse de disparaître, à l'équivalence. C'est ce que font les deux <b>réactifs</b>, et pas les produits.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 620 330" role="img" aria-label="Titrant seul coloré : le mélange se colore à l’équivalence. Titré seul coloré : il se décolore. Produit seul coloré : rien de net à l’équivalence" font-family="system-ui, sans-serif"><text x="322" y="24" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">avant</text><text x="434" y="24" font-size="15" fill="#047857" text-anchor="middle" font-weight="600">équivalence</text><text x="548" y="24" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">après</text><text x="14" y="74" font-size="18" fill="#C2257A" text-anchor="start" font-weight="600">titrant coloré</text><text x="14" y="97" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">le mélange se colore</text><path d="M242 64.5H296V104Q296 112 288 112H250Q242 112 242 104Z" fill="#EDF4F8" fill-opacity="1"/><path d="M236 46H242V104Q242 112 250 112H288Q296 112 296 104V46H302" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M312 64.5H366V104Q366 112 358 112H320Q312 112 312 104Z" fill="#EDF4F8" fill-opacity="1"/><path d="M306 46H312V104Q312 112 320 112H358Q366 112 366 104V46H372" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M382 64.5H436V104Q436 112 428 112H390Q382 112 382 104Z" fill="#EDF4F8" fill-opacity="1"/><path d="M376 46H382V104Q382 112 390 112H428Q436 112 436 104V46H442" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M466 64.5H520V104Q520 112 512 112H474Q466 112 466 104Z" fill="#F3B7DA" fill-opacity="1"/><path d="M460 46H466V104Q466 112 474 112H512Q520 112 520 104V46H526" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M536 64.5H590V104Q590 112 582 112H544Q536 112 536 104Z" fill="#B0308A" fill-opacity="1"/><path d="M530 46H536V104Q536 112 544 112H582Q590 112 590 104V46H596" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="14" y="172" font-size="18" fill="#B7791F" text-anchor="start" font-weight="600">titré coloré</text><text x="14" y="195" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">le mélange se décolore</text><path d="M242 162.5H296V202Q296 210 288 210H250Q242 210 242 202Z" fill="#C8702A" fill-opacity="1"/><path d="M236 144H242V202Q242 210 250 210H288Q296 210 296 202V144H302" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M312 162.5H366V202Q366 210 358 210H320Q312 210 312 202Z" fill="#e59a3c" fill-opacity="1"/><path d="M306 144H312V202Q312 210 320 210H358Q366 210 366 202V144H372" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M382 162.5H436V202Q436 210 428 210H390Q382 210 382 202Z" fill="#F9DF93" fill-opacity="1"/><path d="M376 144H382V202Q382 210 390 210H428Q436 210 436 202V144H442" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M466 162.5H520V202Q520 210 512 210H474Q466 210 466 202Z" fill="#EDF4F8" fill-opacity="1"/><path d="M460 144H466V202Q466 210 474 210H512Q520 210 520 202V144H526" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M536 162.5H590V202Q590 210 582 210H544Q536 210 536 202Z" fill="#EDF4F8" fill-opacity="1"/><path d="M530 144H536V202Q536 210 544 210H582Q590 210 590 202V144H596" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="14" y="270" font-size="18" fill="#64748B" text-anchor="start" font-weight="600">produit coloré</text><text x="14" y="293" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">aucun changement net</text><path d="M242 260.5H296V300Q296 308 288 308H250Q242 308 242 300Z" fill="#dff0d8" fill-opacity="1"/><path d="M236 242H242V300Q242 308 250 308H288Q296 308 296 300V242H302" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M312 260.5H366V300Q366 308 358 308H320Q312 308 312 300Z" fill="#b7ddb0" fill-opacity="1"/><path d="M306 242H312V300Q312 308 320 308H358Q366 308 366 300V242H372" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M382 260.5H436V300Q436 308 428 308H390Q382 308 382 300Z" fill="#8fc98a" fill-opacity="1"/><path d="M376 242H382V300Q382 308 390 308H428Q436 308 436 300V242H442" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M466 260.5H520V300Q520 308 512 308H474Q466 308 466 300Z" fill="#79bd76" fill-opacity="1"/><path d="M460 242H466V300Q466 308 474 308H512Q520 308 520 300V242H526" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M536 260.5H590V300Q590 308 582 308H544Q536 308 536 300Z" fill="#79bd76" fill-opacity="1"/><path d="M530 242H536V300Q536 308 544 308H582Q590 308 590 300V242H596" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M448 36V318" stroke="#047857" stroke-width="1.3" stroke-dasharray="6 6"/></svg>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Lors d'un <span class="imp nt-hole">suivi colorimétrique</span>, on repère l'équivalence par&nbsp;:</p>
<ul class="nt-facts">
<li>l'<b>apparition</b> d'une couleur persistante, si l'espèce colorée est le réactif <span class="imp nt-hole">titrant</span>&nbsp;;</li>
<li>la <b>disparition</b> d'une couleur, si l'espèce colorée est le réactif <span class="imp nt-hole">titré</span>.</li>
</ul>
</div>

<p>Bien avant l'équivalence, chaque goutte de permanganate laisse déjà une tache violette, qui s'efface en un instant sous l'agitation. L'équivalence est atteinte lorsque la teinte <b>persiste</b> dans tout l'erlenmeyer.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">Quand la couleur est trop pâle</span></summary>
<div class="nt-d-body">
<p>Le diiode $\ce{I2}$ est brun, puis jaune de plus en plus pâle à mesure qu'il disparaît. Difficile de dire quand le jaune s'est éteint. Peu avant l'équivalence, on ajoute alors du <b>thiodène</b> (ou de l'empois d'amidon)&nbsp;: la moindre trace de diiode donne un bleu intense. Le passage du bleu à l'incolore se voit à une goutte près. L'animation «&nbsp;À la burette&nbsp;» permet de comparer.</p>
</div>
</details>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">L'espèce à titrer dans la burette</span></summary>
<div class="nt-d-body">
<p>Pour déterminer la concentration d'une solution de permanganate, on peut la placer dans la <b>burette</b>, et mettre dans l'erlenmeyer une quantité connue d'ions $\ce{Fe^2+}$. On profite ainsi de l'apparition très visible du violet. Les rôles sont échangés, mais la relation à l'équivalence est la même.</p>
</div>
</details>

## De l'équivalence à la concentration {.nt-h2}

### La relation à l'équivalence {.nt-h3}

<p>Supposons que la réaction ait eu lieu 3&nbsp;fois, sans rien laisser. Elle a consommé ${3 \times 5}$&nbsp;ions $\ce{Fe^2+}$ et ${3 \times 1}$&nbsp;ions $\ce{MnO4-}$.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 600 240" role="img" aria-label="La réaction a eu lieu trois fois : trois groupes de cinq ions fer II face à trois ions permanganate" font-family="system-ui, sans-serif"><rect x="20" y="14" width="136" height="188" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="88" y="226" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">1ʳᵉ fois</text><g><circle cx="48" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="48" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="88" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="88" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="128" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="128" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="68" cy="80" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="68" y="84.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="108" cy="80" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="108" y="84.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><path d="M34 110H142" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="4 5"/><g><circle cx="88" cy="156" r="24" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="88" y="163.0" font-size="13.0" fill="#A31B63" text-anchor="middle" font-weight="400">MnO₄⁻</text></g><rect x="168" y="14" width="136" height="188" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="236" y="226" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">2ᵉ fois</text><g><circle cx="196" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="196" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="236" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="236" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="276" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="276" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="216" cy="80" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="216" y="84.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="256" cy="80" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="256" y="84.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><path d="M182 110H290" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="4 5"/><g><circle cx="236" cy="156" r="24" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="236" y="163.0" font-size="13.0" fill="#A31B63" text-anchor="middle" font-weight="400">MnO₄⁻</text></g><rect x="316" y="14" width="136" height="188" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/><text x="384" y="226" font-size="15" fill="#64748B" text-anchor="middle" font-weight="400">3ᵉ fois</text><g><circle cx="344" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="344" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="384" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="384" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="424" cy="40" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="424" y="44.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="364" cy="80" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="364" y="84.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><g><circle cx="404" cy="80" r="17" fill="#FEF0C7" stroke="#B7791F" stroke-width="1.1"/><text x="404" y="84.9" font-size="11.6" fill="#8A5E00" text-anchor="middle" font-weight="400">Fe²⁺</text></g><path d="M330 110H438" stroke="#94A3B8" stroke-width="1.1" stroke-dasharray="4 5"/><g><circle cx="384" cy="156" r="24" fill="#FBDCEC" stroke="#C2257A" stroke-width="1.1"/><text x="384" y="163.0" font-size="13.0" fill="#A31B63" text-anchor="middle" font-weight="400">MnO₄⁻</text></g><text x="476" y="58" font-size="19" fill="#B7791F" text-anchor="start" font-weight="600">15 = 3 × 5</text><text x="476" y="82" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">ions Fe²⁺</text><text x="476" y="154" font-size="19" fill="#C2257A" text-anchor="start" font-weight="600">3 = 3 × 1</text><text x="476" y="178" font-size="15" fill="#1E293B" text-anchor="start" font-weight="400">ions MnO₄⁻</text></svg>

<p>Pour retrouver ce «&nbsp;3&nbsp;», on divise chaque nombre d'ions par son coefficient&nbsp;: les deux quotients sont égaux. Il en va de même avec des moles, et le quotient est l'<a href="../avancement">avancement</a> à l'équivalence.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Relation à l'équivalence</p>
<p>Pour une réaction support $\textcolor{#8A5E00}{a\,\text{A}} + \textcolor{#A31B63}{b\,\text{B}} \longrightarrow \text{produits}$, où A est titré et B titrant, on a à l'équivalence&nbsp;:</p>
<p class="nt-center nt-hole-bloc">$\dfrac{\textcolor{#8A5E00}{n_\text{A}}}{\textcolor{#8A5E00}{a}} = \dfrac{\textcolor{#A31B63}{n_\text{B,E}}}{\textcolor{#A31B63}{b}}$</p>
<ul class="nt-facts">
<li>$\textcolor{#8A5E00}{n_\text{A}}$&nbsp;: quantité de A présente au <b>début</b> dans la prise d'essai&nbsp;;</li>
<li>$\textcolor{#A31B63}{n_\text{B,E}}$&nbsp;: quantité de B versée pour <b>atteindre l'équivalence</b>.</li>
</ul>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-pen-ruler"></i>Démonstration</span><span class="nt-sum">Avec un tableau d'avancement</span></summary>
<div class="nt-d-body">
<div class="nt-scroll"><table class="nt-t">
<thead><tr><th>à l'équivalence</th><th>avancement</th><th>$n(\text{A})$</th><th>$n(\text{B})$</th></tr></thead>
<tbody>
<tr><th>réactifs introduits</th><td>$0$</td><td>$n_\text{A}$</td><td>$n_\text{B,E}$</td></tr>
<tr><th>état final</th><td>$x_\text{E}$</td><td>$n_\text{A} - a\,x_\text{E} = 0$</td><td>$n_\text{B,E} - b\,x_\text{E} = 0$</td></tr>
</tbody>
</table></div>
<p>Les deux réactifs sont épuisés, donc $x_\text{E} = \dfrac{n_\text{A}}{a}$ et $x_\text{E} = \dfrac{n_\text{B,E}}{b}$.</p>
</div>
</details>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Les coefficients divisent. Avec $\ce{MnO4- + 5 Fe^2+}$, écrire $5\,n(\ce{{Fe}^2+}) = n(\ce{MnO4-})$ donnerait cinq fois <b>moins</b> d'ions $\ce{Fe^2+}$ que d'ions $\ce{MnO4-}$. C'est l'inverse&nbsp;: $n(\ce{{Fe}^2+}) = 5\,n(\ce{MnO4-})$.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-relation">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Écrire la relation à l'équivalence</p>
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

### La concentration {.nt-h3}

<p>On connaît la concentration $\textcolor{#A31B63}{C_\text{B}}$ et on a lu $\textcolor{#A31B63}{V_\text{E}}$, donc $\textcolor{#A31B63}{n_\text{B,E} = C_\text{B} \times V_\text{E}}$. De plus, $\textcolor{#8A5E00}{n_\text{A} = C_\text{A} \times V_\text{A}}$. La relation à l'équivalence devient&nbsp;:</p>
<p class="nt-center">$\dfrac{\textcolor{#8A5E00}{C_\text{A} \times V_\text{A}}}{\textcolor{#8A5E00}{a}} = \dfrac{\textcolor{#A31B63}{C_\text{B} \times V_\text{E}}}{\textcolor{#A31B63}{b}}$</p>
<p class="nt-center">d'où&nbsp; $\textcolor{#8A5E00}{C_\text{A}} = \dfrac{a}{b} \times \dfrac{\textcolor{#A31B63}{C_\text{B} \times V_\text{E}}}{\textcolor{#8A5E00}{V_\text{A}}}$</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-flask"></i>Exemple&nbsp;: le fer d'une ampoule</p>
<p>L'étiquette d'un complément alimentaire annonce $\pu{80 mg}$ de fer par ampoule. On dilue le contenu d'une ampoule dans une fiole jaugée de $\pu{100,0 mL}$, puis on titre $\pu{20,0 mL}$ de cette solution par une solution de permanganate à $\pu{5,00E-3 mol*L-1}$. L'équivalence est atteinte pour $V_\text{E} = \pu{11,4 mL}$.</p>
<svg class="nt-svg nt-svg-m" viewBox="0 0 640 215" role="img" aria-label="L’ampoule est diluée dans une fiole de 100,0 mL ; on en prélève 20,0 mL, que l’on titre" font-family="system-ui, sans-serif"><path d="M44 176V96Q44 84 52 78Q48 66 56 56L60 36L64 56Q72 66 68 78Q76 84 76 96V176Q76 184 68 184H52Q44 184 44 176Z" fill="#B7692F" fill-opacity=".8" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round"/><text x="60" y="206" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">ampoule</text><path d="M100 130L159.3 130.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/><path d="M166 130L157.6 134.2L157.6 125.8Z" fill="#94A3B8"/><g transform="translate(226 184)"><path d="M-9 -112V-78Q-46 -58 -46 -26Q-46 0 -22 0H22Q46 0 46 -26Q46 -58 9 -78V-112Z" fill="#EDF4F8" fill-opacity="1"/><path d="M-9 -146V-78Q-46 -58 -46 -26Q-46 0 -22 0H22Q46 0 46 -26Q46 -58 9 -78V-146" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M-13 -112H13" stroke="#E11D48" stroke-width="1.3"/></g><text x="226" y="206" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">100,0 mL</text><path d="M292 130L359.3 130.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/><path d="M366 130L357.6 134.2L357.6 125.8Z" fill="#94A3B8"/><text x="329" y="116" font-size="15" fill="#B7791F" text-anchor="middle" font-weight="600">20,0 mL</text><g transform="translate(430 184) scale(1.2)"><path d="M-31 -34H31L45 -9Q48 0 38 0H-38Q-48 0 -45 -9Z" fill="#EDF4F8" fill-opacity="1"/><path d="M-14 -84V-64L-45 -9Q-49 0 -38 0H38Q49 0 45 -9L14 -64V-84M-19 -84H-9M9 -84H19" fill="none" stroke="#94A3B8" stroke-width="1.08" stroke-linejoin="round" stroke-linecap="round"/></g><text x="430" y="206" font-size="15" fill="#1E293B" text-anchor="middle" font-weight="400">titrage</text><path d="M496 130L549.3 130.0" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round"/><path d="M556 130L547.6 134.2L547.6 125.8Z" fill="#94A3B8"/><text x="598" y="126" font-size="22" fill="#C2257A" text-anchor="middle" font-weight="600" font-style="italic">V</text><text x="611" y="132" font-size="14" fill="#C2257A" text-anchor="middle" font-weight="600">E</text><text x="601" y="154" font-size="15" fill="#C2257A" text-anchor="middle" font-weight="400">11,4 mL</text></svg>
<ol class="nt-steps">
<li><p><b>Quantité versée.</b> $\textcolor{#A31B63}{n(\ce{MnO4-})} = \pu{5,00E-3 mol*L-1} \times \pu{11,4E-3 L} = \pu{5,70E-5 mol}$</p></li>
<li><p><b>Relation à l'équivalence.</b> $\dfrac{\textcolor{#8A5E00}{n(\ce{{Fe}^2+})}}{5} = \dfrac{\textcolor{#A31B63}{n(\ce{MnO4-})}}{1}$, donc $\textcolor{#8A5E00}{n(\ce{{Fe}^2+})} = 5 \times \pu{5,70E-5 mol} = \pu{2,85E-4 mol}$</p></li>
<li><p><b>Retour à l'ampoule.</b> La fiole contient $\dfrac{100{,}0}{20{,}0} = 5$&nbsp;prises d'essai, soit $5 \times \pu{2,85E-4 mol} = \pu{1,43E-3 mol}$ d'ions $\ce{Fe^2+}$.</p></li>
<li><p><b>Masse.</b> $m = \pu{1,43E-3 mol} \times \pu{55,8 g*mol-1} = \pu{7,95E-2 g}$</p></li>
</ol>
<p>L'ampoule contient $\pu{79,5 mg}$ de fer&nbsp;: l'étiquette dit vrai.</p>
</div>

<p>Une goutte représente environ $\pu{0,05 mL}$. Repérer l'équivalence à une goutte près sur $\pu{11,4 mL}$, c'est se tromper d'environ $\pu{0,4 \%}$ seulement. Avec $V_\text{E} = \pu{1 mL}$, l'erreur serait de $\pu{5 \%}$&nbsp;: on choisit la concentration de la solution titrante pour que $V_\text{E}$ soit assez grand.</p>

<div class="nt-lab nt-trainer" id="tr-calcul">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Du volume à la concentration</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q nt-tr-q"></p>
<div class="nt-tr-ans"><span class="nt-champ"><label for="trc-x"></label><input id="trc-x" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 12,5"> <span class="ti-u"></span></span><button type="button" class="nt-btn nt-btn-main" data-act="check"><i class="fa-solid fa-check"></i>&nbsp; Valider</button></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn" data-act="next">Question suivante</button></div>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice&nbsp;: le soufre du vin blanc</p>
<p>Le dioxyde de soufre $\ce{SO2}$ protège le vin de l'oxydation. Dans un vin blanc sec, l'Union européenne en autorise au plus $\pu{200 mg*L-1}$. On titre $\pu{50,0 mL}$ de vin, additionné de thiodène, par une solution de diiode à $\pu{1,00E-2 mol*L-1}$. Le mélange bleuit pour $V_\text{E} = \pu{11,8 mL}$.</p>
<div class="nt-scroll"><p class="nt-center ti-long">$\ce{I2 + SO2 + 2 H2O -> 2 I- + SO4^2- + 4 H+}$</p></div>
<p>$M(\ce{SO2}) = \pu{64,1 g*mol-1}$.</p>
<ul class="nt-facts">
<li>Quel est le réactif titrant&nbsp;? Pourquoi le mélange bleuit-il à l'équivalence, et pas avant&nbsp;?</li>
<li>Ce vin respecte-t-il la limite&nbsp;?</li>
</ul>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Oui&nbsp;: environ 151 mg/L</span></summary>
<div class="nt-d-body">
<p><b>Couleur&nbsp;:</b> le diiode est le réactif <b>titrant</b>. Avant l'équivalence, il est limitant&nbsp;: aussitôt versé, il est consommé par $\ce{SO2}$. Après, il s'accumule, et bleuit avec le thiodène.</p>
<p><b>Quantité de diiode&nbsp;:</b> $n(\ce{I2}) = \pu{1,00E-2 mol*L-1} \times \pu{11,8E-3 L} = \pu{1,18E-4 mol}$.</p>
<p><b>À l'équivalence&nbsp;:</b> $\dfrac{n(\ce{SO2})}{1} = \dfrac{n(\ce{I2})}{1}$, donc $n(\ce{SO2}) = \pu{1,18E-4 mol}$.</p>
<p><b>Concentration en masse&nbsp;:</b> $C_\text{m} = \dfrac{\pu{1,18E-4 mol} \times \pu{64,1 g*mol-1}}{\pu{50,0E-3 L}} = \pu{0,151 g*L-1}$, soit $\pu{151 mg*L-1}$. La limite est respectée.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice&nbsp;: une vieille eau oxygénée</p>
<p>Un flacon d'eau oxygénée est étiqueté «&nbsp;10&nbsp;volumes&nbsp;»&nbsp;: neuf, il contient $\pu{0,83 mol*L-1}$ de peroxyde d'hydrogène $\ce{H2O2}$. Après l'avoir dilué 20&nbsp;fois, on en titre $\pu{10,0 mL}$ par une solution acidifiée de permanganate à $\pu{2,00E-2 mol*L-1}$. On trouve $V_\text{E} = \pu{7,1 mL}$.</p>
<p>Couples&nbsp;: $\ce{MnO4- / Mn^2+}$ et $\ce{O2 / H2O2}$.</p>
<ul class="nt-facts">
<li>Établir l'équation de la réaction support.</li>
<li>Quelle est la concentration en $\ce{H2O2}$ du flacon&nbsp;? Que s'est-il passé&nbsp;?</li>
</ul>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">0,71 mol/L&nbsp;: le flacon a vieilli</span></summary>
<div class="nt-d-body">
<div class="nt-scroll"><table class="ti-somme">
<tbody>
<tr><td>$\ce{MnO4- + 8 H+ + 5 e- = Mn^2+ + 4 H2O}$</td><td>$\times\,2$</td></tr>
<tr><td>$\ce{H2O2 = O2 + 2 H+ + 2 e-}$</td><td>$\times\,5$</td></tr>
<tr class="tot"><td colspan="2">$\ce{2 MnO4- + 5 H2O2 + 6 H+ -> 2 Mn^2+ + 5 O2 + 8 H2O}$</td></tr>
</tbody>
</table></div>
<p><b>Quantité versée&nbsp;:</b> $n(\ce{MnO4-}) = \pu{2,00E-2 mol*L-1} \times \pu{7,1E-3 L} = \pu{1,42E-4 mol}$.</p>
<p><b>À l'équivalence&nbsp;:</b> $\dfrac{n(\ce{H2O2})}{5} = \dfrac{n(\ce{MnO4-})}{2}$, donc $n(\ce{H2O2}) = \dfrac{5}{2} \times \pu{1,42E-4 mol} = \pu{3,55E-4 mol}$.</p>
<p><b>Solution diluée&nbsp;:</b> $\dfrac{\pu{3,55E-4 mol}}{\pu{10,0E-3 L}} = \pu{3,55E-2 mol*L-1}$. <b>Flacon&nbsp;:</b> $20 \times \pu{3,55E-2 mol*L-1} = \pu{0,71 mol*L-1}$.</p>
<p>Il manque environ $\pu{14 \%}$ du peroxyde d'hydrogène&nbsp;: il s'est lentement décomposé en eau et en dioxygène.</p>
</div>
</details>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur le titrage</p>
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
  /* =================== titrage : noyau commun aux animations =================== */
  /* formules : 'MnO4^-' → indices et exposants (fh : HTML ; fu : Unicode, pour les dessins) */
  function fh(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (m[2] ? '<sup>' + m[2].replace('-', '\u2212') + '</sup>' : '') + '</span>'; }
  function fu(s) { var m = /^(.*?)(?:\^(\d*[+-]))?$/.exec(s); return m[1].replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }) + (m[2] || '').replace(/[\d+-]/g, function (d) { return { '2': '²', '3': '³', '+': '⁺', '-': '⁻' }[d]; }); }
  /* les deux réactions : a A + b B → produits ; A est titré, B est titrant */
  var REAC = [
    { A: 'Fe^2+', B: 'MnO4^-', a: 5, b: 1, P: [['Fe^3+', 5], ['Mn^2+', 1]], nA: 0.5, cB: 5e-3, avant: 'incolore', apres: 'rose' },
    { A: 'I2', B: 'S2O3^2-', a: 1, b: 2, P: [['I^-', 2], ['S4O6^2-', 1]], nA: 0.1, cB: 1e-2, avant: 'colorée', apres: 'incolore' }];
  var EAU = [228, 241, 247];
  function melange(P, u) { var i = 0, f; while (i < P.length - 2 && u > P[i + 1][0]) { i++; } f = Math.max(0, Math.min(1, (u - P[i][0]) / (P[i + 1][0] - P[i][0]))); return 'rgb(' + [1, 2, 3].map(function (j) { return Math.round(P[i][j] + f * (P[i + 1][j] - P[i][j])); }).join(',') + ')'; }
  /* couleur du mélange : v versé, ve à l'équivalence (mL) */
  function teinte(r, v, ve, thio) {
    var e = v - ve, f;
    if (r === 0) { return e < 1e-6 ? melange([[0].concat(EAU), [1].concat(EAU)], 0) : melange([[0, 246, 205, 230], [.3, 240, 160, 210], [1.5, 214, 78, 165], [5, 160, 30, 125], [10, 128, 16, 104]], e); }
    f = Math.max(0, 1 - v / ve); if (f < 1e-6) { return melange([[0].concat(EAU), [1].concat(EAU)], 0); }
    if (thio) { return melange([[0, 120, 128, 205], [.03, 62, 68, 165], [.12, 26, 31, 122], [1, 18, 20, 84]], f); }
    return melange([[0, 249, 246, 222], [.05, 250, 240, 186], [.2, 248, 212, 110], [.5, 232, 146, 44], [1, 158, 66, 20]], f);
  }
  function dec(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '\u2212'); }
  function sci(x) { x *= 1 + 1e-9; var e = Math.floor(Math.log(x) / Math.LN10 + 1e-9), m = x / Math.pow(10, e); if (m >= 9.995) { m = 1; e++; } return dec(m, 2) + '&nbsp;×&nbsp;10<sup>' + String(e).replace('-', '\u2212') + '</sup>'; }
  var Ti = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function anime(duree, f, fin) {   /* f(p), p de 0 à 1 ; renvoie de quoi interrompre */
    var t0 = 0, id = 0, stop = false; if (CALME) { f(1); if (fin) { fin(); } return function () {}; }
    function pas(t) { if (stop) { return; } t0 = t0 || t; var p = Math.min(1, (t - t0) / duree); f(p); if (p < 1) { id = requestAnimationFrame(pas); } else if (fin) { fin(); } }
    id = requestAnimationFrame(pas); return function () { stop = true; cancelAnimationFrame(id); };
  }
  function ion(T, x, y, r, e, k, o) { return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"' + (o !== undefined ? ' opacity="' + o + '"' : '') + '><circle r="' + r + '" fill="' + T.fond[k] + '" stroke="' + T.col[k] + '" stroke-width="' + T.ep + '"/><text y="' + (r * .27).toFixed(1) + '" font-size="' + (r * (e.length > 5 ? .54 : .68)).toFixed(1) + '" text-anchor="middle" fill="' + T.enc[k] + '" font-weight="' + T.gras + '">' + fu(e) + '</text></g>'; }
  function texte(T, x, y, s, z, c, a) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + z + '" fill="' + (c || T.txt) + '" text-anchor="' + (a || 'middle') + '" font-weight="' + T.gras + '">' + s + '</text>'; }
  function bouton(c, d, t) { return '<button type="button" class="' + c + '" ' + d + '>' + t + '</button>'; }

  /* ------------------------------------------------------------------ compter des ions invisibles */
  Ti.compte = function (el, T) {
    var k, v, vu = false, fini, occupe = null, p = 0, ORDRE = [];
    el.innerHTML = '<svg class="ti-svg" role="img" aria-label="Un bécher contenant un nombre inconnu d’ions fer ; on ajoute les ions permanganate un par un"></svg><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Ajouter un ion ' + fh('MnO4^-')) + bouton(T.bt, 'data-raz', 'Autre bécher') + '</div><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + ' ti-rep" hidden></div>';
    var svg = $(el, 'svg'), go = $(el, '[data-go]'), msg = $(el, '.ti-m'), rep = $(el, '.ti-rep');
    function dessin() {
      var W = T.W(el), u = T.u(W), H = 268 * u, bw = Math.min(W - 24 * u, 470 * u), x0 = (W - bw) / 2, yb = H - 8 * u, hl = 182 * u, yt = yb - hl, b = '', i, n = 5 * k, r = 14.5 * u, dep = v > k;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var tombe = p > 0 && p < 1, flash = tombe && p > .55 && v < k ? Math.sin(Math.PI * (p - .55) / .45) : 0, rose = dep || (tombe && p > .55 && v === k);
      function pos(j) { var s = ORDRE[j], c = s % 8, l = Math.floor(s / 8); return [x0 + bw * (.075 + .85 * (c + .5 + ((s * 7) % 5 - 2) * .06) / 8), yt + hl * (.06 + .88 * (l + .5 + ((s * 3) % 5 - 2) * .05) / 4)]; }
      b += '<rect x="' + x0 + '" y="' + yt + '" width="' + bw + '" height="' + hl + '" rx="' + 10 * u + '" fill="' + (rose ? teinte(0, 1, 0) : melange([[0].concat(EAU), [1, 240, 160, 210]], flash)) + '" fill-opacity="' + (rose || flash ? .92 : T.eau) + '"/>';
      b += '<path d="M' + (x0 - 7 * u) + ' ' + (yt - 34 * u) + 'H' + x0 + 'V' + (yb - 10 * u) + 'Q' + x0 + ' ' + yb + ' ' + (x0 + 10 * u) + ' ' + yb + 'H' + (x0 + bw - 10 * u) + 'Q' + (x0 + bw) + ' ' + yb + ' ' + (x0 + bw) + ' ' + (yb - 10 * u) + 'V' + (yt - 34 * u) + 'H' + (x0 + bw + 7 * u) + '" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linejoin="round" stroke-linecap="round"/>';
      if (vu) {
        for (i = 0; i < n; i++) { var q = pos(i), c = i < 5 * Math.min(k, v); b += ion(T, q[0], q[1], r, c ? 'Fe^3+' : 'Fe^2+', c ? 'P' : 'A'); }
        for (i = 0; i < v; i++) { var w = pos(n + i); b += ion(T, w[0], w[1], r, i < k ? 'Mn^2+' : 'MnO4^-', i < k ? 'P' : 'B'); }
      } else { b += texte(T, W / 2, yt + hl / 2 + 8 * u, dep ? '' : 'des ions ' + fu('Fe^2+') + ', mais combien ?', 17 * u, T.sombre); }
      if (!v && !tombe) { b += ion(T, W / 2, 28 * u, 20 * u, 'MnO4^-', 'B', .55); }
      if (tombe && p < .6) { b += ion(T, W / 2, 28 * u + (yt + 10 * u) * Math.pow(p / .6, 2), 20 * u, 'MnO4^-', 'B'); }
      b += texte(T, x0 + bw, 22 * u, 'ajoutés : ' + v, 17 * u, T.col.B, 'end');
      svg.innerHTML = b;
    }
    function maj() {
      go.disabled = v > k; go.style.opacity = v > k ? .4 : '';
      msg.innerHTML = !v ? 'On ne voit pas les ions ' + fh('Fe^2+') + '. Chaque ion ' + fh('MnO4^-') + ' réagit avec cinq d\u2019entre eux.'
        : v <= k ? 'Le violet disparaît&nbsp;: ' + (v > 1 ? 'chacun des ' + v + ' ions' : 'l\u2019ion') + ' ' + fh('MnO4^-') + ' a trouvé 5&nbsp;ions ' + fh('Fe^2+') + '.'
        : fini ? '<b class="nb">' + k + '&nbsp;×&nbsp;5 = ' + 5 * k + '&nbsp;ions.</b> Le ' + (k + 1) + '<sup>e</sup> ion ' + fh('MnO4^-') + ' n\u2019a trouvé personne&nbsp;: c\u2019est lui qui colore.'
        : 'Le violet reste&nbsp;! Combien y avait-il d\u2019ions ' + fh('Fe^2+') + '&nbsp;?';
      rep.hidden = !(v > k && !fini);
      if (!rep.hidden) { rep.innerHTML = [k, 5 * k, 5 * k + 5].map(function (n) { return bouton(T.bt, 'data-n="' + n + '"', n); }).join(''); }
      if (T.suite) { T.suite(); }
    }
    function raz() { if (occupe) { occupe(); occupe = null; } var a = k; do { k = 2 + Math.floor(Math.random() * 4); } while (k === a); v = 0; p = 0; vu = fini = false; ORDRE = []; for (var i = 0; i < 32; i++) { ORDRE.push(i); } for (i = 31; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); a = ORDRE[i]; ORDRE[i] = ORDRE[j]; ORDRE[j] = a; } dessin(); maj(); }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), n; if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.hasAttribute('data-raz')) { raz(); }
      if (b.hasAttribute('data-go') && !occupe && v <= k) { occupe = anime(1000, function (q) { p = q; dessin(); }, function () { occupe = null; p = 0; v++; dessin(); maj(); }); }
      if (b.dataset.n) {
        n = +b.dataset.n; fini = vu = true; dessin(); maj();
        if (n !== 5 * k) { msg.innerHTML = (n === k ? 'Ce serait le cas si chaque ion ' + fh('MnO4^-') + ' ne réagissait qu\u2019avec un seul ion ' + fh('Fe^2+') + '. ' : 'Le dernier ion ajouté n\u2019a pas réagi&nbsp;: il ne compte pas. ') + msg.innerHTML; }
      }
    });
    if (T.redim) { window.addEventListener('resize', dessin); }
    raz(); return { raz: raz };
  };

  /* ------------------------------------------------------------------ titrer à la burette */
  Ti.burette = function (el, T) {
    var r = 0, ve, v, thio = false, ouvert = false, trouve, tps = 0, VA = 20, essai = 0;
    el.innerHTML = '<div class="' + T.seg + '">' + REAC.map(function (x, i) { return '<button type="button" data-r="' + i + '">' + fh(x.A) + ' titré par ' + fh(x.B) + '</button>'; }).join('') + '</div><div class="ti-deux"><svg class="ti-svg" viewBox="0 0 340 424" role="img" aria-label="Une burette graduée au-dessus d’un erlenmeyer posé sur un agitateur magnétique"></svg><div class="ti-pan"><p class="ti-lu"></p><div class="' + T.rang + '">' +
      bouton(T.go, 'data-robinet', '') + bouton(T.bt, 'data-v="1"', '+ 1 mL') + bouton(T.bt, 'data-v=".05"', '+ 1 goutte') + '</div><div class="' + T.rang + '">' + bouton(T.bt, 'data-thio', '') + bouton(T.bt, 'data-eq', 'C\u2019est l\u2019équivalence&nbsp;!') + '</div><p class="' + T.msg + '" aria-live="polite"></p><div class="' + T.rang + '">' + bouton(T.bt, 'data-raz', 'Recommencer') + bouton(T.bt, 'data-neuf', 'Autre échantillon') + '</div></div></div>';
    var svg = $(el, 'svg'), msg = $(el, '.ti-m'), rob = $(el, '[data-robinet]');
    function dessin(goutte) {
      var b = '', i, Y = function (x) { return 22 + 224 * x / 25; }, c = teinte(r, v, ve, thio && r === 1), cb = r ? EAU : [140, 24, 112], y = Y(v), g;
      /* burette */
      b += '<rect x="93" y="' + y.toFixed(1) + '" width="24" height="' + (252 - y).toFixed(1) + '" fill="rgb(' + cb + ')" fill-opacity="' + (r ? T.eau : .9) + '"/><path d="M101 252h8v34h-8z" fill="rgb(' + cb + ')" fill-opacity="' + (r ? T.eau : .9) + '"/>';
      b += '<path d="M93 8V250Q93 256 101 258V286L105 296L109 286V258Q117 256 117 250V8" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linejoin="round" stroke-linecap="round"/>';
      for (i = 0; i <= 25; i++) { b += '<path d="M93 ' + Y(i).toFixed(1) + 'h' + (i % 5 ? 7 : 12) + '" stroke="' + T.trait + '" stroke-width="' + (i % 5 ? T.ep * .6 : T.ep) + '"/>' + (i % 5 ? '' : texte(T, 86, Y(i) + 5, i, 14, T.gris, 'end')); }
      b += '<g transform="rotate(' + (ouvert ? 90 : 0) + ' 105 270)"><rect x="88" y="265" width="34" height="10" rx="4" fill="' + T.col.B + '"/></g>';
      if (goutte) { b += '<circle cx="105" cy="' + (300 + goutte * 44).toFixed(1) + '" r="3.4" fill="rgb(' + (r ? [150, 175, 190] : cb) + ')"/>'; }
      /* erlenmeyer et agitateur */
      b += '<path d="M72 358H138L150 383Q153 392 143 392H67Q57 392 60 383Z" fill="' + c + '" fill-opacity="' + (c === 'rgb(' + EAU + ')' ? T.eau : .95) + '"/><path d="M91 308V328L60 383Q56 392 67 392H143Q154 392 150 383L119 328V308M86 308H96M114 308H124" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linejoin="round" stroke-linecap="round"/>';
      b += '<rect x="' + (105 - 13 * Math.abs(Math.cos(tps * 5))).toFixed(1) + '" y="383" width="' + (26 * Math.abs(Math.cos(tps * 5)) + .1).toFixed(1) + '" height="6" rx="3" fill="' + T.barreau + '"/><rect x="42" y="395" width="126" height="26" rx="6" fill="' + T.metal + '" stroke="' + T.trait + '" stroke-width="' + T.ep * .6 + '"/><circle cx="105" cy="408" r="6" fill="' + T.barreau + '"/>';
      /* loupe sur le niveau du liquide */
      g = function (x) { return 116 + (x - v) * 58; };
      b += '<path d="M118 ' + y.toFixed(1) + 'L196 92" stroke="' + T.gris + '" stroke-width="1.4" stroke-dasharray="3 4"/><clipPath id="' + T.id + 'lp"><circle cx="248" cy="116" r="64"/></clipPath><circle cx="248" cy="116" r="64" fill="' + T.loupe + '"/><g clip-path="url(#' + T.id + 'lp)"><rect x="222" y="116" width="110" height="80" fill="rgb(' + cb + ')" fill-opacity="' + (r ? T.eau : .85) + '"/><path d="M222 40V200" stroke="' + T.verre + '" stroke-width="' + T.epv + '"/>';
      for (i = Math.max(0, Math.floor((v - 1.2) * 10)); i <= Math.min(250, (v + 1.2) * 10); i++) { b += '<path d="M222 ' + g(i / 10).toFixed(1) + 'h' + (i % 10 ? (i % 5 ? 12 : 20) : 28) + '" stroke="' + (i / 10 > v && !r ? '#fff' : T.trait) + '" stroke-width="' + (i % 10 ? 1.2 : 2) + '"/>' + (i % 10 ? '' : texte(T, 216, g(i / 10) + 6, i / 10, 17, T.txt, 'end')); }
      b += '</g><circle cx="248" cy="116" r="64" fill="none" stroke="' + T.gris + '" stroke-width="' + (T.epv + 1) + '"/>';
      b += texte(T, 172, 350, fu(REAC[r].A), 17, T.col.A, 'start') + texte(T, 172, 370, 'V = 20,0 mL', 14, T.gris, 'start') + texte(T, 130, 236, fu(REAC[r].B), 17, T.col.B, 'start') + texte(T, 130, 256, dec(REAC[r].cB * 1000, r ? 1 : 2) + ' mmol/L', 14, T.gris, 'start');
      svg.innerHTML = b;
      $(el, '.ti-lu').innerHTML = 'volume versé&nbsp;: <b>' + dec(v, 2) + '&nbsp;mL</b>';
    }
    function maj(m) {
      var x = REAC[r], th = $(el, '[data-thio]');
      rob.innerHTML = ouvert ? 'Fermer le robinet' : 'Ouvrir le robinet'; th.hidden = r !== 1; th.innerHTML = thio ? 'Avec thiodène ✓' : 'Ajouter du thiodène';
      $$(el, '[data-r]').forEach(function (b) { b.classList.toggle('on', +b.dataset.r === r); });
      if (m) { msg.innerHTML = m; } dessin();
    }
    function intro() { return r ? 'Versez jusqu\u2019à la décoloration complète, à une goutte près.' : 'Versez jusqu\u2019à ce qu\u2019une teinte rose persiste, à une goutte près.'; }
    function raz() { v = 0; ouvert = false; trouve = false; maj(intro()); }
    function neuf() { ve = .05 * Math.round(160 + Math.random() * 180); essai = 0; raz(); }
    function verse(d) { if (v >= 25) { ouvert = false; maj('La burette est vide.'); return; } v = Math.min(25, Math.round((v + d) * 1000) / 1000); }
    function bilan() {
      var x = REAC[r], e = v - ve, nb, na; ouvert = false;
      if (e < -.026) { maj(r ? 'Pas encore&nbsp;: il reste du diiode dans l\u2019erlenmeyer.' : 'Pas encore&nbsp;: les ions ' + fh('MnO4^-') + ' versés ont tous réagi, il reste donc des ions ' + fh('Fe^2+') + '.'); return; }
      if (e > .076) { essai++; maj('L\u2019équivalence est dépassée. Recommencez&nbsp;: versez vite jusqu\u2019à ' + Math.max(1, Math.floor(ve - .6)) + '&nbsp;mL, puis goutte à goutte.'); return; }
      nb = x.cB * v * 1e-3; na = nb * x.a / x.b; trouve = true;
      maj('<span class="ti-cal"><b><i>V</i><sub>E</sub> = ' + dec(v, 2) + '&nbsp;mL</b><br><i>n</i>(' + fh(x.B) + ') = <i>C</i><sub>B</sub> × <i>V</i><sub>E</sub> = ' + sci(nb) + '&nbsp;mol<br><i>n</i>(' + fh(x.A) + ') = ' + (x.a > 1 ? x.a + ' × <i>n</i>(' + fh(x.B) + ')' : '<i>n</i>(' + fh(x.B) + ') / 2') + ' = ' + sci(na) + '&nbsp;mol<br><i>C</i>(' + fh(x.A) + ') = <span class="nb">' + sci(na / .02) + '&nbsp;mol/L</span></span>');
      if (T.suite) { T.suite(); }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.dataset.r) { r = +b.dataset.r; thio = false; neuf(); }
      if (b.dataset.v) { ouvert = false; verse(+b.dataset.v); if (v < 25) { maj(trouve ? intro() : ''); trouve = false; } if (!CALME) { var a = anime(260, function (q) { if (!ouvert) { dessin(q < 1 ? q : 0); } }); } }
      if (b.hasAttribute('data-robinet')) { ouvert = !ouvert; trouve = false; if (!ouvert) { v = Math.round(v * 20) / 20; } maj(ouvert ? intro() : ''); }
      if (b.hasAttribute('data-thio')) { thio = !thio; maj(thio ? 'Avec le thiodène, la moindre trace de diiode donne un bleu intense.' : intro()); }
      if (b.hasAttribute('data-eq')) { bilan(); }
      if (b.hasAttribute('data-raz')) { raz(); }
      if (b.hasAttribute('data-neuf')) { neuf(); }
    });
    neuf();
    return { raz: raz, pas: function (dt) { tps += dt; if (ouvert) { verse(.8 * dt); if (ouvert) { dessin((tps * 6) % 1); } } else if (!CALME) { var a = $(svg, 'rect[y="383"]'), w = 26 * Math.abs(Math.cos(tps * 5)) + .1; if (a) { a.setAttribute('width', w.toFixed(1)); a.setAttribute('x', (105 - w / 2).toFixed(1)); } } } };
  };

  /* ------------------------------------------------------------------ quantités dans le bécher en fonction du volume versé */
  Ti.courbes = function (el, T) {
    var r = 0, v = 0, VE = 10, VM = 20, occupe = null;
    el.innerHTML = '<div class="' + T.seg + '">' + REAC.map(function (x, i) { return '<button type="button" data-r="' + i + '">' + fh(x.A) + ' titré par ' + fh(x.B) + '</button>'; }).join('') + '</div><p class="ti-leg"></p><svg class="ti-svg" role="img" aria-label="Quantités de matière dans le bécher en fonction du volume versé"></svg><div class="' + T.rang + '">' + bouton(T.go, 'data-go', 'Verser') + '<label class="ti-cur"><span><i>V</i> = <b class="ti-v"></b></span><input type="range" min="0" max="200" step="1" value="0" aria-label="Volume versé"></label></div><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), cur = $(el, 'input'), go = $(el, '[data-go]');
    function esp() { var x = REAC[r], n0 = x.nA, nb = n0 * x.b / x.a, xe = n0 / x.a; return [[x.A, 'A', function (q) { return n0 * Math.max(0, 1 - q / VE); }], [x.B, 'B', function (q) { return nb * Math.max(0, q / VE - 1); }]].concat(x.P.map(function (p, i) { return [p[0], i ? 'Q' : 'P', function (q) { return p[1] * xe * Math.min(1, q / VE); }]; })); }
    function dessin() {
      var W = T.W(el), et = W < 560, u = T.u(W), H = (et ? 300 : T.hc || 330) * u, E = esp(), M = Math.max(E[0][2](0), E[1][2](VM), E[2][2](VM)) * 1.12, bw = (et ? 0 : 120) * u, x0 = bw + (et ? 26 : 74) * u, x1 = W - 22 * u, y0 = H - 40 * u, y1 = 26 * u, b = '', X = function (q) { return x0 + (x1 - x0) * q / (VM * 1.03); }, Y = function (n) { return y0 - (y0 - y1) * n / M; }, i, c = teinte(r, v, VE), z = 15 * u;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      if (!et) { var h = (62 + 34 * v / VM) * u, yb = y0, xb = 8 * u; b += '<path d="M' + xb + ' ' + (yb - h) + 'h' + bw + 'v' + (h - 10 * u) + 'q0 ' + 10 * u + ' ' + -10 * u + ' ' + 10 * u + 'h' + (20 * u - bw) + 'q' + -10 * u + ' 0 ' + -10 * u + ' ' + -10 * u + 'z" fill="' + c + '" fill-opacity="' + (c === 'rgb(' + EAU + ')' ? T.eau : .95) + '"/><path d="M' + (xb - 5 * u) + ' ' + (yb - 128 * u) + 'H' + xb + 'V' + (yb - 10 * u) + 'q0 ' + 10 * u + ' ' + 10 * u + ' ' + 10 * u + 'h' + (bw - 20 * u) + 'q' + 10 * u + ' 0 ' + 10 * u + ' ' + -10 * u + 'V' + (yb - 128 * u) + 'h' + 5 * u + '" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
      if (v >= VE) { b += '<path d="M' + X(VE) + ' ' + y0 + 'V' + y1 + '" stroke="' + T.eq + '" stroke-width="' + T.epv + '" stroke-dasharray="6 6"/>' + texte(T, X(VE), y0 + 28 * u, 'V<tspan font-size="' + z * .75 + '" dy="4">E</tspan>', z * 1.15, T.eq); }
      b += '<path d="M' + x0 + ' ' + (y1 - 8 * u) + 'V' + y0 + 'H' + (x1 + 6 * u) + '" fill="none" stroke="' + T.trait + '" stroke-width="' + T.epv + '"/><path d="M' + (x0 - 5 * u) + ' ' + (y1 - 4 * u) + 'L' + x0 + ' ' + (y1 - 16 * u) + 'L' + (x0 + 5 * u) + ' ' + (y1 - 4 * u) + 'ZM' + (x1 + 4 * u) + ' ' + (y0 - 5 * u) + 'L' + (x1 + 16 * u) + ' ' + y0 + 'L' + (x1 + 4 * u) + ' ' + (y0 + 5 * u) + 'Z" fill="' + T.trait + '"/>' + texte(T, x0 + 12 * u, y1 - 5 * u, 'quantité dans le mélange', z, T.gris, 'start') + texte(T, x1 + 10 * u, y0 + 27 * u, 'volume versé', z, T.gris, 'end');
      E.forEach(function (e, i) {
        var P = [[0, e[2](0)]]; if (v > VE) { P.push([VE, e[2](VE)]); } P.push([v, e[2](v)]); if (!v) { P = [P[0], P[0]]; }
        var o = e[1] === 'B' ? -T.epv * .5 : 0;
        b += '<path d="M' + P.map(function (q) { return X(q[0]).toFixed(1) + ' ' + (Y(q[1]) + o).toFixed(1); }).join('L') + '" fill="none" stroke="' + T.col[e[1]] + '" stroke-width="' + T.tr + '" stroke-linejoin="round" stroke-linecap="round"' + (e[1] === 'Q' ? ' stroke-dasharray="' + T.tr * 2.4 + ' ' + T.tr * 1.9 + '"' : '') + '/>';
      });
      E.forEach(function (e) { b += '<circle cx="' + X(v).toFixed(1) + '" cy="' + Y(e[2](v)).toFixed(1) + '" r="' + T.pt * u + '" fill="' + T.col[e[1]] + '" stroke="' + T.bord + '" stroke-width="' + T.ep + '"/>'; });
      svg.innerHTML = b;
      $(el, '.ti-leg').innerHTML = E.map(function (e, i) { return '<span class="nb" style="color:' + T.enct[e[1]] + '"><i style="background:' + T.col[e[1]] + '"></i>' + fh(e[0]) + (i ? (i > 1 ? '' : ' (titrant)') : ' (titré)') + '</span>'; }).join('');
      $(el, '.ti-v').textContent = dec(v, 1) + ' mL';
    }
    function maj() {
      var x = REAC[r], m; dessin(); cur.value = Math.round(v * 10);
      $$(el, '[data-r]').forEach(function (b) { b.classList.toggle('on', +b.dataset.r === r); });
      if (v < .05) { m = 'Rien n\u2019est encore versé.'; }
      else if (v < VE - .05) { m = '<b>Avant l\u2019équivalence.</b> ' + fh(x.B) + ' est limitant&nbsp;: sitôt versé, il disparaît.'; }
      else if (v < VE + .05) { m = '<b>À l\u2019équivalence.</b> Les deux réactifs sont épuisés en même temps.'; }
      else { m = '<b>Après l\u2019équivalence.</b> ' + fh(x.A) + ' est épuisé&nbsp;: ' + fh(x.B) + ' ne réagit plus et s\u2019accumule.'; }
      $(el, '.ti-m').innerHTML = m; go.innerHTML = occupe ? 'Pause' : (v >= VM ? 'Recommencer' : 'Verser');
      if (T.suite) { T.suite(v); }
    }
    function arret() { if (occupe) { occupe(); occupe = null; } }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), d; if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.dataset.r) { arret(); r = +b.dataset.r; v = 0; maj(); }
      if (b.hasAttribute('data-go')) {
        if (occupe) { arret(); maj(); return; } if (v >= VM) { v = 0; } d = v;
        occupe = anime((VM - d) * 400, function (q) { var w = d + (VM - d) * q; v = w; if (q < 1) { maj(); } }, function () { occupe = null; v = VM; maj(); }); if (CALME) { occupe = null; maj(); }
      }
    });
    cur.addEventListener('input', function () { arret(); v = +cur.value / 10; maj(); });
    if (T.redim) { window.addEventListener('resize', dessin); }
    maj(); return { raz: function () { arret(); v = 0; maj(); } };
  };

  /* habillage : trait fin, fond clair. Titré en ambre, titrant en rose, produits en bleu et en vert */
  function theme(o) {
    var T = { W: function (el) { return el.clientWidth || 600; }, u: function (W) { return W < 560 ? 0.84 : 1; }, id: 'c', col: { A: '#D29A1E', B: '#C2257A', P: '#1F78C8', Q: '#3F9B4F' }, fond: { A: '#FEF0C7', B: '#FBDCEC', P: '#DCEBF9' }, enc: { A: '#8A5E00', B: '#A31B63', P: '#17609F' }, enct: { A: '#8A5E00', B: '#A31B63', P: '#17609F', Q: '#2B6E38' },
      ep: 1.1, epv: 1.5, tr: 2.6, pt: 4.5, gras: 500, eau: .9, txt: INK, sombre: SLATE, gris: '#64748B', trait: '#64748B', verre: '#94A3B8', bord: '#fff', metal: '#F1F5F9', barreau: '#64748B', loupe: '#fff', eq: '#047857',
      go: 'nt-btn nt-btn-main', bt: 'nt-btn', seg: 'ti-seg', rang: 'ti-rang', msg: 'nt-msg ti-m', redim: true };
    for (var k in o || {}) { T[k] = o[k]; } return T;
  }
  function eqm(s) { return '$\\ce{' + s + '}$'; }

  /* =================== 1. Des ions que l'on ne voit pas =================== */
  (function () { var root = document.getElementById('lab-compte'); if (root) { Ti.compte($(root, '.ti-w'), theme()); } })();

  /* =================== 2. À la burette =================== */
  (function () { var root = document.getElementById('lab-burette'), a; if (!root) { return; } a = Ti.burette($(root, '.ti-w'), theme()); Loop(root, function (dt) { a.pas(Math.min(dt, .1)); }).kick(); })();

  /* =================== 3. Verser et suivre les quantités =================== */
  (function () {
    var root = document.getElementById('lab-courbes'), pred; if (!root) { return; }
    Ti.courbes($(root, '.ti-w'), theme({ suite: function (v) { if (pred && v > 11) { pred.montrer(); } } }));
    pred = Prediction(root, $(root, '.ti-leg'), 'on verse les ions permanganate régulièrement. Comment évolue leur quantité dans l\u2019erlenmeyer&nbsp;?', ['elle augmente dès le début', 'elle reste nulle, puis augmente', 'elle augmente, puis reste constante'], 1);
  })();

  /* =================== 4. Entraînement : la relation =================== */
  (function () {
    var root = document.getElementById('tr-relation'); if (!root) { return; }
    var L = [['Fe^2+', 5, 'MnO4-', 1, 'MnO4- + 5 Fe^2+ + 8 H+ -> Mn^2+ + 5 Fe^3+ + 4 H2O'], ['I2', 1, 'S2O3^2-', 2, 'I2 + 2 S2O3^2- -> 2 I- + S4O6^2-'], ['SO2', 5, 'MnO4-', 2, '2 MnO4- + 5 SO2 + 2 H2O -> 2 Mn^2+ + 5 SO4^2- + 4 H+'], ['H2O2', 5, 'MnO4-', 2, '2 MnO4- + 5 H2O2 + 6 H+ -> 2 Mn^2+ + 5 O2 + 8 H2O'], ['Fe^2+', 6, 'Cr2O7^2-', 1, 'Cr2O7^2- + 6 Fe^2+ + 14 H+ -> 2 Cr^3+ + 6 Fe^3+ + 7 H2O'], ['Fe^2+', 2, 'S2O8^2-', 1, 'S2O8^2- + 2 Fe^2+ -> 2 SO4^2- + 2 Fe^3+']];
    function n(e) { return 'n(\\ce{' + e.replace('Fe^', '{Fe}^') + '})'; }
    function k(c, s) { return (c > 1 ? c + '\\,' : '') + s; }
    function intro(x) { return '<span class="ti-long">' + eqm(x[4].split('->')[0] + '->') + ' ' + eqm(x[4].split('->')[1]) + '</span><br>' + eqm(x[0]) + ' est titré par ' + eqm(x[2]) + '. '; }
    function expl(x) { return '$\\dfrac{' + n(x[0]) + '}{' + x[1] + '} = \\dfrac{' + n(x[2]) + '}{' + x[3] + '}$.'; }
    var G = [
      function (x) { return [intro(x) + 'À l\u2019équivalence&nbsp;:', ['$\\dfrac{' + n(x[0]) + '}{' + x[1] + '} = \\dfrac{' + n(x[2]) + '}{' + x[3] + '}$', '$' + k(x[1], n(x[0])) + ' = ' + k(x[3], n(x[2])) + '$', '$' + n(x[0]) + ' = ' + n(x[2]) + '$'], 'Chaque quantité est divisée par son propre coefficient.']; },
      function (x) { return [intro(x) + 'On a versé $\\pu{' + x[3] + ' mmol}$ de ' + eqm(x[2]) + ' à l\u2019équivalence. Quelle quantité de ' + eqm(x[0]) + ' y avait-il&nbsp;?', ['$\\pu{' + x[1] + ' mmol}$', '$\\pu{' + (x[3] === 1 ? 1 : x[1] * 2) + ' mmol}$', '$\\pu{' + (x[1] + x[3] + 2) + ' mmol}$'], expl(x)]; },
      function (x) { return [intro(x) + 'Avant l\u2019équivalence, le réactif limitant est…', [eqm(x[2]), eqm(x[0]), 'ni l\u2019un ni l\u2019autre'], 'Le réactif titrant disparaît aussitôt versé&nbsp;: il est limitant.']; },
      function (x) { return [intro(x) + 'Il y avait $\\pu{' + 2 * x[1] + ' mmol}$ de ' + eqm(x[0]) + '. Quelle quantité de ' + eqm(x[2]) + ' faut-il verser pour atteindre l\u2019équivalence&nbsp;?', ['$\\pu{' + 2 * x[3] + ' mmol}$', '$\\pu{' + (x[3] === x[1] ? 7 : 2 * x[1]) + ' mmol}$', '$\\pu{' + 2 * x[1] * x[1] + ' mmol}$'], expl(x)]; },
      function (x) { return [intro(x) + 'Après l\u2019équivalence, on verse encore du réactif titrant. La quantité de produits…', ['ne change plus', 'augmente', 'diminue'], eqm(x[0]) + ' est épuisé&nbsp;: la réaction n\u2019a plus lieu.']; }];
    Quiz(root, null, 5, function () { var Q = shuffle(L.slice()); return shuffle(G.map(function (g, i) { return g(Q[i]); })); });
  })();

  /* =================== 5. Entraînement : le calcul =================== */
  (function () {
    var root = document.getElementById('tr-calcul'); if (!root) { return; }
    var qEl = $(root, '.nt-tr-q'), inp = $(root, '#trc-x'), lb = $(root, 'label'), un = $(root, '.ti-u'), bt = $(root, '[data-act="check"]'), Q = [], P = null;
    function pu(x, n, u) { return '$\\pu{' + sig(x, n).replace(/\u202F/g, '') + ' ' + u + '}$'; }
    function ve() { return Math.round(pick([82, 94, 103, 116, 125, 132, 147, 158])) / 10; }
    var R = [['Fe^2+', 5, 'MnO4-', 1], ['I2', 1, 'S2O3^2-', 2], ['SO2', 5, 'MnO4-', 2]];
    function rel(x) { return '$\\dfrac{n(\\ce{' + x[0].replace('Fe^', '{Fe}^') + '})}{' + x[1] + '} = \\dfrac{n(\\ce{' + x[2] + '})}{' + x[3] + '}$'; }
    function eqr(x) { return 'Réaction support&nbsp;: ' + eqm((x[1] > 1 ? x[1] + ' ' : '') + x[0] + ' + ' + (x[3] > 1 ? x[3] + ' ' : '') + x[2] + ' + … -> …') + '<br>'; }
    var GEN = [
      function () { var c = pick([5, 10, 20]), v = ve(), r = c * v / 1000; return { q: 'On a versé ' + pu(v, 3, 'mL') + ' d\u2019une solution titrante à ' + pu(c, 3, 'mmol*L-1') + '. Quelle quantité de réactif titrant cela représente-t-il&nbsp;?', l: '<i>n</i>&nbsp;=', u: 'mmol', r: r, c: '$n = C \\times V$, avec le volume en litres&nbsp;: $' + sig(c, 3) + ' \\times ' + sig(v / 1000, 3) + '$.' }; },
      function (x) { var n = pick([0.12, 0.15, 0.18, 0.24, 0.3]), r = n * x[1] / x[3]; return { q: eqr(x) + 'À l\u2019équivalence, on a versé ' + pu(n, 2, 'mmol') + ' de ' + eqm(x[2]) + '. Quelle quantité de ' + eqm(x[0]) + ' y avait-il&nbsp;?', l: '<i>n</i>&nbsp;=', u: 'mmol', r: r, c: rel(x) }; },
      function (x) { var c = pick([5, 10, 20]), v = ve(), va = pick([10, 20, 25]), r = x[1] / x[3] * c * v / va; return { q: eqr(x) + 'On titre ' + pu(va, 3, 'mL') + ' de solution de ' + eqm(x[0]) + ' par ' + eqm(x[2]) + ' à ' + pu(c, 3, 'mmol*L-1') + '. On lit $V_\\text{E}$ = ' + pu(v, 3, 'mL') + '. Quelle est la concentration en ' + eqm(x[0]) + '&nbsp;?', l: '<i>C</i>&nbsp;=', u: 'mmol/L', r: r, c: rel(x) + ' Donc $C = \\dfrac{' + x[1] + '}{' + x[3] + '} \\times \\dfrac{' + sig(c, 3) + ' \\times ' + sig(v, 3) + '}{' + sig(va, 3) + '}$.' }; },
      function (x) { var c = pick([10, 20]), n = pick([0.1, 0.2, 0.25]), r = n * x[3] / x[1] / c * 1000; return { q: eqr(x) + 'La prise d\u2019essai contient ' + pu(n, 3, 'mmol') + ' de ' + eqm(x[0]) + '. La solution titrante de ' + eqm(x[2]) + ' est à ' + pu(c, 3, 'mmol*L-1') + '. À quel volume attend-on l\u2019équivalence&nbsp;?', l: '<i>V</i><sub>E</sub>&nbsp;=', u: 'mL', r: r, c: rel(x) + ' On en tire $n(\\ce{' + x[2] + '})$, puis $V_\\text{E} = \\dfrac{n}{C}$.' }; },
      function () { var f = pick([5, 10, 20]), c = pick([4.2, 12.5, 15, 36]); return { q: 'Une solution trop concentrée a été diluée ' + f + '&nbsp;fois avant le titrage. On trouve ' + pu(c, 3, 'mmol*L-1') + ' pour la solution diluée. Quelle est la concentration de la solution de départ&nbsp;?', l: '<i>C</i>&nbsp;=', u: 'mmol/L', r: c * f, c: 'La solution de départ est ' + f + '&nbsp;fois plus concentrée.' }; }];
    var S = Serie(root, 5, {
      init: function () { var L = shuffle(R.slice()), i = 0; Q = GEN.map(function (f) { return f(L[i++ % 3]); }); },
      show: function (i) { P = Q[i]; qEl.innerHTML = P.q; lb.innerHTML = P.l; un.textContent = P.u; inp.value = ''; bt.disabled = false; typeset(qEl); },
      bilan: function (n, t0) { qEl.innerHTML = '<span class="nt-big-score">' + n + '&nbsp;/&nbsp;5</span><br>' + t0; }
    });
    function verif() { if (S.answered || S.fini) { return; } var x = num(inp.value); if (isNaN(x)) { S.say('Entrez un nombre, par exemple 12,5.'); return; } bt.disabled = true; S.answer(Math.abs(x - P.r) <= .025 * P.r, P.c + ' Réponse&nbsp;: <b>' + sig(P.r, 3) + '&nbsp;' + P.u + '</b>.', null); }
    bt.addEventListener('click', verif); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { verif(); } });
    S.start();
  })();

  /* =================== 6. Quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['L\u2019équivalence est l\u2019état où…', ['les réactifs ont été introduits dans les proportions stœchiométriques', 'on a versé autant de titrant que de titré', 'la burette est vide'], 'Les deux réactifs sont alors épuisés en même temps. Les quantités ne sont égales que si les coefficients le sont.'],
      ['Avant l\u2019équivalence, le réactif limitant est…', ['le réactif titrant', 'le réactif titré', 'le produit'], 'Tout ce que l\u2019on verse disparaît aussitôt.'],
      ['Le réactif titré est celui…', ['dont on cherche la quantité', 'qui est dans la burette', 'dont la concentration est connue'], 'Le réactif titrant, de concentration connue, est en général dans la burette.'],
      ['Un titrage est une méthode destructive, car…', ['l\u2019espèce titrée est consommée', 'le mélange change de couleur', 'il faut jeter la burette'], 'L\u2019espèce que l\u2019on dose est transformée par la réaction support.'],
      ['La réaction support d\u2019un titrage doit être…', ['totale, rapide et unique', 'totale, lente et unique', 'rapide et colorée'], 'Sinon, le volume versé à l\u2019équivalence ne renseigne plus sur la quantité cherchée.'],
      ['Des ions $\\ce{Fe^2+}$, presque incolores, sont titrés par des ions $\\ce{MnO4-}$, violets. À l\u2019équivalence, le mélange…', ['prend une teinte violette persistante', 'se décolore', 'devient vert'], 'Les ions $\\ce{MnO4-}$ ne disparaissent plus&nbsp;: ils s\u2019accumulent.'],
      ['Du diiode, brun, est titré par des ions thiosulfate, incolores. À l\u2019équivalence, le mélange…', ['se décolore', 'devient brun', 'ne change pas'], 'Il n\u2019y a plus de diiode, seule espèce colorée.'],
      ['On ajoute de l\u2019eau distillée dans l\u2019erlenmeyer. Le volume à l\u2019équivalence…', ['ne change pas', 'augmente', 'diminue'], 'La quantité de réactif titré reste la même&nbsp;: seule sa concentration change.'],
      ['$\\ce{5 A + 2 B -> …}$<br>A est titré par B. À l\u2019équivalence…', ['$\\dfrac{n_\\text{A}}{5} = \\dfrac{n_\\text{B,E}}{2}$', '$5\\,n_\\text{A} = 2\\,n_\\text{B,E}$', '$n_\\text{A} = n_\\text{B,E}$'], 'On divise chaque quantité par son coefficient.'],
      ['La prise d\u2019essai se prélève avec…', ['une pipette jaugée', 'une éprouvette graduée', 'un bécher'], 'Son volume intervient dans le calcul&nbsp;: il doit être connu avec précision.'],
      ['Après l\u2019équivalence, la quantité de produits…', ['reste constante', 'continue d\u2019augmenter', 'redevient nulle'], 'Le réactif titré est épuisé, la réaction n\u2019a plus lieu.'],
      ['Seul un produit est coloré. Peut-on repérer l\u2019équivalence à l\u2019œil&nbsp;?', ['mal&nbsp;: la couleur s\u2019installe peu à peu', 'oui&nbsp;: la couleur apparaît d\u2019un coup', 'oui&nbsp;: la couleur disparaît'], 'Le produit se forme dès la première goutte. À l\u2019équivalence, sa couleur cesse seulement de s\u2019intensifier.'],
      ['Doubler la concentration de la solution titrante…', ['divise par deux le volume à l\u2019équivalence', 'double le volume à l\u2019équivalence', 'ne change rien au volume'], 'Il faut la même quantité de réactif titrant, contenue dans deux fois moins de solution.']
    ], 8);
  })();

})();
</script>
