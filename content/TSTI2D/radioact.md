---
title: "Radioactivité"
date: 2021-03-06T14:23:56+01:00
weight : 15
draft: false
---

{{< sti2d-tete >}}

<button class="sti-geiger" type="button" onclick="document.getElementById('geiger').currentTime=0;document.getElementById('geiger').play()"><img src="/geiger.png" alt="Compteur Geiger" class="transparent"><span>Écouter le compteur</span></button>
<audio id="geiger" src="/geigercounter.mp3" preload="none"></audio>

## Savoir et savoir-faire

{{%notice type="coeur"%}}
- [ ] Distinguer la **radioactivité naturelle** de la **radioactivité artificielle**.
- [ ] Citer les différents **types de rayonnement** et la nature des particules émises : $\alpha$, $\beta^-$, $\beta^+$, $\gamma$.
- [ ] Définir l'**activité** d'une source, en becquerels : le nombre de désintégrations par seconde. <span class="f">$\pu{1 Bq} = \pu{1 s-1}$</span>
- [ ] Exploiter la définition de la **demi-vie** : la durée au bout de laquelle il reste la moitié des noyaux. <span class="f">$\dfrac{N}{N_0} = \dfrac{1}{2^{ t/t_{1/2}}}$</span>
- [ ] Comparer la **décroissance radioactive** de deux espèces dont on connaît les demi-vies.
- [ ] Distinguer une **fission** d'une **fusion**, l'équation nucléaire étant donnée.
- [ ] Déterminer le **défaut de masse** d'une réaction nucléaire, l'équation étant donnée. <span class="f">$\Delta m = m_{\text{réactifs}} - m_{\text{produits}}$</span>
- [ ] Calculer l'**énergie libérée**, le défaut de masse étant connu. <span class="f">$E = \Delta m \times c^2$</span>
{{%/notice%}}

{{%notice type="piege" title="Le défaut de masse est minuscule"%}}
Il faut garder beaucoup de chiffres significatifs dans le calcul : la différence entre les masses n'apparaît que plusieurs chiffres après la virgule. En arrondissant trop tôt, on trouve zéro.
{{%/notice%}}

{{< documents >}}
{{< categorie "Expériences" "tp" >}}
{{< doc lien="https://presentationssite.github.io/tsti/expradioact/" titre="La classe se désintègre" diaporama="https://presentationssite.github.io/tsti/tirage-sort/ | tirage au sort | fa-dice" >}}
{{< doc lien="/tpbulle.pdf" titre="Durée de vie d'une bulle" python="https://colab.research.google.com/drive/1F0u6pqUlRtyq1wKS-_8ng5zUdr9cYDl1?usp=sharing | régression linéaire" >}}
{{< doc lien="https://expop.irsn.fr/" titre="Estimer son exposition annuelle à la radioactivité" >}}
{{< /categorie >}}
{{< categorie "Activités" >}}
{{< doc lien="/act-radioact.pdf" titre="Datation au carbone 14" >}}
{{< doc lien="/dechets.pdf" titre="Déchets nucléaires" >}}
{{< doc lien="/act-radioact2.pdf" titre="Examen médical" >}}
{{< /categorie >}}
{{< categorie "Exercice" >}}
{{< doc lien="/defautmasse.pdf" titre="Défaut de masse et énergie" >}}
{{< /categorie >}}
{{< categorie "Simulation" >}}
{{< doc lien="https://phet.colorado.edu/sims/html/build-a-nucleus/latest/build-a-nucleus_fr.html" titre="Construire un noyau" >}}
{{< /categorie >}}
{{< /documents >}}

## Les doses, à l'échelle

<div class="sti-vues"><a href="https://xkcd.com/radiation/"><img src="https://imgs.xkcd.com/blag/radiation.png" alt="Infographie xkcd : comparaison des doses de rayonnement, de la banane à Tchernobyl" loading="lazy"></a></div>

{{< sti2d-suite >}}
