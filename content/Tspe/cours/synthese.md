+++
title = "Synthèse organique"
draft = false
+++

<link rel="stylesheet" href="/css/cours.css">
<script src="/js/cours.js" defer></script>
<script src="/js/bac.js" defer></script>
<script src="/js/tspe-labs.js" defer></script>

<style>
.nt-mol { max-width: 100%; height: auto; vertical-align: middle; }
.nt-rxn { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .2em .6em; margin: 1em 0; }
.nt-rxn .nt-plus { font-size: 1.4em; color: var(--muted); }
.nt-rxn .nt-txt { font-size: 1.1em; }
.nt-mol-box { display: flex; justify-content: center; align-items: center; min-height: 150px; background: #fff; border-radius: 10px; margin: .6em 0; padding: .4em; }
.nt-fam-btns { display: flex; flex-wrap: wrap; gap: .4em; justify-content: center; }
.nt-quiz-end { text-align: center; padding: 1em; }
.nt-quiz-end .nt-big { font-size: 2em; color: var(--blue); }
.nt-figs { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: .8em; margin: 1em 0; }
.nt-figs figure { margin: 0; text-align: center; }
.nt-figs img { width: 100%; border-radius: 10px; }
.nt-figs figcaption { font-size: .88em; color: var(--muted); margin-top: .3em; }
.nt-etapes { display: flex; flex-wrap: wrap; align-items: stretch; justify-content: center; gap: .4em; margin: 1em 0 .3em; }
.nt-etape { flex: 1 1 140px; max-width: 190px; min-height: 5.6em; display: flex !important; flex-direction: column; align-items: center; justify-content: center; gap: .4em;
  padding: .7em .6em; border-radius: 12px; border: 2px solid var(--c); background: var(--bg); color: var(--c); text-align: center; font-weight: 600; line-height: 1.25;
  cursor: pointer; user-select: none; transition: transform .15s, box-shadow .15s; }
.nt-etape:hover, .nt-etape:focus-visible { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(15,23,42,.12); color: var(--c); outline: none; }
.nt-etape i { font-size: 1.5em; }
.nt-etape-t { display: block; }
.nt-etape-fl { align-self: center; color: var(--muted); font-size: 1.4em; }
details.nt-etape-d > summary .nt-tag { color: var(--c); }
.nt-tabs { display: flex; flex-wrap: wrap; gap: .4em; justify-content: center; margin-bottom: .8em; }
.nt-tab-fig { margin: 0; text-align: center; }
.nt-tab-fig img { width: 100%; background: transparent; }
.nt-tab-fig figcaption { font-size: .9em; color: var(--muted); margin-top: .4em; }
@media (max-width: 640px) { .nt-etape-fl { display: none; } }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<p>Le mode révision masque les mots-clés&nbsp;: essayez de les retrouver de mémoire, puis cliquez dessus pour vérifier.</p>
</div>

## Rappels&nbsp;: les étapes d'une synthèse {.nt-h2}

<div class="nt-etapes">
<div class="nt-etape" role="button" tabindex="0" aria-controls="etape-1" data-etape="1" style="--c:#EA580C; --bg:#FFF7ED;"><i class="fa-solid fa-fire-burner" aria-hidden="true"></i><span class="nt-etape-t">Transformation des réactifs</span></div>
<span class="nt-etape-fl" aria-hidden="true">→</span>
<div class="nt-etape" role="button" tabindex="0" aria-controls="etape-2" data-etape="2" style="--c:#2563EB; --bg:#EFF6FF;"><i class="fa-solid fa-flask" aria-hidden="true"></i><span class="nt-etape-t">Isolement du produit</span></div>
<span class="nt-etape-fl" aria-hidden="true">→</span>
<div class="nt-etape" role="button" tabindex="0" aria-controls="etape-3" data-etape="3" style="--c:#7C3AED; --bg:#F5F3FF;"><i class="fa-solid fa-filter" aria-hidden="true"></i><span class="nt-etape-t">Purification</span></div>
<span class="nt-etape-fl" aria-hidden="true">→</span>
<div class="nt-etape" role="button" tabindex="0" aria-controls="etape-4" data-etape="4" style="--c:#059669; --bg:#ECFDF5;"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><span class="nt-etape-t">Identification et pureté</span></div>
</div>
<p class="nt-cap">Cliquez sur une étape pour en afficher le détail.</p>

<details class="nt-d nt-etape-d" id="etape-1" style="--c:#EA580C; --bg:#FFF7ED;">
<summary><span class="nt-tag"><i class="fa-solid fa-fire-burner"></i>Étape 1</span><span class="nt-sum">Transformation des réactifs</span></summary>
<div class="nt-d-body">
<p><b>Principe.</b> On met les réactifs en présence, le plus souvent dans un <span class="imp nt-hole">montage à reflux</span>. Il permet d'<span class="imp nt-hole">accélérer la transformation</span> en chauffant, tout en <span class="imp nt-hole">évitant les pertes de matière</span>&nbsp;: les vapeurs se condensent dans le réfrigérant et retombent dans le ballon.</p>
<p>À la fin, le ballon contient les produits, le solvant, le catalyseur éventuel et les réactifs restants&nbsp;: c'est le <span class="imp nt-hole">brut réactionnel</span>.</p>
<p><b>Matériel.</b> Ballon à fond rond, réfrigérant à boules, chauffe-ballon posé sur un support élévateur, potence et pinces, grains de pierre ponce ou billes de verre.</p>
<p><b>Exemple.</b> La synthèse de l'éthanoate de 3-méthylbutyle (l'arôme de banane)&nbsp;: acide éthanoïque, 3-méthylbutan-1-ol et quelques gouttes d'acide sulfurique, chauffés à reflux une trentaine de minutes.</p>
<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>En vue des ECE</p>
<ul class="nt-facts">
<li>Remplir le ballon au plus à moitié, et ajouter les grains de pierre ponce <b>avant</b> de chauffer&nbsp;: ils régularisent l'ébullition et évitent les projections.</li>
<li>Faire circuler l'eau dans le réfrigérant <b>avant</b> de chauffer, avec l'entrée d'eau en bas et la sortie en haut&nbsp;: le réfrigérant reste plein d'eau.</li>
<li>Le haut du réfrigérant reste ouvert&nbsp;: on ne chauffe jamais un montage fermé.</li>
<li>Le support élévateur permet d'abaisser rapidement le chauffe-ballon pour arrêter le chauffage en cas de problème.</li>
<li>Prélever les liquides à l'éprouvette graduée ou à la pipette, sous la hotte, avec gants et lunettes&nbsp;; verser l'acide sulfurique concentré goutte à goutte.</li>
</ul>
</div>
</div>
</details>

<details class="nt-d nt-etape-d" id="etape-2" style="--c:#2563EB; --bg:#EFF6FF;">
<summary><span class="nt-tag"><i class="fa-solid fa-flask"></i>Étape 2</span><span class="nt-sum">Isolement du produit</span></summary>
<div class="nt-d-body">
<p><b>Si le produit est soluble dans le brut réactionnel</b>&nbsp;: on réalise une <span class="imp nt-hole">extraction liquide-liquide</span> à l'ampoule à décanter.</p>
<ul class="nt-facts">
<li>Le <b>solvant d'extraction</b> doit être non miscible avec le solvant du mélange (souvent l'eau), et le produit doit y être très soluble. Sa densité indique s'il forme la phase du dessus ou celle du dessous.</li>
<li>On complète par un <b>lavage</b> (élimination d'impuretés, par exemple les ions ou l'acide restant, avec de l'eau salée ou une solution d'hydrogénocarbonate de sodium), un <b>séchage</b> (on ajoute un solide anhydre, comme le sulfate de magnésium, puis on filtre) et l'<b>élimination du solvant</b> (sous pression réduite, à l'évaporateur rotatif).</li>
</ul>
<p><b>Si le produit est insoluble</b> (il forme un précipité)&nbsp;: on réalise une <span class="imp nt-hole">filtration sous vide</span> sur entonnoir Büchner, plus rapide qu'une filtration simple. On parle de <span class="imp nt-hole">filtration</span> si l'on récupère la phase liquide, et d'<span class="imp nt-hole">essorage</span> si l'on récupère le solide.</p>
<p><b>Exemples.</b> L'arôme de banane est extrait de la phase aqueuse puis lavé à l'hydrogénocarbonate de sodium. L'aspirine, peu soluble dans l'eau froide, précipite quand on verse le brut réactionnel dans de l'eau glacée&nbsp;: on l'essore sur Büchner.</p>
<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>En vue des ECE</p>
<ul class="nt-facts">
<li>Ampoule à décanter&nbsp;: vérifier que le robinet est fermé avant de verser. Après avoir bouché, agiter en retournant l'ampoule, et <b>dégazer régulièrement</b> en ouvrant le robinet, ampoule tête en bas et pointe dirigée vers le fond de la hotte, loin de soi et des autres.</li>
<li>Avant d'ouvrir le robinet pour séparer les phases, <b>retirer le bouchon</b>&nbsp;; sinon, le liquide ne s'écoule pas.</li>
<li>Ne jamais jeter une phase avant d'être sûr de celle qui contient le produit&nbsp;: en cas de doute, ajouter quelques gouttes d'eau et regarder dans quelle phase elles vont.</li>
<li>Le lavage à l'hydrogénocarbonate de sodium dégage du dioxyde de carbone&nbsp;: dégazer encore plus souvent.</li>
<li>Filtration sous vide&nbsp;: humidifier le papier filtre avec le solvant pour le plaquer, rincer le solide avec un peu de solvant <b>froid</b>, et <b>casser le vide</b> (débrancher le tuyau) avant de fermer le robinet de la trompe à eau, pour éviter une remontée d'eau dans la fiole.</li>
</ul>
</div>
</div>
</details>

<details class="nt-d nt-etape-d" id="etape-3" style="--c:#7C3AED; --bg:#F5F3FF;">
<summary><span class="nt-tag"><i class="fa-solid fa-filter"></i>Étape 3</span><span class="nt-sum">Purification du produit</span></summary>
<div class="nt-d-body">
<p><b>Si le produit est solide</b>&nbsp;: on le purifie par <span class="imp nt-hole">recristallisation</span>. On le dissout dans le minimum de solvant chaud, puis on laisse refroidir lentement&nbsp;: le produit recristallise, tandis que les impuretés, en faible quantité, restent dissoutes. On essore ensuite les cristaux et on les sèche. Le solvant est choisi pour que le produit y soit très soluble à chaud et peu soluble à froid.</p>
<p><b>Si le produit est liquide</b>&nbsp;: on réalise une <span class="imp nt-hole">distillation fractionnée</span>, qui sépare les liquides selon leur température d'ébullition, ou une chromatographie sur colonne. Dans la colonne à distiller, les vapeurs se condensent et se vaporisent de nombreuses fois&nbsp;: en haut de la colonne, il n'arrive que l'espèce la plus volatile. Tant qu'elle distille, la température lue en haut de la colonne reste constante (un palier), égale à sa température d'ébullition.</p>
<p><b>Exemples.</b> L'aspirine brute est recristallisée dans un mélange eau-éthanol. Un mélange d'éthanol (78&nbsp;°C) et d'eau (100&nbsp;°C) peut être séparé par distillation fractionnée… jusqu'à 96&nbsp;% d'éthanol environ, car le mélange forme ensuite un azéotrope, qui bout sans changer de composition.</p>
<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>En vue des ECE</p>
<ul class="nt-facts">
<li>Recristallisation&nbsp;: ajouter le solvant chaud petit à petit, juste ce qu'il faut pour tout dissoudre (un excès de solvant fait perdre du produit), puis refroidir d'abord à température ambiante, ensuite dans un bain de glace.</li>
<li>Distillation&nbsp;: placer le réservoir du thermomètre au niveau de la sortie des vapeurs vers le réfrigérant, et non dans le liquide. Ne pas oublier la pierre ponce, et ne jamais distiller à sec.</li>
<li>Changer de récipient collecteur à chaque changement de palier de température&nbsp;: chaque palier correspond à une espèce différente.</li>
</ul>
</div>
</div>
</details>

<details class="nt-d nt-etape-d" id="etape-4" style="--c:#059669; --bg:#ECFDF5;">
<summary><span class="nt-tag"><i class="fa-solid fa-magnifying-glass"></i>Étape 4</span><span class="nt-sum">Identification et contrôle de pureté</span></summary>
<div class="nt-d-body">
<ul class="nt-facts">
<li><b>Température de fusion</b> (solide), au <span class="imp nt-hole">banc Kofler</span>&nbsp;: un produit pur fond à une température précise, égale à la valeur tabulée. Des impuretés abaissent cette température et étalent la fusion.</li>
<li><b>Température d'ébullition</b>, ou <b>indice de réfraction</b> au réfractomètre (liquide)&nbsp;: on compare aux valeurs tabulées.</li>
<li><span class="imp nt-hole">Spectroscopie infrarouge</span>&nbsp;: les bandes d'absorption révèlent les groupes caractéristiques (large bande O–H vers 3&nbsp;300&nbsp;cm⁻¹, bande C=O fine et intense vers 1&nbsp;700&nbsp;cm⁻¹…). On vérifie que le groupe attendu est apparu et que celui du réactif a disparu.</li>
<li><span class="imp nt-hole">Chromatographie sur couche mince</span> (CCM)&nbsp;: on dépose le produit à côté des réactifs et d'un échantillon de référence. Un produit pur donne une seule tache, à la même hauteur que la référence. On caractérise chaque tache par son rapport frontal $R_\mathrm{f} = \dfrac{\text{distance parcourue par la tache}}{\text{distance parcourue par l'éluant}}$.</li>
</ul>
<p><b>Exemple.</b> L'aspirine fond vers 135&nbsp;°C. Sur une CCM, une tache à la hauteur de l'acide salicylique (le réactif) indique que le produit en contient encore.</p>
<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>En vue des ECE</p>
<ul class="nt-facts">
<li>Banc Kofler&nbsp;: l'étalonner avec une substance de température de fusion connue, proche de celle attendue&nbsp;; déposer quelques cristaux bien secs, les pousser vers les zones chaudes, et repérer la limite entre solide et liquide.</li>
<li>CCM&nbsp;: tracer la ligne de dépôt au <b>crayon à papier</b> (l'encre migrerait), faire des dépôts petits et bien séparés, verser l'éluant <b>sous</b> la ligne de dépôt, fermer la cuve pour la saturer en vapeur, et retirer la plaque avant que l'éluant n'atteigne le haut, en marquant aussitôt le front.</li>
<li>Révéler les taches incolores sous lampe UV (en les entourant au crayon), ou en trempant la plaque dans une solution de permanganate de potassium&nbsp;: les espèces oxydables apparaissent en taches jaune-brun sur fond violet.</li>
</ul>
</div>
</div>
</details>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-pen-ruler"></i>Schémas de montage à connaître</p>
<div class="nt-tabs" role="tablist">
<button type="button" class="nt-btn nt-btn-main" role="tab" data-tab="0">montage à reflux</button>
<button type="button" class="nt-btn" role="tab" data-tab="1">filtration sous vide</button>
<button type="button" class="nt-btn" role="tab" data-tab="2">extraction liquide-liquide</button>
<button type="button" class="nt-btn" role="tab" data-tab="3">distillation fractionnée</button>
<button type="button" class="nt-btn" role="tab" data-tab="4">CCM</button>
</div>
<figure class="nt-tab-fig" data-fig="0"><img src="/montage-reflux.png" alt="Montage à reflux légendé : potence, réfrigérant à boules avec entrée et sortie d'eau, ballon, mélange réactionnel et billes, chauffe-ballon, support élévateur" loading="lazy" style="max-width:520px;"><figcaption>Montage à reflux (étape 1).</figcaption></figure>
<figure class="nt-tab-fig" data-fig="1" hidden><img src="/filtration-vide.png" alt="Filtration sous vide légendée : entonnoir Büchner, filtre papier, joint conique, fiole à vide, filtrat, trompe à eau" loading="lazy" style="max-width:520px;"><figcaption>Filtration sous vide (étape 2).</figcaption></figure>
<figure class="nt-tab-fig" data-fig="2" hidden><img src="/extraction-liquide-liquide.png" alt="Les quatre temps d'une extraction liquide-liquide : ajout du solvant, agitation et dégazage, décantation, séparation des phases" loading="lazy"><figcaption>Extraction liquide-liquide (étape 2)&nbsp;: ajout du solvant d'extraction, agitation et dégazage, décantation, séparation des deux phases.</figcaption></figure>
<figure class="nt-tab-fig" data-fig="3" hidden><img src="/distillation-fractionnee.png" alt="Distillation fractionnée légendée : thermomètre, colonne à distiller, réfrigérant droit, ballon, chauffe-ballon, distillat" loading="lazy" style="max-width:520px;"><figcaption>Distillation fractionnée (étape 3).</figcaption></figure>
<figure class="nt-tab-fig" data-fig="4" hidden><img src="/ccm.png" alt="Chromatographie sur couche mince : dépôt sur la ligne de base, élution dans la cuve fermée, plaque révélée avec le front de l'éluant" loading="lazy"><figcaption>Chromatographie sur couche mince (étape 4)&nbsp;: dépôt, élution, plaque révélée.</figcaption></figure>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Les gestes en vidéo (Balblareau)</span></summary>
<div class="nt-d-body">
<ul class="nt-facts">
<li>Transformation&nbsp;: <a href="https://www.youtube.com/watch?v=gRBG7RdY00I" target="_blank" rel="noopener">le montage à reflux</a>.</li>
<li>Isolement&nbsp;: <a href="https://www.youtube.com/watch?v=iHk2tV8KwUI" target="_blank" rel="noopener">l'extraction liquide-liquide</a>, <a href="https://www.youtube.com/watch?v=2XkwYikTxao" target="_blank" rel="noopener">la filtration sous vide</a>.</li>
<li>Purification&nbsp;: <a href="https://www.youtube.com/watch?v=3wKTiLfnSNs" target="_blank" rel="noopener">la recristallisation</a>, <a href="https://www.youtube.com/watch?v=iVwT10cV84k" target="_blank" rel="noopener">la distillation fractionnée</a>.</li>
<li>Identification&nbsp;: <a href="https://www.youtube.com/watch?v=XuO9EPJcY7I" target="_blank" rel="noopener">CCM</a>, <a href="https://www.youtube.com/watch?v=p7g21N5oFLE" target="_blank" rel="noopener">banc Kofler</a>, <a href="https://www.youtube.com/watch?v=1e27UfFGfBA" target="_blank" rel="noopener">réfractométrie</a>.</li>
</ul>
</div>
</details>

## Optimisation d'une étape de synthèse {.nt-h2}

### Optimiser la vitesse {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Les facteurs cinétiques</p>
<p>Pour accélérer la transformation des réactifs, on peut jouer sur les <span class="imp nt-hole">facteurs cinétiques</span>&nbsp;:</p>
<ul class="nt-facts">
<li>la <span class="imp nt-hole">température</span>&nbsp;: dans la plupart des cas, l'augmenter accélère la réaction. C'est pour cela qu'on utilise un montage à reflux&nbsp;;</li>
<li>la <span class="imp nt-hole">concentration</span> des réactifs&nbsp;: l'augmenter rend généralement la transformation plus rapide&nbsp;;</li>
<li>la pression, s'il s'agit d'une transformation en phase gazeuse&nbsp;;</li>
<li>l'état de division d'un solide (poudre), pour une transformation entre phases différentes&nbsp;: on augmente la surface de contact entre les réactifs.</li>
</ul>
<p>On peut enfin utiliser un <span class="imp nt-hole">catalyseur</span> adapté.</p>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Les exceptions</span></summary>
<div class="nt-d-body">
<ul class="nt-facts">
<li><b>Température.</b> Les réactions catalysées par des enzymes ont un pic d'efficacité dans un domaine de température restreint&nbsp;: au-delà, l'enzyme est dénaturée et la réaction ralentit. Il existe aussi des réactions dont la vitesse ne dépend pas de la température («&nbsp;non-Arrhenius&nbsp;»), et même des réactions sans énergie d'activation, comme certaines réactions entre radicaux, dont la vitesse diminue quand la température augmente («&nbsp;anti-Arrhenius&nbsp;»).</li>
<li><b>Concentration.</b> Si le mélange n'est pas stœchiométrique, augmenter la concentration d'un réactif accélère la réaction, mais augmente aussi la quantité de produit à former&nbsp;: la durée de la transformation ne diminue pas forcément.</li>
</ul>
</div>
</details>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>À savoir</p>
<p>À l'inverse, on ralentit fortement une réaction en la plongeant dans l'eau glacée (une <b>trempe</b>), qui agit à la fois sur la température (c'est aussi le principe du réfrigérateur) et sur la concentration&nbsp;!</p>
</div>


### Optimiser le rendement {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Déplacer l'équilibre</p>
<p>On peut augmenter le rendement d'une transformation non totale en&nbsp;:</p>
<ul class="nt-facts">
<li><span class="imp nt-hole">introduisant un réactif en excès</span>&nbsp;;</li>
<li><span class="imp nt-hole">éliminant un produit</span> du mélange réactionnel, au fur et à mesure qu'il se forme.</li>
</ul>
<p>Dans les deux cas, on <span class="imp nt-hole">diminue le quotient de réaction</span> $Q_r$, qui s'éloigne de $K$&nbsp;: le système évolue de nouveau dans le sens direct pour l'atteindre. L'avancement final $x_\mathrm{f}$ augmente, et avec lui la quantité de produit formé et le rendement $\eta = \dfrac{n_\mathrm{exp}}{n_\mathrm{max}}$. On a <span class="imp nt-hole">déplacé l'équilibre</span> dans le sens direct.</p>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>La température, ou un catalyseur, permettent d'atteindre l'état final plus vite, mais ne modifient pas (ou très peu) le rendement&nbsp;!</p>
</div>

<div class="nt-lab" id="lab-rdt">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Le rendement d'une estérification</p>
<p class="nt-note">Acide éthanoïque + éthanol $\ce{<=>}$ éthanoate d'éthyle + eau, de constante d'équilibre $K = 4$, en partant de 1&nbsp;mol d'acide.</p>
<canvas style="height:280px; background:#fff;" aria-label="Rendement en fonction de l'excès d'alcool, avec ou sans élimination de l'eau"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Rapport $n(\text{alcool})/n(\text{acide})$&nbsp;: <b class="out-r"></b><input type="range" data-p="r" min="0.2" max="10" step="0.1" value="1"></label>
<label class="nt-ctrl">Eau retirée au fur et à mesure&nbsp;: <b class="out-f"></b><input type="range" data-p="f" min="0" max="0.99" step="0.01" value="0"></label>
</div>
<div class="nt-read" aria-live="polite"><span>rendement $\eta$ = <b class="out-eta"></b></span></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: l'appareil de Dean-Stark</p>
<p>Lors d'une estérification réalisée dans un solvant non miscible à l'eau (le cyclohexane, par exemple), l'appareil de Dean-Stark recueille l'eau au fur et à mesure qu'elle se forme&nbsp;: les vapeurs se condensent dans un tube gradué, où l'eau, plus dense, tombe au fond, tandis que le solvant retourne dans le ballon. Le rendement s'approche alors de 100&nbsp;%. <a href="https://www.youtube.com/watch?v=_zbHeEtRTZw" target="_blank" rel="noopener">Voir la vidéo</a>.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Autre exemple&nbsp;: un précipité qui force l'équilibre</p>
<p>On veut synthétiser un alcool par substitution d'un halogénoalcane par l'eau&nbsp;: $\ce{R-Cl + H2O <=> R-OH + H+ + Cl-}$. Problème&nbsp;: c'est une réaction limitée, et lente en plus.</p>
<p>Pour la rendre quasi totale, il suffit d'ajouter des ions argent $\ce{Ag+}$&nbsp;: ils précipitent avec les ions chlorure, $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$. Cette réaction est très favorisée ($K \approx \pu{5,6E9}$, alors qu'on considère généralement une réaction comme totale dès que $K > 10^4$).</p>
<p>La concentration en ions chlorure s'effondre, donc $Q_r$ aussi&nbsp;: l'équilibre est déplacé dans le sens direct. En prime, les ions argent «&nbsp;arrachent&nbsp;» les ions chlorure aux halogénoalcanes, ce qui accélère la réaction.</p>
<p class="nt-note">Les halogénoalcanes étant peu solubles dans l'eau, on utilise plutôt un solvant mixte, eau-éthanol ou eau-acétone.</p>
</div>

## Classification des réactions {.nt-h2}

<p class="nt-lead">Une synthèse met en œuvre un ou plusieurs des cinq grands types de réaction suivants (une même réaction peut parfois appartenir à deux types à la fois). Ils peuvent <span class="imp">modifier un groupe caractéristique</span>, et donc changer la famille de la molécule, et/ou <span class="imp">modifier la chaîne carbonée</span>.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Schéma de transformation</p>
<p>Dans ce chapitre, on utilise souvent des <span class="imp nt-hole">schémas de transformation</span> plutôt que des équations de réaction. Un schéma de transformation mentionne seulement l'espèce de départ et l'espèce cible, sans forcément traduire la conservation des éléments. On écrit les conditions opératoires (réactifs, catalyseur, solvant, température) au-dessus et au-dessous de la flèche.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-1"></i>Réaction d'oxydoréduction</p>
<p>Échange d'<span class="imp nt-hole">électrons</span>&nbsp;: l'oxydant d'un couple $(\mathrm{Ox_1}/\mathrm{Red_1})$ réagit avec le réducteur d'un autre couple $(\mathrm{Ox_2}/\mathrm{Red_2})$.</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 157 92' width='149' height='87'><line x1='126.7' y1='64.6' x2='116.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='116.0' y1='46.0' x2='86.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='86.0' y1='46.0' x2='71.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='79.6' y1='44.1' x2='69.4' y2='26.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='20.0' x2='41.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='41.0' y1='20.0' x2='26.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='42.6' y1='26.5' x2='32.4' y2='44.1' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='26.0' y1='46.0' x2='41.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='41.0' y1='72.0' x2='71.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='45.8' y1='67.4' x2='66.2' y2='67.4' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='86.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='131.0' y='76.6' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='136.2' y='76.6' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>MnO₄⁻</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H⁺</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 157 92' width='149' height='87'><line x1='126.7' y1='27.4' x2='116.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='118.0' y1='44.8' x2='128.7' y2='63.4' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='114.0' y1='47.1' x2='124.8' y2='65.7' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='116.0' y1='46.0' x2='86.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='86.0' y1='46.0' x2='71.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='79.6' y1='47.8' x2='69.4' y2='65.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='41.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='41.0' y1='72.0' x2='26.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='42.6' y1='65.5' x2='32.4' y2='47.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='26.0' y1='46.0' x2='41.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='41.0' y1='20.0' x2='71.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='45.8' y1='24.6' x2='66.2' y2='24.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='20.0' x2='86.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='131.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='136.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='131.0' y='76.6' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg></div>
<p class="nt-cap">Oxydation de l'alcool benzylique en acide benzoïque.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-2"></i>Réaction acide-base</p>
<p>Échange d'<span class="imp nt-hole">ion hydrogène</span>&nbsp;: l'acide d'un couple $(\ce{AH_1}/\ce{A_1^-})$ réagit avec la base d'un autre couple $(\ce{AH_2}/\ce{A_2^-})$.</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 157 92' width='149' height='87'><line x1='126.7' y1='27.4' x2='116.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='118.0' y1='44.8' x2='128.7' y2='63.4' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='114.0' y1='47.1' x2='124.8' y2='65.7' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='116.0' y1='46.0' x2='86.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='86.0' y1='46.0' x2='71.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='79.6' y1='47.8' x2='69.4' y2='65.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='41.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='41.0' y1='72.0' x2='26.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='42.6' y1='65.5' x2='32.4' y2='47.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='26.0' y1='46.0' x2='41.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='41.0' y1='20.0' x2='71.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='45.8' y1='24.6' x2='66.2' y2='24.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='20.0' x2='86.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='131.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='136.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='131.0' y='76.6' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>CO₃²⁻</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'></text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 157 92' width='149' height='87'><line x1='126.7' y1='27.4' x2='116.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='118.0' y1='44.8' x2='128.7' y2='63.4' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='114.0' y1='47.1' x2='124.8' y2='65.7' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='116.0' y1='46.0' x2='86.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='86.0' y1='46.0' x2='71.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='79.6' y1='47.8' x2='69.4' y2='65.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='41.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='41.0' y1='72.0' x2='26.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='42.6' y1='65.5' x2='32.4' y2='47.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='26.0' y1='46.0' x2='41.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='41.0' y1='20.0' x2='71.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='45.8' y1='24.6' x2='66.2' y2='24.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='20.0' x2='86.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='131.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O<tspan font-size='10' dy='-6'>−</tspan></text><text x='131.0' y='76.6' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg></div>
<p class="nt-cap">Transformation de l'acide benzoïque en ion benzoate.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-3"></i>Réaction de substitution</p>
<p>Un atome ou un groupe d'atomes, lié à un atome de carbone par une liaison simple, est <span class="imp nt-hole">remplacé</span> par un autre&nbsp;: $\ce{R-X + Y -> R-Y + X}$. Il y a <span class="imp nt-hole">autant</span> de produits que de réactifs.</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 101' width='123' height='96'><line x1='26.0' y1='81.5' x2='65.0' y2='59.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='42.5' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='87.5' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='96.6' y2='77.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='103.9' y='86.1' font-size='14' text-anchor='middle' fill='#16A34A' font-family='system-ui, sans-serif'>Cl</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>HO⁻</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'></text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 101' width='123' height='96'><line x1='26.0' y1='81.5' x2='65.0' y2='59.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='42.5' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='87.5' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='96.6' y2='77.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='103.9' y='86.1' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='109.1' y='86.1' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p class="nt-cap">Transformation du 2-chloro-2-méthylpropane en 2-méthylpropan-2-ol.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-4"></i>Réaction d'addition</p>
<p>Un atome ou un groupe d'atomes est <span class="imp nt-hole">ajouté</span> sur une molécule qui possède au moins une liaison multiple (double ou triple). Il y a <span class="imp nt-hole">moins</span> de produits que de réactifs.</p>
<p class="nt-center">$\ce{CH2=CH2 + H2 ->[\text{Ni}] CH3-CH3}$</p>
<p class="nt-cap">Hydrogénation de l'éthène.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-5"></i>Réaction d'élimination</p>
<p>Un atome ou un groupe d'atomes est <span class="imp nt-hole">retiré</span> d'une molécule, ce qui forme une liaison multiple. Il y a <span class="imp nt-hole">plus</span> de produits que de réactifs.</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 101' width='123' height='96'><line x1='26.0' y1='81.5' x2='65.0' y2='59.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='42.5' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='87.5' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='59.0' x2='96.6' y2='77.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='103.9' y='86.1' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='109.1' y='86.1' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H₂SO₄</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>chauffage</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 108' width='123' height='102'><line x1='26.0' y1='87.5' x2='64.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='34.5' y1='87.9' x2='61.0' y2='72.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/></svg><span class='nt-plus'>+</span><span class='nt-txt'>$\ce{H2O}$</span></div>
<p class="nt-cap">Déshydratation du 2-méthylpropan-2-ol&nbsp;: la molécule éliminée est une molécule d'eau.</p>
</div>

<div class="nt-lab" id="lab-types">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Entraînement</p>
<p class="nt-lab-title">De quel type est cette réaction&nbsp;?</p>
<div class="nt-mol-box"></div>
<div class="nt-fam-btns"></div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="next"><i class="fa-solid fa-forward-step"></i>&nbsp; Réaction suivante</button></div>
</div>

## Stratégie de synthèse multi-étapes {.nt-h2}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Banques de réactions</p>
<p>Synthétiser une molécule cible à partir d'un précurseur nécessite souvent plusieurs étapes. Pour choisir la meilleure stratégie, on s'aide de <span class="imp nt-hole">banques de réactions</span>&nbsp;: elles regroupent les informations sur la réactivité des espèces des différentes familles fonctionnelles, en précisant les conditions expérimentales dans lesquelles elles réagissent ou ne réagissent pas.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Protection et déprotection</p>
<p>Lorsqu'une espèce appartient à plusieurs familles fonctionnelles qui réagissent dans les mêmes conditions, on met parfois en place une stratégie de <span class="imp nt-hole">protection</span>, <span class="imp nt-hole">transformation</span> et <span class="imp nt-hole">déprotection</span>&nbsp;: on rend un groupe caractéristique provisoirement inerte, on transforme l'autre, puis on régénère le premier.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: synthèse de l'acide lactique</p>
<p>On veut obtenir l'acide lactique (acide 2-hydroxypropanoïque) à partir du 2-hydroxypropanal&nbsp;:</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 108' width='169' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='135.6' y2='69.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='107.9' y1='79.9' x2='133.3' y2='65.3' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='142.9' y='69.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>?</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'></text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 152' width='169' height='152'><line x1='26.0' y1='65.0' x2='65.0' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='87.5' x2='65.0' y2='124.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='87.5' x2='103.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.6' y1='65.0' x2='101.6' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='106.2' y1='65.0' x2='106.2' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='65.0' x2='135.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='137.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='137.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='103.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='148.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p>On pense à une oxydation. Mais une banque de réactions indique que l'ion permanganate oxyde bien l'aldéhyde en acide carboxylique… mais aussi l'alcool en cétone, ce que l'on veut éviter&nbsp;:</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 108' width='169' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='135.6' y2='69.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='107.9' y1='79.9' x2='133.3' y2='65.3' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='142.9' y='69.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>MnO₄⁻</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H⁺</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 152' width='169' height='152'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='106.2' y1='87.5' x2='106.2' y2='124.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.6' y1='87.5' x2='101.6' y2='124.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='135.6' y2='69.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='103.9' y='137.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='69.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='148.1' y='69.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p>Il faut donc <b>protéger le groupe hydroxyle</b> (en le transformant en éther benzylique), oxyder, puis déprotéger&nbsp;:</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 108' width='169' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='135.6' y2='69.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='107.9' y1='79.9' x2='133.3' y2='65.3' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='142.9' y='69.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 114 64' width='114' height='64' aria-hidden='true'><text x='57.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>1) NaH</text><line x1='6' y1='32' x2='102' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='110,32 100,27 100,37' fill='#475569'/><text x='57.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>2) PhCH₂Cl</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 232 118' width='220' height='112'><line x1='56.0' y1='46.0' x2='71.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='92.5' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='105.2' y1='64.6' x2='116.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='116.0' y1='46.0' x2='146.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='146.0' y1='46.0' x2='161.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='152.4' y1='44.1' x2='162.6' y2='26.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='161.0' y1='20.0' x2='191.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='191.0' y1='20.0' x2='206.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='189.4' y1='26.5' x2='199.6' y2='44.1' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='206.0' y1='46.0' x2='191.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='191.0' y1='72.0' x2='161.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='186.2' y1='67.4' x2='165.8' y2='67.4' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='56.0' y2='97.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='56.0' y1='97.9' x2='34.5' y2='97.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='51.2' y1='93.3' x2='34.5' y2='93.3' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='161.0' y1='72.0' x2='146.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='101.0' y='76.6' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='26.0' y='102.6' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>MnO₄⁻</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H⁺</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 232 144' width='220' height='137'><line x1='56.0' y1='97.9' x2='71.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='92.5' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='105.3' y1='79.3' x2='116.0' y2='97.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='116.0' y1='97.9' x2='146.0' y2='97.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='146.0' y1='97.9' x2='161.0' y2='123.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='152.4' y1='99.8' x2='162.6' y2='117.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='161.0' y1='123.9' x2='191.0' y2='123.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='191.0' y1='123.9' x2='206.0' y2='97.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='189.4' y1='117.5' x2='199.6' y2='99.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='206.0' y1='97.9' x2='191.0' y2='71.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='191.0' y1='71.9' x2='161.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='186.2' y1='76.5' x2='165.8' y2='76.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='56.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='54.0' y1='44.8' x2='64.8' y2='26.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='58.0' y1='47.1' x2='68.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='56.0' y1='46.0' x2='34.5' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='161.0' y1='72.0' x2='146.0' y2='97.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='101.0' y='76.6' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='71.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='26.0' y='50.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='20.8' y='50.7' font-size='14' text-anchor='end' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H₂</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>Pd/C</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 152' width='169' height='152'><line x1='26.0' y1='65.0' x2='65.0' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='87.5' x2='65.0' y2='124.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='87.5' x2='103.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.6' y1='65.0' x2='101.6' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='106.2' y1='65.0' x2='106.2' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='65.0' x2='135.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='137.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='137.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='103.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='148.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p class="nt-note">Ph désigne le groupe phényle $\ce{C6H5-}$. La dernière étape, une hydrogénolyse, coupe la liaison entre l'oxygène et le groupe benzyle, et régénère le groupe hydroxyle.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1&nbsp;: allonger une chaîne carbonée</p>
<p>Proposer une séquence de réactions permettant de synthétiser, à partir de l'alcène ci-dessous et de méthanal, l'alcool cible&nbsp;:</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 108' width='208' height='108'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='34.5' y1='42.9' x2='61.0' y2='27.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='20.0' x2='181.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'></text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'></text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 247 152' width='247' height='152'><line x1='33.4' y1='83.2' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='103.9' y2='132.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='181.9' y1='87.5' x2='220.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='26.0' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='20.8' y='92.2' font-size='14' text-anchor='end' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p>Extraits d'une banque de réactions&nbsp;:</p>
<ul class="nt-facts">
<li><b>Hydratation d'un alcène</b> (eau et acide sulfurique)&nbsp;: le groupe –OH se fixe sur l'atome de carbone de la double liaison le plus substitué.</li>
<li><b>Formation d'un halogénoalcane</b> (HBr, 80-100&nbsp;°C)&nbsp;: un alcool est transformé en bromoalcane.</li>
<li><b>Formation d'un organomagnésien</b> (Mg, éther diéthylique)&nbsp;: R–Br devient R–MgBr.</li>
<li><b>Réaction d'un organomagnésien sur un aldéhyde</b> (1) R–MgBr, 2) H₃O⁺)&nbsp;: on obtient un alcool dont la chaîne est allongée du groupe R.</li>
</ul>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la séquence</span></summary>
<div class="nt-d-body">
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 108' width='208' height='108'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='34.5' y1='42.9' x2='61.0' y2='27.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='20.0' x2='181.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H₂O</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H₂SO₄</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 152' width='208' height='152'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='103.9' y2='132.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>HBr</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>80-100 °C</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 152' width='208' height='152'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='103.9' y2='132.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#9F1239' font-family='system-ui, sans-serif'>Br</text></svg></div>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 152' width='208' height='152'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='103.9' y2='132.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#9F1239' font-family='system-ui, sans-serif'>Br</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>Mg</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>éther</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 152' width='208' height='152'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='103.9' y2='132.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#1E293B' font-family='system-ui, sans-serif'>MgBr</text></svg><svg viewBox='0 0 123 64' width='123' height='64' aria-hidden='true'><text x='61.5' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>1) méthanal</text><line x1='6' y1='32' x2='111' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='119,32 109,27 109,37' fill='#475569'/><text x='61.5' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>2) H₃O⁺</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 247 152' width='247' height='152'><line x1='33.4' y1='83.2' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='103.9' y2='132.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='181.9' y1='87.5' x2='220.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='26.0' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='20.8' y='92.2' font-size='14' text-anchor='end' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p>L'hydratation place le groupe –OH sur le carbone le plus substitué de la double liaison, puis HBr le remplace par un atome de brome. L'organomagnésien obtenu réagit sur le méthanal ($\ce{H2C=O}$), ce qui ajoute un groupe $\ce{-CH2OH}$ à la chaîne&nbsp;: c'est une étape qui <b>modifie la chaîne carbonée</b>.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 2&nbsp;: faut-il protéger&nbsp;?</p>
<p>La séquence suivante peut-elle conduire à l'espèce cible&nbsp;? Si non, proposer une modification.</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 247 108' width='247' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='140.6' y1='65.0' x2='140.6' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='145.2' y1='65.0' x2='145.2' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='174.5' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='189.2' y1='83.2' x2='220.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='181.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 195 64' width='195' height='64' aria-hidden='true'><text x='97.5' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>1) LiAlH₄</text><line x1='6' y1='32' x2='183' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='191,32 181,27 181,37' fill='#475569'/><text x='97.5' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>2) H₂O, H₂SO₄ dilué</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 108' width='208' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='174.5' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='181.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='187.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p>Extraits d'une banque de réactions&nbsp;:</p>
<ul class="nt-facts">
<li><b>LiAlH₄</b> réduit les esters en alcools, mais aussi les aldéhydes et les cétones en alcools. Il ne réagit pas sur un acétal.</li>
<li><b>Formation d'un acétal</b>&nbsp;: une cétone réagit avec l'éthane-1,2-diol (HO–CH₂–CH₂–OH), en présence d'APTS (un catalyseur acide), pour former un acétal cyclique.</li>
<li><b>Hydrolyse d'un acétal</b>&nbsp;: en présence d'eau et d'acide, l'acétal redonne la cétone.</li>
</ul>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la correction</span></summary>
<div class="nt-d-body">
<p>Non&nbsp;: LiAlH₄ réduit à la fois l'ester <b>et</b> la cétone. On obtiendrait un diol&nbsp;:</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 247 108' width='247' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='140.6' y1='65.0' x2='140.6' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='145.2' y1='65.0' x2='145.2' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='174.5' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='189.2' y1='83.2' x2='220.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='181.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 195 64' width='195' height='64' aria-hidden='true'><text x='97.5' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>1) LiAlH₄</text><line x1='6' y1='32' x2='183' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='191,32 181,27 181,37' fill='#475569'/><text x='97.5' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>2) H₂O, H₂SO₄ dilué</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 108' width='208' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='174.5' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='181.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='187.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p>Il faut <b>protéger la cétone</b> sous forme d'acétal, réduire l'ester, puis déprotéger&nbsp;:</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 247 108' width='247' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='140.6' y1='65.0' x2='140.6' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='145.2' y1='65.0' x2='145.2' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='174.5' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='189.2' y1='83.2' x2='220.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='181.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 141 64' width='141' height='64' aria-hidden='true'><text x='70.5' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>HO–CH₂–CH₂–OH</text><line x1='6' y1='32' x2='129' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='137,32 127,27 127,37' fill='#475569'/><text x='70.5' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>APTS</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 186 122' width='186' height='122'><line x1='73.5' y1='20.0' x2='70.3' y2='49.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='70.3' y1='49.8' x2='100.3' y2='49.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='100.3' y1='49.8' x2='115.3' y2='75.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='117.3' y1='77.0' x2='106.6' y2='95.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='113.3' y1='74.7' x2='102.6' y2='93.3' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='115.3' y1='75.8' x2='136.8' y2='75.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='149.6' y1='83.2' x2='160.3' y2='101.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='70.3' y1='49.8' x2='72.6' y2='71.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.7' y1='83.1' x2='46.1' y2='91.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='46.1' y1='91.9' x2='26.0' y2='69.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='26.0' y1='69.6' x2='36.7' y2='51.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='49.3' y1='45.4' x2='70.3' y2='49.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='100.3' y='106.5' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='145.3' y='80.5' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='73.5' y='84.3' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='41.0' y='48.3' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 195 64' width='195' height='64' aria-hidden='true'><text x='97.5' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>1) LiAlH₄</text><line x1='6' y1='32' x2='183' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='191,32 181,27 181,37' fill='#475569'/><text x='97.5' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>2) H₂O, H₂SO₄ dilué</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 171 112' width='171' height='112'><line x1='73.5' y1='20.0' x2='70.3' y2='49.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='70.3' y1='49.8' x2='100.3' y2='49.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='100.3' y1='49.8' x2='115.3' y2='75.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='115.3' y1='75.8' x2='136.8' y2='75.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='70.3' y1='49.8' x2='72.6' y2='71.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.7' y1='83.1' x2='46.1' y2='91.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='46.1' y1='91.9' x2='26.0' y2='69.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='26.0' y1='69.6' x2='36.7' y2='51.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='49.3' y1='45.4' x2='70.3' y2='49.8' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='145.3' y='80.5' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='150.5' y='80.5' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='73.5' y='84.3' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='41.0' y='48.3' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H₂O</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>acide</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 108' width='208' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='87.5' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='174.5' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='181.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='187.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
</div>
</details>

## Réactions de polymérisation {.nt-h2}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Lors d'une <span class="imp nt-hole">réaction de polymérisation</span>, de nombreux <span class="imp nt-hole">monomères</span> réagissent entre eux pour former un <span class="imp nt-hole">polymère</span>.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: l'acide polylactique (PLA)</p>
<p>Un acide carboxylique réagit avec un alcool, en milieu acide, pour former un ester et de l'eau. Or l'acide lactique possède à la fois un groupe carboxyle et un groupe hydroxyle&nbsp;: il peut réagir avec lui-même, et les molécules s'enchaînent en formant des liaisons ester.</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 152' width='169' height='152'><line x1='26.0' y1='65.0' x2='65.0' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='87.5' x2='65.0' y2='124.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='87.5' x2='103.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.6' y1='65.0' x2='101.6' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='106.2' y1='65.0' x2='106.2' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='65.0' x2='135.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='137.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='137.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='103.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='148.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg><svg viewBox='0 0 110 64' width='110' height='64' aria-hidden='true'><text x='55.0' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H₂SO₄</text><line x1='6' y1='32' x2='98' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='106,32 96,27 96,37' fill='#475569'/><text x='55.0' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>− H₂O</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 403 152' width='342' height='130'><line x1='26.0' y1='65.0' x2='65.0' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='87.5' x2='65.0' y2='124.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='87.5' x2='103.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.6' y1='65.0' x2='101.6' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='106.2' y1='65.0' x2='106.2' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='65.0' x2='135.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='150.3' y1='83.2' x2='181.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='181.9' y1='65.0' x2='181.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='181.9' y1='65.0' x2='220.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='223.2' y1='87.5' x2='223.2' y2='124.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='218.6' y1='87.5' x2='218.6' y2='124.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='220.9' y1='87.5' x2='252.5' y2='69.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='267.2' y1='69.2' x2='298.8' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='298.8' y1='87.5' x2='298.8' y2='132.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='298.8' y1='87.5' x2='337.8' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='335.5' y1='65.0' x2='335.5' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='340.1' y1='65.0' x2='340.1' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='337.8' y1='65.0' x2='369.4' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='137.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='137.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text><text x='103.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='220.9' y='137.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='259.8' y='69.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='337.8' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='376.7' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='381.9' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p class="nt-cap">Les trois premiers maillons de la chaîne. L'unité de répétition est $\left[\ce{-O-CH(CH3)-CO-}\right]_n$.</p>
<p>Biosourcé (on le fabrique à partir de l'amidon du maïs ou de la canne à sucre), le PLA sert à fabriquer des emballages, des gobelets ou du fil pour imprimante 3D.</p>
<p class="nt-note">Le PLA est souvent présenté comme biodégradable&nbsp;: c'est vrai, mais surtout en compostage industriel, à plus de 50&nbsp;°C. Dans la nature ou dans un composteur de jardin, il se dégrade très lentement.</p>
</div>

## Synthèses écoresponsables {.nt-h2}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-leaf"></i>La chimie verte</p>
<p>Les <b>12 principes de la chimie verte</b> (Anastas et Warner, 1998) guident la conception de synthèses plus respectueuses de l'environnement et plus sûres&nbsp;: prévenir les déchets plutôt que les traiter, maximiser l'<span class="imp nt-hole">économie d'atomes</span>, utiliser des produits et des solvants moins toxiques, économiser l'énergie, utiliser des matières premières renouvelables, préférer les catalyseurs, concevoir des produits dégradables, etc.</p>
</div>

<div class="nt-figs" style="grid-template-columns: minmax(240px, 420px); justify-content: center;"><figure><img src="https://presentationssite.github.io/chimieverte.png" alt="Les 12 principes de la chimie verte" loading="lazy"><figcaption>les 12 principes de la chimie verte</figcaption></figure></div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Économie d'atomes</p>
<p class="nt-f-math">$$\mathrm{EA} = \frac{M(\text{produit recherché})}{\sum M(\text{réactifs})}$$</p>
<div class="nt-f-units"><span>chaque masse molaire est multipliée par son nombre stœchiométrique</span><span>idéal&nbsp;: <b>EA = 100&nbsp;%</b>, tous les atomes des réactifs se retrouvent dans le produit</span></div>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice&nbsp;: deux voies de synthèse de l'éthanoate de butyle</p>
<p><b>Voie 1</b>&nbsp;: acide éthanoïque et butan-1-ol, avec de l'acide sulfurique concentré, 30&nbsp;min à 120&nbsp;°C, rendement 50&nbsp;%.</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 108' width='130' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='96.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='103.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='109.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg><span class='nt-plus'>+</span><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 62' width='208' height='62'><line x1='33.4' y1='38.2' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='20.0' x2='181.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='26.0' y='47.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='20.8' y='47.2' font-size='14' text-anchor='end' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg><svg viewBox='0 0 159 64' width='159' height='64' aria-hidden='true'><text x='79.5' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>H₂SO₄ concentré</text><line x1='6' y1='32' x2='147' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='155,32 145,27 145,37' fill='#475569'/><text x='79.5' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>30 min, 120 °C</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 286 108' width='286' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='96.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='111.3' y1='83.2' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='181.9' y1='87.5' x2='220.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='220.9' y1='65.0' x2='259.8' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='103.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><span class='nt-plus'>+</span><span class='nt-txt'>$\ce{H2O}$</span></div>
<p><b>Voie 2</b>&nbsp;: anhydride éthanoïque et butan-1-ol, sans catalyseur, 20&nbsp;min à 60&nbsp;°C, rendement 90&nbsp;%.</p>
<div class="nt-rxn"><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 108' width='208' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='96.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='111.3' y1='83.2' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='140.6' y1='65.0' x2='140.6' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='145.2' y1='65.0' x2='145.2' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='103.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><span class='nt-plus'>+</span><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 62' width='208' height='62'><line x1='33.4' y1='38.2' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='20.0' x2='181.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='26.0' y='47.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='20.8' y='47.2' font-size='14' text-anchor='end' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg><svg viewBox='0 0 141 64' width='141' height='64' aria-hidden='true'><text x='70.5' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'></text><line x1='6' y1='32' x2='129' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='137,32 127,27 127,37' fill='#475569'/><text x='70.5' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>20 min, 60 °C</text></svg><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 286 108' width='286' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='96.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='111.3' y1='83.2' x2='142.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='65.0' x2='181.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='181.9' y1='87.5' x2='220.9' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='220.9' y1='65.0' x2='259.8' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='103.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg><span class='nt-plus'>+</span><svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 108' width='130' height='108'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='96.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='103.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='109.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg></div>
<p>Comparer ces deux voies en termes d'économie d'atomes, de déchets, de consommation d'énergie, de toxicité et de rendement.</p>
<p class="nt-note">Masses molaires (en g·mol⁻¹)&nbsp;: acide éthanoïque 60,0&nbsp;; butan-1-ol 74,1&nbsp;; anhydride éthanoïque 102,1&nbsp;; éthanoate de butyle 116,2.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la comparaison</span></summary>
<div class="nt-d-body">
<div class="nt-scroll">
<table class="nt-t">
<thead><tr><th></th><th>Voie 1 (acide)</th><th>Voie 2 (anhydride)</th></tr></thead>
<tbody>
<tr><td>économie d'atomes</td><td>$\dfrac{116{,}2}{60{,}0 + 74{,}1} = 87\ \%$</td><td>$\dfrac{116{,}2}{102{,}1 + 74{,}1} = 66\ \%$</td></tr>
<tr><td>sous-produit</td><td>eau</td><td>acide éthanoïque</td></tr>
<tr><td>énergie</td><td>120&nbsp;°C pendant 30&nbsp;min</td><td>60&nbsp;°C pendant 20&nbsp;min</td></tr>
<tr><td>sécurité</td><td>acide sulfurique concentré, très corrosif</td><td>pas de catalyseur (l'anhydride est toutefois irritant)</td></tr>
<tr><td>rendement</td><td>50&nbsp;%</td><td>90&nbsp;%</td></tr>
</tbody>
</table>
</div>
<p>Aucune voie n'est meilleure sur tous les critères&nbsp;: la voie 1 a une meilleure économie d'atomes (son seul sous-produit est l'eau), mais la voie 2 consomme moins d'énergie, évite l'acide sulfurique concentré et donne un bien meilleur rendement. Son sous-produit, l'acide éthanoïque, peut en outre être récupéré et valorisé. C'est souvent ainsi&nbsp;: l'«&nbsp;écoresponsabilité&nbsp;» d'une synthèse se juge sur l'ensemble des critères.</p>
</div>
</details>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur la synthèse organique</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q"></p>
<div class="nt-ql-btns"></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="next"><i class="fa-solid fa-forward-step"></i>&nbsp; Question suivante</button></div>
</div>

<!-- bac:debut -->
## Cap sur le bac {.nt-h2}

{{< bac-bilan "synthese" >}}Un protocole à commenter, un rendement à calculer, une catégorie de réaction à identifier. <b>L'estérification</b> revient à elle seule dans plus d'un sujet sur trois.{{< /bac-bilan >}}

{{< bac titre="Les formulations qui reviennent" icone="fa-list-check" >}}
<ul class="nt-tombe">
<li>«&nbsp;Citer deux avantages du chauffage à reflux.&nbsp;» <b>Accélérer</b> la réaction en chauffant, <b>sans perdre</b> de matière&nbsp;: les vapeurs se condensent et retombent. {{< sujet "25-PYCJ1JA1" "3" >}} {{< sujet "24-PYCG11BIS" "1" >}} {{< sujet "22-PYCJ1ME3" "1" >}} {{< sujet "21-PYCJ1G11" "1" >}}</li>
<li>«&nbsp;Schématiser l'ampoule à décanter, justifier la position des phases.&nbsp;» La moins dense au-dessus&nbsp;; dire <b>dans quelle phase</b> se trouve le produit, et pourquoi (solubilité). {{< sujet "25-PYCJ2ME1" "3" >}} {{< sujet "25-PYCJ2G11" "1" >}} {{< sujet "25-PYCJ1AN1" "1" >}} {{< sujet "22-PYCJ2ME3" "A" >}}</li>
<li>«&nbsp;Calculer la valeur du rendement. Commenter.&nbsp;» {{< sujet "26-PYCJ1ME1" "3" >}} {{< sujet "25-PYCJ2ME1" "3" >}} {{< sujet "25-PYCJ1AN1" "1" >}} {{< sujet "25-PYCJ2G11" "1" >}} {{< sujet "24-PYCJ2ME1" "2" >}}</li>
<li>«&nbsp;Parmi les catégories suivantes, identifier celle de cette transformation&nbsp;: oxydoréduction, acide-base, addition, élimination, substitution.&nbsp;» {{< sujet "25-PYCJ1NC1" "1" >}} {{< sujet "25-PYCJ2NC1" "1" >}} {{< sujet "24-PYCJ2ME1" "2" >}}</li>
<li>«&nbsp;Proposer une stratégie pour s'assurer de la formation de l'aspartame uniquement.&nbsp;» Protection, puis déprotection. {{< sujet "25-PYCJ2NC1" "1" >}}</li>
</ul>
{{< /bac >}}

{{< bac titre="Rendement ou vitesse&nbsp;? Le tableau à avoir en tête" icone="fa-table" >}}
<div class="nt-scroll"><table class="nt-t"><thead><tr><th>On agit sur…</th><th>Vitesse</th><th>Rendement</th></tr></thead><tbody>
<tr><td>la température (chauffer)</td><td>augmente</td><td>inchangé pour une estérification</td></tr>
<tr><td>un catalyseur</td><td>augmente</td><td>inchangé</td></tr>
<tr><td>un réactif en excès</td><td>augmente (concentration)</td><td>augmente</td></tr>
<tr><td>l'élimination d'un produit (distillation, Dean-Stark)</td><td>peu d'effet</td><td>augmente</td></tr>
<tr><td>un réactif plus réactif (chlorure d'acyle, anhydride)</td><td>augmente</td><td>la transformation devient totale</td></tr></tbody></table></div>
<p>«&nbsp;Optimiser la vitesse&nbsp;» et «&nbsp;optimiser le rendement&nbsp;» sont deux questions différentes. Répondre à l'une pour l'autre est l'erreur la plus fréquente du chapitre.</p>
{{< /bac >}}

{{< bac titre="Extrait de sujet&nbsp;: l'arôme du champignon matsutake" icone="fa-pen-nib" etiquette="S'entraîner" >}}
<p>{{< sujet "24-PYCJ2ME1" "2" >}} On fait réagir $\pu{8,3 g}$ de chlorure de cinnamoyle ($M = \pu{166,6 g*mol-1}$) avec $\pu{4,0 mL}$ de méthanol ($M = \pu{32,0 g*mol-1}$, $\rho = \pu{0,792 g*mL-1}$). Il se forme du cinnamate de méthyle ($M = \pu{162,2 g*mol-1}$) et du chlorure d'hydrogène, mole à mole. On récupère $\pu{6,2 g}$ de solide pur.</p>
<ol class="nt-q">
<li><p>De quelle catégorie de réaction s'agit-il&nbsp;?</p></li>
<li><p>Calculer le rendement et proposer une explication.</p></li>
</ol>
{{< indice >}}<p>Le rendement se calcule par rapport au réactif <b>limitant</b>&nbsp;: il faut donc deux quantités de matière avant de conclure.</p>{{< /indice >}}
{{< corrige >}}
<div class="oe-page cp">
<div class="cp-q">
<p><b class="cp-n">Q1.</b> Au cours de la transformation, l'atome de chlore du chlorure de cinnamoyle est remplacé par un groupe $\ce{-OCH3}$. Il s'agit donc d'une réaction de <b>substitution</b>.</p>
</div>
<div class="cp-q">
<p><b class="cp-n">Q2.</b> On cherche d'abord le réactif limitant. Les quantités de matière introduites sont&nbsp;:</p>
<p class="oe-calc">$n_1 = \dfrac{m_1}{M_1} = \dfrac{8{,}3}{166{,}6} = \pu{5,0E-2 mol}\quad$ (chlorure de cinnamoyle)</p>
<p class="oe-calc">$n_2 = \dfrac{\rho\,V}{M_2} = \dfrac{0{,}792\times4{,}0}{32{,}0} = \pu{9,9E-2 mol}\quad$ (méthanol)</p>
<p>Les réactifs réagissent mole à mole et $n_1 \lt n_2$&nbsp;: le chlorure de cinnamoyle est le réactif limitant.</p>
<p>Une mole de ce réactif forme une mole d'ester. La masse maximale d'ester est donc&nbsp;:</p>
<p class="oe-calc">$m_\mathrm{max} = n_1\,M_\text{ester} = 5{,}0\times10^{-2}\times162{,}2 = \pu{8,1 g}$</p>
<p>Le rendement de la synthèse est&nbsp;:</p>
<p class="oe-calc">$\eta = \dfrac{m_\text{obtenue}}{m_\mathrm{max}} = \dfrac{6{,}2}{8{,}1}$</p>
<p class="oe-calc"><span class="oe-res">$\eta = 77\ \%$</span></p>
<p>Le rendement est inférieur à 100&nbsp;%&nbsp;: une partie du produit a été perdue lors du lavage, de la filtration, du séchage ou des transferts d'un récipient à l'autre.</p>
</div>
</div>
<p class="cp-note"><i class="fa-solid fa-lightbulb"></i> La même synthèse à partir de l'acide cinnamique a un rendement de 40&nbsp;% seulement, car la transformation est alors limitée.</p>
{{< /corrige >}}
{{< /bac >}}

{{< ordre titre="Calculer un rendement, sans sauter d'étape" consigne="On connaît les masses des deux réactifs, l'équation de la réaction et la masse m de produit pur obtenue." >}}
<li>Calculer la quantité de matière initiale de chaque réactif&nbsp;: $n = \dfrac mM$ (ou $\dfrac{\rho V}{M}$ pour un liquide).</li>
<li>Diviser chaque quantité par son nombre stœchiométrique&nbsp;: la plus petite valeur donne $x_\text{max}$ et le réactif limitant.</li>
<li>En déduire la quantité maximale de produit, d'après l'équation&nbsp;: $n_\text{max}$.</li>
<li>La convertir en masse&nbsp;: $m_\text{max} = n_\text{max}\,M_\text{produit}$.</li>
<li>Rendement&nbsp;: $\eta = \dfrac{m_\text{obtenue}}{m_\text{max}}$, toujours inférieur à 100 %.</li>
<li>Commenter&nbsp;: transformation non totale, pertes à l'extraction, à la purification, lors des transferts.</li>
{{< /ordre >}}

## Tremplins pour le supérieur {.nt-h2}

{{< tremplin titre="Penser à l'envers&nbsp;: la rétrosynthèse" voies="prepa licence sante but" >}}
<p>Un chimiste ne se demande pas «&nbsp;que puis-je faire avec ce flacon&nbsp;?&nbsp;» mais «&nbsp;quelle liaison de ma molécule cible serait facile à <b>former en dernier</b>&nbsp;?&nbsp;». Il la coupe par la pensée, obtient deux morceaux plus simples, et recommence jusqu'à des produits du commerce. Cette méthode a valu le prix Nobel à Elias Corey en 1990.</p>
<svg class='nt-svg nt-svg-m' viewBox='0 0 620 150' role='img' aria-label="Rétrosynthèse d'un ester : on coupe la liaison entre le groupe C=O et l'oxygène, et l'on retrouve un acide carboxylique et un alcool"><g font-family='system-ui, sans-serif' text-anchor='middle'><rect x='10' y='45' width='190' height='60' rx='12' fill='#EFF8FA' stroke='#0F6E84' stroke-width='1.6'/><text x='105' y='82' font-size='21' font-weight='700' fill='#1E293B'>R–CO<tspan fill='#E11D48'> ┊ </tspan>O–R′</text><path d='M218 68H276M218 80H276M268 58L286 74L268 90' stroke='#1E293B' stroke-width='2.2' fill='none' stroke-linejoin='round'/><rect x='305' y='45' width='130' height='60' rx='12' fill='#FFF8EC' stroke='#C98A2B' stroke-width='1.6'/><text x='370' y='82' font-size='21' font-weight='700' fill='#1E293B'>R–COOH</text><text x='457' y='82' font-size='22' fill='#1E293B'>+</text><rect x='480' y='45' width='130' height='60' rx='12' fill='#FFF8EC' stroke='#C98A2B' stroke-width='1.6'/><text x='545' y='82' font-size='21' font-weight='700' fill='#1E293B'>HO–R′</text><text x='105' y='30' font-size='13' fill='#0F6E84' font-weight='700'>la cible</text><text x='457' y='30' font-size='13' fill='#8A5A12' font-weight='700'>ce qu'il faut acheter</text><text x='105' y='132' font-size='13' fill='#E11D48'>la liaison à former en dernier</text></g></svg>
<p>La double flèche $\Rightarrow$ se lit «&nbsp;s'obtient à partir de&nbsp;». Où couper&nbsp;? Là où se rencontrent un carbone pauvre en électrons (δ+) et un site riche en électrons&nbsp;: les deux morceaux s'attireront d'eux-mêmes. C'est encore la logique donneur-accepteur des flèches courbes.</p>
{{< /tremplin >}}

{{< tremplin titre="SN1 ou SN2&nbsp;: la vitesse révèle le mécanisme" voies="prepa licence" icone="fa-shuffle" >}}
<p>Une substitution $\ce{R-X + Nu- -> R-Nu + X-}$ peut se dérouler de deux façons. On ne voit pas les molécules, mais on peut mesurer des vitesses&nbsp;:</p>
<ul><li>$v = k\,\ce{[RX]}\,\ce{[Nu^-]}$&nbsp;: les deux réactifs doivent se rencontrer. Un seul acte, le nucléophile arrive pendant que X part. <b>SN2</b>.</li><li>$v = k\,\ce{[RX]}$&nbsp;: ajouter du nucléophile ne change rien&nbsp;! L'étape lente ne concerne donc que RX&nbsp;: X part d'abord, laissant un carbocation, que le nucléophile capture aussitôt. <b>SN1</b>.</li></ul>
<p>Belle leçon de méthode&nbsp;: la <b>cinétique</b>, grandeur macroscopique, tranche entre deux scénarios microscopiques. Un carbone très encombré favorise SN1, un carbone dégagé SN2.</p>
{{< /tremplin >}}
<!-- bac:fin -->

<script>
(function () {
  'use strict';
  var ROOT = getComputedStyle(document.documentElement);
  function col(name) { return ROOT.getPropertyValue(name).trim() || '#2A6BC4'; }
  function fr(x, nd) { return x.toFixed(nd).replace('.', ',').replace('-', '\u2212'); }
  function $(root, sel) { return root.querySelector(sel); }
  function canvasCtx(cv) {
    var dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }
  function onResize(fn) { var t = null; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fn, 150); }); }
  function txt(c, s, x, y, color, font, align) { c.font = font || '500 12px system-ui, sans-serif'; c.textAlign = align || 'center'; c.fillStyle = color; c.fillText(s, x, y); }
  /* ================= 1. Optimiser le rendement d'une estérification ================= */
  (function () {
    var root = document.getElementById('lab-rdt');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rR = $(root, '[data-p="r"]'), rF = $(root, '[data-p="f"]'), oR = $(root, '.out-r'), oF = $(root, '.out-f'), oE = $(root, '.out-eta'), msg = $(root, '.nt-msg'), S, K = 4;
    /* acide + alcool ⇄ ester + eau, avec n(acide) = 1 mol, n(alcool) = r mol ; une fraction f de l'eau formée est retirée */
    function xeq(r, f) {
      var lo = 0, hi = Math.min(1, r) - 1e-9;
      for (var i = 0; i < 80; i++) { var x = (lo + hi) / 2, q = x * (1 - f) * x / ((1 - x) * (r - x)); if (q < K) { lo = x; } else { hi = x; } }
      return (lo + hi) / 2;
    }
    function eta(r, f) { return xeq(r, f) / Math.min(1, r); }
    function draw() {
      var r = +rR.value, f = +rF.value, c = S.ctx, w = S.w, h = S.h, e = eta(r, f);
      oR.textContent = fr(r, 1); oF.textContent = Math.round(f * 100) + ' %'; oE.textContent = fr(100 * e, 0) + ' %';
      c.clearRect(0, 0, w, h);
      var L = 56, R = w - 16, T = 14, B = h - 34;
      function X(v) { return L + (v - 0) / 10 * (R - L); }
      function Y(v) { return B - v * (B - T); }
      c.strokeStyle = col('--line'); c.lineWidth = 1;
      for (var g = 0; g <= 1.0001; g += 0.25) { c.beginPath(); c.moveTo(L, Y(g)); c.lineTo(R, Y(g)); c.stroke(); txt(c, Math.round(g * 100) + ' %', L - 6, Y(g) + 4, col('--slate'), '11px system-ui, sans-serif', 'right'); }
      for (var q = 0; q <= 10; q += 2) { txt(c, String(q), X(q), B + 15, col('--slate'), '11px system-ui, sans-serif'); }
      txt(c, 'quantité d\u2019alcool / quantité d\u2019acide', (L + R) / 2, h - 4, col('--slate'), '11px system-ui, sans-serif');
      c.save(); c.translate(12, (T + B) / 2); c.rotate(-Math.PI / 2); txt(c, 'rendement', 0, 0, col('--slate'), '11px system-ui, sans-serif'); c.restore();
      c.strokeStyle = col('--ink'); c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
      [[0, '#94A3B8', 'sans retirer l\u2019eau'], [f, '#2A6BC4', '']].forEach(function (s, k) {
        if (k === 1 && f === 0) { return; }
        c.strokeStyle = s[1]; c.lineWidth = k ? 2.2 : 1.6; c.setLineDash(k ? [] : [5, 4]); c.beginPath();
        for (var i = 0; i <= 200; i++) { var rr = 0.2 + 9.8 * i / 200, yy = Y(eta(rr, s[0])); if (i === 0) { c.moveTo(X(rr), yy); } else { c.lineTo(X(rr), yy); } }
        c.stroke(); c.setLineDash([]);
      });
      c.fillStyle = '#E11D48'; c.beginPath(); c.arc(X(r), Y(e), 5, 0, 2 * Math.PI); c.fill();
      msg.innerHTML = 'Avec des quantités égales d\u2019acide et d\u2019alcool, sans rien retirer, le rendement plafonne à 67 % (K = 4). ' +
        (r > 1.05 ? 'Mettre l\u2019alcool en excès déplace l\u2019équilibre dans le sens direct. ' : '') +
        (f > 0 ? 'Retirer l\u2019eau au fur et à mesure (Dean-Stark) diminue Q<sub>r</sub> et rapproche le rendement de 100 %.' : '');
    }
    [rR, rF].forEach(function (x) { x.addEventListener('input', draw); });
    function setup() { S = canvasCtx(cv); draw(); }
    setup(); onResize(setup);
  })();
  /* ================= 2. Reconnaître le type d'une réaction ================= */
  (function () {
    var root = document.getElementById('lab-types');
    if (!root) { return; }
    var DATA = [["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 108' width='136' height='113'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 108' width='136' height='113'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg>", "MnO₄⁻, H⁺", "", "oxydoréduction", "L’alcool est oxydé en cétone : il perd des électrons, l’ion permanganate les gagne."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 62' width='218' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='20.0' x2='174.6' y2='38.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='146.9' y1='27.6' x2='172.2' y2='42.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='181.9' y='47.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 62' width='218' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='20.0' x2='174.5' y2='38.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='181.9' y='47.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='187.1' y='47.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg>", "NaBH₄", "éthanol", "oxydoréduction", "L’aldéhyde est réduit en alcool par l’ion borohydrure."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 108' width='136' height='113'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='96.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='103.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='109.1' y='92.2' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 108' width='136' height='113'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='62.7' y1='65.0' x2='62.7' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='67.3' y1='65.0' x2='67.3' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='96.6' y2='83.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='103.9' y='92.2' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O<tspan font-size='10' dy='-6'>−</tspan></text></svg>", "HO⁻", "", "acide-base", "L’acide éthanoïque cède un ion hydrogène à l’ion hydroxyde."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 62' width='177' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='135.6' y2='24.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#2563EB' font-family='system-ui, sans-serif'>N</text><text x='148.1' y='24.7' font-size='14' text-anchor='start' fill='#2563EB' font-family='system-ui, sans-serif'>H<tspan font-size='9' dy='3'>2</tspan></text></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 62' width='177' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='135.6' y2='24.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#2563EB' font-family='system-ui, sans-serif'>N</text><text x='148.1' y='24.7' font-size='14' text-anchor='start' fill='#2563EB' font-family='system-ui, sans-serif'>H<tspan font-size='9' dy='3'>3</tspan><tspan font-size='10' dy='-9'>+</tspan></text></svg>", "H₃O⁺", "", "acide-base", "L’amine capte un ion hydrogène : elle se comporte comme une base."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 62' width='177' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='135.6' y2='24.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#9F1239' font-family='system-ui, sans-serif'>Br</text></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 62' width='177' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='135.6' y2='24.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='148.1' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg>", "HO⁻", "eau", "substitution", "Le groupe –OH remplace l’atome de brome, porté par un carbone lié par des liaisons simples."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 142 92' width='149' height='97'><line x1='34.5' y1='46.0' x2='56.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='56.0' y1='46.0' x2='71.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='20.0' x2='101.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.0' y1='20.0' x2='116.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='116.0' y1='46.0' x2='101.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.0' y1='72.0' x2='71.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='56.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='26.0' y='50.6' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='20.8' y='50.6' font-size='14' text-anchor='end' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 142 92' width='149' height='97'><line x1='34.5' y1='46.0' x2='56.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='56.0' y1='46.0' x2='71.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='20.0' x2='101.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.0' y1='20.0' x2='116.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='116.0' y1='46.0' x2='101.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='101.0' y1='72.0' x2='71.0' y2='72.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='71.0' y1='72.0' x2='56.0' y2='46.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='26.0' y='50.6' font-size='14' text-anchor='middle' fill='#9F1239' font-family='system-ui, sans-serif'>Br</text></svg>", "HBr", "80-100 °C", "substitution", "L’atome de brome remplace le groupe –OH."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 62' width='136' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='34.5' y1='42.9' x2='61.0' y2='27.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 108' width='136' height='113'><line x1='26.0' y1='87.5' x2='65.0' y2='65.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='65.0' y2='28.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='65.0' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='65.0' y='24.7' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='70.2' y='24.7' font-size='14' text-anchor='start' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg>", "H₂O", "H₂SO₄", "addition", "Une molécule d’eau s’additionne sur la double liaison, qui disparaît."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 62' width='177' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='34.5' y1='42.9' x2='61.0' y2='27.6' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 208 108' width='218' height='113'><line x1='33.4' y1='38.2' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='103.9' y2='79.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='142.9' y1='20.0' x2='181.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='26.0' y='47.2' font-size='14' text-anchor='middle' fill='#9F1239' font-family='system-ui, sans-serif'>Br</text><text x='103.9' y='92.2' font-size='14' text-anchor='middle' fill='#9F1239' font-family='system-ui, sans-serif'>Br</text></svg>", "Br₂", "", "addition", "Le dibrome s’additionne sur la double liaison."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 101' width='177' height='107'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='126.4' y2='81.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='85.7' y2='74.1' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='81.4' y='86.1' font-size='14' text-anchor='middle' fill='#DC2626' font-family='system-ui, sans-serif'>O</text><text x='76.3' y='86.1' font-size='14' text-anchor='end' fill='#DC2626' font-family='system-ui, sans-serif'>H</text></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 108' width='177' height='113'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='68.9' y1='27.6' x2='95.4' y2='42.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='142.9' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='103.9' y2='87.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/></svg>", "H₂SO₄", "chauffage", "élimination", "Une molécule d’eau est éliminée et une double liaison se forme."], ["<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 169 62' width='177' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='103.9' y1='42.5' x2='135.6' y2='24.2' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><text x='142.9' y='24.7' font-size='14' text-anchor='middle' fill='#9F1239' font-family='system-ui, sans-serif'>Br</text></svg>", "<svg xmlns='http://www.w3.org/2000/svg' class='nt-mol' role='img' viewBox='0 0 130 62' width='136' height='66'><line x1='26.0' y1='42.5' x2='65.0' y2='20.0' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='65.0' y1='20.0' x2='103.9' y2='42.5' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/><line x1='68.9' y1='27.6' x2='95.4' y2='42.9' stroke='#1E293B' stroke-width='1' stroke-linecap='round'/></svg>", "EtO⁻ (concentré)", "éthanol, 55 °C", "élimination", "HBr est éliminé et une double liaison se forme."]];   /* [réactif, produit, conditions (haut), conditions (bas), type, explication] */
    var TYPES = ['oxydoréduction', 'acide-base', 'substitution', 'addition', 'élimination'];
    var box = $(root, '.nt-mol-box'), btns = $(root, '.nt-fam-btns'), msg = $(root, '.nt-msg'), sc = $(root, '.out-score'), next = $(root, '[data-act="next"]');
    var order = [], k = 0, good = 0, done = 0, answered = false, nextLabel = next.innerHTML;
    function arrow(up, dn) {
      return "<svg viewBox='0 0 130 64' width='130' height='64' aria-hidden='true'><text x='65' y='22' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>" + up + "</text>" +
        "<line x1='8' y1='32' x2='118' y2='32' stroke='#475569' stroke-width='1.2'/><polygon points='124,32 114,27 114,37' fill='#475569'/>" +
        "<text x='65' y='50' font-size='12' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>" + dn + "</text></svg>";
    }
    function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    TYPES.forEach(function (ty) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-btn'; b.textContent = ty;
      b.addEventListener('click', function () {
        if (answered) { return; }
        answered = true; done++;
        var q = DATA[order[k]];
        if (ty === q[4]) { good++; b.classList.add('nt-btn-main'); msg.innerHTML = '<span style="color:#16A34A;">Bravo&nbsp;!</span> ' + q[5]; }
        else { b.style.borderColor = '#E11D48'; b.style.color = '#E11D48'; msg.innerHTML = '<span style="color:#E11D48;">Non</span>&nbsp;: c\u2019est une réaction <b>' + ({ 'oxydoréduction': 'd\u2019oxydoréduction', 'acide-base': 'acide-base', 'substitution': 'de substitution', 'addition': 'd\u2019addition', 'élimination': 'd\u2019élimination' })[q[4]] + '</b>. ' + q[5]; }
        sc.textContent = good + ' / ' + done;
      });
      btns.appendChild(b);
    });
    function show() {
      var q = DATA[order[k]]; answered = false;
      box.innerHTML = '<div class="nt-rxn">' + q[0] + arrow(q[2], q[3]) + q[1] + '</div>';
      msg.textContent = 'De quel type est cette réaction ?';
      Array.prototype.forEach.call(btns.children, function (b) { b.classList.remove('nt-btn-main'); b.style.borderColor = ''; b.style.color = ''; });
    }
    function bilan() {
      var r = good / order.length, t = r === 1 ? 'Parfait&nbsp;!' : (r >= 0.75 ? 'Très bien&nbsp;!' : (r >= 0.5 ? 'C\u2019est un bon début&nbsp;: relisez les cas manqués.' : 'Revoyez le cours, puis recommencez.'));
      box.innerHTML = '<div class="nt-quiz-end"><div class="nt-big">' + good + ' / ' + order.length + '</div><p>' + t + '</p></div>'; btns.style.display = 'none'; msg.textContent = '';
      next.innerHTML = '<i class="fa-solid fa-rotate-left"></i>&nbsp; Recommencer'; next.onclick = function () { next.onclick = null; btns.style.display = ''; good = 0; done = 0; k = 0; sc.textContent = '0 / 0'; next.innerHTML = nextLabel; shuffle(order); show(); };
    }
    next.addEventListener('click', function () {
      if (next.onclick) { return; }
      if (!answered) { msg.textContent = 'Choisissez d\u2019abord un type de réaction.'; return; }
      k++;
      if (k >= order.length) { bilan(); return; }
      if (k === order.length - 1) { next.innerHTML = '<i class="fa-solid fa-flag-checkered"></i>&nbsp; Voir le bilan'; }
      show();
    });
    order = shuffle(DATA.map(function (_, i) { return i; })); show();
  })();
  /* ================= Les quatre étapes : ouvrir le détail d'une étape ================= */
  Array.prototype.forEach.call(document.querySelectorAll('.nt-etape'), function (a) {
    function open() { var d = document.getElementById('etape-' + a.getAttribute('data-etape')); if (!d) { return; } d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    a.addEventListener('click', open);
    a.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  /* ================= Schémas de montage : onglets ================= */
  Array.prototype.forEach.call(document.querySelectorAll('.nt-tabs'), function (tabs) {
    var box = tabs.parentNode, btns = tabs.querySelectorAll('[data-tab]'), figs = box.querySelectorAll('.nt-tab-fig');
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-tab');
        Array.prototype.forEach.call(btns, function (x) { x.classList.toggle('nt-btn-main', x === b); x.setAttribute('aria-selected', x === b); });
        Array.prototype.forEach.call(figs, function (f) { f.hidden = f.getAttribute('data-fig') !== k; });
      });
    });
  });
})();
</script>

<script>
/* ================= Quiz de fin de chapitre (autonome) ================= */
(function () {
  var root = document.getElementById('quiz-final'); if (!root) { return; }
  var Q = [
    [
    "Le chauffage à reflux permet…",
    [
    "d'accélérer la transformation sans perte de matière",
    "d'éliminer le solvant",
    "de purifier le produit",
    "de refroidir le mélange"
    ],
    "Les vapeurs se condensent dans le réfrigérant et retombent dans le ballon."
    ],
    [
    "Pour accélérer une transformation, on peut…",
    [
    "augmenter la température ou utiliser un catalyseur",
    "diminuer la concentration des réactifs",
    "refroidir le milieu",
    "ajouter de l'eau"
    ],
    "Température, concentration et catalyseur sont des facteurs cinétiques."
    ],
    [
    "Pour améliorer le rendement d'une estérification, transformation non totale, on peut…",
    [
    "utiliser un réactif en excès ou éliminer un produit au fur et à mesure",
    "ajouter un catalyseur",
    "augmenter la température",
    "ajouter de l'eau"
    ],
    "On déplace l'équilibre&nbsp;; un catalyseur, lui, ne modifie que la vitesse."
    ],
    [
    "Le rendement d'une synthèse est…",
    [
    "le rapport entre la quantité de produit obtenue et la quantité maximale attendue",
    "la masse de produit obtenue",
    "la durée de la synthèse",
    "toujours égal à 100 %"
    ],
    "$\\eta = \\dfrac{n_\\text{obtenue}}{n_\\text{max}}$."
    ],
    [
    "On peut vérifier la pureté d'un solide obtenu…",
    [
    "en mesurant sa température de fusion au banc Kofler",
    "en le pesant",
    "en mesurant son volume",
    "en le chauffant à reflux"
    ],
    "Une substance pure fond à une température précise, tabulée."
    ],
    [
    "Une réaction de substitution est une réaction au cours de laquelle…",
    [
    "un atome ou un groupe d'atomes est remplacé par un autre",
    "deux molécules s'unissent",
    "une molécule perd de petits groupes d'atomes",
    "une molécule se transforme en sa base conjuguée"
    ],
    "Les autres catégories sont l'addition et l'élimination."
    ],
    [
    "Dans une synthèse multi-étapes, on protège un groupe caractéristique pour…",
    [
    "l'empêcher de réagir lors d'une étape, puis on le déprotège",
    "accélérer la réaction",
    "augmenter le rendement de toutes les étapes",
    "colorer le produit"
    ],
    "Stratégie protection, transformation, déprotection."
    ],
    [
    "Une réaction de polymérisation…",
    [
    "assemble un grand nombre de monomères en une macromolécule",
    "casse un polymère en monomères",
    "forme toujours de l'eau",
    "ne concerne que les molécules naturelles"
    ],
    "Exemple&nbsp;: le polyéthylène, obtenu à partir de l'éthylène."
    ]
    ];   /* [question, [bonne réponse, autres réponses…], explication] */
  function $(s) { return root.querySelector(s); }
  function melange(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function compose(el) { if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([el]).catch(function () {}); } }   /* formules des questions et des réponses */
  var qEl = $('.nt-ql-q'), bx = $('.nt-ql-btns'), msg = $('.nt-msg'), sc = $('.out-score'), next = $('[data-act="next"]'), prog = $('.nt-prog'), num = $('.nt-qnum');
  var lbl = '<i class="fa-solid fa-forward-step"></i>&nbsp; Question suivante', order = [], k = 0, good = 0, answered = false, fini = false, res = [];
  function bilan(r) { return r === 1 ? 'Parfait&nbsp;: tout est juste&nbsp;!' : (r >= 0.75 ? 'Très bien&nbsp;: relisez seulement les points manqués.' : (r >= 0.5 ? 'C\u2019est un début&nbsp;: reprenez les parties du cours correspondant aux erreurs.' : 'Relisez le cours, puis recommencez le quiz.')); }
  function progres() { prog.innerHTML = order.map(function (_, i) { return '<i class="' + (res[i] === true ? 'ok' : (res[i] === false ? 'ko' : '')) + (i === k && !fini ? ' cur' : '') + '"></i>'; }).join(''); num.textContent = fini ? 'Bilan' : 'Question ' + (k + 1) + ' sur ' + order.length; }
  function show() {
    answered = false; var q = Q[order[k]], idx = melange(q[1].map(function (_, i) { return i; }));
    qEl.innerHTML = q[0]; msg.textContent = ''; msg.className = 'nt-msg'; bx.innerHTML = '';
    idx.forEach(function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-btn nt-choix'; b.innerHTML = q[1][i];
      b.addEventListener('click', function () {
        if (answered) { return; } answered = true; var ok = i === 0; res[k] = ok; if (ok) { good++; }
        b.classList.add(ok ? 'nt-choix-ok' : 'nt-choix-ko'); if (!ok) { bx.children[idx.indexOf(0)].classList.add('nt-choix-ok'); }
        msg.className = 'nt-msg nt-fb ' + (ok ? 'ok' : 'ko'); msg.innerHTML = (ok ? '<b>Bravo&nbsp;!</b> ' : '<b>Non.</b> ') + q[2]; compose(msg);
        sc.textContent = good + ' / ' + (k + 1); progres();
      });
      bx.appendChild(b);
    });
    compose(qEl); compose(bx);
    next.innerHTML = k === order.length - 1 ? '<i class="fa-solid fa-flag-checkered"></i>&nbsp; Voir le bilan' : lbl; progres();
  }
  function start() { order = melange(Q.map(function (_, i) { return i; })); k = 0; good = 0; fini = false; res = []; bx.hidden = false; sc.textContent = '0 / 0'; show(); }
  next.addEventListener('click', function () {
    if (fini) { start(); return; }
    if (!answered) { msg.className = 'nt-msg'; msg.textContent = 'Choisissez d\u2019abord une réponse.'; return; }
    k++;
    if (k >= order.length) { fini = true; bx.hidden = true; qEl.innerHTML = '<span class="nt-big-score">' + good + ' / ' + order.length + '</span> ' + bilan(good / order.length); msg.textContent = ''; msg.className = 'nt-msg'; next.innerHTML = '<i class="fa-solid fa-rotate-left"></i>&nbsp; Recommencer'; progres(); return; }
    show();
  });
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
</script>
