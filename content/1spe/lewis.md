---
title: "Lewis"
date: 2021-03-06T14:23:56+01:00
weight : 5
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
/* 1. Rétablir la déclaration que votre reset a écrasée */
details > summary:first-of-type {
  display: list-item;     /* remet le triangle + l’accessibilité */
  cursor: pointer;        /* optionnel : feedback visuel */
}

/* 2. Si vous aviez aussi supprimé le list-style */
details > summary:first-of-type {
  list-style: disclosure-closed inside;
}
details[open] > summary:first-of-type {
  list-style-type: disclosure-open;
}
</style>

# De la structure à la polarité d'une entité


<div class="ch">
<ul class="ch-acces">
<li><a class="a-pres" href="https://presentationssite.github.io/1spe/lewis"><i class="fas fa-person-chalkboard"></i>Présentation</a></li>
</ul>
</div>


<div class="ch">
<a class="ch-carte" href="/cm-lewis1spe.pdf"><img src="/cm-lewis1spe.png" alt="Carte mentale du chapitre"></a>
</div>


{{%notice type="def" title="Schéma de Lewis d’une entité chimique" round="true"%}}
Modèle de représentation de la structure électronique de valence d’entités au moyen de lettres (symbole des éléments chimiques), traits (doublets liants et doublets non liants), lacunes électroniques et charges formelles.<br><br>
<b>Charge formelle</b><br>
Charge portée par un atome après partage équitable de chaque doublet liant, la charge formelle étant obtenue par comparaison entre le nombre d’électrons de valence à l’état fondamental et celui obtenu après partage.<br><br>
<b>Lacune électronique</b><br>
Symbole signalant le défaut d’un doublet, liant ou non liant, par rapport à la structure électronique de l’atome de gaz noble qui suit l’élément dans le tableau périodique. La présence d’une lacune électronique est un signe de grande réactivité pour l’entité.
{{%/notice%}}

> Exemple :<br>
L’atome de bore présente une lacune électronique dans la molécule de formule $\ce{BH3}$ (il y est entouré de 3 doublets contre 4 pour l’atome de néon), mais pas dans l’ion de formule $\ce{BH4-}$. Le bore porte une charge formelle négative dans le second édifice car il est entouré de 4 électrons après partage alors que l’atome de bore n’a que 3 électrons de valence à l’état isolé.


{{%notice type="def" title="Caractère polaire d’une liaison covalente" round="true"%}}
Une liaison est dite polarisée lorsque les atomes liés ont des électronégativités différentes. La probabilité de présence des électrons du doublet liant tend alors à être supérieure dans le voisinage de l’atome le plus électronégatif. Cette situation peut être représentée par l’intermédiaire de charges partielles, notées δ+ et δ-, ou par le tracé d’un vecteur moment dipolaire.
{{%/notice%}}

> Exemple :<br>
La liaison $\ce{O-H}$ dans une molécule est polarisée, l’électronégativité de l’oxygène étant supérieure à celle de l’hydrogène. Les atomes d’hydrogène d’une molécule d’eau sont porteurs d’une charge partielle positive δ+ et l’oxygène d’une charge partielle 2δ-.

{{%notice type="def" title="Polarité d’une entité polyatomique" round="true"%}}
Une entité polyatomique est dite polaire si le barycentre des charges positives et celui des charges négatives ne sont pas confondus. Cette situation se rencontre lorsque l’édifice présente des liaisons polaires et que les moments dipolaires de ces liaisons ne s’annulent pas. La reconnaissance d’une entité polaire nécessite par conséquent la connaissance de la géométrie de l’entité.
{{%/notice%}}

> Exemple :<br>
Parmi les entités à deux liaisons covalentes, la molécule d’eau $\ce{H2O}$ est une entité polaire, mais pas celle de dioxyde de carbone $\ce{CO2}$. Parmi celles à 3 liaisons covalentes, la molécule d’ammoniac $\ce{NH3}$ est polaire, mais pas celle de borane $\ce{BH3}$.


{{<youtube yRIVOV0OIhU>}}

<div class="ch">
<h2 class="ch-titre">Documents</h2>
<div class="ch-docs">
<div class="ch-cat k-rappel"><p class="ch-lab"><i class="fas fa-rotate-left"></i>Rappels</p><ul class="ch-items">
<li><a href="../../2nde/lewis">Cours de seconde sur la configuration électronique</a></li>
</ul></div>
<div class="ch-cat k-act"><p class="ch-lab"><i class="fas fa-lightbulb"></i>Activités</p><ul class="ch-items">
<li><a href="/act-gels.pdf">Hydrogels</a></li>
<li><a href="/act-beer2.pdf">Tabagisme passif</a><span class="note">qu. 3</span></li>
</ul></div>
<div class="ch-cat k-sim"><p class="ch-lab"><i class="fas fa-sliders"></i>Interactivité</p><ul class="ch-items">
<li><a href="https://phet.colorado.edu/sims/html/molecule-shapes/latest/molecule-shapes_fr.html">Géométrie des molécules</a></li>
<li><a href="https://molview.org/?cid=2519">Représentation 3D de molécules</a></li>
</ul></div>
<div class="ch-cat k-tp"><p class="ch-lab"><i class="fas fa-flask"></i>TP</p><ul class="ch-items">
<li><a href="/tp-lewis.pdf">Utilisation d'un logiciel de représentation 3D</a></li>
</ul></div>
</div>
</div>

<br>

<br>

<details>
<summary  style="text-align:center;font-size:1.1rem;"><a>Deux autres vidéos pour aller plus loin&nbsp;:</a></summary>
<br>
<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube M--6_0F62pQ>}}
</div>
<br>
<div style="position:relative; width:800px; max-width: 100%; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
{{<youtube kgGq8xXJdIk>}}
</div>
</details>

