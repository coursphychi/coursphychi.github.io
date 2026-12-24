---
title: "Transport de l'électricité"
date: 2021-03-06T14:23:56+01:00
weight : 17
draft: false
---

{{< sti2d-tete >}}

<div class="ch"><a class="ch-carte" href="/pylones.png"><img src="/pylones.png" alt="Câbles, pylônes et cartes du réseau : très haute, haute, moyenne et basse tension"></a></div>

## Savoir et savoir-faire

{{%notice type="coeur"%}}
- [ ] Schématiser l'organisation du **transport** et de la **distribution** de l'**énergie électrique** pour une ligne monophasée.
- [ ] Citer les caractéristiques essentielles du **réseau de distribution**. <span class="f">230 V, 50 Hz</span>
- [ ] Relier le **facteur de puissance** d'un équipement aux **pertes en ligne** : à puissance égale, plus $k$ est petit, plus le courant est grand. <span class="f">$I = \dfrac{P}{k U}$</span>
- [ ] Citer les rôles du **transformateur** : élever la tension, l'abaisser, isoler (isolation galvanique). <span class="f">$m = \dfrac{U_2}{U_1} = \dfrac{N_2}{N_1}$</span>
- [ ] Expliquer pourquoi **augmenter la tension** de distribution **diminue les pertes** dans les lignes. <span class="f">$P_J = R I^2$</span>
- [ ] Exploiter des documents sur les **seuils de dangerosité** du courant électrique.
- [ ] Citer des dispositifs de **protection des personnes** : isolation, très basse tension, **disjoncteur différentiel**.
- [ ] Citer des dispositifs de **protection des matériels** : **fusible** et **disjoncteur**.
{{%/notice%}}

{{%notice type="piege" title="Faut-il augmenter ou diminuer U ?"%}}
Avec $P_J = R I^2$, il faut diminuer $I$, donc **augmenter** $U$. Mais on peut aussi écrire $P_J = \dfrac{U_R^2}{R}$ : faudrait-il alors diminuer la tension ?

Non, car $U_R$ n'est pas la tension $U$ de la ligne. C'est la petite tension **perdue le long du câble** : $U_R = R I$.

| pour transporter 10 kW, câble de $\pu{1 \Omega}$ | ligne à 1 000 V | ligne à 100 000 V |
|---|---|---|
| courant $I = P/U$ | 10 A | 0,1 A |
| tension perdue $U_R = RI$ | 10 V | 0,1 V |
| puissance perdue $U_R^2/R$ | 100 W | 0,01 W |

Une tension 100 fois plus grande, des pertes 10 000 fois plus petites.
{{%/notice%}}

{{< documents >}}
{{< categorie "TP" >}}
{{< doc lien="/tptransfo.pdf" titre="Transformateur" >}}
{{< /categorie >}}
{{< categorie "Activité" >}}
{{< doc lien="/acttransport.pdf" titre="Lignes à haute tension" >}}
{{< /categorie >}}
{{< categorie "Sécurité" "plus" "fa-bolt" >}}
{{< doc lien="https://www.inrs.fr/dms/inrs/CataloguePapier/ED/TI-ED-6344/ed6344.pdf" titre="10 règles élémentaires de sécurité" note="INRS" >}}
{{< doc lien="https://www.inrs.fr/dms/inrs/CataloguePapier/ED/TI-ED-6345/ed6345.pdf" titre="L'électricité et ses dangers" note="INRS, plus complet" >}}
{{< /categorie >}}
{{< categorie "Pour creuser" >}}
{{< doc lien="https://culturesciencesphysique.ens-lyon.fr/ressource/chiffres-energie-transport-elec.xml" titre="Le transport de l'électricité en chiffres" note="ENS de Lyon" >}}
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

Sur les plus longues distances (liaisons inter-régions ou inter-pays), la tension peut être portée jusqu'à $\pu{400000 V}$&nbsp;.

- [x] Vrai
- [ ] Faux

##

Pour une utilisation domestique, la valeur efficace de la tension monophasée vaut&nbsp;:

- [x] 230 V
- [ ] 400 V
- [ ] 12 V

##

Le transport de l'énergie électrique se fait à haute tension pour&nbsp;:

- [x] diminuer l'intensité des courants de ligne
- [x] diminuer les pertes en ligne
- [ ] augmenter la puissance transportée

##

Une ligne de longueur $\pu{4,0 km}$ a une résistance de $\pu{0,45 \Omega*km-1}$.<br> Elle est parcourue par un courant d'intensité efficace $\pu{I = 134 A}$.<br>La puissance dissipée par effet Joule est égale à&nbsp;:

- [x] $\pu{32 kW}$
- [ ] $\pu{2,4E2 W}$
- [ ] $\pu{59 W}$

##

Pour passer d'une tension de 20&nbsp;kV à 400&nbsp;kV, on utilise&nbsp;:

- [x] un transformateur élévateur de tension
- [ ] un poste de distribution
- [ ] un interrupteur à haute tension 

> https://presentationssite.github.io/tsti/transport/#/3


##

Un transformateur est constitué de $N_1=500$ spires au primaire et $N_2 = 50$ spires au secondaire.

- [x] son rapport de transformation $m$ vaut 0,1
- [ ] son rapport de transformation $m$ vaut 10
- [ ] son rapport de transformation $m$ vaut 1


##

On applique au primaire d'un transformateur ayant un $m$ valant 0,02 une tension efficace $U_1=\pu{20 kV}$.

- [x] la tension efficace au secondaire vaut 400 V
- [ ] la tension efficace au secondaire vaut 230 V
- [ ] la tension efficace au secondaire vaut 0,4 V


##

Un transformateur fonctionne pour des tensions&nbsp;:

- [ ] continues
- [x] alternatives
- [x] sinusoïdales

##

Un fusible de calibre 2&nbsp;A est installé sur un grille-pain.

- [ ] il protège la personne qui utilise le grille-pain
- [x] il protège le grille-pain contre une surintensité
- [x] il coupe le circuit si l'intensité efficace dépasse 2&nbsp;A.


##

Un disjoncteur différentiel associé à une prise de terre&nbsp;:

- [ ] protège les personnes de l'électrisation
- [x] protège les personnes de l'électrocution 
- [ ] coupe le circuit en cas de surintensité

##

Dans une salle de bain, la valeur efficace de la tension de sécurité vaut&nbsp;:

- [ ] 230 V
- [x] 25 V
- [ ] 50 V

##

Dans une salle de TP, la valeur efficace de la tension de sécurité vaut&nbsp;:

- [ ] 230 V
- [ ] 25 V
- [x] 50 V

{{< /quizdown >}}

{{< sti2d-suite >}}
