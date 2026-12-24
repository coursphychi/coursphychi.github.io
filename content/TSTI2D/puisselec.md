---
title: "Puissance électrique"
date: 2021-03-06T14:23:56+01:00
weight : 8
draft: false
---

{{< sti2d-tete >}}

## Savoir et savoir-faire

{{%notice type="coeur"%}}
- [ ] Passer de la valeur maximale à la valeur **efficace** en régime sinusoïdal. <span class="f">$U_{\text{eff}} = \dfrac{U_{\text{max}}}{\sqrt{2}}$</span>
- [ ] Définir la **puissance apparente** $S$, en voltampères. <span class="f">$S = U \times I$</span>
- [ ] Savoir que la puissance apparente est une **grandeur de dimensionnement** d'une installation ou d'un équipement électrique.
- [ ] Définir la **puissance active** $P$, en watts : la valeur moyenne de $u(t)\times i(t)$. <span class="f">$P = k \times U \times I$</span>
- [ ] Calculer le **facteur de puissance** $k$ d'un récepteur en régime sinusoïdal. <span class="f">$k = \dfrac{P}{S}$</span>
{{%/notice%}}

{{%notice type="note" title="Que lit-on sur un multimètre ?"%}}
En mode continu (DC, ⎓), le voltmètre et l'ampèremètre donnent la valeur **moyenne** : 0 V sur une prise du secteur. En mode alternatif (AC, ∿), ils donnent la valeur **efficace** : 230 V.
{{%/notice%}}

{{< documents >}}
{{< categorie "TP" >}}
{{< doc lien="/tpfactpuiss.pdf" titre="Facteur de puissance" >}}
{{< /categorie >}}
{{< categorie "Python" "tp" "fa-code" >}}
{{< doc lien="https://colab.research.google.com/drive/1dnu9TQhB5rtaSxEl4LWKIe76ZJp0BzTU?usp=sharing" titre="Calculer une puissance active, notebook Colab" note="à partir des enregistrements de la tension et de l'intensité ; compte Google nécessaire" type="code" >}}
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

La relation qui permet de calculer la puissance active consommée par un dipôle est&nbsp;:

- [x] $P = kUI$
- [ ] $P = UI$
- [ ] $P = UI/k$

##

La relation qui permet de calculer la puissance apparente consommée par un dipôle est&nbsp;:

- [ ] $S = kUI$
- [x] $S = UI$
- [ ] $S = UI/k$

##

La relation qui permet de calculer le facteur de puissance est&nbsp;:

- [x] $k = P/S$
- [ ] $k = S/P$
- [ ] $k = PS$

##

Dans les relations donnant la puissance active $P$ et la puissance apparente $S$, les valeurs de la tension et de l'intensité sont&nbsp;:

- [x] les valeurs efficaces
- [ ] les valeurs moyennes
- [ ] les valeurs maximales



##

Une résistance soumise à une tension efficace de $\pu{45 V}$ et parcourue par une intensité efficace de $\pu{8,3 A}$ dissipe une puissance de&nbsp;:


- [x] $\pu{3,7E2 W}$
- [ ] $\pu{5,4 W}$
- [ ] $\pu{0,18 W}$



##

Un dipôle purement capacitif ou inductif&nbsp;:


- [ ] consomme de la puissance active
- [ ] ne fonctionne pas en régime sinusoïdal
- [x] ne consomme pas de puissance active


##

Pour un dipôle, on a&nbsp;:<br>
tension aux bornes (en V) : $u(t)=110\sqrt{2}\cos(314t)$<br>
intensité du courant (en A) : $i(t)=8\sqrt{2}\cos(314t-1,25)$<br>

- [x] la tension efficace aux bornes de ce dipôle vaut 110 V
- [ ] la tension efficace aux bornes de ce dipôle vaut 156 V
- [ ] la tension efficace aux bornes de ce dipôle vaut 8 V


##

Pour un dipôle, on a&nbsp;:<br>
tension aux bornes (en V) : $u(t)=110\sqrt{2}\cos(314t)$<br>
intensité du courant (en A) : $i(t)=8\sqrt{2}\cos(314t-1,25)$<br>
<br>
Pour ce dipôle, l'intensité efficace vaut&nbsp;:

- [x] 8 A
- [ ] 11 A
- [ ] 110 A

##

Que vaut la puissance apparente&nbsp;:

- [ ] $S = \pu{1760 VA}$
- [x] $S = \pu{880 VA}$
- [ ] $S = \pu{440 VA}$

##

On a représenté ci-dessous la puissance instantanée $p(t)$&nbsp;:
![](/puissactivequiz.png)
La puissance active consommée par le dipôle vaut&nbsp;:

- [x] $P = \pu{0,28 kW}$
- [ ] $P = \pu{1,16 kW}$
- [ ] $P = \pu{400 W}$


##

Le facteur de puissance vaut alors&nbsp;:

- [x] $k = 0,32$
- [ ] $k = 3,1$
- [ ] $k = 0,64$


##

Un dipôle qui absorbe une puissance active de $\pu{2,3 kW}$ et une puissance apparente de $\pu{3,5 kVA}$ a un facteur de puissance égal à&nbsp;:

- [ ] 1,5
- [x] 0,66
- [ ] 0,34


##

Pour mesurer une puissance active, on utilise&nbsp;:

- [ ] un voltmètre et un ampèremètre
- [x] un wattmètre
- [ ] un ohmmètre

##

Pour mesurer une puissance apparente, on utilise&nbsp;:

- [x] un voltmètre et un ampèremètre
- [ ] un wattmètre
- [ ] un ohmmètre

{{< /quizdown >}}

{{< sti2d-suite >}}
