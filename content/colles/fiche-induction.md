+++
title = "Fiche méta — Induction"
date = 2026-12-05T12:00:00+01:00
weight = 12
chapter = false
hidden = true
page_css = "css/fiche-meta.css"
+++

<div class="fm-page">
<header class="fm-hero">
<p class="fm-kicker">Fiche méta du colleur · MP</p>
<h1>Induction</h1>
<p class="fm-prog"><b>Programme de colle EM5</b><span class="fm-chip">Faraday–Lenz</span><span class="fm-chip">mutuelle et inductance propre</span><span class="fm-chip">densité d’énergie magnétique</span><span class="fm-chip">conversion électromécanique et bilans de puissance</span></p>
<p class="fm-prog fm-prog2">Socle MPSI §1.7.3–1.7.5 (flux, Faraday, Lenz, L, M, rail de Laplace, cadre tournant, Foucault).</p>
<nav class="fm-nav"><a href="#vue">Vue d’ensemble</a><a href="#methode">Méthode</a><a href="#relances">Pièges &amp; relances</a></nav></header>
<section class="fm-sec" id="vue"><h2 class="fm-h2"><span>1</span>Vue d’ensemble</h2>
<figure class="fm-fig"><a href="/fichesmeta/induction-1.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/induction-1.svg" alt="Carte du chapitre induction : flux, loi de Faraday, couplages et bilans" loading="lazy"></a></figure>
<div class="fm-cards fm-n4 ">
<article class="fm-card c-blue"><h3>① Faraday – Lenz</h3><ul><li>$e=-\,d\Phi/dt$ : <b>$e$ et $i$ fléchés dans le même sens</b> (convention générateur), $\vec n$ lié à $i$ par la main droite</li><li>$\Phi=\iint\vec B\cdot d\vec S$ ; cadre de $N$ spires : $\Phi=N\,B\,S\cos\theta$</li><li><b>Lenz</b> : l’effet <i>modère</i> la variation du flux (pas le flux lui-même)</li><li>Fixe : $e=\oint\vec E\cdot d\vec\ell$.  Mobile : $e=\oint(\vec v\wedge\vec B)\cdot d\vec\ell$</li></ul></article>
<article class="fm-card c-green"><h3>② Inductance propre et mutuelle</h3><ul><li>$\Phi_{\mathrm{propre}}=L\,i$ ;  $\Phi_{1\to2}=M\,i_1$ ;  $L&gt;0$, <b>$M$ signé</b>, $M^2\le L_1L_2$</li><li>$u_k=R_k\,i_k+L_k\,di_k/dt+M\,di_j/dt$ (récepteur)</li><li>Solénoïde long : $L=\mu_0N^2S/\ell$ ; influence totale : $M=\mu_0N_1N_2S/\ell$</li><li>Transfo parfait (récepteur partout) : $u_2/u_1=N_2/N_1$ ;  $N_1i_1+N_2i_2=0$</li></ul></article>
<article class="fm-card c-orange"><h3>③ Énergie magnétique</h3><ul><li>$E_m=\frac{1}{2}L\,i^2$ ; couplés : $\frac{1}{2}L_1i_1^2+\frac{1}{2}L_2i_2^2+M\,i_1i_2$</li><li>Densité : $u_m=B^2/2\mu_0$ ;  $E_m=\iiint u_m\,d\tau$</li><li><b>Astuce</b> : $L=2E_m/i^2$ ;  $E_m\ge0\Rightarrow M^2\le L_1L_2$</li><li>Poynting : $\partial u_{\mathrm{em}}/\partial t+\mathrm{div}\,\vec\Pi=-\vec j\cdot\vec E$</li></ul></article>
<article class="fm-card c-purple"><h3>④ Conversion électromécanique</h3><ul><li>Rail : $e=\pm B\,l\,v$, $F=\pm i\,l\,B$ : <b>signes fixés par l’orientation</b></li><li>Loi de conversion : $P_{\mathrm{Laplace}}+e\,i=0$, soit $F_L\,v=-\,e\,i$</li><li>Cadre : $\vec\Gamma=\vec m\wedge\vec B$ ; alternateur : $e=N\,B\,S\,\omega\sin\omega t$</li><li>Bilan : $P_{\mathrm{apportée}}=R\,i^2+\frac{d}{dt}(E_c+E_m)$</li></ul></article>
</div>
</section>
<section class="fm-sec" id="methode"><h2 class="fm-h2"><span>2</span>Le réflexe en 6 temps — tout problème d’induction</h2>
<div class="fm-two fm-two-a"><div class="fm-col"><div class="fm-steps"><div class="fm-steps-head"><span></span><span>Ce qu’on fait</span><span>Piège / test</span></div>
<div class="fm-step c-blue"><span class="fm-n">1</span><div class="fm-act"><b>Orienter</b> le circuit : choisir le sens de $i$ ⇒ normale $\vec n$ (main droite). Tous les signes en découlent.</div><div class="fm-trap">Changer d’orientation en cours de route ; flécher $e$ à contresens de $i$.</div></div>
<div class="fm-step c-blue"><span class="fm-n">2</span><div class="fm-act"><b>Cause</b> de la variation de $\Phi$ ? $B(t)$ (circuit fixe), mouvement (circuit mobile) ou les deux.</div><div class="fm-trap">Rail : $\Phi=B\,l\,x(t)$ ⇒ $e=-B\,l\,v$ (signe fixé par $\vec n$) : la géométrie qui varie compte autant que $B$.</div></div>
<div class="fm-step c-green"><span class="fm-n">3</span><div class="fm-act"><b>Flux total</b> $\Phi=\Phi_{\mathrm{ext}}+L\,i\,(+M\,i')$ ; $N$ spires ⇒ $N\,\Phi_1$.</div><div class="fm-trap">$L\,i$ compté <b>deux fois</b> (dans $e$ ET en dipôle $L$) : un seul endroit.</div></div>
<div class="fm-step c-green"><span class="fm-n">4</span><div class="fm-act"><b>Schéma équivalent</b> : $e=-d\Phi_{\mathrm{ext}}/dt$ en série avec $R$ (et $L$) ⇒ équation électrique $e=R\,i+L\,di/dt$.</div><div class="fm-trap">$e$ est une <b>fem</b> (source), pas la tension d’un dipôle récepteur.</div></div>
<div class="fm-step c-orange"><span class="fm-n">5</span><div class="fm-act"><b>Laplace</b> : $\vec F=i\,\vec\ell\wedge\vec B_{\mathrm{ext}}$, $\vec\Gamma=\vec m\wedge\vec B$ ⇒ TRC / TMC (équation mécanique).</div><div class="fm-trap">Seul $B_{\mathrm{ext}}$ agit (pas le champ propre) ; projeter $\vec F$ sur l’axe du mouvement.</div></div>
<div class="fm-step c-purple"><span class="fm-n">6</span><div class="fm-act"><b>Vérifier</b> : Lenz (ça freine ?), bilan de puissance, limites ($R\to0$, $t\to0$, $t\to\infty$), unités.</div><div class="fm-trap">Corriger un signe « pour que ça freine » sans comprendre d’où il vient.</div></div>
</div>
<p class="fm-note"><b>Lenz en une phrase</b> : la cause (variation de $\Phi$) engendre un effet ($i$ induit, force de Laplace) qui <b>s’oppose à cette variation</b> — le circuit « résiste » au changement. Si ton calcul donne un effet qui <i>amplifie</i> la cause, il y a une erreur de signe.</p></div><div class="fm-col"><figure class="fm-fig"><a href="/fichesmeta/induction-2.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/induction-2.svg" alt="Rail de Laplace : orientation, fem induite et force de Laplace" loading="lazy"></a></figure>
<div class="fm-box"><p><b>Sans générateur</b> : $\Phi=B\,l\,x$ ⇒ $e=-B\,l\,v$ ;  $i=e/R$ ;  $\vec F=i\,l\,B\,\vec u_x=-\frac{B^2l^2}{R}\,v\,\vec u_x$ ⇒ freinage ✓</p><p>$m\dot v=-\frac{B^2l^2}{R}v$ ⇒ $v=v_0e^{-t/\tau}$, $\tau=\frac{mR}{B^2l^2}$ ;  $F_Lv=-e\,i=-R\,i^2&lt;0$</p><p><b>Avec générateur $E$</b> (moteur) : $E-B\,l\,v=R\,i$ ⇒ $v_{\mathrm{lim}}=E/(B\,l)$.  <b>Avec $L$</b> : ordre 2 (type RLC).</p></div></div></div>
<h3 class="fm-h3">Situations types</h3>
<div class="fm-cards fm-n3 ">
<article class="fm-card c-blue"><h3>Circuit fixe, B(t)</h3><ul><li>Spire dans un solénoïde long : $\Phi=B(t)\,S$ ⇒ $e=-S\,dB/dt$</li><li>Maxwell–Faraday + symétrie : $E_\theta(r)=-\frac{r}{2}\frac{dB}{dt}$ (à l’intérieur) : $\vec E\ne\vec 0$ <b>sans aucune charge</b></li><li>Foucault : $\vec j=\gamma\vec E$ ⇒ chauffage $\propto\omega^2B^2$ (freinage, plaques à induction)</li></ul></article>
<article class="fm-card c-green"><h3>Deux bobines couplées, transfo</h3><ul><li>$u_1=R_1i_1+L_1\dot{i}_1+M\dot{i}_2$ ;  $u_2=R_2i_2+L_2\dot{i}_2+M\dot{i}_1$</li><li>Secondaire ouvert : $u_2=M\dot{i}_1$ ; parfait : $u_2=\frac{N_2}{N_1}u_1$ ;  $230\to12\,\mathrm{V}$ ⇒ $N_1/N_2\approx19$</li><li>Énergie : $E_m=\frac{1}{2}L_1i_1^2+\frac{1}{2}L_2i_2^2+M\,i_1i_2\ge0$</li></ul></article>
<article class="fm-card c-purple"><h3>Cadre tournant (alternateur / moteur)</h3><ul><li>$B$ uniforme ⟂ axe, $\omega$ constant : $\Phi=N\,B\,S\cos\omega t$ ⇒ $e=N\,B\,S\,\omega\sin\omega t$</li><li>Charge $R$ : $\langle P\rangle=\langle e^2\rangle/R$, fournie par l’opérateur mécanique</li><li>Moteur : $\Gamma=N\,i\,S\,B\sin\theta$ ;  $P=\Gamma\,\omega=-\,e\,i$</li></ul></article>
</div>
</section>
<section class="fm-sec" id="relances"><h2 class="fm-h2"><span>3</span>Pièges, astuces, relances de colle</h2>
<div class="fm-two fm-two-b"><div class="fm-col"><figure class="fm-fig"><a href="/fichesmeta/induction-3.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/fichesmeta/induction-3.svg" alt="Bilan de puissance : électrique, couplage, mécanique" loading="lazy"></a></figure></div><div class="fm-col"><div class="fm-rel"><div class="fm-rel-head"><span>Si l’élève…</span><span>…relancer par</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">hésite sur un signe</span><span class="fm-rel-b">« Dessine $i$ et $\vec n$. Comment varie $\Phi$ ? Que dit Lenz ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">donne $e$ sans justifier</span><span class="fm-rel-b">« Quel flux, à travers quelle surface <b>orientée</b> ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">perd le couplage</span><span class="fm-rel-b">« Écris les deux équations : où apparaissent $v$ et $i$ dans chacune ? »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">cale sur $L$ ou $M$</span><span class="fm-rel-b">« Passe par l’énergie $B^2/2\mu_0$, ou par un flux croisé simple. »</span></div>
<div class="fm-rel-row"><span class="fm-rel-a">a fini</span><span class="fm-rel-b">« Et si $R\to0$ ? avec un générateur ? avec $L$ ? Fais le bilan de puissance. »</span></div>
</div></div></div>
<div class="fm-cards fm-n2 fm-big">
<article class="fm-card c-red"><h3>Pièges classiques</h3><ul><li><b>Pas d’orientation</b> ⇒ signes de $e$, $i$, $\Phi$, $F$ incohérents.</li><li><b>Lenz</b> modère la <i>variation</i> de $\Phi$ : $B_{\mathrm{induit}}$ s’oppose à la variation, pas à $\vec B$ (il s’y ajoute si $\Phi$ diminue).</li><li><b>$B_{\mathrm{ext}}$ ≠ $B_{\mathrm{propre}}$</b> : le flux utilise $B$ total ($L\,i$) ; la force de Laplace utilise $B_{\mathrm{ext}}$ seul.</li><li><b>$M$ signé</b> : dépend des sens d’enroulement et d’orientation ; jamais « $M&gt;0$ » par défaut.</li><li><b>Énergie</b> : $\frac{1}{2}$ devant $L\,i^2$ mais <b>pas</b> devant le terme croisé $M\,i_1i_2$ ; l’énergie n’est pas additive.</li><li><b>Contact glissant, disque de Faraday</b> : flux mal défini ⇒ $e=\oint(\vec v\wedge\vec B)\cdot d\vec\ell$.</li><li><b>Régime continu</b> : $u_1$ constante ⇒ $u_2=0$ et $i_1$ limité par $R_1$ seule. Dans $L$ : $i$ est continu, pas $u$.</li><li><b>Moteur ↔ générateur</b> : $e\,i$ change de signe ; ne pas « recaler » un signe pour retrouver le résultat attendu.</li></ul></article>
<article class="fm-card c-green"><h3>Astuces</h3><ul><li>Orienter pour que $\Phi&gt;0$ (ou $\vec F$ selon l’axe) : moins de « − » à traîner.</li><li><b>Lenz d’abord</b> : prédire qualitativement (freine ? flux opposé ?), puis confirmer par le calcul.</li><li><b>Bilan automatique</b> : (éq. élec.)$\times i$ + (éq. méca.)$\times v$ ⇒ les termes de couplage s’annulent.</li><li><b>$L$ par l’énergie</b> : $L=2E_m/i^2$ (coaxial, tore, solénoïde). <b>$M$ par un flux croisé</b> : créer le champ avec le circuit le plus simple ($M_{12}=M_{21}$).</li><li>$N$ spires : $\Phi=N\Phi_1$ ⇒ $L\propto N^2$, $M\propto N_1N_2$.</li><li>Sinusoïdal : $\underline u=j\omega L\,\underline i+j\omega M\,\underline i'$ ; impédance ramenée $Z_{\mathrm{eq}}=R_1+jL_1\omega+\omega^2M^2/Z_2$.</li><li>Foucault = Lenz en volume : freinage + chauffage ; feuilleter le métal réduit les pertes.</li><li><b>Tests express</b> : unités (Wb = V·s = T·m², H = Wb/A), $t=0$ ($i$ continu), $t\to\infty$ (bobine = fil), $E_m\ge0$.</li></ul></article>
</div>
<p class="fm-foot">Colles déjà posées sur le thème : Transformateur torique · Inégalité de couplage · Pinces ampèremétriques (à compléter avec rail de Laplace, cadre tournant, haut-parleur, chauffage par induction).</p>
</section>
<nav class="fm-others"><span>Les fiches méta MP</span><a href="/colles/fiche-electrostatique/">Électrostatique</a><a href="/colles/fiche-magnetostatique/">Magnétostatique</a><a href="/colles/fiche-induction/" class="on">Induction</a><a href="/colles/fiche-conduction/">Conduction électrique</a><a class="fm-back" href="/colles/">← Retour aux colles</a></nav>
</div>
