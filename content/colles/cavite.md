+++
title = "Deux plans puis un troisième"
date = 2021-03-06T14:23:56+01:00
weight = 1
draft = false
hidden = true
page_css = "css/simulation.css"
page_js = "js/cavite.js"
+++

<div class="aq t-em cv" id="cavite">
<header class="cv-tete"><h1>Deux plans puis un troisième</h1><a href="/colles/fiche-cavites/#S2">Énoncé et correction</a></header>

<div class="cv-etapes" role="group" aria-label="Parois">
<button type="button" data-etape="0" aria-pressed="true"><b>1</b>Deux plans</button>
<button type="button" data-etape="1" aria-pressed="false"><b>2</b>Paroi en <i>z</i> = <i>L</i></button>
<button type="button" data-etape="2" aria-pressed="false"><b>3</b>Paroi aussi en <i>z</i> = 0</button>
</div>

<div class="cv-scene">
<canvas class="cv-grand" id="cv-3d" role="img" aria-label="Champ électrique entre les plans, en perspective"></canvas>
<p class="cv-etat"><span class="cv-badge" id="cv-badge"></span><span id="cv-phrase" aria-live="polite"></span></p>
</div>

<div class="cv-reglages">
<label><span>Fréquence <i>f</i><output id="cv-fo"></output></span><input id="cv-f" type="range" min="1" max="6.5" step="0.01" value="3"></label>
<label><span>Écartement <i>a</i><output id="cv-ao"></output></span><input id="cv-a" type="range" min="3" max="12" step="0.1" value="8"></label>
<div class="cv-choix" role="group" aria-label="Indice n"><span>Indice <i>n</i></span><button type="button" data-n="1" aria-pressed="true">1</button><button type="button" data-n="2" aria-pressed="false">2</button><button type="button" data-n="3" aria-pressed="false">3</button></div>
<div class="cv-choix" id="cv-ondes" role="group" aria-label="Onde affichée"><span>Onde</span><button type="button" data-onde="inc" aria-pressed="false">incidente</button><button type="button" data-onde="ref" aria-pressed="false">réfléchie</button><button type="button" data-onde="tot" aria-pressed="true">somme</button></div>
<div class="cv-choix" id="cv-modes" role="group" aria-label="Fréquences permises"><span>Fréquence permise</span><button type="button" data-mode="-1">précédente</button><button type="button" data-mode="1">suivante</button></div>
<div class="cv-choix"><button type="button" id="cv-B" aria-pressed="true">lignes de <i>B</i></button><button type="button" id="cv-pause">pause</button></div>
</div>

<div class="cv-graphes">
<figure><figcaption>Champ le long de <i>z</i>, sur un ventre du profil en <i>x</i></figcaption><canvas class="cv-petit" id="cv-axe" role="img" aria-label="Champ électrique en fonction de z"></canvas></figure>
<figure><figcaption>Relation de dispersion : glisser le point</figcaption><canvas class="cv-petit cv-tire" id="cv-disp" role="img" aria-label="Fréquence en fonction de k pour n = 1, 2 et 3"></canvas></figure>
</div>
<p class="cv-note"><i>L</i> = 30 cm. Le temps est ralenti dix milliards de fois. La vue se tourne à la souris ou au doigt.</p>
</div>
