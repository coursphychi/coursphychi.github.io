+++
title = "La matière"
date = 2021-03-06T14:20:50+01:00
weight = 1
chapter = false
page_css = "css/premiere-accueil.css"
+++

<!--
  Chapitre « La matière » (une longue histoire de la matière), sur le modèle de la page « Forme de la Terre ».
  Style : static/css/premiere-accueil.css (qui importe terre-accueil.css) : bannière .ter-banner, parties .ter-p1 à .ter-p5,
  médias .ter-media, documents .ter-docs. Limité au conteneur .ter-accueil.prem (page_css : chargé uniquement sur les pages qui le déclarent).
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
<img src="/jameswebb.png" alt="Les falaises cosmiques de la nébuleuse de la Carène vues par le télescope spatial James Webb">
<h1>Une longue histoire de la matière</h1>
<p class="ter-sub">Origine des éléments, radioactivité et cristaux</p>
</header>

<section class="ter-part ter-p1">
<h2><span class="num">01</span>Abondance et origine des éléments</h2>
<nav class="ter-actions" style="align-items:flex-start;margin:0 0 22px">
<a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/1es/abondance"><i class="fas fa-play"></i> Présentation</a>
</nav>
<ul class="ter-docs">
<li><a href="/act-elements.pdf"><i class="fas fa-file-pdf"></i><span>Graphes d'abondance et classification périodique</span></a></li>
</ul>
<figure class="ter-nofr" style="margin-top:22px">
<img src="/abondances.png" alt="Abondance des éléments chimiques dans l'Univers et sur Terre">
</figure>
<p>Vidéo du journal <i>Le Monde</i> sur la naissance de la théorie de la nucléosynthèse stellaire avec l'article B<sup>2</sup>FH (accent mis sur le rôle de Margaret Burbidge)&nbsp;:</p>
<div class="ter-media">
{{< youtube-plus id="qeXAzNJA-f8" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<p>Vidéo de David Louapre (ScienceEtonnante) sur la fusion et la fission nucléaire&nbsp;:</p>
<div class="ter-media">
{{< youtube-plus id="1MUcizMqVAc" ratio="16x9" width="800" shadow=true rounded=true end="9:45">}}
</div>
</section>

<section class="ter-part ter-p2">
<h2><span class="num">02</span>Radioactivité</h2>
<nav class="ter-actions" style="align-items:flex-start;margin:0 0 22px">
<a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/1es/radioact"><i class="fas fa-play"></i> Présentation</a>
</nav>
<ul class="ter-docs">
<li><a href="/act-dechets.pdf"><i class="fas fa-file-pdf"></i><span>Activité déchets nucléaires</span></a></li>
<li><a href="/act-traceurradio.pdf"><i class="fas fa-file-pdf"></i><span>Activité traceur radioactif</span></a></li>
</ul>
<figure class="ter-nofr" style="margin-top:22px">
<img src="/classifrad-sombre.png" alt="Classification des rayonnements radioactifs">
</figure>
<p>Vidéo de l'<a href="https://www.polytechnique.edu">école polytechnique</a> (l'X) sur l'histoire de la découverte de la radioactivité&nbsp;:</p>
<div class="ter-media">
{{< youtube-plus id="clRcF7emyiM" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<p>Magnifique vidéo du <a href="https://www.cea.fr/Pages/le-cea/acteur-clef-de-la-recherche-technologique.aspx">CEA</a> sur la physique nucléaire&nbsp;: vallée de la stabilité, différents types de radioactivités pour retourner dans la vallée, nucléosynthèse stellaire.</p>
<div class="ter-media">
{{< youtube-plus id="VZHpAwSGYZE" ratio="16x9" width="800" shadow=true rounded=true end="9:30">}}
</div>
<p>Pour les plus curieux&nbsp;: explication intuitive de l'origine de la vallée de la stabilité.</p>
<div class="ter-media">
{{< youtube-plus id="mqgmKzRneic" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<p>Chambre à brouillard permettant de visualiser les rayonnements chargés émis par les désintégrations radioactives&nbsp;:</p>
<div class="ter-media">
{{< youtube-plus id="i15ef618DP0" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<ul class="ter-docs">
<li><a href="https://www.youtube.com/watch?v=1_zwLuNJ5Ck"><i class="fas fa-film"></i><span>Autre vidéo de chambre à brouillard (avec utilisation de sources radioactives)</span></a></li>
</ul>
<figure class="ter-nofr" style="margin-top:22px">
<img src="/geiger.png" alt="Compteur Geiger">
</figure>
<p class="ter-note"><i class="fas fa-volume-up"></i> Bruit d'un <a href="https://fr.wikipedia.org/wiki/Compteur_Geiger">compteur Geiger</a>&nbsp;:</p>
<audio controls style="display:block;width:min(100%,420px);margin:0 auto 22px">
<source src="/geigercounter.mp3" type="audio/mpeg">
</audio>
<ul class="ter-docs">
<li><a href="https://expop.asnr.fr"><i class="fas fa-calculator"></i><span>Estimez votre exposition annuelle à la radioactivité (questionnaire de l'IRSN, institut de radioprotection et de sûreté nucléaire)</span></a></li>
</ul>
<p style="margin-top:22px">Graphique de <a href="https://xkcd.com">XKCD</a> présentant les ordres de grandeur des différents niveaux d'irradiation aux rayonnements ionisants&nbsp;:</p>
<div class="ter-media ter-xkcd">
<img src="https://imgs.xkcd.com/blag/radiation.png" alt="xkcd : Radiation Dose Chart">
</div>
</section>

<section class="ter-part ter-p5">
<h2><span class="num">03</span>Cristaux</h2>
<p>Comment la matière s'organise à l'état solide (si on lui laisse le temps)&nbsp;?</p>
<div class="ter-media">
{{< youtube-plus id="qjNfbIt4Kt0" ratio="16x9" width="800" shadow=true rounded=true >}}
</div>
<ul class="ter-docs">
<li><a href="/actstockh2.pdf"><i class="fas fa-file-pdf"></i><span>Stockage du dihydrogène</span></a><a class="ter-corr" href="/actstockh2corr.pdf"><i class="fas fa-check-circle"></i> correction</a></li>
</ul>
<div class="ter-media" style="margin-top:22px">
<video controls preload="none" poster="/cristalpyrite-poster.jpg" style="max-width:300px;margin:0 auto">
  <source src="https://i.imgur.com/G6pubQ3.mp4" type="video/mp4">
</video>
</div>
</section>

</div>
