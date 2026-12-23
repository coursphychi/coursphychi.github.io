+++
title = "Modèles démographiques"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
page_css = "css/premiere-accueil.css"
page_js = ["js/demographie.js"]
+++

<!--
  Chapitre « Modèles démographiques ». La présentation « Croissances exponentielles » est sur presentationssite.github.io/tes/exponentielle.
  Style : static/css/premiere-accueil.css (qui importe terre-accueil.css) : bannière .ter-banner, parties .ter-p1 à .ter-p5, médias .ter-media.
  Graphiques : static/js/demographie.js (données de population et Chart.js).
-->

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<filter id="ter-o1" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o2" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o3" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffd166"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o4" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o5" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter>
</svg>

<script src="https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js"></script>

<div class="ter-accueil prem">

<header class="ter-hero ter-banner ter-banner-court">
<img src="/bandeau-exponentielle.svg" alt="Des points de plus en plus nombreux sous une courbe exponentielle">
<h1>Les modèles démographiques</h1>
<p class="ter-sub">Une population peut-elle croître indéfiniment&nbsp;?</p>
</header>

<section class="ter-part ter-p2">
<h2><span class="num">01</span>Les croissances exponentielles</h2>
<nav class="ter-actions ter-pleine"><a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/tes/exponentielle/"><i class="fas fa-play"></i> Présentation</a></nav>
<h3>En vidéo</h3>
<div class="ter-media">
{{< youtube-plus id="DiMRTyl4538" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<h3>Quand s’inquiéter&nbsp;?</h3>
<figure>
<img src="/expgrowth.png" alt="Dessin : la même courbe exponentielle commentée par la santé publique (« en baisse », « sous contrôle », « croissance exponentielle ! ») et par les scientifiques (« croissance exponentielle » à chaque étape)">
</figure>
<h3>La fortune de l’inventeur du jeu d’échecs</h3>
<p>1 centime sur la première case de l’échiquier, puis le double à chaque case&nbsp;:</p>

{{< runpython lang="python" mode="toggle" >}}
somme = 0.01
nb_pieces = 1
for i in range(2,65):
    nb_pieces *= 2
    somme += nb_pieces*0.01
    print(f"À la case {i}, on possède {somme:_.2f} €")
{{< /runpython >}}

<h3>Question bonus</h3>
<p>Pourquoi la longueur des cordes d’un piano suit-elle une progression géométrique, comme dans le dessin ci-dessous (réinvestissement du programme de 1ES)&nbsp;? Quelle est la raison de la suite&nbsp;?</p>
<figure class="ter-nofr" style="max-width:300px">
<img src="/pianoexp2.png" alt="Piano à queue vu de dessus : la longueur des cordes dessine une courbe exponentielle">
</figure>
</section>

<section class="ter-part ter-p1">
<h2><span class="num">02</span>La croissance démographique</h2>
<h3>Le modèle de Malthus</h3>
<p>Selon <b>Malthus</b> (<i>Essai sur le principe de population</i>, 1798), en l’absence de limitation par la quantité de ressources disponibles, toute population croîtrait selon une <b>progression géométrique</b>. Et c’est bien ce que l’on observe un peu partout dans le monde aux 19<sup>e</sup> et 20<sup>e</sup> siècles.</p>
<p>Malthus prévoyait par ailleurs que les moyens de subsistance ne pouvaient croître que de manière <b>arithmétique</b>, rendant inéluctable le croisement entre ces deux croissances (population et ressources). L’économiste britannique prophétisait alors une paupérisation générale des populations si aucune politique de restriction des naissances n’était appliquée.</p>
<h3>Une prédiction démentie</h3>
<p>Ces idées ont eu un fort retentissement et sont parfois encore présentées comme du bon sens aujourd’hui, bien que la réalité ait violemment battu en brèche le pronostic pessimiste de Malthus&nbsp;:</p>
<ul>
<li><b>1960</b>&nbsp;: 3 milliards d’habitants, 2 milliards souffrant de malnutrition (soit 66&nbsp;%)</li>
<li><b>2000</b>&nbsp;: 6 milliards d’habitants, 800 millions souffrant de malnutrition (soit 13,3&nbsp;%)</li>
</ul>
<p class="ter-note"><i class="fas fa-seedling"></i> Est-ce que cela nous assure pour autant que les ressources resteront suffisantes à l’avenir&nbsp;? Réchauffement climatique, pollution, appauvrissement génétique des cultures, etc., peuvent malheureusement rebattre les cartes.</p>
<h3>La fin de l’exponentielle</h3>
<p>L’évolution des populations humaines au 21<sup>e</sup> siècle vient elle aussi contredire Malthus, puisqu’on observe partout un <b>décrochage</b> par rapport aux croissances exponentielles du 20<sup>e</sup> siècle, indépendant des moyens de subsistance.</p>
<div class="demo-graphe"><canvas id="graphe-monde" role="img" aria-label="Évolution de la population mondiale"></canvas></div>
<p class="demo-choix"><button type="button" data-demo="-10000" aria-pressed="false">depuis −10 000</button><button type="button" data-demo="0" aria-pressed="false">depuis l’an 0</button><button type="button" data-demo="1700" class="on" aria-pressed="true">depuis 1700</button><button type="button" data-demo="1950" aria-pressed="false">depuis 1950</button></p>
<div class="demo-graphe"><canvas id="graphe-continents" role="img" aria-label="Population par continent de 1500 à 2100"></canvas></div>
</section>

<section class="ter-part ter-p5">
<h2><span class="num">03</span>Et demain ?</h2>
<p><a href="https://ourworldindata.org/world-population-growth-past-future">Petit article en anglais</a> qui décrit l’évolution de la population mondiale de 1700 à aujourd’hui, puis jusqu’à la fin du siècle grâce aux prédictions de l’ONU.</p>
<figure>
<img src="/datapopfutur.png" alt="Population mondiale et taux de croissance annuel de 1700 à 2100 (Our World in Data)">
</figure>
<ul class="ter-docs" style="margin-bottom:22px">
<li><a href="https://colab.research.google.com/drive/1Yr7roqIeHO5NIdHjDhFUMbfi-CM1mFEq?usp=sharing"><i class="fas fa-code"></i><span>Correction (notebook Python)</span></a></li>
<li><a href="https://culturemath.ens.fr/thematiques/lycee/comment-construire-un-modele-logistique"><i class="fas fa-chart-line"></i><span>Pour les matheux curieux&nbsp;: les modèles logistiques (CultureMath)</span></a></li>
</ul>
<figure style="max-width:500px">
<img src="/sabliertemps.png" alt="Sablier : les humains vivants aujourd’hui et ceux qui ont vécu avant nous (Our World in Data)">
</figure>
<h3>À écouter, à regarder</h3>
<iframe class="demo-radio" src="https://embed.radiofrance.fr/franceculture/diffusion/b6e0bae4-bf5c-4e46-a1b8-e9c9dcd611ad" title="Émission de France Culture" loading="lazy"></iframe>
<div class="ter-media">
{{< youtube-plus id="LBudghsdByQ" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<div class="ter-media">
{{< youtube-plus id="r6sa_fWQB_4" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
</section>

<section class="ter-part ter-p4">
<h2><span class="num">04</span>Activités</h2>
<div class="demo-act">
<div>
<h3>Maths et croissance</h3>
<ul class="ter-docs">
<li><a href="/actdemo1.pdf"><i class="fas fa-file-pdf"></i><span>Activité</span></a></li>
<li><a href="https://www.geogebra.org/m/uetyvjer"><i class="fas fa-sliders-h"></i><span>Appliquette GeoGebra</span></a></li>
</ul>
</div>
<div>
<h3>Modèle de Malthus</h3>
<ul class="ter-docs">
<li><a href="/actdemo2.pdf"><i class="fas fa-file-pdf"></i><span>Activité</span></a></li>
<li><a href="https://www.geogebra.org/m/bhuustyj"><i class="fas fa-sliders-h"></i><span>Appliquette GeoGebra</span></a></li>
</ul>
</div>
<div>
<h3>Japon</h3>
<ul class="ter-docs">
<li><a href="/actdemo3.pdf"><i class="fas fa-file-pdf"></i><span>Activité</span></a></li>
<li><a href="https://www.geogebra.org/m/vyyahdpq"><i class="fas fa-sliders-h"></i><span>Appliquette GeoGebra 1</span></a></li>
<li><a href="https://www.geogebra.org/m/tf3qeh4z"><i class="fas fa-sliders-h"></i><span>Appliquette GeoGebra 2</span></a></li>
<li><a href="https://www.geogebra.org/m/eean6ute"><i class="fas fa-sliders-h"></i><span>Appliquette GeoGebra 3</span></a></li>
</ul>
</div>
</div>
</section>

</div>
