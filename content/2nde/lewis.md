---
title: "Cortège électronique"
date: 2021-03-06T14:23:56+01:00
weight : 4
draft: false
page_css: "css/chapitre.css"
page_js: "js/titre.js"
---


<style>
table {
  margin: auto;
  border-collapse: collapse;
  border: none !important;
}
td {
  width: 60px;
  height: 60px;
  border: 5px solid white !important;
  text-align: center;
  vertical-align: middle;
  font-size: 1em;
}
td.clickable {
  cursor: pointer;
}
.s-block {
  background-color: #0076BA;
}
.p-block {
  background-color: #0076BA;
}
.neutre {
  background-color: #0076BA;
}
.noble-gas {
  background-color: #EE220C;
}
.empty {
  border: none !important;
  color:#1C90F3;
  font-weight:bold;
}
.symbol {
  font-size: 2em;
  font-weight:bold;
  color:#fff;
}
.atomic-number {
  font-size: 1.5em;
  font-weight:bold;
  color: #fff;
}
.electron-configuration {
  font-size: 1em;
  color: #fff;
}
.table-responsive {
  overflow-x: auto;
}
</style>


# Cortège électronique et stabilité


<div class="ch">
<ul class="ch-acces">
<li><a class="a-pres" href="https://presentationssite.github.io/2nde/lewis"><i class="fas fa-person-chalkboard"></i>En diapos</a></li>
<li><a class="a-cours" href="../cours/lewis"><i class="fas fa-scroll"></i>Sur une page</a></li>
</ul>
</div>


<div class="ch">
<a class="ch-carte" href="/cm-lewis.pdf"><img src="/cm-lewis.png" alt="Carte mentale du chapitre"></a>
</div>

## Quiz

{{< quizdown >}}

---
primary_color: steelblue
secondary_color: "#f2f2f2"
text_color: black
shuffle_questions: false

---

## Configuration électronique 1

Quelle est la configuration électronique fondamentale de l'atome de magnésium ($Z=12$)&nbsp;?

- [x] $\mathrm{1s^2 \,2s^2 \,2p^6 \,3s^2}$
- [x] $\mathrm{[Ne] \, 3s^2}$
- [ ] $\mathrm{[Ar] \, 3p^2}$
- [ ] $\mathrm{[He] \, 2s^2}$
- [ ] $\mathrm{1s^2 \, 1p^6 \, 2s^2 \, 2p^4}$
- [ ] $\mathrm{1s^2 \, 2s^2 \, 3s^2 \, 2p^6}$


## Configuration électronique 2

Quelle est la configuration électronique fondamentale des électrons de valence de l'atome d'aluminium ($Z=13$)&nbsp;?

- [x] $\mathrm{3s^2 \, 3p^1}$
- [ ] $\mathrm{3p^1}$
- [ ] $\mathrm{1s^2 \, 2s^2 \, 2p^6}$
> Ce sont les électrons de cœur !



## Position dans le tableau 1

Où se trouve le magnésium ($Z=12$)&nbsp;?

- [x] 3<sup>e</sup> ligne 2<sup>e</sup> colonne
- [ ] 2<sup>e</sup> ligne 3<sup>e</sup> colonne
- [ ] 3<sup>e</sup> ligne 12<sup>e</sup> colonne



## Position dans le tableau 2

Où se trouve l'aluminium ($Z=13$)&nbsp;?

- [x] 3<sup>e</sup> ligne 13<sup>e</sup> colonne
- [ ] 3<sup>e</sup> ligne 3<sup>e</sup> colonne
- [ ] 4<sup>e</sup> ligne 14<sup>e</sup> colonne


## Ion monoatomique 1

Quel ion aura tendance à former l'aluminium ($Z=13$)&nbsp;?

- [x] $\ce{Aℓ^3+}$
- [ ] $\ce{Aℓ^+}$
- [ ] $\ce{Aℓ^2+}$
- [ ] $\ce{Aℓ^-}$
- [ ] $\ce{Aℓ^2-}$
- [ ] $\ce{Aℓ^3-}$


## Ion monoatomique 2

Quel ion aura tendance à former le chlore ($Z=17$)&nbsp;?

- [ ] $\ce{Cℓ^3+}$
- [ ] $\ce{Cℓ^+}$
- [ ] $\ce{Cℓ^2+}$
- [x] $\ce{Cℓ^-}$
- [ ] $\ce{Cℓ^2-}$
- [ ] $\ce{Cℓ^3-}$

## Molécule 1

Les électrons de valence de chaque élément d'une molécule sont organisés en doublets (liants et non-liants).<br>
Combien de doublets doivent figurer dans le schéma de Lewis de la molécule $\ce{C2H3FO}$&nbsp;?

- [ ] 9
- [x] 12
- [ ] 18
- [ ] 10
- [ ] 11
- [ ] 24


## Molécule 2

---
shuffle_answers: false

---

Parmi les schéma de Lewis, le(s)quel(s) corresponde(nt) à un gain de stabilité pour chaque élément ?
![](/quizlewis.png)
- [ ] A
- [x] B
- [ ] C
- [ ] D 

{{< /quizdown >}}


## Tableau périodique des éléments

Le tableau ci-dessous est réduit aux 18 premiers éléments ($Z<18$).<br>
Sont inscrits dans chaque case le symbole de l'élément, son numéro atomique, la configuration électronique stable de l'atome, et sa version condensée.

<style>
.vid-el { width: min(960px, 94vw); max-width: none; padding: 0; border: 0; border-radius: 8px; overflow: hidden; background: #17191d; color: #dadee4; }
.vid-el::backdrop { background: rgba(0, 0, 0, .7); }
.vid-el iframe { display: block; width: 100%; aspect-ratio: 16 / 9; border: 0; background: #000; }
.vid-el p { display: flex; justify-content: space-between; align-items: center; gap: 1em; margin: 0; padding: .5em .9em; font-size: .95rem; }
.vid-el a { color: #6cb2ff; }
.vid-el button { padding: .3em .9em; border: 1px solid #4a515b; border-radius: 6px; background: none; color: inherit; font: inherit; cursor: pointer; }
.vid-el button:hover { background: #2a2e35; }
td.clickable:focus-visible { outline: 3px solid #ffa601; outline-offset: -3px; }
</style>
<dialog class="vid-el" aria-label="Vidéo sur l'élément"><div></div><p><a href="#" target="_blank" rel="noopener">Ouvrir sur YouTube</a><button type="button" autofocus>Fermer</button></p></dialog>
<script>
/* Cases du tableau : la vidéo s'ouvre dans la page, avec le lecteur intégré sans cookies (youtube-nocookie) et en
   lecture automatique. YouTube réserve la publicité des lecteurs intégrés à ceux que l'on démarre par un clic
   (https://support.google.com/youtube/answer/132596) : c'est ce qui limite les annonces, sans garantie absolue. */
document.addEventListener('DOMContentLoaded', function () {
  var boite = document.querySelector('dialog.vid-el'), zone = boite.querySelector('div'), lien = boite.querySelector('a');
  function ouvre(td) {
    var a = td.querySelector('a[href]'); if (!a) return;
    var m = a.href.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/);
    if (!m || !boite.showModal) { window.open(a.href, '_blank', 'noopener'); return; }
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0';
    f.title = 'Vidéo sur l\'élément ' + td.querySelector('.symbol').textContent;
    f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    zone.replaceChildren(f); lien.href = a.href; boite.showModal();
  }
  document.querySelectorAll('.table-responsive td').forEach(function (td) {
    if (!td.querySelector('a[href]')) return;
    td.addEventListener('click', function (e) { e.preventDefault(); ouvre(td); });
    if (td.classList.contains('clickable')) {
      td.tabIndex = 0; td.setAttribute('role', 'button');
      td.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ouvre(td); } });
    }
  });
  boite.querySelector('button').addEventListener('click', function () { boite.close(); });
  boite.addEventListener('click', function (e) { if (e.target === boite) boite.close(); });
  boite.addEventListener('close', function () { zone.replaceChildren(); });   /* coupe le son */
});
</script>

<div class="table-responsive">
<table>
<tr>
<td class="empty"><a href="http://www.compoundchem.com/wp-content/uploads/2013/12/Group-1-Infographic.pdf">Colonne 1</a></td><td class="empty"><a href="http://www.compoundchem.com/wp-content/uploads/2013/12/Group-2-Infographic.pdf">Colonne 2</td><td class="empty">...</td><td class="empty"><a href="http://www.compoundchem.com/wp-content/uploads/2013/12/Group-3-Infographic.pdf">Colonne 13</td><td class="empty"><a href="http://www.compoundchem.com/wp-content/uploads/2013/12/Group-4-Infographic.pdf">Colonne 14</td><td class="empty"><a href="http://www.compoundchem.com/wp-content/uploads/2014/01/Group-5-Infographic1.pdf">Colonne 15</td><td class="empty"><a href="http://www.compoundchem.com/wp-content/uploads/2014/01/Group-6-Infographic.pdf">Colonne 16</td><td class="empty"><a href="http://www.compoundchem.com/wp-content/uploads/2013/12/Group-7-Infographic.pdf">Colonne 17</td><td class="empty"><a href="http://www.compoundchem.com/wp-content/uploads/2013/12/Group-8-Infographic.pdf">Colonne 18</td>
  <tr>
  <td class="s-block clickable"><a href="https://www.youtube.com/watch?v=6rdmpx39PRk" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">1</span><br><span class="symbol">H</span><br><span class="electron-configuration">$\text{1s}^1$<br>&nbsp;</span></td>
  <td class="empty"></td>
  <td class="empty"></td>
  <td class="empty"></td>
  <td class="empty"></td>
  <td class="empty"></td>
  <td class="empty"></td>
  <td class="empty"></td>
  <td class="noble-gas clickable"><a href="https://www.youtube.com/watch?v=M6xZZiaLOV4" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">2</span><br><span class="symbol">He</span><br><span class="electron-configuration">$\text{1s}^2$</span></td>
  </tr>
  <tr>
    <td class="s-block clickable"><a href="https://youtu.be/LfS10ArXTBA" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">3</span><br><span class="symbol">Li</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^1$<br>$\ce{[He]}\,\text{2s}^1$</span></td>
    <td class="s-block clickable"><a href="https://youtu.be/qy8JyQShZRA" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">4</span><br><span class="symbol">Be</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2$<br>$\ce{[He]}\,\text{2s}^2$</span></td>
    <td class="empty"></td>
    <td class="p-block clickable"><a href="https://youtu.be/JzqdHkpXuy4" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">5</span><br><span class="symbol">B</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^1$<br>$\ce{[He]}\,\text{2s}^2\,\text{2p}^1$</span></td>
    <td class="p-block clickable"><a href="https://youtu.be/QuW4_bRHbUk" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">6</span><br><span class="symbol">C</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^2$<br>$\ce{[He]}\,\text{2s}^2\,\text{2p}^2$</span></td>
    <td class="p-block clickable"><a href="https://youtu.be/H8XNdqA18-M" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">7</span><br><span class="symbol">N</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^3$<br>$\ce{[He]}\,\text{2s}^2\,\text{2p}^3$</span></td>
    <td class="p-block clickable"><a href="https://youtu.be/WuG5WTId-IY" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">8</span><br><span class="symbol">O</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^4$<br>$\ce{[He]}\,\text{2s}^2\,\text{2p}^4$</span></td>
    <td class="p-block clickable"><a href="https://youtu.be/vtWp45Eewtw" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">9</span><br><span class="symbol">F</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^5$<br>$\ce{[He]}\,\text{2s}^2\,\text{2p}^5$</span></td>
    <td class="noble-gas clickable"><a href="https://youtu.be/wzv0pb7mzaw" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">10</span><br><span class="symbol">Ne</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6$<br>$\ce{[He]}\,\text{2s}^2\,\text{2p}^6$</span></td>
  </tr>
  <tr>
    <td class="s-block clickable"><a href="https://youtu.be/7IT2I3LtlNE" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">11</span><br><span class="symbol">Na</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6\,\text{3s}^1$<br>$\ce{[Ne]}\,\text{3s}^1$</span></td>
    <td class="s-block clickable"><a href="https://youtu.be/FKkWdizutxI" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">12</span><br><span class="symbol">Mg</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6\,\text{3s}^2$<br>$\ce{[Ne]}\,\text{3s}^2$</span></td>
    <td class="empty"></td>
    <td class="p-block clickable"><a href="https://www.youtube.com/watch?v=4AhZ8503WPs" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">13</span><br><span class="symbol">Al</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6\,\text{3s}^2\,\text{3p}^1$<br>$\ce{[Ne]}\,\text{3s}^2\,\text{3p}^1$</span></td>
    <td class="p-block clickable"><a href="https://youtu.be/a2aWO5cL410" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">14</span><br><span class="symbol">Si</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6\,\text{3s}^2\,\text{3p}^2$<br>$\ce{[Ne]}\,\text{3s}^2\,\text{3p}^2$</span></td>
    <td class="p-block clickable"><a href="https://youtu.be/LSYLUat03A4" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">15</span><br><span class="symbol">P</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6\,\text{3s}^2\,\text{3p}^3$<br>$\ce{[Ne]}\,\text{3s}^2\,\text{3p}^3$</span></td>
    <td class="p-block clickable"><a href="https://youtu.be/mGMR72X8V-U" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">16</span><br><span class="symbol">S</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6\,\text{3s}^2\,\text{3p}^4$<br>$\ce{[Ne]}\,\text{3s}^2\,\text{3p}^4$</span></td>
    <td class="p-block clickable"><a href="https://youtu.be/BXCfBl4rmh0" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">17</span><br><span class="symbol">Cl</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6\,\text{3s}^2\,\text{3p}^5$<br>$\ce{[Ne]}\,\text{3s}^2\,\text{3p}^5$</span></td>
    <td class="noble-gas clickable"><a href="https://youtu.be/N0Gw6-xMLlo" target="_blank" rel="noreferrer noopener"></a><span class="atomic-number">18</span><br><span class="symbol">Ar</span><br><span class="electron-configuration">$\text{1s}^2\,\text{2s}^2\,\text{2p}^6\,\text{3s}^2\,\text{3p}^6$<br>$\ce{[Ne]}\,\text{3s}^2\,\text{3p}^6$</span></td>
  </tr>
</table>
</div>

<br>

Tableau complet faisant apparaître les 4 blocs correspondant aux 4 sous-couches $s$, $p$, $d$, et $f$ :

![](/tabperblocs.png?classes=transparent)

![](/tabpertot.png?classes=transparent)


