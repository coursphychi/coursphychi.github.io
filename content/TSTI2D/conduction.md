---
title: "Conduction thermique"
date: 2021-03-06T14:23:56+01:00
weight : 6
draft: false
---

{{< sti2d-tete >}}

## Savoir et savoir-faire

{{%notice type="coeur"%}}
- [ ] Définir un **flux thermique** et le calculer. <span class="f">$\Phi = \dfrac{Q}{\Delta t}$</span>
- [ ] Savoir comment le flux évolue avec l'**écart de température** et la **résistance thermique**. <span class="f">$\Phi = \dfrac{S \Delta\theta}{R}$</span>
- [ ] Calculer la **résistance thermique** d'une paroi à partir de son épaisseur et de la conductivité du matériau. <span class="f">$R = \dfrac{e}{\lambda}$</span>
- [ ] Calculer la résistance thermique d'une paroi à **plusieurs couches**. <span class="f">$R = R_1 + R_2 + \dots$</span>
{{%/notice%}}

{{%notice type="piege" title="Deux résistances thermiques"%}}
| | utilisée dans le bâtiment et au bac | définition générale |
|---|---|---|
| nom exact | résistance thermique **surfacique** | résistance thermique |
| calcul | $R = \dfrac{e}{\lambda}$ | $R_{th} = \dfrac{e}{\lambda S}$ |
| unité | $\pu{m2\*K\*W-1}$ | $\pu{K\*W-1}$ |
| flux | $\Phi = \dfrac{S \Delta\theta}{R}$ | $\Phi = \dfrac{\Delta\theta}{R_{th}}$ |

Le programme appelle la première « résistance thermique » tout court. L'**unité** donnée par l'énoncé dit toujours de laquelle il s'agit.
{{%/notice%}}

{{%notice type="note" title="Mesurer une résistance thermique"%}}
Le principe est toujours le même : en régime permanent, le flux qui entre dans la paroi est celui qui la traverse. On mesure ce flux et les températures des deux faces.

**Sur un échantillon** : on le serre entre deux plaques, l'une froide, l'autre chauffée par une résistance électrique. La puissance électrique $U \times I$ de la plaque chaude est égale au flux qui traverse l'échantillon.

**Sur un vrai mur** : on colle un **fluxmètre**, une simple plaque, et on relève la température de chaque côté. Pour les mesures officielles, [une norme existe](https://pure.tudelft.nl/ws/portalfiles/portal/51444610/1_s2.0_S0378778818314282_main.pdf).
{{%/notice%}}

{{< documents >}}
{{< categorie "Activité" >}}
{{< doc lien="/act-conduct.pdf" titre="Isoler une maison par l'extérieur" note="issue du manuel Nathan" >}}
{{< /categorie >}}
{{< categorie "Exercices" >}}
{{< doc lien="/exo-paroi-glace.pdf" titre="Stockage d'une carotte de glace" note="extrait du sujet 2021, candidat libre, remplacement" >}}
{{< doc lien="/conduction-1.pdf" titre="Course de glaçons" >}}
{{< doc lien="/conduction-2.pdf" titre="Salle de classe" >}}
{{< doc lien="/conduction-4.pdf" titre="Igloo" >}}
{{< /categorie >}}
{{< /documents >}}

## Quiz

{{< quizdown >}}

---
primary_color: "#c8500a"
secondary_color: "#e2ebf1"
text_color: black
shuffle_questions: false

---

##

Le flux thermique se mesure&nbsp;:

- [x] en W
- [ ] en J
- [ ] en  K


##

Si on double la surface d'une paroi, le flux thermique à travers cette paroi&nbsp;:

- [x] est multiplié par 2
- [ ] est divisé par 2
- [ ] reste inchangé



##

Si on augmente la résistance thermique d'une paroi, le flux thermique à travers cette paroi&nbsp;:


- [x] diminue
- [ ] augmente
- [ ] ne change pas



##

Si l'écart de température entre l'intérieur et l'extérieur est divisé par 2, le flux thermique à travers la paroi&nbsp;:


- [ ] est multiplié par 2
- [ ] reste inchangé
- [x] est divisé par 2


##

La résistance thermique d'une paroi homogène&nbsp;:

- [x] dépend du matériau constituant la paroi
- [x] augmente avec l'épaisseur de la paroi
- [ ] augmente avec la surface de la paroi


##

Lorsqu'un matériau isolant se tasse, sa résistance thermique&nbsp;:

- [x] diminue
- [ ] augmente
- [ ] ne varie pas

##

20 cm d'épaisseur d'un matériau ayant une conductivité thermique de $\pu{1,0 W*m-1*K-1}$ a une résistance thermique de&nbsp;:

- [ ] $\pu{0,05 m2*K*W-1}$
- [x] $\pu{0,20 m2*K*W-1}$
- [ ] $\pu{20 m2*K*W-1}$

##

On ajoute à une paroi dont la résistance thermique mesure $\pu{2,0 m2*K*W-1}$, un matériau isolant dont la résistance thermique mesure $\pu{4,0 m2*K*W-1}$. La nouvelle résistance thermique de la paroi vaut&nbsp;:

- [ ] $\pu{8,0 m2*K*W-1}$
- [x] $\pu{6,0 m2*K*W-1}$
- [ ] $\pu{3,0 m2*K*W-1}$


##

Un ordre de grandeur de la résistance thermique de 20 cm d'épaisseur d'un matériau isolant est&nbsp;:

- [ ] $\pu{5E2 m2*K*W-1}$
- [x] $\pu{5 m2*K*W-1}$
- [ ] $\pu{0,05 m2*K*W-1}$

> [valeurs usuelles](https://presentationssite.github.io/tsti/conduction/#/3/4)

##

Pour une épaisseur usuelle, on peut négliger la résistance thermique des matériaux suivants devant celle de 20 cm de parpaing&nbsp;:

- [ ] de la paille en botte
- [x] du carrelage
- [ ] du polystyrène expansé

> [valeurs usuelles](https://presentationssite.github.io/tsti/conduction/#/3/4)

{{< /quizdown >}}

{{< sti2d-suite >}}
