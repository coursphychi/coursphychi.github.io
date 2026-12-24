# Tableau « Documents » des pages de chapitre

Trois raccourcis Hugo (`layouts/shortcodes/`) produisent le tableau coloré.
Une page qui les utilise charge toute seule `css/chapitre.css` et `js/titre.js` :
rien à ajouter dans le front matter.

```
{{< documents >}}
{{< categorie "TP" >}}
{{< doc lien="/tp-cinetiquedemo.pdf" titre="Facteurs cinétiques et catalyseurs" >}}
{{< doc lien="/tp-cinetique.pdf" titre="Suivi cinétique" corrige="/corrtpcinet.pdf" >}}
{{< /categorie >}}
{{< categorie "Exercices" >}}
{{< doc lien="/act-titragets2.pdf" titre="Eau de Javel et acide" note="partie C" >}}
{{< doc lien="/act-cinet.pdf" titre="Dégradation de produits de contraste" python="../programmes/#activité-dégradation-d" >}}
{{< /categorie >}}
{{< /documents >}}
```

## `documents`

Encadre le tableau. Le titre est « Documents » par défaut ; pour un autre titre :
`{{< documents "Ressources" >}}`.

## `categorie`

Une ligne colorée. La couleur et l'icône sont déduites du nom :

| Couleur | Noms reconnus |
|---|---|
| prune (icône « interdit ») | Hors programme (ou forcer le type `hp`) |
| ardoise (racine carrée) | Maths, Mathématiques, Rappels maths |
| orangé | Rappels, Révisions, Reprise, Fiche, Cours, Pictogrammes |
| violet | Activité(s) |
| bleu | TP, Manipulation, Protocole, Schéma (de montage), Tutos |
| vert | Exercice(s), Exos, Problème, Énigmes |
| rose | DS, DM, Test |
| turquoise | Animation, Appliquette, Simulation, GeoGebra, Interactivité, Webapp, Site, Jeu(x) |
| orange | Vidéo(s) |
| indigo | tout le reste : Article, En savoir plus, Pour creuser, Infographie… |

- Forcer un type : `{{< categorie "Pour s'entraîner" "exo" >}}`
  (types : `hp`, `maths`, `rappel`, `act`, `tp`, `exo`, `ds`, `sim`, `jeu`, `video`, `plus`).
- Forcer aussi l'icône (Font Awesome) : `{{< categorie "Défis" "exo" "fa-trophy" >}}`.
- Le nom peut contenir du HTML : `{{< categorie "Rappels 1<sup>re</sup>" >}}`.

## `doc`

Un document. `lien` et `titre` sont obligatoires ; le titre accepte le HTML et les maths (`$v_a$`).

- `note="partie C"` : précision en petit, à côté du titre.
- Le pictogramme du lien est deviné d'après l'adresse : PDF, vidéo (YouTube, Vimeo, .mp4),
  programme (.py, page programmes), simulation (PhET, GeoGebra, edumedia), sinon lien web.
  Pour le forcer : `type="video"`, `type="code"` ou `type="sim"`.
- Étiquettes facultatives (affichées dans cet ordre) :

| Paramètre | Étiquette par défaut |
|---|---|
| `video` | vidéo |
| `animation` | animation |
| `photo` | photo |
| `diaporama` | diaporama |
| `python` | Python |
| `appli` | appli |
| `article` | article |
| `autre` | lien |
| `corrige` | corrigé |

  Chaque étiquette vaut `"adresse"`, `"adresse | texte"` ou `"adresse | texte | icône"` :

  ```
  python="/loitrois.py | Python (3<sup>e</sup> loi)"
  appli="https://www.desmos.com/calculator/jo42kizxcc | graphe | fa-wave-square"
  ```

- Les liens vers un autre site s'ouvrent dans un nouvel onglet.
- Si le titre contient des guillemets droits, l'entourer d'accents graves :
  ``titre=`Plus "beaux" dessins` ``.

## Masquer temporairement

Entourer les lignes d'un commentaire HTML ; elles restent dans le source mais ne s'affichent pas :

```
<!--
{{< categorie "DS" >}}
{{< doc lien="/ds-cinetique.pdf" titre="Contrôle de l'ordre" >}}
{{< /categorie >}}
-->
```

Le commentaire peut aussi n'entourer qu'un seul `{{< doc … >}}`.

## Terminale STI2D

Toute la section `content/TSTI2D/` a son propre style (`static/css/sti2d.css`, `static/js/sti2d.js`), chargé automatiquement.

- **`data/sti2d.yaml`** : la liste des chapitres (ordre, titre, sous-titre, couleur, dessin, présentations). Elle construit la page d'accueil, l'en-tête et le pied de chaque page de chapitre. Pour changer l'ordre de l'année, déplacer une ligne.
- **`{{< sti2d-tete >}}`** en haut de la page, **`{{< sti2d-suite >}}`** en bas (chapitres précédent et suivant).
- **À retenir** : une liste à cocher, mémorisée dans le navigateur de l'élève. La formule, facultative, s'affiche à droite.

  ```
  {{%notice type="coeur"%}}
  - [ ] Calculer un **rendement**. <span class="f">$\eta = \dfrac{P_u}{P_a}$</span>
  {{%/notice%}}
  ```

- **Encarts** : `type="piege"`, `"note"` ou `"info"`, toujours avec un titre : `{{%notice type="piege" title="Condensation"%}}`. Pour en placer deux côte à côte, les entourer de `<div class="sti-duo">` … `</div>`, avec une ligne vide avant et après.
- **Image dans une question de quiz** : juste après l'énoncé, `<span class="q-img"><img src="/diamant.png" alt="Diamant"></span>`. Elle se place dans une colonne à droite, centrée en hauteur (sous l'énoncé sur téléphone).
- Dans une formule en markdown, écrire `\*` et non `*` (`$\pu{m2\*K\*W-1}$`).
