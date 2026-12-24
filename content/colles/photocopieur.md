---
title: "Photocopieur"
date: 2021-03-06T14:23:56+01:00
weight : 1
draft: false
hidden: true
page_js: "js/photocopieur.js"
---


<style>
 	#correc
  {
    color: #006C65;
    border-left: solid 10px #C7DDDC;
  }
 	#comm
  {
    color: #004D80;
    border-left: solid 10px #B3CAD9;
  }
 	#commsum
  {
    color: #004D80;
  }
 	#correcsum
  {
    color: #006C65;
  }

details > summary:first-of-type {
  display: list-item;    
  cursor: pointer;       
}

details > summary:first-of-type {
  list-style: disclosure-closed inside;
}
details[open] > summary:first-of-type {
  list-style-type: disclosure-open;
}
.pc-figs { display: flex; flex-wrap: wrap; gap: 4px 16px; justify-content: center; margin: 1.2em 0 1.6em; padding: 10px 12px; background: #fff; border: 1px solid #E2E8F0; border-radius: 14px; }
.pc-figs svg { flex: 1 1 320px; max-width: 520px; height: auto; }
details.pc-details { margin: 1.8em 0; background: #fff; border: 1px solid #E2E8F0; border-radius: 14px; box-shadow: 0 1px 2px rgba(15,23,42,.04), 0 6px 20px -12px rgba(15,23,42,.18); overflow: hidden; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
details.pc-details > summary:first-of-type { display: flex; align-items: center; gap: 12px; padding: 13px 16px; list-style: none; cursor: pointer; user-select: none; transition: background .15s; }
details.pc-details > summary::-webkit-details-marker { display: none; }
details.pc-details > summary:hover { background: #F8FAFC; }
details.pc-details > summary:focus-visible { outline: 2px solid #D97706; outline-offset: -2px; }
.pc-sum-ico { flex: 0 0 34px; height: 34px; border-radius: 10px; background: #FEF3C7; color: #B45309; display: grid; place-items: center; }
.pc-sum-txt { flex: 1; min-width: 0; line-height: 1.3; }
.pc-sum-title { display: block; font-size: 15.5px; font-weight: 600; color: #0F172A; }
.pc-sum-sub { display: block; font-size: 13px; color: #64748B; }
.pc-sum-chev { flex: 0 0 auto; color: #94A3B8; transition: transform .2s ease; }
details.pc-details[open] > summary .pc-sum-chev { transform: rotate(180deg); }
details.pc-details[open] > summary:first-of-type { border-bottom: 1px solid #E2E8F0; }
.pc-body { padding: 14px 16px 16px; }
.pc-body > p { margin: 0 0 6px; font-size: 14.5px; line-height: 1.5; color: #475569; }
.pc-key { display: inline-block; width: 18px; height: 3px; border-radius: 2px; vertical-align: middle; margin-right: 4px; }
.pc-box svg { display: block; width: 100%; height: auto; }
.pc-ctrl { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center; justify-content: center; margin-top: 10px; font-size: 14px; color: #334155; }
.pc-seg { display: inline-flex; padding: 3px; background: #F1F5F9; border-radius: 11px; gap: 3px; }
.pc-btn { font: inherit; font-weight: 600; padding: 7px 14px; border-radius: 8px; border: 0; background: transparent; color: #475569; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
.pc-btn:hover { color: #0F172A; }
.pc-btn[aria-pressed="true"] { background: #fff; color: #B45309; box-shadow: 0 1px 3px rgba(15,23,42,.16); }
.pc-slider { display: flex; align-items: center; gap: 10px; flex: 1 1 260px; max-width: 400px; }
.pc-slider input { flex: 1; accent-color: #D97706; }
.pc-slider b { min-width: 58px; font-variant-numeric: tabular-nums; color: #0F172A; }
.pc-check { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.pc-check input { accent-color: #D97706; }
.pc-out { display: flex; flex-wrap: wrap; gap: 6px 22px; align-items: center; justify-content: center; margin-top: 12px; padding: 8px 14px; background: #F8FAFC; border-radius: 10px; font-size: 14.5px; line-height: 1.45; color: #334155; min-height: 82px; }
.pc-out b { font-variant-numeric: tabular-nums; color: #0F172A; }
.pc-out svg { width: 150px; flex: 0 0 150px; }
.pc-flou { color: #B91C1C; font-weight: 600; }
.pc-net { color: #047857; font-weight: 600; }
</style>





<h1 style="overflow-x:auto;">Photocopieur</h1>

<p style="text-align:center;"><i>CCINP</i></p>

<div class="pc-figs">
<svg viewBox='0 0 510 336' role='img' aria-label="Figure 1 : le document (point A) et le récepteur (point A') sont distants de 384 mm ; la lentille divergente L1, de centre O1, est placée à 180 mm du récepteur" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"><line x1='22' y1='160' x2='484' y2='160' stroke='#94A3B8' stroke-width='1'/><path d='M478,156 L485,160 L478,164' fill='none' stroke='#94A3B8' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'/><line x1='264' y1='36' x2='264' y2='74' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='444' y1='36' x2='444' y2='74' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='266' y1='36' x2='442' y2='36' stroke='#94A3B8' stroke-width='1'/><path d='M271,32.5 L265,36 L271,39.5 M437,32.5 L443,36 L437,39.5' fill='none' stroke='#94A3B8' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'/><text x='354.0' y='27' font-size='12.5' text-anchor='middle' fill='#475569'>180 mm</text><line x1='60' y1='284' x2='60' y2='240' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='444' y1='284' x2='444' y2='240' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='62' y1='284' x2='442' y2='284' stroke='#94A3B8' stroke-width='1'/><path d='M67,280.5 L61,284 L67,287.5 M437,280.5 L443,284 L437,287.5' fill='none' stroke='#94A3B8' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'/><text x='252.0' y='302' font-size='12.5' text-anchor='middle' fill='#475569'>384 mm</text><rect x='57' y='84' width='6' height='152' rx='3' fill='#334155'/><rect x='441' y='74' width='6' height='172' rx='3' fill='#CCFBF1' stroke='#0D9488' stroke-width='1.2'/><text x='72' y='104' font-size='13' fill='#334155' font-weight='600'>Document</text><text x='432' y='224' font-size='13' text-anchor='end' fill='#0D9488' font-weight='600'>Récepteur</text><path d='M264,84 V236 M258,75 L264,84 L270,75 M258,245 L264,236 L270,245' fill='none' stroke='#7C3AED' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><text x='273' y='262' font-size='14' text-anchor='start' fill='#7C3AED' font-weight='600'>L<tspan font-size='10.1' dy='3.5'>1</tspan></text><circle cx='60' cy='160' r='2.6' fill='#334155'/><text x='69' y='151' font-size='14.5' text-anchor='start' fill='#334155' font-family='Georgia, "Times New Roman", serif' font-style='italic'>A</text><circle cx='264' cy='160' r='2.6' fill='#334155'/><text x='272' y='151' font-size='14.5' text-anchor='start' fill='#334155' font-family='Georgia, "Times New Roman", serif' font-style='italic'>O<tspan font-size='10' dy='3.5' font-style='normal'>1</tspan></text><circle cx='444' cy='160' r='2.6' fill='#334155'/><text x='435' y='151' font-size='14.5' text-anchor='end' fill='#334155' font-family='Georgia, "Times New Roman", serif' font-style='italic'>A’</text><text x='255' y='328' font-size='12' text-anchor='middle' fill='#64748B' letter-spacing='0.6'>Figure 1</text></svg>
<svg viewBox='0 0 510 336' role='img' aria-label="Figure 2 : on ajoute une lentille L', de centre O', à 180 mm du document ; la lentille L1 reste à 180 mm du récepteur et la distance document-récepteur vaut toujours 384 mm" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"><line x1='22' y1='160' x2='484' y2='160' stroke='#94A3B8' stroke-width='1'/><path d='M478,156 L485,160 L478,164' fill='none' stroke='#94A3B8' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'/><line x1='60' y1='36' x2='60' y2='84' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='240' y1='36' x2='240' y2='84' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='62' y1='36' x2='238' y2='36' stroke='#94A3B8' stroke-width='1'/><path d='M67,32.5 L61,36 L67,39.5 M233,32.5 L239,36 L233,39.5' fill='none' stroke='#94A3B8' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'/><text x='150.0' y='27' font-size='12.5' text-anchor='middle' fill='#475569'>180 mm</text><line x1='264' y1='36' x2='264' y2='74' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='444' y1='36' x2='444' y2='74' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='266' y1='36' x2='442' y2='36' stroke='#94A3B8' stroke-width='1'/><path d='M271,32.5 L265,36 L271,39.5 M437,32.5 L443,36 L437,39.5' fill='none' stroke='#94A3B8' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'/><text x='354.0' y='27' font-size='12.5' text-anchor='middle' fill='#475569'>180 mm</text><line x1='60' y1='284' x2='60' y2='240' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='444' y1='284' x2='444' y2='240' stroke='#94A3B8' stroke-width='0.8' stroke-dasharray='2 3'/><line x1='62' y1='284' x2='442' y2='284' stroke='#94A3B8' stroke-width='1'/><path d='M67,280.5 L61,284 L67,287.5 M437,280.5 L443,284 L437,287.5' fill='none' stroke='#94A3B8' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'/><text x='252.0' y='302' font-size='12.5' text-anchor='middle' fill='#475569'>384 mm</text><rect x='57' y='84' width='6' height='152' rx='3' fill='#334155'/><rect x='441' y='74' width='6' height='172' rx='3' fill='#CCFBF1' stroke='#0D9488' stroke-width='1.2'/><text x='72' y='104' font-size='13' fill='#334155' font-weight='600'>Document</text><text x='432' y='224' font-size='13' text-anchor='end' fill='#0D9488' font-weight='600'>Récepteur</text><line x1='240' y1='84' x2='240' y2='236' stroke='#D97706' stroke-width='2.2' stroke-linecap='round'/><text x='233' y='262' font-size='14' text-anchor='end' fill='#D97706' font-weight='600'>L’</text><circle cx='240' cy='160' r='2.6' fill='#334155'/><text x='233' y='151' font-size='14.5' text-anchor='end' fill='#334155' font-family='Georgia, "Times New Roman", serif' font-style='italic'>O’</text><path d='M264,84 V236 M258,75 L264,84 L270,75 M258,245 L264,236 L270,245' fill='none' stroke='#7C3AED' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><text x='273' y='262' font-size='14' text-anchor='start' fill='#7C3AED' font-weight='600'>L<tspan font-size='10.1' dy='3.5'>1</tspan></text><circle cx='60' cy='160' r='2.6' fill='#334155'/><text x='69' y='151' font-size='14.5' text-anchor='start' fill='#334155' font-family='Georgia, "Times New Roman", serif' font-style='italic'>A</text><circle cx='264' cy='160' r='2.6' fill='#334155'/><text x='272' y='151' font-size='14.5' text-anchor='start' fill='#334155' font-family='Georgia, "Times New Roman", serif' font-style='italic'>O<tspan font-size='10' dy='3.5' font-style='normal'>1</tspan></text><circle cx='444' cy='160' r='2.6' fill='#334155'/><text x='435' y='151' font-size='14.5' text-anchor='end' fill='#334155' font-family='Georgia, "Times New Roman", serif' font-style='italic'>A’</text><text x='255' y='328' font-size='12' text-anchor='middle' fill='#64748B' letter-spacing='0.6'>Figure 2</text></svg>
</div>

On considère un photocopieur, qui forme l'image d'un document à photocopier sur un récepteur, qui est une surface photosensible. On place à 180 mm du récepteur une lentille (L1) de focale -90 mm (fig.1).
1. Est-il possible de voir quelque chose sur le récepteur ?
2. On place ensuite une lentille (L’) à 180 mm du document (fig. 2). Déterminer sa focale pour obtenir une image sur le récepteur.<br>
En déduire le grandissement  de l’association des deux lentilles et indiquer quel type de tirage permettra cet objectif : transformation de A4 en A3 ou de A4 en A5.
3. (L’) est en réalité un système de deux lentilles (L2) et (L3) accolées, avec (L2) identique à (L1). Calculer la distance focale image  de la lentille (L3). Quelle est la nature de cette lentille mince ?
4. On glisse alors la lentille (L3) afin de l’accoler à (L1). Montrer que l’image du document reste sur le récepteur et calculer le grandissement correspondant  correspondant à l’association de ces trois lentilles ; en déduire le type de tirage obtenu.

<details class="pc-details">
<summary>
<span class="pc-sum-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/></svg></span>
<span class="pc-sum-txt"><span class="pc-sum-title">Animation : la lentille mobile L<sub>3</sub></span><span class="pc-sum-sub">Tracé des rayons, agrandissement et réduction — à ouvrir après avoir cherché</span></span>
<svg class="pc-sum-chev" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
</summary>
<div class="pc-body">
{{< photocopieur >}}
</div>
</details>
