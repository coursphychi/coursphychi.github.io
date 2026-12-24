+++
title = "Science, climat et société"
date = 2021-03-06T14:20:50+01:00
weight = 1
chapter = false
page_css = "css/climat.css"
page_js = ["js/climat-donnees.js", "js/climat.js"]
+++

<!--
  Chapitre « Science, climat et société ». Style : static/css/climat.css · graphiques : static/js/climat.js
  Données et textes de la frise (températures, émissions, rapports du GIEC, COP) : static/js/climat-donnees.js, avec les sources.
-->

<div class="clim">

<header>
<h1>Science, climat et société</h1>
<section class="cl-haut" data-menu="Les années chaudes">
<div class="cl-lit" aria-live="polite"><span id="cl-an">2025</span><b id="cl-val">+1,41 °C</b><span id="cl-dit"></span></div>
<canvas id="cl-bandes" role="img" aria-label="Une bande de couleur par année depuis 1850, du bleu pour les années froides au rouge pour les années chaudes"></canvas>
<input type="range" id="cl-curseur" min="1850" max="2026" value="2025" aria-label="Choisir une année">
<div class="cl-regl">
<span class="cl-seg"><button type="button" data-vue="bandes" aria-pressed="true">Bandes</button><button type="button" data-vue="barres" aria-pressed="false">Barres</button></span>
<label>Année de naissance <input type="number" id="cl-naissance" min="1900" max="2023" value="2009" inputmode="numeric"></label>
<p id="cl-vie" aria-live="polite"></p>
</div>
<p class="cl-src">Température moyenne du globe, comparée à celle de 1850-1900. <a href="https://www.metoffice.gov.uk/hadobs/hadcrut5/">HadCRUT5</a>, et <a href="https://climate.copernicus.eu/copernicus-november-2026-first-month-record-exceed-2degc-above-pre-industrial-levels">Copernicus</a> pour 2026 (bande hachurée).</p>
</section>
</header>

<section class="cl-part">
<h2>Composition de l’atmosphère</h2>
<div class="cl-air">
<canvas id="cl-air" role="img" aria-label="Dix mille molécules d’air sec : 7808 de diazote, 2095 de dioxygène, 93 d’argon et 4 de dioxyde de carbone"></canvas>
<div>
<p class="cl-lead">Dix mille molécules d’air sec</p>
<ul class="cl-gaz">
<li><button type="button" data-gaz="n2" aria-pressed="false" style="--g:#5b8def"><b>7 808</b> diazote N₂</button></li>
<li><button type="button" data-gaz="o2" aria-pressed="false" style="--g:#7ccf6b"><b>2 095</b> dioxygène O₂</button></li>
<li><button type="button" data-gaz="ar" aria-pressed="false" style="--g:#98a2b3"><b>93</b> argon Ar</button></li>
<li><button type="button" data-gaz="co2" aria-pressed="false" style="--g:#e0312b"><b>4</b> dioxyde de carbone CO₂</button></li>
</ul>
<p>Avant l’ère industrielle, le CO₂ n’en comptait que 3.</p>
<p>Les gaz suivants sont trop rares pour apparaître : néon (0,0018&nbsp;%), hélium (0,0005&nbsp;%), méthane (0,0002&nbsp;%), krypton (0,0001&nbsp;%) et dihydrogène (0,00005&nbsp;%).</p>
<p>La vapeur d’eau s’ajoute à cet air sec : de moins de 1&nbsp;% à environ 5&nbsp;% selon le lieu et le moment.</p>
</div>
</div>
<figure class="cl-fig"><img src="/diagpheau.png?featherlight=false" alt="Diagramme de phase de l’eau : domaines solide, liquide et gazeux selon la température et la pression"><figcaption>Le diagramme de phase de l’eau</figcaption></figure>
<ul class="cl-liens">
<li><a href="https://scienceetonnante.com/blog/2014/06/16/dou-vient-loxygene-de-lair-que-nous-respirons/">D’où vient l’oxygène de l’air que nous respirons&nbsp;?</a>, la grande oxydation racontée par David Louapre</li>
</ul>
</section>

<section class="cl-part">
<h2>Modèles climatiques</h2>
<div class="cl-videos">
<div>
{{< youtube-plus id="S5f5dJyvezY" ratio="16x9" rounded=true loading="lazy" >}}
<p>La modélisation du climat, CEA</p>
</div>
<div>
{{< youtube-plus id="MXcY8Cf6hsI" ratio="16x9" rounded=true loading="lazy" >}}
<p>Les cycles de Milankovitch, Science étonnante</p>
</div>
</div>
<ul class="cl-liens">
<li><a href="https://irig.cea.fr/multimedia/Documents/publications/livrets-thematiques/CEA-livretCLIMAT-web.pdf">Le climat</a>, livret du CEA (PDF)</li>
<li><a href="https://cerfacs.fr/wp-content/uploads/2019/09/plaquette_MISSTERRE_interactif_2014.pdf">Du climat passé au climat futur</a>, plaquette du projet MISSTERRE, 2014 (PDF)</li>
</ul>
<div class="cl-fil">
{{< x user="CNRS_INSU" id="1564635120992231424" >}}
</div>
</section>

<section class="cl-part">
<h2>Pollution de l’air</h2>
<div class="cl-videos une">
<div>
{{< youtube-plus id="WfKfcFNP9Oc" ratio="16x9" rounded=true loading="lazy" >}}
<p>Six choses à savoir sur les particules fines, Le HuffPost</p>
</div>
</div>
<ul class="cl-liens">
<li><a href="https://observatoireprevention.org/2017/08/24/limpact-devastateur-de-pollution-atmospherique-sante-cardiovasculaire/">L’impact dévastateur de la pollution atmosphérique sur la santé cardiovasculaire</a>, Observatoire de la prévention</li>
</ul>
</section>

<section class="cl-part">
<h2>Réchauffement climatique</h2>
<div class="cl-videos">
<div>
{{< youtube-plus id="R6eywXdssMw" ratio="16x9" rounded=true loading="lazy" >}}
<p>Faut-il croire au réchauffement climatique&nbsp;?, Science étonnante</p>
</div>
<div>
{{< youtube-plus id="UqqBlsAUwfk" ratio="16x9" rounded=true loading="lazy" >}}
<p>C’est quoi l’empreinte carbone&nbsp;?, Ah, d’accord&nbsp;!</p>
</div>
</div>
</section>

<section class="cl-part">
<h2>Le GIEC, les COP et les promesses</h2>
<div class="cl-regl">
<span class="cl-seg"><button type="button" class="s-em" data-serie="em" aria-pressed="true">Émissions de CO₂</button><button type="button" class="s-te" data-serie="te" aria-pressed="true">Température</button></span>
<p id="cl-lecture">Survoler le graphique pour lire une année.</p>
</div>
<div id="cl-frise"></div>
<p class="cl-leg"><span class="giec">Rapport du GIEC</span> <span class="tenue">promesse tenue</span> <span class="partie">en partie</span> <span class="retard">en retard</span> <span class="non">non tenue</span> <span class="cours">à suivre</span></p>
<div class="cl-nav"><button type="button" id="cl-avant">◂ Précédent</button><button type="button" id="cl-apres">Suivant ▸</button></div>
<div id="cl-fiche" class="cl-fiche" aria-live="polite"></div>

<h3>Où mènent les promesses&nbsp;?</h3>
<div class="cl-ou" role="img" aria-label="Réchauffement prévu au cours du siècle : 2,8 degrés avec les politiques actuelles, 2,6 si les pays tiennent leurs contributions, 2,1 s’ils atteignent aussi la neutralité carbone. Objectif de Paris : entre 1,5 et 2 degrés.">
<div class="zone"><span>objectif de Paris</span></div>
<p style="--v:1.41;--c:#8b98ab"><span>Mesuré en 2025</span><b>1,4 °C</b></p>
<p style="--v:2.8;--c:#84121a"><span>Politiques actuelles</span><b>2,8 °C</b></p>
<p style="--v:2.6;--c:#c8322c"><span>Contributions des pays tenues</span><b>2,6 °C</b></p>
<p style="--v:2.1;--c:#ef7a55"><span>Neutralité carbone en plus</span><b>2,1 °C</b></p>
</div>
<p class="cl-src">Réchauffement prévu au cours du siècle, <a href="https://www.unep.org/en/publications/report/emissions-gap-report-2026">rapport du PNUE</a>, octobre 2026. Émissions&nbsp;: <a href="https://github.com/owid/co2-data">Global Carbon Project et Our World in Data</a>, combustibles fossiles et ciment. La barre en pointillé de 2026 suit la <a href="https://www.icos-cp.eu/news-and-events/news/fossil-co2-emissions-decrease-2026-according-global-carbon-budget">prévision du Global Carbon Budget</a>.</p>
<ul class="cl-liens">
<li><a href="https://www.ipcc.ch/languages-2/francais/">Le site du GIEC</a>, documents en français</li>
<li><a href="https://www.i4ce.org/dou-viennent-les-cinq-nouveaux-scenarios-du-giec-climat/">D’où viennent les cinq nouveaux scénarios du GIEC&nbsp;?</a>, I4CE</li>
<li><a href="https://www.i4ce.org/wp-content/uploads/2022/07/1122-i4ce3097-ScenariosTransition-Etude_vf-web-1.pdf">Comprendre les scénarios de transition</a>, I4CE (PDF)</li>
<li><a href="https://www.carbonbrief.org/cop31-key-outcomes-agreed-at-the-un-climate-talks-in-antalya">Le bilan de la COP31</a>, Carbon Brief (en anglais)</li>
</ul>
</section>

</div>
