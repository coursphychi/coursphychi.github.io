---
title: "Python"
date: 2021-03-06T14:23:56+01:00
weight : 20
draft: false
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
</style>

# Python


<div style="position:relative; width:800px; max-width: 100%; margin-top:-1em; margin-left: auto;margin-right: auto;box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);border-radius:10px;">
<img src="/pythonpres.jpg" style="border-radius:10px"></div>

Programmes du cours et des activités. Ils s'exécutent et se modifient directement dans cette page.

<table>
<tr>
<th>Chapitre</th>
<th>Capacité numérique du programme</th>
<th>Codes liés</th>
</tr>
<tr>
<th>Avancement</th>
<td style="text-align:left;font-style:italic;">
Déterminer la composition de l'état final d'un système siège d'une transformation chimique totale à l'aide d'un langage de programmation.
</td>
<td>
<a href="#avancement">📒</a>
</td>
</tr>
<tr>
<th>Mouvement d'un système</th>
<td style="text-align:left;font-style:italic;">
Utiliser un langage de programmation pour étudier la relation approchée entre la variation du vecteur vitesse d'un système modélisé par un point matériel entre deux instants voisins et la somme des forces appliquées sur celui-ci.
</td>
<td>
<a href="#vecteurs">📒</a>
</td>
</tr>
<tr>
<th>Mécanique et énergie</th>
<td style="text-align:left;font-style:italic;">
Utiliser un langage de programmation pour effectuer le bilan énergétique d'un système en mouvement.
</td>
<td>
<a href="#ski">📒</a>
</td>
</tr>
<tr>
<th rowspan="2">Ondes mécaniques</th>
<td style="text-align:left;font-style:italic;">
Représenter un signal périodique et illustrer l'influence de ses caractéristiques (période, amplitude) sur sa représentation.
</td>
<td>
<a href="#signal">📒</a>
</td>
</tr>
<tr>
<td style="text-align:left;font-style:italic;">
Simuler à l'aide d'un langage de programmation, la propagation d'une onde périodique.
</td>
<td>
<a href="#onde">📒</a>
</td>
</tr>
</table>

<br>

## Codes à comprendre {#comprendre}

### Avancement : déterminer l'état final d'une réaction {#avancement}

{{% notice type="info" title="Au programme" round="true" %}}
<i>Déterminer la composition de l'état final d'un système siège d'une transformation chimique totale à l'aide d'un langage de programmation.</i>
{{% /notice %}}

Comment évoluent les quantités de matière en fonction de l'avancement&nbsp;?

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt

## INITIALISATION DES VARIABLES

# coefficients stœchiométriques
# aA A + aB B -> aC C + aD D
aA = 2
aB = 3
aC = 1
aD = 2
# quantités initiales
nA = 0.05
nB = 0.06
nC = 0.01
nD = 0
# avancement maximal : le plus petit des deux quotients
xA = round(nA / aA, 12)     # avancement qui épuiserait A
xB = round(nB / aB, 12)     # avancement qui épuiserait B
xmax = min(xA, xB)

x = 0           # Initialisation de l'avancement
dx = 0.001      # Incrément d'avancement
X = [x]         # Liste stockant les valeurs successives d'avancement
NA = [nA]       # Liste stockant les quantités des matières du réactif A
NB = [nB]       # Idem pour le réactif B
NC = [nC]       # Idem pour le produit C
ND = [nD]       # Idem pour le produit D

## COEUR DU PROGRAMME

while x < xmax:
    x = min(x + dx, xmax)   # le dernier pas s'arrête exactement à xmax
    X.append(x)
    NA.append(nA - aA * x)
    NB.append(nB - aB * x)
    NC.append(nC + aC * x)
    ND.append(nD + aD * x)

## TRACÉS

plt.figure(figsize=(9,6))
plt.plot(X, NA, label='nA')
plt.plot(X, NB, label='nB')
plt.plot(X, NC, label='nC')
plt.plot(X, ND, label='nD')
plt.grid(True)
plt.xlabel('x (mol)')
plt.ylabel('n (mol)')
plt.legend()
plt.show()

## PRINT DES QUANTITÉS FINALES
print(f"\nL'avancement final vaut xmax = {xmax:.1E} mol")
if xA > xB:
    print("Le réactif limitant est B")
    NB[-1]=0
elif xA < xB:
    print("Le réactif limitant est A")
    NA[-1]=0
else:
    print("Le mélange est stœchiométrique")
    NA[-1]=NB[-1]=0
print(f"Quantités finales :\n\
NA = {NA[-1]:.1E} mol\n\
NB = {NB[-1]:.1E} mol\n\
NC = {NC[-1]:.1E} mol\n\
ND = {ND[-1]:.1E} mol\n")
{{< /runpython >}}

Seule la boucle `while` est à comprendre&nbsp;:

```python
while x < xmax:
    x = min(x + dx, xmax)   # le dernier pas s'arrête exactement à xmax
    X.append(x)
    NA.append(nA - aA * x)
    NB.append(nB - aB * x)
    NC.append(nC + aC * x)
    ND.append(nD + aD * x)
```

`while x < xmax:` signifie qu'on retourne dans la boucle tant que l'avancement maximal n'est pas atteint, autrement dit tant qu'il reste des deux réactifs.<br>
Le réactif A serait épuisé pour un avancement `nA / aA`, le réactif B pour un avancement `nB / aB`. La réaction s'arrête dès que l'un des deux manque&nbsp;: `xmax` est donc le plus petit de ces deux quotients (`round(…, 12)` efface les minuscules erreurs d'arrondi de la machine).

À chaque tour de boucle, on augmente l'avancement `x` de la petite valeur `dx`, puis on ajoute les nouvelles quantités de matière des réactifs et des produits à la fin des listes `NA`, `NB`, `NC` et `ND`. Cela revient à ajouter une nouvelle ligne au tableau d'avancement&nbsp;!

`x = min(x + dx, xmax)` empêche le dernier pas de dépasser `xmax`. Sans cette précaution, la boucle pourrait aller trop loin et donner une quantité de matière négative.

`NA[-1]` désigne la dernière valeur de la liste `NA`, c'est-à-dire la quantité finale de A (`[-1]` permet de récupérer la dernière valeur d'une liste).

### Mouvement : construire les vecteurs vitesse et variation de vitesse {#vecteurs}

{{% notice type="info" title="Au programme" round="true" %}}
<i>Utiliser un langage de programmation pour étudier la relation approchée entre la variation du vecteur vitesse d'un système modélisé par un point matériel entre deux instants voisins et la somme des forces appliquées sur celui-ci.</i>
{{% /notice %}}

#### Vecteurs vitesse

À partir d'une liste de positions, on crée la liste des vitesses.

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt

# Création de la liste des abscisses et de la liste des ordonnées
ListePoints = [
    (-2.73, 1.53), (-1.21, 3.12), (0.56, 4.29), (2.22, 4.63), (3.67, 4.24),
    (4.85, 3.28), (5.69, 1.88), (6.13, 0.19), (6.11, -1.63), (5.69, -3.29),
    (5.08, -4.32), (4.47, -4.29), (3.9, -3.26), (3.28, -1.77), (2.5, -0.38),
    (1.45, 0.4), (0.17, 0.58), (-1.27, 0.36), (-2.78, -0.06),
]
N = len(ListePoints)
X, Y = zip(*ListePoints)
X, Y = list(X), list(Y)
dt = 1/10   # durée entre deux points (s)

# Création de la liste des vecteurs vitesse :
Vx = []
Vy = []
for i in range(N-1):
    Vx.append((X[i+1]-X[i])/dt)
    Vy.append((Y[i+1]-Y[i])/dt)

# Positions des extrémités des vecteurs :
echelle = 1/15 # permet d'ajuster la taille des vecteurs
finVx = [X[i] + Vx[i]*echelle for i in range(N-1)]
finVy = [Y[i] + Vy[i]*echelle for i in range(N-1)]

# Tracés :
plt.figure(figsize=(9,9))
plt.scatter(X, Y, zorder=2)
for i in range(N-1):
    plt.annotate('',
                 xy=(finVx[i], finVy[i]),
                 xytext=(X[i], Y[i]),
                 arrowprops=dict(facecolor='#FFD932', edgecolor='#FEAE00'), zorder=1)
    plt.text(X[i] + Vx[i]*echelle - 0.1,
             Y[i] + Vy[i]*echelle + Vy[i]/abs(Vy[i])*0.1,
             f'{(Vx[i]**2+Vy[i]**2)**0.5:.1f} m/s', fontsize=9, color='#C77F00')
plt.title('Représentation des positions et des vecteurs vitesse', fontsize=14)
plt.xlim(min(X+finVx)-0.4, max(X+finVx)+0.4)
plt.ylim(min(Y+finVy)-0.4, max(Y+finVy)+0.4)
plt.show()
{{< /runpython >}}

La seule partie à comprendre est la construction des listes des deux composantes de la vitesse (on suppose ici un mouvement dans un plan)&nbsp;:

```python
Vx = []
Vy = []
for i in range(N-1):
    Vx.append((X[i+1]-X[i])/dt)
    Vy.append((Y[i+1]-Y[i])/dt)
```

En particulier, il faut retenir qu'on doit arrêter la boucle <u>avant</u> le dernier point (`N-1` plutôt que `N`) car sinon le calcul lèverait une erreur puisqu'on essaierait alors de calculer la vitesse du dernier point à partir du point d'après qui n'existe pas.

Rq : la méthode `L.append(e)` ajoute l'élément `e` à la liste `L`.

#### Vecteurs variation de vitesse

On crée les vecteurs variation de vitesse sur le même modèle, à partir de la liste des vitesses.

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt

# Création de la liste des abscisses et de la liste des ordonnées
ListePoints = [
    (-2.73, 1.53), (-1.21, 3.12), (0.56, 4.29), (2.22, 4.63), (3.67, 4.24),
    (4.85, 3.28), (5.69, 1.88), (6.13, 0.19), (6.11, -1.63), (5.69, -3.29),
    (5.08, -4.32), (4.47, -4.29), (3.9, -3.26), (3.28, -1.77), (2.5, -0.38),
    (1.45, 0.4), (0.17, 0.58), (-1.27, 0.36), (-2.78, -0.06),
]
N = len(ListePoints)
X, Y = zip(*ListePoints)
X, Y = list(X), list(Y)
dt = 1/10   # durée entre deux points (s)

# Création de la liste des vecteurs vitesse :
Vx = []
Vy = []
for i in range(N-1):
    Vx.append((X[i+1]-X[i])/dt)
    Vy.append((Y[i+1]-Y[i])/dt)

# Création de la liste des vecteurs variation de vitesse :
DVx = []
DVy = []
for i in range(N-2):
    DVx.append(Vx[i+1]-Vx[i])
    DVy.append(Vy[i+1]-Vy[i])

# Positions des extrémités des vecteurs :
echelle = 1/15 # permet d'ajuster la taille des vecteurs
finDVx = [X[i] + DVx[i]*echelle for i in range(N-2)]
finDVy = [Y[i] + DVy[i]*echelle for i in range(N-2)]

# Tracés :
plt.figure(figsize=(9,9))
plt.scatter(X, Y, zorder=2)
for i in range(N-2):
    plt.annotate('',
                 xy=(finDVx[i], finDVy[i]),
                 xytext=(X[i], Y[i]),
                 arrowprops=dict(facecolor='#1DB100', edgecolor='#017100'), zorder=1)
    plt.text(X[i] + DVx[i]*echelle - 0.1,
             Y[i] + DVy[i]*echelle + DVy[i]/abs(DVy[i])*0.1,
             f'{(DVx[i]**2+DVy[i]**2)**0.5:.1f} m/s', fontsize=9, color='#017100')
plt.title('Représentation des positions et des vecteurs variation de vitesse', fontsize=14)
plt.xlim(min(X+finDVx)-0.4, max(X+finDVx)+0.4)
plt.ylim(min(Y+finDVy)-0.4, max(Y+finDVy)+0.4)
plt.show()
{{< /runpython >}}

La partie à comprendre est la dernière boucle de calcul&nbsp;:

```python
DVx = []
DVy = []
for i in range(N-2):
    DVx.append(Vx[i+1]-Vx[i])
    DVy.append(Vy[i+1]-Vy[i])
```

Attention, on s'arrête maintenant avant l'avant-dernier point (`N-2`) puisqu'on n'a pas pu calculer la vitesse du dernier point dans le code précédent.

{{% notice type="tip" title="Obtenir une liste de points avec GeoGebra" collapse="true" round="true" %}}
- placer quelques points dans la fenêtre graphique&nbsp;;
- saisir la commande `Spline(liste des points)`&nbsp;;
- saisir `Sample = Sequence[ Point(a, k), k, 0, 1, 0.2 ]` en supposant que la courbe produite par `Spline` s'appelle `a`&nbsp;;
- glisser `Sample` dans le tableur&nbsp;;
- copier la ligne du tableur contenant les points.
{{% /notice %}}

---

## Autres programmes, par chapitre {#autres}

### Oxydo-réduction {#oxydo}

#### Activité «&nbsp;[Hémoglobine](/act-hemoglobine.pdf)&nbsp;» {#hemoglobine}

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt

# Oxydation des ions Fe2+ par les ions MnO4-

ni_MnO4 = 2.0       # quantité de matière initiale de permanganate MnO4- en mmol
ni_Ferreux = 10     # quantité de matière initiale d'ions Fe2+ en mmol
ni_Ferrique = 0     # quantité de matière initiale d'ions Fe3+ en mmol
ni_Mn2 = 0          # quantité de matière initiale d'ions Mn2+ en mmol
# H2O solvant (non simulé)
# H+ en large excès (non simulé)

n_MnO4 = [ni_MnO4]
n_Ferreux = [ni_Ferreux]
n_Ferrique = [ni_Ferrique]
n_Mn2 = [ni_Mn2]

avancement = [0]
x = 0

while n_MnO4[-1] > 0 and n_Ferreux[-1] > 0:
    x = x + 0.05
    n_MnO4.append(ni_MnO4 - 1 * x)
    n_Ferreux.append(ni_Ferreux - 5 * x)
    n_Mn2.append(ni_Mn2 + 1 * x)
    avancement.append(x)

xmax = avancement[-1]

# Tracé du graphe
plt.plot(avancement, n_MnO4, 'gx', label='MnO4−')
plt.plot(avancement, n_Ferreux, 'r+', label='Fe2+')
plt.xlabel('avancement x (mmol)')
plt.ylabel('quantités de matière (mmol)')
plt.title('Évolution des quantités de matière')
plt.legend()
plt.grid(True)
plt.show()
{{< /runpython >}}

---

### Combustions {#combustions}

#### Activité «&nbsp;[Biomasse](/act-combu3.pdf)&nbsp;» {#biomasse}

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
especes = ["2,2,4-trimethylpentane", "O2", "CO2", "H2O"]
coefficients = [-1, -25/2, 8, 9]
qi = [2., 5., 0., 0.]                                   # Quantités de matières initiales en moles
qf = qi[:]                                              # Quantités de matière à l'instant t = 0
                                                        # identiques aux quantités initiales
pas = 0.00001                                           # Pas de la simulation en moles

x = 0                                                   # Avancement initial en moles
while qf[0] > 0 and qf[1] > 0:                          # Tant que la condition est vraie
    x = x + pas                                         # L'avancement augmente de la valeur du pas
    for i in range(4):                                  # Pour chacune des 4 espèces
        qf[i] = qi[i] + coefficients[i] * x             # Calcul des nouvelles quantités de matière

print("====== Etat Final ======")
for i in range(4):                                      # Pour chacune des 4 espèces
    print("{} : {:.3f}".format(especes[i], qf[i]))      # On affiche la quantité
                                                        # matière à l'état final
                                                        # avec 3 chiffres après la virgule
print("Avancement final : xf = {:.3f} mol".format(x))   # On affiche l'avancement final
{{< /runpython >}}

---

### Mouvement d'un système {#mouvement}

#### Activité «&nbsp;[Montagnes russes](/act-variationvitesse.pdf)&nbsp;» {#russes}

La ligne 22 est à compléter avant d'exécuter le programme.

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
# Modélisation de la trajectoire d'un train de parc d'attraction lors de son lancement
# Importation de librairie
import matplotlib.pyplot as plt

# Déclaration des listes de coordonnées
x, v_x, Dv_x = [], [], []
y = [0, 0, 0, 0, 0, 0, 0]

# Durée entre chaque point de la trajectoire
Dt = 0.5

# Calcul des coordonnées des points par modélisation
for k in range(0, 7):
    t = k * Dt
    x.append(5.54 * t**2)

# Représentation des points de la trajectoire
plt.plot(x, y, '+', markersize=8)

# Calcul des coordonnées des vecteurs vitesse et vecteurs variation de vitesse en chaque point
for k in range(0, 6):
    v_x.append(...)  # Les valeurs doivent être définies
for k in range(0, 5):
    Dv_x.append(v_x[k+1] - v_x[k])

# Tracé des vecteurs variation de vitesse aux points M2 et M4
facteur = 2  # Facteur d'échelle des vecteurs
plt.quiver(x[2], y[2], Dv_x[2]*facteur, 0, color="red", scale=1, scale_units='xy')
plt.quiver(x[4], y[4], Dv_x[4]*facteur, 0, color="red", scale=1, scale_units='xy')
# Tracé d'un vecteur légende pour les vecteurs variation de vitesse
plt.quiver(0, 0.1, 5*facteur, 0, color="red", scale=1, scale_units='xy')
plt.text(11, 0.1, 'Vecteur légende', fontsize=10, verticalalignment='center')
plt.text(3, 0.095, '5 m/s', fontsize=10, verticalalignment='center')

# Configurer l'aspect du graphique
plt.xlabel("x (en m)")
plt.ylabel("y (en m)")
plt.title("Trajectoire du train et vecteurs Δv en certains points")
plt.show()
{{< /runpython >}}

#### Activité «&nbsp;[Frottements fluides](/act-frottements.pdf)&nbsp;» {#frottements}

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
# Altitudes successives du point M (m) et durée entre deux positions (s)
Z = [0, 0.034, 0.090, 0.165, 0.237, 0.310, 0.381, 0.454, 0.526]
Dt = 0.12

# Vitesses
Vz = []
for i in range(len(Z)-1):
    Vz = Vz + [(Z[i+1]-Z[i])/Dt]

# Variations de vitesse (ligne 28 de l'énoncé)
DVz = []
for i in range(len(Z)-2):
    DVz = DVz + [(Vz[i+1]-Vz[i])]

# Produit m * Delta v / Delta t (ligne 31 de l'énoncé)
produit = []
for i in range(len(DVz)):
    produit = produit + [0.050*DVz[i]]
for i in range(len(DVz)):
    print(f'Au point {i+1}, m * Delta v / Delta t vaut {round(produit[i],3)} kg.m/s2')
{{< /runpython >}}

---

### Électricité et énergie {#elec}

#### Activité «&nbsp;[Électroménager](/act-elec1.pdf)&nbsp;» {#electromenager}

Les lignes 3, 5 et 6 sont à compléter avant d'exécuter le programme.

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt
#liste des valeurs de temps en secondes
temps=
#liste des valeurs des écarts de températures en °C
ecart_T=
plt.plot(    ,    ,'r+')
#tracé de ecart_T en fonction du temps
plt.grid(True)   #affiche une grille sur le graphe
plt.xlabel("t en s") #nom de l'abcisse
plt.ylabel("écart température en degrés") #nom de l'ordonnée
plt.title("Écart température en fonction du temps")
plt.savefig('graphe2.png',dpi=150)
plt.show()
{{< /runpython >}}

#### Activité «&nbsp;[Une éolienne à la maison](/act-elec2.pdf)&nbsp;» {#eolienne}

Les durées sont à donner en heures, avec un point comme séparateur décimal.

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
# Bilan consommation électrique journalière
# pack1 = appareils de puissance 2,5 kW
# pack2 = appareils de puissance 1 kW
# pack3 = appareils de puissance 0,1 kW
t_1 = float(input('durée journalière utilisation du pack1 : '))
t_2 = float(input('durée journalière utilisation du pack2 : '))
t_3 = float(input('durée journalière utilisation du pack3 : '))
E_1 = 2.5*t_1
E_2 = 1*t_2
E_3 = 0.1*t_3
E_totale_consommée = E_1+E_2+E_3
# 1 kWh coûterait 0,25 euros
Economie_journaliere = E_totale_consommée * 0.25
print("L'énergie électrique du pack1 vaut E_1 = ",E_1,"kWh")
print("L'énergie électrique du pack2 vaut E_2 = ",E_2,"kWh")
print("L'énergie électrique du pack3 vaut E_3 = ",E_3,"kWh")
print("L'économie réalisée vaut", Economie_journaliere,'euros')
{{< /runpython >}}

#### Activité «&nbsp;[Voiture électrique](/act-elec3.pdf)&nbsp;» {#voiture}

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
v = float(input("Entrez la vitesse moyenne habituelle du véhicule en km/h "))
D1 = float(input("Entrez la distance à parcourir avec votre véhicule en km "))

# d représente la distance maximale théorique que peut parcourir le véhicule en fonction de la vitesse moyenne v
d = -2.913 * v + 530.2
D2 = d - D1

if d < D1:
    print("si vous roulez à la même vitesse que d'habitude vous ne pourrez pas parcourir la distance prévue")
elif d == D1:
    print("votre batterie sera totalement déchargée à la fin de votre parcours si vous roulez à la vitesse moyenne habituelle")
else:
    print(f"Après votre voyage vous pourrez encore parcourir une distance de {D2:.2f} km")
{{< /runpython >}}

---

### Mécanique et énergie {#egiemeca}

#### Activité «&nbsp;[Ski de vitesse](/act-egiemeca2.pdf)&nbsp;» {#ski}

{{% notice type="info" title="Au programme" round="true" %}}
<i>Utiliser un langage de programmation pour effectuer le bilan énergétique d'un système en mouvement.</i>
{{% /notice %}}

Code du sujet&nbsp;:

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt

m = 0.220     # valeur de m en kg
alpha = 0.2618    # valeur de alpha en radian


# liste des dates relevées, des positions, des vitesses et des altitudes
tps = [0.000, 0.100, 0.200, 0.300, 0.400, 0.500, 0.600, 0.700, 0.800]
pos = [0.000, 0.019, 0.076, 0.171, 0.303, 0.474, 0.682, 0.928, 1.212]
vit = [0.000, 0.3789, 0.7578, 1.1367, 1.5156, 1.8945, 2.2734, 2.6523, 3.0312]
alt = [1.000, 0.991, 0.962, 0.915, 0.848, 0.763, 0.659, 0.536, 0.394]

Ec = [1/2*m*v**2 for v in vit]     # crée la liste Ec




plt.grid(True)
plt.plot(tps,Ec,"ro-", label="Ec en J")



plt.xlabel("t en s")
plt.ylabel("Ec en J")

plt.title("Bilan énergétique")
plt.savefig("fig1.png",dpi=150)
plt.show()
{{< /runpython >}}

{{% notice type="correction" title="Programme complet, avec les trois énergies" collapse="true" round="true" %}}

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import matplotlib.pyplot as plt

m = 0.220     # valeur de m en kg
alpha = 0.2618    # valeur de alpha en radian
g = 9.8

# liste des dates relevées, des positions, des vitesses et des altitudes
tps = [0.000, 0.100, 0.200, 0.300, 0.400, 0.500, 0.600, 0.700, 0.800]
pos = [0.000, 0.019, 0.076, 0.171, 0.303, 0.474, 0.682, 0.928, 1.212]
vit = [0.000, 0.3789, 0.7578, 1.1367, 1.5156, 1.8945, 2.2734, 2.6523, 3.0312]
alt = [1.000, 0.991, 0.962, 0.915, 0.848, 0.763, 0.659, 0.536, 0.394]

Ec = [1/2*m*v**2 for v in vit]     # crée la liste Ec
Ep = [m*g*z for z in alt]
Em = [ec+ep for (ec,ep) in zip(Ec,Ep)]

plt.grid(True)
plt.plot(tps,Ec,"ro-", label="Ec en J")
plt.plot(tps,Ep,"bv-", label="Epp en J")
plt.plot(tps,Em,"g*-", label="Em en J")

plt.legend()

plt.xlabel("t en s")

plt.title("Bilan énergétique")
plt.savefig("fig2.png",dpi=150)
plt.show()
{{< /runpython >}}

{{% /notice %}}

#### Cycliste {#cycliste}

Énergies cinétique et potentielle d'un cycliste qui monte un col à vitesse constante&nbsp;:

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
#----Importation du module graphique--------------
import matplotlib.pyplot as plt

#----Initialisation des constantes----------------
m = 75               # masse du système S en kg
g = 9.8             # intensité du champ de pesanteur en N/kg
v = 20.869/3.6               # vitesse moyenne de Froome en m/s

#----Création des listes de valeurs des énergies et de l'altitude z
altitudes = []
Ec = []             # Énergie cinétique
Epp = []            # Énergie potentielle de pesanteur

#----Construction des listes de valeurs des énergies et de l'altitude
for z in range(0, 1501, 100):  # de 0 à 1500 m, tous les 100 m
    altitudes.append(z)
    Ec.append(0.5*m*v**2)    # énergie cinétique
    Epp.append(m*g*z)        # énergie potentielle de pesanteur

#----Tracés des courbes des énergies
plt.figure(1)
plt.plot(altitudes, Epp, 'k.', label='énergie potentielle de pesanteur')
plt.legend(loc='lower right')
plt.grid()
plt.xlabel('altitude en m')
plt.ylabel('Énergie en J')
plt.savefig("fig1.png",dpi=150)

plt.figure(2)
plt.plot(altitudes, Ec, 'k.', label='énergie cinétique')
plt.legend(loc='lower right')
plt.grid()
plt.xlabel('altitude en m')
plt.ylabel('Énergie en J')
plt.savefig("fig2.png",dpi=150)

plt.show()
{{< /runpython >}}

#### Jet d'eau {#jet}

Énergies d'une goutte d'eau pendant sa montée, avec une force de frottement constante&nbsp;:

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import numpy as np
import matplotlib.pyplot as plt

# Echelle de l'axe des abscisses
t = np.linspace(0, 4.88, 100)

# Définition des constantes
m = 34e-6    # masse d'une goutte d'eau en kg
g = 9.81     # champ de pesanteur en m/s^2
v0 = 55.6    # vitesse initiale en m/s
f = 1.24 * m # force de frottement proportionnelle à la masse

# Expressions de la vitesse et de l'altitude
v = -(g + f/m) * t + v0
z = -0.5 * (g + f/m) * t**2 + v0 * t

# Expressions des énergies
Ec = 0.5 * m * v**2           # énergie cinétique
Ep = m * g * z                # énergie potentielle
Em = Ec + Ep                  # énergie mécanique totale

# Courbes des énergies
plt.plot(t, Ec, 'r-.', label="Ec")
plt.plot(t, Ep, 'b--', label="Ep")
plt.plot(t, Em, 'g-', label="Em")

plt.xlabel("Temps (en s)")
plt.ylabel("Energies (en J)")
plt.legend()
plt.savefig("fig1.png",dpi=150)
plt.show()
{{< /runpython >}}

---

### Ondes mécaniques {#ondes}

#### Signal périodique {#signal}

{{% notice type="info" title="Au programme" round="true" %}}
<i>Représenter un signal périodique et illustrer l'influence de ses caractéristiques (période, amplitude) sur sa représentation.</i>
{{% /notice %}}

Comment la période et l'amplitude modifient-elles l'allure d'un signal sinusoïdal&nbsp;?

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import numpy as np
import matplotlib.pyplot as plt

def signal(t, A, T):                    # signal sinusoïdal d'amplitude A et de période T
    return A * np.sin(2*np.pi * t/T)

t = np.linspace(0, 10, 1000)            # 1000 dates entre 0 et 10 ms

# Signal de référence
A = 2.0     # amplitude en V
T = 4.0     # période en ms

plt.figure(figsize=(9,8))

# Influence de la période
plt.subplot(2, 1, 1)
plt.plot(t, signal(t, A, T), 'b-', label=f'A = {A} V, T = {T} ms')
plt.plot(t, signal(t, A, T/2), 'r--', label=f'A = {A} V, T = {T/2} ms')
plt.title('Même amplitude, deux périodes')
plt.ylabel('tension (V)')
plt.ylim(-5, 5)
plt.grid(True)
plt.legend(loc='upper right')

# Influence de l'amplitude
plt.subplot(2, 1, 2)
plt.plot(t, signal(t, A, T), 'b-', label=f'A = {A} V, T = {T} ms')
plt.plot(t, signal(t, A/2, T), 'r--', label=f'A = {A/2} V, T = {T} ms')
plt.title('Même période, deux amplitudes')
plt.xlabel('temps (ms)')
plt.ylabel('tension (V)')
plt.ylim(-5, 5)
plt.grid(True)
plt.legend(loc='upper right')

plt.tight_layout()
plt.show()
{{< /runpython >}}

Tout tient dans la fonction `signal`&nbsp;:

- quand `t` augmente d'une période `T`, le quotient `t/T` augmente de 1 et l'angle `2*np.pi*t/T` augmente de $2\pi$, c'est-à-dire d'un tour complet&nbsp;: le sinus reprend la même valeur. Diviser `T` par deux, c'est donc faire tenir deux fois plus de motifs dans la même durée&nbsp;;
- le sinus reste compris entre -1 et 1&nbsp;: le multiplier par `A` donne une courbe comprise entre `-A` et `A`.

#### Onde périodique {#onde}

{{% notice type="info" title="Au programme" round="true" %}}
<i>Simuler à l'aide d'un langage de programmation, la propagation d'une onde périodique.</i>
{{% /notice %}}

On secoue régulièrement l'extrémité d'une longue corde. Chaque point refait le mouvement de cette source, mais plus tard&nbsp;: la perturbation, qui se déplace à la célérité `c`, met une durée `x/c` pour atteindre le point d'abscisse `x`. Le mouvement de ce point à la date `t` est donc celui qu'avait la source à la date `t - x/c`&nbsp;:

```python
def onde(x, t):
    return source(t - x/c)
```

Cette fonction dépend de deux variables. On peut donc fixer la date et regarder toute la corde, ou bien fixer un point et le suivre au cours du temps&nbsp;:

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import numpy as np
import matplotlib.pyplot as plt

A = 2.0     # amplitude en cm
T = 0.8     # période en s
c = 2.0     # célérité en m/s
xM = 1.2    # abscisse du point M en m

def source(t):                          # mouvement de la source, placée en x = 0
    return A * np.sin(2*np.pi * t/T)

# Le point d'abscisse x imite la source avec un retard x/c
def onde(x, t):
    return source(t - x/c)

plt.figure(figsize=(9,8))

# Photographie : toute la corde, à la date t = 0
x = np.linspace(0, 5, 1000)             # abscisses en m
plt.subplot(2, 1, 1)
plt.plot(x, onde(x, 0), 'b-')
plt.title('Photographie de la corde à la date t = 0')
plt.xlabel('x (m)')
plt.ylabel('y (cm)')
plt.grid(True)

# Film du point M : un seul point, à toutes les dates
t = np.linspace(0, 2.5, 1000)           # dates en s
plt.subplot(2, 1, 2)
plt.plot(t, onde(xM, t), 'r-')
plt.title(f'Mouvement du point M (x = {xM} m)')
plt.xlabel('t (s)')
plt.ylabel('y (cm)')
plt.grid(True)

plt.tight_layout()
plt.show()
{{< /runpython >}}

Les deux courbes se ressemblent, mais leurs axes horizontaux diffèrent&nbsp;: sur la première, un motif s'étend sur une longueur d'onde, $\lambda=\pu{1,6 m}$&nbsp;; sur la seconde, il dure une période, $T=\pu{0,8 s}$. On retrouve $\lambda = c\times T$&nbsp;: pendant une période, l'onde avance d'une longueur d'onde.

Il reste à enchaîner les photographies pour voir l'onde se propager (le calcul des images prend quelques secondes&nbsp;; le bouton «&nbsp;▶&nbsp;» lance ensuite l'animation)&nbsp;:

{{< runpython lang="pyodide" height="auto" theme="dark" >}}
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

A = 2.0     # amplitude en cm
T = 0.8     # période en s
c = 2.0     # célérité en m/s
xM = 1.2    # abscisse du point M en m

def source(t):                          # mouvement de la source, placée en x = 0
    return A * np.sin(2*np.pi * t/T)

# Le point d'abscisse x imite la source avec un retard x/c
def onde(x, t):
    return source(t - x/c)

x = np.linspace(0, 5, 300)              # abscisses en m
N = 20                                  # nombre d'images pour une période

figure = plt.figure(figsize=(8,4), dpi=90)

def image(i):                           # dessine la corde à la date t = i*T/N
    t = i * T/N
    plt.cla()                           # efface l'image précédente
    plt.plot(x, onde(x, t), 'b-')
    plt.plot(0, onde(0, t), 'ko', label='source')
    plt.plot(xM, onde(xM, t), 'ro', label='point M')
    plt.ylim(-2*A, 2*A)
    plt.xlabel('x (m)')
    plt.ylabel('y (cm)')
    plt.legend(loc='upper right')
    plt.grid(True)
    plt.tight_layout()

# Les N images défilent en boucle, à la vitesse réelle
animation = FuncAnimation(figure, image, frames=N, interval=1000*T/N)
with open('onde.html', 'w') as fichier:
    fichier.write(animation.to_jshtml())
plt.close()
{{< /runpython >}}

L'onde avance, mais le point M ne fait que monter et descendre&nbsp;: la corde n'est pas emportée par l'onde.

{{% notice type="tip" title="À essayer" round="true" %}}

- Doubler la période `T`&nbsp;: que devient la longueur d'onde&nbsp;? Et si l'on double plutôt la célérité `c`&nbsp;?
- Placer M en `xM = 1.6`, puis en `xM = 0.8`&nbsp;: comparer son mouvement à celui de la source.
- Remplacer `t - x/c` par `t + x/c`&nbsp;: dans quel sens l'onde se propage-t-elle&nbsp;?

{{% /notice %}}

#### Activité «&nbsp;[Épicentre](/act-seisme.pdf)&nbsp;» {#epicentre}

Code du sujet. Une fois la carte affichée, le bouton «&nbsp;−&nbsp;» permet de voir les cercles en entier.

{{< runpython lang="pyodide" height="auto" theme="dark" packages="folium<2" >}}
# Ce programme en langage Python permet de positionner l'épicentre d'un séisme à partir de stations de sismographie.

# Importe la bibliothèque folium qui contient les éléments de carte
import folium

# Crée une carte que l'on nomme CarteEpicentre
# Cette carte est centrée sur la latitude et la longitude indiquées dans
# location = [,] et zoom_start donne la valeur du zoom utilisée pour la carte
CarteEpicentre = folium.Map(location=[10,-60], zoom_start=5)

# Crée des tableaux de valeurs avec la latitude, la longitude, le nom, et la distance à l'épicentre
# pour chaque station de sismographie
lat = [10.491, 18.54, 16.2786]
long = [-66.832, -72.32, -61.504]
nom_station = ['LFCV', 'HPAP', 'GCAPE']
distance_epicentre = [1.93, 2.39]

# Crée 3 icones (3 marqueurs) sur la carte, avec nom et position des stations
for i in range(3):
    folium.Marker([lat[i],long[i]], popup=folium.Popup(nom_station[i]), icon=folium.Icon(color='red',icon='flag')).add_to(CarteEpicentre)

# Crée 2 cercles de rayon L autour des stations LFCV et HPAP
# Le rayon doit être exprimé en m
for i in range(2):
    folium.Circle([lat[i],long[i]], radius=distance_epicentre[i]*1E6, color='red').add_to(CarteEpicentre)

# Enfin on crée un fichier dans un format lisible par l'utilisateur
CarteEpicentre.save('CarteFinale.html')
{{< /runpython >}}

{{% notice type="correction" title="Programme complété" collapse="true" round="true" %}}

{{< runpython lang="pyodide" height="auto" theme="dark" packages="folium<2" >}}
# Ce programme en langage Python permet de positionner l'épicentre d'un séisme à partir de stations de sismographie.

# Importe la bibliothèque folium qui contient les éléments de carte
import folium

# Crée une carte que l'on nomme CarteEpicentre
# Cette carte est centrée sur la latitude et la longitude indiquées dans
# location = [,] et zoom_start donne la valeur du zoom utilisée pour la carte
CarteEpicentre = folium.Map(location=[10,-60], zoom_start=5)

# Crée des tableaux de valeurs avec la latitude, la longitude, le nom, et la distance à l'épicentre
# pour chaque station de sismographie
lat = [10.491, 18.54, 16.2786]
long = [-66.832, -72.32, -61.504]
nom_station = ['LFCV', 'HPAP', 'GCAPE']
distance_epicentre = [1.93, 2.39, 2.78]

# Crée 3 icones (3 marqueurs) sur la carte, avec nom et position des stations
for i in range(3):
    folium.Marker([lat[i],long[i]], popup=folium.Popup(nom_station[i]), icon=folium.Icon(color='red',icon='flag')).add_to(CarteEpicentre)

# Crée 3 cercles de rayon L autour des trois stations
# Le rayon doit être exprimé en m
for i in range(3):
    folium.Circle([lat[i],long[i]], radius=distance_epicentre[i]*1E6, color='red').add_to(CarteEpicentre)

# Enfin on crée un fichier dans un format lisible par l'utilisateur
CarteEpicentre.save('CarteFinale.html')
{{< /runpython >}}

{{% /notice %}}
