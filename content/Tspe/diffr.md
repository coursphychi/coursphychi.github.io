---
title: "Diffraction et Interférences"
date: 2021-03-06T14:23:56+01:00
weight : 19
draft: false
page_css: "css/chapitre.css"
page_js: "js/titre.js"
---

<style>
ul {
  text-align: left;
}
table {
  border-collapse: collapse;
  border: 0;
}
td, th {
  border-collapse: collapse;
  text-align: center;
  vertical-align: middle;
}
</style>

<h1>Diffraction et interférences</h1>


<div class="ch">
<ul class="ch-acces">
<li><a class="a-pres" href="https://presentationssite.github.io/tspe/diffr"><i class="fas fa-person-chalkboard"></i>Présentation</a></li>
<li><a class="a-cours" href="../cours/diffint"><i class="fas fa-scroll"></i>Cours rédigé</a></li>
</ul>
</div>

<div class="ch">
<a class="ch-carte" href="/cm-diffr.pdf"><img src="/cm-diffr.png" alt="Carte mentale du chapitre"></a>
</div>



<div class="ch">
<h2 class="ch-titre">Documents</h2>
<div class="ch-docs">
<div class="ch-cat k-tp"><p class="ch-lab"><i class="fas fa-flask"></i>TP</p><ul class="ch-items">
<li><a href="/tp-cheveu.pdf">Épaisseur d'un cheveu</a></li>
<li><a href="/tp-irisations.pdf">Irisations</a><a class="ch-sup s-video" href="/interferences_lumiere_blanche.jpg"><i class="fas fa-photo-film"></i>photo</a><a class="ch-sup s-corr" href="/young_lumiere_blanche.png"><i class="fas fa-pen-nib"></i>corrigé</a></li>
</ul></div>
<div class="ch-cat k-act"><p class="ch-lab"><i class="fas fa-lightbulb"></i>Activité</p><ul class="ch-items">
<li><a href="/act-conditinterf.pdf" target="_blank">Conditions d'interférences</a><a class="ch-sup s-video" href="https://presentationssite.github.io/interf.html" target="_blank"><i class="fas fa-video"></i>vidéo</a></li>
<li><a href="/act-rab.pdf" target="_blank">Écouteurs à réduction active de bruit</a><a class="ch-sup s-corr" href="/rabcorr.pdf"><i class="fas fa-pen-nib"></i>corrigé</a><a class="ch-sup s-code" href="../programmes/#somme-de-deux-signaux-sinusoïdaux-déphasés"><i class="fas fa-computer"></i>Python</a></li>
</ul></div>
<div class="ch-cat k-sim"><p class="ch-lab"><i class="fas fa-sliders"></i>Appliquettes</p><ul class="ch-items">
<li><a href="https://phet.colorado.edu/sims/html/wave-interference/latest/wave-interference_all.html?locale=fr" target="_blank">Interférences / diffraction (Colorado)</a></li>
<li><a href="https://www.geogebra.org/m/crmutgye" target="_blank">Interférences et différence de marche (geogebra)</a></li>
</ul></div>
<div class="ch-cat k-exo"><p class="ch-lab"><i class="fas fa-pencil"></i>Exercices</p><ul class="ch-items">
<li><a href="/act-laser.pdf">Le laser comme outil de mesure</a><a class="ch-sup s-corr" href="/correclaser.pdf"><i class="fas fa-pen-nib"></i>corrigé</a></li>
<li><a href="/act-ondesgrav.pdf">Interféromètre gravitationnel</a></li>
<li><a href="/act-konig.pdf">Trombone de Koenig</a></li>
<li><a href="/DS-scarabe.pdf">Couleur des scarabées</a></li>
<li><a href="/act-volcan.pdf">Interférométrie et volcan</a></li>
</ul></div>
<div class="ch-cat k-plus"><p class="ch-lab"><i class="fas fa-book-open"></i>Pour creuser</p><ul class="ch-items">
<li><a href="https://planet-terre.ens-lyon.fr/ressource/interferometrie-radar.xml" target="_blank">Article sur l'interférométrie radar</a></li>
</ul></div>
</div>
<!-- ancienne ligne du tableau :
<tr>
  <th rowspan="1 ">DS</th>
  <td><a href="/ds-interf.pdf"><b>Smartphones</b></a></td>
  </tr>
-->
</div>



## Quiz

{{< quizdown >}}

---
primary_color: steelblue
secondary_color: "#f2f2f2"
text_color: black
shuffle_questions: false

---

## Diffraction

La diffraction consiste en&nbsp;:

- [x] un étalement des directions d'une onde lorsqu'elle rencontre un obstacle ou une ouverture de petite dimension
- [ ] la superposition de deux ondes cohérentes
- [ ] le changement de direction du rayon lumineux lorsqu'il change de milieu
- [ ] l'absorption d'une onde par un milieu


## Largeur d'une fente

Une onde lumineuse de longueur d'onde $λ=\pu{500 nm}$ est diffractée par une fente de très grande longueur. Le premier minimum de diffraction est observé avec un angle $θ=\pu{0,10 rad}$ par rapport à l'axe central. Calculer la largeur de cette fente&nbsp;:

- [x] 5,0 µm
- [ ] 50 nm
- [ ] 5,0 mm
- [ ] 2,0 × 10<sup>5</sup> m

## Interférences constructives

Dans une zone où deux ondes interfèrent de manière constructive&nbsp;:

- [x] l'onde résultante a une amplitude plus élevée qu'une seule onde
- [ ] l'onde résultante a une amplitude plus faible qu'une seule onde
- [ ] l'onde résultante est déviée
- [ ] l'onde résultante est absorbée


## Interférences lumineuses

Pour obtenir des interférences lumineuses&nbsp;:

- [x] les ondes doivent provenir de sources cohérentes
- [ ] les ondes doivent avoir des amplitudes identiques
- [ ] les ondes doivent avoir des fréquences différentes
- [ ] les ondes doivent provenir de sources incohérentes


## Fentes d'Young (1)

Dans l'expérience des fentes d'Young, l'interfrange $i$ varie en fonction de la distance $D$ entre l'écran et les fentes d'Young de la façon suivante&nbsp;:

- [ ] l'interfrange $i$ diminue quand la distance $D$ augmente
- [x] l'interfrange $i$ augmente quand la distance $D$ augmente
- [ ]  l'interfrange $i$ est indépendante de la distance $D$
- [ ] l'interfrange $i$ varie de façon non linéaire avec la distance $D$


## Fentes d'Young (2)

La relation entre l'interfrange $i$, la longueur d'onde $λ$, la distance $D$ entre les fentes et l'écran, et l'écart $b$ entre les fentes dans le dispositif d'Young est donnée par l'une des formules suivantes. En raisonnant sur les unités, indiquer celle qui est correcte.


- [x] $\displaystyle i=\frac{\lambda\!\cdot\! D}{b}$
- [ ] $\displaystyle i=\lambda\!\cdot\! D\!\cdot\! b$
- [ ]  $\displaystyle i=\frac{\lambda\!\cdot\! D}{b^2}$
- [ ] $\displaystyle i=\frac{b}{\lambda\!\cdot\! D}$

{{< /quizdown >}}





