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
  Les cartes « Cours » reprennent la couleur et l'image de la page d'accueil de chaque classe.
  Sur téléphone (bandeau latéral masqué, < 47.938em), .niv-full est remplacé par .niv-old : l'ancienne présentation.
  Pas de ligne vide à l'intérieur des blocs HTML.
-->

<div class="niv niv-home">
<div class="niv-full">
<header class="niv-hero">
<div class="niv-hero-img"><img src="/lentgrav.jpg?featherlight=false" alt="Galaxie vue par la tranche"></div>
<div class="niv-hero-body">
<h1>Cours de <span class="nw">physique-chimie</span></h1>
<p class="niv-sub">Cours, activités et entraînements, de la seconde aux classes préparatoires</p>
</div>
</header>
<p class="niv-group-title">Cours</p>
<ul class="niv-levels">
<li><a class="lv-2nde" href="/2nde/"><span class="img"><img src="/accueil2nde.jpg?featherlight=false" alt=""></span><span class="txt"><span class="code">2nde</span><span class="lib">Physique-chimie de seconde</span></span></a></li>
<li><a class="lv-1spe" href="/1spe/"><span class="img"><img src="/webbspe.jpg?featherlight=false" alt=""></span><span class="txt"><span class="code">1spé</span><span class="lib">Spécialité de première</span></span></a></li>
<li><a class="lv-tspe" href="/tspe/"><span class="img"><img src="/saturne.jpeg?featherlight=false" alt=""></span><span class="txt"><span class="code">Tspé</span><span class="lib">Spécialité de terminale</span></span></a></li>
<li><a class="lv-sti" href="/tsti2d/"><span class="img"><img src="/turbine.png?featherlight=false" alt=""></span><span class="txt"><span class="code">TSTI2D</span><span class="lib">Physique-chimie de terminale STI2D</span></span></a></li>
<li><a class="lv-1es" href="/1es/"><span class="img"><img src="/galspir.jpg?featherlight=false" alt=""></span><span class="txt"><span class="code">1ES</span><span class="lib">Enseignement scientifique de première</span></span></a></li>
<li><a class="lv-tes" href="/tes/"><span class="img"><img src="/prestes.png?featherlight=false" alt=""></span><span class="txt"><span class="code">TES</span><span class="lib">Enseignement scientifique de terminale</span></span></a></li>
</ul>
<p class="niv-group-title">Outils</p>
<a class="niv-labo" href="/outils.html"><span class="ico"><i class="fas fa-flask-vial"></i></span><span class="txt"><b>Labo</b><span class="d">Outils d'acquisition, de mesure et de traitement de données</span></span></a>
<p class="niv-icons">
<a href="/minuteur.html" aria-label="Minuteur" title="Minuteur"><i class="fas fa-stopwatch" aria-hidden="true"></i></a>
<a href="/2nde/entrainement/" aria-label="Entraînement" title="Entraînement"><i class="fas fa-gears" aria-hidden="true"></i></a>
</p>
<p class="niv-group-title">En plus</p>
<ul class="niv-tiles">
<li><a href="/colles/"><i class="fas fa-chalkboard-user ico" style="--t:#8fb8ff"></i><span><b>Colles</b><span class="d">Classes préparatoires : fiches et sujets</span></span></a></li>
<li><a href="https://sciencesilencieuse.github.io"><i class="fas fa-infinity ico"></i><span><b>More<i class="fas fa-arrow-up-right-from-square ext"></i></b><span class="d">Logique, informatique, maths, physique</span></span></a></li>
</ul>
<p class="niv-contact">Pour toute question : <a class="email-link" href="mailto:"></a></p>
</div>
<div class="niv-old">
<h1>Cours de physique-chimie</h1>
<img src="/lentgrav.jpg?featherlight=false" alt="Galaxie vue par la tranche">
<table>
<tr><td><a href="/2nde/">2NDE</a></td><td><a href="/1spe/">1SPÉ</a></td><td><a href="/tspe/">TSPÉ</a></td></tr>
<tr><td><a href="/tsti2d/">TSTI2D</a></td><td><a href="/1es/">1ES</a></td><td><a href="/tes/">TES</a></td></tr>
<tr><td><a href="/colles/">Colles</a></td><td><a href="/outils.html">LABO</a></td><td><a href="https://sciencesilencieuse.github.io">MORE</a></td></tr>
</table>
<p class="niv-old-icons"><a href="/minuteur.html" aria-label="Minuteur"><i class="fas fa-stopwatch" aria-hidden="true"></i></a><a href="/2nde/entrainement/" aria-label="Entraînement"><i class="fas fa-gears" aria-hidden="true"></i></a></p>
<p class="niv-old-contact">Pour toute question : <a class="email-link" href="mailto:"></a></p>
</div>
</div>

<script>
  (function () {
    var email = "cordier.sc.phy" + "@" + "gmail" + "." + "com";
    document.querySelectorAll(".email-link").forEach(function (link) {
      link.href = "mailto:" + email;
      link.textContent = email;
    });
  })();
</script>
