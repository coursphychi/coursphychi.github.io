+++
title = "Cours de physique-chimie"
date = 2021-03-06T14:20:50+01:00
weight = 0
chapter = false
disableToc = true
page_css = "css/niveau-accueil.css"
+++

<!--
  Page d'accueil du site. Style : static/css/niveau-accueil.css (chargé uniquement ici via page_css), palette .niv-home.
  Les trois grandes cartes reprennent la couleur et l'image de la page d'accueil de chaque niveau.
  Pas de ligne vide à l'intérieur des blocs HTML.
-->

<div class="niv niv-home">
<header class="niv-hero">
<div class="niv-hero-img"><img src="/lentgrav.jpg?featherlight=false" alt="Galaxie vue par la tranche"></div>
<div class="niv-hero-body">
<h1>Cours de <span class="nw">physique-chimie</span></h1>
<p class="niv-sub">Cours, activités et entraînements, de la seconde aux classes préparatoires</p>
</div>
</header>
<p class="niv-group-title">Lycée général</p>
<ul class="niv-levels">
<li><a class="lv-2nde" href="/2nde/"><span class="img"><img src="/accueil2nde.jpg?featherlight=false" alt=""></span><span class="txt"><span class="code">2nde</span><span class="lib">Physique-chimie de seconde</span></span></a></li>
<li><a class="lv-1spe" href="/1spe/"><span class="img"><img src="/webbspe.jpg?featherlight=false" alt=""></span><span class="txt"><span class="code">1spé</span><span class="lib">Spécialité de première</span></span></a></li>
<li><a class="lv-tspe" href="/tspe/"><span class="img"><img src="/saturne.jpeg?featherlight=false" alt=""></span><span class="txt"><span class="code">Tspé</span><span class="lib">Spécialité de terminale</span></span></a></li>
</ul>
<p class="niv-group-title">Autres enseignements</p>
<ul class="niv-tiles">
<li><a href="/tsti2d/"><i class="fas fa-gear ico" style="--t:#f2a65a"></i><span><b>TSTI2D</b><span class="d">Physique-chimie de terminale STI2D</span></span></a></li>
<li><a href="/1es/"><i class="fas fa-sun ico" style="--t:#ffd166"></i><span><b>1ES</b><span class="d">Enseignement scientifique de première</span></span></a></li>
<li><a href="/tes/"><i class="fas fa-earth-europe ico" style="--t:#6fe3a0"></i><span><b>TES</b><span class="d">Enseignement scientifique de terminale</span></span></a></li>
<li><a href="/colles/"><i class="fas fa-chalkboard-user ico" style="--t:#8fb8ff"></i><span><b>Colles</b><span class="d">Classes préparatoires : fiches et sujets</span></span></a></li>
</ul>
<p class="niv-group-title">Outils</p>
<ul class="niv-tiles">
<li><a href="/outils.html"><i class="fas fa-flask-vial ico"></i><span><b>Labo</b><span class="d">Acquisition, mesure et traitement de données</span></span></a></li>
<li><a href="/2nde/entrainement/"><i class="fas fa-gears ico"></i><span><b>Entraînement</b><span class="d">Automatismes mathématiques</span></span></a></li>
<li><a href="/minuteur.html"><i class="fas fa-stopwatch ico"></i><span><b>Minuteur</b><span class="d">Pour les activités chronométrées</span></span></a></li>
<li><a href="https://sciencesilencieuse.github.io"><i class="fas fa-infinity ico"></i><span><b>More<i class="fas fa-arrow-up-right-from-square ext"></i></b><span class="d">sciencesilencieuse.github.io</span></span></a></li>
</ul>
<p class="niv-contact">Pour toute question : <a id="email-link" href="mailto:"></a></p>
</div>

<script>
  (function () {
    var email = "cordier.sc.phy" + "@" + "gmail" + "." + "com";
    var link = document.getElementById("email-link");
    link.href = "mailto:" + email;
    link.textContent = email;
  })();
</script>
