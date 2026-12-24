---
title: "Signaux"
date: 2021-03-06T14:23:56+01:00
weight : 9
draft: false
---

{{< sti2d-tete >}}

## Savoir et savoir-faire

{{%notice type="coeur"%}}
- [ ] Calculer la **fréquence** d'un signal périodique à partir de sa période. <span class="f">$f = \dfrac{1}{T}$</span>
- [ ] Savoir qu'un **signal périodique** quelconque est la **somme** d'un signal continu (la **composante continue**) et de signaux sinusoïdaux (les **harmoniques**).
- [ ] Identifier la **fréquence du fondamental**, l'harmonique de rang 1 : c'est celle du signal.
- [ ] Lire la **valeur absolue de la composante continue** sur un **spectre d'amplitude** : la raie à 0 Hz.
- [ ] Lire l'**amplitude** et la **fréquence** du fondamental et des harmoniques sur un spectre d'amplitude.
- [ ] Déterminer le **rang d'un harmonique** à partir de sa fréquence. <span class="f">$n = \dfrac{f_n}{f_1}$</span>
- [ ] Déterminer l'**intervalle de fréquences nécessaire** pour transmettre un signal avec les harmoniques choisis.
{{%/notice%}}

{{%notice type="note" title="Pour creuser"%}}
Un [très beau cours, un peu poussé](https://images.math.cnrs.fr/freeze/Analyse-frequentielle-du-signal.html), sur l'analyse fréquentielle des signaux, pour qui veut aller plus loin.
{{%/notice%}}

{{< documents >}}
{{< categorie "Simulation" >}}
{{< doc lien="https://www.geogebra.org/m/s4jhpvt2" titre="Manipuler un spectre" >}}
{{< /categorie >}}
{{< categorie "Exercices" >}}
{{< doc lien="/suj0harm.pdf" titre="Spectre d'amplitude" note="extrait du sujet zéro" >}}
{{< doc lien="/suj0transm.pdf" titre="Transmission du signal" note="suite du même exercice" >}}
{{< doc lien="/exobacsontalkiewalkie.pdf" titre="Antenne et bande passante" note="extrait du sujet 2022, métropole, remplacement" >}}
{{< doc lien="/exo-signaux.pdf" titre="Radiotélescope et canal 16" >}}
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

![](/quiz3signaux.png)<br>

Parmi les trois signaux, y en a-t-il un qui n'est pas périodique&nbsp;?

- [x] aucun des trois
- [ ] le signal (a)
- [ ] le signal (b)
- [ ] le signal (c)

##

![](/quiz3signaux.png)<br>

Parmi les trois signaux, y en a-t-il un qui n'a pas de composante continue&nbsp;?

- [ ] le signal (a)
- [ ] le signal (b)
- [x] le signal (c)
- [ ] aucun des trois

##

![](/quiz3signaux.png)<br>

Que peut-on dire de la période de ces trois signaux&nbsp;?

- [ ] ils ont tous une période différente
- [x] ils ont tous la même période
- [ ] seuls les signaux (a) et (c) ont la même période


##

![](/quiz3signaux.png)<br>

Que peut-on dire de la fréquence du fondamental de ces trois signaux&nbsp;?

- [ ] ils en ont tous une différente
- [x] ils ont tous la même
- [ ] seuls les signaux (a) et (c) ont la même

##

![](/quizspectrea.png)<br>

Ci-dessus, le spectre d'amplitude du signal&nbsp;(a).<br><br>

La fréquence du fondamental du signal&nbsp;(a) vaut&nbsp;:

- [ ] 0 Hz
- [x] 160 Hz
- [ ] 320 Hz

##

![](/quizspectrea.png)<br>

L'amplitude de l'harmonique de rang 2 du signal&nbsp;(a) vaut&nbsp;:

- [ ] 0,5 V
- [x] 1 V
- [ ] 2 V


##

![](/quiz3signaux.png)<br>

Quel est le spectre d'amplitude du signal&nbsp;(b)&nbsp;?


- [x] ![](/quizspb2.png)
- [ ] ![](/quizspb1.png)
- [ ] ![](/quizspb3.png)



##

![](/quiz3signaux.png)<br>

Quel est le spectre d'amplitude du signal&nbsp;(c)&nbsp;?


- [x] ![](/quizspc2.png)
- [ ] ![](/quizspc1.png)
- [ ] ![](/quizspc3.png)



##

Enregistrement d'un signal et son spectre&nbsp;:<br>
![](/quizsignsp.png)<br>

La fréquence du signal vaut&nbsp;?

- [x] 10 Hz
- [ ] 50 Hz
- [ ] 100 Hz


##

Enregistrement d'un signal et son spectre&nbsp;:<br>
![](/quizsignsp.png)<br>

Le rang de la dernière harmonique du signal est&nbsp;:

- [ ] 10
- [ ] 6
- [x] 13


##

Enregistrement d'un spectre d'amplitude d'un signal obtenu par modulation de fréquence&nbsp;:<br>
![](/quizspfm.png)<br>

Que peut-on dire du signal&nbsp;?

- [ ] il est sinusoïdal
- [x] il n'est pas audible par l'oreille humaine
- [ ] il possède une composante continue


##

![](/quizspfm.png)<br><br>
Pour transmettre correctement ce signal, on aura besoin d'une bande passante d'au moins&nbsp;:

- [x] 10 kHz de largeur
- [ ]  5 kHz de largeur
- [ ] 20 kHz de largeur
- [ ] 50 kHz de largeur


##

Les ondes utilisées dans les télécommunications sont&nbsp;:

- [x] des ondes radios
- [x] des ondes lumineuses
- [x] des ondes infrarouges

##

Les ondes radios sont les ondes électromagnétiques ayant&nbsp;:

- [ ] les fréquences les plus élevées
- [x] les longueurs d'onde les plus élevées
- [x] les fréquences les plus faibles


##

Un rayonnement de longueur d'onde $\lambda= \pu{1300 nm}$ correspond à un rayonnement&nbsp;:

- [ ] radio
- [x] infrarouge
- [ ] visible

##

La transmission d'une onde radio nécessite&nbsp;:

- [x] une antenne émettrice et une antenne réceptrice
- [ ] une fibre optique
- [ ] un milieu matériel obligatoirement


##

Plus la fréquence de l'onde radio est faible,

- [x] plus la dimension de l'antenne doit être élevée
- [ ] plus la dimension de l'antenne doit être faible
- [ ] cela ne joue pas sur la dimension de l'antenne


##

La dimension de l'antenne est en théorie&nbsp;:

- [x] du même ordre de grandeur que la longueur d'onde de l'onde radio à laquelle elle est sensible
- [ ] beaucoup plus grande que la longueur d'onde de l'onde radio à laquelle elle est sensible
- [ ] inversement proportionnelle à la longueur d'onde de l'onde radio à laquelle elle est sensible

##

Une fibre optique transporte,

- [x] la lumière
- [ ] une onde radio
- [ ] la lumière et une onde radio

##

![](/signalam.png)
Ce signal est modulé en&nbsp;:

- [x] amplitude
- [ ] fréquence
- [ ] phase

##

La porteuse est un signal&nbsp;:

- [x] de haute fréquence
- [ ] de basse fréquence
- [ ] de fréquence audible


##

Le signal modulant est&nbsp;:

- [x] de basse fréquence
- [x] le signal à transmettre
- [ ] de haute fréquence

##

Comment peut-on transmettre différents signaux dans un même milieu&nbsp;?

- [x] Grâce à des porteuses de fréquence différente suffisamment éloignées les unes des autres
- [x] Grâce à la transposition en fréquence
- [ ] En ayant un câble différent par signal.


{{< /quizdown >}}

{{< sti2d-suite >}}
