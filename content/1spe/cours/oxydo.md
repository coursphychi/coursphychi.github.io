+++
title = "Oxydo-réduction"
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
/* animations d'oxydo-réduction */
.ox-ox { color: var(--ox-ox) !important; } .ox-red { color: var(--ox-red) !important; } .ox-el { color: var(--ox-el) !important; }
.ox-w { text-align: center; } .ox-w .nt-predi-res { text-align: left; }
.ox-w table { border: 0 !important; }
.ox-w .nb, .nt-msg .nb { white-space: nowrap; }
.ox-w :is(sub, sup), .nt-msg :is(sub, sup) { font-size: 0.68em; line-height: 0; }
.ox-svg { display: block; width: 100%; height: auto; font-family: system-ui, sans-serif; }
.ox-rang { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.6em; margin: 0.9em 0 0.4em; }
.ox-cpt { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.1em 1.8em; margin: 0.4em 0 !important; }
.ox-seg { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 0.4em 0 1em; }
.ox-seg button { padding: 0.32em 0.85em; border: 1px solid var(--line); border-radius: 999px; background: #fff; color: var(--ink); font: inherit; font-size: 0.92em; cursor: pointer; }
.ox-seg button.on { background: var(--blue); border-color: var(--blue); color: #fff; }
.ox-tubes { display: grid; grid-template-columns: minmax(0, 230px) auto; gap: 1em 2.2em; align-items: center; justify-content: center; }
.ox-tab { width: auto !important; margin: 0 !important; border-collapse: separate !important; border-spacing: 5px !important; background: none !important; }
.ox-tab :is(th, td) { padding: 0 !important; border: 0 !important; background: none !important; text-align: center !important; font-weight: 500; color: var(--ink); white-space: nowrap; }
.ox-tab tbody th { padding-right: 0.7em !important; text-align: right !important; }
.ox-tab button { display: block; width: 3.1em; height: 2.3em; border: 1px solid var(--line); border-radius: 8px; background: #fff; color: #64748B; font: inherit; cursor: pointer; }
.ox-tab button:hover { border-color: var(--blue); }
.ox-tab button.oui { background: #DFF1DD; color: #25632B; font-weight: 700; } .ox-tab button.non { background: #F1F5F9; } .ox-tab button.cur { outline: 2px solid var(--blue); outline-offset: 1px; }
.ox-pas { display: inline-flex; align-items: center; border: 1px solid var(--line); border-radius: 8px; background: #fff; overflow: hidden; vertical-align: middle; }
.ox-pas button { width: 1.75em; height: 1.95em; padding: 0; border: 0; background: #EEF5FE; color: var(--blue); font: inherit; font-weight: 700; line-height: 1; cursor: pointer; touch-action: manipulation; }
.ox-pas b { min-width: 1.7em; text-align: center; font-variant-numeric: tabular-nums; }
.ox-eq { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.5em 0.7em; }
.ox-eq i { font-style: normal; }
.ox-cote { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.5em; padding: 0.55em 0.7em; border: 1px solid var(--line); border-radius: 12px; background: #F8FAFC; }
.ox-dr { display: inline-flex; align-items: center; gap: 0.7em; }
.ox-t { display: inline-flex; align-items: center; gap: 0.35em; } .ox-t.zero > b:last-child { opacity: 0.35; }
.ox-bal { width: auto !important; margin: 1em auto 0.4em !important; border-collapse: separate !important; border-spacing: 4px !important; background: none !important; }
.ox-bal :is(th, td) { padding: 0.2em 0.5em !important; border: 0 !important; background: none !important; font-weight: 500; text-align: center !important; color: var(--ink); }
.ox-bal td { min-width: 3.2em; border-radius: 6px; font-variant-numeric: tabular-nums; }
.ox-bal td.ok { background: #DFF1DD !important; } .ox-bal td.ko { background: #FBE3E0 !important; }
.ox-l { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0.35em 1em; align-items: center; padding: 0.7em 0.9em; margin: 0.6em 0; border: 1px solid var(--line); border-radius: 12px; background: #F8FAFC; text-align: left; }
.ox-ne { grid-column: 1 / -1; display: grid; grid-template-columns: 11.5em minmax(0, 1fr); gap: 0.8em; align-items: center; font-size: 0.94em; }
.ox-fois { white-space: nowrap; }
.ox-bande { display: flex; }
.ox-grp { display: flex; justify-content: space-around; box-sizing: border-box; padding: 4px 0; border: 1px solid var(--ox-ox); border-radius: 7px; background: #FBE3E0; }
.ox-l:last-child .ox-grp { border-color: var(--ox-red); background: #DCEBF9; }
.ox-grp i { flex: none; width: 11px; height: 11px; border-radius: 50%; background: #FFF3CC; border: 1px solid #C98A00; box-sizing: border-box; }
.ox-res { min-height: 1.9em; margin: 0.9em 0 0; padding: 0.35em 0.6em; font-size: 1.12em; border-radius: 12px; }
.juste .ox-res { background: #ECFDF5; } .ox-vide { color: #94A3B8; }
.nt-tr-ans label { white-space: normal; }
.nt-btn mjx-container { pointer-events: none; }   /* le clic va au bouton, pas à la formule */
:root { --ox-ox: #C73C30; --ox-red: #1B6DB6; --ox-el: #A16D00; }
.ox-somme { border: 0 !important; width: auto !important; margin: 0.6em auto !important; border-collapse: collapse !important; background: none !important; }
.ox-somme :is(td, tr) { border: 0 !important; background: none !important; }
.ox-somme td { padding: 0.35em 0.9em !important; text-align: center !important; white-space: nowrap; }
.ox-somme td + td { color: var(--slate); }
.ox-somme .tot td { border-top: 1.2px solid #64748B !important; }
.ox-aj { color: #047857; }
.ox-num { margin: 0.3em 0; padding: 0; list-style: none; counter-reset: pas; } .ox-num li { position: relative; margin: 0.4em 0; padding-left: 1.7em; counter-increment: pas; } .ox-num li::before { content: counter(pas) '.'; position: absolute; left: 0.3em; font-weight: 700; }
@media (max-width: 560px) {
  .ox-somme { font-size: 0.74em !important; } .ox-somme td { padding: 0.25em 0.3em !important; } .ox-somme mjx-container { overflow: visible !important; } .ox-long { font-size: 0.7em; } .ox-tl { font-size: 0.6em; }
  .ox-tubes { grid-template-columns: minmax(0, 1fr); } .ox-tubes .ox-svg { width: 190px; margin: 0 auto; } .ox-tab { margin: 0 auto !important; font-size: 0.88em; border-spacing: 3px !important; } .ox-tab button { width: 2.7em; } .ox-tab tbody th { padding-right: 0.3em !important; }
  .ox-l { grid-template-columns: minmax(0, 1fr); justify-items: center; text-align: center; padding: 0.6em 0.5em; } .ox-ne { width: 100%; grid-template-columns: minmax(0, 1fr); gap: 0.3em; } .ox-d { font-size: 0.93em; }
  .ox-bal { font-size: 0.92em; } .ox-grp i { width: 8px; height: 8px; }
}
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Un fil de cuivre plonge dans une solution incolore. Quelques heures plus tard, il est couvert de cristaux d'argent, et le liquide est devenu bleu. Les atomes n'ont ni disparu ni changé d'élément&nbsp;: quelque chose est donc passé du cuivre à l'argent.</p>

## Un transfert d'électrons {.nt-h2}

### L'arbre de Diane {.nt-h3}

<p>La solution incolore contient du nitrate d'argent&nbsp;: des ions argent $\ce{Ag+}$ et des ions nitrate $\ce{NO3-}$.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 570 226" role="img" aria-label="Au début, un fil de cuivre dans une solution incolore ; quelques heures plus tard, le fil est couvert de cristaux d’argent et la solution est bleue" font-family="system-ui, sans-serif"><path d="M70 74.8H200V185Q200 190 195 190H75Q70 190 70 185Z" fill="#F3F8FB"/><path d="M135 20V66C169 68.0 169 78.4 135 78.4S109 86.0 135 86.0C169 88.0 169 98.4 135 98.4S109 106.0 135 106.0C169 108.0 169 118.4 135 118.4S109 126.0 135 126.0C169 128.0 169 138.4 135 138.4S109 146.0 135 146.0C169 148.0 169 158.4 135 158.4S109 166.0 135 166.0" fill="none" stroke="#C8713A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M61 26Q70 28 70 38V185Q70 190 75 190H195Q200 190 200 185V30" fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M228 112L335.6 112.0" stroke="#64748B" stroke-width="1.2" fill="none"/><path d="M342.0 112.0L334.7 108.7L334.7 115.3Z" fill="#64748B"/><text x="285" y="100" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">quelques heures</text><path d="M370 74.8H500V185Q500 190 495 190H375Q370 190 370 185Z" fill="#BBDDF8"/><path d="M435 20V66C469 68.0 469 78.4 435 78.4S409 86.0 435 86.0C469 88.0 469 98.4 435 98.4S409 106.0 435 106.0C469 108.0 469 118.4 435 118.4S409 126.0 435 126.0C469 128.0 469 138.4 435 138.4S409 146.0 435 146.0C469 148.0 469 158.4 435 158.4S409 166.0 435 166.0" fill="none" stroke="#C8713A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><g fill="none" stroke="#7C8A97" stroke-width="1.3" stroke-linecap="round"><path d="M416.3 68.0L404.5 69.5M410.4 68.8l-5.0 -6M410.4 68.8l-5.0 6"/><path d="M439.2 70.2L450.0 72.1M444.6 71.2l5.0 -6M444.6 71.2l5.0 6"/><path d="M454.9 72.4L467.7 68.0M461.3 70.2l5.0 -6M461.3 70.2l5.0 6"/><path d="M445.4 74.7L463.6 75.7M454.5 75.2l5.0 -6M454.5 75.2l5.0 6"/><path d="M416.2 76.9L404.8 72.4M410.5 74.6l-5.0 -6M410.5 74.6l-5.0 6"/><path d="M440.0 79.1L459.0 85.7M449.5 82.4l5.0 -6M449.5 82.4l5.0 6"/><path d="M417.2 81.3L407.1 78.4M412.1 79.9l-5.0 -6M412.1 79.9l-5.0 6"/><path d="M445.2 83.5L468.8 86.7M457.0 85.1l5.0 -6M457.0 85.1l5.0 6"/><path d="M446.1 85.7L467.9 82.5M457.0 84.1l5.0 -6M457.0 84.1l5.0 6"/><path d="M428.8 88.0L418.9 93.8M423.9 90.9l-5.0 -6M423.9 90.9l-5.0 6"/><path d="M418.5 90.2L399.6 83.5M409.1 86.8l-5.0 -6M409.1 86.8l-5.0 6"/><path d="M448.2 92.4L470.5 89.9M459.4 91.2l5.0 -6M459.4 91.2l5.0 6"/><path d="M449.9 94.6L473.3 97.4M461.6 96.0l5.0 -6M461.6 96.0l5.0 6"/><path d="M420.3 96.8L398.4 108.7M409.3 102.8l-5.0 -6M409.3 102.8l-5.0 6"/><path d="M422.3 99.0L408.0 103.1M415.2 101.1l-5.0 -6M415.2 101.1l-5.0 6"/><path d="M417.7 101.3L405.1 105.1M411.4 103.2l-5.0 -6M411.4 103.2l-5.0 6"/><path d="M452.7 103.5L463.1 100.2M457.9 101.9l5.0 -6M457.9 101.9l5.0 6"/><path d="M445.6 105.7L464.0 93.7M454.8 99.7l5.0 -6M454.8 99.7l5.0 6"/><path d="M424.4 107.9L411.5 97.7M417.9 102.8l-5.0 -6M417.9 102.8l-5.0 6"/><path d="M430.3 110.1L414.8 98.7M422.6 104.4l-5.0 -6M422.6 104.4l-5.0 6"/><path d="M443.5 112.3L467.2 114.0M455.3 113.2l5.0 -6M455.3 113.2l5.0 6"/><path d="M429.8 114.6L418.5 124.0M424.2 119.3l-5.0 -6M424.2 119.3l-5.0 6"/><path d="M426.3 116.8L406.5 131.2M416.4 124.0l-5.0 -6M416.4 124.0l-5.0 6"/><path d="M452.9 119.0L462.3 114.1M457.6 116.5l5.0 -6M457.6 116.5l5.0 6"/><path d="M452.8 121.2L464.6 118.9M458.7 120.0l5.0 -6M458.7 120.0l5.0 6"/><path d="M449.3 123.4L467.1 122.4M458.2 122.9l5.0 -6M458.2 122.9l5.0 6"/><path d="M422.9 125.7L399.1 129.7M411.0 127.7l-5.0 -6M411.0 127.7l-5.0 6"/><path d="M454.0 127.9L474.4 131.7M464.2 129.8l5.0 -6M464.2 129.8l5.0 6"/><path d="M447.8 130.1L461.8 141.1M454.8 135.6l5.0 -6M454.8 135.6l5.0 6"/><path d="M426.0 132.3L403.1 142.1M414.6 137.2l-5.0 -6M414.6 137.2l-5.0 6"/><path d="M440.0 134.5L459.2 137.7M449.6 136.1l5.0 -6M449.6 136.1l5.0 6"/><path d="M444.6 136.7L464.8 135.8M454.7 136.3l5.0 -6M454.7 136.3l5.0 6"/><path d="M440.0 139.0L449.7 142.3M444.9 140.6l5.0 -6M444.9 140.6l5.0 6"/><path d="M423.7 141.2L412.7 149.5M418.2 145.3l-5.0 -6M418.2 145.3l-5.0 6"/><path d="M451.1 143.4L462.6 137.8M456.9 140.6l5.0 -6M456.9 140.6l5.0 6"/><path d="M451.4 145.6L466.4 141.3M458.9 143.4l5.0 -6M458.9 143.4l5.0 6"/><path d="M428.9 147.8L412.9 160.2M420.9 154.0l-5.0 -6M420.9 154.0l-5.0 6"/><path d="M425.8 150.0L412.0 153.0M418.9 151.5l-5.0 -6M418.9 151.5l-5.0 6"/><path d="M448.6 152.3L459.8 154.6M454.2 153.5l5.0 -6M454.2 153.5l5.0 6"/><path d="M452.0 154.5L464.9 157.7M458.4 156.1l5.0 -6M458.4 156.1l5.0 6"/><path d="M427.5 156.7L409.9 145.0M418.7 150.8l-5.0 -6M418.7 150.8l-5.0 6"/><path d="M439.5 158.9L460.2 152.0M449.9 155.5l5.0 -6M449.9 155.5l5.0 6"/><path d="M421.8 161.1L400.0 155.4M410.9 158.2l-5.0 -6M410.9 158.2l-5.0 6"/><path d="M440.4 163.3L462.2 158.4M451.3 160.9l5.0 -6M451.3 160.9l5.0 6"/><path d="M447.3 165.6L463.5 167.6M455.4 166.6l5.0 -6M455.4 166.6l5.0 6"/><path d="M443.6 167.8L463.1 166.8M453.4 167.3l5.0 -6M453.4 167.3l5.0 6"/></g><path d="M361 26Q370 28 370 38V185Q370 190 375 190H495Q500 190 500 185V30" fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><text x="135" y="214" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">solution incolore de nitrate d’argent</text><text x="435" y="214" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">solution bleue, dépôt gris</text><path d="M508 96L470 104" stroke="#64748B" stroke-width=".8"/><text x="513" y="99" font-size="12.5" fill="#64748B" text-anchor="start" font-weight="400">argent</text></svg>

<ul class="nt-facts">
<li>Le dépôt gris est de l'<b>argent métallique</b>. Des ions $\ce{Ag+}$ sont devenus des atomes $\ce{Ag}$&nbsp;: chacun a <span class="imp nt-hole">gagné</span> un électron.</li>
<li>La couleur bleue est celle des <b>ions cuivre&nbsp;II</b>. Des atomes $\ce{Cu}$ sont devenus des ions $\ce{Cu^2+}$&nbsp;: chacun a <span class="imp nt-hole">perdu</span> deux électrons.</li>
</ul>

<p>Ces deux changements s'écrivent&nbsp;:</p>
<p class="nt-center">$\ce{Cu = Cu^2+ + 2 e-}$ &nbsp;&nbsp;et&nbsp;&nbsp; $\ce{Ag+ + e- = Ag}$</p>

### Compter les électrons {.nt-h3}

<p>Les électrons ne restent pas libres dans l'eau. Ceux que le cuivre abandonne sont donc tous captés par des ions argent. Un atome de cuivre en cède deux, un ion argent n'en capte qu'un&nbsp;: il faut <b>deux ions argent pour un atome de cuivre</b>.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 540 170" role="img" aria-label="Un atome de cuivre cède deux électrons, captés par deux ions argent : il se forme un ion cuivre II et deux atomes d’argent" font-family="system-ui, sans-serif"><g><circle cx="60" cy="75" r="26" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="60" y="81.12" font-size="17" fill="#1F78C8" text-anchor="middle" font-weight="400">Cu</text></g><g><circle cx="205" cy="36" r="22" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1"/><text x="205" y="41.04" font-size="14" fill="#DC4A3D" text-anchor="middle" font-weight="400">Ag⁺</text></g><g><circle cx="205" cy="114" r="22" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1"/><text x="205" y="119.04" font-size="14" fill="#DC4A3D" text-anchor="middle" font-weight="400">Ag⁺</text></g><path d="M86 62Q130 20 174.2 30.6" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M180.0 32.0L173.7 27.1L172.1 33.5Z" fill="#B7791F"/><path d="M86 88Q130 130 174.2 119.4" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M180.0 118.0L172.1 116.5L173.7 122.9Z" fill="#B7791F"/><g><circle cx="130" cy="34" r="9" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="130" y="36.43" font-size="6.75" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><g><circle cx="130" cy="116" r="9" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="130" y="118.43" font-size="6.75" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><path d="M262 75L315.6 75.0" stroke="#64748B" stroke-width="1.2" fill="none"/><path d="M322.0 75.0L314.7 71.7L314.7 78.3Z" fill="#64748B"/><g><circle cx="385" cy="75" r="26" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1"/><text x="385" y="80.76" font-size="16" fill="#DC4A3D" text-anchor="middle" font-weight="400">Cu²⁺</text></g><g><circle cx="480" cy="36" r="22" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="480" y="41.04" font-size="14" fill="#1F78C8" text-anchor="middle" font-weight="400">Ag</text></g><g><circle cx="480" cy="114" r="22" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="480" y="119.04" font-size="14" fill="#1F78C8" text-anchor="middle" font-weight="400">Ag</text></g><text x="60" y="160" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">cède 2 électrons</text><text x="205" y="160" font-size="12.5" fill="#64748B" text-anchor="middle" font-weight="400">captent 1 électron chacun</text></svg>

<p>L'équation de la réaction s'en déduit, et les électrons n'y figurent plus&nbsp;:</p>
<p class="nt-center">$\ce{Cu + 2 Ag+ -> Cu^2+ + 2 Ag}$</p>

<p>La charge est conservée&nbsp;: $+2$ à gauche, $+2$ à droite. Quant aux ions nitrate, ils ne participent pas&nbsp;: ce sont des <b>ions spectateurs</b>.</p>

<div class="nt-lab" id="lab-arbre">
<p class="nt-tag"><i class="fa-solid fa-atom"></i>Animation</p>
<p class="nt-lab-title">À la surface du cuivre</p>
<div class="ox-w"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Une <span class="imp nt-hole">réaction d'oxydo-réduction</span> modélise une transformation au cours de laquelle des <span class="imp nt-hole">électrons</span> passent d'un réactif à un autre.</p>
</div>

## Oxydant et réducteur {.nt-h2}

### Deux rôles {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<ul class="nt-facts">
<li>Un <b class="ox-ox">oxydant</b> est une espèce capable de <span class="imp nt-hole">capter</span> des électrons.</li>
<li>Un <b class="ox-red">réducteur</b> est une espèce capable de <span class="imp nt-hole">céder</span> des électrons.</li>
</ul>
</div>

<p>Les ions argent sont ici l'oxydant&nbsp;; le cuivre est le réducteur. L'un ne va pas sans l'autre&nbsp;: pour capter un électron, il faut que quelqu'un le cède.</p>

<div class="nt-scroll"><table class="nt-t">
<thead><tr><th></th><th><span class="ox-ox">L'oxydant</span></th><th><span class="ox-red">Le réducteur</span></th></tr></thead>
<tbody>
<tr><th>avec ses électrons</th><td>il en gagne</td><td>il en perd</td></tr>
<tr><th>ce qui lui arrive</th><td>il est <b>réduit</b></td><td>il est <b>oxydé</b></td></tr>
<tr><th>sa transformation</th><td>une <b>réduction</b></td><td>une <b>oxydation</b></td></tr>
<tr><th>dans l'arbre de Diane</th><td>$\ce{Ag+ + e- = Ag}$</td><td>$\ce{Cu = Cu^2+ + 2 e-}$</td></tr>
</tbody>
</table></div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>L'oxydant <b>oxyde</b> l'autre réactif, et lui-même <b>est réduit</b>. De même, celui qui prête de l'argent en a moins à la fin.</p>
</div>

### Le couple oxydant-réducteur {.nt-h3}

<p>Lorsqu'un ion $\ce{Ag+}$ a capté un électron, il devient un atome $\ce{Ag}$. Cet atome pourrait rendre l'électron&nbsp;: il est devenu un réducteur. $\ce{Ag+}$ et $\ce{Ag}$ sont deux états d'un même élément, à un électron près.</p>

<svg class="nt-svg nt-svg-s" viewBox="0 0 430 180" role="img" aria-label="L’oxydant gagne n électrons et devient le réducteur : c’est une réduction. Le réducteur perd n électrons et devient l’oxydant : c’est une oxydation" font-family="system-ui, sans-serif"><g><circle cx="80" cy="90" r="32" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1"/><text x="80" y="96.48" font-size="18" fill="#DC4A3D" text-anchor="middle" font-weight="400">Ox</text></g><g><circle cx="350" cy="90" r="32" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="350" y="96.48" font-size="18" fill="#1F78C8" text-anchor="middle" font-weight="400">Red</text></g><path d="M108 68Q215 8 315.7 63.1" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M321.0 66.0L316.2 59.6L313.0 65.4Z" fill="#B7791F"/><path d="M321 114Q215 172 113.2 114.9" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M108.0 112.0L112.8 118.4L116.0 112.7Z" fill="#B7791F"/><text x="215" y="24" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="600">réduction</text><text x="215" y="58" font-size="12.5" fill="#B7791F" text-anchor="middle" font-weight="400">gagne <tspan font-style="italic">n</tspan> e⁻</text><text x="215" y="167" font-size="13.5" fill="#1E293B" text-anchor="middle" font-weight="600">oxydation</text><text x="215" y="131" font-size="12.5" fill="#B7791F" text-anchor="middle" font-weight="400">perd <tspan font-style="italic">n</tspan> e⁻</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un oxydant et un réducteur qui se transforment l'un en l'autre par transfert d'électrons forment un <span class="imp nt-hole">couple oxydant-réducteur</span>, noté <b class="ox-ox">Ox</b>&nbsp;/&nbsp;<b class="ox-red">Red</b>. L'<span class="imp nt-hole">oxydant</span> s'écrit toujours en premier. On dit que les deux espèces sont <b>conjuguées</b>.</p>
</div>

<p>L'arbre de Diane met en jeu les couples $\ce{Ag+ / Ag}$ et $\ce{Cu^2+ / Cu}$.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Une réaction d'oxydo-réduction a toujours lieu entre l'<span class="imp nt-hole">oxydant</span> d'un couple et le <span class="imp nt-hole">réducteur</span> d'un autre couple. Elle forme leurs deux espèces conjuguées.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 478 180" role="img" aria-label="L’oxydant du premier couple réagit avec le réducteur du second ; il se forme l’oxydant du second et le réducteur du premier" font-family="system-ui, sans-serif"><text x="40" y="41.7" font-size="26.4" fill="#64748B" text-anchor="middle" font-weight="400">(</text><g><circle cx="75" cy="34" r="24" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1"/><text x="75" y="38.9104" font-size="13.64" fill="#DC4A3D" text-anchor="middle" font-weight="400">Ox₁</text></g><text x="115" y="41.7" font-size="22" fill="#64748B" text-anchor="middle" font-weight="400">/</text><g><circle cx="155" cy="34" r="24" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="155" y="38.9104" font-size="13.64" fill="#1F78C8" text-anchor="middle" font-weight="400">Red₁</text></g><text x="190" y="41.7" font-size="26.4" fill="#64748B" text-anchor="middle" font-weight="400">)</text><text x="40" y="153.7" font-size="26.4" fill="#64748B" text-anchor="middle" font-weight="400">(</text><g><circle cx="75" cy="146" r="24" fill="#FBE3E0" stroke="#DC4A3D" stroke-width="1.1"/><text x="75" y="150.91" font-size="13.64" fill="#DC4A3D" text-anchor="middle" font-weight="400">Ox₂</text></g><text x="115" y="153.7" font-size="22" fill="#64748B" text-anchor="middle" font-weight="400">/</text><g><circle cx="155" cy="146" r="24" fill="#DCEBF9" stroke="#1F78C8" stroke-width="1.1"/><text x="155" y="150.91" font-size="13.64" fill="#1F78C8" text-anchor="middle" font-weight="400">Red₂</text></g><text x="190" y="153.7" font-size="26.4" fill="#64748B" text-anchor="middle" font-weight="400">)</text><path d="M88 58C125 82 140 96 140 106C140 116 90 116 90 106C90 94 110 84 136 66" fill="none" stroke="#B7791F" stroke-width="1.4" stroke-linecap="round"/><path d="M142.0 62.0L133.2 63.7L137.3 69.7Z" fill="#B7791F"/><text x="232" y="38" font-size="12.5" fill="#64748B" text-anchor="start" font-weight="400">l’oxydant du premier couple réagit…</text><text x="232" y="150" font-size="12.5" fill="#64748B" text-anchor="start" font-weight="400">… avec le réducteur du second</text></svg>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">D'où viennent ces mots&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Les forgerons <b>réduisaient</b> le minerai&nbsp;: en lui arrachant son oxygène, ils passaient de $\pu{160 g}$ d'oxyde de fer $\ce{Fe2O3}$ à $\pu{112 g}$ de fer. La masse diminuait. À l'inverse, le fer qui rouille prend de l'<b>oxygène</b>&nbsp;: il est <b>oxydé</b>.</p>
<svg class="nt-svg nt-svg-s" viewBox="0 0 330 150" role="img" aria-label="160 g d’oxyde de fer donnent 112 g de fer par réduction ; l’oxydation est la transformation inverse" font-family="system-ui, sans-serif"><rect x="28" y="22.8" width="70" height="99.2" rx="5" fill="#F3D3C5" stroke="#B4502A"/><text x="63" y="15.8" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="600">160 g</text><text x="63" y="141" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">rouille</text><rect x="232" y="52.6" width="70" height="69.4" rx="5" fill="#E2E8F0" stroke="#64748B"/><text x="267" y="45.56" font-size="14" fill="#1E293B" text-anchor="middle" font-weight="600">112 g</text><text x="267" y="141" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">fer</text><path d="M116 66L207.6 66.0" stroke="#64748B" stroke-width="1.2" fill="none"/><path d="M214.0 66.0L206.7 62.7L206.7 69.3Z" fill="#64748B"/><text x="165" y="56" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="600">réduction</text><path d="M214 92Q165 118 121.3 94.8" stroke="#64748B" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M116.0 92.0L120.9 98.3L124.0 92.5Z" fill="#64748B"/><text x="165" y="127" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="600">oxydation</text></svg>
<p>Du côté des électrons, dans l'oxyde de fer, le fer est à l'état d'ions $\ce{Fe^3+}$. Retrouver le métal, c'est lui rendre 3&nbsp;électrons par atome. L'oxygène n'est donc qu'un preneur d'électrons parmi d'autres, et le mot «&nbsp;oxydant&nbsp;» s'applique aussi au dichlore ou aux ions argent, qui n'en contiennent pas.</p>
</div>
</details>

### Qui cède à qui&nbsp;? {.nt-h3}

<p>Il ne suffit pas de mettre en présence un oxydant et un réducteur pour qu'ils réagissent. Certains métaux cèdent leurs électrons plus facilement que d'autres, et seule l'<b>expérience</b> permet de le savoir.</p>

<div class="nt-lab" id="lab-tubes">
<p class="nt-tag"><i class="fa-solid fa-vial"></i>Animation</p>
<p class="nt-lab-title">Quatre lames, quatre solutions</p>
<div class="ox-w"></div>
</div>

<div class="nt-lab nt-quizlab" id="tr-roles">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Identifier les rôles</p>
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

## La demi-équation électronique {.nt-h2}

### Une écriture qui fait apparaître les électrons {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">demi-équation électronique</span> d'un couple traduit le passage de l'oxydant à son réducteur conjugué, ou l'inverse, en faisant apparaître les électrons échangés. Les électrons sont toujours écrits du côté de l'<span class="imp nt-hole">oxydant</span>.</p>
</div>

<ul class="nt-facts">
<li>Si l'oxydant réagit, c'est une <b>réduction</b>&nbsp;: <b class="ox-ox">Ox</b> + $n\,\ce{e-}$ = <b class="ox-red">Red</b></li>
<li>Si le réducteur réagit, c'est une <b>oxydation</b>&nbsp;: <b class="ox-red">Red</b> = <b class="ox-ox">Ox</b> + $n\,\ce{e-}$</li>
</ul>

<p>Le signe ${=}$ remplace la flèche. Une demi-équation est un bilan&nbsp;: elle dit combien d'électrons sont échangés, sans décrire le trajet de chacun d'eux.</p>

### L'ajuster en quatre étapes {.nt-h3}

<p>Pour un couple comme $\ce{Fe^3+ / Fe^2+}$, il suffit de compter les charges&nbsp;: $\ce{Fe^3+ + e- = Fe^2+}$. Lorsque l'oxydant contient de l'oxygène, l'eau et les ions $\ce{H+}$ de la solution participent. Prenons le couple $\ce{MnO4- / Mn^2+}$, dont l'oxydant est l'ion permanganate, d'un violet intense.</p>

<ol class="nt-steps">
<li><p class="nt-step-t">L'élément commun</p><p>Un manganèse de chaque côté&nbsp;: rien à changer.</p><p class="nt-center">$\ce{MnO4-}$ &nbsp;⋯&nbsp; $\ce{Mn^2+}$</p></li>
<li><p class="nt-step-t">L'oxygène, avec des molécules d'<span class="imp nt-hole">eau</span></p><p>Il y a 4&nbsp;O à gauche, et aucun à droite.</p><p class="nt-center">$\ce{MnO4-}$ &nbsp;⋯&nbsp; $\ce{Mn^2+}$ + <span class="ox-aj">$\ce{4 H2O}$</span></p></li>
<li><p class="nt-step-t">L'hydrogène, avec des ions <span class="imp nt-hole">$\ce{H+}$</span></p><p>L'eau a apporté 8&nbsp;H à droite.</p><p class="nt-center">$\ce{MnO4-}$ + <span class="ox-aj">$\ce{8 H+}$</span> &nbsp;⋯&nbsp; $\ce{Mn^2+ + 4 H2O}$</p></li>
<li><p class="nt-step-t">La charge, avec des <span class="imp nt-hole">électrons</span></p><p>À gauche, ${-1 + 8 = +7}$. À droite, $+2$. Chaque électron fait baisser la charge de&nbsp;1&nbsp;: il en faut 5.</p><p class="nt-center">$\ce{MnO4- + 8 H+}$ + <span class="ox-aj">$\ce{5 e-}$</span> $= \ce{Mn^2+ + 4 H2O}$</p></li>
</ol>

<svg class="nt-svg nt-svg-m" viewBox="0 0 544 140" role="img" aria-label="Sur un axe des charges, cinq électrons font passer de +7 à +2" font-family="system-ui, sans-serif"><path d="M26 78H514" stroke="#1E293B" stroke-width="1.2"/><path d="M528.0 78.0L520.7 74.7L520.7 81.3Z" fill="#1E293B"/><path d="M40 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="40" y="102" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">0</text><path d="M98 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="98" y="102" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">+1</text><path d="M156 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="156" y="102" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="600">+2</text><path d="M214 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="214" y="102" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">+3</text><path d="M272 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="272" y="102" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">+4</text><path d="M330 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="330" y="102" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">+5</text><path d="M388 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="388" y="102" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">+6</text><path d="M446 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="446" y="102" font-size="13" fill="#1E293B" text-anchor="middle" font-weight="600">+7</text><path d="M504 73V83" stroke="#1E293B" stroke-width="1.1"/><text x="504" y="102" font-size="13" fill="#64748B" text-anchor="middle" font-weight="400">+8</text><path d="M443 68Q417.0 26 395.1 62.8" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M392.0 68.0L398.5 63.4L392.9 60.1Z" fill="#B7791F"/><g><circle cx="417" cy="44" r="9" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="417" y="46.43" font-size="6.75" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><path d="M385 68Q359.0 26 337.1 62.8" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M334.0 68.0L340.5 63.4L334.9 60.1Z" fill="#B7791F"/><g><circle cx="359" cy="44" r="9" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="359" y="46.43" font-size="6.75" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><path d="M327 68Q301.0 26 279.1 62.8" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M276.0 68.0L282.5 63.4L276.9 60.1Z" fill="#B7791F"/><g><circle cx="301" cy="44" r="9" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="301" y="46.43" font-size="6.75" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><path d="M269 68Q243.0 26 221.1 62.8" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M218.0 68.0L224.5 63.4L218.9 60.1Z" fill="#B7791F"/><g><circle cx="243" cy="44" r="9" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="243" y="46.43" font-size="6.75" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><path d="M211 68Q185.0 26 163.1 62.8" stroke="#B7791F" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M160.0 68.0L166.5 63.4L160.9 60.1Z" fill="#B7791F"/><g><circle cx="185" cy="44" r="9" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="185" y="46.43" font-size="6.75" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><text x="446" y="126" font-size="12.5" fill="#1E293B" text-anchor="middle" font-weight="400">côté MnO₄⁻</text><text x="156" y="126" font-size="12.5" fill="#1E293B" text-anchor="middle" font-weight="400">côté Mn²⁺</text></svg>
<p class="nt-cap">De $+7$ à $+2$, il y a cinq pas, donc cinq électrons, ajoutés du côté le plus positif.</p>

<p>L'ordre compte&nbsp;: l'eau apporte de l'hydrogène, les ions $\ce{H+}$ apportent des charges, et les électrons, qui n'apportent aucun élément, viennent en dernier.</p>

<div class="nt-lab" id="lab-demi">
<p class="nt-tag"><i class="fa-solid fa-scale-balanced"></i>Animation</p>
<p class="nt-lab-title">Équilibrer les deux côtés</p>
<div class="ox-w"></div>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: dans l'autre sens</p>
<p>Le monoxyde d'azote $\ce{NO}$ est oxydé en ions nitrate $\ce{NO3-}$. Le réducteur est à gauche&nbsp;:</p>
<ul class="nt-facts">
<li>l'azote est déjà ajusté&nbsp;: $\ce{NO}$ &nbsp;⋯&nbsp; $\ce{NO3-}$&nbsp;;</li>
<li>il manque 2&nbsp;O à gauche&nbsp;: $\ce{NO + 2 H2O}$ &nbsp;⋯&nbsp; $\ce{NO3-}$&nbsp;;</li>
<li>il manque 4&nbsp;H à droite&nbsp;: $\ce{NO + 2 H2O}$ &nbsp;⋯&nbsp; $\ce{NO3- + 4 H+}$&nbsp;;</li>
<li>la charge vaut 0 à gauche et $+3$ à droite&nbsp;: $\ce{NO + 2 H2O = NO3- + 4 H+ + 3 e-}$.</li>
</ul>
</div>

## L'équation de la réaction {.nt-h2}

### Autant d'électrons cédés que captés {.nt-h3}

<p>L'aluminium réagit avec le diiode. Un atome $\ce{Al}$ cède 3&nbsp;électrons, une molécule $\ce{I2}$ en capte 2. Pour que tous les électrons cédés soient captés, il faut <b>2&nbsp;atomes d'aluminium pour 3&nbsp;molécules de diiode</b>&nbsp;: 6&nbsp;électrons dans les deux cas.</p>

<svg class="nt-svg nt-svg-s" viewBox="0 0 348 114" role="img" aria-label="2 atomes d’aluminium cèdent deux fois 3 électrons ; 3 molécules de diiode captent trois fois 2 électrons" font-family="system-ui, sans-serif"><text x="112" y="30.92" font-size="11.96" fill="#64748B" text-anchor="end" font-weight="400">cèdent</text><text x="112" y="45.92" font-size="13.26" fill="#1F78C8" text-anchor="end" font-weight="600">2 Al</text><rect x="133" y="20" width="96" height="26" rx="7" fill="#DCEBF9" fill-opacity="1" stroke="#1F78C8" stroke-width="1"/><g><circle cx="147" cy="33" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="147" y="35.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><g><circle cx="181" cy="33" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="181" y="35.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><g><circle cx="215" cy="33" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="215" y="35.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><rect x="235" y="20" width="96" height="26" rx="7" fill="#DCEBF9" fill-opacity="1" stroke="#1F78C8" stroke-width="1"/><g><circle cx="249" cy="33" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="249" y="35.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><g><circle cx="283" cy="33" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="283" y="35.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><g><circle cx="317" cy="33" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="317" y="35.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><text x="112" y="80.92" font-size="11.96" fill="#64748B" text-anchor="end" font-weight="400">captent</text><text x="112" y="95.92" font-size="13.26" fill="#DC4A3D" text-anchor="end" font-weight="600">3 I₂</text><rect x="133" y="70" width="62" height="26" rx="7" fill="#FBE3E0" fill-opacity="1" stroke="#DC4A3D" stroke-width="1"/><g><circle cx="147" cy="83" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="147" y="85.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><g><circle cx="181" cy="83" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="181" y="85.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><rect x="201" y="70" width="62" height="26" rx="7" fill="#FBE3E0" fill-opacity="1" stroke="#DC4A3D" stroke-width="1"/><g><circle cx="215" cy="83" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="215" y="85.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><g><circle cx="249" cy="83" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="249" y="85.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><rect x="269" y="70" width="62" height="26" rx="7" fill="#FBE3E0" fill-opacity="1" stroke="#DC4A3D" stroke-width="1"/><g><circle cx="283" cy="83" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="283" y="85.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g><g><circle cx="317" cy="83" r="10" fill="#FFF3CC" stroke="#B7791F" stroke-width="1.1"/><text x="317" y="85.7" font-size="7.5" fill="#B7791F" text-anchor="middle" font-weight="400">e⁻</text></g></svg>

<p>On multiplie donc chaque demi-équation, puis on les additionne&nbsp;:</p>

<div class="nt-scroll"><table class="ox-somme">
<tbody>
<tr><td>$\ce{I2 + 2 e- = 2 I-}$</td><td>$\times\,3$</td></tr>
<tr><td>$\ce{Al = Al^3+ + 3 e-}$</td><td>$\times\,2$</td></tr>
<tr class="tot"><td>$\ce{3 I2 + 2 Al -> 6 I- + 2 Al^3+}$</td><td></td></tr>
</tbody>
</table></div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ol class="ox-num">
<li>Repérer l'oxydant et le réducteur qui réagissent, chacun dans son couple.</li>
<li>Écrire les deux demi-équations dans le sens où elles ont lieu, réactif à gauche.</li>
<li>Les multiplier pour avoir <span class="imp nt-hole">autant d'électrons</span> cédés que captés.</li>
<li>Les additionner&nbsp;: les électrons <span class="imp nt-hole">disparaissent</span> du bilan. Simplifier $\ce{H+}$ et $\ce{H2O}$ s'ils figurent des deux côtés.</li>
</ol>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: une solution qui se décolore</p>
<p>Le dioxyde de soufre $\ce{SO2}$ décolore une solution de permanganate. Couples&nbsp;: $\ce{MnO4- / Mn^2+}$ et $\ce{SO4^2- / SO2}$.</p>
<div class="nt-scroll"><table class="ox-somme">
<tbody>
<tr><td>$\ce{MnO4- + 8 H+ + 5 e- = Mn^2+ + 4 H2O}$</td><td>$\times\,2$</td></tr>
<tr><td>$\ce{SO2 + 2 H2O = SO4^2- + 4 H+ + 2 e-}$</td><td>$\times\,5$</td></tr>
</tbody>
</table></div>
<p>Avec 10&nbsp;électrons échangés, la somme contient 16&nbsp;$\ce{H+}$ à gauche et 20 à droite, 10&nbsp;$\ce{H2O}$ à gauche et 8 à droite. On ne garde que la différence&nbsp;:</p>
<p class="nt-center ox-long">$\ce{2 MnO4- + 5 SO2 + 2 H2O -> 2 Mn^2+ + 5 SO4^2- + 4 H+}$</p>
<p>Vérification sur les charges&nbsp;: $-2$ à gauche, ${+4 - 10 + 4 = -2}$ à droite.</p>
</div>

<div class="nt-lab" id="lab-combine">
<p class="nt-tag"><i class="fa-solid fa-link"></i>Animation</p>
<p class="nt-lab-title">Faire correspondre les électrons</p>
<div class="ox-w"></div>
</div>

<div class="nt-lab nt-trainer" id="tr-nombres">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Trouver le bon nombre</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q nt-tr-q"></p>
<div class="nt-tr-ans"><span class="nt-champ"><label for="trn-x">?&nbsp;=</label><input id="trn-x" type="text" inputmode="numeric" autocomplete="off" placeholder="ex. 3"></span><button type="button" class="nt-btn nt-btn-main" data-act="check"><i class="fa-solid fa-check"></i>&nbsp; Valider</button></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn" data-act="next">Question suivante</button></div>
</div>

### De l'équation aux quantités {.nt-h3}

<p>L'équation obtenue s'utilise comme toutes les autres, avec un <a href="../avancement">tableau d'avancement</a>.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice&nbsp;: combien d'argent sur le fil&nbsp;?</p>
<p>Un fil de cuivre de masse $\pu{1,27 g}$ est plongé dans $\pu{100 mL}$ d'une solution d'ions argent à $\pu{0,100 mol*L-1}$. La transformation est totale.</p>
<p>$M(\ce{Cu}) = \pu{63,5 g*mol-1}$, $M(\ce{Ag}) = \pu{107,9 g*mol-1}$.</p>
<ul class="nt-facts">
<li>Quel est le réactif limitant&nbsp;?</li>
<li>Quelle masse d'argent se dépose&nbsp;? Le fil est-il plus lourd ou plus léger à la fin&nbsp;?</li>
<li>Quelle est la concentration finale en ions $\ce{Cu^2+}$&nbsp;?</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">1,08 g d'argent, et un fil plus lourd</span></summary>
<div class="nt-d-body">
<p><b>Quantités initiales&nbsp;:</b><br>
$n(\ce{Cu}) = \dfrac{\pu{1,27 g}}{\pu{63,5 g*mol-1}} = \pu{2,00E-2 mol}$ et $n(\ce{Ag+}) = \pu{0,100 mol*L-1} \times \pu{0,100 L} = \pu{1,00E-2 mol}$.</p>
<p><b>Réactif limitant&nbsp;:</b> $\ce{Cu + 2 Ag+ -> Cu^2+ + 2 Ag}$<br>
${\dfrac{\pu{2,00E-2}}{1} = \pu{2,00E-2}}$ et ${\dfrac{\pu{1,00E-2}}{2} = \pu{5,00E-3}}$. Donc ${x_\text{max} = \pu{5,00E-3 mol}}$, et les ions argent sont limitants.</p>
<p><b>Masse d'argent&nbsp;:</b> $n(\ce{Ag}) = 2\,x_\text{max} = \pu{1,00E-2 mol}$, donc $m = \pu{1,00E-2 mol} \times \pu{107,9 g*mol-1} = \pu{1,08 g}$.</p>
<p><b>Masse du fil&nbsp;:</b> il a perdu $\pu{5,00E-3 mol}$ de cuivre, soit $\pu{0,318 g}$, et gagné $\pu{1,08 g}$ d'argent. Il est donc plus lourd de $\pu{0,76 g}$.</p>
<p><b>Ions cuivre&nbsp;II&nbsp;:</b> $C = \dfrac{\pu{5,00E-3 mol}}{\pu{0,100 L}} = \pu{5,00E-2 mol*L-1}$.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice&nbsp;: les premiers alcootests</p>
<p>Le conducteur soufflait dans un tube rempli de cristaux orange de dichromate $\ce{Cr2O7^2-}$, en milieu acide. L'éthanol $\ce{C2H6O}$ de l'air expiré les transformait en ions chrome $\ce{Cr^3+}$, verts.</p>
<svg class="nt-svg nt-svg-s" viewBox="0 0 420 96" role="img" aria-label="Avant de souffler, les cristaux du tube sont orange ; après passage d’air alcoolisé, une partie des cristaux est verte" font-family="system-ui, sans-serif"><rect x="20" y="12" width="230" height="26" rx="13.0" fill="#F8FAFC" fill-opacity="1" stroke="#94A3B8" stroke-width="1.2"/><circle cx="91.2" cy="18.7" r="2.6" fill="#F6B26B"/><circle cx="117.7" cy="19.5" r="2.6" fill="#F6B26B"/><circle cx="63.0" cy="23.4" r="2.6" fill="#F6B26B"/><circle cx="204.4" cy="29.8" r="2.6" fill="#F6B26B"/><circle cx="179.0" cy="20.6" r="2.6" fill="#F6B26B"/><circle cx="141.1" cy="21.4" r="2.6" fill="#F6B26B"/><circle cx="80.7" cy="18.7" r="2.6" fill="#F6B26B"/><circle cx="87.6" cy="31.8" r="2.6" fill="#F6B26B"/><circle cx="189.6" cy="29.9" r="2.6" fill="#F6B26B"/><circle cx="184.9" cy="20.1" r="2.6" fill="#F6B26B"/><circle cx="103.4" cy="27.0" r="2.6" fill="#F6B26B"/><circle cx="173.5" cy="30.7" r="2.6" fill="#F6B26B"/><circle cx="198.1" cy="18.4" r="2.6" fill="#F6B26B"/><circle cx="152.6" cy="27.7" r="2.6" fill="#F6B26B"/><circle cx="136.0" cy="19.8" r="2.6" fill="#F6B26B"/><circle cx="130.6" cy="18.4" r="2.6" fill="#F6B26B"/><circle cx="207.1" cy="30.8" r="2.6" fill="#F6B26B"/><circle cx="142.9" cy="21.8" r="2.6" fill="#F6B26B"/><circle cx="202.9" cy="26.2" r="2.6" fill="#F6B26B"/><circle cx="198.5" cy="30.6" r="2.6" fill="#F6B26B"/><circle cx="136.4" cy="23.6" r="2.6" fill="#F6B26B"/><circle cx="151.4" cy="23.9" r="2.6" fill="#F6B26B"/><circle cx="78.8" cy="21.9" r="2.6" fill="#F6B26B"/><circle cx="186.9" cy="17.7" r="2.6" fill="#F6B26B"/><circle cx="59.7" cy="27.0" r="2.6" fill="#F6B26B"/><circle cx="98.6" cy="25.6" r="2.6" fill="#F6B26B"/><circle cx="130.2" cy="22.5" r="2.6" fill="#F6B26B"/><circle cx="217.5" cy="20.1" r="2.6" fill="#F6B26B"/><circle cx="120.5" cy="20.2" r="2.6" fill="#F6B26B"/><circle cx="157.0" cy="21.4" r="2.6" fill="#F6B26B"/><circle cx="111.1" cy="29.0" r="2.6" fill="#F6B26B"/><circle cx="105.2" cy="25.9" r="2.6" fill="#F6B26B"/><circle cx="202.1" cy="18.6" r="2.6" fill="#F6B26B"/><circle cx="62.2" cy="20.7" r="2.6" fill="#F6B26B"/><circle cx="179.0" cy="26.8" r="2.6" fill="#F6B26B"/><circle cx="91.4" cy="22.3" r="2.6" fill="#F6B26B"/><circle cx="81.5" cy="24.3" r="2.6" fill="#F6B26B"/><circle cx="59.1" cy="28.2" r="2.6" fill="#F6B26B"/><circle cx="200.7" cy="32.3" r="2.6" fill="#F6B26B"/><circle cx="174.0" cy="32.4" r="2.6" fill="#F6B26B"/><circle cx="55.0" cy="21.6" r="2.6" fill="#F6B26B"/><circle cx="212.4" cy="29.4" r="2.6" fill="#F6B26B"/><circle cx="120.1" cy="32.1" r="2.6" fill="#F6B26B"/><circle cx="155.0" cy="30.1" r="2.6" fill="#F6B26B"/><circle cx="100.7" cy="20.1" r="2.6" fill="#F6B26B"/><circle cx="125.7" cy="19.2" r="2.6" fill="#F6B26B"/><circle cx="115.4" cy="32.4" r="2.6" fill="#F6B26B"/><circle cx="107.0" cy="17.2" r="2.6" fill="#F6B26B"/><circle cx="59.4" cy="19.7" r="2.6" fill="#F6B26B"/><circle cx="182.1" cy="22.8" r="2.6" fill="#F6B26B"/><circle cx="100.2" cy="18.6" r="2.6" fill="#F6B26B"/><circle cx="215.0" cy="23.8" r="2.6" fill="#F6B26B"/><circle cx="86.5" cy="17.9" r="2.6" fill="#F6B26B"/><circle cx="61.2" cy="19.7" r="2.6" fill="#F6B26B"/><circle cx="164.4" cy="19.4" r="2.6" fill="#F6B26B"/><circle cx="58.8" cy="24.9" r="2.6" fill="#F6B26B"/><circle cx="93.3" cy="33.0" r="2.6" fill="#F6B26B"/><circle cx="72.3" cy="25.5" r="2.6" fill="#F6B26B"/><circle cx="180.4" cy="23.5" r="2.6" fill="#F6B26B"/><circle cx="216.0" cy="24.6" r="2.6" fill="#F6B26B"/><circle cx="92.1" cy="23.6" r="2.6" fill="#F6B26B"/><circle cx="58.1" cy="23.7" r="2.6" fill="#F6B26B"/><circle cx="93.3" cy="31.2" r="2.6" fill="#F6B26B"/><circle cx="190.0" cy="25.0" r="2.6" fill="#F6B26B"/><circle cx="57.3" cy="21.1" r="2.6" fill="#F6B26B"/><circle cx="92.2" cy="20.3" r="2.6" fill="#F6B26B"/><circle cx="90.4" cy="30.9" r="2.6" fill="#F6B26B"/><circle cx="75.5" cy="17.8" r="2.6" fill="#F6B26B"/><circle cx="206.1" cy="26.0" r="2.6" fill="#F6B26B"/><circle cx="216.4" cy="23.4" r="2.6" fill="#F6B26B"/><circle cx="201.6" cy="27.5" r="2.6" fill="#F6B26B"/><circle cx="183.3" cy="28.9" r="2.6" fill="#F6B26B"/><circle cx="134.1" cy="18.5" r="2.6" fill="#F6B26B"/><circle cx="87.0" cy="31.0" r="2.6" fill="#F6B26B"/><circle cx="201.4" cy="31.8" r="2.6" fill="#F6B26B"/><circle cx="107.9" cy="27.5" r="2.6" fill="#F6B26B"/><circle cx="184.7" cy="27.3" r="2.6" fill="#F6B26B"/><circle cx="187.3" cy="25.4" r="2.6" fill="#F6B26B"/><circle cx="160.7" cy="28.0" r="2.6" fill="#F6B26B"/><circle cx="96.5" cy="31.8" r="2.6" fill="#F6B26B"/><circle cx="210.7" cy="18.2" r="2.6" fill="#F6B26B"/><circle cx="213.2" cy="32.4" r="2.6" fill="#F6B26B"/><circle cx="162.9" cy="17.7" r="2.6" fill="#F6B26B"/><circle cx="201.2" cy="19.0" r="2.6" fill="#F6B26B"/><circle cx="212.8" cy="27.7" r="2.6" fill="#F6B26B"/><circle cx="62.0" cy="19.7" r="2.6" fill="#F6B26B"/><circle cx="157.4" cy="26.1" r="2.6" fill="#F6B26B"/><circle cx="175.9" cy="31.8" r="2.6" fill="#F6B26B"/><circle cx="88.3" cy="17.1" r="2.6" fill="#F6B26B"/><circle cx="205.1" cy="17.2" r="2.6" fill="#F6B26B"/><circle cx="197.5" cy="18.9" r="2.6" fill="#F6B26B"/><circle cx="186.4" cy="29.5" r="2.6" fill="#F6B26B"/><circle cx="197.7" cy="25.8" r="2.6" fill="#F6B26B"/><circle cx="197.9" cy="20.2" r="2.6" fill="#F6B26B"/><circle cx="163.5" cy="22.3" r="2.6" fill="#F6B26B"/><circle cx="200.0" cy="29.4" r="2.6" fill="#F6B26B"/><circle cx="130.3" cy="25.4" r="2.6" fill="#F6B26B"/><circle cx="56.4" cy="17.5" r="2.6" fill="#F6B26B"/><circle cx="150.7" cy="24.8" r="2.6" fill="#F6B26B"/><circle cx="195.5" cy="26.7" r="2.6" fill="#F6B26B"/><circle cx="75.0" cy="22.8" r="2.6" fill="#F6B26B"/><circle cx="179.4" cy="25.4" r="2.6" fill="#F6B26B"/><circle cx="53.8" cy="30.4" r="2.6" fill="#F6B26B"/><circle cx="189.4" cy="18.4" r="2.6" fill="#F6B26B"/><circle cx="142.2" cy="23.1" r="2.6" fill="#F6B26B"/><circle cx="182.7" cy="22.0" r="2.6" fill="#F6B26B"/><circle cx="90.8" cy="24.8" r="2.6" fill="#F6B26B"/><circle cx="212.4" cy="18.5" r="2.6" fill="#F6B26B"/><circle cx="71.0" cy="26.9" r="2.6" fill="#F6B26B"/><circle cx="199.0" cy="25.2" r="2.6" fill="#F6B26B"/><circle cx="124.0" cy="30.7" r="2.6" fill="#F6B26B"/><circle cx="180.9" cy="18.1" r="2.6" fill="#F6B26B"/><circle cx="198.3" cy="20.1" r="2.6" fill="#F6B26B"/><circle cx="102.2" cy="30.4" r="2.6" fill="#F6B26B"/><circle cx="122.1" cy="29.8" r="2.6" fill="#F6B26B"/><circle cx="79.8" cy="31.0" r="2.6" fill="#F6B26B"/><circle cx="81.3" cy="19.4" r="2.6" fill="#F6B26B"/><circle cx="134.0" cy="22.4" r="2.6" fill="#F6B26B"/><circle cx="141.9" cy="31.5" r="2.6" fill="#F6B26B"/><circle cx="169.9" cy="17.1" r="2.6" fill="#F6B26B"/><circle cx="103.8" cy="25.7" r="2.6" fill="#F6B26B"/><circle cx="132.8" cy="28.4" r="2.6" fill="#F6B26B"/><circle cx="132.4" cy="18.2" r="2.6" fill="#F6B26B"/><circle cx="92.7" cy="30.6" r="2.6" fill="#F6B26B"/><circle cx="111.2" cy="29.3" r="2.6" fill="#F6B26B"/><circle cx="215.6" cy="27.0" r="2.6" fill="#F6B26B"/><circle cx="164.3" cy="26.8" r="2.6" fill="#F6B26B"/><circle cx="104.0" cy="31.6" r="2.6" fill="#F6B26B"/><circle cx="129.5" cy="31.6" r="2.6" fill="#F6B26B"/><circle cx="102.7" cy="30.9" r="2.6" fill="#F6B26B"/><circle cx="182.6" cy="26.8" r="2.6" fill="#F6B26B"/><circle cx="125.4" cy="19.3" r="2.6" fill="#F6B26B"/><circle cx="180.0" cy="22.8" r="2.6" fill="#F6B26B"/><circle cx="161.9" cy="19.1" r="2.6" fill="#F6B26B"/><circle cx="65.7" cy="19.3" r="2.6" fill="#F6B26B"/><circle cx="186.3" cy="19.8" r="2.6" fill="#F6B26B"/><circle cx="201.7" cy="23.0" r="2.6" fill="#F6B26B"/><circle cx="147.6" cy="22.6" r="2.6" fill="#F6B26B"/><circle cx="155.1" cy="18.5" r="2.6" fill="#F6B26B"/><circle cx="118.8" cy="32.0" r="2.6" fill="#F6B26B"/><circle cx="81.8" cy="27.5" r="2.6" fill="#F6B26B"/><circle cx="106.2" cy="21.8" r="2.6" fill="#F6B26B"/><circle cx="55.8" cy="17.3" r="2.6" fill="#F6B26B"/><circle cx="209.6" cy="30.3" r="2.6" fill="#F6B26B"/><circle cx="185.0" cy="29.9" r="2.6" fill="#F6B26B"/><circle cx="210.3" cy="19.5" r="2.6" fill="#F6B26B"/><circle cx="149.0" cy="24.9" r="2.6" fill="#F6B26B"/><circle cx="147.3" cy="32.0" r="2.6" fill="#F6B26B"/><circle cx="178.2" cy="32.5" r="2.6" fill="#F6B26B"/><circle cx="71.4" cy="27.4" r="2.6" fill="#F6B26B"/><text x="264" y="29.68" font-size="13" fill="#64748B" text-anchor="start" font-weight="400">avant de souffler</text><rect x="20" y="56" width="230" height="26" rx="13.0" fill="#F8FAFC" fill-opacity="1" stroke="#94A3B8" stroke-width="1.2"/><circle cx="91.2" cy="62.7" r="2.6" fill="#8CC79B"/><circle cx="117.7" cy="63.5" r="2.6" fill="#8CC79B"/><circle cx="63.0" cy="67.4" r="2.6" fill="#8CC79B"/><circle cx="204.4" cy="73.8" r="2.6" fill="#F6B26B"/><circle cx="179.0" cy="64.6" r="2.6" fill="#F6B26B"/><circle cx="141.1" cy="65.4" r="2.6" fill="#F6B26B"/><circle cx="80.7" cy="62.7" r="2.6" fill="#8CC79B"/><circle cx="87.6" cy="75.8" r="2.6" fill="#8CC79B"/><circle cx="189.6" cy="73.9" r="2.6" fill="#F6B26B"/><circle cx="184.9" cy="64.1" r="2.6" fill="#F6B26B"/><circle cx="103.4" cy="71.0" r="2.6" fill="#8CC79B"/><circle cx="173.5" cy="74.7" r="2.6" fill="#F6B26B"/><circle cx="198.1" cy="62.4" r="2.6" fill="#F6B26B"/><circle cx="152.6" cy="71.7" r="2.6" fill="#F6B26B"/><circle cx="136.0" cy="63.8" r="2.6" fill="#F6B26B"/><circle cx="130.6" cy="62.4" r="2.6" fill="#F6B26B"/><circle cx="207.1" cy="74.8" r="2.6" fill="#F6B26B"/><circle cx="142.9" cy="65.8" r="2.6" fill="#F6B26B"/><circle cx="202.9" cy="70.2" r="2.6" fill="#F6B26B"/><circle cx="198.5" cy="74.6" r="2.6" fill="#F6B26B"/><circle cx="136.4" cy="67.6" r="2.6" fill="#F6B26B"/><circle cx="151.4" cy="67.9" r="2.6" fill="#F6B26B"/><circle cx="78.8" cy="65.9" r="2.6" fill="#8CC79B"/><circle cx="186.9" cy="61.7" r="2.6" fill="#F6B26B"/><circle cx="59.7" cy="71.0" r="2.6" fill="#8CC79B"/><circle cx="98.6" cy="69.6" r="2.6" fill="#8CC79B"/><circle cx="130.2" cy="66.5" r="2.6" fill="#F6B26B"/><circle cx="217.5" cy="64.1" r="2.6" fill="#F6B26B"/><circle cx="120.5" cy="64.2" r="2.6" fill="#8CC79B"/><circle cx="157.0" cy="65.4" r="2.6" fill="#F6B26B"/><circle cx="111.1" cy="73.0" r="2.6" fill="#8CC79B"/><circle cx="105.2" cy="69.9" r="2.6" fill="#8CC79B"/><circle cx="202.1" cy="62.6" r="2.6" fill="#F6B26B"/><circle cx="62.2" cy="64.7" r="2.6" fill="#8CC79B"/><circle cx="179.0" cy="70.8" r="2.6" fill="#F6B26B"/><circle cx="91.4" cy="66.3" r="2.6" fill="#8CC79B"/><circle cx="81.5" cy="68.3" r="2.6" fill="#8CC79B"/><circle cx="59.1" cy="72.2" r="2.6" fill="#8CC79B"/><circle cx="200.7" cy="76.3" r="2.6" fill="#F6B26B"/><circle cx="174.0" cy="76.4" r="2.6" fill="#F6B26B"/><circle cx="55.0" cy="65.6" r="2.6" fill="#8CC79B"/><circle cx="212.4" cy="73.4" r="2.6" fill="#F6B26B"/><circle cx="120.1" cy="76.1" r="2.6" fill="#8CC79B"/><circle cx="155.0" cy="74.1" r="2.6" fill="#F6B26B"/><circle cx="100.7" cy="64.1" r="2.6" fill="#8CC79B"/><circle cx="125.7" cy="63.2" r="2.6" fill="#F6B26B"/><circle cx="115.4" cy="76.4" r="2.6" fill="#8CC79B"/><circle cx="107.0" cy="61.2" r="2.6" fill="#8CC79B"/><circle cx="59.4" cy="63.7" r="2.6" fill="#8CC79B"/><circle cx="182.1" cy="66.8" r="2.6" fill="#F6B26B"/><circle cx="100.2" cy="62.6" r="2.6" fill="#8CC79B"/><circle cx="215.0" cy="67.8" r="2.6" fill="#F6B26B"/><circle cx="86.5" cy="61.9" r="2.6" fill="#8CC79B"/><circle cx="61.2" cy="63.7" r="2.6" fill="#8CC79B"/><circle cx="164.4" cy="63.4" r="2.6" fill="#F6B26B"/><circle cx="58.8" cy="68.9" r="2.6" fill="#8CC79B"/><circle cx="93.3" cy="77.0" r="2.6" fill="#8CC79B"/><circle cx="72.3" cy="69.5" r="2.6" fill="#8CC79B"/><circle cx="180.4" cy="67.5" r="2.6" fill="#F6B26B"/><circle cx="216.0" cy="68.6" r="2.6" fill="#F6B26B"/><circle cx="92.1" cy="67.6" r="2.6" fill="#8CC79B"/><circle cx="58.1" cy="67.7" r="2.6" fill="#8CC79B"/><circle cx="93.3" cy="75.2" r="2.6" fill="#8CC79B"/><circle cx="190.0" cy="69.0" r="2.6" fill="#F6B26B"/><circle cx="57.3" cy="65.1" r="2.6" fill="#8CC79B"/><circle cx="92.2" cy="64.3" r="2.6" fill="#8CC79B"/><circle cx="90.4" cy="74.9" r="2.6" fill="#8CC79B"/><circle cx="75.5" cy="61.8" r="2.6" fill="#8CC79B"/><circle cx="206.1" cy="70.0" r="2.6" fill="#F6B26B"/><circle cx="216.4" cy="67.4" r="2.6" fill="#F6B26B"/><circle cx="201.6" cy="71.5" r="2.6" fill="#F6B26B"/><circle cx="183.3" cy="72.9" r="2.6" fill="#F6B26B"/><circle cx="134.1" cy="62.5" r="2.6" fill="#F6B26B"/><circle cx="87.0" cy="75.0" r="2.6" fill="#8CC79B"/><circle cx="201.4" cy="75.8" r="2.6" fill="#F6B26B"/><circle cx="107.9" cy="71.5" r="2.6" fill="#8CC79B"/><circle cx="184.7" cy="71.3" r="2.6" fill="#F6B26B"/><circle cx="187.3" cy="69.4" r="2.6" fill="#F6B26B"/><circle cx="160.7" cy="72.0" r="2.6" fill="#F6B26B"/><circle cx="96.5" cy="75.8" r="2.6" fill="#8CC79B"/><circle cx="210.7" cy="62.2" r="2.6" fill="#F6B26B"/><circle cx="213.2" cy="76.4" r="2.6" fill="#F6B26B"/><circle cx="162.9" cy="61.7" r="2.6" fill="#F6B26B"/><circle cx="201.2" cy="63.0" r="2.6" fill="#F6B26B"/><circle cx="212.8" cy="71.7" r="2.6" fill="#F6B26B"/><circle cx="62.0" cy="63.7" r="2.6" fill="#8CC79B"/><circle cx="157.4" cy="70.1" r="2.6" fill="#F6B26B"/><circle cx="175.9" cy="75.8" r="2.6" fill="#F6B26B"/><circle cx="88.3" cy="61.1" r="2.6" fill="#8CC79B"/><circle cx="205.1" cy="61.2" r="2.6" fill="#F6B26B"/><circle cx="197.5" cy="62.9" r="2.6" fill="#F6B26B"/><circle cx="186.4" cy="73.5" r="2.6" fill="#F6B26B"/><circle cx="197.7" cy="69.8" r="2.6" fill="#F6B26B"/><circle cx="197.9" cy="64.2" r="2.6" fill="#F6B26B"/><circle cx="163.5" cy="66.3" r="2.6" fill="#F6B26B"/><circle cx="200.0" cy="73.4" r="2.6" fill="#F6B26B"/><circle cx="130.3" cy="69.4" r="2.6" fill="#F6B26B"/><circle cx="56.4" cy="61.5" r="2.6" fill="#8CC79B"/><circle cx="150.7" cy="68.8" r="2.6" fill="#F6B26B"/><circle cx="195.5" cy="70.7" r="2.6" fill="#F6B26B"/><circle cx="75.0" cy="66.8" r="2.6" fill="#8CC79B"/><circle cx="179.4" cy="69.4" r="2.6" fill="#F6B26B"/><circle cx="53.8" cy="74.4" r="2.6" fill="#8CC79B"/><circle cx="189.4" cy="62.4" r="2.6" fill="#F6B26B"/><circle cx="142.2" cy="67.1" r="2.6" fill="#F6B26B"/><circle cx="182.7" cy="66.0" r="2.6" fill="#F6B26B"/><circle cx="90.8" cy="68.8" r="2.6" fill="#8CC79B"/><circle cx="212.4" cy="62.5" r="2.6" fill="#F6B26B"/><circle cx="71.0" cy="70.9" r="2.6" fill="#8CC79B"/><circle cx="199.0" cy="69.2" r="2.6" fill="#F6B26B"/><circle cx="124.0" cy="74.7" r="2.6" fill="#F6B26B"/><circle cx="180.9" cy="62.1" r="2.6" fill="#F6B26B"/><circle cx="198.3" cy="64.1" r="2.6" fill="#F6B26B"/><circle cx="102.2" cy="74.4" r="2.6" fill="#8CC79B"/><circle cx="122.1" cy="73.8" r="2.6" fill="#F6B26B"/><circle cx="79.8" cy="75.0" r="2.6" fill="#8CC79B"/><circle cx="81.3" cy="63.4" r="2.6" fill="#8CC79B"/><circle cx="134.0" cy="66.4" r="2.6" fill="#F6B26B"/><circle cx="141.9" cy="75.5" r="2.6" fill="#F6B26B"/><circle cx="169.9" cy="61.1" r="2.6" fill="#F6B26B"/><circle cx="103.8" cy="69.7" r="2.6" fill="#8CC79B"/><circle cx="132.8" cy="72.4" r="2.6" fill="#F6B26B"/><circle cx="132.4" cy="62.2" r="2.6" fill="#F6B26B"/><circle cx="92.7" cy="74.6" r="2.6" fill="#8CC79B"/><circle cx="111.2" cy="73.3" r="2.6" fill="#8CC79B"/><circle cx="215.6" cy="71.0" r="2.6" fill="#F6B26B"/><circle cx="164.3" cy="70.8" r="2.6" fill="#F6B26B"/><circle cx="104.0" cy="75.6" r="2.6" fill="#8CC79B"/><circle cx="129.5" cy="75.6" r="2.6" fill="#F6B26B"/><circle cx="102.7" cy="74.9" r="2.6" fill="#8CC79B"/><circle cx="182.6" cy="70.8" r="2.6" fill="#F6B26B"/><circle cx="125.4" cy="63.3" r="2.6" fill="#F6B26B"/><circle cx="180.0" cy="66.8" r="2.6" fill="#F6B26B"/><circle cx="161.9" cy="63.1" r="2.6" fill="#F6B26B"/><circle cx="65.7" cy="63.3" r="2.6" fill="#8CC79B"/><circle cx="186.3" cy="63.8" r="2.6" fill="#F6B26B"/><circle cx="201.7" cy="67.0" r="2.6" fill="#F6B26B"/><circle cx="147.6" cy="66.6" r="2.6" fill="#F6B26B"/><circle cx="155.1" cy="62.5" r="2.6" fill="#F6B26B"/><circle cx="118.8" cy="76.0" r="2.6" fill="#8CC79B"/><circle cx="81.8" cy="71.5" r="2.6" fill="#8CC79B"/><circle cx="106.2" cy="65.8" r="2.6" fill="#8CC79B"/><circle cx="55.8" cy="61.3" r="2.6" fill="#8CC79B"/><circle cx="209.6" cy="74.3" r="2.6" fill="#F6B26B"/><circle cx="185.0" cy="73.9" r="2.6" fill="#F6B26B"/><circle cx="210.3" cy="63.5" r="2.6" fill="#F6B26B"/><circle cx="149.0" cy="68.9" r="2.6" fill="#F6B26B"/><circle cx="147.3" cy="76.0" r="2.6" fill="#F6B26B"/><circle cx="178.2" cy="76.5" r="2.6" fill="#F6B26B"/><circle cx="71.4" cy="71.4" r="2.6" fill="#8CC79B"/><text x="264" y="73.68" font-size="13" fill="#64748B" text-anchor="start" font-weight="400">air alcoolisé</text></svg>
<p>Couples&nbsp;: $\ce{Cr2O7^2- / Cr^3+}$ et $\ce{C2H4O2 / C2H6O}$ ($\ce{C2H4O2}$ est l'acide éthanoïque).</p>
<ul class="nt-facts">
<li>Quel est le réducteur&nbsp;? Est-il oxydé ou réduit&nbsp;?</li>
<li>Écrire les deux demi-équations, puis l'équation de la réaction.</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">L'éthanol est oxydé</span></summary>
<div class="nt-d-body">
<p>L'éthanol cède des électrons&nbsp;: c'est le <b>réducteur</b>, et il est <b>oxydé</b>.</p>
<p><b>Réduction des ions dichromate&nbsp;:</b> deux Cr à droite, 7&nbsp;$\ce{H2O}$ à droite, 14&nbsp;$\ce{H+}$ à gauche. La charge vaut alors ${-2 + 14 = +12}$ à gauche et $+6$ à droite, soit 6&nbsp;électrons.</p>
<p><b>Oxydation de l'éthanol&nbsp;:</b> il manque 1&nbsp;O à gauche, puis 4&nbsp;H à droite. La charge vaut $0$ à gauche et $+4$ à droite, soit 4&nbsp;électrons.</p>
<div class="nt-scroll"><table class="ox-somme">
<tbody>
<tr><td>$\ce{Cr2O7^2- + 14 H+ + 6 e- = 2 Cr^3+ + 7 H2O}$</td><td>$\times\,2$</td></tr>
<tr><td>$\ce{C2H6O + H2O = C2H4O2 + 4 H+ + 4 e-}$</td><td>$\times\,3$</td></tr>
</tbody>
</table></div>
<p>Le plus petit nombre d'électrons commun est 12. Il reste ${28 - 12 = 16}$&nbsp;$\ce{H+}$ à gauche et ${14 - 3 = 11}$&nbsp;$\ce{H2O}$ à droite&nbsp;:</p>
<div class="nt-scroll"><p class="nt-center ox-long ox-tl">$\ce{2 Cr2O7^2- + 3 C2H6O + 16 H+ -> 4 Cr^3+ + 3 C2H4O2 + 11 H2O}$</p></div>
<p>Vérification sur les charges&nbsp;: ${-4 + 16 = +12}$ à gauche, ${4 \times 3 = +12}$ à droite.</p>
</div>
</details>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur l'oxydo-réduction</p>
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
  /* =================== oxydo-réduction : outils communs aux animations =================== */
  /* formules : 'Cr2O7^2-' → indices et exposants (fh : HTML ; fu : Unicode, pour les dessins) */
  function fh(s) { var m = /^(.*?)(\^\d+[+-]|[+-])?$/.exec(s), c = (m[2] || '').replace('^', '').replace('-', '\u2212'); return '<span class="nb">' + m[1].replace(/(\d+)/g, '<sub>$1</sub>') + (c ? '<sup>' + c + '</sup>' : '') + '</span>'; }
  function fu(s) { var m = /^(.*?)(\^\d+[+-]|[+-])?$/.exec(s); return m[1].replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }) + (m[2] || '').replace('^', '').replace(/[\d+-]/g, function (d) { return { '2': '²', '3': '³', '+': '⁺', '-': '⁻' }[d]; }); }
  function terme(n, e, k) { return '<span class="nb">' + (n > 1 ? n + '&nbsp;' : '') + (k ? '<b class="ox-' + k + '">' + fh(e) + '</b>' : fh(e)) + '</span>'; }
  /* demi-équations, dans le sens de la réduction : o Ox + h H⁺ + n e⁻ = r Red + w H₂O */
  var DEMI = {};
  [['Ag+', 'Ag', 1, 1, 0, 0, 1], ['Cu^2+', 'Cu', 1, 1, 0, 0, 2], ['Zn^2+', 'Zn', 1, 1, 0, 0, 2], ['Al^3+', 'Al', 1, 1, 0, 0, 3], ['Fe^2+', 'Fe', 1, 1, 0, 0, 2], ['Fe^3+', 'Fe^2+', 1, 1, 0, 0, 1], ['Cl2', 'Cl-', 1, 2, 0, 0, 2], ['I2', 'I-', 1, 2, 0, 0, 2],
    ['O2', 'H2O', 1, 2, 4, 0, 4], ['MnO4-', 'Mn^2+', 1, 1, 8, 4, 5], ['NO3-', 'NO', 1, 1, 4, 2, 3], ['SO4^2-', 'SO2', 1, 1, 4, 2, 2], ['ClO-', 'Cl-', 1, 1, 2, 1, 2], ['Cr2O7^2-', 'Cr^3+', 1, 2, 14, 7, 6], ['C2H4O2', 'C2H6O', 1, 1, 4, 1, 4]
  ].forEach(function (d) { DEMI[d[0] + '/' + d[1]] = { ox: d[0], red: d[1], o: d[2], r: d[3], h: d[4], w: d[5], n: d[6] }; });
  function pgcd(a, b) { return b ? pgcd(b, a % b) : a; }
  function reduction(d, k) { k = k || 1; return terme(k * d.o, d.ox, 'ox') + (d.h ? ' + ' + terme(k * d.h, 'H+') : '') + ' + ' + terme(k * d.n, 'e-', 'el') + ' = ' + terme(k * d.r, d.red, 'red') + (d.w ? ' + ' + terme(k * d.w, 'H2O') : ''); }
  function oxydation(d, k) { k = k || 1; return terme(k * d.r, d.red, 'red') + (d.w ? ' + ' + terme(k * d.w, 'H2O') : '') + ' = ' + terme(k * d.o, d.ox, 'ox') + (d.h ? ' + ' + terme(k * d.h, 'H+') : '') + ' + ' + terme(k * d.n, 'e-', 'el'); }
  /* a : couple dont l'oxydant réagit (× p) ; b : couple dont le réducteur réagit (× q) */
  function bilan(a, b, p, q) {
    var L = [], R = [], simp = [];
    function add(M, e, n, k) { var t = M.filter(function (x) { return x.e === e; })[0]; if (!n) { return; } if (t) { t.n += n; } else { M.push({ e: e, n: n, k: k }); } }
    add(L, a.ox, p * a.o, 'ox'); add(L, b.red, q * b.r, 'red'); add(L, 'H+', p * a.h); add(L, 'H2O', q * b.w);
    add(R, a.red, p * a.r, 'red'); add(R, b.ox, q * b.o, 'ox'); add(R, 'H2O', p * a.w); add(R, 'H+', q * b.h);
    L.forEach(function (x) { R.forEach(function (y) { if (x.e === y.e) { var m = Math.min(x.n, y.n); if (m > 0) { x.n -= m; y.n -= m; simp.push([m, x.e]); } } }); });
    function cote(M) { return M.filter(function (x) { return x.n > 0; }).map(function (x) { return terme(x.n, x.e, x.k); }).join(' + '); }
    return { g: L, d: R, html: cote(L) + ' ⟶ ' + cote(R), simp: simp };
  }
  var Ox = {}, CALME = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function anime(duree, f, fin) {   /* f(p), p de 0 à 1 ; renvoie de quoi interrompre */
    var t0 = 0, id = 0, stop = false; if (CALME) { f(1); if (fin) { fin(); } return function () {}; }
    function pas(t) { if (stop) { return; } t0 = t0 || t; var p = Math.min(1, (t - t0) / duree); f(p); if (p < 1) { id = requestAnimationFrame(pas); } else if (fin) { fin(); } }
    id = requestAnimationFrame(pas); return function () { stop = true; cancelAnimationFrame(id); };
  }
  function lisse(p) { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }
  function mot(n, m) { return n + '&nbsp;' + m + (n > 1 ? 's' : ''); }

  /* ------------------------------------------------------------------ cuivre et ions argent : la réaction, atome par atome */
  Ox.arbre = function (el, T) {
    var IONS = [[.1, .16], [.42, .1], [.88, .2], [.6, .36], [.2, .6], [.82, .62], [.44, .84], [.94, .9]], fois = 0, p = 0, occupe = null;
    el.innerHTML = '<svg class="ox-svg" role="img" aria-label="Des ions argent captent des électrons à la surface du cuivre"></svg><div class="ox-rang"><button type="button" class="' + T.go + '" data-go>La réaction a lieu une fois</button><button type="button" class="' + T.bt + '" data-raz>Recommencer</button></div><p class="ox-cpt"></p><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), go = $(el, '[data-go]'), W, H, u;
    function boule(x, y, r, e, k) { return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><circle r="' + r + '" fill="' + T.fond[k] + '" stroke="' + T.col[k] + '" stroke-width="' + T.ep + '"/><text y="' + (r * .3).toFixed(1) + '" font-size="' + (r * (e.length > 1 ? .74 : 1)).toFixed(1) + '" text-anchor="middle" fill="' + T.enc[k] + '" font-weight="' + T.gras + '">' + fu(e) + '</text></g>'; }
    function dessin() {
      W = T.W(el); u = T.u(W); H = 262 * u; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var xs = 80 * u, xg = 172 * u, lg = W - xg - 24 * u, b = '', i, n = fois + (p > .65 ? 1 : 0), eau = Math.min(1, (fois + p) / 4), dessus = '';
      function ion(j) { return [xg + lg * IONS[j][0], 24 * u + (H - 48 * u) * IONS[j][1]]; }
      function yl(i) { return 36 * u + 63 * u * i; }
      b += '<rect x="' + 104 * u + '" y="1" width="' + (W - 105 * u) + '" height="' + (H - 2) + '" rx="' + 12 * u + '" fill="' + T.eau + '"/><rect x="' + 104 * u + '" y="1" width="' + (W - 105 * u) + '" height="' + (H - 2) + '" rx="' + 12 * u + '" fill="#4aa3f0" fill-opacity="' + (T.bleu * eau).toFixed(3) + '"/>';
      b += '<rect x="' + 6 * u + '" y="1" width="' + 98 * u + '" height="' + (H - 2) + '" rx="' + 12 * u + '" fill="' + T.metal + '"/>';
      for (i = 0; i < 4; i++) { b += boule(32 * u, yl(i), 21 * u, 'Cu', 'red'); }
      for (i = 0; i < 4; i++) {
        var fini = i < fois, act = i === fois && p > 0, y = yl(i), d = ion(2 * i), k;
        if (fini) { b += boule(d[0], d[1], 21 * u, 'Cu^2+', 'ox'); }
        else if (act && p > .65) { var c = lisse((p - .65) / .35); dessus += boule(xs + (d[0] - xs) * c, y + (d[1] - y) * c, 21 * u, 'Cu^2+', 'ox'); }
        else { b += boule(xs, y, 21 * u, 'Cu', 'red'); }
        for (k = 0; k < 2; k++) {
          var s = ion(2 * i + k), fx = 121 * u, fy = y + (k ? 16 : -16) * u, a = fini ? 1 : (act ? lisse(p / .4) : 0);
          dessus += boule(s[0] + (fx - s[0]) * a, s[1] + (fy - s[1]) * a, 15 * u, fini || (act && p > .65) ? 'Ag' : 'Ag+', fini || (act && p > .65) ? 'red' : 'ox');
          if (act && p > .36 && p <= .65) { var q = lisse((p - .36) / .29); dessus += boule(xs + (fx - xs) * q, y + (fy - y) * q - Math.sin(Math.PI * q) * 12 * u * (k ? -1 : 1), 9 * u, 'e-', 'el'); }
        }
      }
      svg.innerHTML = b + dessus;
      $(el, '.ox-cpt').innerHTML = '<span>électrons cédés par le cuivre&nbsp;: <b class="ox-el">' + 2 * n + '</b></span><span>électrons captés par les ions argent&nbsp;: <b class="ox-el">' + 2 * n + '</b></span>';
    }
    function maj() {
      go.disabled = fois >= 4;
      $(el, '.ox-m').innerHTML = !fois ? 'Le cuivre est à gauche, la solution d\u2019ions argent à droite.' : mot(fois, 'atome') + ' de cuivre ' + (fois > 1 ? 'ont' : 'a') + ' cédé ' + 2 * fois + '&nbsp;électrons à ' + 2 * fois + '&nbsp;ions argent' + (fois >= 4 ? '. Tous les ions argent ont été captés.' : '.');
      if (T.suite) { T.suite(fois); }
    }
    function arret() { if (occupe) { occupe(); occupe = null; } p = 0; }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) { return; } if (T.blur) { b.blur(); }
      if (b.hasAttribute('data-raz')) { arret(); fois = 0; dessin(); maj(); }
      if (b.hasAttribute('data-go') && !occupe && fois < 4) { occupe = anime(2600, function (q) { p = q; dessin(); }, function () { occupe = null; p = 0; fois++; dessin(); maj(); }); if (CALME) { occupe = null; } }
    });
    if (T.redim) { window.addEventListener('resize', dessin); }
    dessin(); maj(); return { raz: function () { arret(); dessin(); } };
  };

  /* ------------------------------------------------------------------ quatre métaux, quatre solutions */
  Ox.tubes = function (el, T) {
    var M = ['Zn', 'Fe', 'Cu', 'Ag'], I = ['Zn^2+', 'Fe^2+', 'Cu^2+', 'Ag+'], NM = ['zinc', 'fer', 'cuivre', 'argent'], NI = ['zinc', 'fer\u00A0II', 'cuivre\u00A0II', 'argent'],
      LAME = ['#a3b4c1', '#6f7a86', '#cd7640', '#d5dee4'], DEP = ['#7f8e9a', '#4a525b', '#b4502a', '#8996a3'], SOL = [[232, 243, 249], [178, 222, 166], [84, 164, 240], [232, 243, 249]], R = {}, m = 0, s = 2, p = 0, occupe = null;
    el.innerHTML = '<div class="ox-tubes"><svg class="ox-svg" viewBox="0 0 250 268" role="img" aria-label="Une lame métallique plongée dans une solution"></svg><table class="ox-tab"><thead><tr><th></th>' + I.map(function (i) { return '<th>' + fh(i) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      M.map(function (x, a) { return '<tr><th>lame de ' + x + '</th>' + I.map(function (y, b) { return '<td><button type="button" data-t="' + a + ',' + b + '" aria-label="Plonger la lame de ' + NM[a] + ' dans la solution d\u2019ions ' + NI[b] + '">?</button></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><p class="' + T.msg + '" aria-live="polite"></p>';
    var svg = $(el, 'svg'), msg = $(el, '.ox-m');
    function reagit(a, b) { return a < b; }
    function dessin() {
      var r = reagit(m, s) ? lisse(p) : 0, c = SOL[s].map(function (v, i) { return Math.round(v + (SOL[m][i] - v) * r); }), b = '', i, y;
      b += '<path d="M62 92H188V206Q188 252 125 252Q62 252 62 206Z" fill="rgb(' + c.join(',') + ')"/>';
      b += '<rect x="107" y="14" width="36" height="206" rx="4" fill="' + LAME[m] + '"/>';
      if (r > 0) { for (i = 0; i < 14; i++) { y = 104 + 8.6 * i; var q = r * (5 + 4 * Math.abs(Math.sin(i * 2.3))); b += '<circle cx="107" cy="' + y + '" r="' + q.toFixed(1) + '" fill="' + DEP[s] + '"/><circle cx="143" cy="' + (y + 3) + '" r="' + (q * .92).toFixed(1) + '" fill="' + DEP[s] + '"/>'; } b += '<rect x="107" y="98" width="36" height="124" rx="6" fill="' + DEP[s] + '" fill-opacity="' + (.85 * r).toFixed(2) + '"/>'; }
      b += '<path d="M54 34Q62 36 62 46V206Q62 252 125 252Q188 252 188 206V46Q188 36 196 34" fill="none" stroke="' + T.verre + '" stroke-width="' + T.epv + '" stroke-linecap="round"/>';
      b += '<text x="125" y="58" font-size="17" font-weight="700" text-anchor="middle" fill="#17242b">' + M[m] + '</text><text x="' + 200 + '" y="160" font-size="17" font-weight="' + T.gras + '" fill="' + T.txt + '">' + fu(I[s]) + '</text>';
      svg.innerHTML = b;
    }
    function maj() {
      var n = Object.keys(R).length, cle = m + ',' + s, k = I[s] === 'Ag+' ? 2 : 1, t;
      $$(el, '[data-t]').forEach(function (b) { var v = R[b.dataset.t]; b.textContent = v === undefined ? '?' : (v ? '✓' : '–'); b.className = (v === undefined ? '' : (v ? 'oui' : 'non')) + (b.dataset.t === cle && n ? ' cur' : ''); });
      if (!n) { t = 'Choisissez une case&nbsp;: la lame de la ligne plonge dans la solution de la colonne.'; }
      else if (n === 16) { t = 'Le tableau dessine un <b>escalier</b>. Le zinc cède ses électrons aux trois autres ions, l\u2019argent à aucun.'; }
      else if (m === s) { t = 'Rien de visible&nbsp;: la lame et les ions appartiennent au même couple.'; }
      else if (reagit(m, s)) { t = 'Du ' + NM[s] + ' se dépose&nbsp;: ' + '<b class="nb">' + terme(1, M[m], 'red') + ' + ' + terme(k, I[s], 'ox') + ' ⟶ ' + terme(1, I[m], 'ox') + ' + ' + terme(k, M[s], 'red') + '</b>'; t = t.replace('Du argent', 'De l\u2019argent'); }
      else { t = 'Rien ne se passe&nbsp;: ' + (NM[m] === 'argent' ? 'l\u2019argent' : 'le ' + NM[m]) + ' ne cède pas ses électrons aux ions ' + NI[s] + '.'; }
      msg.innerHTML = t; if (T.suite) { T.suite(m, s, n); }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b) { return; } if (T.blur) { b.blur(); } if (occupe) { occupe(); }
      var c = b.dataset.t.split(','); m = +c[0]; s = +c[1]; msg.innerHTML = '&nbsp;';
      occupe = anime(1300, function (q) { p = q; dessin(); }, function () { occupe = null; R[m + ',' + s] = reagit(m, s); maj(); });
    });
    dessin(); maj();
  };

  function pasAPas(id, v, nom) { return '<span class="ox-pas"><button type="button" data-p="' + id + ',-1" aria-label="Diminuer ' + nom + '">−</button><b>' + v + '</b><button type="button" data-p="' + id + ',1" aria-label="Augmenter ' + nom + '">+</button></span>'; }

  /* ------------------------------------------------------------------ ajuster une demi-équation */
  Ox.demi = function (el, T) {
    var L = ['Fe^3+/Fe^2+', 'Cl2/Cl-', 'MnO4-/Mn^2+', 'NO3-/NO', 'ClO-/Cl-', 'Cr2O7^2-/Cr^3+'], X = { 'Fe^3+/Fe^2+': ['Fe', 1, 0, 3, 1, 0, 2], 'Cl2/Cl-': ['Cl', 2, 0, 0, 1, 0, -1], 'MnO4-/Mn^2+': ['Mn', 1, 4, -1, 1, 0, 2], 'NO3-/NO': ['N', 1, 3, -1, 1, 1, 0], 'ClO-/Cl-': ['Cl', 1, 1, -1, 1, 0, -1], 'Cr2O7^2-/Cr^3+': ['Cr', 2, 7, -2, 1, 0, 3] }, cle = T.debut || L[2], v;
    el.innerHTML = '<div class="ox-seg">' + L.map(function (c) { return '<button type="button" data-c="' + c + '">' + c.split('/').map(fh).join('&nbsp;/&nbsp;') + '</button>'; }).join('') + '</div><div class="ox-eq"></div><table class="ox-bal"></table><p class="' + T.msg + '" aria-live="polite"></p>';
    function raz() { v = { o: 1, h: 0, n: 0, r: 1, w: 0 }; }
    function sg(x) { return x > 0 ? '+' + x : (x < 0 ? '\u2212' + -x : '0'); }
    function maj() {
      var d = DEMI[cle], x = X[cle], P = ['o', 'h', 'n', 'r', 'w'], N = { o: d.ox, h: 'H+', n: 'e-', r: d.red, w: 'H2O' }, K = { o: 'ox', n: 'el', r: 'red' };
      function t(k) { return '<span class="ox-t' + (v[k] ? '' : ' zero') + '">' + pasAPas(k, v[k], 'le coefficient de ' + N[k]) + ' <b class="' + (K[k] ? 'ox-' + K[k] : '') + '">' + fh(N[k]) + '</b></span>'; }
      $(el, '.ox-eq').innerHTML = '<span class="ox-cote">' + t('o') + '<i>+</i>' + t('h') + '<i>+</i>' + t('n') + '</span><span class="ox-dr"><i>=</i><span class="ox-cote">' + t('r') + '<i>+</i>' + t('w') + '</span></span>';
      var C = [[x[0], v.o * x[1], v.r * x[4]], ['O', v.o * x[2], v.r * x[5] + v.w], ['H', v.h, 2 * v.w], ['charge', v.o * x[3] + v.h - v.n, v.r * x[6]]], ok = C.map(function (c) { return c[1] === c[2]; });
      $(el, '.ox-bal').innerHTML = '<tr><th></th>' + C.map(function (c) { return '<th>' + c[0] + '</th>'; }).join('') + '</tr>' + [1, 2].map(function (i) { return '<tr><th>à ' + (i === 1 ? 'gauche' : 'droite') + '</th>' + C.map(function (c, j) { return '<td class="' + (ok[j] ? 'ok' : 'ko') + '">' + (j === 3 ? sg(c[i]) : c[i]) + '</td>'; }).join('') + '</tr>'; }).join('');
      var j = ok.indexOf(false), g = P.reduce(function (a, k) { return pgcd(a, v[k]); }, 0), m;
      if (j === 0) { m = 'L\u2019élément <b>' + x[0] + '</b> n\u2019est pas conservé. Changez les coefficients de ' + fh(d.ox) + ' et de ' + fh(d.red) + '.'; }
      else if (j === 1) { m = 'Il manque des <b>O</b> ' + (C[1][1] > C[1][2] ? 'à droite&nbsp;: ajoutez des molécules d\u2019eau.' : 'à gauche&nbsp;: retirez des molécules d\u2019eau.'); }
      else if (j === 2) { m = 'Il manque des <b>H</b> ' + (C[2][1] < C[2][2] ? 'à gauche&nbsp;: ajoutez des ions ' : 'à droite&nbsp;: retirez des ions ') + fh('H+') + '.'; }
      else if (j === 3) { m = 'Les éléments sont conservés, mais pas la <b>charge</b>. ' + (C[3][1] > C[3][2] ? 'Ajoutez des électrons&nbsp;: chacun apporte une charge négative.' : 'Il y a trop d\u2019électrons.'); }
      else if (!v.o || g > 1) { m = v.o ? 'Tout est conservé, mais les coefficients peuvent être divisés par ' + g + '.' : 'Il faut au moins un oxydant&nbsp;!'; }
      else { m = '<b>Demi-équation ajustée.</b> ' + fh(d.ox) + ' capte ' + mot(v.n, 'électron') + '.'; }
      $(el, '.ox-m').innerHTML = m; el.classList.toggle('juste', j < 0 && v.o > 0 && g === 1);
      $$(el, '[data-c]').forEach(function (b) { b.classList.toggle('on', b.dataset.c === cle); b.setAttribute('aria-pressed', String(b.dataset.c === cle)); });
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), id; if (!b) { return; }
      if (b.dataset.c) { cle = b.dataset.c; raz(); maj(); if (T.blur) { b.blur(); } }
      if (b.dataset.p) { id = b.dataset.p; var q = id.split(','); v[q[0]] = Math.max(0, Math.min(20, v[q[0]] + +q[1])); maj(); if (!T.blur) { $(el, '[data-p="' + id + '"]').focus({ preventScroll: true }); } }
    });
    raz(); maj();
  };

  /* ------------------------------------------------------------------ autant d'électrons cédés que captés */
  Ox.combine = function (el, T) {
    var L = [['Ag+/Ag', 'Cu^2+/Cu'], ['I2/I-', 'Al^3+/Al'], ['MnO4-/Mn^2+', 'Fe^3+/Fe^2+'], ['MnO4-/Mn^2+', 'SO4^2-/SO2'], ['O2/H2O', 'Zn^2+/Zn'], ['Cr2O7^2-/Cr^3+', 'C2H4O2/C2H6O']], c = 1, p = 1, q = 1;
    el.innerHTML = '<div class="ox-seg">' + L.map(function (x, i) { return '<button type="button" data-c="' + i + '">' + fh(DEMI[x[0]].ox) + ' et ' + fh(DEMI[x[1]].red) + '</button>'; }).join('') + '</div><div class="ox-deux"></div><div class="ox-res"></div><p class="' + T.msg + '" aria-live="polite"></p>';
    function bande(n, k, M) { var h = '', i, j; for (i = 0; i < k; i++) { h += '<span class="ox-grp" style="width:' + 100 * n / M + '%">'; for (j = 0; j < n; j++) { h += '<i></i>'; } h += '</span>'; } return '<div class="ox-bande">' + h + '</div>'; }
    function maj() {
      var a = DEMI[L[c][0]], b = DEMI[L[c][1]], na = p * a.n, nb = q * b.n, M = Math.max(12, na, nb), g = pgcd(p, q), B, m;
      $(el, '.ox-deux').innerHTML = [['réduction', reduction(a), 'p', p, a.n, 'électrons captés', na], ['oxydation', oxydation(b), 'q', q, b.n, 'électrons cédés', nb]].map(function (r) {
        return '<div class="ox-l"><div class="ox-d">' + r[1] + '</div><span class="ox-fois">×&nbsp;' + pasAPas(r[2], r[3], 'le multiplicateur de la ' + r[0]) + '</span><div class="ox-ne"><span>' + r[5] + '&nbsp;: <b class="ox-el">' + r[6] + '</b></span>' + bande(r[4], r[3], M) + '</div></div>';
      }).join('');
      if (na !== nb) { m = 'Il y a plus d\u2019électrons ' + (na > nb ? 'captés que cédés' : 'cédés que captés') + '&nbsp;: ce n\u2019est pas possible.'; $(el, '.ox-res').innerHTML = '<span class="ox-vide">?</span>'; }
      else {
        B = bilan(a, b, p, q); $(el, '.ox-res').innerHTML = B.html;
        m = g > 1 ? 'Le compte est bon, mais les multiplicateurs peuvent être divisés par ' + g + '.' : '<b>Autant d\u2019électrons cédés que captés&nbsp;: ' + na + '.</b>' + (B.simp.length ? ' On a simplifié ' + B.simp.map(function (x) { return x[0] + '&nbsp;' + fh(x[1]); }).join(' et ') + ', présents des deux côtés.' : '');
      }
      el.classList.toggle('juste', na === nb && g === 1); $(el, '.ox-m').innerHTML = m;
      $$(el, '[data-c]').forEach(function (x) { x.classList.toggle('on', +x.dataset.c === c); x.setAttribute('aria-pressed', String(+x.dataset.c === c)); });
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'), id; if (!b) { return; }
      if (b.dataset.c) { c = +b.dataset.c; p = q = 1; maj(); if (T.blur) { b.blur(); } }
      if (b.dataset.p) { id = b.dataset.p; if (id.charAt(0) === 'p') { p = Math.max(1, Math.min(6, p + +id.split(',')[1])); } else { q = Math.max(1, Math.min(6, q + +id.split(',')[1])); } maj(); if (!T.blur) { $(el, '[data-p="' + id + '"]').focus({ preventScroll: true }); } }
    });
    maj();
  };
  /* habillage : trait fin, fond clair */
  function theme(root, o) {
    var T = { W: function (el) { return el.clientWidth || 600; }, u: function (W) { return W < 560 ? 0.86 : 1.02; }, col: { ox: '#DC4A3D', red: '#1F78C8', el: '#C98A00' }, fond: { ox: '#FBE3E0', red: '#DCEBF9', el: '#FFF3CC' }, enc: { ox: '#B93227', red: '#17609F', el: '#8A5E00' },
      ep: 1.1, epv: 1.4, gras: 500, eau: '#F8FAFC', bleu: .2, metal: '#F6E7DD', verre: '#94A3B8', txt: SLATE, go: 'nt-btn nt-btn-main', bt: 'nt-btn', msg: 'nt-msg ox-m', redim: true };
    for (var k in o || {}) { T[k] = o[k]; } return T;
  }
  function eqm(s) { return '$\\ce{' + s + '}$'; }

  /* =================== 1. À la surface du cuivre =================== */
  (function () {
    var root = document.getElementById('lab-arbre'), pred; if (!root) { return; }
    Ox.arbre($(root, '.ox-w'), theme(root, { suite: function (n) { if (n && pred) { pred.montrer(); } } }));
    pred = Prediction(root, $(root, '.ox-svg'), 'pour un ion cuivre qui part dans la solution, combien d\u2019atomes d\u2019argent se déposent&nbsp;?', ['un', 'deux', 'cela dépend'], 1);
  })();

  /* =================== 2. Quatre lames, quatre solutions =================== */
  (function () {
    var root = document.getElementById('lab-tubes'), pred; if (!root) { return; }
    Ox.tubes($(root, '.ox-w'), theme(root, { suite: function (m, s, n) { if (n && m === 2 && s === 0 && pred) { pred.montrer(); } } }));
    pred = Prediction(root, $(root, '.ox-tubes'), 'que se passe-t-il si une lame de cuivre plonge dans une solution d\u2019ions zinc&nbsp;?', ['du zinc se dépose', 'la solution bleuit, sans dépôt', 'rien'], 2);
  })();

  /* =================== 3. Entraînement : les rôles =================== */
  (function () {
    var root = document.getElementById('tr-roles'); if (!root) { return; }
    var R = [['Cl2/Cl-', 'Fe^3+/Fe^2+'], ['Cu^2+/Cu', 'Fe^2+/Fe'], ['Ag+/Ag', 'Zn^2+/Zn'], ['I2/I-', 'Zn^2+/Zn'], ['Fe^3+/Fe^2+', 'Cu^2+/Cu'], ['Cu^2+/Cu', 'Al^3+/Al'], ['Cl2/Cl-', 'Cu^2+/Cu'], ['Ag+/Ag', 'Fe^2+/Fe']];
    function eqr(a, b) { var g = pgcd(a.n, b.n), B = bilan(a, b, b.n / g, a.n / g); function c(M) { return M.filter(function (x) { return x.n; }).map(function (x) { return (x.n > 1 ? x.n + ' ' : '') + x.e; }).join(' + '); } return eqm(c(B.g) + ' -> ' + c(B.d)); }
    function ec(d, red) { var e = (d.n > 1 ? d.n + ' ' : '') + 'e-', x = (d.o > 1 ? d.o + ' ' : '') + d.ox, r = (d.r > 1 ? d.r + ' ' : '') + d.red; return eqm(red ? x + ' + ' + e + ' = ' + r : r + ' = ' + x + ' + ' + e); }
    var G = [
      function (a, b, q) { return [q + 'Quel est l\u2019oxydant&nbsp;?', [eqm(a.ox), eqm(b.red), eqm(a.red), eqm(b.ox)], eqm(a.ox) + ' capte des électrons et devient ' + eqm(a.red) + '.']; },
      function (a, b, q) { return [q + 'Quel réactif est oxydé&nbsp;?', [eqm(b.red), eqm(a.ox), 'aucun des deux'], eqm(b.red) + ' cède des électrons et devient ' + eqm(b.ox) + '&nbsp;: c\u2019est le réducteur, et il est oxydé.']; },
      function (a, b, q) { return [q + 'Quel couple contient le réducteur qui réagit&nbsp;?', [eqm(b.ox + ' / ' + b.red), eqm(b.red + ' / ' + b.ox), eqm(a.ox + ' / ' + a.red), eqm(a.ox + ' / ' + b.red)], 'Le réducteur est ' + eqm(b.red) + ', et son oxydant conjugué ' + eqm(b.ox) + '. L\u2019oxydant s\u2019écrit en premier.']; },
      function (a, b, q) { return [q + 'Quelle demi-équation est la réduction&nbsp;?', [ec(a, true), ec(b, false), ec(a, false), ec(b, true)], 'L\u2019oxydant ' + eqm(a.ox) + ' gagne des électrons, qui sont écrits de son côté.']; },
      function (a, b, q) { return [q + 'Que fait ' + eqm(b.red) + '&nbsp;?', ['il cède des électrons', 'il capte des électrons', 'il est spectateur'], eqm(b.red) + ' devient ' + eqm(b.ox) + '&nbsp;: sa charge augmente, car il perd des électrons.']; }];
    Quiz(root, null, 5, function () { var L = shuffle(R.slice()); return shuffle(G.map(function (g, i) { var a = DEMI[L[i][0]], b = DEMI[L[i][1]]; return g(a, b, eqr(a, b) + '<br>'); })); });
  })();

  /* =================== 4 et 5. Ajuster, puis combiner =================== */
  (function () {
    var a = document.getElementById('lab-demi'), b = document.getElementById('lab-combine');
    if (a) { Ox.demi($(a, '.ox-w'), theme(a)); } if (b) { Ox.combine($(b, '.ox-w'), theme(b)); }
  })();

  /* =================== 6. Entraînement : trouver le bon nombre =================== */
  (function () {
    var root = document.getElementById('tr-nombres'); if (!root) { return; }
    var qEl = $(root, '.nt-tr-q'), inp = $(root, '#trn-x'), bt = $(root, '[data-act="check"]'), Q = [], P = null;
    function t(n, e) { return n ? ' + ' + (n > 1 ? n + ' ' : '') + e : ''; }
    function g(d) { return (d.o > 1 ? d.o + ' ' : '') + d.ox + t(d.h, 'H+'); } function dr(d) { return (d.r > 1 ? d.r + ' ' : '') + d.red + t(d.w, 'H2O'); }
    var LG = ['MnO4-/Mn^2+', 'NO3-/NO', 'SO4^2-/SO2', 'ClO-/Cl-', 'Cr2O7^2-/Cr^3+'], ME = [['Al', 3], ['Zn', 2], ['Fe', 2], ['Cu', 2]], OX = [['MnO4-', 5], ['I2', 2], ['Cl2', 2], ['Ag+', 1], ['Cr2O7^2-', 6]], CH = { 'MnO4-/Mn^2+': [7, 2], 'NO3-/NO': [3, 0], 'SO4^2-/SO2': [2, 0], 'ClO-/Cl-': [1, -1], 'Cr2O7^2-/Cr^3+': [12, 6] };
    function sg(v) { return v > 0 ? '+' + v : String(v); }
    var GEN = [
      function (k) { var d = DEMI[k], c = CH[k]; return { q: '$\\ce{' + g(d) + '} + {?}\\;\\ce{e- = ' + dr(d) + '}$<br>Combien d\u2019électrons&nbsp;?', r: d.n, c: 'La charge vaut $' + sg(c[0]) + '$ à gauche (sans les électrons) et $' + sg(c[1]) + '$ à droite. L\u2019écart est de ' + d.n + '.' }; },
      function (k) { var d = DEMI[k]; return { q: '$\\ce{' + (d.o > 1 ? d.o + ' ' : '') + d.ox + '} + {?}\\;\\ce{H+ + ' + d.n + ' e- = ' + dr(d) + '}$<br>Combien d\u2019ions ' + eqm('H+') + '&nbsp;?', r: d.h, c: d.w > 1 ? d.w + ' molécules d\u2019eau contiennent $2 \\times ' + d.w + ' = ' + d.h + '$ atomes d\u2019hydrogène.' : 'La molécule d\u2019eau contient 2 atomes d\u2019hydrogène.' }; },
      function () { var L = [], i, j; for (i = 0; i < 4; i++) { for (j = 0; j < 5; j++) { if (ME[i][1] !== OX[j][1]) { L.push([ME[i], OX[j]]); } } } L = pick(L); var a = L[0], o = L[1], m = a[1] * o[1] / pgcd(a[1], o[1]); return { q: 'Un atome ' + eqm(a[0]) + ' cède ' + a[1] + '&nbsp;électrons. ' + eqm(o[0]) + ' en capte ' + o[1] + '.<br>Quel est le plus petit nombre d\u2019électrons échangés qui convient aux deux&nbsp;?', r: m, c: 'C\u2019est le plus petit multiple commun de ' + a[1] + ' et de ' + o[1] + '&nbsp;: ' + m / a[1] + '&nbsp;' + eqm(a[0]) + ' pour ' + m / o[1] + '&nbsp;' + eqm(o[0]) + '.' }; },
      function () { var i = pick([1, 2, 3]), d = [['Fe', 'Fe^2+', 2], ['Al', 'Al^3+', 3], ['Zn', 'Zn^2+', 2], ['Cu', 'Cu^2+', 2]][i]; return { q: '$?\\; \\ce{Ag+ + ' + d[0] + ' -> } \\;?\\; \\ce{Ag + ' + d[1] + '}$<br>Quel est le coefficient manquant, le même des deux côtés&nbsp;?', r: d[2], c: eqm(d[0]) + ' cède ' + d[2] + '&nbsp;électrons, et chaque ion argent en capte un.' }; },
      function () { var L = pick([['MnO4-', 'Mn^2+', 5, 'Fe^2+', 'Fe^3+'], ['Cr2O7^2-', 'Cr^3+', 6, 'Fe^2+', 'Fe^3+']]); return { q: eqm(L[0]) + ' capte ' + L[2] + '&nbsp;électrons. Chaque ion ' + eqm(L[3]) + ' en cède un et devient ' + eqm(L[4]) + '.<br>Combien faut-il d\u2019ions ' + eqm(L[3]) + ' pour un ion ' + eqm(L[0]) + '&nbsp;?', r: L[2], c: 'Il faut ' + L[2] + '&nbsp;ions pour fournir les ' + L[2] + '&nbsp;électrons.' }; }];
    var S = Serie(root, 5, {
      init: function () { var L = shuffle(LG.slice()); Q = shuffle(GEN.map(function (f, i) { return f(L[i]); })); },
      show: function (i) { P = Q[i]; qEl.innerHTML = P.q; inp.value = ''; bt.disabled = false; typeset(qEl); },
      bilan: function (n, t0) { qEl.innerHTML = '<span class="nt-big-score">' + n + '&nbsp;/&nbsp;5</span><br>' + t0; }
    });
    function verif() { if (S.answered || S.fini) { return; } var x = num(inp.value); if (isNaN(x)) { S.say('Entrez un nombre entier, par exemple 3.'); return; } bt.disabled = true; S.answer(x === P.r, P.c + ' Réponse&nbsp;: <b>' + P.r + '</b>.', null); }
    bt.addEventListener('click', verif); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { verif(); } });
    S.start();
  })();

  /* =================== 7. Quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Un oxydant est une espèce capable de…', ['capter des électrons', 'céder des électrons', 'capter des protons'], 'Il gagne des électrons, et devient son réducteur conjugué.'],
      ['Au cours de la réaction, le réducteur est…', ['oxydé', 'réduit', 'inchangé'], 'Il perd des électrons&nbsp;: il subit une oxydation.'],
      ['Une oxydation est…', ['une perte d\u2019électrons', 'un gain d\u2019électrons', 'un gain de protons'], 'Dans une oxydation, les électrons sont écrits à droite, du côté des produits.'],
      ['$\\ce{MnO4- + 8 H+ + 5 e- = Mn^2+ + 4 H2O}$<br>Cette demi-équation est…', ['une réduction', 'une oxydation'], 'Les électrons sont à gauche&nbsp;: l\u2019ion permanganate les capte.'],
      ['$\\ce{H2 + 2 HO- = 2 H2O + 2 e-}$<br>Quel est le couple&nbsp;?', ['$\\ce{H2O / H2}$', '$\\ce{H2 / H2O}$', '$\\ce{HO- / H2O}$'], '$\\ce{H2}$ cède des électrons&nbsp;: c\u2019est le réducteur. L\u2019oxydant $\\ce{H2O}$ s\u2019écrit en premier.'],
      ['Une réaction d\u2019oxydo-réduction a lieu entre…', ['l\u2019oxydant d\u2019un couple et le réducteur d\u2019un autre', 'les deux oxydants', 'l\u2019oxydant et le réducteur du même couple'], 'L\u2019un capte les électrons que l\u2019autre cède.'],
      ['$\\ce{Cl2}$ devient $\\ce{2 Cl-}$. Combien d\u2019électrons a-t-il captés&nbsp;?', ['2', '1', '0'], 'La charge passe de $0$ à $-2$&nbsp;: $\\ce{Cl2 + 2 e- = 2 Cl-}$.'],
      ['Quelle équation est correctement ajustée&nbsp;?', ['$\\ce{2 Al + 3 Cu^2+ -> 2 Al^3+ + 3 Cu}$', '$\\ce{Al + Cu^2+ -> Al^3+ + Cu}$', '$\\ce{3 Al + 2 Cu^2+ -> 3 Al^3+ + 2 Cu}$'], 'Il y a 6&nbsp;électrons échangés, et la charge vaut $+6$ des deux côtés.'],
      ['Une lame de fer plongée dans une solution bleue d\u2019ions $\\ce{Cu^2+}$ se couvre d\u2019un dépôt rouge. Le réducteur est…', ['$\\ce{Fe}$', '$\\ce{Cu^2+}$', '$\\ce{Cu}$'], 'Le dépôt est du cuivre&nbsp;: les ions $\\ce{Cu^2+}$ ont capté des électrons cédés par le fer.'],
      ['Dans l\u2019équation d\u2019une réaction d\u2019oxydo-réduction, les électrons…', ['n\u2019apparaissent pas', 'sont écrits à gauche', 'sont écrits à droite'], 'Tous les électrons cédés sont captés&nbsp;: ils s\u2019éliminent quand on additionne les demi-équations.'],
      ['Pour ajuster l\u2019oxygène d\u2019une demi-équation, on ajoute…', ['des molécules $\\ce{H2O}$', 'des molécules $\\ce{O2}$', 'des ions $\\ce{H+}$'], 'La transformation a lieu dans l\u2019eau. On ajuste ensuite l\u2019hydrogène avec des ions $\\ce{H+}$.'],
      ['L\u2019ion $\\ce{Fe^2+}$ appartient aux couples $\\ce{Fe^3+ / Fe^2+}$ et $\\ce{Fe^2+ / Fe}$. Il peut donc être…', ['oxydant ou réducteur, selon le réactif', 'seulement oxydant', 'seulement réducteur'], 'Il est réducteur dans le premier couple, et oxydant dans le second.'],
      ['Un oxydant capte 2&nbsp;électrons, un réducteur en cède&nbsp;3. Ils réagissent dans les proportions…', ['3 oxydants pour 2 réducteurs', '2 oxydants pour 3 réducteurs', '1 oxydant pour 1 réducteur'], '$3 \\times 2 = 2 \\times 3 = 6$&nbsp;électrons.']
    ], 8);
  })();

})();
</script>
