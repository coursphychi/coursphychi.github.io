+++
title = "Quantité de matière"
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
/* composer une masse molaire : extrait du tableau périodique */
.pt-tab { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 4px; max-width: 560px; margin: 0.8em auto; }
.pt-el { display: flex; flex-direction: column; align-items: center; min-width: 0; padding: 0.3em 0; border: 1.5px solid color-mix(in srgb, var(--e) 60%, #64748B); border-radius: 8px; background: color-mix(in srgb, var(--e) 28%, #fff); color: var(--ink); cursor: pointer; font: inherit; line-height: 1.2; transition: transform 0.1s, box-shadow 0.1s; }
.pt-el:hover { transform: translateY(-2px); box-shadow: 0 4px 10px rgba(15, 23, 42, 0.18); }
.pt-el:focus-visible { outline: 3px solid var(--blue-lt); outline-offset: 1px; }
.pt-el b { font-size: 1.1em; } .pt-el small { font-size: 0.72em; color: #334155; }
.pt-sep { grid-column: 1 / -1; height: 4px; }
.pt-res { max-width: 620px; margin: 0.4em auto; padding: 0.7em 1em; border-radius: 12px; background: var(--slate-bg); border: 1px solid var(--line); text-align: center; }
.pt-for { font-family: Georgia, "Times New Roman", serif; font-size: 1.7em; color: var(--navy); min-height: 1.3em; }
.pt-at { display: flex; flex-wrap: wrap; justify-content: center; gap: 3px; min-height: 26px; margin: 0.3em 0; }
.pt-at i { display: grid; place-items: center; width: var(--d); height: var(--d); border-radius: 50%; font-style: normal; font-size: 10px; font-weight: 700; color: #0F172A; border: 1px solid rgba(15, 23, 42, 0.35); background: radial-gradient(circle at 35% 30%, #fff, var(--e) 75%); }
.pt-cal { font-family: Georgia, "Times New Roman", serif; font-size: 1.1em; min-height: 1.5em; } .pt-cal b { color: #C2410C; }
.pt-part { display: flex; height: 26px; border-radius: 8px; overflow: hidden; background: #E2E8F0; }
.pt-part span { display: grid; place-items: center; min-width: 0; overflow: hidden; white-space: nowrap; font-size: 0.8em; font-weight: 700; color: #0F172A; background: var(--e); transition: width 0.3s; }
/* carte des relations */
.ct-svg { max-width: 600px; }
.ct-e path { stroke: #CBD5E1; stroke-width: 1.8; } .ct-e rect { fill: #fff; stroke: #CBD5E1; stroke-width: 1.5; } .ct-e text { fill: #64748B; }
.ct-e, .ct-b { transition: opacity 0.25s; } .ct-b { opacity: 0.35; } .ct-e { opacity: 0.75; }
.ct-e.on { opacity: 1; } .ct-e.on path { stroke: #EA580C; stroke-width: 2.8; } .ct-e.on rect { fill: #FFF7E0; stroke: #EA580C; stroke-width: 1.5; } .ct-e.on text { fill: #9A3412; }
.ct-b.on { opacity: 1; }
.nt-lab .ct-msg { font-size: 1em; color: var(--ink); }
@media (prefers-reduced-motion: reduce) { .pt-el, .pt-part span, .ct-e, .ct-b { transition: none; } }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<p>Le mode révision masque les mots-clés&nbsp;: essayez de les retrouver de mémoire, puis cliquez dessus pour vérifier.</p>
</div>

<p class="nt-lead">Une réaction chimique se joue entre des atomes, des molécules et des ions, qui réagissent par nombres entiers. Pour la prévoir, il faut savoir <b>combien</b> d'entités sont présentes au départ. Mais aucun appareil du laboratoire ne les compte&nbsp;: une balance affiche des grammes, une éprouvette des millilitres. Comment passer de ces mesures à la quantité de matière $n$, en moles&nbsp;?</p>

## La masse molaire {.nt-h2}

### Peser un paquet plutôt qu'une feuille {.nt-h3}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>Une feuille de papier A4 pèse $\pu{5,0 g}$ et une rame contient 500 feuilles. Une pile de feuilles pèse $\pu{7,5 kg}$. Combien de <b>rames</b> contient-elle&nbsp;?</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Trois rames, et deux façons de le trouver</span></summary>
<div class="nt-d-body">
<p><b>En comptant les feuilles&nbsp;:</b><br>
$\dfrac{\pu{7500 g}}{\pu{5,0 g}} = 1500$ feuilles, puis $\dfrac{1500}{500} = 3$ rames.</p>
<p><b>En pesant une rame&nbsp;:</b><br>
une rame pèse $500 \times \pu{5,0 g} = \pu{2500 g}$, donc $\dfrac{\pu{7500 g}}{\pu{2500 g}} = 3$ rames.</p>
<p>La seconde méthode évite de passer par le nombre de feuilles. Une fois que l'on connaît la masse d'une rame, une seule division suffit.</p>
</div>
</details>

<p>En seconde, on suivait le premier chemin&nbsp;: la masse d'une entité, puis le nombre $N$ d'entités, puis le nombre de moles. Le second chemin est plus court&nbsp;: il suffit de connaître la masse d'<b>une mole</b>.</p>

<div class="nt-lab" id="lab-chemins">
<p class="nt-tag"><i class="fa-solid fa-route"></i>Animation</p>
<p class="nt-lab-title">Deux chemins vers le nombre de paquets</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup"><label><input type="radio" name="ch" value="papier" checked><span>feuilles de papier</span></label><label><input type="radio" name="ch" value="carbone"><span>atomes de carbone</span></label><label><input type="radio" name="ch" value="eau"><span>molécules d'eau</span></label></div></div>
<canvas role="img" aria-label="Deux chemins de la masse m au nombre de paquets n : un détour par le nombre N d'entités, ou un chemin direct qui divise par la masse d'un paquet."></canvas>
<div class="nt-ctrls"><label class="nt-ctrl">Masse de l'échantillon&nbsp;: <b class="out-m"></b><input type="range" min="1" max="20" step="1" value="15" data-in="m"></label></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="go"><i class="fa-solid fa-play"></i>&nbsp; Parcourir les deux chemins</button></div>
<div class="nt-b nt-demo-box nt-etapes-calc" aria-live="polite"></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">masse molaire</span> $M$ d'une espèce chimique est la <span class="imp nt-hole">masse d'une mole</span> d'entités de cette espèce. Elle s'exprime en <span class="imp nt-hole">gramme par mole</span> ($\pu{g*mol-1}$).</p>
</div>

<p>Une mole contient $N_\text{A} = \pu{6,02E23 mol-1}$ entités. Sa masse est donc $N_\text{A}$ fois celle d'une entité, comme une rame est 500 fois plus lourde qu'une feuille&nbsp;:</p>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Formule</p>
<p class="nt-f-math">$M = N_\text{A} \times m_\text{entité}$</p>
<div class="nt-f-units"><span>$M$&nbsp;: masse molaire en <b>g·mol<sup>−1</sup></b></span><span>$N_\text{A}$&nbsp;: constante d'Avogadro en <b>mol<sup>−1</sup></b></span><span>$m_\text{entité}$&nbsp;: masse d'une entité en <b>g</b></span></div>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple</p>
<p>Un atome de carbone a une masse de $\pu{1,99E-23 g}$. La masse molaire du carbone vaut donc&nbsp;:<br>
$M(\ce{C}) = \pu{6,02E23 mol-1} \times \pu{1,99E-23 g} = \pu{12,0 g*mol-1}$.</p>
</div>

### La masse molaire atomique {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">masse molaire atomique</span> d'un élément est la masse d'une mole d'<b>atomes</b> de cet élément, pris tel qu'on le trouve dans la nature. Elle est indiquée dans le <span class="imp nt-hole">tableau périodique</span>.</p>
</div>

<div class="nt-embed" style="max-width:600px;">
<img src="https://presentationssite.github.io/molexemple.png" alt="Huit échantillons d'une mole d'atomes chacun : 65,4 g de zinc, 12,0 g de carbone, 24,3 g de magnésium, 63,5 g de cuivre, 32,1 g de soufre, 28,1 g de silicium, 207 g de plomb et 118,7 g d'étain." loading="lazy" style="width:100%; border-radius:12px; margin:0;">
</div>

<p class="nt-cap" style="margin-top:0.4em !important;">Huit échantillons d'une mole&nbsp;: le même nombre d'atomes dans chacun, mais des masses très différentes. Ce sont les valeurs du tableau périodique.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>Le noyau de carbone 12 contient 12&nbsp;nucléons, et $M(\ce{C}) = \pu{12,0 g*mol-1}$. L'oxygène 16 en contient 16, et $M(\ce{O}) = \pu{16,0 g*mol-1}$. Est-ce une coïncidence&nbsp;? Et pourquoi trouve-t-on $\pu{35,5 g*mol-1}$ pour le chlore, alors qu'un noyau ne contient pas de demi-nucléon&nbsp;?</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un gramme par mole de nucléons, et une moyenne pour le chlore</span></summary>
<div class="nt-d-body">
<p>Ce n'est pas une coïncidence. Une mole de nucléons pèse environ un gramme&nbsp;: $\pu{6,02E23} \times \pu{1,67E-24 g} \approx \pu{1,0 g}$. Les électrons étant presque sans masse, une mole d'atomes de nombre de masse $A$ pèse environ $A$&nbsp;grammes.</p>
<p>Le chlore naturel est un mélange de deux isotopes&nbsp;: 76&nbsp;% de $\ce{^{35}Cl}$ et 24&nbsp;% de $\ce{^{37}Cl}$. La masse d'une mole est une moyenne&nbsp;:<br>
$0{,}76 \times 35 + 0{,}24 \times 37 \approx 35{,}5$.</p>
</div>
</details>

### Les ions et les molécules {.nt-h3}

<p>Un <b>ion monoatomique</b> est un atome qui a perdu ou gagné quelques électrons. Un électron étant près de 2000 fois plus léger qu'un nucléon, la masse ne change presque pas&nbsp;: $M(\ce{Cl-}) = M(\ce{Cl}) = \pu{35,5 g*mol-1}$.</p>

<p>Une <b>molécule</b> pèse autant que l'ensemble de ses atomes. Une mole de molécules d'eau contient une mole d'atomes d'oxygène et <b>deux</b> moles d'atomes d'hydrogène&nbsp;:</p>

<p class="nt-big">$M(\ce{H2O}) = 2 \times M(\ce{H}) + M(\ce{O}) = 2 \times 1{,}0 + 16{,}0 = \pu{18,0 g*mol-1}$</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La masse molaire d'une molécule ou d'un ion est la <span class="imp nt-hole">somme</span> des masses molaires atomiques de tous les atomes qui le composent.</p>
</div>

<div class="nt-lab" id="lab-molaire">
<p class="nt-tag"><i class="fa-solid fa-atom"></i>Animation</p>
<p class="nt-lab-title">Composer une entité et calculer sa masse molaire</p>
<p>Choisissez une espèce, ou cliquez sur les éléments pour ajouter des atomes un à un. Sous chaque symbole figure la masse molaire atomique en $\pu{g*mol-1}$.</p>
<div class="nt-btns pt-pre"></div>
<div class="pt-tab"></div>
<div class="pt-res">
<p class="pt-for" aria-live="polite"></p>
<div class="pt-at" aria-hidden="true"></div>
<p class="pt-cal" aria-live="polite"></p>
<p class="nt-note pt-part-t">Part de chaque élément dans la masse</p>
<div class="pt-part"></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-btns"><button type="button" class="nt-btn" data-act="undo"><i class="fa-solid fa-rotate-left"></i>&nbsp; Retirer le dernier atome</button><button type="button" class="nt-btn" data-act="clear"><i class="fa-solid fa-trash"></i>&nbsp; Tout effacer</button></div>
</div>

<div class="nt-scroll"><table class="nt-t">
<thead><tr><th>espèce</th><th>calcul</th><th>masse molaire</th></tr></thead>
<tbody>
<tr><td>propane $\ce{C3H8}$</td><td>$3 \times 12{,}0 + 8 \times 1{,}0$</td><td>$\pu{44,0 g*mol-1}$</td></tr>
<tr><td>ion sulfate $\ce{SO4^2-}$</td><td>$32{,}1 + 4 \times 16{,}0$</td><td>$\pu{96,1 g*mol-1}$</td></tr>
<tr><td>hydroxyde de calcium $\ce{Ca(OH)2}$</td><td>$40{,}1 + 2 \times (16{,}0 + 1{,}0)$</td><td>$\pu{74,1 g*mol-1}$</td></tr>
</tbody>
</table></div>

<div class="nt-lab nt-trainer" id="tr-molaire">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Calculer une masse molaire</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q nt-tr-q"></p>
<div class="nt-tr-ans"><span class="nt-champ"><label for="trM-x">$M$&nbsp;=</label><input id="trM-x" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 18,0"><span class="nt-u">g·mol<sup>−1</sup></span></span><button type="button" class="nt-btn nt-btn-main" data-act="check"><i class="fa-solid fa-check"></i>&nbsp; Valider</button></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn" data-act="next">Question suivante</button></div>
</div>

### De la masse à la quantité de matière {.nt-h3}

<p>Le nombre de paquets s'obtient en divisant la masse totale par la masse d'un paquet&nbsp;:</p>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Formule</p>
<p class="nt-f-math">$n = \dfrac{m}{M}$</p>
<div class="nt-f-units"><span>$n$&nbsp;: quantité de matière en <b>mol</b></span><span>$m$&nbsp;: masse de l'échantillon en <b>g</b></span><span>$M$&nbsp;: masse molaire en <b>g·mol<sup>−1</sup></b></span></div>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>La masse molaire est en grammes par mole&nbsp;: la masse doit donc être convertie en <b>grammes</b>. Les unités permettent de contrôler la formule&nbsp;: des grammes divisés par des grammes par mole donnent des moles.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1</p>
<p>Un comprimé contient $\pu{500 mg}$ de paracétamol, de formule $\ce{C8H9NO2}$. Quelle quantité de matière de paracétamol contient-il&nbsp;? Combien de molécules cela représente-t-il&nbsp;?</p>
<p><b>Données&nbsp;:</b> $M(\ce{H}) = 1{,}0$&nbsp;; $M(\ce{C}) = 12{,}0$&nbsp;; $M(\ce{N}) = 14{,}0$&nbsp;; $M(\ce{O}) = 16{,}0$ (en $\pu{g*mol-1}$).</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Environ 3,31 mmol</span></summary>
<div class="nt-d-body">
<p><b>Masse molaire&nbsp;:</b><br>
$M = 8 \times 12{,}0 + 9 \times 1{,}0 + 14{,}0 + 2 \times 16{,}0 = \pu{151,0 g*mol-1}$.</p>
<p><b>Quantité de matière&nbsp;:</b><br>
$n = \dfrac{m}{M} = \dfrac{\pu{0,500 g}}{\pu{151,0 g*mol-1}} = \pu{3,31E-3 mol} = \pu{3,31 mmol}$.</p>
<p><b>Nombre de molécules&nbsp;:</b><br>
$N = n \times N_\text{A} = \pu{3,31E-3 mol} \times \pu{6,02E23 mol-1} \approx \pu{1,99E21}$&nbsp;: deux mille milliards de milliards de molécules dans un seul comprimé.</p>
</div>
</details>

## À partir du volume d'un liquide ou d'un solide {.nt-h2}

### Masse volumique et densité {.nt-h3}

<p>Un liquide se mesure plus facilement à l'éprouvette qu'à la balance. Pour revenir à la masse, il faut savoir combien pèse chaque millilitre.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">masse volumique</span> $\rho$ d'un échantillon est sa <span class="imp nt-hole">masse par unité de volume</span>&nbsp;: $\rho = \dfrac{m}{V}$.</p>
<p>Son unité dans le Système international est le $\pu{kg*m-3}$, mais on utilise aussi le $\pu{g*mL-1}$ ou le $\pu{kg*L-1}$.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir&nbsp;: les conversions</p>
<p>Un litre d'eau pèse un kilogramme. Toutes les autres écritures s'en déduisent&nbsp;:</p>
<p class="nt-center">$\rho_\text{eau} = \pu{1,0 kg*L-1} = \pu{1,0 g*mL-1} = \pu{1,0 g*cm-3} = \pu{1,0E3 kg*m-3}$</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">densité</span> $d$ d'un liquide ou d'un solide compare sa masse volumique à celle de l'<span class="imp nt-hole">eau</span>&nbsp;: $d = \dfrac{\rho}{\rho_\text{eau}}$. Elle n'a <span class="imp nt-hole">pas d'unité</span>.</p>
</div>

<p>L'éthanol a une densité de 0,79&nbsp;: à volume égal, sa masse vaut 0,79&nbsp;fois celle de l'eau. Un millilitre d'eau pesant un gramme, un millilitre d'éthanol pèse donc $\pu{0,79 g}$. En $\pu{g*mL-1}$, la masse volumique a <b>la même valeur</b> que la densité.</p>

### Du volume à la quantité de matière {.nt-h3}

<p>Il suffit de deux étapes&nbsp;: le volume donne la masse, puis la masse donne la quantité de matière.</p>

<div class="nt-lab" id="lab-liquide">
<p class="nt-tag"><i class="fa-solid fa-flask"></i>Animation</p>
<p class="nt-lab-title">Combien de moles dans l'éprouvette&nbsp;?</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup"><label><input type="radio" name="lq" value="eau" checked><span>eau</span></label><label><input type="radio" name="lq" value="eth"><span>éthanol</span></label><label><input type="radio" name="lq" value="ace"><span>acétone</span></label><label><input type="radio" name="lq" value="gly"><span>glycérol</span></label></div></div>
<canvas role="img" aria-label="Une éprouvette graduée posée sur une balance tarée. Le liquide est découpé en tranches d'une mole. À côté, la suite des calculs du volume à la masse, puis à la quantité de matière."></canvas>
<div class="nt-ctrls"><label class="nt-ctrl">Volume de liquide&nbsp;: <b class="out-V"></b><input type="range" min="5" max="100" step="5" value="60" data-in="V"></label></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode</p>
<p>Pour déterminer la quantité de matière d'un liquide ou d'un solide pur de volume $V$&nbsp;:</p>
<ol class="nt-steps">
<li><p>Calculer la <b>masse</b>&nbsp;: $m = \rho \times V$.</p></li>
<li><p>En déduire la <b>quantité de matière</b>&nbsp;: $n = \dfrac{m}{M}$.</p></li>
</ol>
<p>En une seule ligne&nbsp;: $n = \dfrac{\rho \times V}{M}$. Inutile de l'apprendre&nbsp;: les deux étapes suffisent à la retrouver.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2</p>
<p>Un flacon de dissolvant contient $\pu{50 mL}$ d'acétone pure, $\ce{C3H6O}$, de masse volumique $\rho = \pu{7,9E2 kg*m-3}$ et de masse molaire $M = \pu{58,0 g*mol-1}$. Quelle quantité de matière d'acétone contient-il&nbsp;?</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Environ 0,68 mol</span></summary>
<div class="nt-d-body">
<p><b>Unités&nbsp;:</b> $\rho = \pu{7,9E2 kg*m-3} = \pu{0,79 g*mL-1}$. Le volume étant en millilitres, la masse sera directement en grammes.</p>
<p><b>Masse&nbsp;:</b><br>
$m = \rho \times V = \pu{0,79 g*mL-1} \times \pu{50 mL} = \pu{39,5 g}$.</p>
<p><b>Quantité de matière&nbsp;:</b><br>
$n = \dfrac{m}{M} = \dfrac{\pu{39,5 g}}{\pu{58,0 g*mol-1}} \approx \pu{0,68 mol}$.</p>
</div>
</details>

## Dans un mélange {.nt-h2}

<p>Un mélange n'a pas de masse molaire&nbsp;: ses entités n'ont pas toutes la même masse. On traite donc ses constituants <b>un par un</b>, à partir de sa composition.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode</p>
<p>Pour chaque espèce du mélange&nbsp;:</p>
<ol class="nt-steps">
<li><p>Calculer sa <b>masse dans le mélange</b>&nbsp;: $m_\text{espèce} = \text{pourcentage massique} \times m_\text{mélange}$.</p></li>
<li><p>Diviser par <b>sa</b> masse molaire&nbsp;: $n_\text{espèce} = \dfrac{m_\text{espèce}}{M_\text{espèce}}$.</p></li>
</ol>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 3&nbsp;: un mélange solide</p>
<p>Une bague en or «&nbsp;18&nbsp;carats&nbsp;» de $\pu{5,0 g}$ est un alliage contenant, en masse, 75,0&nbsp;% d'or, 12,5&nbsp;% d'argent et 12,5&nbsp;% de cuivre. Quelle est la quantité de matière de chaque métal&nbsp;?</p>
<p><b>Données&nbsp;:</b> $M(\ce{Au}) = 197{,}0$&nbsp;; $M(\ce{Ag}) = 107{,}9$&nbsp;; $M(\ce{Cu}) = 63{,}5$ (en $\pu{g*mol-1}$).</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">19 mmol d'or, 5,8 mmol d'argent et 9,8 mmol de cuivre</span></summary>
<div class="nt-d-body">
<div class="nt-scroll"><table class="nt-t">
<thead><tr><th>métal</th><th>masse dans la bague</th><th>quantité de matière</th></tr></thead>
<tbody>
<tr><td>or</td><td>$75{,}0\,\% \times \pu{5,0 g} = \pu{3,75 g}$</td><td>$\dfrac{\pu{3,75 g}}{\pu{197,0 g*mol-1}} \approx \pu{19 mmol}$</td></tr>
<tr><td>argent</td><td>$12{,}5\,\% \times \pu{5,0 g} = \pu{0,625 g}$</td><td>$\dfrac{\pu{0,625 g}}{\pu{107,9 g*mol-1}} \approx \pu{5,8 mmol}$</td></tr>
<tr><td>cuivre</td><td>$12{,}5\,\% \times \pu{5,0 g} = \pu{0,625 g}$</td><td>$\dfrac{\pu{0,625 g}}{\pu{63,5 g*mol-1}} \approx \pu{9,8 mmol}$</td></tr>
</tbody>
</table></div>
<svg class='nt-svg nt-svg-m' viewBox='0 0 560 190' role='img' aria-label="Composition d'un bijou en or 18 carats : en masse, 75 % d'or, 12,5 % d'argent et 12,5 % de cuivre ; en nombre d'atomes, 55 % d'or, 17 % d'argent et 28 % de cuivre."><text x='20' y='22' font-size='16' fill='#12305A' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>en masse</text><rect x='20.0' y='30' width='390.0' height='46' fill='#D9A514' stroke='#fff' stroke-width='1.3'/><text x='215.0' y='50' font-size='15' text-anchor='middle' fill='#3B2A00' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>or</text><text x='215.0' y='67' font-size='15' text-anchor='middle' fill='#3B2A00' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>75 %</text><rect x='410.0' y='30' width='65.0' height='46' fill='#B6C2CF' stroke='#fff' stroke-width='1.3'/><text x='442.5' y='50' font-size='15' text-anchor='middle' fill='#1E293B' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>argent</text><text x='442.5' y='67' font-size='15' text-anchor='middle' fill='#1E293B' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>12,5 %</text><rect x='475.0' y='30' width='65.0' height='46' fill='#C2602E' stroke='#fff' stroke-width='1.3'/><text x='507.5' y='50' font-size='15' text-anchor='middle' fill='#FFFFFF' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>cuivre</text><text x='507.5' y='67' font-size='15' text-anchor='middle' fill='#FFFFFF' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>12,5 %</text><text x='20' y='104' font-size='16' fill='#12305A' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>en quantité de matière</text><rect x='20.0' y='112' width='285.5' height='46' fill='#D9A514' stroke='#fff' stroke-width='1.3'/><text x='162.7' y='132' font-size='15' text-anchor='middle' fill='#3B2A00' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>or</text><text x='162.7' y='149' font-size='15' text-anchor='middle' fill='#3B2A00' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>55 %</text><rect x='305.5' y='112' width='86.8' height='46' fill='#B6C2CF' stroke='#fff' stroke-width='1.3'/><text x='348.9' y='132' font-size='15' text-anchor='middle' fill='#1E293B' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>argent</text><text x='348.9' y='149' font-size='15' text-anchor='middle' fill='#1E293B' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>17 %</text><rect x='392.3' y='112' width='147.7' height='46' fill='#C2602E' stroke='#fff' stroke-width='1.3'/><text x='466.2' y='132' font-size='15' text-anchor='middle' fill='#FFFFFF' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>cuivre</text><text x='466.2' y='149' font-size='15' text-anchor='middle' fill='#FFFFFF' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>28 %</text></svg>
<p>L'or représente les trois quarts de la masse, mais à peine plus de la moitié des atomes&nbsp;: les atomes d'or sont très lourds, il en faut peu pour faire beaucoup de grammes.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 4&nbsp;: un mélange liquide</p>
<p>Un vinaigre blanc contient 8,0&nbsp;% en masse d'acide éthanoïque $\ce{C2H4O2}$ ($M = \pu{60,0 g*mol-1}$). Le reste est de l'eau ($M = \pu{18,0 g*mol-1}$). Quelles sont les quantités de matière d'acide et d'eau dans $\pu{1,0 kg}$ de ce vinaigre&nbsp;?</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">1,3 mol d'acide et 51 mol d'eau</span></summary>
<div class="nt-d-body">
<p><b>Acide éthanoïque&nbsp;:</b><br>
$m = 8{,}0\,\% \times \pu{1000 g} = \pu{80 g}$, donc $n = \dfrac{\pu{80 g}}{\pu{60,0 g*mol-1}} \approx \pu{1,3 mol}$.</p>
<p><b>Eau&nbsp;:</b><br>
$m = 92{,}0\,\% \times \pu{1000 g} = \pu{920 g}$, donc $n = \dfrac{\pu{920 g}}{\pu{18,0 g*mol-1}} \approx \pu{51 mol}$.</p>
<p>Il y a donc environ 38&nbsp;molécules d'eau pour une molécule d'acide.</p>
</div>
</details>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarque</p>
<p>La composition est parfois donnée <b>en volume</b>. Un alcool à 70&nbsp;%&nbsp;vol contient $\pu{70 mL}$ d'éthanol pour $\pu{100 mL}$ de mélange&nbsp;: on calcule d'abord le volume d'éthanol, puis on passe par sa masse volumique, comme pour un liquide pur.</p>
</div>

## À partir du volume d'un gaz {.nt-h2}

### Une mole de gaz prend toujours la même place {.nt-h3}

<p>Une mole d'eau liquide occupe $\pu{18 mL}$, une mole d'éthanol liquide $\pu{58 mL}$, une mole de fer $\pu{7 mL}$&nbsp;: à chaque espèce son volume. En est-il de même pour les gaz&nbsp;?</p>

<div class="nt-lab" id="lab-gaz">
<p class="nt-tag"><i class="fa-solid fa-gauge-high"></i>Animation</p>
<p class="nt-lab-title">Une mole de gaz sous un piston</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup"><label><input type="radio" name="gz" value="he" checked><span>hélium He</span></label><label><input type="radio" name="gz" value="o2"><span>dioxygène O<sub>2</sub></span></label><label><input type="radio" name="gz" value="co2"><span>dioxyde de carbone CO<sub>2</sub></span></label></div></div>
<canvas role="img" aria-label="Un cylindre fermé par un piston mobile contient une mole de gaz et repose sur une balance. La hauteur du piston dépend de la température et de la pression, mais pas du gaz."></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Température&nbsp;: <b class="out-T"></b><input type="range" min="-20" max="100" step="10" value="20" data-in="T"></label>
<label class="nt-ctrl">Pression&nbsp;: <b class="out-P"></b><input type="range" min="0" max="3" step="1" value="1" data-in="P"></label>
</div>
<div class="nt-read" aria-live="polite"><span>volume d'une mole&nbsp;: <b class="out-Vm"></b></span><span>masse d'une mole&nbsp;: <b class="out-M"></b></span></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>Une mole d'eau liquide occupe $\pu{18 mL}$. À $\pu{100 °C}$, sous la pression atmosphérique, une mole de vapeur d'eau occupe $\pu{31 L}$. De combien les molécules se sont-elles éloignées&nbsp;? Pourquoi la nature du gaz ne compte-t-elle presque plus&nbsp;?</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Un gaz est surtout fait de vide</span></summary>
<div class="nt-d-body">
<p>Le nombre de molécules n'a pas changé, mais le volume a été multiplié par $\dfrac{\pu{31 L}}{\pu{0,018 L}} \approx 1700$. Un volume se multiplie par 1700 lorsque les distances se multiplient par la racine cubique de 1700, soit environ 12 ($12 \times 12 \times 12 = 1728$).</p>
<svg class='nt-svg nt-svg-m' viewBox='0 0 560 300' role='img' aria-label="À la même échelle, l'eau liquide, dont les molécules se touchent, et la vapeur d'eau, dont les molécules sont environ douze fois plus éloignées les unes des autres."><defs><g id='hm-eau'><g fill='#E2E8F0' stroke='#94A3B8' stroke-width='0.5'><circle cx='4' cy='3' r='2.9'/><circle cx='-4' cy='3' r='2.9'/></g><circle r='4.6' fill='#DC2626'/></g></defs><rect x='20' y='30' width='220' height='220' rx='14' fill='#E0F2FE' stroke='#7DD3FC'/><rect x='320' y='30' width='220' height='220' rx='14' fill='#F8FAFC' stroke='#CBD5E1'/><use href='#hm-eau' transform='translate(30,40) rotate(202)'/><use href='#hm-eau' transform='translate(31,53) rotate(10)'/><use href='#hm-eau' transform='translate(31,68) rotate(30)'/><use href='#hm-eau' transform='translate(30,81) rotate(141)'/><use href='#hm-eau' transform='translate(32,95) rotate(134)'/><use href='#hm-eau' transform='translate(30,108) rotate(328)'/><use href='#hm-eau' transform='translate(32,121) rotate(99)'/><use href='#hm-eau' transform='translate(30,133) rotate(190)'/><use href='#hm-eau' transform='translate(30,147) rotate(343)'/><use href='#hm-eau' transform='translate(31,159) rotate(126)'/><use href='#hm-eau' transform='translate(31,172) rotate(280)'/><use href='#hm-eau' transform='translate(32,185) rotate(149)'/><use href='#hm-eau' transform='translate(31,200) rotate(260)'/><use href='#hm-eau' transform='translate(30,212) rotate(147)'/><use href='#hm-eau' transform='translate(31,225) rotate(156)'/><use href='#hm-eau' transform='translate(30,240) rotate(41)'/><use href='#hm-eau' transform='translate(43,41) rotate(143)'/><use href='#hm-eau' transform='translate(44,55) rotate(358)'/><use href='#hm-eau' transform='translate(44,69) rotate(100)'/><use href='#hm-eau' transform='translate(43,82) rotate(325)'/><use href='#hm-eau' transform='translate(45,93) rotate(182)'/><use href='#hm-eau' transform='translate(44,107) rotate(324)'/><use href='#hm-eau' transform='translate(44,121) rotate(51)'/><use href='#hm-eau' transform='translate(45,134) rotate(142)'/><use href='#hm-eau' transform='translate(45,147) rotate(121)'/><use href='#hm-eau' transform='translate(43,161) rotate(148)'/><use href='#hm-eau' transform='translate(44,172) rotate(357)'/><use href='#hm-eau' transform='translate(43,187) rotate(146)'/><use href='#hm-eau' transform='translate(45,201) rotate(9)'/><use href='#hm-eau' transform='translate(44,212) rotate(78)'/><use href='#hm-eau' transform='translate(45,226) rotate(317)'/><use href='#hm-eau' transform='translate(45,238) rotate(316)'/><use href='#hm-eau' transform='translate(57,41) rotate(69)'/><use href='#hm-eau' transform='translate(57,54) rotate(81)'/><use href='#hm-eau' transform='translate(57,66) rotate(22)'/><use href='#hm-eau' transform='translate(57,80) rotate(185)'/><use href='#hm-eau' transform='translate(59,94) rotate(224)'/><use href='#hm-eau' transform='translate(59,107) rotate(106)'/><use href='#hm-eau' transform='translate(56,119) rotate(86)'/><use href='#hm-eau' transform='translate(58,135) rotate(310)'/><use href='#hm-eau' transform='translate(56,147) rotate(127)'/><use href='#hm-eau' transform='translate(57,159) rotate(270)'/><use href='#hm-eau' transform='translate(57,174) rotate(333)'/><use href='#hm-eau' transform='translate(59,186) rotate(123)'/><use href='#hm-eau' transform='translate(57,199) rotate(112)'/><use href='#hm-eau' transform='translate(57,212) rotate(219)'/><use href='#hm-eau' transform='translate(58,226) rotate(16)'/><use href='#hm-eau' transform='translate(56,238) rotate(269)'/><use href='#hm-eau' transform='translate(70,40) rotate(133)'/><use href='#hm-eau' transform='translate(70,53) rotate(161)'/><use href='#hm-eau' transform='translate(71,69) rotate(206)'/><use href='#hm-eau' transform='translate(72,81) rotate(20)'/><use href='#hm-eau' transform='translate(71,93) rotate(107)'/><use href='#hm-eau' transform='translate(72,107) rotate(84)'/><use href='#hm-eau' transform='translate(70,121) rotate(328)'/><use href='#hm-eau' transform='translate(70,133) rotate(110)'/><use href='#hm-eau' transform='translate(71,147) rotate(137)'/><use href='#hm-eau' transform='translate(70,160) rotate(254)'/><use href='#hm-eau' transform='translate(69,174) rotate(321)'/><use href='#hm-eau' transform='translate(71,185) rotate(317)'/><use href='#hm-eau' transform='translate(70,201) rotate(341)'/><use href='#hm-eau' transform='translate(72,214) rotate(352)'/><use href='#hm-eau' transform='translate(71,226) rotate(206)'/><use href='#hm-eau' transform='translate(72,238) rotate(1)'/><use href='#hm-eau' transform='translate(83,40) rotate(312)'/><use href='#hm-eau' transform='translate(85,53) rotate(195)'/><use href='#hm-eau' transform='translate(85,68) rotate(103)'/><use href='#hm-eau' transform='translate(83,81) rotate(287)'/><use href='#hm-eau' transform='translate(85,94) rotate(269)'/><use href='#hm-eau' transform='translate(84,106) rotate(356)'/><use href='#hm-eau' transform='translate(84,120) rotate(131)'/><use href='#hm-eau' transform='translate(84,132) rotate(185)'/><use href='#hm-eau' transform='translate(83,148) rotate(5)'/><use href='#hm-eau' transform='translate(83,159) rotate(38)'/><use href='#hm-eau' transform='translate(83,173) rotate(195)'/><use href='#hm-eau' transform='translate(83,187) rotate(198)'/><use href='#hm-eau' transform='translate(83,199) rotate(204)'/><use href='#hm-eau' transform='translate(83,212) rotate(317)'/><use href='#hm-eau' transform='translate(85,225) rotate(222)'/><use href='#hm-eau' transform='translate(84,240) rotate(227)'/><use href='#hm-eau' transform='translate(96,42) rotate(100)'/><use href='#hm-eau' transform='translate(97,55) rotate(245)'/><use href='#hm-eau' transform='translate(97,68) rotate(85)'/><use href='#hm-eau' transform='translate(97,80) rotate(76)'/><use href='#hm-eau' transform='translate(97,95) rotate(132)'/><use href='#hm-eau' transform='translate(97,108) rotate(86)'/><use href='#hm-eau' transform='translate(96,120) rotate(279)'/><use href='#hm-eau' transform='translate(96,134) rotate(307)'/><use href='#hm-eau' transform='translate(97,145) rotate(125)'/><use href='#hm-eau' transform='translate(97,159) rotate(117)'/><use href='#hm-eau' transform='translate(98,174) rotate(320)'/><use href='#hm-eau' transform='translate(96,185) rotate(160)'/><use href='#hm-eau' transform='translate(97,200) rotate(290)'/><use href='#hm-eau' transform='translate(96,214) rotate(225)'/><use href='#hm-eau' transform='translate(97,226) rotate(72)'/><use href='#hm-eau' transform='translate(96,239) rotate(338)'/><use href='#hm-eau' transform='translate(110,41) rotate(310)'/><use href='#hm-eau' transform='translate(109,55) rotate(90)'/><use href='#hm-eau' transform='translate(110,69) rotate(101)'/><use href='#hm-eau' transform='translate(110,80) rotate(317)'/><use href='#hm-eau' transform='translate(111,93) rotate(330)'/><use href='#hm-eau' transform='translate(111,106) rotate(334)'/><use href='#hm-eau' transform='translate(110,119) rotate(11)'/><use href='#hm-eau' transform='translate(110,133) rotate(45)'/><use href='#hm-eau' transform='translate(111,147) rotate(50)'/><use href='#hm-eau' transform='translate(109,160) rotate(253)'/><use href='#hm-eau' transform='translate(111,174) rotate(39)'/><use href='#hm-eau' transform='translate(111,187) rotate(59)'/><use href='#hm-eau' transform='translate(109,199) rotate(113)'/><use href='#hm-eau' transform='translate(111,213) rotate(155)'/><use href='#hm-eau' transform='translate(111,226) rotate(306)'/><use href='#hm-eau' transform='translate(110,239) rotate(113)'/><use href='#hm-eau' transform='translate(123,40) rotate(167)'/><use href='#hm-eau' transform='translate(123,54) rotate(231)'/><use href='#hm-eau' transform='translate(124,67) rotate(205)'/><use href='#hm-eau' transform='translate(125,80) rotate(224)'/><use href='#hm-eau' transform='translate(123,93) rotate(94)'/><use href='#hm-eau' transform='translate(124,107) rotate(287)'/><use href='#hm-eau' transform='translate(124,120) rotate(198)'/><use href='#hm-eau' transform='translate(124,133) rotate(34)'/><use href='#hm-eau' transform='translate(123,148) rotate(322)'/><use href='#hm-eau' transform='translate(124,160) rotate(159)'/><use href='#hm-eau' transform='translate(124,174) rotate(247)'/><use href='#hm-eau' transform='translate(123,187) rotate(309)'/><use href='#hm-eau' transform='translate(124,198) rotate(122)'/><use href='#hm-eau' transform='translate(122,212) rotate(24)'/><use href='#hm-eau' transform='translate(123,227) rotate(348)'/><use href='#hm-eau' transform='translate(124,240) rotate(275)'/><use href='#hm-eau' transform='translate(136,41) rotate(80)'/><use href='#hm-eau' transform='translate(137,53) rotate(162)'/><use href='#hm-eau' transform='translate(136,67) rotate(329)'/><use href='#hm-eau' transform='translate(136,82) rotate(359)'/><use href='#hm-eau' transform='translate(136,93) rotate(212)'/><use href='#hm-eau' transform='translate(138,108) rotate(41)'/><use href='#hm-eau' transform='translate(137,121) rotate(282)'/><use href='#hm-eau' transform='translate(136,133) rotate(110)'/><use href='#hm-eau' transform='translate(137,147) rotate(34)'/><use href='#hm-eau' transform='translate(136,159) rotate(131)'/><use href='#hm-eau' transform='translate(137,173) rotate(155)'/><use href='#hm-eau' transform='translate(138,186) rotate(198)'/><use href='#hm-eau' transform='translate(135,201) rotate(142)'/><use href='#hm-eau' transform='translate(138,211) rotate(78)'/><use href='#hm-eau' transform='translate(136,225) rotate(311)'/><use href='#hm-eau' transform='translate(137,238) rotate(283)'/><use href='#hm-eau' transform='translate(149,42) rotate(272)'/><use href='#hm-eau' transform='translate(149,55) rotate(349)'/><use href='#hm-eau' transform='translate(151,67) rotate(88)'/><use href='#hm-eau' transform='translate(151,81) rotate(54)'/><use href='#hm-eau' transform='translate(150,95) rotate(182)'/><use href='#hm-eau' transform='translate(149,107) rotate(211)'/><use href='#hm-eau' transform='translate(150,119) rotate(323)'/><use href='#hm-eau' transform='translate(149,134) rotate(338)'/><use href='#hm-eau' transform='translate(150,147) rotate(244)'/><use href='#hm-eau' transform='translate(150,159) rotate(42)'/><use href='#hm-eau' transform='translate(151,174) rotate(53)'/><use href='#hm-eau' transform='translate(150,187) rotate(309)'/><use href='#hm-eau' transform='translate(149,199) rotate(180)'/><use href='#hm-eau' transform='translate(151,212) rotate(22)'/><use href='#hm-eau' transform='translate(150,226) rotate(306)'/><use href='#hm-eau' transform='translate(150,238) rotate(346)'/><use href='#hm-eau' transform='translate(162,42) rotate(70)'/><use href='#hm-eau' transform='translate(164,53) rotate(260)'/><use href='#hm-eau' transform='translate(164,66) rotate(115)'/><use href='#hm-eau' transform='translate(163,81) rotate(9)'/><use href='#hm-eau' transform='translate(164,95) rotate(5)'/><use href='#hm-eau' transform='translate(163,106) rotate(184)'/><use href='#hm-eau' transform='translate(162,121) rotate(176)'/><use href='#hm-eau' transform='translate(164,133) rotate(198)'/><use href='#hm-eau' transform='translate(163,146) rotate(88)'/><use href='#hm-eau' transform='translate(163,161) rotate(261)'/><use href='#hm-eau' transform='translate(164,172) rotate(353)'/><use href='#hm-eau' transform='translate(162,185) rotate(223)'/><use href='#hm-eau' transform='translate(163,199) rotate(245)'/><use href='#hm-eau' transform='translate(164,214) rotate(141)'/><use href='#hm-eau' transform='translate(163,227) rotate(321)'/><use href='#hm-eau' transform='translate(164,239) rotate(317)'/><use href='#hm-eau' transform='translate(175,40) rotate(44)'/><use href='#hm-eau' transform='translate(175,54) rotate(147)'/><use href='#hm-eau' transform='translate(177,68) rotate(313)'/><use href='#hm-eau' transform='translate(177,80) rotate(84)'/><use href='#hm-eau' transform='translate(177,94) rotate(129)'/><use href='#hm-eau' transform='translate(177,108) rotate(255)'/><use href='#hm-eau' transform='translate(177,121) rotate(4)'/><use href='#hm-eau' transform='translate(176,135) rotate(85)'/><use href='#hm-eau' transform='translate(175,147) rotate(48)'/><use href='#hm-eau' transform='translate(175,161) rotate(151)'/><use href='#hm-eau' transform='translate(177,173) rotate(77)'/><use href='#hm-eau' transform='translate(177,185) rotate(91)'/><use href='#hm-eau' transform='translate(177,200) rotate(92)'/><use href='#hm-eau' transform='translate(177,212) rotate(303)'/><use href='#hm-eau' transform='translate(176,225) rotate(310)'/><use href='#hm-eau' transform='translate(177,240) rotate(83)'/><use href='#hm-eau' transform='translate(189,40) rotate(27)'/><use href='#hm-eau' transform='translate(191,55) rotate(29)'/><use href='#hm-eau' transform='translate(190,67) rotate(342)'/><use href='#hm-eau' transform='translate(190,81) rotate(102)'/><use href='#hm-eau' transform='translate(190,94) rotate(307)'/><use href='#hm-eau' transform='translate(190,107) rotate(185)'/><use href='#hm-eau' transform='translate(189,120) rotate(18)'/><use href='#hm-eau' transform='translate(190,132) rotate(78)'/><use href='#hm-eau' transform='translate(189,146) rotate(186)'/><use href='#hm-eau' transform='translate(190,159) rotate(319)'/><use href='#hm-eau' transform='translate(190,173) rotate(274)'/><use href='#hm-eau' transform='translate(190,187) rotate(97)'/><use href='#hm-eau' transform='translate(191,199) rotate(273)'/><use href='#hm-eau' transform='translate(189,211) rotate(97)'/><use href='#hm-eau' transform='translate(189,226) rotate(164)'/><use href='#hm-eau' transform='translate(191,239) rotate(21)'/><use href='#hm-eau' transform='translate(204,42) rotate(201)'/><use href='#hm-eau' transform='translate(202,55) rotate(316)'/><use href='#hm-eau' transform='translate(203,67) rotate(228)'/><use href='#hm-eau' transform='translate(203,80) rotate(214)'/><use href='#hm-eau' transform='translate(202,93) rotate(305)'/><use href='#hm-eau' transform='translate(203,108) rotate(246)'/><use href='#hm-eau' transform='translate(202,121) rotate(31)'/><use href='#hm-eau' transform='translate(202,134) rotate(307)'/><use href='#hm-eau' transform='translate(202,145) rotate(338)'/><use href='#hm-eau' transform='translate(201,160) rotate(299)'/><use href='#hm-eau' transform='translate(202,172) rotate(93)'/><use href='#hm-eau' transform='translate(203,186) rotate(160)'/><use href='#hm-eau' transform='translate(203,199) rotate(176)'/><use href='#hm-eau' transform='translate(204,213) rotate(337)'/><use href='#hm-eau' transform='translate(204,227) rotate(132)'/><use href='#hm-eau' transform='translate(203,240) rotate(16)'/><use href='#hm-eau' transform='translate(216,41) rotate(100)'/><use href='#hm-eau' transform='translate(216,55) rotate(37)'/><use href='#hm-eau' transform='translate(217,68) rotate(81)'/><use href='#hm-eau' transform='translate(215,81) rotate(305)'/><use href='#hm-eau' transform='translate(217,94) rotate(177)'/><use href='#hm-eau' transform='translate(217,106) rotate(24)'/><use href='#hm-eau' transform='translate(217,120) rotate(278)'/><use href='#hm-eau' transform='translate(215,134) rotate(151)'/><use href='#hm-eau' transform='translate(216,148) rotate(107)'/><use href='#hm-eau' transform='translate(216,160) rotate(271)'/><use href='#hm-eau' transform='translate(216,174) rotate(71)'/><use href='#hm-eau' transform='translate(215,186) rotate(1)'/><use href='#hm-eau' transform='translate(215,200) rotate(184)'/><use href='#hm-eau' transform='translate(215,212) rotate(40)'/><use href='#hm-eau' transform='translate(217,227) rotate(16)'/><use href='#hm-eau' transform='translate(215,240) rotate(100)'/><use href='#hm-eau' transform='translate(230,40) rotate(41)'/><use href='#hm-eau' transform='translate(230,53) rotate(1)'/><use href='#hm-eau' transform='translate(230,67) rotate(268)'/><use href='#hm-eau' transform='translate(229,80) rotate(327)'/><use href='#hm-eau' transform='translate(229,93) rotate(102)'/><use href='#hm-eau' transform='translate(229,107) rotate(353)'/><use href='#hm-eau' transform='translate(228,119) rotate(69)'/><use href='#hm-eau' transform='translate(230,135) rotate(264)'/><use href='#hm-eau' transform='translate(229,146) rotate(141)'/><use href='#hm-eau' transform='translate(228,160) rotate(296)'/><use href='#hm-eau' transform='translate(229,172) rotate(2)'/><use href='#hm-eau' transform='translate(228,187) rotate(279)'/><use href='#hm-eau' transform='translate(229,200) rotate(303)'/><use href='#hm-eau' transform='translate(229,213) rotate(268)'/><use href='#hm-eau' transform='translate(229,226) rotate(319)'/><use href='#hm-eau' transform='translate(229,240) rotate(333)'/><use href='#hm-eau' transform='translate(352,62) rotate(297)'/><use href='#hm-eau' transform='translate(508,84) rotate(278)'/><use href='#hm-eau' transform='translate(382,214) rotate(13)'/><use href='#hm-eau' transform='translate(500,226) rotate(297)'/><path d='M252,146 L303,146' stroke='#C2410C' stroke-width='1.4' stroke-linecap='round'/><path d='M310,146 l-11,-4 l3,4 l-3,4 Z' fill='#C2410C'/><path d='M362,66 L498,82' stroke='#C2410C' stroke-width='1.4' stroke-dasharray='4 4'/><text x='432' y='64' font-size='16' text-anchor='middle' fill='#C2410C' font-family='system-ui, -apple-system, Segoe UI, sans-serif' font-weight='700'>≈ 12 × plus loin</text><text x='130' y='20' font-size='17' text-anchor='middle' fill='#0369A1' font-family='system-ui, -apple-system, Segoe UI, sans-serif' font-weight='700'>eau liquide</text><text x='430' y='20' font-size='15' text-anchor='middle' fill='#475569' font-family='system-ui, -apple-system, Segoe UI, sans-serif' font-weight='700'>vapeur d'eau à 100 °C</text><text x='130' y='272' font-size='16' text-anchor='middle' fill='#475569' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>1 mol : 18 mL</text><text x='430' y='272' font-size='16' text-anchor='middle' fill='#475569' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>1 mol : 31 L</text></svg>
<p class="nt-cap">Les deux dessins sont à la même échelle.</p>
<p>Dans le liquide, les molécules se touchent&nbsp;: la place occupée dépend de leur taille. Dans le gaz, elles sont si éloignées que presque tout le volume est vide. Qu'elles soient petites ou un peu plus grosses n'y change presque rien. Seuls comptent leur <b>nombre</b>, la <b>température</b> et la <b>pression</b>.</p>
</div>
</details>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">volume molaire</span> $V_m$ d'un gaz est le <span class="imp nt-hole">volume occupé par une mole</span> de ce gaz. Il s'exprime en <span class="imp nt-hole">litre par mole</span> ($\pu{L*mol-1}$).</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>Le volume molaire d'un gaz dépend de la <span class="imp nt-hole">température</span> et de la <span class="imp nt-hole">pression</span>.</li>
<li>Il <span class="imp nt-hole">ne dépend pas</span> de l'espèce chimique&nbsp;: il est le même pour tous les gaz.</li>
<li>À la pression atmosphérique ($\pu{1013 hPa}$)&nbsp;: $V_m = \pu{22,4 L*mol-1}$ à $\pu{0 °C}$ et $V_m \approx \pu{24 L*mol-1}$ à $\pu{20 °C}$.</li>
</ul>
</div>

### Du volume de gaz à la quantité de matière {.nt-h3}

<p>Cette fois, les paquets ont tous le même volume. Leur nombre s'obtient en divisant le volume total par le volume d'un paquet&nbsp;:</p>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Formule</p>
<p class="nt-f-math">$n = \dfrac{V}{V_m}$</p>
<div class="nt-f-units"><span>$n$&nbsp;: quantité de matière de gaz en <b>mol</b></span><span>$V$&nbsp;: volume du gaz en <b>L</b></span><span>$V_m$&nbsp;: volume molaire en <b>L·mol<sup>−1</sup></b></span></div>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Cette relation ne vaut que pour un <b>gaz</b>. Pour un liquide ou un solide, il faut passer par la masse volumique.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 5</p>
<p>À chaque inspiration, un volume d'air d'environ $\pu{0,50 L}$ entre dans les poumons. Cet air contient 21&nbsp;% de dioxygène en volume. Quelle quantité de matière de dioxygène inspire-t-on à chaque fois, à $\pu{20 °C}$&nbsp;?</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Environ 4,4 mmol</span></summary>
<div class="nt-d-body">
<p><b>Volume de dioxygène&nbsp;:</b><br>
$V_{\ce{O2}} = 21\,\% \times \pu{0,50 L} = \pu{0,105 L}$.</p>
<p><b>Quantité de matière&nbsp;:</b><br>
$n_{\ce{O2}} = \dfrac{V_{\ce{O2}}}{V_m} = \dfrac{\pu{0,105 L}}{\pu{24 L*mol-1}} \approx \pu{4,4E-3 mol} = \pu{4,4 mmol}$.</p>
<p>Aucune masse molaire n'a été nécessaire&nbsp;: à température et pression fixées, un volume de gaz compte directement les molécules.</p>
</div>
</details>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi un ballon d'hélium s'envole</span></summary>
<div class="nt-d-body">
<p>Une mole de gaz a une masse $M$ et occupe un volume $V_m$. Sa masse volumique est donc&nbsp;:</p>
<p style="text-align:center;">$\rho = \dfrac{M}{V_m}$ &nbsp; ou encore &nbsp; $V_m = \dfrac{M}{\rho}$</p>
<p>Le volume molaire semble ici dépendre du gaz, puisque $M$ en dépend. Mais $\rho$ en dépend aussi, exactement dans les mêmes proportions, et le rapport reste le même. À $\pu{20 °C}$, sous la pression atmosphérique&nbsp;:</p>
<div class="nt-scroll"><table class="nt-t">
<thead><tr><th>gaz</th><th>$M$ (g·mol<sup>−1</sup>)</th><th>$\rho = M / V_m$ (g·L<sup>−1</sup>)</th><th>dans l'air…</th></tr></thead>
<tbody>
<tr><td>hélium</td><td>4,0</td><td>0,17</td><td>il monte</td></tr>
<tr><td>air</td><td>29 (moyenne)</td><td>1,2</td><td>—</td></tr>
<tr><td>dioxyde de carbone</td><td>44,0</td><td>1,8</td><td>il descend</td></tr>
</tbody>
</table></div>
<p>À volume égal, tous les gaz contiennent autant de molécules&nbsp;: le plus lourd est donc celui dont les molécules sont les plus lourdes. C'est l'hypothèse formulée par Amedeo Avogadro en 1811.</p>
</div>
</details>

## À partir du volume d'une solution {.nt-h2}

### La concentration en quantité de matière {.nt-h3}

<p>La <b>concentration en masse</b>, vue en seconde, indique la masse de soluté dissous par litre de solution&nbsp;: $C_m = \dfrac{m_\text{soluté}}{V_\text{solution}}$, en $\pu{g*L-1}$. Mais deux solutions de même concentration en masse contiennent-elles autant de molécules&nbsp;?</p>

<div class="nt-lab" id="lab-conc">
<p class="nt-tag"><i class="fa-solid fa-vials"></i>Animation</p>
<p class="nt-lab-title">Autant de grammes, ou autant de molécules&nbsp;?</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup"><label><input type="radio" name="cc" value="masse" checked><span>même concentration en masse</span></label><label><input type="radio" name="cc" value="mol"><span>même concentration en quantité de matière</span></label></div></div>
<canvas role="img" aria-label="Trois béchers contenant de l'urée, du glucose et du saccharose. À même concentration en masse, ils ne contiennent pas le même nombre de molécules."></canvas>
<div class="nt-ctrls"><label class="nt-ctrl"><span class="out-l"></span> <b class="out-c"></b><input type="range" min="1" max="6" step="1" value="3" data-in="c"></label></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<p>Pour prévoir une réaction, c'est le nombre d'entités qui compte. On définit donc une concentration sur le même modèle, en remplaçant la masse par la quantité de matière.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">concentration en quantité de matière</span> $C$ d'un soluté est la <span class="imp nt-hole">quantité de matière de soluté dissous par litre de solution</span>. Elle s'exprime en <span class="imp nt-hole">mole par litre</span> ($\pu{mol*L-1}$).</p>
</div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Formule</p>
<p class="nt-f-math">$C = \dfrac{n_\text{soluté}}{V_\text{solution}}$ &nbsp; donc &nbsp; $n_\text{soluté} = C \times V_\text{solution}$</p>
<div class="nt-f-units"><span>$C$&nbsp;: concentration en <b>mol·L<sup>−1</sup></b></span><span>$n_\text{soluté}$&nbsp;: quantité de matière en <b>mol</b></span><span>$V_\text{solution}$&nbsp;: volume de solution en <b>L</b></span></div>
</div>

<svg class='nt-svg nt-svg-m' viewBox='0 0 560 256' role='img' aria-label="Trois étapes : le soluté au fond de la fiole jaugée, la dissolution dans une partie de l'eau, puis l'ajout d'eau jusqu'au trait de jauge : le volume V est celui de la solution."><clipPath id='fm90'><path d='M81,40 L81,120 Q40,140 38,185 Q38,205 56,205 L124,205 Q142,205 142,185 Q140,140 99,120 L99,40 Z'/></clipPath><rect x='30' y='206' width='120' height='0' fill='none' clip-path='url(#fm90)'/><circle cx='66' cy='200' r='3.2' fill='#0369A1'/><circle cx='74' cy='200' r='3.2' fill='#0369A1'/><circle cx='82' cy='200' r='3.2' fill='#0369A1'/><circle cx='90' cy='200' r='3.2' fill='#0369A1'/><circle cx='98' cy='200' r='3.2' fill='#0369A1'/><circle cx='106' cy='200' r='3.2' fill='#0369A1'/><circle cx='114' cy='200' r='3.2' fill='#0369A1'/><circle cx='72' cy='195' r='3.2' fill='#0369A1'/><circle cx='80' cy='195' r='3.2' fill='#0369A1'/><circle cx='88' cy='195' r='3.2' fill='#0369A1'/><circle cx='96' cy='195' r='3.2' fill='#0369A1'/><circle cx='104' cy='195' r='3.2' fill='#0369A1'/><circle cx='82' cy='190' r='3.2' fill='#0369A1'/><circle cx='90' cy='190' r='3.2' fill='#0369A1'/><circle cx='96' cy='190' r='3.2' fill='#0369A1'/><path d='M81,40 L81,120 Q40,140 38,185 Q38,205 56,205 L124,205 Q142,205 142,185 Q140,140 99,120 L99,40' fill='none' stroke='#64748B' stroke-width='1.3'/><ellipse cx='90' cy='40' rx='10' ry='3' fill='none' stroke='#64748B' stroke-width='1.1'/><path d='M77,72 L103,72' stroke='#E11D48' stroke-width='1.3'/><text x='90' y='228' font-size='16' text-anchor='middle' fill='#12305A' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>le soluté</text><text x='90' y='246' font-size='15' text-anchor='middle' fill='#475569' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>n moles</text><clipPath id='fm280'><path d='M271,40 L271,120 Q230,140 228,185 Q228,205 246,205 L314,205 Q332,205 332,185 Q330,140 289,120 L289,40 Z'/></clipPath><rect x='220' y='160' width='120' height='46' fill='#7DD3FC' clip-path='url(#fm280)'/><path d='M271,40 L271,120 Q230,140 228,185 Q228,205 246,205 L314,205 Q332,205 332,185 Q330,140 289,120 L289,40' fill='none' stroke='#64748B' stroke-width='1.3'/><ellipse cx='280' cy='40' rx='10' ry='3' fill='none' stroke='#64748B' stroke-width='1.1'/><path d='M267,72 L293,72' stroke='#E11D48' stroke-width='1.3'/><text x='280' y='228' font-size='16' text-anchor='middle' fill='#12305A' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>un peu d'eau</text><text x='280' y='246' font-size='15' text-anchor='middle' fill='#475569' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>on dissout</text><clipPath id='fm470'><path d='M461,40 L461,120 Q420,140 418,185 Q418,205 436,205 L504,205 Q522,205 522,185 Q520,140 479,120 L479,40 Z'/></clipPath><rect x='410' y='72' width='120' height='134' fill='#BAE6FD' clip-path='url(#fm470)'/><path d='M461,40 L461,120 Q420,140 418,185 Q418,205 436,205 L504,205 Q522,205 522,185 Q520,140 479,120 L479,40' fill='none' stroke='#64748B' stroke-width='1.3'/><ellipse cx='470' cy='40' rx='10' ry='3' fill='none' stroke='#64748B' stroke-width='1.1'/><path d='M457,72 L483,72' stroke='#E11D48' stroke-width='1.3'/><text x='470' y='228' font-size='16' text-anchor='middle' fill='#12305A' font-weight='700' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>jusqu'au trait</text><text x='470' y='246' font-size='15' text-anchor='middle' fill='#475569' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>volume V de solution</text><text x='490' y='76' font-size='14' fill='#BE123C' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>trait de</text><text x='490' y='90' font-size='14' fill='#BE123C' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>jauge</text><path d='M160,155 L203,155' stroke='#64748B' stroke-width='1.4' stroke-linecap='round'/><path d='M210,155 l-11,-4 l3,4 l-3,4 Z' fill='#64748B'/><path d='M350,155 L393,155' stroke='#64748B' stroke-width='1.4' stroke-linecap='round'/><path d='M400,155 l-11,-4 l3,4 l-3,4 Z' fill='#64748B'/></svg>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>$V$ est le volume de la <b>solution</b>, et non celui de l'eau versée. C'est pourquoi on complète la fiole <b>jusqu'au trait de jauge</b>, au lieu d'ajouter un volume d'eau mesuré à l'avance.</p>
</div>

### D'une concentration à l'autre {.nt-h3}

<p>Un litre de solution contient une masse $C_m$ de soluté. Le nombre de moles correspondant s'obtient, comme toujours, en divisant par la masse d'une mole&nbsp;:</p>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Formule</p>
<p class="nt-f-math">$C = \dfrac{C_m}{M}$</p>
<div class="nt-f-units"><span>$C$&nbsp;: en <b>mol·L<sup>−1</sup></b></span><span>$C_m$&nbsp;: en <b>g·L<sup>−1</sup></b></span><span>$M$&nbsp;: en <b>g·mol<sup>−1</sup></b></span></div>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Démonstration</span><span class="nt-sum">Par le calcul</span></summary>
<div class="nt-d-body">
<p>$C = \dfrac{n}{V}$ et $n = \dfrac{m}{M}$, donc $C = \dfrac{m}{M \times V} = \dfrac{1}{M} \times \dfrac{m}{V} = \dfrac{C_m}{M}$.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 6</p>
<p>Une dosette de sérum physiologique contient $\pu{5,0 mL}$ d'une solution de chlorure de sodium $\ce{NaCl}$ ($M = \pu{58,5 g*mol-1}$) de concentration en masse $C_m = \pu{9,0 g*L-1}$. Quelle quantité de matière de chlorure de sodium a-t-on dissoute pour la préparer&nbsp;?</p>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Environ 0,77 mmol, par deux chemins</span></summary>
<div class="nt-d-body">
<p><b>En passant par la concentration&nbsp;:</b><br>
$C = \dfrac{C_m}{M} = \dfrac{\pu{9,0 g*L-1}}{\pu{58,5 g*mol-1}} \approx \pu{0,154 mol*L-1}$, puis $n = C \times V = \pu{0,154 mol*L-1} \times \pu{5,0E-3 L} \approx \pu{7,7E-4 mol}$.</p>
<p><b>En passant par la masse&nbsp;:</b><br>
$m = C_m \times V = \pu{9,0 g*L-1} \times \pu{5,0E-3 L} = \pu{0,045 g}$, puis $n = \dfrac{m}{M} = \dfrac{\pu{0,045 g}}{\pu{58,5 g*mol-1}} \approx \pu{7,7E-4 mol}$.</p>
<p>Le volume a dû être converti en <b>litres</b>, puisque les concentrations sont données par litre.</p>
</div>
</details>

### Soluté apporté, espèces dissoutes {.nt-h3}

<p>Un solide ionique se sépare en ions lorsqu'il se dissout. La solution de chlorure de cuivre ne contient donc aucune entité «&nbsp;$\ce{CuCl2}$&nbsp;», mais des ions $\ce{Cu^2+}$ et $\ce{Cl-}$.</p>

<div class="nt-lab" id="lab-ions">
<p class="nt-tag"><i class="fa-solid fa-droplet"></i>Animation</p>
<p class="nt-lab-title">Que contient vraiment la solution&nbsp;?</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup"><label><input type="radio" name="io" value="nacl"><span>NaCl</span></label><label><input type="radio" name="io" value="cucl2" checked><span>CuCl<sub>2</sub></span></label><label><input type="radio" name="io" value="na2so4"><span>Na<sub>2</sub>SO<sub>4</sub></span></label><label><input type="radio" name="io" value="fecl3"><span>FeCl<sub>3</sub></span></label></div></div>
<canvas role="img" aria-label="Un solide ionique au-dessus d'un bécher d'eau. En se dissolvant, chaque motif du solide libère ses ions, qui se dispersent dans la solution."></canvas>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="go"><i class="fa-solid fa-play"></i>&nbsp; Dissoudre le solide</button></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>$C$ désigne en général la concentration en soluté <span class="imp nt-hole">apporté</span>&nbsp;: ce que l'on a versé dans la fiole.</li>
<li>$\ce{[X]}$ désigne la concentration de l'espèce $\ce{X}$ <span class="imp nt-hole">réellement présente</span> en solution.</li>
</ul>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple</p>
<p>On dissout $n = \pu{1,2 mol}$ de chlorure de cuivre $\ce{CuCl2}$ pour obtenir $V = \pu{0,50 L}$ de solution. La concentration apportée vaut&nbsp;:<br>
$C = \dfrac{n}{V} = \dfrac{\pu{1,2 mol}}{\pu{0,50 L}} = \pu{2,4 mol*L-1}$.</p>
<p>La dissolution s'écrit $\ce{CuCl2 (s) -> Cu^2+ (aq) + 2 Cl- (aq)}$. Chaque motif $\ce{CuCl2}$ libère un ion $\ce{Cu^2+}$ et deux ions $\ce{Cl-}$, donc&nbsp;:<br>
$\ce{[Cu^2+]} = C = \pu{2,4 mol*L-1}$ &nbsp; et &nbsp; $\ce{[Cl-]} = 2 \times C = \pu{4,8 mol*L-1}$.</p>
</div>

### Dissoudre, puis diluer {.nt-h3}

<p>Dans cette vidéo, chaque bille représente $\pu{1 mmol}$. On y dissout un solide moléculaire, puis un solide ionique, et on dilue enfin une solution&nbsp;: à chaque étape, on peut compter les billes et retrouver la concentration annoncée.</p>

{{< youtube-plus id="8du_PjM7CE4" ratio="16x9" width="500" shadow=true rounded=true end="1:14" >}}

### Faire varier une concentration {.nt-h3}

<div class="nt-lab" id="lab-phet">
<p class="nt-tag"><i class="fa-solid fa-sliders"></i>Simulation</p>
<p class="nt-lab-title">Concentration d'une solution (PhET, université du Colorado)</p>
<div class="nt-embed nt-large"><iframe src="https://phet.colorado.edu/sims/html/concentration/latest/concentration_fr.html" title="Simulation PhET : concentration" loading="lazy" allowfullscreen></iframe></div>
<p class="nt-note nt-center"><a href="https://phet.colorado.edu/sims/html/concentration/latest/concentration_fr.html" target="_blank" rel="noopener">Ouvrir la simulation dans un nouvel onglet</a></p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Questions</p>
<ul class="nt-facts">
<li>Comment varie $C$ si l'on ouvre le robinet du bas&nbsp;?</li>
<li>Comment augmenter $C$&nbsp;? Comment la diminuer&nbsp;?</li>
<li>Choisissez le sulfate de cuivre ($M = \pu{159,6 g*mol-1}$) et relevez $C$ et $V$. Quelle masse de soluté la cuve contient-elle&nbsp;?</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Voir les réponses</span></summary>
<div class="nt-d-body">
<p><b>Robinet du bas&nbsp;:</b> $C$ ne change pas. La solution qui s'écoule emporte du soluté et du solvant dans les mêmes proportions.</p>
<p><b>Augmenter $C$&nbsp;:</b> ajouter du soluté, ou faire évaporer de l'eau. <b>Diminuer $C$&nbsp;:</b> ajouter de l'eau. Cette dernière opération est une <a href="../../../tspe/cours/dilution">dilution</a>&nbsp;: la quantité de matière de soluté ne change pas, elle se répartit dans un plus grand volume.</p>
<p><b>Masse de soluté&nbsp;:</b> $n = C \times V$, puis $m = n \times M$. Par exemple, pour $C = \pu{0,50 mol*L-1}$ et $V = \pu{0,50 L}$&nbsp;: $n = \pu{0,25 mol}$ et $m = \pu{0,25 mol} \times \pu{159,6 g*mol-1} \approx \pu{40 g}$.</p>
<p>Dès qu'un dépôt solide apparaît, la solution est saturée&nbsp;: ajouter du soluté n'augmente plus $C$, et la masse calculée est seulement celle du soluté <b>dissous</b>.</p>
</div>
</details>

## Choisir la bonne relation {.nt-h2}

<p>Deux questions suffisent&nbsp;: <b>qu'a-t-on mesuré</b>, une masse ou un volume&nbsp;? <b>Sous quelle forme</b> se trouve l'espèce&nbsp;: liquide ou solide pur, gaz, soluté dans une solution&nbsp;?</p>

<div class="nt-lab" id="lab-carte">
<p class="nt-tag"><i class="fa-solid fa-map"></i>Animation</p>
<p class="nt-lab-title">Tous les chemins mènent à <i>n</i></p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup"><label><input type="radio" name="ct" value="m" checked><span>une masse</span></label><label><input type="radio" name="ct" value="rho"><span>un volume de liquide ou de solide pur</span></label><label><input type="radio" name="ct" value="gaz"><span>un volume de gaz</span></label><label><input type="radio" name="ct" value="C"><span>un volume de solution, avec <i>C</i></span></label><label><input type="radio" name="ct" value="Cm"><span>un volume de solution, avec <i>C<sub>m</sub></i></span></label></div></div>
<svg class='nt-svg ct-svg' viewBox='14 12 542 378' role='img' aria-label="Schéma des relations : la masse m donne n en divisant par M ; le volume V donne m en multipliant par la masse volumique ou par la concentration en masse ; le volume V donne directement n en divisant par le volume molaire pour un gaz, ou en multipliant par la concentration C pour une solution."><defs><radialGradient id='ct-V' cx='0.4' cy='0.35'><stop offset='0' stop-color='#fff'/><stop offset='1' stop-color='#8FB8DC'/></radialGradient><radialGradient id='ct-m' cx='0.4' cy='0.35'><stop offset='0' stop-color='#fff'/><stop offset='1' stop-color='#E3A0C4'/></radialGradient><radialGradient id='ct-n' cx='0.4' cy='0.35'><stop offset='0' stop-color='#fff'/><stop offset='1' stop-color='#F7A08F'/></radialGradient><marker id='ct-fl' viewBox='0 0 10 10' refX='7' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'><path d='M0,0 L10,5 L0,10 Z' fill='context-stroke'/></marker></defs><g class='ct-e' data-k='rho'><path d='M66,252 C60,130 150,62 252,58' fill='none' marker-end='url(#ct-fl)'/><rect x='29.0' y='99' width='126' height='52' rx='12'/><text x='92' y='122' font-size='24' text-anchor='middle' font-family='Georgia, serif'>× <tspan font-style='italic'>ρ</tspan></text><text x='92' y='142' font-size='17' text-anchor='middle' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>liquide, solide</text></g><g class='ct-e' data-k='Cm'><path d='M106,254 C130,190 200,130 266,92' fill='none' marker-end='url(#ct-fl)'/><rect x='160.0' y='169' width='92' height='52' rx='12'/><text x='206' y='192' font-size='24' text-anchor='middle' font-family='Georgia, serif'>× <tspan font-style='italic'>C</tspan><tspan font-size='17' dy='5'>m</tspan></text><text x='206' y='212' font-size='17' text-anchor='middle' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>solution</text></g><g class='ct-e' data-k='M'><path d='M336,72 C430,90 500,160 506,246' fill='none' marker-end='url(#ct-fl)'/><rect x='416.0' y='105' width='84' height='36' rx='12'/><text x='458' y='128' font-size='24' text-anchor='middle' font-family='Georgia, serif'>÷ <tspan font-style='italic'>M</tspan></text></g><g class='ct-e' data-k='gaz'><path d='M130,276 C240,248 360,248 462,276' fill='none' marker-end='url(#ct-fl)'/><rect x='254.0' y='243' width='92' height='52' rx='12'/><text x='300' y='266' font-size='24' text-anchor='middle' font-family='Georgia, serif'>÷ <tspan font-style='italic'>V</tspan><tspan font-size='17' dy='5'>m</tspan></text><text x='300' y='286' font-size='17' text-anchor='middle' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>gaz</text></g><g class='ct-e' data-k='C'><path d='M126,310 C230,362 370,362 466,310' fill='none' marker-end='url(#ct-fl)'/><rect x='254.0' y='329' width='92' height='52' rx='12'/><text x='300' y='352' font-size='24' text-anchor='middle' font-family='Georgia, serif'>× <tspan font-style='italic'>C</tspan></text><text x='300' y='372' font-size='17' text-anchor='middle' font-family='system-ui, -apple-system, Segoe UI, sans-serif'>solution</text></g><g class='ct-b' data-b='V'><circle cx='90' cy='290' r='38' fill='url(#ct-V)' stroke='#1F4E79' stroke-width='1.3'/><text x='90' y='301' font-size='34' text-anchor='middle' font-style='italic' fill='#1F4E79' font-family='Georgia, serif'>V</text></g><g class='ct-b' data-b='m'><circle cx='298' cy='58' r='38' fill='url(#ct-m)' stroke='#8A1C53' stroke-width='1.3'/><text x='298' y='69' font-size='34' text-anchor='middle' font-style='italic' fill='#8A1C53' font-family='Georgia, serif'>m</text></g><g class='ct-b' data-b='n'><circle cx='504' cy='290' r='38' fill='url(#ct-n)' stroke='#A92A14' stroke-width='1.3'/><text x='504' y='301' font-size='34' text-anchor='middle' font-style='italic' fill='#A92A14' font-family='Georgia, serif'>n</text></g></svg>
<p class="nt-msg ct-msg" aria-live="polite"></p>
</div>

<div class="nt-lab nt-trainer" id="tr-n">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">De la mesure à la quantité de matière</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q nt-tr-q"></p>
<div class="nt-tr-ans"><span class="nt-champ"><label for="trn-x">$n$&nbsp;=</label><input id="trn-x" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 2,5"><span class="nt-u">mol</span></span><button type="button" class="nt-btn nt-btn-main" data-act="check"><i class="fa-solid fa-check"></i>&nbsp; Valider</button></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn" data-act="next">Question suivante</button></div>
</div>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur la composition d'un système chimique</p>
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
  var NA = 6.02e23;
  var C_V = ['#8FB8DC', '#1F4E79'], C_m = ['#E3A0C4', '#8A1C53'], C_N = ['#CBD5E1', '#334155'], C_n = ['#F7A08F', '#A92A14'];   /* mêmes couleurs que les cartes mentales du chapitre */
  function tex(s) { return String(s).replace(/\u202F/g, ''); }
  function texsci(x, d) { var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); if (m >= 9.995) { m /= 10; e += 1; } return m.toFixed(d).replace('.', ',') + 'E' + e; }
  function boule(ctx, x, y, r, nom, c) {   /* grandeur : boule colorée portant le symbole */
    var g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, c[0]);
    ctx.save(); ctx.fillStyle = g; ctx.strokeStyle = c[1]; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); ctx.restore();
    txt(ctx, nom, x, y + 1, { size: r * 0.95, col: c[1], serif: true, italic: true });
  }
  function lien(ctx, a, b, ra, rb, col, w) {   /* flèche entre deux boules */
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
    vec(ctx, a[0] + ux * (ra + 4), a[1] + uy * (ra + 4), b[0] - ux * (rb + 4), b[1] - uy * (rb + 4), col, w || 3, 14);
  }
  function choix(root, nom, f) { $$(root, 'input[name="' + nom + '"]').forEach(function (r) { r.addEventListener('change', function () { f(r.value); }); }); }
  function suite(i, p) { return ((i + 1) * p) % 1; }   /* positions régulièrement dispersées, toujours les mêmes */

  /* =================== 1. Deux chemins vers le nombre de paquets =================== */
  (function () {
    var root = document.getElementById('lab-chemins'); if (!root) { return; }
    var inM = $(root, '[data-in="m"]'), pan = $(root, '.nt-etapes-calc'), cle = 'papier', t = -1, D1 = 1.2, cnv;
    var D = {
      papier: { pas: 500, me: 5, mel: '5,0 g', p: 500, pl: '500', M: 2500, Ml: '2,5 kg', ent: 'feuilles', paq: 'rame', col: '#93C5FD' },
      carbone: { pas: 3, me: 1.99e-23, mel: '1,99 × 10⁻²³ g', p: NA, pl: 'Nᴀ', M: 12, Ml: '12,0 g·mol⁻¹', ent: 'atomes', paq: 'mole', col: '#64748B' },
      eau: { pas: 9, me: 2.99e-23, mel: '2,99 × 10⁻²³ g', p: NA, pl: 'Nᴀ', M: 18, Ml: '18,0 g·mol⁻¹', ent: 'molécules', paq: 'mole', col: '#38BDF8' }
    };
    function masse() { return +inM.value * D[cle].pas; }
    function mTxt(m) { return cle === 'papier' ? fmt(m / 1000, 1) + ' kg' : fmt(m, 0) + ' g'; }
    function nv(n) { return cle === 'papier' ? fmt(n, Math.abs(n - Math.round(n)) < 1e-6 ? 0 : 1) : sig(n, n >= 10 ? 3 : 2); }
    function nTxt(n) { return nv(n) + ' ' + (cle === 'papier' ? 'rame' + (n >= 2 ? 's' : '') : 'mol'); }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, d = D[cle], pt = W < 560, r = pt ? 22 : 28, m = masse(), N = m / d.me, n = m / d.M, fs = pt ? 11 : 13;
      var A = [pt ? 40 : W * 0.13, 172], B = [W / 2, 64], E = [pt ? W - 40 : W * 0.87, 172];
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H);
      lien(ctx, A, B, r, r, '#94A3B8'); lien(ctx, B, E, r, r, '#94A3B8'); lien(ctx, A, E, r, r, '#F97316', 5);
      boule(ctx, A[0], A[1], r, 'm', C_m); boule(ctx, B[0], B[1], r, 'N', C_N); boule(ctx, E[0], E[1], r, 'n', C_n);
      pill(ctx, '÷ ' + d.mel, (A[0] + B[0]) / 2, 118, { size: fs, stroke: GRID2 }); pill(ctx, '÷ ' + d.pl, (B[0] + E[0]) / 2, 118, { size: fs, stroke: GRID2 });
      pill(ctx, '÷ ' + d.Ml, W / 2, 172, { size: fs + 1, col: '#9A3412', bg: '#FFF7E0', stroke: '#EA580C' });
      txt(ctx, mTxt(m), A[0], A[1] + r + 14, { size: fs + 1, col: C_m[1] });
      if (t >= D1) { txt(ctx, cle === 'papier' ? fmt(N, 0) + ' feuilles' : sci(N) + ' ' + d.ent, B[0], B[1] - r - 12, { size: fs + 1, col: C_N[1] }); txt(ctx, nTxt(n), E[0], E[1] + r + 14, { size: fs + 1, col: C_n[1] }); }
      function jeton(a, b, u, col) { if (u <= 0 || u >= 1) { return; } var q = u * u * (3 - 2 * u), x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q; ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 9, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
      jeton(A, E, t / D1, '#EA580C'); jeton(A, B, t / D1, '#475569'); jeton(B, E, (t - D1) / D1, '#475569');
      if (t >= D1) {   /* les paquets, le dernier éventuellement entamé */
        var k = Math.ceil(n - 1e-9), cw = Math.min(54, (W - 24) / 10), x0 = W / 2 - k * cw / 2, y0 = 240, h = 34;
        for (var i = 0; i < k; i++) {
          var f = Math.min(1, n - i), x = x0 + i * cw + 3, w = cw - 6;
          ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y0, w, h); ctx.fillStyle = d.col; ctx.globalAlpha = 0.75; ctx.fillRect(x, y0 + h * (1 - f), w, h * f); ctx.globalAlpha = 1;
          ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.3; ctx.strokeRect(x, y0, w, h);
        }
        txt(ctx, 'un paquet = une ' + d.paq, W / 2, y0 + h + 15, { size: fs, col: SLATE });
      }
    }
    function sci(x) { var e = Math.floor(Math.log10(x)); return (x / Math.pow(10, e)).toFixed(2).replace('.', ',') + ' × 10' + String(e).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+c); }).join(''); }
    function texte() {
      var d = D[cle], m = masse(), N = m / d.me, n = m / d.M, P = cle === 'papier', u = P ? '$ rames' : ' mol}$', nn = tex(nv(n));
      $(root, '.out-m').textContent = mTxt(m);
      pan.innerHTML = '<p class="nt-tag"><i class="fa-solid fa-calculator"></i>Les deux calculs</p>' +
        '<p><b>Le détour</b>, en deux divisions&nbsp;:<br>$N = \\dfrac{\\pu{' + tex(fmt(m, 0)) + ' g}}{\\pu{' + (P ? '5,0' : texsci(d.me, 2)) + ' g}} = ' + (P ? tex(fmt(N, 0)) : '\\pu{' + texsci(N, 2) + '}') + '$ ' + d.ent + ', puis $n = \\dfrac{' + (P ? tex(fmt(N, 0)) + '}{500} = ' + nn.replace(',', '{,}') + u : '\\pu{' + texsci(N, 2) + '}}{\\pu{6,02E23 mol-1}} = \\pu{' + nn + u) + '.</p>' +
        '<p><b>Le chemin direct</b>, en une seule division&nbsp;:<br>$n = \\dfrac{\\pu{' + tex(fmt(m, 0)) + ' g}}{\\pu{' + (P ? '2500 g}} = ' + nn.replace(',', '{,}') + u : tex(fmt(d.M, 1)) + ' g*mol-1}} = \\pu{' + nn + u) + '.</p>';
      typeset(pan);
    }
    var loop = Loop(root, function (dt) { t += dt; if (t > 2 * D1) { t = 99; } draw(cnv); return t < 99; });
    cnv = Canvas($(root, 'canvas'), function () { return 302; }, draw);
    choix(root, 'ch', function (v) { cle = v; t = -1; loop.stop(); texte(); draw(cnv); });
    inM.addEventListener('input', function () { if (t < 99) { t = -1; loop.stop(); } texte(); draw(cnv); });
    $(root, '[data-act="go"]').addEventListener('click', function () { if (RM) { t = 99; draw(cnv); return; } t = 0; loop.kick(); });
    texte(); draw(cnv);
  })();

  /* =================== 2. Composer une entité, calculer sa masse molaire =================== */
  var EL = { H: [1.0, '#F1F5F9'], He: [4.0, '#D9FFFF'], Li: [6.9, '#D8B4FE'], Be: [9.0, '#BEF264'], B: [10.8, '#FDBA9A'], C: [12.0, '#94A3B8'], N: [14.0, '#7DA2FF'], O: [16.0, '#FB7185'], F: [19.0, '#86EFAC'], Ne: [20.2, '#A5F3FC'],
    Na: [23.0, '#C4A1FF'], Mg: [24.3, '#A3E635'], Al: [27.0, '#CBD5E1'], Si: [28.1, '#E9C46A'], P: [31.0, '#FDBA74'], S: [32.1, '#FDE047'], Cl: [35.5, '#4ADE80'], Ar: [39.9, '#67E8F9'],
    K: [39.1, '#C4B5FD'], Ca: [40.1, '#BEF264'], Fe: [55.8, '#F0A26B'], Cu: [63.5, '#E08D5A'], Zn: [65.4, '#B8C0E0'], Br: [79.9, '#D98A7A'], Ag: [107.9, '#D5DCE4'], I: [126.9, '#C08AE0'] };
  (function () {
    var root = document.getElementById('lab-molaire'); if (!root) { return; }
    var tab = $(root, '.pt-tab'), pre = $(root, '.pt-pre'), msg = $(root, '.nt-msg'), suiteA = [], titre = null, note = '', MAX = 60;
    var LIG = ['H,,,,,,,He', 'Li,Be,B,C,N,O,F,Ne', 'Na,Mg,Al,Si,P,S,Cl,Ar', '', 'K,Ca,Fe,Cu,Zn,Br,Ag,I'];
    var PRE = [
      ['eau', 'H<sub>2</sub>O', 'H2 O1', 'Deux atomes sur trois sont des atomes d’hydrogène, mais ils ne pèsent que 11&nbsp;% de la masse.'],
      ['éthanol', 'C<sub>2</sub>H<sub>6</sub>O', 'C2 H6 O1', ''],
      ['glucose', 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>', 'C6 H12 O6', 'L’oxygène fait plus de la moitié de la masse du glucose.'],
      ['ion sulfate', 'SO<sub>4</sub><sup>2−</sup>', 'S1 O4', 'Les deux électrons supplémentaires ne changent pas la masse&nbsp;: on additionne simplement les atomes.'],
      ['sulfate de cuivre pentahydraté', 'CuSO<sub>4</sub>, 5&nbsp;H<sub>2</sub>O', 'Cu1 S1 O9 H10', 'Le solide bleu contient cinq molécules d’eau par motif CuSO<sub>4</sub>&nbsp;: il faut les compter, elles font plus du tiers de la masse.']
    ];
    LIG.forEach(function (l) {
      if (!l) { var s = document.createElement('div'); s.className = 'pt-sep'; tab.appendChild(s); return; }
      l.split(',').forEach(function (e) {
        if (!e) { tab.appendChild(document.createElement('span')); return; }
        var b = document.createElement('button'); b.type = 'button'; b.className = 'pt-el'; b.style.setProperty('--e', EL[e][1]); b.innerHTML = '<b>' + e + '</b><small>' + fmt(EL[e][0], 1) + '</small>'; b.setAttribute('aria-label', 'Ajouter un atome ' + e);
        b.addEventListener('click', function () { if (suiteA.length >= MAX) { msg.textContent = 'Pas plus de ' + MAX + ' atomes ici.'; return; } suiteA.push(e); titre = null; note = ''; maj(); }); tab.appendChild(b);
      });
    });
    PRE.forEach(function (p) { var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-btn'; b.textContent = p[0]; b.addEventListener('click', function () { charger(p); }); pre.appendChild(b); });
    function charger(p) { suiteA = []; p[2].split(' ').forEach(function (x) { var q = x.match(/([A-Z][a-z]?)(\d+)/); for (var i = 0; i < +q[2]; i++) { suiteA.push(q[1]); } }); titre = p[1]; note = p[3]; maj(); }
    function maj() {
      var ord = [], nb = {}, M = 0; suiteA.forEach(function (e) { if (!nb[e]) { nb[e] = 0; ord.push(e); } nb[e]++; M += EL[e][0]; });
      $(root, '.pt-for').innerHTML = ord.length ? (titre || ord.map(function (e) { return e + (nb[e] > 1 ? '<sub>' + nb[e] + '</sub>' : ''); }).join('')) : '…';
      $(root, '.pt-at').innerHTML = suiteA.map(function (e) { return '<i style="--e:' + EL[e][1] + ';--d:' + Math.round(17 + Math.cbrt(EL[e][0]) * 2.6) + 'px">' + e + '</i>'; }).join('');
      $(root, '.pt-cal').innerHTML = ord.length ? '<i>M</i> = ' + ord.map(function (e) { return (nb[e] > 1 ? nb[e] + ' × ' : '') + fmt(EL[e][0], 1); }).join(' + ') + (suiteA.length > 1 ? ' = <b>' + fmt(M, 1) + '&nbsp;g·mol<sup>−1</sup></b>' : ' <b>g·mol<sup>−1</sup></b>') : '';
      $(root, '.pt-part').innerHTML = ord.map(function (e) { var p = nb[e] * EL[e][0] / M * 100; return '<span style="--e:' + EL[e][1] + ';width:' + p.toFixed(2) + '%">' + (p > 16 || (p > 9 && tab.clientWidth > 420) ? e + ' ' + fmt(p, 0) + '&nbsp;%' : (p > 6 ? e : '')) + '</span>'; }).join('');
      msg.innerHTML = note || (ord.length ? (titre ? '' : 'Toutes les combinaisons n’existent pas dans la nature, mais le calcul reste le même.') : 'Ajoutez des atomes&nbsp;: la masse molaire se calcule au fur et à mesure.');
    }
    $(root, '[data-act="undo"]').addEventListener('click', function () { suiteA.pop(); titre = null; note = ''; maj(); });
    $(root, '[data-act="clear"]').addEventListener('click', function () { suiteA = []; titre = null; note = ''; maj(); });
    charger(PRE[0]);
  })();

  /* =================== 3. Entraînement : masse molaire =================== */
  (function () {
    var root = document.getElementById('tr-molaire'); if (!root) { return; }
    var qEl = $(root, '.nt-tr-q'), inp = $(root, '#trM-x'), bt = $(root, '[data-act="check"]'), Q = [], P = null;
    var AT = { Mn: 54.9 }; Object.keys(EL).forEach(function (e) { AT[e] = EL[e][0]; });
    var E = [   /* nom, formule, composition, remarque */
      ['du méthane', 'CH4', { C: 1, H: 4 }], ['du dioxyde de carbone', 'CO2', { C: 1, O: 2 }], ['de l’ammoniac', 'NH3', { N: 1, H: 3 }], ['de l’éthanol', 'C2H6O', { C: 2, H: 6, O: 1 }],
      ['du glucose', 'C6H12O6', { C: 6, H: 12, O: 6 }], ['du chlorure de sodium', 'NaCl', { Na: 1, Cl: 1 }], ['de l’ion nitrate', 'NO3-', { N: 1, O: 3 }, 'L’électron supplémentaire ne compte pas.'],
      ['de l’ion hydrogénocarbonate', 'HCO3-', { H: 1, C: 1, O: 3 }, 'L’électron supplémentaire ne compte pas.'], ['de l’ion permanganate', 'MnO4-', { Mn: 1, O: 4 }, 'L’électron supplémentaire ne compte pas.'],
      ['de l’hydroxyde de magnésium', 'Mg(OH)2', { Mg: 1, O: 2, H: 2 }, 'L’indice 2 s’applique à tout le contenu de la parenthèse.'], ['du sulfate d’aluminium', 'Al2(SO4)3', { Al: 2, S: 3, O: 12 }, 'L’indice 3 s’applique à tout le contenu de la parenthèse&nbsp;: 3 soufres et 12 oxygènes.'],
      ['du sulfate de cuivre pentahydraté', 'CuSO4 , 5 H2O', { Cu: 1, S: 1, O: 9, H: 10 }, 'Les cinq molécules d’eau comptent&nbsp;: 9 oxygènes et 10 hydrogènes en tout.']
    ];
    var S = Serie(root, 5, {
      init: function () { Q = shuffle(E.slice(0, 6)).slice(0, 2).concat(shuffle(E.slice(6, 9)).slice(0, 1), shuffle(E.slice(9)).slice(0, 2)); },
      show: function (k) {
        P = Q[k]; qEl.innerHTML = 'Quelle est la masse molaire ' + P[0] + '&nbsp;?<br><span style="font-size:1.35em">$\\ce{' + P[1] + '}$</span><br><span class="nt-note">' + Object.keys(P[2]).map(function (e) { return '$M(\\ce{' + e + '}) = ' + AT[e].toFixed(1).replace('.', '{,}') + '$'; }).join('&nbsp;; ') + ' (en $\\pu{g*mol-1}$)</span>';
        inp.value = ''; bt.disabled = false; typeset(qEl);
      },
      bilan: function (g, t0) { qEl.innerHTML = '<span class="nt-big-score">' + g + '&nbsp;/&nbsp;5</span><br>' + t0; }
    });
    function verif() {
      if (S.answered || S.fini) { return; } var x = num(inp.value); if (isNaN(x)) { S.say('Entrez une valeur numérique, par exemple 18,0.'); return; }
      var M = 0, l = Object.keys(P[2]).map(function (e) { M += P[2][e] * AT[e]; return (P[2][e] > 1 ? P[2][e] + ' \\times ' : '') + AT[e].toFixed(1).replace('.', '{,}'); }).join(' + '); bt.disabled = true;
      S.answer(Math.abs(x - M) <= Math.max(0.15, M * 0.004), '$M = ' + l + ' = \\pu{' + M.toFixed(1).replace('.', ',') + ' g*mol-1}$. ' + (P[3] || ''), null);
    }
    bt.addEventListener('click', verif); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { verif(); } });
    S.start();
  })();

  /* =================== 4. Du volume d'un liquide à la quantité de matière =================== */
  (function () {
    var root = document.getElementById('lab-liquide'); if (!root) { return; }
    var inV = $(root, '[data-in="V"]'), msg = $(root, '.nt-msg'), cle = 'eau', cnv;
    var D = { eau: ['l’eau', 1.00, 18.0, '#38BDF8', '#0284C7', 'd’eau'], eth: ['l’éthanol', 0.79, 46.0, '#C4B5FD', '#7C3AED', 'd’éthanol'], ace: ['l’acétone', 0.79, 58.0, '#FCD34D', '#D97706', 'd’acétone'], gly: ['le glycérol', 1.26, 92.0, '#6EE7B7', '#059669', 'de glycérol'] };
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, d = D[cle], V = +inV.value, m = d[1] * V, n = m / d[2], pt = W < 560, xe = pt ? W * 0.27 : W * 0.26, lt = pt ? 50 : 66, yb = H - 58, k = (yb - 34) / 105, i;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#94A3B8'; rr(ctx, xe - 56, yb + 6, 112, 10, 4); ctx.fill(); ctx.fillStyle = '#334155'; rr(ctx, xe - 48, yb + 16, 96, 32, 6); ctx.fill();   /* balance */
      ctx.fillStyle = '#0F172A'; rr(ctx, xe - 38, yb + 22, 76, 20, 4); ctx.fill(); txt(ctx, fmt(m, 1) + ' g', xe, yb + 32, { size: 13, col: '#4ADE80' });
      var vm = d[2] / d[1], top = yb - V * k, j = 0;   /* tranches d'une mole */
      for (var v = 0; v < V - 1e-9; v += vm, j++) { var v2 = Math.min(V, v + vm); ctx.fillStyle = d[j % 2 ? 4 : 3]; ctx.globalAlpha = 0.6; ctx.fillRect(xe - lt / 2, yb - v2 * k, lt, (v2 - v) * k); ctx.globalAlpha = 1; if (v2 - v > vm - 1e-6) { txt(ctx, '1 mol', xe, yb - (v + v2) / 2 * k, { size: 12, col: '#0F172A' }); } }
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xe - lt / 2 - 3, yb - 105 * k); ctx.lineTo(xe - lt / 2, yb - 103 * k); ctx.lineTo(xe - lt / 2, yb); ctx.lineTo(xe + lt / 2, yb); ctx.lineTo(xe + lt / 2, yb - 105 * k); ctx.stroke();
      ctx.fillStyle = '#64748B'; rr(ctx, xe - lt / 2 - 12, yb, lt + 24, 6, 3); ctx.fill();
      for (i = 10; i <= 100; i += 10) { ctx.fillStyle = '#475569'; ctx.fillRect(xe - lt / 2, yb - i * k, i % 20 ? 7 : 12, 1.2); if (i % 20 === 0) { txt(ctx, String(i), xe - lt / 2 - 6, yb - i * k, { size: 10.5, col: SLATE, align: 'right' }); } }
      txt(ctx, 'mL', xe - lt / 2 - 6, yb - 105 * k - 6, { size: 10.5, col: SLATE, align: 'right' });
      pill(ctx, fmt(V, 0) + ' mL', xe + lt / 2 + 6, top, { size: 12, col: C_V[1], stroke: '#8FB8DC', align: 'left' });
      var xc = pt ? W * 0.68 : W * 0.6, r = 26, Y = [42, H / 2, H - 42];   /* chaîne de calcul */
      lien(ctx, [xc, Y[0]], [xc, Y[1]], r, r, '#F97316', 4); lien(ctx, [xc, Y[1]], [xc, Y[2]], r, r, '#F97316', 4);
      boule(ctx, xc, Y[0], r, 'V', C_V); boule(ctx, xc, Y[1], r, 'm', C_m); boule(ctx, xc, Y[2], r, 'n', C_n);
      pill(ctx, pt ? '× ' + fmt(d[1], 2) : '× ρ = ' + fmt(d[1], 2) + ' g·mL⁻¹', xc + 12, (Y[0] + Y[1]) / 2, { size: 12.5, align: 'left', col: '#9A3412', bg: '#FFF7E0', stroke: '#EA580C' });
      pill(ctx, pt ? '÷ ' + fmt(d[2], 1) : '÷ M = ' + fmt(d[2], 1) + ' g·mol⁻¹', xc + 12, (Y[1] + Y[2]) / 2, { size: 12.5, align: 'left', col: '#9A3412', bg: '#FFF7E0', stroke: '#EA580C' });
      txt(ctx, fmt(V, 0) + ' mL', xc + r + 8, Y[0], { size: 14, col: C_V[1], align: 'left' }); txt(ctx, fmt(m, 1) + ' g', xc + r + 8, Y[1], { size: 14, col: C_m[1], align: 'left' }); txt(ctx, sig(n, n >= 1 ? 3 : 2) + ' mol', xc + r + 8, Y[2], { size: 14, col: C_n[1], align: 'left' });
    }
    function texte() {
      var d = D[cle], vm = d[2] / d[1]; $(root, '.out-V').textContent = inV.value + '\u00A0mL';
      msg.innerHTML = 'Pour ' + d[0] + ', une mole pèse ' + fmt(d[2], 1) + '&nbsp;g et occupe ' + fmt(vm, 0) + '&nbsp;mL. ' + (cle === 'eau' ? 'Changez de liquide&nbsp;: le même volume ne contient plus le même nombre de moles.' : 'Les molécules ' + d[5] + ' sont plus lourdes que celles de l’eau&nbsp;: à volume égal, il y a moins de moles.');
    }
    cnv = Canvas($(root, 'canvas'), function () { return 330; }, draw);
    choix(root, 'lq', function (v) { cle = v; texte(); draw(cnv); });
    inV.addEventListener('input', function () { texte(); draw(cnv); });
    texte(); draw(cnv);
  })();

  /* =================== 5. Une mole de gaz sous un piston =================== */
  (function () {
    var root = document.getElementById('lab-gaz'); if (!root) { return; }
    var inT = $(root, '[data-in="T"]'), inP = $(root, '[data-in="P"]'), msg = $(root, '.nt-msg'), LP = [700, 1013, 1500, 2000], cle = 'he', cnv, vAff = null, p, NP = 36;
    var G = { he: ['hélium', 4.0], o2: ['dioxygène', 32.0], co2: ['dioxyde de carbone', 44.0] }, PA = [];
    for (p = 0; p < NP; p++) { var an = suite(p, 0.754877) * 2 * Math.PI; PA.push({ u: suite(p, 0.618034), v: suite(p, 0.414214), c: Math.cos(an), s: Math.sin(an), a: an, f: 0.7 + 0.6 * suite(p, 0.2618) }); }
    function Vm() { return 8.314 * (+inT.value + 273.15) / (LP[+inP.value] * 100) * 1000; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, L = Math.min(230, W * 0.5), x0 = W / 2 - L / 2 - (W < 560 ? 8 : 0), yb = H - 60, k = (yb - 66) / 45, h = vAff * k, yp = yb - h, T = +inT.value, P = LP[+inP.value], i;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#94A3B8'; rr(ctx, x0 - 24, yb + 4, L + 48, 9, 4); ctx.fill(); ctx.fillStyle = '#334155'; rr(ctx, W / 2 - 62, yb + 13, 124, 34, 6); ctx.fill(); ctx.fillStyle = '#0F172A'; rr(ctx, W / 2 - 52, yb + 20, 104, 21, 4); ctx.fill();
      txt(ctx, fmt(G[cle][1], 1) + ' g de gaz', W / 2, yb + 31, { size: 12.5, col: '#4ADE80' });
      var f = (T + 20) / 120; ctx.fillStyle = 'rgba(' + Math.round(191 + 63 * f) + ',' + Math.round(219 - 15 * f) + ',' + Math.round(254 - 60 * f) + ',0.55)'; ctx.fillRect(x0, yp, L, h);   /* gaz : du bleu froid à l'orangé chaud */
      PA.forEach(function (q) {
        var x = x0 + 9 + q.u * (L - 18), y = yp + 9 + q.v * (h - 18), dx = 5 * Math.cos(q.a), dy = 5 * Math.sin(q.a);
        function pt(a, b, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(a, b, r, 0, 2 * Math.PI); ctx.fill(); }
        if (cle === 'he') { pt(x, y, 3.4, '#0891B2'); } else if (cle === 'o2') { pt(x - dx * 0.6, y - dy * 0.6, 4, '#DC2626'); pt(x + dx * 0.6, y + dy * 0.6, 4, '#DC2626'); } else { pt(x - dx, y - dy, 3.8, '#DC2626'); pt(x + dx, y + dy, 3.8, '#DC2626'); pt(x, y, 4.2, '#1E293B'); }
      });
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 - 1.5, yb - 46 * k); ctx.lineTo(x0 - 1.5, yb + 1.5); ctx.lineTo(x0 + L + 1.5, yb + 1.5); ctx.lineTo(x0 + L + 1.5, yb - 46 * k); ctx.stroke();
      ctx.fillStyle = '#475569'; ctx.fillRect(x0, yp - 11, L, 11);   /* piston, d'autant plus poussé que la pression est forte */
      var nf = +inP.value + 1; for (i = 0; i < nf; i++) { var xf = W / 2 + (i - (nf - 1) / 2) * L / 5; vec(ctx, xf, yp - 42, xf, yp - 13, '#7C3AED', 3, 10); }
      pill(ctx, 'pression', W / 2, yp - 52, { size: 11, col: '#6D28D9', stroke: '#DDD6FE' });
      for (i = 0; i <= 40; i += 10) { ctx.fillStyle = '#475569'; ctx.fillRect(x0 - 12, yb - i * k, 9, 1.4); txt(ctx, i + ' L', x0 - 16, yb - i * k, { size: 11, col: SLATE, align: 'right' }); }
      pill(ctx, (W < 560 ? '' : '1 mol : ') + fmt(Vm(), 1) + ' L', x0 + L + 8, yp, { size: W < 560 ? 11 : 13, col: '#9A3412', bg: '#FFF7E0', stroke: '#EA580C', align: 'left' });
    }
    function texte(quoi) {
      var T = +inT.value, P = LP[+inP.value], v = fmt(Vm(), 1); $(root, '.out-T').textContent = fmt(T, 0) + '\u00A0°C'; $(root, '.out-P').textContent = fmt(P, 0) + '\u00A0hPa' + (P === 1013 ? ' (pression atmosphérique)' : '');
      $(root, '.out-Vm').textContent = v + '\u00A0L'; $(root, '.out-M').textContent = fmt(G[cle][1], 1) + '\u00A0g';
      msg.innerHTML = quoi === 'gaz' ? 'La masse sur la balance a changé, pas le volume&nbsp;: le piston n’a pas bougé. Les molécules les plus lourdes vont moins vite, et poussent le piston tout autant.' : (quoi === 'T' ? 'En chauffant, les molécules vont plus vite et repoussent le piston&nbsp;: le volume d’une mole augmente. En refroidissant, il diminue.' : (quoi === 'P' ? 'Plus on appuie sur le piston, plus la mole de gaz est comprimée&nbsp;: son volume diminue.' : 'Changez de gaz, puis la température et la pression, et observez le piston. Les molécules sont dessinées beaucoup trop grosses, et il y en a en réalité $\\pu{6,02E23}$.')); typeset(msg);
    }
    var pre = Prediction(root, $(root, 'canvas'), 'si l’on remplace une mole d’hélium (4&nbsp;g) par une mole de dioxyde de carbone (44&nbsp;g), sans changer la température ni la pression, le piston…', ['monte', 'descend', 'ne bouge pas'], 2);
    var loop = Loop(root, function (dt) {
      var c = Vm(); vAff += (c - vAff) * Math.min(1, dt * 5); var v = 0.75 * Math.sqrt((+inT.value + 273) / 293 * 4 / G[cle][1]) * 1.2, hr = vAff / 24;   /* vitesses dans les bons rapports : racine de T/M */
      PA.forEach(function (q) { q.u += q.c * q.f * v * dt * 0.8; q.v += q.s * q.f * v * dt * 0.95 / hr; q.a += dt * (cle === 'he' ? 0 : 1.2); if (q.u < 0) { q.u = 0; q.c = Math.abs(q.c); } if (q.u > 1) { q.u = 1; q.c = -Math.abs(q.c); } if (q.v < 0) { q.v = 0; q.s = Math.abs(q.s); } if (q.v > 1) { q.v = 1; q.s = -Math.abs(q.s); } });
      draw(cnv); return true;
    });
    vAff = Vm(); cnv = Canvas($(root, 'canvas'), function () { return 340; }, draw);
    function chg(q) { texte(q); if (RM) { vAff = Vm(); draw(cnv); } }
    choix(root, 'gz', function (v) { cle = v; chg('gaz'); if (v === 'co2') { pre.montrer(); } });
    inT.addEventListener('input', function () { chg('T'); }); inP.addEventListener('input', function () { chg('P'); });
    texte(); if (!RM) { loop.kick(); }
  })();

  /* =================== 6. Autant de grammes, ou autant de molécules ? =================== */
  (function () {
    var root = document.getElementById('lab-conc'); if (!root) { return; }
    var inC = $(root, '[data-in="c"]'), msg = $(root, '.nt-msg'), mode = 'masse', cnv;
    var E = [['urée', 60, '#F59E0B', 3.6], ['glucose', 180, '#10B981', 5.6], ['saccharose', 342, '#8B5CF6', 7.2]];
    function vals(i) { var c = +inC.value; return mode === 'masse' ? { Cm: 6 * c, C: 6 * c / E[i][1] } : { Cm: 0.05 * c * E[i][1], C: 0.05 * c }; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, cw = W / 3, lb = Math.min(150, cw - 16), yb = H - 78, hl = 130, pt = W < 560;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H);
      E.forEach(function (e, i) {
        var x = cw * (i + 0.5), v = vals(i), n = Math.round(v.C * 100), xg = x - lb / 2, j;
        ctx.fillStyle = 'rgba(186,230,253,0.6)'; ctx.fillRect(xg, yb - hl, lb, hl); ctx.fillStyle = '#7DD3FC'; ctx.fillRect(xg, yb - hl, lb, 1.5);
        for (j = 0; j < n; j++) { ctx.fillStyle = e[2]; ctx.strokeStyle = 'rgba(15,23,42,0.45)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(xg + 9 + suite(j, 0.754877) * (lb - 18), yb - 9 - suite(j, 0.569840) * (hl - 18), e[3], 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(xg - 5, yb - hl - 26); ctx.lineTo(xg, yb - hl - 20); ctx.lineTo(xg, yb - 6); ctx.quadraticCurveTo(xg, yb, xg + 6, yb); ctx.lineTo(xg + lb - 6, yb); ctx.quadraticCurveTo(xg + lb, yb, xg + lb, yb - 6); ctx.lineTo(xg + lb, yb - hl - 26); ctx.stroke();
        txt(ctx, e[0], x, yb + 16, { size: pt ? 12 : 14, col: NAVY }); var fs = pt ? 10.5 : 13;
        txt(ctx, fmt(v.Cm, v.Cm < 10 && v.Cm % 1 ? 1 : 0) + ' g·L⁻¹', x, yb + 38, { size: fs, col: mode === 'masse' ? '#C2410C' : SLATE }); txt(ctx, sig(v.C, 2) + ' mol·L⁻¹', x, yb + 58, { size: fs, col: mode === 'mol' ? '#C2410C' : SLATE });
      });
    }
    function texte() {
      var v = vals(0); $(root, '.out-l').textContent = mode === 'masse' ? 'Concentration en masse des trois solutions\u00A0:' : 'Concentration en quantité de matière des trois solutions\u00A0:'; $(root, '.out-c').textContent = mode === 'masse' ? fmt(v.Cm, 0) + '\u00A0g·L⁻¹' : fmt(v.C, 2) + '\u00A0mol·L⁻¹';
      msg.innerHTML = mode === 'masse' ? 'Chaque litre contient la même masse de soluté, mais les molécules de saccharose, 5,7&nbsp;fois plus lourdes que celles d’urée, y sont 5,7&nbsp;fois moins nombreuses.' : 'Chaque litre contient maintenant autant de molécules de soluté. Les masses à dissoudre sont en revanche très différentes.';
    }
    cnv = Canvas($(root, 'canvas'), function () { return 250; }, draw);
    choix(root, 'cc', function (v) { mode = v; texte(); draw(cnv); }); inC.addEventListener('input', function () { texte(); draw(cnv); });
    texte(); draw(cnv);
  })();

  /* =================== 7. Dissolution d'un solide ionique =================== */
  (function () {
    var root = document.getElementById('lab-ions'); if (!root) { return; }
    var msg = $(root, '.nt-msg'), cle = 'cucl2', t = -1, tt = 0, NM = 5, cnv;
    var S = {   /* motif, cation (nom, nombre, couleur), anion */
      nacl: ['NaCl', ['Na⁺', 1, '#A78BFA', 'Na+'], ['Cl⁻', 1, '#4ADE80', 'Cl-']], cucl2: ['CuCl2', ['Cu²⁺', 1, '#38BDF8', 'Cu^2+'], ['Cl⁻', 2, '#4ADE80', 'Cl-']],
      na2so4: ['Na2SO4', ['Na⁺', 2, '#A78BFA', 'Na+'], ['SO₄²⁻', 1, '#FDE047', 'SO4^2-']], fecl3: ['FeCl3', ['Fe³⁺', 1, '#FB923C', 'Fe^3+'], ['Cl⁻', 3, '#4ADE80', 'Cl-']]
    };
    function ions() { var s = S[cle], L = []; for (var i = 0; i < NM; i++) { var q = []; for (var a = 0; a < s[1][1]; a++) { q.push(s[1]); } for (var b = 0; b < s[2][1]; b++) { q.push(s[2]); } q.forEach(function (e, j) { L.push({ e: e, m: i, j: j, n: q.length, cat: e === s[1] }); }); } return L; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, H = o.H, L = Math.min(430, W - 40), xg = W / 2 - L / 2, yb = H - 16, ys = 118, r = 14, li = ions(), fin = t < 0 ? 0 : t;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(186,230,253,0.55)'; ctx.fillRect(xg, ys, L, yb - ys); ctx.fillStyle = '#7DD3FC'; ctx.fillRect(xg, ys, L, 2);
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(xg - 6, ys - 30); ctx.lineTo(xg, ys - 22); ctx.lineTo(xg, yb - 6); ctx.quadraticCurveTo(xg, yb, xg + 6, yb); ctx.lineTo(xg + L - 6, yb); ctx.quadraticCurveTo(xg + L, yb, xg + L, yb - 6); ctx.lineTo(xg + L, ys - 30); ctx.stroke();
      var nc = Math.min(5, Math.floor(L / 48)), nl = Math.ceil(li.length / nc);
      li.forEach(function (q, i) {
        var xm = W / 2 + (q.m - (NM - 1) / 2) * (L / NM), ang = q.n === 2 ? Math.PI : -Math.PI / 2, dep;   /* position dans le motif solide */
        if (q.n === 2) { dep = [q.j ? 13 : -13, 0]; } else if (q.n === 3) { var ce = q.cat === (S[cle][1][1] === 1); dep = ce ? [0, -5] : [(q.j === (S[cle][1][1] === 1 ? 1 : 0)) ? -20 : 20, 9]; } else { dep = q.j === 0 ? [0, 0] : [21 * Math.cos(ang + (q.j - 1) * 2 * Math.PI / 3), 21 * Math.sin(ang + (q.j - 1) * 2 * Math.PI / 3)]; }
        var t0 = q.m * 0.3, a = Math.max(0, Math.min(1, (fin - t0) / 0.7)), b = Math.max(0, Math.min(1, (fin - t0 - 0.7) / 1.5)); b = b * b * (3 - 2 * b);
        var y1 = 46 + (ys + 34 - 46) * a * a, idx = (i * 7) % li.length; if (li.length % 7 === 0) { idx = (i * 3) % li.length; }
        var c = idx % nc, l = Math.floor(idx / nc), nbl = l === nl - 1 ? li.length - nc * (nl - 1) : nc;
        var xf = xg + (c + 0.5) / nbl * L + 7 * Math.sin(tt * 0.9 + i * 2.1), yf = ys + 22 + (l + 0.5) / nl * (yb - ys - 34) + 5 * Math.cos(tt * 0.8 + i * 1.3);
        var x = (xm + dep[0]) * (1 - b) + xf * b, y = (y1 + dep[1]) * (1 - b) + yf * b;
        var g = ctx.createRadialGradient(x - 4, y - 5, 1, x, y, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, q.e[2]); ctx.fillStyle = g; ctx.strokeStyle = 'rgba(15,23,42,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        txt(ctx, q.e[0], x, y + 0.5, { size: q.e[0].length > 4 ? 8.5 : 10.5, col: '#0F172A' });
      });
    }
    function fini() { return t >= NM * 0.3 + 2.2; }
    function texte() {
      var s = S[cle], a = s[1], b = s[2]; function cc(k) { return k === 1 ? 'C' : k + ' \\times C'; } function pl(k, e) { return k + '&nbsp;ions $\\ce{' + e[3] + '}$'; }
      msg.innerHTML = fini() ? NM + '&nbsp;motifs $\\ce{' + s[0] + '}$ ont donné ' + pl(NM * a[1], a) + ' et ' + pl(NM * b[1], b) + '. Si la concentration apportée est $C$, alors $\\ce{[' + a[3] + ']} = ' + cc(a[1]) + '$ et $\\ce{[' + b[3] + ']} = ' + cc(b[1]) + '$.' : 'Au-dessus de l’eau, ' + NM + '&nbsp;motifs $\\ce{' + s[0] + '}$. Combien d’ions de chaque sorte y aura-t-il dans la solution&nbsp;?';
      typeset(msg);
    }
    var loop = Loop(root, function (dt) { if (t < 0) { return false; } var av = fini(); t += dt; tt += dt; if (!av && fini()) { texte(); } draw(cnv); return true; });
    cnv = Canvas($(root, 'canvas'), function () { return 300; }, draw);
    choix(root, 'io', function (v) { cle = v; t = -1; loop.stop(); texte(); draw(cnv); });
    $(root, '[data-act="go"]').addEventListener('click', function () { if (RM) { t = 99; texte(); draw(cnv); return; } t = 0; texte(); loop.kick(); });
    texte(); draw(cnv);
  })();

  /* =================== 8. Carte des relations =================== */
  (function () {
    var root = document.getElementById('lab-carte'); if (!root) { return; }
    var msg = $(root, '.nt-msg');
    var D = {
      m: [['M'], ['m', 'n'], 'On divise par la masse d’une mole&nbsp;: $n = \\dfrac{m}{M}$.'],
      rho: [['rho', 'M'], ['V', 'm', 'n'], 'Le volume donne d’abord la masse&nbsp;: $m = \\rho \\times V$, puis $n = \\dfrac{m}{M}$.'],
      gaz: [['gaz'], ['V', 'n'], 'On divise par le volume d’une mole, le même pour tous les gaz&nbsp;: $n = \\dfrac{V}{V_m}$.'],
      C: [['C'], ['V', 'n'], 'Chaque litre contient $C$ moles de soluté&nbsp;: $n = C \\times V$.'],
      Cm: [['Cm', 'M'], ['V', 'm', 'n'], 'Chaque litre contient $C_m$ grammes de soluté&nbsp;: $m = C_m \\times V$, puis $n = \\dfrac{m}{M}$.']
    };
    function maj(k) { $$(root, '.ct-e').forEach(function (e) { e.classList.toggle('on', D[k][0].indexOf(e.getAttribute('data-k')) >= 0); }); $$(root, '.ct-b').forEach(function (e) { e.classList.toggle('on', D[k][1].indexOf(e.getAttribute('data-b')) >= 0); }); msg.innerHTML = D[k][2]; typeset(msg); }
    choix(root, 'ct', maj); maj('m');
  })();

  /* =================== 9. Entraînement : de la mesure à la quantité de matière =================== */
  (function () {
    var root = document.getElementById('tr-n'); if (!root) { return; }
    var qEl = $(root, '.nt-tr-q'), inp = $(root, '#trn-x'), uE = $(root, '.nt-u'), bt = $(root, '[data-act="check"]'), Q = [], P = null;
    function v(x, d) { return x.toFixed(d === undefined ? 1 : d).replace('.', ','); }
    function s3(x) { return tex(sig(x, 3)); }
    var GEN = [
      function () { var e = pick([['de sucre (saccharose)', 342.0, [6, 12, 20]], ['de calcaire $\\ce{CaCO3}$', 100.1, [2.5, 8, 15]], ['de bicarbonate de sodium $\\ce{NaHCO3}$', 84.0, [5, 10, 25]], ['de fer', 55.8, [3, 5.6, 14]]]), m = pick(e[2]), n = m / e[1];
        return { q: 'Un échantillon contient ' + v(m) + '&nbsp;g ' + e[0] + '.', d: '$M = \\pu{' + v(e[1]) + ' g*mol-1}$', n: n, c: 'On connaît la masse&nbsp;: $n = \\dfrac{m}{M} = \\dfrac{\\pu{' + v(m) + ' g}}{\\pu{' + v(e[1]) + ' g*mol-1}}$' }; },
      function () { var e = pick([['d’éthanol pur', 46.0, 0.79], ['d’éther pur', 74.0, 0.71], ['d’acide éthanoïque pur', 60.0, 1.05]]), V = pick([10, 25, 40]), m = e[2] * V;
        return { q: 'Une éprouvette contient ' + V + '&nbsp;mL ' + e[0] + ', liquide de densité ' + v(e[2], 2) + '.', d: '$M = \\pu{' + v(e[1]) + ' g*mol-1}$', n: m / e[1], c: 'Liquide pur&nbsp;: $m = \\rho \\times V = \\pu{' + v(e[2], 2) + ' g*mL-1} \\times \\pu{' + V + ' mL} = \\pu{' + s3(m) + ' g}$, puis $n = \\dfrac{m}{M} = \\dfrac{\\pu{' + s3(m) + ' g}}{\\pu{' + v(e[1]) + ' g*mol-1}}$' }; },
      function () { var e = pick([['de dioxyde de carbone', 44.0], ['de dihydrogène', 2.0], ['de méthane', 16.0]]), V = pick([0.6, 1.5, 3, 6]);
        return { q: 'Un ballon contient ' + v(V) + '&nbsp;L ' + e[0] + ' gazeux, à 20&nbsp;°C et à la pression atmosphérique.', d: '$V_m = \\pu{24 L*mol-1}$&nbsp;; $M = \\pu{' + v(e[1]) + ' g*mol-1}$', n: V / 24, c: 'C’est un gaz, la masse molaire est donc inutile&nbsp;: $n = \\dfrac{V}{V_m} = \\dfrac{\\pu{' + v(V) + ' L}}{\\pu{24 L*mol-1}}$' }; },
      function () { var V = pick([20, 50, 250]), C = pick([0.1, 0.25, 0.5]), e = pick(['d’acide chlorhydrique', 'de permanganate de potassium', 'de sulfate de cuivre']);
        return { q: 'Un bécher contient ' + V + '&nbsp;mL d’une solution ' + e + ' de concentration ' + v(C, 2) + '&nbsp;mol·L<sup>−1</sup>.', d: '$n$ est la quantité de matière de soluté apporté', n: C * V / 1000, c: 'Solution de concentration $C$ connue, avec $V$ en litres&nbsp;: $n = C \\times V = \\pu{' + v(C, 2) + ' mol*L-1} \\times \\pu{' + tex(sig(V / 1000, 2)) + ' L}$' }; },
      function () { var e = pick([['de glucose', 180.0, [5, 50, 100]], ['de chlorure de sodium', 58.5, [9, 20, 35]], ['de vitamine C', 176.0, [2, 5, 10]]]), Cm = pick(e[2]), V = pick([100, 200, 500]), m = Cm * V / 1000;
        return { q: 'Une fiole contient ' + V + '&nbsp;mL d’une solution ' + e[0] + ' de concentration en masse ' + v(Cm) + '&nbsp;g·L<sup>−1</sup>.', d: '$M = \\pu{' + v(e[1]) + ' g*mol-1}$', n: m / e[1], c: 'Concentration en masse&nbsp;: $m = C_m \\times V = \\pu{' + v(Cm) + ' g*L-1} \\times \\pu{' + tex(sig(V / 1000, 2)) + ' L} = \\pu{' + s3(m) + ' g}$, puis $n = \\dfrac{m}{M} = \\dfrac{\\pu{' + s3(m) + ' g}}{\\pu{' + v(e[1]) + ' g*mol-1}}$' }; },
      function () { var e = pick([['Une médaille en bronze', 'cuivre', 63.5, 88, [20, 35, 50]], ['Une pièce en argent', 'argent', 107.9, 92.5, [4, 8, 15]], ['Une clé en laiton', 'zinc', 65.4, 38, [10, 12, 16]]]), m = pick(e[4]), me = m * e[3] / 100;
        return { q: e[0] + ' de ' + m + '&nbsp;g contient, en masse, ' + tex(fmt(e[3], e[3] % 1 ? 1 : 0)) + '&nbsp;% ' + (e[1].charAt(0) === 'a' ? 'd’' : 'de ') + e[1] + '.', d: '$M = \\pu{' + v(e[2]) + ' g*mol-1}$ pour ce métal', n: me / e[2], c: 'Mélange&nbsp;: la masse du métal vaut $' + tex(fmt(e[3], e[3] % 1 ? 1 : 0)).replace(',', '{,}') + '\\,\\% \\times \\pu{' + m + ' g} = \\pu{' + s3(me) + ' g}$, puis $n = \\dfrac{\\pu{' + s3(me) + ' g}}{\\pu{' + v(e[2]) + ' g*mol-1}}$' }; }
    ];
    var FIN = ['Quelle est sa quantité de matière&nbsp;?', 'Quelle est sa quantité de matière&nbsp;?', 'Quelle quantité de matière de gaz contient-il&nbsp;?', 'Quelle quantité de matière de soluté contient-il&nbsp;?', 'Quelle quantité de matière de soluté contient-elle&nbsp;?', 'Quelle est la quantité de matière de ce métal&nbsp;?'];
    var S = Serie(root, 6, {
      init: function () { Q = shuffle(GEN.map(function (g, i) { var p = g(); p.f = FIN[i]; p.k = p.n < 0.1 ? 1000 : 1; return p; })); },
      show: function (k) { P = Q[k]; qEl.innerHTML = P.q + ' ' + P.f + '<br><span class="nt-note">' + P.d + '</span>'; uE.textContent = P.k === 1000 ? 'mmol' : 'mol'; inp.value = ''; bt.disabled = false; typeset(qEl); },
      bilan: function (g, t0) { qEl.innerHTML = '<span class="nt-big-score">' + g + '&nbsp;/&nbsp;6</span><br>' + t0; }
    });
    function verif() {
      if (S.answered || S.fini) { return; } var x = num(String(inp.value).replace(/\s*[x×*]\s*10\^?/, 'e').replace('−', '-')), a = P.n * P.k; if (isNaN(x)) { S.say('Entrez une valeur numérique, par exemple 2,5.'); return; }
      var ok = Math.abs(x - a) <= 0.03 * a, r = x / a, u = P.k === 1000 ? 'mmol' : 'mol', aide = !ok && [1e-3, 1e3, 1e-6, 1e6].some(function (p) { return Math.abs(r / p - 1) < 0.03; }) ? '<b>Presque&nbsp;: vérifiez les unités.</b> ' : null; bt.disabled = true;
      S.answer(ok, P.c + ' $\\approx$ <b>' + sig(a, a >= 100 ? 3 : 2) + '&nbsp;' + u + '</b>.', aide);
    }
    bt.addEventListener('click', verif); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { verif(); } });
    S.start();
  })();

  /* =================== 10. Quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['La masse molaire d’une espèce est…', ['la masse d’une mole d’entités de cette espèce', 'la masse d’une entité de cette espèce', 'le nombre d’entités dans un gramme'], 'C’est la masse d’un «&nbsp;paquet&nbsp;»&nbsp;: $M = N_\\text{A} \\times m_\\text{entité}$, en $\\pu{g*mol-1}$.'],
      ['Quelle est la masse molaire du dioxyde de carbone $\\ce{CO2}$&nbsp;?<br><span class="nt-note">$M(\\ce{C}) = 12{,}0$&nbsp;; $M(\\ce{O}) = 16{,}0$ (en $\\pu{g*mol-1}$)</span>', ['$\\pu{44,0 g*mol-1}$', '$\\pu{28,0 g*mol-1}$', '$\\pu{40,0 g*mol-1}$'], '$12{,}0 + 2 \\times 16{,}0 = \\pu{44,0 g*mol-1}$&nbsp;: il y a deux atomes d’oxygène, mais un seul de carbone.'],
      ['La masse molaire de l’ion $\\ce{Na+}$ est…', ['pratiquement égale à celle de l’atome Na', 'nettement plus petite que celle de l’atome Na', 'nettement plus grande que celle de l’atome Na'], 'L’ion a un électron de moins, mais un électron est près de 2000 fois plus léger qu’un nucléon.'],
      ['On dispose de 10&nbsp;g d’hélium ($M = \\pu{4,0 g*mol-1}$) et de 10&nbsp;g de fer ($M = \\pu{55,8 g*mol-1}$). Où y a-t-il le plus d’atomes&nbsp;?', ['dans l’hélium', 'dans le fer', 'autant dans les deux'], 'À masse égale, plus les atomes sont légers, plus ils sont nombreux&nbsp;: $n = \\dfrac{m}{M}$ est plus grand quand $M$ est petit.'],
      ['Un liquide a une densité de 1,26. Quelle est la masse de 100&nbsp;mL de ce liquide&nbsp;?', ['126 g', '79 g', '1,26 g'], 'Sa masse volumique vaut $\\pu{1,26 g*mL-1}$, donc $m = 1{,}26 \\times 100 = \\pu{126 g}$.'],
      ['À la même température et à la même pression, un litre d’hélium et un litre de dioxyde de carbone contiennent…', ['le même nombre de moles', 'la même masse de gaz', 'plus de moles pour l’hélium, plus léger'], 'Le volume molaire ne dépend pas du gaz. Seules les masses diffèrent.'],
      ['Que devient le volume molaire d’un gaz lorsqu’on le chauffe à pression constante&nbsp;?', ['il augmente', 'il diminue', 'il ne change pas'], 'Il passe par exemple de $\\pu{22,4 L*mol-1}$ à $\\pu{0 °C}$ à environ $\\pu{24 L*mol-1}$ à $\\pu{20 °C}$, à la pression atmosphérique.'],
      ['À $\\pu{20 °C}$, quel volume occupent environ 2&nbsp;moles d’eau liquide&nbsp;?', ['36 mL', '48 L', '9 mL'], 'L’eau est liquide&nbsp;: le volume molaire des gaz ne s’applique pas. $m = 2 \\times 18 = \\pu{36 g}$, soit $\\pu{36 mL}$.'],
      ['Pour préparer 1,0&nbsp;L de solution à $\\pu{0,10 mol*L-1}$, on place 0,10&nbsp;mol de soluté dans une fiole jaugée, puis…', ['on complète avec de l’eau jusqu’au trait de jauge', 'on ajoute exactement 1,0 L d’eau', 'on ajoute 0,10 L d’eau'], 'C’est le volume de la solution, soluté compris, qui doit valoir 1,0&nbsp;L.'],
      ['Une solution de chlorure de fer(III) $\\ce{FeCl3}$ a une concentration apportée $C = \\pu{0,20 mol*L-1}$. Que vaut $\\ce{[Cl-]}$&nbsp;?', ['$\\pu{0,60 mol*L-1}$', '$\\pu{0,20 mol*L-1}$', '$\\pu{0,067 mol*L-1}$'], 'Chaque motif $\\ce{FeCl3}$ libère trois ions chlorure&nbsp;: $\\ce{[Cl-]} = 3 \\times C$.'],
      ['Pour passer de la concentration en masse $C_m$ à la concentration en quantité de matière $C$…', ['on divise par $M$', 'on multiplie par $M$', 'on divise par $V$'], '$C = \\dfrac{C_m}{M}$&nbsp;: des g·L<sup>−1</sup> divisés par des g·mol<sup>−1</sup> donnent des mol·L<sup>−1</sup>.']
    ], 8);
  })();

})();
</script>
