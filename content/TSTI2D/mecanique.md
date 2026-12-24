---
title: "Mécanique"
date: 2021-03-06T14:23:56+01:00
weight : 12
draft: false
---

{{< sti2d-tete >}}

<div class="ch"><a class="ch-carte" href="/cm-meca.pdf"><img src="/cm-meca.png" alt="Carte mentale : mécanique"></a></div>

## Savoir et savoir-faire

{{%notice type="coeur"%}}
- [ ] Déterminer la **résultante des forces** à partir de l'**accélération**, pour un mouvement rectiligne, avec le **principe fondamental de la dynamique**. <span class="f">$\sum \vec{F}_{\text{ext}} = m \vec{a}$</span>
- [ ] Inversement, déterminer l'**accélération** à partir des forces extérieures.
- [ ] Exploiter des résultats expérimentaux pour valider le **modèle de la chute libre**. <span class="f">$a = g$</span>
- [ ] Exploiter des mesures pour modéliser une **force de résistance aérodynamique** à vitesse constante.
- [ ] Relier la **variation d'énergie cinétique** d'un solide en translation au **travail des forces**, pour trouver une force de frottement constante. <span class="f">$\Delta E_c = \sum W(\vec{F})$</span>
- [ ] Relier **vitesse linéaire** et **vitesse angulaire**. <span class="f">$v = R \omega$</span>
- [ ] Définir et calculer le **moment d'une force** et d'un **couple de forces**. <span class="f">$M = F \times d$</span>
- [ ] Exploiter la **caractéristique mécanique d'un moteur** pour trouver le **point de fonctionnement** d'un ensemble moteur-charge en régime permanent.
{{%/notice%}}

<div class="sti-duo">

{{%notice type="piege" title="La « chute libre » du parachutiste"%}}
Avant même d'ouvrir son parachute, il subit les frottements de l'air. Ce n'est donc pas une chute libre au sens du physicien, où le poids agit **seul**.
{{%/notice%}}

{{%notice type="note" title="Résistance aérodynamique"%}}
C'est la force qu'un fluide, l'air par exemple, exerce sur un solide qui s'y déplace : un frottement fluide.
{{%/notice%}}

</div>

{{< documents >}}
{{< categorie "TD" "tp" "fa-people-group" >}}
{{< doc lien="https://presentationssite.github.io/tsti/tdpfd/" titre="Principe fondamental de la dynamique" note="parachutiste, coup de poing, skieur" >}}
{{< doc lien="https://presentationssite.github.io/tsti/tdfrotte/" titre="Forces de frottement" note="goutte, pièce de 5 centimes, TGV" >}}
{{< /categorie >}}
{{< categorie "Activités" >}}
{{< doc lien="/actmoment.pdf" titre="Changer une roue" >}}
{{< doc lien="/actmoteur.pdf" titre="Moteur" >}}
{{< /categorie >}}
{{< categorie "Exercices" >}}
{{< doc lien="/exomecaglacier.pdf" titre="Profondeur d'un trou de forage" note="chute libre, sujet 2021, candidat libre" corrige="https://presentationssite.github.io/tsti/correc-chutelibre/" >}}
{{< doc lien="/exomecaremontepente.pdf" titre="Remonte-pente" note="principe fondamental et travail, sujet zéro" >}}
{{< doc lien="/colle4-enolagay.pdf" titre="Enola Gay" >}}
{{< /categorie >}}
{{< categorie "DS" >}}
{{< doc lien="https://presentationssite.github.io/tsti/correc-meca/" titre="Correction du DS" note="taxiage d'un avion, VTT électrique" >}}
{{< /categorie >}}
{{< /documents >}}

## Quiz

{{< quizdown >}}

---
primary_color: "#0a6f8c"
secondary_color: "#e2ebf1"
text_color: black
shuffle_questions: false

---

##

Un drone de masse 700 g s'élève avec une accélération $a = \pu{10 m*s-2}$.<br>
Il est soumis à des forces dont la résultante vaut&nbsp;:

- [x] $F = \pu{7,0 N}$
- [ ] $F = \pu{10 N}$
- [ ] $F = \pu{7,0E3 N}$

##

Une voiture se déplace sur une route horizontale en accélérant.<br>
Le schéma correspondant à sa résultante des forces est&nbsp;:

- [ ] ![](/quizvoit2.png)
- [x] ![](/quizvoit1.png)
- [ ] ![](/quizvoit3.png)

##

On représente les forces appliquées à un système.<br>
![](/quizvoitqu.png)<br>
L'accélération du système est&nbsp;:

- [ ] nulle
- [x] dirigée horizontalement
- [ ] dirigée verticalement


##

On représente les forces appliquées à un système.<br>
![](/quizvoitqu.png)<br>
Quelle évolution de la vitesse de la voiture peuvent provoquer ces forces&nbsp;?

- [x] de 40 km/h à 25 km/h vers l'avant
- [x] de 0 km/h à 15 km/h vers l'arrière 
- [ ] de 25 km/h à 40 km/h


##

![](/imfreefall.png)<br>

Choisir parmi les illustrations celles qui correspondent à un corps en chute libre&nbsp;:

- [x] (a)
- [x] (b)
> En négligeant les frottements.
- [ ] (c)
> Là, c'est difficile de négliger les frottements puisque le design du volant de badminton joue justement avec.
- [ ] (d)
- [x] (e)
- [x] (f)

##

Choisir parmi les trajectoires suivantes, celle(s) qui peuve(nt) correspondre à une chute libre&nbsp;:

- [x] ![](/trajchutelibre1.png)
- [x] ![](/trajchutelibre2.png)
- [ ] ![](/trajchutelibre3.png)

##

La force normale de réaction du support&nbsp;:


- [x] est toujours orthogonale au support
- [x] ne travaille jamais
- [ ] est toujours dirigée vers le haut


##

Le poids&nbsp;:

- [x] est toujours vertical et dirigé vers le bas
- [ ] ne travaille jamais
- [x] a un travail moteur sur un système qui descend une pente
- [ ] a un travail moteur sur un système qui monte une pente


##

Une force de frottement&nbsp;:


- [x] a la même direction que le mouvement
- [ ] a le même sens que le mouvement
- [x] est opposée au mouvement


##

Un système est soumis à une force de frottement fluide. Si sa vitesse augmente alors la force de frottement fluide&nbsp;:

- [x] augmente
- [ ] diminue
- [ ] reste constante


##

Un objet est soumis à une force de frottement solide dont la valeur est constante au cours du mouvement. Cette force&nbsp;:

- [x] contribue à diminuer l'énergie cinétique
- [x] a un travail résistant sur le trajet parcouru
- [ ] ne modifie pas l'énergie cinétique


##

L'énergie cinétique d'un système diminue de $\pu{500 kJ}$ en $\pu{100 m}$ en raison d'une force de frottement solide, supposée constante. Cette force vaut&nbsp;:

- [x] $\pu{5,00 kN}$
- [ ] $\pu{5,00 N}$
- [ ] $\pu{5,00E4 N}$



{{< /quizdown >}}

{{< sti2d-suite >}}
