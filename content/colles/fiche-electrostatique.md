+++
title = "Fiche méta — Électrostatique"
date = 2026-12-05T12:00:00+01:00
weight = 10
chapter = false
hidden = true
page_css = "css/fiche-meta.css"
+++

<div class="fm-page">
<header class="fm-hero">
<p class="fm-kicker">Fiche méta du colleur · MP</p>
<h1>Électrostatique</h1>
<p class="fm-prog"><b>Programme MP §4.1</b><span class="fm-chip">Gauss</span><span class="fm-chip">potentiel</span><span class="fm-chip">condensateur plan</span><span class="fm-chip">dipôle</span><span class="fm-chip">analogie gravitationnelle</span></p>
<p class="fm-prog fm-prog2">Hors programme (guidé seulement) : intégration d’une distribution continue, conducteurs, énergie de constitution.</p>
<nav class="fm-nav"><a href="#vue">Vue d’ensemble</a><a href="#methode">Méthode</a><a href="#relances">Pièges &amp; relances</a></nav></header>
<section class="fm-sec" id="vue"><h2 class="fm-h2"><span>1</span>Vue d’ensemble</h2>
<figure class="fm-fig"><a href="/fichesmeta/electrostatique-1.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/electrostatique-1.svg" alt="Carte du chapitre électrostatique : sources, méthodes, champ et potentiel" loading="lazy"></a></figure>
<div class="fm-cards fm-n4 ">
<article class="fm-card c-blue"><h3>① Gauss</h3><ul><li>$\oint\vec E\cdot d\vec S=Q_{\mathrm{int}}/\varepsilon_0$ : vrai pour <b>toute</b> surface, exploitable avec symétrie seulement</li><li>Point : $Q/4\pi\varepsilon_0r^2$ ;  fil : $\lambda/2\pi\varepsilon_0r$ ;  plan : $\sigma/2\varepsilon_0$</li><li>Intérieur uniforme : boule $\rho r/3\varepsilon_0$, cylindre $\rho r/2\varepsilon_0$, couche $\rho z/\varepsilon_0$</li><li>Nappe : $\vec E_2-\vec E_1=(\sigma/\varepsilon_0)\,\vec n_{1\to2}$</li></ul></article>
<article class="fm-card c-green"><h3>② Potentiel, énergie, condensateur</h3><ul><li>$\vec E=-\overrightarrow{\mathrm{grad}}\,V$ ;  $V(B)-V(A)=-\int_A^B\vec E\cdot d\vec\ell$</li><li>Point : $q/4\pi\varepsilon_0r$ ;  fil : $-\frac{\lambda}{2\pi\varepsilon_0}\ln(r/r_0)$ (pas de $V(\infty)=0$)</li><li>Plan ±σ : $E=\sigma/\varepsilon_0$ entre, $C=\varepsilon_0S/e$</li><li>$E_p=q\,V$ ;  Poisson $\Delta V=-\rho/\varepsilon_0$</li></ul></article>
<article class="fm-card c-orange"><h3>③ Dipôle</h3><ul><li>$\vec p=q\,\overrightarrow{NP}$ (de − vers +), $r\gg a$ : $V=p\cos\theta/4\pi\varepsilon_0r^2$</li><li>$E_r=2p\cos\theta/4\pi\varepsilon_0r^3$, $E_\theta=p\sin\theta/4\pi\varepsilon_0r^3$</li><li>Champ extérieur : $E_p=-\vec p\cdot\vec E$, $\vec\Gamma=\vec p\wedge\vec E$, $\vec F=\vec0$ si uniforme</li><li>Lignes de champ : $r=K\sin^2\theta$</li></ul></article>
<article class="fm-card c-purple"><h3>④ Analogie gravitationnelle</h3><ul><li>$q\to m$,  $1/4\pi\varepsilon_0\to-G$ :  $\oint\vec g\cdot d\vec S=-4\pi G\,M_{\mathrm{int}}$</li><li>Terre homogène : $g=g_0\,r/R$ ⇒ tunnel : $T=2\pi\sqrt{R/g_0}\approx84$ min</li><li>Pas de masse négative : ni dipôle, ni écrantage, ni cage de Faraday</li><li>Le signe « − » = deux masses s’attirent</li></ul></article>
</div>
</section>
<section class="fm-sec" id="methode"><h2 class="fm-h2"><span>2</span>Gauss en 6 temps — et les situations types</h2>
<div class="fm-two fm-two-a"><div class="fm-col"><div class="fm-steps"><div class="fm-steps-head"><span></span><span>Ce qu’on fait</span><span>Piège / test</span></div>
<div class="fm-step c-blue"><span class="fm-n">1</span><div class="fm-act"><b>Repère adapté</b> et point $M$ <b>quelconque</b>.</div><div class="fm-trap">Raisonner sur un point particulier.</div></div>
<div class="fm-step c-blue"><span class="fm-n">2</span><div class="fm-act"><b>Symétries</b> : plans de symétrie de la distribution passant par $M$ ⇒ $\vec E$ dans leur intersection (⊥ à un plan d’antisymétrie).</div><div class="fm-trap">Symétrie de la <i>géométrie</i> au lieu de celle de la <i>distribution</i> ; plan ne contenant pas $M$.</div></div>
<div class="fm-step c-green"><span class="fm-n">3</span><div class="fm-act"><b>Invariances</b> (translation, rotation) ⇒ variables dont dépend la norme.</div><div class="fm-trap">Confondre symétrie (direction) et invariance (variables).</div></div>
<div class="fm-step c-green"><span class="fm-n">4</span><div class="fm-act"><b>Surface de Gauss</b> fermée, passant par $M$, où $\vec E$ est ⊥ ou ∥ à $d\vec S$ et de norme constante.</div><div class="fm-trap">Surface ouverte ; oublier les bases du cylindre (flux nul sur le fil, non nul pour le plan).</div></div>
<div class="fm-step c-orange"><span class="fm-n">5</span><div class="fm-act"><b>Flux</b> (normale sortante) $=E\,S_{\mathrm{lat}}$ ; <b>$Q_{\mathrm{int}}$</b> : distinguer $r&lt;R$ et $r&gt;R$.</div><div class="fm-trap">$Q_{\mathrm{int}}=\rho\times$ volume si $\rho$ non uniforme ; intégrer jusqu’à $r$ et non jusqu’à $R$ pour $r&lt;R$.</div></div>
<div class="fm-step c-purple"><span class="fm-n">6</span><div class="fm-act"><b>Conclusion vectorielle</b> + tests : dimension, $r\to\infty$, continuité, centre.</div><div class="fm-trap">$E(r)$ sans $\vec u_r$ ; croire que $\vec E$ n’est créé que par $Q_{\mathrm{int}}$ (seul le flux l’est).</div></div>
</div>
<p class="fm-note"><b>Gauss ne se résout pas toujours</b> : disque, segment, cube ⇒ le théorème reste vrai mais inexploitable. Passer alors par $V$ (scalaire, plus simple à intégrer) puis $E_z=-dV/dz$ <b>sur l’axe seulement</b>.</p></div><div class="fm-col"><figure class="fm-fig"><a href="/fichesmeta/electrostatique-2.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/electrostatique-2.svg" alt="Théorème de Gauss : sphère, cylindre infini, plan infini" loading="lazy"></a></figure></div></div>
<h3 class="fm-h3">Situations types</h3>
<div class="fm-cards fm-n3 ">
<article class="fm-card c-blue"><h3>Boule, cavité : « plein + opposé »</h3><ul><li>Boule $\rho$ : $\vec E=\frac{\rho}{3\varepsilon_0}\overrightarrow{OM}$ (<b>vectoriel</b>) à l’intérieur</li><li>Cavité de centre $O'$ : boule $(\rho)$ + boule $(-\rho)$ ⇒ $\vec E=\frac{\rho}{3\varepsilon_0}\overrightarrow{OO'}$, <b>uniforme</b></li><li>Même idée : deux fils ±λ, deux plans ±σ</li></ul></article>
<article class="fm-card c-green"><h3>Condensateur plan</h3><ul><li>Nappes ±σ : $E=\sigma/\varepsilon_0$ entre, $0$ dehors ;  $U=\sigma e/\varepsilon_0$, $C=\varepsilon_0S/e$</li><li>Force sur une armature : champ de <b>l’autre</b> seule, $\sigma/2\varepsilon_0$ ⇒ $F=Q^2/2\varepsilon_0S$</li><li>$e\ll\sqrt S$ (effets de bord négligés)</li></ul></article>
<article class="fm-card c-orange"><h3>Disque, spire, segment (hors programme)</h3><ul><li>Axe d’un disque : $V=\frac{\sigma}{2\varepsilon_0}(\sqrt{R^2+z^2}-z)$ puis $E_z=-dV/dz$</li><li>Limites : $R\to\infty$ ⇒ $\sigma/2\varepsilon_0$ ; $z\gg R$ ⇒ $Q/4\pi\varepsilon_0z^2$</li><li>Intégrer d’abord par la symétrie : seul $dE_z$ survit sur l’axe</li></ul></article>
</div>
</section>
<section class="fm-sec" id="relances"><h2 class="fm-h2"><span>3</span>Pièges, astuces, relances de colle</h2>
<div class="fm-two fm-two-b"><div class="fm-col"><figure class="fm-fig"><a href="/fichesmeta/electrostatique-3.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/electrostatique-3.svg" alt="Champ et potentiel : boule uniformément chargée, sphère chargée en surface" loading="lazy"></a></figure></div><div class="fm-col"><div class="fm-rel"><div class="fm-rel-head"><span>Si l’élève…</span><span>…relancer par</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">dit « $E$ ne dépend que de $r$ »</span><span class="fm-rel-b">« Symétrie ou invariance ? Qu’est-ce qui donne la <b>direction</b> ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">applique Gauss à un disque</span><span class="fm-rel-b">« Le théorème est-il faux ici ? Qu’est-ce qui manque ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">prend $V(\infty)=0$ pour un fil</span><span class="fm-rel-b">« Que vaut $V$ à l’infini ? Qu’est-ce que ça dit du modèle ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">trace $E(r)$ et $V(r)$</span><span class="fm-rel-b">« Où sont les points anguleux, les sauts ? Que signifient-ils ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">a fini</span><span class="fm-rel-b">« Si on double la distance ? $R\to\infty$ ? Et le potentiel, est-il continu ? »</span></div>
</div></div></div>
<div class="fm-cards fm-n2 fm-big">
<article class="fm-card c-red"><h3>Pièges classiques</h3><ul><li><b>$\vec E$ sur la surface de Gauss créé par $Q_{\mathrm{int}}$ seul</b> : faux, seul le <i>flux</i> ne dépend que de $Q_{\mathrm{int}}$.</li><li><b>Gauss sans symétrie</b> (disque, segment, cube) : vrai mais inexploitable.</li><li><b>$V(\infty)=0$</b> pour un fil ou un plan infini : divergence (log, terme linéaire) ⇒ fixer $V(r_0)=0$.</li><li><b>$V=E\,d$</b> hors champ uniforme ; $V$ est toujours continu, c’est $E_n$ qui saute de $\sigma/\varepsilon_0$.</li><li><b>Signes</b> : $\vec E=-\overrightarrow{\mathrm{grad}}V$, $\Delta V=-\rho/\varepsilon_0$, $E_p=qV$ avec le signe de $q$ (électron !).</li><li><b>Auto-force</b> : une charge ne subit pas son propre champ ⇒ $\sigma/2\varepsilon_0$ ; le $\frac{1}{2}$ de l’énergie d’interaction.</li><li><b>Superposition</b> : sommer des <i>vecteurs</i>, pas des normes (cavité, deux charges).</li><li><b>Dipôle</b> : $\vec p$ de − vers + ; DL à l’ordre 1 (l’ordre 0 s’annule) ; $\vec\Gamma$ avec le champ <i>subi</i>, pas créé.</li></ul></article>
<article class="fm-card c-green"><h3>Astuces</h3><ul><li><b>Table de dimensions</b> : $q/\varepsilon_0\,$=V·m ; $\lambda/\varepsilon_0\,$=V ; $\sigma/\varepsilon_0\,$=V/m ; $\rho/\varepsilon_0\,$=V/m² ; $p/\varepsilon_0\,$=V·m² ; $\varepsilon_0\times$longueur = F.</li><li><b>Loi d’échelle</b> : source de dimension $d$ ⇒ $E\propto r^{d-2}$ : point $1/r^2$, fil $1/r$, plan constante, dipôle $1/r^3$.</li><li><b>Lire $E(r)$</b> : point anguleux ⇔ $\rho$ qui s’arrête ; saut ⇔ $\sigma$.</li><li><b>Tests 30 s</b> : $r\to\infty$ ⇒ $Q/4\pi\varepsilon_0r^2$ ; $E$ fini et nul au centre ; parité ($E_z$ impaire pour une couche).</li><li><b>Lignes de champ</b> : partent des +, ne se croisent pas, ⊥ équipotentielles ; resserrées = champ intense.</li><li><b>Plein + opposé</b> pour toute cavité.</li><li><b>Ordres de grandeur</b> : $\frac{1}{4\pi\varepsilon_0}\approx9\times10^9$ SI ;  $\frac{e^2}{4\pi\varepsilon_0}=1{,}44$ eV·nm ; claquage de l’air 3 MV/m ; sphère de 1 m : 110 pF.</li><li>Doubler la distance : $E$ du dipôle ÷8, $V$ ÷4 ; $E$ du fil ÷2.</li></ul></article>
</div>
</section>
<nav class="fm-others"><span>Les fiches méta MP</span><a href="/colles/fiche-electrostatique/" class="on">Électrostatique</a><a href="/colles/fiche-magnetostatique/">Magnétostatique</a><a href="/colles/fiche-induction/">Induction</a><a href="/colles/fiche-conduction/">Conduction électrique</a><a class="fm-back" href="/colles/">← Retour aux colles</a></nav>
</div>
