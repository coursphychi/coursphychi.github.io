+++
title = "Son et musique"
date = 2021-03-06T14:20:50+01:00
weight = 5
chapter = false
page_css = "css/premiere-accueil.css"
page_js = ["js/quintes.js"]
+++

<!--
  Chapitre « Son et musique » : très réduit. Le contenu est dans la présentation (presentationssite.github.io/1es/son).
  Style : static/css/premiere-accueil.css (qui importe terre-accueil.css) : bannière .ter-banner, parties .ter-p1 à .ter-p5, médias .ter-media.
-->

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<filter id="ter-o1" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o2" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o3" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffd166"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o4" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o5" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter>
</svg>

<div class="ter-accueil prem">

<header class="ter-hero ter-banner ter-banner-court">
<img src="/gifdiapason.gif" alt="Ondes sonores émises par un diapason">
<h1>Son et musique</h1>
<p class="ter-sub">Qu'est-ce qui rend un son musical ?</p>
</header>

<nav class="ter-actions ter-pleine"><a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/1es/son/"><i class="fas fa-play"></i> Présentation</a></nav>
<ul class="ter-docs" style="--p:#5cc8ff;margin-bottom:8px">
<li><a href="/actcorde.pdf"><i class="fas fa-file-pdf"></i><span>Activité corde : longueur, tension et masse linéique</span></a></li>
</ul>

<section class="ter-part ter-p1">
<h2><span class="num">01</span>Décomposition en sinusoïdes</h2>
<p>Tout son musical est périodique, et tout signal périodique est une somme de sinusoïdes&nbsp;:</p>
<div class="ter-media">
{{< youtube-plus id="UrBZsUBibtk" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
</section>

<section class="ter-part ter-p5">
<h2>Pour aller plus loin</h2>
<h3>Le cycle des quintes</h3>
<p>Comment construire des notes à partir d'une seule&nbsp;? On monte d'une <b>quinte</b> (fréquence × 3/2), on ramène la note dans l'octave (÷ 2 si besoin), et on recommence.</p>
<p>Les deux cercles montrent <b>les mêmes notes</b>, rangées différemment. Sur le <b>cercle des quintes</b>, deux notes voisines sont séparées d'une <b>quinte</b>&nbsp;: elles s'accordent bien, mais sont éloignées en hauteur. Sur le <b>cercle des hauteurs</b>, elles sont <b>proches à l'oreille</b>.</p>
<div id="quintes"></div>
<h3>Comprendre les gammes</h3>
<p>Vidéo de David Louapre (ScienceEtonnante)&nbsp;:</p>
<div class="ter-media">
{{< youtube-plus id="cTYvCpLRwao" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<h3>La gamme pentatonique est-elle universelle&nbsp;?</h3>
<p>Bobby McFerrin et le public du World Science Festival (2009)&nbsp;:</p>
<div class="ter-media">
{{< youtube-plus id="ne6tB2KiZuk" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<p class="ter-note"><i class="fas fa-globe"></i> La gamme pentatonique est très répandue (musiques chinoises, celtiques, africaines, andines…), mais elle n'est pas pour autant <b>universelle</b>&nbsp;: elle ne figure pas parmi les régularités statistiques communes à toutes les musiques mises en évidence par Savage et al. (<i>PNAS</i>, 2015). Le public de McFerrin la complète sans effort parce qu'il l'a déjà entendue souvent.</p>
</section>

</div>
