---
title: "Énergie/Puissance"
date: 2021-03-06T14:23:56+01:00
weight : 5
draft: false
---

{{< sti2d-tete >}}

## Savoir et savoir-faire

{{%notice type="coeur"%}}
- [ ] Déterminer une **puissance instantanée** à partir d'une courbe d'énergie : c'est la pente. <span class="f">$P = \dfrac{\Delta E}{\Delta t}$</span>
- [ ] Déterminer une **énergie** à partir d'une courbe de puissance : c'est l'aire sous la courbe. <span class="f">$\Delta E = P \times \Delta t$</span>
- [ ] Convertir des kilowattheures en joules, et savoir le redémontrer. <span class="f">$\pu{1 kWh} = \pu{3,6 MJ}$</span>
- [ ] Calculer un **rendement**, avec des puissances ou des énergies. <span class="f">$\eta = \dfrac{P_{\text{utile}}}{P_{\text{fournie}}}$</span>
{{%/notice%}}

{{%notice type="piege" title="Le kilowattheure n'est pas une puissance"%}}
Le kilowatt mesure un débit d'énergie ; le kilowattheure, une énergie : celle que consomme un appareil de $\pu{1 kW}$ pendant $\pu{1 h}$. On multiplie, on ne divise pas : $1000 \times 3600 = \pu{3,6E6 J}$.
{{%/notice%}}

{{< documents >}}
{{< categorie "TP Python" "tp" "fa-code" >}}
{{< doc lien="https://colab.research.google.com/drive/1Spnaf9eOirMYTT5JxFcRUcGbLXnR0nuJ?usp=sharing" titre="Énergie et puissance, notebook Colab" note="consignes et codes à compléter ; compte Google nécessaire" type="code" >}}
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

Une ampoule à LED d'une puissance de $\pu{4,0 W}$ reste allumée pendant $\pu{12 h}$. L'énergie consommée vaut&nbsp;:

- [x] $\pu{1,7E5 J}$
- [x] $\pu{48 Wh}$  
- [ ] $\pu{48 J}$


##

L'énergie consommée par un dispositif est modélisée par la fonction $e(t)=E_M(1+\sin(\omega t))$ où $E_M$ est une constante. La puissance instantanée est alors donnée par&nbsp;:

- [x] $p(t)=E_M\omega\cos(\omega t)$
- [ ] $p(t)=E_M(1+\cos(\omega t))$  
- [ ] $p(t)=E_M\cos(\omega t)$



##

On a enregistré l'évolution de l'énergie fournie par un système électromécanique au cours du temps&nbsp;:

![](/tabenergie.png)

La valeur de la puissance moyenne sur un intervalle de 1 minute vaut&nbsp;:


- [x] $\pu{2,0 W}$
- [ ] $\pu{120 W}$
- [ ] $\pu{582 W}$



##

On a enregistré l'évolution de l'énergie fournie par un système électromécanique au cours du temps&nbsp;:

![](/tabenergie.png)

Pour l'intervalle de temps [50 s ; 60 s], la puissance est égale à&nbsp;:


- [ ] $\pu{55 W}$
- [ ] $\pu{120 W}$
- [x] $\pu{0 W}$


##

On a enregistré l'évolution de l'énergie fournie par un système électromécanique au cours du temps&nbsp;:

![](/tabenergie.png)

La puissance est maximale&nbsp;:

- [x] pour l'intervalle [0 s ; 10 s]
- [ ] pour l'intervalle [10 s ; 20 s]
- [ ] pour l'intervalle [20 s ; 30 s]


##

Une éolienne en mer absorbe une puissance moyenne de $\pu{5,0 MW}$ et fournit une puissance électrique moyenne de $\pu{2,0 MW}$. Son rendement vaut&nbsp;:

- [x] 40%
- [x] 0,40
- [ ] 2,5%

##

Pour une vitesse du vent de $\pu{10 m*s-1}$, une éolienne domestique a un rendement de 34%.<br>
Si la puissance absorbée vaut $\pu{5,0 kW}$, la puissance utile est égale à&nbsp;:

- [ ] $\pu{150 kW}$
- [x] $\pu{1,7 kW}$
- [ ] $\pu{0,15 kW}$


{{< /quizdown >}}

{{< sti2d-suite >}}
