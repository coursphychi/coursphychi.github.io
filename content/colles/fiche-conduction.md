+++
title = "Fiche méta — Conduction électrique"
date = 2026-12-05T12:00:00+01:00
weight = 13
chapter = false
hidden = true
page_css = "css/fiche-meta.css"
+++

<div class="fm-page">
<header class="fm-hero">
<p class="fm-kicker">Fiche méta du colleur · MP</p>
<h1>Conduction électrique</h1>
<p class="fm-prog"><b>Programme MP</b><span class="fm-chip">densité de courant</span><span class="fm-chip">conservation de la charge, Ostrogradski</span><span class="fm-chip">loi d’Ohm locale et intégrale</span><span class="fm-chip">effet Joule, Poynting</span><span class="fm-chip">ARQS</span></p>
<p class="fm-prog fm-prog2">Modèle de Drude : hors programme (à guider).</p>
<p class="fm-prog fm-prog2">Notations : conductivité γ (parfois σ), résistivité η = 1/γ, ρ = densité de charge.</p>
<nav class="fm-nav"><a href="#vue">Vue d’ensemble</a><a href="#methode">Méthode</a><a href="#relances">Pièges &amp; relances</a></nav></header>
<section class="fm-sec" id="vue"><h2 class="fm-h2"><span>1</span>Vue d’ensemble</h2>
<figure class="fm-fig"><a href="/fichesmeta/conduction-1.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/conduction-1.svg" alt="Carte du chapitre conduction : courant, conservation, Ohm, Joule" loading="lazy"></a></figure>
<div class="fm-cards fm-n4 ">
<article class="fm-card c-blue"><h3>① Courant et flux</h3><ul><li>$\vec j=n\,q\,\vec v$ : $\vec v$ = vitesse <b>d’ensemble</b> ;  plusieurs espèces : $\vec j=\sum_kn_kq_k\vec v_k$</li><li>$I=\iint\vec j\cdot d\vec S$ : signe = orientation de $\vec n$</li><li>$I=jS$ seulement si $\vec j$ <b>uniforme et normal</b> à $S$</li><li>Preuve : charge dans le cylindre oblique $\vec v\cdot d\vec S\,dt$</li></ul></article>
<article class="fm-card c-green"><h3>② Conservation de la charge</h3><ul><li>1D (à redémontrer) : $\partial\rho/\partial t+\partial j/\partial x=0$</li><li>3D : $\partial\rho/\partial t+\mathrm{div}\,\vec j=0$ (Ostrogradski, normale sortante)</li><li>Stationnaire : $\mathrm{div}\,\vec j=0$ ⇒ même $I$ dans tout tube, loi des nœuds</li><li><b>≠ $\vec j$ uniforme</b> : seul son flux se conserve</li></ul></article>
<article class="fm-card c-orange"><h3>③ Ohm et Joule</h3><ul><li>$\vec j=\gamma\,\vec E$ ;  $R=U/I$ ;  fil : $R=L/\gamma S$</li><li>$p=\vec j\cdot\vec E=\gamma E^2=j^2/\gamma$</li><li>$P=R\,I^2=\iiint\gamma E^2\,d\tau$</li><li>Analogie : $R\,C=\varepsilon_0/\gamma$ (même géométrie)</li></ul></article>
<article class="fm-card c-purple"><h3>④ Neutralité, Poynting, ARQS</h3><ul><li>$\partial\rho/\partial t+(\gamma/\varepsilon_0)\rho=0$ ⇒ $\tau=\varepsilon_0/\gamma\approx10^{-19}$ s ⇒ $\rho=0$ dans un conducteur</li><li>Poynting : $\partial u/\partial t+\mathrm{div}\,\vec\Pi=-\vec j\cdot\vec E$</li><li>ARQS : $T\gg L/c$ ⇒ $\vec j$ à flux conservatif</li><li>[HP] Drude : $\gamma=nq^2\tau/m$</li></ul></article>
</div>
</section>
<section class="fm-sec" id="methode"><h2 class="fm-h2"><span>2</span>Une résistance en 6 temps — et les situations types</h2>
<div class="fm-two fm-two-a"><div class="fm-col"><div class="fm-steps"><div class="fm-steps-head"><span></span><span>Ce qu’on fait</span><span>Piège / test</span></div>
<div class="fm-step c-blue"><span class="fm-n">1</span><div class="fm-act"><b>Géométrie, symétries</b> ⇒ direction de $\vec j$ (axiale, radiale) et <b>équipotentielles</b>.</div><div class="fm-trap">$R$ n’a de sens qu’entre <b>deux équipotentielles</b> (extrémités).</div></div>
<div class="fm-step c-blue"><span class="fm-n">2</span><div class="fm-act"><b>Conservation</b> : $\mathrm{div}\,\vec j=0$ ⇒ même $I$ à travers chaque surface équipotentielle ⇒ $j(r)=I/A(r)$.</div><div class="fm-trap">$\mathrm{div}\,\vec j=0$ ne veut pas dire $\vec j$ uniforme (courant radial en $1/r$).</div></div>
<div class="fm-step c-green"><span class="fm-n">3</span><div class="fm-act"><b>Ohm local</b> : $E(r)=j(r)/\gamma$.</div><div class="fm-trap">Unité de $\gamma$ : S/m, pas S·m ; $\eta=1/\gamma$ ≠ $\rho$ (charge).</div></div>
<div class="fm-step c-green"><span class="fm-n">4</span><div class="fm-act"><b>Circulation</b> : $U=\int E\,dr$ (orientation !).</div><div class="fm-trap">Signe de $U$ : $\vec E$ pointe vers les $V$ décroissants.</div></div>
<div class="fm-step c-orange"><span class="fm-n">5</span><div class="fm-act"><b>$R=U/I$</b>, puis simplification.</div><div class="fm-trap">Un logarithme n’apparaît que sur un <b>rapport</b> de longueurs : $\ln(b/a)$.</div></div>
<div class="fm-step c-purple"><span class="fm-n">6</span><div class="fm-act"><b>Contrôles</b> : dimension, limite « couche mince » ($\to L/\gamma S$), puissance $\iiint\gamma E^2d\tau=RI^2$.</div><div class="fm-trap">Perdre un facteur $2\pi$ ou $4\pi$ ; oublier $L$.</div></div>
</div>
<p class="fm-note"><b>Variante</b> : découper selon les équipotentielles : tranches traversées par le même courant en <b>série</b> ($dR$ s’ajoutent), tubes soumis à la même tension en <b>parallèle</b> ($dG$ s’ajoutent).</p></div><div class="fm-col"><figure class="fm-fig"><a href="/fichesmeta/conduction-2.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/conduction-2.svg" alt="Calcul d&#x27;une résistance : fil cylindrique et coaxial" loading="lazy"></a></figure></div></div>
<h3 class="fm-h3">Situations types</h3>
<div class="fm-cards fm-n3 ">
<article class="fm-card c-blue"><h3>Fil cylindrique homogène</h3><ul><li>$\vec j=j\,\vec u_x$ uniforme : $I=jS$, $\vec E=\vec j/\gamma$, $U=\int_0^LE\,dx=\frac{L}{\gamma S}\,I$</li><li>Hypothèses à dire : homogène, stationnaire (ou ARQS), extrémités équipotentielles</li><li>La loi intégrale <b>découle</b> de la loi locale</li></ul></article>
<article class="fm-card c-green"><h3>Coaxial à courant radial</h3><ul><li>$j(r)=\frac{I}{2\pi rL}$ ⇒ $E=\frac{j}{\gamma}$ ⇒ $U=\frac{I}{2\pi\gamma L}\ln\frac{b}{a}$ ⇒ $R=\frac{\ln(b/a)}{2\pi\gamma L}$</li><li>Contrôle : $b=a+e$, $e\ll a$ ⇒ $R\approx\frac{e}{\gamma\,2\pi aL}=\frac{e}{\gamma S}$ ✓</li><li>Sphérique : $R=\frac{1}{4\pi\gamma}\left(\frac{1}{a}-\frac{1}{b}\right)$</li></ul></article>
<article class="fm-card c-orange"><h3>Bilan d’une grandeur conservative</h3><ul><li>Système fixe : <b>variation = échanges + création</b></li><li>Charge : création nulle ; énergie EM : terme Joule $-\vec j\cdot\vec E$</li><li>Tranche $S\,dx$ : $\frac{\partial\rho}{\partial t}\,S\,dx=[\,j(x)-j(x+dx)\,]\,S$ ⇒ 1D</li></ul></article>
</div>
</section>
<section class="fm-sec" id="relances"><h2 class="fm-h2"><span>3</span>Pièges, astuces, relances de colle</h2>
<div class="fm-two fm-two-b"><div class="fm-col"><figure class="fm-fig"><a href="/fichesmeta/conduction-3.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/conduction-3.svg" alt="Courant, tension et puissance : ordres de grandeur" loading="lazy"></a></figure></div><div class="fm-col"><div class="fm-rel"><div class="fm-rel-head"><span>Si l’élève…</span><span>…relancer par</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">écrit $I=jS$</span><span class="fm-rel-b">« $\vec j$ est-il uniforme ? normal à $S$ ? Sinon, que vaut $I$ ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">dit « $\mathrm{div}\,\vec j=0$ ⇒ $\vec j$ uniforme »</span><span class="fm-rel-b">« Courant radial en $1/r$ : $\mathrm{div}\,\vec j=0$ ? $\vec j$ uniforme ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">applique Ostrogradski</span><span class="fm-rel-b">« Volume fixe ? Surface fermée ? Normale sortante ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">croit $\vec E=\vec0$ dans un conducteur</span><span class="fm-rel-b">« Équilibre ou courant : que valent $\vec E$ et $\rho$ ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">a fini</span><span class="fm-rel-b">« Ordre de grandeur de $v$ ? $\iiint\gamma E^2d\tau=RI^2$ ? Et en alternatif ? »</span></div>
</div></div></div>
<div class="fm-cards fm-n2 fm-big">
<article class="fm-card c-red"><h3>Pièges classiques</h3><ul><li><b>$\vec v$ de $\vec j=nq\vec v$</b> : vitesse d’ensemble ($10^{-4}$ m/s), ni celle d’un électron ($10^5$), ni celle du signal ($\sim c$).</li><li><b>$I=jS$</b> seulement si $\vec j$ uniforme et normal à $S$ ; sinon, flux.</li><li><b>$\mathrm{div}\,\vec j=0$ ≠ $\vec j$ uniforme</b> ; hors stationnaire, $\partial\rho/\partial t\ne0$.</li><li><b>Ostrogradski</b> : volume fixe, surface <i>fermée</i>, normale sortante (d’où le « − » de la conservation).</li><li><b>Signe de $I$</b> = choix de $\vec n$ ; $\mu&lt;0$ pour les électrons si on garde le signe, mais $\gamma=nq\mu&gt;0$.</li><li><b>$R$</b> n’a de sens qu’entre deux équipotentielles ; $\ln$ seulement sur un rapport.</li><li><b>Conducteur parcouru</b> ≠ équilibre électrostatique : $\vec E\ne\vec0$ (faible), mais $\rho=0$.</li><li><b>Notations</b> : $\rho$ (charge) ≠ résistivité ; $\gamma$ (ou $\sigma$) ≠ densité surfacique.</li></ul></article>
<article class="fm-card c-green"><h3>Astuces</h3><ul><li><b>$R\,C=\varepsilon_0/\gamma$</b> : même problème que le condensateur de même géométrie ($\Delta V=0$) ⇒ $R=\varepsilon_0/\gamma C$ sans calcul.</li><li><b>Découper</b> selon les équipotentielles : série ($dR$), parallèle ($dG$).</li><li><b>Dimensions</b> : $\gamma\times$longueur = S ; $L/\gamma S$ en Ω ✓ ; puissance volumique $\gamma E^2$ en W/m³.</li><li><b>Hiérarchie</b> : $v_d\ll v_{agit.}\ll v_{\mathrm{signal}}$ ; Ohm statique valable jusqu’à $\sim10^{13}$ Hz (cuivre).</li><li><b>Cuivre</b> : $n=8{,}5\times10^{28}$ m⁻³, $\gamma=6\times10^7$ S/m ; 1 m de fil de 1 mm² : 17 mΩ.</li><li><b>1 A dans 1 mm²</b> : $j=10^6$ A/m², $E=0{,}017$ V/m, $v=7\times10^{-5}$ m/s ; $\tau\approx2{,}5\times10^{-14}$ s.</li><li><b>Contrôle global</b> : $\iiint\gamma E^2d\tau$ doit redonner $RI^2$.</li><li>[HP] <b>Drude</b> : $m\dot v=qE-mv/\tau$ ⇒ $\gamma=nq^2\tau/m$ ; sinusoïdal $\gamma=\frac{\gamma_0}{1+j\omega\tau}$.</li></ul></article>
</div>
</section>
<nav class="fm-others"><span>Les fiches méta MP</span><a href="/colles/fiche-electrostatique/">Électrostatique</a><a href="/colles/fiche-magnetostatique/">Magnétostatique</a><a href="/colles/fiche-induction/">Induction</a><a href="/colles/fiche-conduction/" class="on">Conduction électrique</a><a class="fm-back" href="/colles/">← Retour aux colles</a></nav>
</div>
