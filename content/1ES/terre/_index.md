+++
title = "La Terre"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
page_css = "css/terre-accueil.css"
page_js = ["js/terre-nasa.js"]
+++

<!--
  Page d'accueil du chapitre « La Terre », sur le modèle de la présentation (presentationssite.github.io/1es/terre1).
  Style : static/css/terre-accueil.css, chargé uniquement sur les pages qui déclarent page_css (et limité aux éléments
  situés sous le conteneur .ter-accueil). Modèle 3D de l'en-tête : intégration NASA, fondu dans le fond (voir .ter-nasa dans la feuille de style).
-->

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<filter id="ter-o1" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o2" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o3" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffd166"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o4" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o5" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter>
</svg>

<div class="ter-accueil">

<header class="ter-hero ter-hero-nasa">
<div class="ter-hero-txt">
<h1>La Terre, un astre singulier</h1>
<p class="ter-sub">Forme et taille de la Terre, repérage, cartes, puis la Terre dans l'univers</p>
<nav class="ter-actions">
<a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/1es/terre1/"><i class="fas fa-play"></i> Présentation<small>« Forme de la Terre » : animations interactives et QCM</small></a>
</nav>
</div>
<div class="ter-nasa"><iframe src="https://solarsystem.nasa.gov/gltf_embed/2392" frameborder="0" scrolling="no" allowfullscreen title="Modèle 3D de la Terre (NASA) : on peut le faire tourner et zoomer"></iframe></div>
</header>


<section class="ter-part ter-p1">
<h2><span class="num">01</span><a href="./terre1/">Forme de la Terre</a></h2>
<ul class="ter-sommaire">
<li>Horizon</li>
<li>Ératosthène</li>
<li>Histoire du mètre</li>
<li>Se déplacer sur une sphère</li>
<li>Représenter une sphère sur un plan</li>
</ul>
<nav class="ter-actions" style="margin-top:18px;align-items:flex-start">
<a class="ter-btn" href="./terre1/"><i class="fas fa-book-open"></i> Ouvrir le chapitre</a>
</nav>
</section>

<section class="ter-part ter-p2">
<h2><span class="num">02</span><a href="./terre2/">La Terre dans l'univers</a></h2>
<ul class="ter-sommaire">
<li>Copernic</li>
<li>Parallaxe</li>
<li>Mouvements de la Terre</li>
<li>Lune</li>
</ul>
<nav class="ter-actions" style="margin-top:18px;align-items:flex-start">
<a class="ter-btn" href="./terre2/"><i class="fas fa-book-open"></i> Ouvrir le chapitre</a>
</nav>
</section>

</div>
