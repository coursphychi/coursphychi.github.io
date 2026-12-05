+++
title = "Forme de la Terre"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
page_css = "css/terre-accueil.css"
page_js = ["js/terre-geo.js", "js/terre-earth.js", "js/terre-hero.js"]
+++

<!--
  Chapitre « Forme de la Terre », sur le modèle de la présentation (presentationssite.github.io/1es/terre1).
  Style : static/css/terre-accueil.css (chargé uniquement sur les pages qui déclarent page_css).
-->

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<filter id="ter-o1" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#5cc8ff"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o2" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffb36b"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o3" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#ffd166"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o4" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#6fe3a0"/><feComposite in2="ring" operator="in"/></filter>
<filter id="ter-o5" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="1.3" result="d"/><feMorphology in="SourceAlpha" operator="erode" radius="1.3" result="e"/><feComposite in="d" in2="e" operator="out" result="ring"/><feFlood flood-color="#b69cff"/><feComposite in2="ring" operator="in"/></filter>
</svg>

<div class="ter-accueil">

<header class="ter-hero ter-hero-s">
<div class="ter-globe"></div>
<h1>Forme de la Terre</h1>
<p class="ter-sub">Horizon, Ératosthène, mètre, plus court chemin et cartes</p>
<nav class="ter-actions">
<a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/1es/terre1/"><i class="fas fa-play"></i> Présentation<small>animations interactives et QCM</small></a>
</nav>
</header>

<section class="ter-part ter-p1" style="--p:#8fd3ff;--p2:#c3b5ff">
<h2>Une vidéo à décortiquer</h2>
<div class="ter-media">
<video controls preload="metadata" poster="/tiktokplatiste-poster.jpg" style="max-width:320px;margin:0 auto">
  <source src="/tiktokplatiste.mp4" type="video/mp4">
</video>
</div>
<p>L'auteur de cette vidéo a le mérite d'appliquer en partie une démarche scientifique car c'est dans l'essence même de la science que d'essayer de détruire une théorie par la démonstration de son inconsistance à l'aide d'expériences. On verra cependant que les expériences rapportées sont assez loin de remettre en question la sphéricité de la Terre 🌍... Elles vont malgré tout nous permettre de réfléchir à des points intéressants comme la distance de l'horizon, le calcul d'Ératosthène ou encore le chemin le plus court entre deux points sur une sphère.</p>
<p>C'est quand même dommage que l'école n'ait pas su apporter des réponses aux étonnements de l'auteur (comme la notion de perspective pour expliquer l'apparent non parallélisme des rayons solaires ou la notion d'inertie pour le rassurer quant à la vitesse du sol terrestre à l'équateur).</p>
</section>

<section class="ter-part ter-p1">
<h2><span class="num">01</span>Une sphère</h2>
<figure>
<img src="/eolienneshoriz.png" alt="Éoliennes en mer dont seule la partie haute dépasse de l'horizon">
</figure>
<p>Jusqu'où peut-on voir ? Pourquoi peut-on parfois voir plus loin&nbsp;?</p>
<ul class="ter-docs">
<li><a href="/acthorizon.pdf"><i class="fas fa-file-pdf"></i><span>Activité horizon</span></a></li>
</ul>
<div class="ter-media" style="margin-top:22px">
<video controls preload="metadata" poster="/courburetwitter-poster.jpg">
  <source src="/courburetwitter.mp4" type="video/mp4">
</video>
</div>
<p class="ter-note"><i class="fas fa-water"></i> <a href="https://presentationssite.github.io/1es/mirages/">Quelques informations</a> sur les mirages.</p>
<p class="ter-note"><i class="fas fa-moon"></i> Une des preuves de la rotondité rapportée par Aristote, l'ombre de la Terre pendant une éclipse de Lune, est bien illustrée sur la superposition de photos ci-dessous (le contraste et la luminosité ont été boostés sur l'image centrale).</p>
<figure>
<img src="/photeclipse.png" alt="Photo composite de l'éclipse lunaire du 8 novembre 2022">
<figcaption>Photo composite de l'éclipse lunaire de 8 novembre 2022 (Andrew McCarthy).</figcaption>
</figure>
<p>Si cette preuve est compatible avec une Terre ronde mais plate, les deux autres (disparition derrière l'horizon et changement de l'élévation des étoiles en fonction de la latitude) imposent la sphéricité.</p>
</section>

<section class="ter-part ter-p2">
<h2><span class="num">02</span>Ératosthène</h2>
<p>Comment un savant de la Grèce Antique a-t-il réussi à déterminer la taille de la Terre avec un bâton&nbsp;?</p>
<div class="ter-media">
{{< youtube-plus id="j-n74K3VaYI" ratio="4x3" width="800" shadow="true" rounded="true" >}}
</div>
<ul class="ter-docs">
<li><a href="/acteratosthene.pdf"><i class="fas fa-file-pdf"></i><span>Activité Ératosthène</span></a></li>
</ul>
<p>Notre ami platiste a raison de dire que le calcul d'Ératosthène ne prouve pas que la Terre est sphérique. Il trouve juste son rayon si elle l'était (et c'est déjà pas mal). Les résultats d'une théorie dépendent complètement du modèle dans lequel la théorie s'inscrit.</p>
<p>À partir des mêmes observations (ombre à Alexandrie mais pas à Syène à midi au solstice d'été) mais des prémisses différentes (un modèle de Terre plate avec un petit Soleil flottant au-dessus), Anaxagore aboutissait ainsi deux siècles avant Ératosthène aux mêmes résultats numériques mais il leur donnait une signification bien différente&nbsp;; le Soleil serait situé, selon lui, à 6500 km de la Terre.</p>
</section>

<section class="ter-part ter-p3">
<h2><span class="num">03</span>Histoire du mètre</h2>
<figure>
<img src="/metremeridien.png" alt="Mesure du méridien terrestre pour définir le mètre">
</figure>
<ul class="ter-docs">
<li><a href="https://www.youtube.com/watch?v=uq5AKUdpsHQ"><i class="fas fa-film"></i><span>Documentaire sur la naissance du mètre pendant la Révolution française</span></a></li>
</ul>
<figure style="margin-top:22px">
<img src="/metreetalon.png" alt="Le mètre étalon">
</figure>
</section>

<section class="ter-part ter-p4">
<h2><span class="num">04</span>Se déplacer sur une sphère</h2>
<p>Quel est le trajet le plus court entre deux points&nbsp;?</p>
<p>Dans un espace plat, c'est la droite. Mais ce n'est plus cas si l'espace est courbe&nbsp;!</p>
<p>On le constate bien dans le cas d'un long trajet en avion&nbsp;:</p>
<ul class="ter-docs">
<li><a href="https://presentationssite.github.io/1es/avion/"><i class="fas fa-plane"></i><span>Trajet Bordeaux-Portland</span></a></li>
</ul>
<div class="ter-media" style="margin-top:22px">
<video controls preload="metadata" poster="/indiatousa-poster.jpg" style="max-width:400px;margin:0 auto">
  <source src="/indiatousa.mp4" type="video/mp4">
</video>
</div>
</section>

<section class="ter-part ter-p5">
<h2><span class="num">05</span>Représenter une sphère sur un plan</h2>
<p>La projection cartographique est un ensemble de techniques géodésiques (« la science qui mesure et représente la surface terrestre ») permettant de représenter une surface non plane (surface de la Terre, d'un autre corps céleste, du ciel, ...) dans son ensemble ou en partie sur la surface plane d'une carte.</p>
<p>L'impossibilité de projeter le globe terrestre sur une surface plane sans distorsion explique que diverses projections aient été inventées, chacune ayant ses avantages.</p>
<p>La projection la plus utilisée est celle de <b>Mercator</b>. Elle a pour avantage d'être conforme, c'est-à-dire qu'elle conserve les angles, ce qui est particulièrement utile aux marins pour calculer un cap. Mais elle déforme les distances et les aires.</p>
<figure>
<img src="/projmercator.png" alt="Projection de Mercator">
</figure>
<div class="ter-media ter-xkcd">
<img src="https://imgs.xkcd.com/comics/greenland_size.png" alt="xkcd : Greenland Size">
</div>
<div class="ter-media">
<img src="https://upload.wikimedia.org/wikipedia/commons/e/ee/Worlds_animate.gif" alt="Animation : la taille des pays selon la latitude">
</div>
<p class="ter-note"><i class="fas fa-map"></i> Les cartes interactives suivantes mettent en lumière ses inconvénients&nbsp;:</p>
<ul>
<li><a href="https://www.partir.com/cartedumonde/appli.html">les aires grandissent lorsqu'on s'éloigne de l'équateur</a></li>
<li><a href="https://www.partir.com/cartedumonde/appli-regle.html">pareil pour les distances</a></li>
<li><a href="https://www.partir.com/cartedumonde/appli-trajet.html">la ligne droite n'est pas le trajet le plus court</a></li>
</ul>
<p>En septembre 2026, le gouvernement français adopte la projection <b>Eckert IV</b> pour exprimer son soutien à la proposition de l'Union Africaine à l'ONU d'utiliser une carte mondiale conservant les aires plutôt que la projection Mercator habituelle (<a href="https://www.diplomatie.gouv.fr/fr/presse-et-ressources/decouvrir-et-informer/actualites/cartographie-pourquoi-depasser-la-projection-de-mercator">source&nbsp;: diplomatie.gouv.fr</a>).</p>
<div class="ter-media ter-xkcd">
<img src="https://upload.wikimedia.org/wikipedia/commons/c/c5/Ecker_IV_projection_SW.jpg" alt="Projection Eckert IV">
</div>
</section>

</div>
