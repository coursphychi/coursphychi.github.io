---
title: "Lumière"
date: 2021-03-06T14:23:56+01:00
weight : 9
draft: false
---

{{< sti2d-tete >}}

## Savoir et savoir-faire

{{%notice type="coeur"%}}
- [ ] Interpréter les échanges d'énergie entre la matière et la lumière à l'aide de la notion de **photon**.
- [ ] Relier la variation d'énergie de la matière à la fréquence du photon émis ou reçu. <span class="f">$\Delta E = h \times f$</span>
- [ ] Relier la fréquence et la **longueur d'onde** dans le vide, avec $c = \pu{3,0E8 m\*s-1}$. <span class="f">$\lambda = \dfrac{c}{f}$</span>
- [ ] Identifier les formes d'énergie mises en jeu dans une **conversion photovoltaïque** et une **conversion photothermique**.
- [ ] Exploiter la **caractéristique tension-courant** d'un panneau photovoltaïque pour trouver son point de fonctionnement.
- [ ] Faire le **bilan de puissance** et déterminer le **rendement** d'une conversion photovoltaïque ou photothermique. <span class="f">$\eta = \dfrac{P_{\text{utile}}}{P_{\text{reçue}}}$</span>
{{%/notice%}}

{{%notice type="piege" title="L'irradiance change de nom"%}}
L'**irradiance**, puissance de la lumière reçue par mètre carré, s'appelle aussi **éclairement énergétique**. La lettre qui la désigne varie d'un énoncé à l'autre. Fiez-vous à l'unité : $\pu{W\*m-2}$.
{{%/notice%}}

{{< documents >}}
{{< categorie "Simulations" >}}
{{< doc lien="https://www.geogebra.org/m/kMx37ken" titre="Photons et niveaux d'énergie" note="d'où viennent les raies d'un spectre" >}}
{{< doc lien="https://www.geogebra.org/m/u27ch5v7" titre="Tracer une caractéristique" autre="/TP-PV.pdf | l'activité | fa-file-pdf" >}}
{{< /categorie >}}
{{< categorie "Exercices" >}}
{{< doc lien="/exo-pv-pt-fctnmt.pdf" titre="Caractéristiques et point de fonctionnement" corrige="/exo-pv-pt-fctnmt-corr.pdf" >}}
{{< doc lien="/exo-bac-pvthermique.pdf" titre="Refuge de montagne" note="extrait du sujet 2022, métropole" corrige="https://presentationssite.github.io/tsti/correc-lumiere/" >}}
{{< /categorie >}}
{{< /documents >}}

## Quiz

{{< quizdown >}}

---
primary_color: "#3a53c5"
secondary_color: "#e2ebf1"
text_color: black
shuffle_questions: false

---

##

La lumière est&nbsp;:

- [x] constituée de photons
- [ ] constituée de phonons
- [x] une onde électromagnétique

##

Un rayonnement gamma a pour fréquence $\pu{7,7E19 Hz}$. L'énergie du photon associé est&nbsp;:

- [x] $\Delta E = hf$
- [x] $\pu{5,1E-14 J}$
- [ ] $\displaystyle \Delta E = \frac{hc}{f}$

##

L'énergie d'un photon de 3,5 eV est égale à&nbsp;:

- [ ] $\pu{2,2E19 J}$
- [x] $\pu{5,6E-19 J}$
- [ ] $\pu{4,6E-20 J}$

> $\pu{1,0 eV}=\pu{1,6E-19 J}$

##

La longueur d'onde dans le vide d'un rayonnement associé à un photon d'énergie $\Delta E = \pu{2,34E-19 J}$ est&nbsp;:

- [ ] $\pu{85 \mu m}$
- [x] $\pu{850 nm}$
- [x] $\pu{8,50E-7 m}$

##

Un panneau solaire thermique fournit&nbsp;:

- [x] une énergie thermique
- [ ] une énergie lumineuse
- [ ] une énergie électrique


##

Le rendement d'un panneau solaire thermique est le rapport des puissances&nbsp;:


- [x] $\frac{P_{thermique}}{P_{rayonnante}}$
- [ ] $\frac{P_{rayonnante}}{P_{thermique}}$
- [ ] $\frac{P_{électrique}}{P_{rayonnante}}$



##

Une masse de $\pu{1,0 kg}$ d'eau subissant une élévation de température de $\pu{50 ^\circ C}$ reçoit une énergie thermique de&nbsp;:


- [x] $\pu{58 Wh}$
- [ ] $\pu{7,6E8 Wh}$
- [x] $\pu{2,1E5 J}$

> $c_{eau}=\pu{4,18E3 J*kg-1*^\circ C-1}$

##

On a représenté ci-dessous la caractéristique $I(U)$ d'une cellule photovoltaïque.<br><br>
![](/caractnue.png)<br><br>
Que valent la tension en circuit ouvert $U_{co}$ et l'intensité de court-circuit $I_{cc}$&nbsp;?

- [x] $\pu{8,08 V}$ et $\pu{1,05 A}$
- [ ] $\pu{7,0 V}$ et $\pu{1,0 A}$
- [ ] les valeurs de la tension et de l'intensité au point de fonctionnement à puissance maximale.


##

![](/caractass.png)<br><br>
La caractéristique ci-dessus correspond à une association de deux cellules identiques à celle de la question précédente.<br>
Il s'agit&nbsp;:

- [x] d'une association série
- [ ] d'une association parallèle
- [ ] d'une association libre


##

On a maintenant superposé la courbe de la puissance délivrée $P(U)$ à la caractéristique.<br><br>
![](/caractpuiss.png)<br><br>
les valeurs nominales d'intensité et de tension de cette cellule sont&nbsp;:

- [x] les coordonnées du point B
- [ ] les coordonnées du point A
- [ ] $\pu{8,08 V}$ et $\pu{1,05 A}$

##

![](/caractpuiss.png)<br><br>
La puissance électrique maximale que peut fournir le panneau est&nbsp;:

- [ ] $\pu{8,5 W}$
- [x] $\pu{7,0 W}$
- [ ] $\pu{8,0 W}$
- [ ] $\pu{9,4 W}$


##

Le panneau alimente un conducteur ohmique de résistance $R = \pu{40 \Omega}$ dont on a superposé la caractéristique&nbsp;:<br>
![](/caractres.png)<br><br>
Le point de fonctionnement du circuit est&nbsp;:

- [x] le point C
- [ ] le point A
- [ ] le point B


##

![](/caractres.png)<br><br>
La puissance que la cellule délivre au dipôle ohmique est&nbsp;:

- [x] $\pu{1,6 W}$
- [ ] $\pu{9,8 W}$
- [ ] $\pu{7,0 W}$



##

![](/caractpuiss.png)<br><br>
Que vaut la résistance qui permettrait à la cellule de délivrer une puissance maximale&nbsp;:

- [ ] $\pu{0,14 \Omega}$
- [x] $\pu{7,0 \Omega}$
- [ ] $\pu{40 \Omega}$


{{< /quizdown >}}

{{< sti2d-suite >}}
