+++
title = "Fiche méta — Magnétostatique"
date = 2026-12-05T12:00:00+01:00
weight = 11
chapter = false
hidden = true
page_css = "css/fiche-meta.css"
+++

<div class="fm-page">
<header class="fm-hero">
<p class="fm-kicker">Fiche méta du colleur · MP</p>
<h1>Magnétostatique</h1>
<p class="fm-prog"><b>Programme MP §4.2</b><span class="fm-chip">symétries et invariances</span><span class="fm-chip">Ampère</span><span class="fm-chip">superposition</span><span class="fm-chip">dipôle et moment magnétique</span><span class="fm-chip">Laplace</span></p>
<p class="fm-prog fm-prog2">Hors programme : Biot et Savart, potentiel vecteur, courants surfaciques, tore, précession de Larmor.</p>
<nav class="fm-nav"><a href="#vue">Vue d’ensemble</a><a href="#methode">Méthode</a><a href="#relances">Pièges &amp; relances</a></nav></header>
<section class="fm-sec" id="vue"><h2 class="fm-h2"><span>1</span>Vue d’ensemble</h2>
<figure class="fm-fig"><a href="/fichesmeta/magnetostatique-1.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/magnetostatique-1.svg" alt="Carte du chapitre magnétostatique : symétries, Ampère, dipôle, Laplace" loading="lazy"></a></figure>
<div class="fm-cards fm-n4 ">
<article class="fm-card c-blue"><h3>① Symétries : B pseudo-vecteur</h3><ul><li>$\vec F=q\vec v\wedge\vec B$ ⇒ règles <b>inversées</b> par rapport à $\vec E$ (erreur n°1)</li><li>Plan de <b>symétrie</b> des courants passant par $M$ ⇒ $\vec B\perp\Pi$ ;  <b>antisymétrie</b> ⇒ $\vec B\in\Pi$</li><li>Invariances ⇒ variables : $B(r)\vec u_\theta$, $B(r)\vec u_z$</li><li>Lignes fermées, tournent autour des courants (main droite)</li></ul></article>
<article class="fm-card c-green"><h3>② Ampère</h3><ul><li>$\oint\vec B\cdot d\vec\ell=\mu_0I_{\mathrm{enl}}$ (contour orienté, $I$ algébrique, main droite)</li><li>Fil : $\mu_0I/2\pi r$ ;  fil épais : $\mu_0Ir/2\pi R^2$ ($r&lt;R$)</li><li>Solénoïde : $B=\mu_0nI$ dedans, $0$ dehors (admis)</li><li>Cavité : $\vec B=(\mu_0/2)\,\vec j\wedge\overrightarrow{OO'}$, uniforme</li></ul></article>
<article class="fm-card c-orange"><h3>③ Dipôle, aimant</h3><ul><li>$\vec m=I\,S\,\vec n$ (main droite), en A·m²</li><li>Loin : $B_r=\mu_0\,2m\cos\theta/4\pi r^3$, $B_\theta=\mu_0\,m\sin\theta/4\pi r^3$</li><li>$E_p=-\vec m\cdot\vec B$ ;  $\vec\Gamma=\vec m\wedge\vec B$ ;  $\vec F=\vec0$ si $\vec B$ uniforme</li><li>Boussole : $\omega_0=\sqrt{mB/J}$</li></ul></article>
<article class="fm-card c-purple"><h3>④ Force de Laplace</h3><ul><li>$d\vec F=I\,d\vec\ell\wedge\vec B_{\mathrm{ext}}$ ;  $d\vec F=\vec j\wedge\vec B\,d\tau$ ;  barre : $F=I\ell B$</li><li>Deux fils : $F/\ell=\mu_0I_1I_2/2\pi d$, <b>même sens ⇒ attraction</b></li><li>Circuit fermé, $\vec B$ uniforme : $\vec F=\vec0$ mais $\vec\Gamma\neq\vec0$</li><li>Un fil ne subit pas son propre champ</li></ul></article>
</div>
</section>
<section class="fm-sec" id="methode"><h2 class="fm-h2"><span>2</span>Ampère en 6 temps — et les situations types</h2>
<div class="fm-two fm-two-a"><div class="fm-col"><div class="fm-steps"><div class="fm-steps-head"><span></span><span>Ce qu’on fait</span><span>Piège / test</span></div>
<div class="fm-step c-blue"><span class="fm-n">1</span><div class="fm-act"><b>Repère adapté</b> et point $M$ <b>quelconque</b>.</div><div class="fm-trap">Raisonner sur un point particulier.</div></div>
<div class="fm-step c-blue"><span class="fm-n">2</span><div class="fm-act"><b>Symétries</b> des <i>courants</i> passant par $M$ ⇒ direction : $\vec B\perp$ plan de symétrie, $\vec B\in$ plan d’antisymétrie.</div><div class="fm-trap">Appliquer les règles de $\vec E$ ; regarder la géométrie sans le <b>sens</b> de $\vec j$.</div></div>
<div class="fm-step c-green"><span class="fm-n">3</span><div class="fm-act"><b>Invariances</b> ⇒ variables dont dépend $B$.</div><div class="fm-trap">Confondre symétrie (direction) et invariance (variables).</div></div>
<div class="fm-step c-green"><span class="fm-n">4</span><div class="fm-act"><b>Contour d’Ampère</b> fermé, orienté, passant par $M$, où $\vec B$ est tangent et de norme constante (ou ⊥).</div><div class="fm-trap">Contour ouvert, ne passant pas par $M$ ; oublier les côtés ⊥ qui ne contribuent pas.</div></div>
<div class="fm-step c-orange"><span class="fm-n">5</span><div class="fm-act"><b>Circulation</b> $=B\,\ell$ ;  <b>$I_{\mathrm{enl}}$</b> signé (main droite), $N$ spires ⇒ $N\,I$ ;  fil épais : $I\,r^2/R^2$.</div><div class="fm-trap">Signe du courant enlacé ; compter une spire au lieu de $N$ ; $\vec B$ « créé par les seuls courants enlacés ».</div></div>
<div class="fm-step c-purple"><span class="fm-n">6</span><div class="fm-act"><b>Conclusion vectorielle</b> + tests : dimension, sens, continuité, axe.</div><div class="fm-trap">$\mu_0NI$ n’est pas un champ : $n$ (spires/m) $\ne N$.</div></div>
</div>
<p class="fm-note"><b>Ampère inexploitable sans symétrie</b> (spire, segment, solénoïde fini) : le théorème reste vrai. Utiliser alors la superposition, ou les champs fournis (spire sur l’axe, dipôle).</p></div><div class="fm-col"><figure class="fm-fig"><a href="/fichesmeta/magnetostatique-2.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/magnetostatique-2.svg" alt="Théorème d&#x27;Ampère : fil, solénoïde, cavité" loading="lazy"></a></figure></div></div>
<h3 class="fm-h3">Situations types</h3>
<div class="fm-cards fm-n3 ">
<article class="fm-card c-blue"><h3>Solénoïde</h3><ul><li>$B_{\mathrm{ext}}=0$ <b>admis</b> : Ampère donne seulement « uniforme » (+ $B\to0$ à l’infini)</li><li>Rectangle à cheval sur l’enroulement : $B\,h=\mu_0\,n\,h\,I$ ; côtés ⊥ à l’axe : $\vec B\perp d\vec\ell$</li><li>Fini : centre $\mu_0nI$ ($\ell\gg R$), extrémité $\approx\mu_0nI/2$</li></ul></article>
<article class="fm-card c-green"><h3>Cavité dans un fil</h3><ul><li>Cylindre plein $(\vec j)$ + cavité $(-\vec j)$ ⇒ $\vec B=\frac{\mu_0}{2}\,\vec j\wedge\overrightarrow{OO'}$</li><li>Uniforme et ⊥ à $\overrightarrow{OO'}$ ; analogue de la cavité sphérique en électrostatique</li><li>Même idée : ligne bifilaire (courants opposés)</li></ul></article>
<article class="fm-card c-orange"><h3>Dipôle et boussole</h3><ul><li>TMC : $J\ddot\alpha=-mB\sin\alpha$ ⇒ $T=2\pi\sqrt{J/mB}$ ; stable pour $\vec m\parallel\vec B$</li><li>Champ non uniforme : dipôle aligné attiré vers les zones de champ fort</li><li>[HP] $\vec m=\gamma\vec L$ ⇒ précession de Larmor $\omega_L=\gamma B$</li></ul></article>
</div>
</section>
<section class="fm-sec" id="relances"><h2 class="fm-h2"><span>3</span>Pièges, astuces, relances de colle</h2>
<div class="fm-two fm-two-b"><div class="fm-col"><figure class="fm-fig"><a href="/fichesmeta/magnetostatique-3.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/magnetostatique-3.svg" alt="Champ magnétique : fil épais et sphère aimantée" loading="lazy"></a></figure></div><div class="fm-col"><div class="fm-rel"><div class="fm-rel-head"><span>Si l’élève…</span><span>…relancer par</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">écrit $\vec B$ dans le plan de symétrie</span><span class="fm-rel-b">« $\vec B$ est-il dans le plan ou ⊥ ? Comment le retrouver sans l’avoir appris ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">utilise Ampère</span><span class="fm-rel-b">« Le champ sur le contour est-il créé uniquement par les courants enlacés ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">annonce $B_{\mathrm{ext}}=0$</span><span class="fm-rel-b">« Qu’avez-vous supposé ? Ampère suffit-il à le montrer ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">pense « même sens ⇒ répulsion »</span><span class="fm-rel-b">« Deux fils parcourus dans le même sens : attraction ou répulsion ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">a fini</span><span class="fm-rel-b">« Fil percé d’une cavité excentrée ? Cette carte peut-elle être celle d’un dipôle électrique ? »</span></div>
</div></div></div>
<div class="fm-cards fm-n2 fm-big">
<article class="fm-card c-red"><h3>Pièges classiques</h3><ul><li><b>Règles de $\vec E$ appliquées à $\vec B$</b> : $\vec B\perp$ plans de symétrie des courants (erreur n°1).</li><li><b>Symétrie de la géométrie</b> au lieu de la distribution de courants : le sens de $\vec j$ compte.</li><li><b>Courant enlacé</b> : signe (orientation, main droite) ; une spire au lieu de $N$ ; fil épais $I\,r^2/R^2$.</li><li><b>$\vec B$ sur le contour créé par les seuls courants enlacés</b> : faux (comme Gauss).</li><li><b>Solénoïde</b> : Ampère ne démontre pas $B_{\mathrm{ext}}=0$ ; à l’extrémité, $\mu_0nI/2$ ; $n\ne N$.</li><li><b>Laplace</b> : $d\vec\ell\wedge\vec B$ (pas $\vec B\wedge d\vec\ell$), $d\vec\ell$ dans le sens du courant ; même sens ⇒ attraction.</li><li><b>Dipôle</b> : $E_p=-\vec m\cdot\vec B$, $\vec\Gamma=\vec m\wedge\vec B$ ; résultante nulle ≠ « aucune action » (couple).</li><li><b>Boussole</b> : son pôle N pointe vers le N géographique = pôle S magnétique de la Terre.</li></ul></article>
<article class="fm-card c-green"><h3>Astuces</h3><ul><li><b>Retrouver la direction</b> : tout plan contenant le fil est plan de symétrie ⇒ $\vec B$ orthoradial.</li><li><b>Comparer</b> fil chargé / fil parcouru : même $1/r$, directions ⊥ : le meilleur test de symétrie.</li><li><b>Dimensions</b> : $\mu_0I/$longueur et $\mu_0j_s$ sont des champs ; $\mu_0\varepsilon_0=1/c^2$.</li><li><b>Tests 30 s</b> : main droite ; $B$ continu sans courant surfacique ; centre de spire $\mu_0I/2R$ ; $z\gg R$ ⇒ $2\mu_0m/4\pi z^3$.</li><li><b>Plein + opposé</b> pour toute cavité ; lignes fermées, resserrées = champ intense.</li><li><b>Au centre d’une spire</b> $\vec B\parallel\vec m$ (dipôle électrique : $\vec E$ ⇅ $\vec p$ entre les charges).</li><li><b>Ordres de grandeur</b> : Terre 47 μT ; fil 1 A à 1 cm 20 μT ; solénoïde TP 1,3 mT ; IRM 1,5–3 T ; $B^2/2\mu_0\approx4\times10^5$ Pa à 1 T.</li><li>2×10⁻⁷ N/m (1 A, 1 m) ; $\mu_B=9{,}3\times10^{-24}$ A·m².</li></ul></article>
</div>
</section>
<nav class="fm-others"><span>Les fiches méta MP</span><a href="/colles/fiche-electrostatique/">Électrostatique</a><a href="/colles/fiche-magnetostatique/" class="on">Magnétostatique</a><a href="/colles/fiche-induction/">Induction</a><a href="/colles/fiche-conduction/">Conduction électrique</a><a class="fm-back" href="/colles/">← Retour aux colles</a></nav>
</div>
