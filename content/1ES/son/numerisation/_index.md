+++
title = "Numérisation"
date = 2021-03-06T14:20:50+01:00
weight = 6
chapter = false
page_css = "css/premiere-accueil.css"
+++



<style>
  /* lisibilité sur le fond sombre du chapitre */
  #body table th, #body table thead tr { background: rgba(255,255,255,.12) !important; color: #fff !important; }
  #body table td { background: rgba(255,255,255,.04) !important; color: inherit; }
  #body table { display: block; overflow-x: auto; max-width: 100%; }
  #body table audio { width: 200px; }
  #body blockquote, #body blockquote p { color: #cfd6f2 !important; }
  #body #correc, #body #correc li, #body #correcsum { color: #7fe3d8 !important; }
 	#correc
  {
    color: #006C65;
    border-left: solid 10px #C7DDDC;
  }
 	#comm
  {
    color: #004D80;
    border-left: solid 10px #B3CAD9;
  }
 	#commsum
  {
    color: #004D80;
  }
 	#correcsum
  {
    color: #006C65;
  }
</style>



<div class="ter-accueil prem">
<header class="ter-hero ter-banner ter-banner-court">
<img src="/bandeau-numerisation.svg" alt="Un signal sonore et sa version numérisée, en marches d’escalier">
<h1>Le son, une information à coder</h1>
<p class="ter-sub">Comment une vibration devient-elle une suite de 0 et de 1&nbsp;?</p>
</header>
<nav class="ter-actions ter-pleine"><a class="ter-btn ter-btn-main" href="https://presentationssite.github.io/1es/numerisation/"><i class="fas fa-play"></i> Présentation<small>animations interactives avec son</small></a></nav>
<ul class="ter-docs" style="--p:#6fe3a0;margin-bottom:8px">
<li><a href="/act-debit.pdf"><i class="fas fa-file-pdf"></i><span>Activité : débit binaire et compression</span></a></li>
</ul>
</div>

## Analogique vs Numérique

Jusqu’aux années 1980, le support sur lequel est enregistrée la musique était le plus souvent **analogique**, mais avec la démocratisation du Compact Disc (CD, 1982), les supports **numériques** deviennent rapidement majoritaires.

> Définir les termes analogique et numérique.
> Nommer et classer les supports suivants entre analogique et numérique.

![](/stockage.jpg?width=800px)



## Pourquoi numériser ?

Selon vous, quels sont les principaux avantages d'une numérisation des données&nbsp;?


<details>
<summary id="correcsum">
Correction (cliquer pour afficher)</summary>
<blockquote id="correc">
<ul>
<li>permet d'emmagasiner de grandes quantités d'information sur des volumes de faibles dimensions&nbsp;;</li>
<li>permet de dupliquer exactement et facilement les informations numériques et cela pour un moindre coût&nbsp;;</li>
<li>permet de distribuer largement les informations grâce aux réseaux informatiques et notamment grâce à Internet.</li>
</ul>
</blockquote>
</details>


<br>

## Codage d'un son

Un son est une vibration mécanique se propageant dans l’air ou dans un autre milieu (fluide, solide...). À l’aide d’un micro, un son peut être capté et converti en un signal analogique modélisé mathématiquement par une fonction représentant par exemple une tension en fonction du temps.

Le traitement numérique de ce signal analogique, réalisé à l’aide d’un **convertisseur analogique/numérique** (CAN), consiste à **discrétiser** cette fonction en abscisse et en ordonnée pour en extraire un nombre fini de données.
- **L’échantillonnage** consiste à relever différentes valeurs de la tension à intervalles de temps réguliers. 
- **La quantification**, quant à elle, revient à associer à chaque valeur de l’échantillon un nombre dont la longueur de l’écriture binaire est décidée par avance.

<br>

### Échantillonnage 

Considérons la représentation graphique en fonction du temps de la tension électrique correspondant au signal analogique du La du diapason (La3), son pur de fréquence $f=\pu{440 Hz}$.

Un échantillonnage à la fréquence $f_e$ revient à garder constante la valeur du signal au début de la période pendant toute la période d'échantillonnage $T_e = 1/f_e$.

Plus $f_e$ est grande et plus le signal restitué est fidèle.

<div style=" position: relative;overflow: hidden;max-width: 673px;
  margin: auto; padding-bottom: min(87.82%,591px);"> 
<iframe scrolling="no" title="purcomplexe" src="https://www.geogebra.org/material/iframe/id/uggrvubv/width/673/height/591/border/888888/sfsb/true/smb/false/stb/false/stbh/false/ai/false/asb/false/sri/true/rc/false/ld/false/sdz/false/ctl/false" style="position: absolute;top: 0;left: 0;bottom: 0;right: 0;width: 100%;height: 100%;"> </iframe>
</div>

> Pour quelle valeur de $f_e$, le signal échantillonné est-il un signal carré (ou créneau) ayant la même fréquence que le signal sinusoïdal initial&nbsp;?

C'est un cas limite. D'après le **critère de Shannon-Nyquist**, un son n'est restitué fidèlement que si la fréquence d'échantillonnage est **strictement supérieure au double** de la plus haute fréquence qu'il contient : $f_e > 2\,f_{\max}$.

> Sachant que l'oreille humaine est capable d'entendre des sons jusqu'à 20000&nbsp;Hz, à partir de quelle fréquence d'échantillonnage est-on sûr d'enregistrer fidèlement un son&nbsp;?

> Sur une ligne téléphonique, un son est échantillonné à 8000&nbsp;Hz. Pourquoi est-ce suffisant&nbsp;?



On considère un ensemble de valeurs obtenues par échantillonnage d’un son pur. L’unité portée sur l’axe des abscisses est la seconde.

![](/exo_ech.png?width=800px)

> Déterminer la fréquence du son échantillonné.
>
> Déterminer la fréquence $f_e$ d’échantillonnage.


<br>


### Quantification

#### Écriture binaire d'un nombre entier


<div style="position:relative; width:640px; max-width:100%; height:480px; margin-left: auto; margin-right: auto;  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);">
<iframe width="640" height="480"  src="https://www.youtube.com/embed/lP9PaDs2xgQ" title="Les Shadoks : compter en base 4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="max-width:100%"></iframe>
</div>

Les shadoks comptent en base 4, mais les ordinateurs, eux, préfèrent la base 2 car ils n'ont que deux chiffres à leur disposition : $1$ et $0$, ouvert ou fermé (un ordinateur n'est finalement qu'un ensemble d'interrupteurs !).

0 et 1 sont les seuls nombres que l’on peut coder sur un seul bit. Sur deux bits, il y a quatre nombres codés&nbsp;: $00$, $01$, $10$ et $11$.

Plus généralement, si $p$ est un entier naturel non nul, on peut coder $2^p$ nombres entiers sur $p$ bits.

|       Nombre $p$ de bits       |  1   |  2   |  3   |  4   |  8   |  10   |   16   |     24     |
| :----------------------------: | :--: | :--: | :--: | :--: | :--: | :---: | :----: | :--------: |
| **Nombre de nombres codables** |  2   |  4   |  8   |  16  | 256  | 1 024 | 65 536 | 16 777 216 |

On voit ainsi qu’un octet, constitué de 8 bits, permet de représenter 256 nombres distincts. L’octet est l’unité qui permet de mesurer la quantité de données en informatique, c'est l'unité de mémoire.

Les nombres positifs sont simplement écrits dans leur écriture binaire : ainsi le nombre 3 a-t-il pour écriture binaire $011$ sur 3 bits.

La technique du complément à 2 permet de coder des nombres négatifs. Si l'espace de codage est de $p$ bits, alors cette technique permet de coder tous les entiers de $-2^{p-1}$ à $2^{p-1}-1$ (par exemple de $-4$ à $3$ sur 3 bits).

Algorithme à suivre :

- On considère l’écriture binaire de sa valeur absolue. Par exemple pour écrire $-3$ sur 3 bits, on commence par écrire $011$.

- On détermine le complément à 2 de ce dernier nombre, ce qui revient à prendre la
  négation de chaque bit : $0$ est remplacé par $1$ et $1$ est remplacé par $0$. Par exemple, $011$ devient $100$.

- On ajoute $1$ au nombre obtenu (ne pas oublier les retenues éventuelles), ce qui
  constitue le code cherché. Par exemple, en ajoutant $1$ à $100$, on obtient $101$. Le
  codage de $-3$ est $101$.

> Appliquer l’algorithme ci-dessus pour déterminer le codage de -1 et -2.

<br>


#### Signal numérisé

La courbe ci-dessous est obtenue après quantification de la courbe échantillonnée précédente.

![](/exo_num.png?width=800px)

> Indiquer sur combien de bits sont codées les valeurs quantifiées.


<div style=" position: relative;overflow: hidden;max-width: 1019px;
  margin: auto; padding-bottom: min(84.40%,860px);"> 
<iframe scrolling="no" title="purcomplexe" src="https://www.geogebra.org/material/iframe/id/t6jbyduj/width/1019/height/860/border/888888/sfsb/true/smb/false/stb/false/stbh/false/ai/false/asb/false/sri/true/rc/false/ld/false/sdz/false/ctl/false" style="position: absolute;top: 0;left: 0;bottom: 0;right: 0;width: 100%;height: 100%;"> </iframe>
</div>


## Exemple

Pour choisir soi-même la fréquence d'échantillonnage et le nombre de bits, et comparer avec le téléphone, la Game Boy ou le CD : [studio de numérisation](https://presentationssite.github.io/1es/numerisation/#/4/1) (dans la présentation).

Fichier sonore original (quantification sur 16 bits et échantillonnage de 48&nbsp;kHz)&nbsp;:

 <audio controls="controls">
  <source type="audio/mp3" src="/ech48kHz16bit.mp3"></source>

  <p>Your browser does not support the audio element.</p>
</audio>

- Modification de la fréquence d'échantillonnage (en gardant la quantification sur 16&nbsp;bit)&nbsp;:

| 16 kHz                                                       | 8 kHz                                                        | 4 kHz                                                        |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| <audio controls="controls"><br/>  <source type="audio/mp3" src="/ech16kHz16bit.mp3"></source><br/>  <p>Your browser does not support the audio element.</p><br/></audio> | <audio controls="controls"><br/>  <source type="audio/mp3" src="/ech8kHz16bit.mp3"></source><br/>  <p>Your browser does not support the audio element.</p><br/></audio> | <audio controls="controls"><br/>  <source type="audio/mp3" src="/ech4kHz16bit.mp3"></source><br/>  <p>Your browser does not support the audio element.</p><br/></audio> |

- Modification de la quantification (en gardant l'échantillonnage à 48&nbsp;kHz)&nbsp;:

| 8 bit                                                        | 6 bit                                                        | 4 bit                                                        | 2 bit                                                        |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| <audio controls="controls"><br/>  <source type="audio/mp3" src="/ech48kHz8bit.mp3"></source><br/>  <p>Your browser does not support the audio element.</p><br/></audio> | <audio controls="controls"><br/>  <source type="audio/mp3" src="/ech48kHz6bit.mp3"></source><br/>  <p>Your browser does not support the audio element.</p><br/></audio> | <audio controls="controls"><br/>  <source type="audio/mp3" src="/ech48kHz4bit.mp3"></source><br/>  <p>Your browser does not support the audio element.</p><br/></audio> | <audio controls="controls"><br/>  <source type="audio/mp3" src="/ech48kHz2bit.mp3"></source><br/>  <p>Your browser does not support the audio element.</p><br/></audio> |

Passage par ligne téléphonique (quantification sur 8&nbsp;bit et échantillonnage à 8&nbsp;kHz)&nbsp;:

<audio controls="controls">
  <source type="audio/mp3" src="/ech8kHz8bit.mp3"></source>
  <p>Your browser does not support the audio element.</p>
</audio>


<br>
<br>
<br>


## Débit binaire et compression

Le débit binaire mesure la quantité de données numériques transmises par unité de temps. L’unité utilisée est le bit par seconde (bit/s) et ses multiples kbit/s, Mbit/s ou Gbit/s. 

Pour un son numérisé, il est égal à $D=f_e\times p\times n$, avec $f_e$ la fréquence d'échantillonnage, $p$ le nombre de bits par échantillon et $n$ le nombre de voies (1 en mono, 2 en stéréo).

Une compression est dite **sans perte** si elle permet de retrouver exactement les données d'origine (format FLAC). Elle est dite **avec perte** si elle supprime les sons peu audibles (formats MP3, AAC, Opus). Le **taux de compression** est le rapport entre la taille du fichier compressé et celle du fichier d'origine.

<div class="ter-accueil prem">
<ul class="ter-docs" style="--p:#b69cff">
<li><a href="/act-debit.pdf"><i class="fas fa-file-pdf"></i><span>Activité : débit binaire et compression</span></a></li>
</ul>
</div>
