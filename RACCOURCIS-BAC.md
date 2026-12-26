# Raccourcis « Bac », « Après le bac » et animations

Tous ces raccourcis s'écrivent dans une page de `content/Tspe/cours/`. Les pages doivent charger `/js/bac.js` et `/js/tspe-labs.js` (déjà fait).

## Ajouter un sujet de bac

Tout est dans `data/sujets_bac.yaml`. Ajouter une entrée suffit : le sujet apparaît dans les chapitres concernés, dans les fréquences et dans l'index de la page « Réussir l'écrit du bac ».

```yaml
- code: "26-PYCJ1ME1"        # code imprimé en bas du sujet
  an: 2026
  centre: "Métropole"
  jour: 1
  url: "https://…"
  ex:
    - { n: "1", t: "Étude d'un lave-linge", p: "11", ch: [fluide, metphys, rc, thermo] }
```

`ch` contient les noms des pages de cours (`rc` pour `rc.md`), plus `python`.

## Cadres repliables

| Raccourci | Effet |
|---|---|
| `{{< bac titre="Questions types" >}} … {{< /bac >}}` | cadre « Au bac » |
| `{{< indice >}} … {{< /indice >}}` | coup de pouce |
| `{{< corrige >}} … {{< /corrige >}}` | corrigé rédigé |
| `{{< tremplin titre="…" voies="prepa but licence sante" >}} … {{< /tremplin >}}` | cadre « Après le bac », avec les filières concernées |
| `{{< sujet "26-PYCJ1ME1" "1" >}}` | lien vers le sujet officiel, exercice 1 |
| `{{< bac-bilan "rc" >}} commentaire {{< /bac-bilan >}}` | nombre de sujets du chapitre et liste des exercices |

## Exercices de rédaction

```
{{< ordre titre="Établir l'équation différentielle" consigne="Remettez les lignes dans l'ordre." >}}
<li>première ligne</li><li>deuxième ligne</li>
{{< /ordre >}}
```

Les lignes s'écrivent dans le **bon** ordre, la page les mélange.

```
{{< copie-eleve titre="…" enonce="…" >}}
<li><span class="nt-copie-l">ligne juste</span></li>
<li><span class="nt-copie-l">ligne fausse</span>{{< faux >}}pourquoi, et ce qu'il fallait écrire{{< /faux >}}</li>
{{< /copie-eleve >}}
```

## Animations

- `{{< anim id="lab-capteur" titre="…" h="340" >}} légende {{< /anim >}}` place une animation de `static/js/tspe-labs.js`.
- Chaque animation a un bouton « agrandir » (Échap pour revenir).
- `https://coursphychi.github.io/tspe/cours/rc/?anim=lab-capteur` affiche cette animation seule, à la taille de la fenêtre.

Dans le site des présentations, le raccourci suivant place n'importe quelle animation du cours dans une diapositive. La question (facultative) s'affiche d'abord ; la touche → dévoile l'animation.

```
{{< anim-cours page="rc" anim="lab-capteur" q="On rapproche les armatures. La capacité augmente-t-elle&nbsp;?" >}}
```

## Pages « Réussir les ECE » et « Réussir le Grand oral »

Leurs outils sont dans `static/js/oral-ece.js` :

- questions du jury : tableau `JURY` (page de cours, thème, question, réponse) ;
- « quel matériel pour quel usage ? » : tableau `MAT` (besoin, quatre choix dont le **premier** est le bon, explication) ;
- chronomètre : attribut `data-phases` dans la page, une liste `["étape", secondes, "conseil"]`.

Questions numérotées d'un exercice : `<ol class="nt-q"><li><p>…</p></li></ol>`.

## Rédiger un corrigé « S'entraîner »

Le corrigé sert de modèle de copie (conseils de `/tspe/cours/ecrit/`) : une phrase annonce, la loi est nommée, l'expression littérale est isolée,
le calcul est seul sur sa ligne, le résultat demandé est encadré avec son unité, une phrase conclut. Ce qui n'irait pas sur une copie va dans `cp-note`, dessous.

```html
{{< corrige >}}
<div class="oe-page cp">
<div class="cp-q">
<p><b class="cp-n">Q1.</b> D'après la conservation du débit…</p>
<p class="oe-calc">$v_B = v_A\,\dfrac{S_A}{S_B}$</p>
<p class="oe-calc"><span class="oe-res">$v_B = \pu{16 m*s-1}$</span></p>
<p>La vitesse augmente dans l'étranglement.</p>
</div>
</div>
<p class="cp-note"><i class="fa-solid fa-lightbulb"></i> Remarque hors copie.</p>
{{< /corrige >}}
```
