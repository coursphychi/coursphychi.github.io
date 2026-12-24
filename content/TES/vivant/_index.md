+++
title = "Une histoire du vivant"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
page_css = "css/vivant-accueil.css"
page_js = ["js/vivant-accueil.js", "js/bayes-hero.js", "js/menu-page.js"]
+++

<!-- Accueil du thème : un arbre, trois chapitres. Style : static/css/vivant-accueil.css · arbre, courbe, HAL : static/js/vivant-accueil.js · jetons : static/js/bayes-hero.js -->

<div class="viv">

<header>
<h1>Une histoire du vivant</h1>
<p>Des populations, des cerveaux et des machines</p>
<canvas id="viv-arbre" width="1060" height="262" role="img" aria-label="Un arbre du vivant dont les trois branches mènent aux trois chapitres"></canvas>
</header>

<div class="viv-trois">

<section class="viv-carte viv-demo">
<div class="viv-img"><canvas id="viv-courbe" width="340" height="176" role="img" aria-label="La population mondiale de 1700 à 2100"></canvas></div>
<h2><a href="./demographie/">Les modèles démographiques</a></h2>
<ul>
<li>Croissances exponentielles</li>
<li>Le modèle de Malthus</li>
<li>Stagnation et décroissance</li>
</ul>
<span class="go">Ouvrir le chapitre</span>
</section>

<section class="viv-carte viv-ia">
<div class="viv-img"><button type="button" class="viv-hal" id="viv-hal" aria-label="Écouter HAL"></button></div>
<h2><a href="./ia/">Intelligence artificielle</a></h2>
<ul>
<li>Biais cognitifs</li>
<li>Histoire de l’IA</li>
<li>Apprentissage machine</li>
<li>IA et éthique</li>
</ul>
<span class="go">Ouvrir le chapitre</span>
</section>

<section class="viv-carte viv-bayes">
<div class="viv-img"><canvas id="viv-jetons" width="352" height="182" role="img" aria-label="Des jetons rouges et bleus qui se retournent"></canvas></div>
<h2><a href="./bayes/">Inférences bayésiennes</a></h2>
<ul>
<li>Déduire, induire</li>
<li>Théorème de Bayes</li>
<li>Paradoxes</li>
<li>Aide au diagnostic médical</li>
</ul>
<span class="go">Ouvrir le chapitre</span>
</section>

</div>

<audio id="viv-son" src="/cantdo.mp3" preload="none"></audio>

</div>
