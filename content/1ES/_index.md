+++
title = "1ES"
date = 2021-03-06T14:20:50+01:00
weight = 4
chapter = false
page_css = "css/premiere-accueil.css"
+++

<!--
  Page d'accueil de la classe de première (enseignement scientifique).
  Style : static/css/premiere-accueil.css (qui importe terre-accueil.css), chargé uniquement sur cette page (page_css)
  et limité au conteneur .ter-accueil.prem. Une carte par chapitre : couleur d'ambiance .ter-p1 à .ter-p5.
-->

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<filter id="ter-o1" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o2" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o3" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffd166"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o4" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o5" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter>
</svg>

<div class="ter-accueil prem">

<header class="ter-hero ter-banner">
<img src="/galspir.jpg" alt="Galaxie spirale vue par le télescope spatial James Webb">
<h1>Enseignement scientifique de première</h1>
<p class="ter-sub">Des étoiles aux notes de musique : quatre thèmes du programme</p>
<nav class="ter-actions">
<a class="ter-btn ter-btn-main" href="https://www.education.gouv.fr/sites/default/files/ensel806_annexe.pdf"><i class="fas fa-file-pdf"></i> Programme officiel</a>
</nav>
</header>

<div class="ter-grid">

<section class="ter-part ter-p4">
<i class="fas fa-atom ter-ico"></i>
<h2><span class="num">01</span><a href="./matiere/">La matière</a></h2>
<p class="ter-lead">Une longue histoire de la matière</p>
<ul class="ter-sommaire">
<li>Abondance et origine des éléments</li>
<li>Radioactivité</li>
<li>Cristaux</li>
</ul>
<nav class="ter-actions"><a class="ter-btn" href="./matiere/"><i class="fas fa-book-open"></i> Ouvrir le chapitre</a></nav>
</section>

<section class="ter-part ter-p3">
<i class="fas fa-sun ter-ico"></i>
<h2><span class="num">02</span><a href="./soleil/">Le Soleil</a></h2>
<p class="ter-lead">Notre source d'énergie</p>
<ul class="ter-sommaire">
<li>Rayonnement solaire</li>
<li>Bilan radiatif terrestre</li>
<li>Documents</li>
</ul>
<nav class="ter-actions"><a class="ter-btn" href="./soleil/"><i class="fas fa-book-open"></i> Ouvrir le chapitre</a></nav>
</section>

<section class="ter-part ter-p1">
<i class="fas fa-globe-europe ter-ico"></i>
<h2><span class="num">03</span><a href="./terre/">La Terre</a></h2>
<p class="ter-lead">Un astre singulier</p>
<ul class="ter-sommaire">
<li>Forme de la Terre</li>
<li>Copernic et la parallaxe</li>
<li>Distances dans le système solaire</li>
<li>Lune</li>
</ul>
<nav class="ter-actions"><a class="ter-btn" href="./terre/"><i class="fas fa-book-open"></i> Ouvrir le chapitre</a></nav>
</section>

<section class="ter-part ter-p5">
<i class="fas fa-music ter-ico"></i>
<h2><span class="num">04</span><a href="./son/">Son et musique</a></h2>
<p class="ter-lead">Un son, une information à coder</p>
<ul class="ter-sommaire">
<li>Phénomène vibratoire</li>
<li>Gammes et consonance</li>
<li>Numérisation</li>
</ul>
<nav class="ter-actions"><a class="ter-btn" href="./son/"><i class="fas fa-book-open"></i> Ouvrir le chapitre</a></nav>
</section>

</div>

</div>
