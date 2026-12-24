+++
title = "Modèles démographiques"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
page_css = "css/premiere-accueil.css"
page_js = ["js/demographie.js", "js/menu-page.js"]
+++

<!--
  Chapitre « Modèles démographiques ». Présentations : presentationssite.github.io/tes/exponentielle et /tes/demographie (activités corrigées).
  Style : static/css/premiere-accueil.css (qui importe terre-accueil.css) : titre sur le fond .demo-hero, parties .ter-p1 à .ter-p5, médias .ter-media.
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

<header class="ter-hero demo-hero">
<h1>Les modèles démographiques</h1>
<p class="ter-sub">Une population peut-elle<br>croître indéfiniment&nbsp;?</p>
</header>

<section class="ter-part ter-p2">
<h2><span class="num">01</span>Les croissances exponentielles</h2>
<nav class="ter-actions ter-pleine"><a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/tes/exponentielle/"><i class="fas fa-play"></i> Présentation</a></nav>
<div class="ter-media">
{{< youtube-plus id="DiMRTyl4538" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<figure>
<img src="/expgrowth.png" alt="Dessin : la même courbe exponentielle commentée par la santé publique (« en baisse », « sous contrôle », « croissance exponentielle ! ») et par les scientifiques (« croissance exponentielle » à chaque étape)">
</figure>
</section>

<section class="ter-part ter-p1">
<h2><span class="num">02</span>La croissance démographique</h2>
<nav class="ter-actions ter-pleine"><a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/tes/demographie/"><i class="fas fa-play"></i> Présentation</a></nav>
<p>En 1798, <b>Malthus</b> annonce l’inévitable&nbsp;: la population double à intervalles réguliers, la nourriture non. Deux siècles plus tard, la population a bien explosé… puis sa croissance a ralenti, partout, sans que la nourriture manque davantage.</p>
<div class="demo-graphe"><canvas id="graphe-monde" role="img" aria-label="Population mondiale : 1 milliard d’habitants vers 1804, 2 en 1927, 4 en 1975, 8 en 2022, maximum prévu de 10,3 milliards vers 2084"></canvas></div>
<p class="demo-choix"><button type="button" data-demo="-10000" aria-pressed="false">depuis −10 000</button><button type="button" data-demo="0" aria-pressed="false">depuis l’an 0</button><button type="button" data-demo="1700" class="on" aria-pressed="true">depuis 1700</button><button type="button" data-demo="1950" aria-pressed="false">depuis 1950</button><button type="button" id="demo-log" class="log" aria-pressed="false">échelle logarithmique</button></p>
<div class="demo-graphe" id="demo-taux"><canvas id="graphe-taux" role="img" aria-label="Taux de croissance annuel de la population mondiale : maximum de 2,3 % en 1963, nul vers 2084 selon les projections"></canvas></div>
<div class="demo-graphe"><canvas id="graphe-continents" role="img" aria-label="Population par continent de 1500 à 2100"></canvas></div>
<p class="demo-src">Avant 1950&nbsp;: estimations HYDE et Gapminder, réunies par <a href="https://ourworldindata.org/population-sources">Our World in Data</a> (très incertaines avant 1700). Depuis 1950&nbsp;: <a href="https://population.un.org/wpp/">ONU, World Population Prospects 2024</a>. En pointillés, les projections&nbsp;; la bande claire a 95&nbsp;% de chances de contenir la valeur réelle.</p>
</section>

<section class="ter-part ter-p5">
<h2><span class="num">03</span>Et demain ?</h2>
<figure style="max-width:500px">
<img src="/sabliertemps.png" alt="Sablier : les humains vivants aujourd’hui et ceux qui ont vécu avant nous (Our World in Data)">
</figure>
<ul class="ter-docs" style="margin-bottom:22px">
<li><a href="https://ourworldindata.org/world-population-growth-past-future"><i class="fas fa-globe-europe"></i><span>Deux siècles de croissance rapide touchent à leur fin (Our World in Data, en anglais)</span></a></li>
<li><a href="https://culturemath.ens.fr/thematiques/lycee/comment-construire-un-modele-logistique"><i class="fas fa-chart-line"></i><span>Pour les matheux curieux&nbsp;: les modèles logistiques (CultureMath)</span></a></li>
</ul>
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
<ul class="ter-docs">
<li><a href="/actdemo1.pdf"><i class="fas fa-file-pdf"></i><span>1. Maths et croissance</span></a><a class="ter-corr" href="https://presentationssite.github.io/tes/demographie/#/1">corrigé animé</a></li>
<li><a href="/actdemo2.pdf"><i class="fas fa-file-pdf"></i><span>2. Le modèle de Malthus</span></a><a class="ter-corr" href="https://presentationssite.github.io/tes/demographie/#/2">corrigé animé</a></li>
<li><a href="/actdemo3.pdf"><i class="fas fa-file-pdf"></i><span>3. Le Japon, au-delà de Malthus</span></a><a class="ter-corr" href="https://presentationssite.github.io/tes/demographie/#/3">corrigé animé</a></li>
</ul>
</section>

</div>
