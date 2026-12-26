+++
title = "Champ uniforme"
draft = false
+++

<link rel="stylesheet" href="/css/cours.css">
<script src="/js/cours.js" defer></script>
<script src="/js/bac.js" defer></script>
<script src="/js/tspe-labs.js" defer></script>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<p>Le mode révision masque les mots-clés&nbsp;: essayez de les retrouver de mémoire, puis cliquez dessus pour vérifier.</p>
</div>

## Champ de pesanteur uniforme {.nt-h2}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">champ de pesanteur</span> est décrit par un champ vectoriel $\vec{g}$ dont la direction est indiquée par un fil à plomb.</p>
<p>Placée dans un champ de pesanteur, toute masse $m$ subit une force <span class="imp nt-hole">$\vec{P}=m\vec{g}$</span> appelée <span class="imp nt-hole">poids</span>.</p>
</div>

<p class="nt-lead">La valeur de $g$ varie en fonction de la position sur Terre et de l'altitude.</p>

<div class="nt-lab" id="lab-g">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">L'intensité de la pesanteur à la surface de la Terre</p>
<canvas style="height:280px;" aria-label="Coupe de la Terre avec le point choisi et son vecteur g, et position de g sur une échelle"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Latitude&nbsp;: <b class="out-lat"></b><input type="range" data-p="lat" min="0" max="90" step="1" value="46"></label>
<label class="nt-ctrl">Altitude&nbsp;: <b class="out-alt"></b><input type="range" data-p="alt" min="0" max="9000" step="50" value="300"></label>
</div>
<div class="nt-read" aria-live="polite"><span>$g$ = <b class="out-g"></b></span></div>
<div class="nt-btns">
<button type="button" class="nt-btn" data-preset="0,0">équateur</button>
<button type="button" class="nt-btn" data-preset="49,35">Paris</button>
<button type="button" class="nt-btn" data-preset="90,0">pôle Nord</button>
<button type="button" class="nt-btn" data-preset="28,8849">sommet de l'Everest</button>
</div>
<p class="nt-note">Valeurs calculées pour un modèle d'ellipsoïde (sans les anomalies locales)&nbsp;: $g$ augmente de l'équateur vers les pôles, car la Terre est aplatie et tourne sur elle-même, et diminue avec l'altitude.</p>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">La «&nbsp;patate de Potsdam&nbsp;»</span></summary>
<div class="nt-d-body">
<p>La Terre n'est même pas exactement un ellipsoïde&nbsp;: la répartition inégale des masses dans son intérieur crée de petites anomalies du champ de pesanteur. Le géoïde, la surface qu'aurait un océan au repos recouvrant toute la Terre, s'écarte de l'ellipsoïde de référence de $+80$&nbsp;m à $-100$&nbsp;m environ. Représenté avec ces écarts très exagérés, il ressemble à une pomme de terre, d'où son surnom, venu du centre de recherche de Potsdam qui l'a cartographié&nbsp;: <a href="https://apod.nasa.gov/apod/ap141215.html" target="_blank" rel="noopener">voir l'image de la «&nbsp;patate de Potsdam&nbsp;»</a>.</p>
<p>Ces anomalies ne modifient la valeur de $g$ qu'à partir du troisième chiffre après la virgule.</p>
</div>
</details>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Au voisinage de la surface d'une planète, sur des distances faibles par rapport à son rayon, le champ de pesanteur $\vec{g}$ peut être considéré comme <span class="imp nt-hole">uniforme</span>.</p>
<p class="nt-note">Uniforme signifie partout identique&nbsp;: $\vec{g}=\overrightarrow{\text{cte}}$.</p>
</div>

<div class="nt-lab" id="lab-zoom">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Zoomer pour voir le champ devenir uniforme</p>
<canvas style="height:300px;" aria-label="Vecteurs du champ de pesanteur autour de la Terre, vus de plus en plus près de la surface"></canvas>
<label class="nt-ctrl">Zoom vers la surface&nbsp;: <input type="range" min="0" max="3.6" step="0.02" value="0"></label>
<div class="nt-read" aria-live="polite"><span>largeur de la zone&nbsp;: <b class="out-w"></b></span><span>écart de direction&nbsp;: <b class="out-dir"></b></span><span>écart de norme&nbsp;: <b class="out-norm"></b></span></div>
<p class="nt-msg">Vu de loin, le champ est dirigé vers le centre de la Terre et diminue avec la distance. Sur une zone de quelques kilomètres, les vecteurs sont pratiquement parallèles et de même norme&nbsp;: le champ est uniforme.</p>
</div>

## Équations horaires du mouvement et équation de la trajectoire {.nt-h2}

<p class="nt-lead">On étudie le lancer d'une balle de basket. À l'instant $t=0$, la balle quitte les mains du joueur.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>On néglige les forces de frottement $\Rightarrow$ seule force extérieure&nbsp;: <span class="imp nt-hole">le poids</span> $\Leftrightarrow$ situation de <span class="imp nt-hole">chute libre</span>.</p>
</div>

<p class="nt-lead">Dans le <b>référentiel terrestre</b>, supposé <b>galiléen</b>, le mouvement du centre de masse $\mathrm{M}$ d'un système de masse constante $m$ est étudié dans le repère d'espace $(\mathrm{O};\vec{i},\vec{j},\vec{k})$.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 600 380" role="img" aria-label="Repère et conditions initiales : le point part de M0 à la hauteur h avec une vitesse v0 faisant l'angle alpha avec l'horizontale ; le champ de pesanteur g est vertical vers le bas"><rect x="0" y="330" width="600" height="50" fill="#F1F5F9"/><line x1="40" y1="330" x2="572.0" y2="330.0" stroke="var(--slate)" stroke-width="1.5" stroke-linecap="round"/><polygon points="580.0,330.0 570.0,335.0 570.0,325.0" fill="var(--slate)"/><line x1="90" y1="360" x2="90.0" y2="33.0" stroke="var(--slate)" stroke-width="1.5" stroke-linecap="round"/><polygon points="90.0,25.0 95.0,35.0 85.0,35.0" fill="var(--slate)"/><text x="572" y="352" font-size="15" fill="var(--slate)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">x</text><text x="72" y="34" font-size="15" fill="var(--slate)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">z</text><text x="74" y="352" font-size="16" fill="var(--ink)" text-anchor="middle" font-weight="700">O</text><line x1="90" y1="330" x2="132.0" y2="330.0" stroke="var(--blue)" stroke-width="3" stroke-linecap="round"/><polygon points="140.0,330.0 130.0,335.0 130.0,325.0" fill="var(--blue)"/><text x="108" y="356" font-size="16" fill="var(--blue)" font-family="Georgia, serif" font-style="italic" font-weight="700">i</text><line x1="108" y1="341" x2="116.8" y2="341" stroke="var(--blue)" stroke-width="1.4"/><polygon points="119.8,341.0 114.8,343.6 114.8,338.4" fill="var(--blue)"/><line x1="90" y1="330" x2="90.0" y2="288.0" stroke="var(--blue)" stroke-width="3" stroke-linecap="round"/><polygon points="90.0,280.0 95.0,290.0 85.0,290.0" fill="var(--blue)"/><text x="64" y="300" font-size="16" fill="var(--blue)" font-family="Georgia, serif" font-style="italic" font-weight="700">k</text><line x1="64" y1="285" x2="72.8" y2="285" stroke="var(--blue)" stroke-width="1.4"/><polygon points="75.8,285.0 70.8,287.6 70.8,282.4" fill="var(--blue)"/><line x1="70" y1="200" x2="90" y2="200" stroke="var(--muted)" stroke-dasharray="4 3"/><text x="60" y="205" font-size="17" fill="var(--ink)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">h</text><path d="M145,200 A55,55 0 0,0 135.1,168.5 L90,200 Z" fill="#F9A8D4" opacity=".45"/><text x="158" y="186" font-size="17" fill="var(--rose)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">α</text><line x1="90" y1="200" x2="204.9" y2="200.0" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 4"/><polygon points="212.9,200.0 202.9,205.0 202.9,195.0" fill="#D97706"/><line x1="212.9" y1="200" x2="212.9" y2="114.0" stroke="#D97706" stroke-width="2" stroke-dasharray="5 4"/><polygon points="212.9,115.0 217.4,124.0 208.4,124.0" fill="#D97706"/><line x1="90" y1="200" x2="206.3" y2="118.6" stroke="#D97706" stroke-width="3.2" stroke-linecap="round"/><polygon points="212.9,114.0 207.5,123.8 201.8,115.6" fill="#D97706"/><text x="130" y="138" font-size="19" fill="#D97706" font-family="Georgia, serif" font-style="italic" font-weight="700">v<tspan font-size="12" dy="4">0</tspan></text><line x1="130" y1="120" x2="140.45" y2="120" stroke="#D97706" stroke-width="1.4"/><polygon points="143.4,120.0 138.4,122.6 138.4,117.4" fill="#D97706"/><text x="121.4" y="224" font-size="15" fill="#D97706" font-family="Georgia, serif" font-style="italic" font-weight="700">v<tspan font-size="11" dy="4">0</tspan><tspan dy="-4"> cos α</tspan></text><text x="222.9" y="162.0" font-size="15" fill="#D97706" font-family="Georgia, serif" font-style="italic" font-weight="700">v<tspan font-size="11" dy="4">0</tspan><tspan dy="-4"> sin α</tspan></text><circle cx="90" cy="200" r="6" fill="var(--rose)"/><text x="60" y="188" font-size="16" fill="var(--rose)" font-family="Georgia, serif" font-style="italic" font-weight="700">M<tspan font-size="11" dy="4">0</tspan></text><line x1="470" y1="90" x2="470.0" y2="167.0" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/><polygon points="470.0,175.0 465.0,165.0 475.0,165.0" fill="#059669"/><text x="482" y="140" font-size="19" fill="#059669" font-family="Georgia, serif" font-style="italic" font-weight="700">g</text><line x1="482" y1="122" x2="492.45" y2="122" stroke="#059669" stroke-width="1.4"/><polygon points="495.4,122.0 490.4,124.6 490.4,119.4" fill="#059669"/><text x="470" y="205" font-size="12" fill="#059669" text-anchor="middle" font-weight="700">champ de pesanteur</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-flag"></i>Conditions initiales</p>
<p>À la date $t=0$, le point $\mathrm{M}$ est situé en $\mathrm{M_0}(0,0,h)$. Et son vecteur vitesse initial vaut&nbsp;:</p>
<p class="nt-center">$\vec{v}(t=0)=\vec{v}_0\begin{cases}v_x(0)=v_0\cos(\alpha)\\v_y(0)=0\\v_z(0)=v_0\sin(\alpha)\end{cases}$</p>
</div>

<details class="nt-d nt-plus" id="memo-primitives">
<summary><span class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Mémo maths</span><span class="nt-sum">Primitives&nbsp;: les outils nécessaires </span></summary>
<div class="nt-d-body">
<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Définition</p>
<p class="nt-f-math">$$F' = f$$</p>
<div class="nt-f-units"><span>une <b>primitive</b> $F$ d'une fonction $f$ est une fonction dont la <b>dérivée</b> est égale à $f$</span></div>
</div>
<p>Trouver une primitive, c'est donc faire le chemin inverse de la dérivation&nbsp;: on cherche une fonction <i>dont la dérivée</i> est connue. En cinématique, c'est exactement ce qu'il faut faire pour remonter de l'accélération à la vitesse, puis de la vitesse à la position&nbsp;:</p>
<p class="nt-center">$\vec{a} = \dfrac{\mathrm{d}\vec{v}}{\mathrm{d}t}$ &nbsp;donc&nbsp; $\vec{v}$ est une primitive de $\vec{a}$, &nbsp;&nbsp;et&nbsp;&nbsp; $\vec{v} = \dfrac{\mathrm{d}\overrightarrow{\mathrm{OM}}}{\mathrm{d}t}$ &nbsp;donc&nbsp; $\overrightarrow{\mathrm{OM}}$ est une primitive de $\vec{v}$.</p>
<div class="nt-scroll">
<table class="nt-t">
<thead><tr><th>Fonction $f(t)$</th><th>Ses primitives $F(t)$</th><th>Exemple en cinématique</th></tr></thead>
<tbody>
<tr><td>$0$ (fonction nulle)</td><td>$\beta$ (fonctions constantes)</td><td>$a_x = 0 \Rightarrow v_x = \mathrm{cte}$</td></tr>
<tr><td>$\alpha$ (fonction constante)</td><td>$\alpha t + \beta$ (fonctions affines)</td><td>$a_z = -g \Rightarrow v_z = -gt + c_3$</td></tr>
<tr><td>$\alpha t + \beta$ (fonction affine)</td><td>$\frac12 \alpha t^2 + \beta t + \gamma$ (polynômes du second degré)</td><td>$v_z = -gt + c_3 \Rightarrow z = -\frac12 g t^2 + c_3 t + c'_3$</td></tr>
</tbody>
</table>
</div>
<p class="nt-note">Ici, $\alpha$, $\beta$ et $\gamma$ sont des constantes.</p>
<p><b>Pourquoi des constantes&nbsp;?</b> La dérivée d'une constante est nulle&nbsp;: si $F$ est une primitive de $f$, alors $F + 3$, $F - 7$ ou $F + \beta$ en sont aussi. Une fonction a donc une infinité de primitives, qui ne diffèrent que d'une constante. En physique, c'est la <b>condition initiale</b> (position ou vitesse à $t = 0$) qui permet de choisir la bonne.</p>
<p><b>Le réflexe pour vérifier&nbsp;:</b> on dérive le résultat obtenu et l'on doit retrouver la fonction de départ. Par exemple, la dérivée de $-\frac12 g t^2 + c_3 t + c'_3$ est bien $-gt + c_3$.</p>
<p><b>Une interprétation géométrique&nbsp;: l'aire sous la courbe.</b> La distance parcourue entre $0$ et $t$ est égale à l'aire sous la courbe de la vitesse $v(t)$. Pour une vitesse affine $v(t) = v_0 + at$, cette aire se découpe en un rectangle ($v_0 \times t$) et un triangle ($\frac12 \times t \times at = \frac12 a t^2$)&nbsp;: on retrouve $x(t) = x_0 + v_0 t + \frac12 a t^2$ sans aucun calcul de primitive.</p>
<div class="nt-lab" id="lab-aire">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">La distance parcourue est une aire</p>
<canvas style="height:260px;" aria-label="Courbe de la vitesse en fonction du temps et aire sous la courbe, découpée en un rectangle et un triangle"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Vitesse initiale $v_0$&nbsp;: <b class="out-v0"></b><input type="range" data-p="v0" min="0" max="10" step="0.5" value="4"></label>
<label class="nt-ctrl">Accélération $a$&nbsp;: <b class="out-a"></b><input type="range" data-p="a" min="0" max="4" step="0.1" value="2"></label>
<label class="nt-ctrl">Date $t$&nbsp;: <b class="out-t"></b><input type="range" data-p="t" min="0" max="5" step="0.1" value="3"></label>
</div>
<div class="nt-read" aria-live="polite"><span>rectangle $v_0 t$ = <b class="out-rect"></b></span><span>triangle $\frac12 a t^2$ = <b class="out-tri"></b></span><span>distance parcourue = <b class="out-x"></b></span></div>
</div>
<p class="nt-note">C'est le lien profond entre primitives et intégrales&nbsp;: «&nbsp;intégrer&nbsp;» une fonction, c'est calculer l'aire sous sa courbe, et cette aire s'obtient justement avec une primitive.</p>
</div>
</details>

<ol class="nt-steps">
<li>
<p class="nt-step-t">Inventaire des forces extérieures</p>
<p>Une seule force extérieure s'exerce sur le système&nbsp;: <span class="imp nt-hole">le poids</span> $\vec{P}=m\vec{g}$.</p>
</li>
<li>
<p class="nt-step-t" style="color:#059669;">Vecteur accélération</p>
<p>Application de la deuxième loi de Newton&nbsp;:</p>
<p class="nt-center">$m{\color{#059669}\vec{a}} = \sum \vec{F}_\mathrm{ext} \Rightarrow m{\color{#059669}\vec{a}}=m\vec{g} \Rightarrow {\color{#059669}\vec{a}}=\vec{g}$</p>
<p>Le mouvement est <span class="imp nt-hole">uniformément accéléré vers le bas</span>, et les coordonnées du vecteur accélération sont&nbsp;:</p>
<p class="nt-center">${\color{#059669}\vec{a}(t)\begin{cases}a_x(t)=0\\a_y(t)=0\\a_z(t)=-g\end{cases}}$</p>
</li>
<li>
<p class="nt-step-t" style="color:#D97706;">Vecteur vitesse</p>
<p>Les coordonnées du vecteur vitesse sont des <span class="imp nt-hole"><a href="#memo-primitives">primitives</a></span> (voir le mémo ci-dessus) des coordonnées du vecteur accélération&nbsp;:</p>
<p class="nt-center">${\color{#059669}\begin{cases}\frac{\mathrm{d}v_x}{\mathrm{d}t}=0\\[1mm]\frac{\mathrm{d}v_y}{\mathrm{d}t}=0\\[1mm]\frac{\mathrm{d}v_z}{\mathrm{d}t}=-g\end{cases}} \Rightarrow {\color{#D97706}\vec{v}(t)\begin{cases}v_x(t)=c_1\\v_y(t)=c_2\\v_z(t)=-gt+c_3\end{cases}}$</p>
<p>On obtient les constantes d'intégration grâce aux <span class="imp nt-hole">conditions initiales</span>&nbsp;: $v_x(0)=c_1=v_0\cos\alpha$, $v_y(0)=c_2=0$ et $v_z(0)=c_3=v_0\sin\alpha$. D'où&nbsp;:</p>
<p class="nt-center">${\color{#D97706}\vec{v}(t)\begin{cases}v_x(t)=v_0\cos\alpha\\v_y(t)=0\\v_z(t)=-gt+v_0\sin\alpha\end{cases}}$</p>
</li>
<li>
<p class="nt-step-t" style="color:#2A6BC4;">Vecteur position</p>
<p>Les coordonnées du vecteur position sont des primitives des coordonnées du vecteur vitesse&nbsp;:</p>
<p class="nt-center">${\color{#2A6BC4}\overrightarrow{\mathrm{OM}}(t)\begin{cases}x(t)=(v_0\cos\alpha)t+c'_1\\y(t)=c'_2\\z(t)=-\frac12 gt^2+(v_0\sin\alpha)t+c'_3\end{cases}}$</p>
<p>Avec les conditions initiales&nbsp;: $x(0)=c'_1=0$, $y(0)=c'_2=0$ et $z(0)=c'_3=h$. D'où&nbsp;:</p>
<p class="nt-center">${\color{#2A6BC4}\overrightarrow{\mathrm{OM}}(t)\begin{cases}x(t)=(v_0\cos\alpha)\,t\\y(t)=0\\z(t)=-\frac12 gt^2+(v_0\sin\alpha)\,t+h\end{cases}}$</p>
</li>
<li>$\color{#059669} \vec{a}(t)$, $\color{#D97706} \vec{v}(t)$ et $\color{#2A6BC4}\overrightarrow{\mathrm{OM}}(t)$ sont les <span class="imp nt-hole">équations horaires</span> du mouvement.</li>
</ol>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Équations horaires du mouvement</p>
<p class="nt-f-math">$$\begin{array}{r@{\,}l}
{\color{#6EE7B7}\vec{a}(t)} & {\color{#6EE7B7}\begin{cases}a_x(t)=0\\a_y(t)=0\\a_z(t)=-g\end{cases}}\\[4mm]
{\color{#FCD34D}\vec{v}(t)} & {\color{#FCD34D}\begin{cases}v_x(t)=v_0\cos\alpha\\v_y(t)=0\\v_z(t)=-gt+v_0\sin\alpha\end{cases}}\\[4mm]
{\color{#93C5FD}\overrightarrow{\mathrm{OM}}(t)} & {\color{#93C5FD}\begin{cases}x(t)=(v_0\cos\alpha)\,t\\y(t)=0\\z(t)=-\frac12 gt^2 + (v_0\sin\alpha)\,t + h\end{cases}}
\end{array}$$</p>
</div>

<div class="nt-lab" id="lab-eqhor">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Les équations horaires de la position en graphes</p>
<canvas style="height:420px;" aria-label="Deux graphes superposés : l'abscisse x(t), une droite, et la hauteur z(t), une parabole, en fonction du temps, avec un curseur de date et les tangentes aux courbes"></canvas>
<label class="nt-ctrl">Date $t$&nbsp;: <b class="out-t"></b><input type="range" data-p="t" min="0" max="1000" step="1" value="0"></label>
<div class="nt-ctrls">
<label class="nt-ctrl">Vitesse initiale $v_0$&nbsp;: <b class="out-v0"></b><input type="range" data-p="v0" min="0" max="15" step="0.1" value="8"></label>
<label class="nt-ctrl">Angle $\alpha$&nbsp;: <b class="out-al"></b><input type="range" data-p="al" min="0" max="90" step="1" value="55"></label>
<label class="nt-ctrl">Hauteur initiale $h$&nbsp;: <b class="out-h"></b><input type="range" data-p="h" min="0" max="5" step="0.1" value="1.5"></label>
</div>
<div class="nt-read" aria-live="polite"><span>$x$ = <b class="out-x"></b></span><span>$z$ = <b class="out-z"></b></span><span>$v_x$ = <b class="out-vx"></b></span><span>$v_z$ = <b class="out-vz"></b></span></div>
<div class="nt-btns">
<label class="nt-check"><input type="checkbox" data-p="tan" checked> tangentes</label>
<button type="button" class="nt-btn nt-btn-main" data-act="play"><i class="fa-solid fa-pause"></i>&nbsp; Pause</button>
</div>
<p class="nt-note">$x(t)$ est une fonction affine&nbsp;: sa tangente est la courbe elle-même, de pente constante $v_x=v_0\cos\alpha$. $z(t)$ est un polynôme du second degré&nbsp;: la pente de sa tangente est $v_z=-gt+v_0\sin\alpha$, positive à la montée, nulle au sommet, négative à la descente. Le curseur de date arrête l'animation et vous laisse remonter le temps.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: obtenir l'équation de la trajectoire $z(x)$</p>
<ol class="nt-steps">
<li><p>On isole $t$ grâce à l'équation $x(t)$&nbsp;: $x = (v_0\cos\alpha)\,t \Rightarrow t = \dfrac{x}{v_0\cos\alpha}$.</p></li>
<li><p>On remplace dans $z(t)$&nbsp;: $z(x)=-\dfrac12 g \left(\dfrac{x}{v_0\cos\alpha}\right)^2+v_0\sin\alpha\left(\dfrac{x}{v_0\cos\alpha}\right)+h$.</p></li>
</ol>
</div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Équation de la trajectoire</p>
<p class="nt-f-math">$$z(x)=-\frac{g}{2\left(v_0\cos\alpha\right)^2}\,x^2+\tan(\alpha)\, x+h$$</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La trajectoire est donc <span class="imp nt-hole">plane</span> (comprise dans le plan $(\mathrm{O},\vec{i},\vec{k})$).</p>
<p>Le mouvement de chute libre est <span class="imp nt-hole">parabolique</span> (la trajectoire est une portion de parabole).</p>
</div>

<div class="nt-lab" id="lab-chute">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Un lancer en chute libre</p>
<canvas style="height:340px;" aria-label="Trajectoire parabolique d'un objet lancé, avec ses vecteurs vitesse et accélération"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Vitesse initiale $v_0$&nbsp;: <b class="out-v0"></b><input type="range" data-p="v0" min="1" max="15" step="0.1" value="10"></label>
<label class="nt-ctrl">Angle $\alpha$&nbsp;: <b class="out-al"></b><input type="range" data-p="al" min="0" max="90" step="1" value="50"></label>
<label class="nt-ctrl">Hauteur initiale $h$&nbsp;: <b class="out-h"></b><input type="range" data-p="h" min="0" max="5" step="0.1" value="2"></label>
<label class="nt-ctrl">Masse $m$&nbsp;: <b class="out-m"></b><input type="range" data-p="m" min="0.1" max="10" step="0.1" value="0.6"></label>
</div>
<div class="nt-read" aria-live="polite"><span>portée = <b class="out-x"></b></span><span>hauteur maximale = <b class="out-z"></b></span><span>durée du vol = <b class="out-t"></b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="play"><i class="fa-solid fa-pause"></i>&nbsp; Pause</button></div>
<p class="nt-note">Points espacés de 0,1&nbsp;s (animation au ralenti). Les pointillés orange sont les composantes de $\vec{v}$&nbsp;: $v_x$ ne change jamais, $v_z$ diminue puis s'inverse. Changez la masse&nbsp;: le ballon grossit, mais rien d'autre ne change&nbsp;!</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Le mouvement de chute libre <span class="imp nt-hole">ne dépend pas de la masse</span>&nbsp;!</p>
<p>En effet, la masse a disparu dès le départ (2<sup>e</sup> loi de Newton).</p>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Vidéos sur la chute libre</span></summary>
<div class="nt-d-body">
<ul class="nt-facts">
<li><a href="https://www.youtube.com/watch?v=E43-CfukEgs" target="_blank" rel="noopener">Une vidéo sur l'indépendance de la chute libre vis-à-vis de la masse</a>.</li>
<li><a href="https://www.youtube.com/watch?v=I9HfX9-3oRk" target="_blank" rel="noopener">Une vidéo sur la détermination géométrique de la portée maximale et de l'angle nécessaire pour l'obtenir à vitesse initiale et hauteur fixée</a>.</li>
<li><a href="https://www.youtube.com/watch?v=Un5roSKDusQ" target="_blank" rel="noopener">Une vidéo sur la parabole de sûreté (la parabole enveloppant toutes les trajectoires obtenues à vitesse initiale donnée et angles variables)</a>.</li>
</ul>
</div>
</details>

## Petits exercices {.nt-h2}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice 1</p>
<p>Une pierre est lâchée sans vitesse initiale au-dessus d'un puits. On mesure une durée $\Delta t = \pu{2 s}$ avant d'entendre «&nbsp;plouf&nbsp;».</p>
<p>Si on néglige les frottements, quelle est la profondeur approximative du puits&nbsp;? Que peut-on supposer en réalité&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la méthode</span></summary>
<div class="nt-d-body">
<p>Avec $v_0 = 0$, l'équation horaire verticale se réduit à&nbsp;:</p>
<p class="nt-center">$z(t) = h - \frac12 g t^2$</p>
<p>La pierre touche le sol quand $z = 0$&nbsp;:</p> 
<p class="nt-center">$h = \frac12 g\,\Delta t^2$</p>
<p>Pour $\Delta t = \pu{2 s}$, $h \approx \pu{20 m}$.</p>
<p>En réalité, les frottements de l'air ralentissent la pierre&nbsp;: pour une même durée de chute, elle parcourt une distance plus faible. La profondeur calculée surestime donc la profondeur réelle.<br>
Une autre raison nous fait un poil surestimer la profondeur&nbsp;: le temps que met le son pour remonter à la surface qui nous fait surestimer la durée de chute (mais ça rajouterait moins d'un dixième de seconde ici).</p>
</div>
</details>

<div class="nt-lab" id="lab-puits">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Une pierre dans un puits</p>
<canvas style="height:380px;" aria-label="Chute d'une pierre dans un puits, avec chronomètre"></canvas>
<label class="nt-ctrl">Profondeur du puits $h$&nbsp;: <b class="out-h"></b><input type="range" data-p="h" min="5" max="100" step="1" value="20"></label>
<div class="nt-ctrl">Objet lâché&nbsp;:
<div class="nt-seg" role="radiogroup">
<label><input type="radio" name="objet" value="pierre" checked><span>pierre (200 g)</span></label>
<label><input type="radio" name="objet" value="balle"><span>balle de ping-pong (2,7 g)</span></label>
</div>
</div>
<div class="nt-btns">
<label class="nt-check"><input type="checkbox" data-p="frot"> frottements de l'air</label>
<label class="nt-check"><input type="checkbox" data-p="son"> temps de remontée du son</label>
<button type="button" class="nt-btn nt-btn-main" data-act="go"><i class="fa-solid fa-hand"></i>&nbsp; Lâcher</button>
</div>
<div class="nt-read" aria-live="polite"><span>chute libre&nbsp;: <b class="out-t0"></b></span><span>chute simulée&nbsp;: <b class="out-t"></b></span><span>«&nbsp;plouf&nbsp;» entendu après&nbsp;: <b class="out-plouf"></b></span></div>
<p class="nt-note">«&nbsp;Chute libre&nbsp;» correspond au calcul $\Delta t = \sqrt{2h/g}$. Pour une pierre, les frottements de l'air ne changent presque rien sur quelques dizaines de mètres&nbsp;; pour une balle de ping-pong, très légère, ils changent tout. Le son, lui, remonte à environ $\pu{340 m*s-1}$.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-volleyball"></i>Exercice 2</p>
<p>À quelle vitesse minimale doit partir la balle 🏐 pour passer le filet&nbsp;? Le joueur frappe la balle à la hauteur $h = \pu{3,50 m}$ avec une vitesse horizontale, depuis le fond du terrain de longueur $L = \pu{18,0 m}$&nbsp;; le filet, au milieu du terrain, a une hauteur $H = \pu{2,40 m}$. Rayon de la balle&nbsp;: $r=\pu{10 cm}$.</p>
</div>

<div class="nt-lab" id="lab-volley">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Le service au volley</p>
<canvas style="height:280px;" aria-label="Trajectoire d'un service au volley, du serveur jusqu'au sol, par-dessus le filet"></canvas>
<label class="nt-ctrl">Vitesse du service $v_0$&nbsp;: <b class="out-v0"></b><input type="range" min="12" max="28" step="0.1" value="17"></label>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="play"><i class="fa-solid fa-pause"></i>&nbsp; Pause</button></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<ol class="nt-steps">
<li><p>Ici, la vitesse initiale est purement horizontale ($\Rightarrow \alpha=0$)&nbsp;: $\vec{v}_0 \begin{cases}v_0\\0\\0\end{cases}$. L'équation de la trajectoire devient alors&nbsp;:</p>
 <p class="nt-center">$z(x) = -\dfrac{g}{2v_0^2}x^2 + h$.</p></li>
<li><p>Pour que le ballon passe au-dessus du filet, il faut&nbsp;: $z(x_\mathrm{filet})=z(L/2) > H+r$, soit</p>
<p class="nt-center">$-\dfrac{g}{2v_0^2}\left(\dfrac L2\right)^{2} + h > H+r \Leftrightarrow \dfrac{g}{2v_0^2}\left(\dfrac L2\right)^2 < h-(H+r) \Leftrightarrow v_0 > \sqrt{\dfrac{g L^2}{8\left(h-(H+r)\right)}}$</p></li>
<li><p>Application numérique&nbsp;: $v_0 > \sqrt{\dfrac{9{,}8 \times 18^2}{8\times\left(3{,}50-(2{,}40+0{,}10)\right)}}$, soit $v_0 > \pu{20 m*s-1}$.</p></li>
<li><p><b>Question subsidiaire&nbsp;: comment s'assurer que le service atterrit bien dans les limites du terrain&nbsp;?</b> On trouve la distance horizontale $x_\mathrm{sol}$ parcourue par le ballon au moment de toucher le sol en résolvant $z(x_\mathrm{sol})=r$&nbsp;:</p>
<p class="nt-center">$-\dfrac{g}{2v_0^2}x_\mathrm{sol}^2 + h = r \Rightarrow x_\mathrm{sol} = \pm v_0\sqrt{\dfrac{2(h-r)}{g}}$</p>
<p>Seule la solution positive (devant le serveur) nous intéresse. Il faut donc $v_0\sqrt{\dfrac{2(h-r)}{g}} < L$, soit $v_0 < L\sqrt{\dfrac{g}{2(h-r)}} = 18\times \sqrt{\dfrac{9{,}8}{2\times (3{,}50-0{,}10)}} = \pu{22 m*s-1}$.</p></li>
</ol>
<p>La vitesse du service doit finalement être comprise entre 20 et 22&nbsp;m·s⁻¹. Easy peasy.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-puzzle-piece"></i>Énigme</p>
<p>Deux tours ont la même hauteur. Au sommet de la tour de droite, une balle rouge est lâchée sans vitesse initiale. <b>Au même instant</b>, on tire une balle bleue depuis le sommet de la tour de gauche.</p>
<p>Dans quelle direction faut-il tirer la balle bleue pour qu'elle atteigne la balle rouge pendant sa chute&nbsp;? Faites une prédiction avant d'essayer&nbsp;!</p>
</div>

<div class="nt-lab" id="lab-tours">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Les deux tours</p>
<canvas style="height:340px;" aria-label="Deux tours : une balle tirée depuis la tour de gauche, une balle lâchée depuis la tour de droite"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Direction du tir&nbsp;: <b class="out-ang"></b><input type="range" data-p="ang" min="-25" max="25" step="1" value="15"></label>
<label class="nt-ctrl">Vitesse du tir&nbsp;: <b class="out-v0"></b><input type="range" data-p="v0" min="5" max="30" step="0.5" value="18"></label>
</div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="tir"><i class="fa-solid fa-crosshairs"></i>&nbsp; Tirer</button></div>
<p class="nt-msg" aria-live="polite">Réglez le tir, puis cliquez sur «&nbsp;Tirer&nbsp;».</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir l'explication</span></summary>
<div class="nt-d-body">
<p>Il faut viser <b>directement la balle rouge</b>, c'est-à-dire ici tirer à l'horizontale, comme si elle n'allait pas tomber&nbsp;! Et cela marche quelle que soit la vitesse du tir, pourvu que la balle bleue arrive avant que la rouge ne touche le sol.</p>
<p>Pourquoi&nbsp;? Les deux balles subissent la même accélération $\vec{g}$. Par rapport à la trajectoire rectiligne qu'elle suivrait sans pesanteur, chacune est descendue, à chaque instant, de la même hauteur $\frac12 g t^2$. La balle rouge est descendue de $\frac12 g t^2$ sous son point de départ, et la balle bleue de $\frac12 g t^2$ sous la ligne de visée&nbsp;: si la ligne de visée passait par la balle rouge au départ, les deux balles se retrouvent au même point.</p>
<p>Autre façon de le voir&nbsp;: dans un référentiel qui tombe lui-même en chute libre (comme une cabine d'ascenseur dont le câble a cassé), la pesanteur «&nbsp;disparaît&nbsp;»&nbsp;: la balle rouge y est immobile et la balle bleue y va en ligne droite, droit sur elle.</p>
<p class="nt-note">C'est une version de l'expérience classique du «&nbsp;chasseur et du singe&nbsp;»&nbsp;: un singe qui se lâche de sa branche au moment du tir est touché si le chasseur le vise directement.</p>
</div>
</details>

## Aspects énergétiques {.nt-h2}

<p class="nt-lead">Rappels de première&nbsp;: le travail d'une force constante $\vec{F}$ le long d'un déplacement de A à B vaut $W_\mathrm{AB}(\vec{F}) = \vec{F}\cdot\overrightarrow{\mathrm{AB}} = F\times \mathrm{AB}\times\cos\theta$ (en joules), où $\theta$ est l'angle entre $\vec{F}$ et $\overrightarrow{\mathrm{AB}}$.</p>

<div class="nt-grid">
<div class="nt-f" style="margin:0 auto;">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Théorème de l'énergie cinétique</p>
<p class="nt-f-math">$$\Delta E_c = E_{c\mathrm{B}} - E_{c\mathrm{A}} = \sum W_\mathrm{AB}(\vec{F}_\mathrm{ext})$$</p>
<div class="nt-f-units"><span>la variation d'énergie cinétique est égale à la somme des travaux de <b>toutes</b> les forces extérieures</span><span>$E_c = \frac12 mv^2$, en <b>$\pu{J}$</b></span></div>
</div>
<div class="nt-f" style="margin:0 auto;">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Théorème de l'énergie mécanique</p>
<p class="nt-f-math">$$\Delta E_m = E_{m\mathrm{B}} - E_{m\mathrm{A}} = \sum W_\mathrm{AB}(\vec{F}_\mathrm{n.c.})$$</p>
<div class="nt-f-units"><span>la variation d'énergie mécanique est égale à la somme des travaux des seules forces <b>non conservatives</b></span><span>$E_m = E_c + E_p$, en <b>$\pu{J}$</b></span></div>
</div>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarque</p>
<p>Une force est <b>conservative</b> si son travail ne dépend pas du chemin suivi (c'est le cas du poids et de la force électrique dans un champ uniforme). Son travail est alors compté dans l'énergie potentielle&nbsp;; les frottements, eux, sont des forces non conservatives.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Lors d'une chute libre, l'<span class="imp nt-hole">énergie mécanique $E_m$</span> du système est la somme de son <b style="color:#D97706;">énergie cinétique $E_c=\frac12 mv^2$</b> et de son <b style="color:#2A6BC4;">énergie potentielle de pesanteur $E_{pp}=mgz$</b>.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Comme la seule force agissant sur le système est conservative, le <span class="imp nt-hole">théorème de l'énergie mécanique</span>, $\Delta E_m = \sum W_\mathrm{AB}(\vec{F}_\mathrm{n.c.}) = 0$, nous assure que l'<span class="imp nt-hole">énergie mécanique est conservée</span> pendant le mouvement.</p>
<p>L'énergie cinétique est ainsi convertie en énergie potentielle de pesanteur et inversement.</p>
</div>

<div class="nt-lab" id="lab-energie">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Les énergies d'un ballon en chute libre</p>
<canvas class="scene" style="height:240px;" aria-label="Ballon en chute libre et diagrammes en barres de ses énergies"></canvas>
<canvas class="graph" style="height:170px; margin-top:8px; background:#fff;" aria-label="Énergies cinétique, potentielle et mécanique en fonction du temps"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Vitesse initiale $v_0$&nbsp;: <b class="out-v0"></b><input type="range" data-p="v0" min="2" max="12" step="0.1" value="8"></label>
<label class="nt-ctrl">Angle $\alpha$&nbsp;: <b class="out-al"></b><input type="range" data-p="al" min="0" max="90" step="1" value="55"></label>
<label class="nt-ctrl">Coefficient de restitution $e$ des rebonds&nbsp;: <b class="out-e"></b><input type="range" data-p="e" min="0" max="1" step="0.05" value="0.8"></label>
</div>
<div class="nt-btns">
<label class="nt-check"><input type="checkbox" data-p="frot"> frottements de l'air (fluides)</label>
<button type="button" class="nt-btn nt-btn-main" data-act="play"><i class="fa-solid fa-pause"></i>&nbsp; Pause</button>
</div>
<p class="nt-msg" aria-live="polite"></p>
<p class="nt-note">Ballon de 600&nbsp;g lancé depuis 2,0&nbsp;m de haut&nbsp;; l'origine de l'énergie potentielle est prise quand le ballon est posé au sol. À chaque rebond, la vitesse verticale s'inverse et est multipliée par $e$&nbsp;: $e = 1$ correspond à un rebond parfait, $e = 0$ à un ballon qui ne rebondit pas. Les frottements de l'air sont modélisés par une force opposée à la vitesse, de norme proportionnelle à $v^2$ (un peu exagérée pour être bien visible). En orange&nbsp;: $E_c$&nbsp;; en bleu&nbsp;: $E_{pp}$&nbsp;; en rouge&nbsp;: $E_m = E_c + E_{pp}$&nbsp;; en pointillés&nbsp;: sa valeur initiale.</p>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarque</p>
<p>Utiliser la conservation de l'énergie peut permettre de déterminer plus rapidement la valeur de certaines grandeurs que la 2<sup>e</sup> loi de Newton (équations horaires).</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple</p>
<p>Déterminer la vitesse d'arrivée au sol d'une pièce de 1&nbsp;€ qui tombe du 3<sup>e</sup> étage de la tour Eiffel ($h=\pu{276 m}$) en négligeant les frottements.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p>La pièce part sans vitesse ($E_c = 0$) à l'altitude $h$, et arrive au sol ($E_{pp} = 0$) avec la vitesse $v$. La conservation de l'énergie mécanique donne&nbsp;:</p>
<p class="nt-center">$mgh = \dfrac12 m v^2 \Rightarrow v = \sqrt{2gh} = \sqrt{2\times 9{,}81\times 276} = \pu{73,6 m*s-1}$, soit environ $\pu{265 km*h-1}$.</p>
<p>Pas besoin des équations horaires, et la masse de la pièce n'intervient pas. En réalité, les frottements de l'air limitent la vitesse de la pièce à quelques dizaines de km·h⁻¹.</p>
</div>
</details>

## Champ électrique créé par un condensateur plan {.nt-h2}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un <span class="imp nt-hole">condensateur plan</span> est constitué de deux plaques métalliques chargées, parallèles entre elles et séparées par un isolant (air, huile…).</p>
<p>Il se crée alors un <span class="imp nt-hole">champ électrique uniforme</span> dans la zone de l'espace située entre les deux plaques (suffisamment loin des bords).</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Les <span class="imp">lignes de champ</span> sont <span class="imp nt-hole">perpendiculaires</span> aux plaques, orientées de la plaque chargée <span class="imp nt-hole">positivement</span> vers la plaque chargée <span class="imp nt-hole">négativement</span>.</p>
</div>

<div class="nt-lab" id="lab-condo">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Le champ électrique d'un condensateur plan</p>
<canvas style="height:260px;" aria-label="Condensateur plan : deux plaques chargées et le champ électrique uniforme entre elles"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Tension $U$&nbsp;: <b class="out-U"></b><input type="range" data-p="U" min="50" max="1000" step="10" value="400"></label>
<label class="nt-ctrl">Distance entre les plaques $d$&nbsp;: <b class="out-d"></b><input type="range" data-p="d" min="2" max="10" step="0.1" value="6"></label>
</div>
<div class="nt-read" aria-live="polite"><span>$E = U/d$ = <b class="out-E"></b></span></div>
<div class="nt-btns"><label class="nt-check"><input type="checkbox" data-p="inv"> inverser la polarité</label></div>
<p class="nt-note">Plus les plaques sont chargées (plus de signes + et −), plus le champ est intense.</p>
</div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Champ créé par un condensateur plan</p>
<p class="nt-f-math">$$E=\frac U d$$</p>
<div class="nt-f-units"><span>$U$&nbsp;: tension entre les plaques (en <span class="nt-hole">$\pu{V}$</span>)</span><span>$d$&nbsp;: distance entre les plaques (en <b>$\pu{m}$</b>)</span><span>$E$ en <span class="nt-hole">$\pu{V*m-1}$</span></span></div>
</div>

## Mouvement dans un champ électrique uniforme {.nt-h2}

<p class="nt-lead">Prenons l'exemple du principe de fonctionnement des imprimantes à jet d'encre continu dévié, principalement utilisées pour imprimer les dates d'expiration figurant sur les produits alimentaires.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-print"></i>Principe</p>
<p>Le jet d'encre sort de la tête d'impression par une buse qui le décompose en très petites gouttes dont certaines sont chargées électriquement.</p>
<p>Celles-ci passent sous un déflecteur constitué de deux plaques P<sub>1</sub> et P<sub>2</sub> parallèles, chargées électriquement, assimilables à un condensateur plan. Ces plaques dévient les gouttes chargées de leur trajectoire initiale.</p>
<p>Les gouttes non chargées poursuivent leur mouvement rectiligne vers une gouttière de recyclage.</p>
</div>

<svg class="nt-svg" viewBox="0 0 700 360" role="img" aria-label="Déflecteur d'une imprimante à jet d'encre : la goutte entre en O entre les plaques P1 et P2, est déviée vers le haut, sort en S puis va en ligne droite jusqu'au point d'impact I sur le support"><rect x="90" y="180.0" width="210" height="120" fill="#E2E8F0" opacity=".6"/><rect x="90" y="170.0" width="210" height="10" fill="var(--rose)"/><text x="318" y="178.0" font-size="15" fill="var(--rose)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">P<tspan font-size="11" dy="4">1</tspan></text><rect x="90" y="300.0" width="210" height="10" fill="var(--blue)"/><text x="318" y="312.0" font-size="15" fill="var(--blue)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">P<tspan font-size="11" dy="4">2</tspan></text><text x="195.0" y="332.0" font-size="12" fill="var(--slate)" text-anchor="middle" font-weight="700">déflecteur</text><line x1="130" y1="196" x2="130.0" y2="236.0" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/><polygon points="130.0,244.0 125.0,234.0 135.0,234.0" fill="#059669"/><text x="140" y="222" font-size="17" fill="#059669" font-family="Georgia, serif" font-style="italic" font-weight="700">E</text><line x1="140" y1="206" x2="149.35" y2="206" stroke="#059669" stroke-width="1.4"/><polygon points="152.3,206.0 147.3,208.6 147.3,203.4" fill="#059669"/><line x1="40" y1="240" x2="672.0" y2="240.0" stroke="var(--slate)" stroke-width="1.2" stroke-linecap="round"/><polygon points="680.0,240.0 670.0,245.0 670.0,235.0" fill="var(--slate)"/><text x="672" y="262" font-size="15" fill="var(--slate)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">x</text><line x1="90" y1="310" x2="90.0" y2="118.0" stroke="var(--slate)" stroke-width="1.2" stroke-linecap="round"/><polygon points="90.0,110.0 95.0,120.0 85.0,120.0" fill="var(--slate)"/><text x="76" y="120" font-size="15" fill="var(--slate)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">z</text><text x="76" y="260" font-size="15" fill="var(--ink)" text-anchor="middle" font-weight="700">O</text><line x1="50" y1="240" x2="80.0" y2="240.0" stroke="#D97706" stroke-width="2.8" stroke-linecap="round"/><polygon points="88.0,240.0 78.0,245.0 78.0,235.0" fill="#D97706"/><text x="46" y="230" font-size="16" fill="#D97706" font-family="Georgia, serif" font-style="italic" font-weight="700">v<tspan font-size="10" dy="4">0</tspan></text><line x1="46" y1="215" x2="54.8" y2="215" stroke="#D97706" stroke-width="1.4"/><polygon points="57.8,215.0 52.8,217.6 52.8,212.4" fill="#D97706"/><path d="M90,240 L90,240.0 L96,240.0 L102,239.9 L108,239.7 L114,239.5 L120,239.3 L126,238.9 L132,238.6 L138,238.1 L144,237.6 L150,237.0 L156,236.4 L162,235.7 L168,235.0 L174,234.2 L180,233.4 L186,232.4 L192,231.5 L198,230.4 L204,229.3 L210,228.2 L216,227.0 L222,225.7 L228,224.4 L234,223.0 L240,221.6 L246,220.0 L252,218.5 L258,216.9 L264,215.2 L270,213.4 L276,211.6 L282,209.8 L288,207.9 L294,205.9 L300,203.8 L300,203.8" fill="none" stroke="var(--blue)" stroke-width="2.6"/><line x1="300" y1="203.8" x2="560" y2="114.3" stroke="var(--blue)" stroke-width="2.6"/><line x1="300" y1="203.8" x2="560" y2="203.8" stroke="var(--muted)" stroke-dasharray="4 4"/><path d="M360,203.8 A60,60 0 0,0 356.7,184.3" fill="none" stroke="var(--rose)" stroke-width="1.6"/><text x="374" y="195.838" font-size="15" fill="var(--rose)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">α</text><line x1="560" y1="40" x2="560" y2="330" stroke="var(--ink)" stroke-width="4"/><text x="566" y="340" font-size="12" fill="var(--ink)" text-anchor="start" font-weight="700">support</text><line x1="300" y1="240" x2="300" y2="203.8" stroke="var(--muted)" stroke-dasharray="3 3"/><circle cx="300" cy="240.0" r="4" fill="var(--ink)"/><text x="308" y="258" font-size="15" fill="var(--ink)" text-anchor="middle" font-weight="700">H</text><circle cx="300" cy="203.8" r="4" fill="var(--ink)"/><text x="286" y="195.838" font-size="15" fill="var(--ink)" text-anchor="middle" font-weight="700">S</text><circle cx="560" cy="240.0" r="4" fill="var(--ink)"/><text x="576" y="258" font-size="15" fill="var(--ink)" text-anchor="middle" font-weight="700">H'</text><circle cx="560" cy="203.8" r="4" fill="var(--ink)"/><text x="576" y="207.838" font-size="15" fill="var(--ink)" text-anchor="middle" font-weight="700">S'</text><circle cx="560" cy="114.3" r="4" fill="var(--ink)"/><text x="574" y="118.29400000000001" font-size="15" fill="var(--ink)" text-anchor="middle" font-weight="700">I</text><line x1="90" y1="335" x2="292.0" y2="335.0" stroke="var(--slate)" stroke-width="1.4" stroke-linecap="round"/><polygon points="300.0,335.0 290.0,340.0 290.0,330.0" fill="var(--slate)"/><line x1="300" y1="335" x2="98.0" y2="335.0" stroke="var(--slate)" stroke-width="1.4" stroke-linecap="round"/><polygon points="90.0,335.0 100.0,330.0 100.0,340.0" fill="var(--slate)"/><text x="195.0" y="355" font-size="16" fill="var(--slate)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">L</text><line x1="300" y1="335" x2="552.0" y2="335.0" stroke="var(--slate)" stroke-width="1.4" stroke-linecap="round"/><polygon points="560.0,335.0 550.0,340.0 550.0,330.0" fill="var(--slate)"/><line x1="560" y1="335" x2="308.0" y2="335.0" stroke="var(--slate)" stroke-width="1.4" stroke-linecap="round"/><polygon points="300.0,335.0 310.0,330.0 310.0,340.0" fill="var(--slate)"/><text x="430.0" y="355" font-size="16" fill="var(--slate)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">D</text></svg>

<p class="nt-lead">À la date $t_0=\pu{0 s}$, la goutte d'encre G pénètre dans la zone de champ électrique uniforme au niveau du point O avec une vitesse initiale notée $\vec{v}_0=v_0\,\vec{i}$.</p>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>Sachant que la goutte, chargée négativement, est déviée vers le haut, quel est le signe des charges portées par P<sub>1</sub> et P<sub>2</sub>&nbsp;? Que peut-on dire du champ $\vec{E}$ entre les plaques&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la réponse</span></summary>
<div class="nt-d-body">
<p>La goutte, négative, est attirée par la plaque positive&nbsp;: P<sub>1</sub> (en haut) est chargée <b>positivement</b>, P<sub>2</sub> (en bas) <b>négativement</b>.</p>
<p>Le champ $\vec{E}$ est uniforme entre les plaques, perpendiculaire à celles-ci et orienté de P<sub>1</sub> vers P<sub>2</sub>, donc vers le bas&nbsp;: $\vec{E} = -E\,\vec{k}$.</p>
</div>
</details>

<p class="nt-lead">Obtenons les équations horaires du mouvement de la goutte dans le déflecteur. On se place dans le <b>référentiel terrestre</b> supposé <b>galiléen</b> et muni du <b>repère d'espace</b> $(\mathrm{O};\vec{i},\vec{j},\vec{k})$.</p>

<ol class="nt-steps">
<li>
<p><b>Bilan des forces extérieures s'appliquant à la goutte&nbsp;:</b> le poids $\vec{P}=m\vec{g}$&nbsp;; la force électrique <span class="imp nt-hole">$\vec{F}_e = q\vec{E}$</span>&nbsp;; les actions de l'air sur la goutte (poussée d'Archimède, frottements).</p>
<p>Dans la suite, on négligera les autres forces que la force électrique&nbsp;: la goutte a une masse et une surface toutes petites ($m \approx \pu{2E-10 kg}$, soit un poids de l'ordre de $\pu{2E-9 N}$, alors que la force électrique vaut environ $|q|E \approx \pu{4E-7 N}$, près de deux cents fois plus).</p>
</li>
<li>
<p><b style="color:#059669;">Vecteur accélération.</b> Application de la deuxième loi de Newton&nbsp;:</p>
<p class="nt-center">$m{\color{#059669}\vec{a}} = \sum \vec{F}_\mathrm{ext} \Rightarrow m{\color{#059669}\vec{a}}=q\vec{E} \Rightarrow {\color{#059669}\vec{a}}=\dfrac {q} m \vec{E}$</p>
<p>Comme $q<0$, le mouvement est <span class="imp nt-hole">uniformément accéléré vers le haut</span>. Coordonnées du vecteur accélération (en effet, $\vec{E}=-E\,\vec{k}$)&nbsp;:</p>
<p class="nt-center">${\color{#059669}\vec{a}(t)\begin{cases}a_x(t)=0\\a_y(t)=0\\a_z(t)=-\frac {qE}{m}\end{cases}}$</p>
<p class="nt-note">Le signe − est important&nbsp;! C'est $\vec{E}$ qu'on projette, et $\vec{E}$ est orienté vers le bas.</p>
</li>
<li>
<p><b style="color:#D97706;">Vecteur vitesse.</b> On primitive les coordonnées de $\vec{a}$&nbsp;: $v_x(t)=c_1$, $v_y(t)=c_2$, $v_z(t)=-\frac{qE}{m} t+c_3$. D'après les conditions initiales, $c_1=v_0$, $c_2=0$ et $c_3=0$. D'où&nbsp;:</p>
<p class="nt-center">${\color{#D97706}\vec{v}(t)\begin{cases}v_x(t)=v_0\\v_y(t)=0\\v_z(t)=-\frac{qE}{m} t\end{cases}}$</p>
</li>
<li>
<p><b style="color:#2A6BC4;">Vecteur position.</b> On primitive les coordonnées de $\vec{v}$&nbsp;; d'après les conditions initiales, toutes les constantes sont nulles. D'où les <span class="imp nt-hole">équations horaires du mouvement</span>&nbsp;:</p>
<p class="nt-center">${\color{#2A6BC4}\overrightarrow{\mathrm{OG}}(t)\begin{cases}x_\mathrm{G}(t)=v_0 t\\y_\mathrm{G}(t)=0\\z_\mathrm{G}(t)=-\frac{qE}{2m} t^2\end{cases}}$</p>
</li>
</ol>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice</p>
<p>Déterminer la valeur de la hauteur H'I du point d'impact I de la goutte sur le support d'impression, si on suppose que le mouvement de la goutte est rectiligne uniforme en sortie du déflecteur (de S à I).</p>
<p>Données&nbsp;: $m=\pu{2E-10 kg}$&nbsp;; $q=\pu{-4E-13 C}$&nbsp;; $L=\pu{2 cm}$&nbsp;; $D=\pu{3 cm}$&nbsp;; $E=\pu{9E5 V*m-1}$&nbsp;; $v_0=\pu{20 m*s-1}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la marche à suivre et le résultat</span></summary>
<div class="nt-d-body">
<ol class="nt-steps">
<li><p>Déterminer la date $t_\mathrm{S}$ où la goutte sort du déflecteur grâce à $x(t_\mathrm{S})=L$, et la déviation $\mathrm{HS} = z(t_\mathrm{S})$.</p></li>
<li><p>Déterminer les coordonnées de $\vec{v}_\mathrm{S}$.</p></li>
<li><p>Montrer que $\tan\alpha=-\dfrac{qEL}{mv_0^2}$ et en déduire $\mathrm{S'I}$, puis ajouter $\mathrm{H'S'} = \mathrm{HS}$.</p></li>
</ol>
<p>On est censé trouver&nbsp;:</p>
<p class="nt-center">$\mathrm{H'I}=-\dfrac{qEL}{mv_0^2}\left(\dfrac L2+D\right)$</p>
<p class="nt-note">Le terme en facteur est bien sans dimension, car $qEL$ a la dimension d'une énergie (charge $\times$ champ $\times$ distance $=$ charge $\times$ tension $=$ énergie), et $mv_0^2$ aussi.</p>
<p>A.N.&nbsp;: $\mathrm{H'I}=-\dfrac{(\pu{-4E-13 C})\times\pu{9E5 V*m-1}\times\pu{2E-2 m}}{\pu{2E-10 kg}\times (\pu{20 m*s-1})^2}\times\left(\dfrac{\pu{2E-2 m}}{2}+\pu{3E-2 m}\right) = \pu{3,6E-3 m}=\pu{3,6 mm}$.</p>
<p>Cette déviation paraît cohérente avec la taille des caractères imprimés sur les emballages.</p>
</div>
</details>

<div class="nt-lab" id="lab-jet">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Le déflecteur de l'imprimante</p>
<canvas style="height:260px;" aria-label="Gouttes d'encre déviées par le champ électrique du déflecteur, jusqu'au support d'impression"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Charge de la goutte $q$&nbsp;: <b class="out-q"></b><input type="range" data-p="q" min="0" max="6" step="0.1" value="4"></label>
<label class="nt-ctrl">Champ $E$&nbsp;: <b class="out-E"></b><input type="range" data-p="E" min="1" max="15" step="0.1" value="9"></label>
<label class="nt-ctrl">Vitesse $v_0$&nbsp;: <b class="out-v0"></b><input type="range" data-p="v0" min="10" max="30" step="1" value="20"></label>
</div>
<div class="nt-read" aria-live="polite"><span>H'I = <b class="out-hi"></b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="play"><i class="fa-solid fa-pause"></i>&nbsp; Pause</button></div>
<p class="nt-note">Avec les données de l'exercice ($q = \pu{-4E-13 C}$, $E = \pu{9E5 V*m-1}$, $v_0 = \pu{20 m*s-1}$), on retrouve H'I ≈ 3,6&nbsp;mm. En faisant varier la charge des gouttes, l'imprimante place chaque point à la hauteur voulue&nbsp;: c'est ainsi qu'elle «&nbsp;dessine&nbsp;» les caractères.</p>
</div>

## Aspect énergétique {.nt-h2}

<p class="nt-lead">On retrouve une utilisation du champ électrique uniforme d'un condensateur dans les <b>accélérateurs linéaires de particules chargées</b>. Comme leur nom l'indique, leur but est d'accélérer fortement une particule chargée (électron ou ion).</p>

<p class="nt-lead">Cette particule peut ensuite servir à une expérience de physique des particules ou en radiothérapie. Et en l'envoyant sur une cible, on crée des rayons X utilisés en imagerie médicale ou, là encore, en radiothérapie.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple</p>
<p>Imaginons qu'un électron est injecté sans vitesse initiale en A.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 330" role="img" aria-label="Accélérateur linéaire : un électron entre sans vitesse en A dans la plaque négative et ressort en B par la plaque positive ; le champ électrique est orienté de B vers A"><rect x="110" y="60" width="14" height="110" fill="var(--blue)"/><rect x="110" y="190" width="14" height="110" fill="var(--blue)"/><rect x="420" y="60" width="14" height="110" fill="var(--rose)"/><rect x="420" y="190" width="14" height="110" fill="var(--rose)"/><text x="117" y="50" font-size="22" fill="var(--blue)" text-anchor="middle" font-weight="700">−</text><text x="427" y="50" font-size="22" fill="var(--rose)" text-anchor="middle" font-weight="700">+</text><line x1="340" y1="95" x2="228.0" y2="95.0" stroke="#059669" stroke-width="2" stroke-linecap="round"/><polygon points="220.0,95.0 230.0,90.0 230.0,100.0" fill="#059669"/><line x1="340" y1="140" x2="228.0" y2="140.0" stroke="#059669" stroke-width="2" stroke-linecap="round"/><polygon points="220.0,140.0 230.0,135.0 230.0,145.0" fill="#059669"/><line x1="340" y1="225" x2="228.0" y2="225.0" stroke="#059669" stroke-width="2" stroke-linecap="round"/><polygon points="220.0,225.0 230.0,220.0 230.0,230.0" fill="#059669"/><line x1="340" y1="270" x2="228.0" y2="270.0" stroke="#059669" stroke-width="2" stroke-linecap="round"/><polygon points="220.0,270.0 230.0,265.0 230.0,275.0" fill="#059669"/><text x="262" y="125" font-size="17" fill="#059669" font-family="Georgia, serif" font-style="italic" font-weight="700">E</text><line x1="262" y1="109" x2="271.35" y2="109" stroke="#059669" stroke-width="1.4"/><polygon points="274.4,109.0 269.4,111.6 269.4,106.4" fill="#059669"/><line x1="40" y1="180" x2="522.0" y2="180.0" stroke="var(--slate)" stroke-width="1.2" stroke-linecap="round"/><polygon points="530.0,180.0 520.0,185.0 520.0,175.0" fill="var(--slate)"/><text x="522" y="200" font-size="15" fill="var(--slate)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">x</text><circle cx="117" cy="180" r="4" fill="var(--ink)"/><text x="100" y="200" font-size="15" fill="var(--ink)" text-anchor="middle" font-weight="700">A</text><circle cx="427" cy="180" r="4" fill="var(--ink)"/><text x="446" y="200" font-size="15" fill="var(--ink)" text-anchor="middle" font-weight="700">B</text><circle cx="170" cy="180" r="8" fill="var(--amber)"/><text x="178" y="164" font-size="12" fill="var(--amber)" text-anchor="middle" font-weight="700">électron</text><line x1="117" y1="316" x2="419.0" y2="316.0" stroke="var(--slate)" stroke-width="1.3" stroke-linecap="round"/><polygon points="427.0,316.0 417.0,321.0 417.0,311.0" fill="var(--slate)"/><line x1="427" y1="316" x2="125.0" y2="316.0" stroke="var(--slate)" stroke-width="1.3" stroke-linecap="round"/><polygon points="117.0,316.0 127.0,311.0 127.0,321.0" fill="var(--slate)"/><text x="272" y="310" font-size="16" fill="var(--slate)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">d</text><path d="M117,60 L117,20 L250,20" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M294,20 L427,20 L427,60" fill="none" stroke="var(--ink)" stroke-width="1.6"/><circle cx="272" cy="20" r="18" fill="#fff" stroke="var(--ink)" stroke-width="1.6"/><text x="272" y="25" font-size="14" fill="var(--ink)" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700">U</text></svg>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Rappel&nbsp;: théorème de l'énergie cinétique</p>
<p class="nt-f-math">$$\Delta E_c = E_{c\mathrm{B}} - E_{c\mathrm{A}} = \sum W_\mathrm{AB}(\vec{F}_\mathrm{ext})$$</p>
</div>

<p class="nt-lead">Si on néglige l'action de la gravité, la seule force extérieure est la force électrique, et le <b>théorème de l'énergie cinétique</b> nous dit que&nbsp;:</p>

<p class="nt-center">$\begin{aligned}\Delta E_c &= \sum W_\mathrm{AB}(\vec{F}_\mathrm{ext})\\ &=\overrightarrow{\mathrm{AB}}\cdot \vec{F}_e\\ &=-qEd\end{aligned}$</p>

<p class="nt-lead">Or $E=\dfrac Ud$. On obtient donc $E_{c\mathrm{B}}-E_{c\mathrm{A}}=-qU$. Et comme par hypothèse $v_\mathrm{A} = 0$&nbsp;:</p>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Vitesse en sortie de l'accélérateur</p>
<p class="nt-f-math">$$v_\mathrm{B}=\sqrt{\frac{-2qU}{m}}$$</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Application numérique</p>
<p>Pour une tension de $\pu{20,0 kV}$, on obtient une vitesse de&nbsp;:</p>
<p class="nt-center">$v_\mathrm{B} = \sqrt{\dfrac{-2\times (\pu{-1,60E-19 C})\times(\pu{20,0E3 V})}{\pu{9,11E-31 kg}}} = \pu{8,38E7 m*s-1}$</p>
</div>

<div class="nt-lab" id="lab-accel">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Jusqu'où peut-on accélérer un électron&nbsp;?</p>
<canvas style="height:260px;" aria-label="Vitesse de l'électron en fonction de la tension accélératrice, selon la mécanique de Newton et selon la relativité"></canvas>
<label class="nt-ctrl">Tension accélératrice $U$&nbsp;: <b class="out-U"></b><input type="range" min="0" max="500" step="0.5" value="20"></label>
<div class="nt-read" aria-live="polite"><span>Newton&nbsp;: <b class="out-vc"></b></span><span>relativité&nbsp;: <b class="out-vr"></b></span></div>
<p class="nt-note">À 20&nbsp;kV, l'électron atteint déjà plus du quart de la vitesse de la lumière $c$. Au-delà de quelques dizaines de kilovolts, la formule de Newton devient fausse&nbsp;: elle prédit même une vitesse supérieure à $c$ vers 256&nbsp;kV, ce qui est impossible.</p>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Quand la mécanique de Newton ne suffit plus</span></summary>
<div class="nt-d-body">
<p>À 20&nbsp;kV, la relativité restreinte donne $v_\mathrm{B} \approx \pu{8,15E7 m*s-1}$ au lieu de $\pu{8,38E7 m*s-1}$&nbsp;: l'écart n'est encore que de 3&nbsp;%. Mais il grandit très vite avec la tension&nbsp;: aucun électron, quelle que soit la tension, ne peut atteindre la vitesse de la lumière. Dans les accélérateurs médicaux (quelques mégavolts), les électrons vont à plus de 99&nbsp;% de $c$, et c'est leur énergie, plus que leur vitesse, qui continue d'augmenter.</p>
</div>
</details>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur le mouvement dans un champ uniforme</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q"></p>
<div class="nt-ql-btns"></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="next"><i class="fa-solid fa-forward-step"></i>&nbsp; Question suivante</button></div>
</div>

<!-- bac:debut -->
## Cap sur le bac {.nt-h2}

{{< bac-bilan "champuni" >}}Le grand classique de la mécanique&nbsp;: <b>basket, golf, rugby, tennis de table, lance à incendie…</b> La démonstration des équations horaires est demandée presque chaque fois. Celle de l'accélération d'une particule chargée, dans un champ électrique, revient avec les cyclotrons.{{< /bac-bilan >}}

{{< bac titre="Les formulations qui reviennent" icone="fa-list-check" >}}
<ul class="nt-tombe">
<li>«&nbsp;Montrer que les équations horaires du mouvement sont…&nbsp;» {{< sujet "26-PYCJ1AN1" "3" >}} {{< sujet "26-PYCJ2JA1" "1" >}} {{< sujet "25-PYCJ2NC1" "2" >}} {{< sujet "24-PYCJ1G11" "3" >}}</li>
<li>«&nbsp;En déduire que l'équation de la trajectoire peut s'écrire…&nbsp;» {{< sujet "24-PYCJ2ME1" "1" >}} {{< sujet "26-PYCJ2JA1" "1" >}}</li>
<li>«&nbsp;Associer chaque courbe à une forme d'énergie, en justifiant.&nbsp;» $E_{pp}$ suit l'altitude&nbsp;; $E_c$ varie en sens inverse&nbsp;; $E_m$ est la somme. {{< sujet "24-PYCJ2ME1" "1" >}} {{< sujet "24-PYCJ1ME1" "3" >}} {{< sujet "25-PYCJ2NC1" "2" >}}</li>
<li>«&nbsp;À l'aide d'un raisonnement énergétique, déterminer la vitesse à l'arrivée.&nbsp;» {{< sujet "24-PYCJ1G11" "3" >}}</li>
<li>«&nbsp;Comparer avec la longueur du record. Déterminer si le modèle de la chute libre est adapté.&nbsp;» La réponse attendue nomme les frottements de l'air et dit dans quel sens ils jouent. {{< sujet "24-PYCJ1G11" "3" >}}</li>
<li>«&nbsp;Montrer que le poids est négligeable devant la force électrique.&nbsp;» On calcule le quotient $\dfrac{F_e}{P}$&nbsp;: on ne dit jamais «&nbsp;négligeable&nbsp;» sans comparer. {{< sujet "26-PYCJ2G11" "1" >}}</li>
</ul>
{{< /bac >}}

{{< bac titre="Traduire la question en équation" icone="fa-language" >}}
<p>Après la démonstration, toutes les questions reviennent à choisir la bonne condition&nbsp;:</p>
<div class="nt-scroll"><table class="nt-t"><thead><tr><th>L'énoncé demande…</th><th>On écrit…</th></tr></thead><tbody>
<tr><td>la durée du vol, la date d'impact</td><td>$z(t) = 0$, et on garde la solution positive</td></tr>
<tr><td>la portée</td><td>$z(x) = 0$, ou bien $x(t_\text{vol})$</td></tr>
<tr><td>la hauteur maximale</td><td>$v_z(t) = 0$, puis $z$ à cette date</td></tr>
<tr><td>si le ballon passe au-dessus du mur, entre dans le panier</td><td>$z(x_\text{mur})$, comparé à la hauteur du mur</td></tr>
<tr><td>la vitesse à l'arrivée</td><td>$E_m$ constante (plus rapide), ou $v = \sqrt{v_x^2 + v_z^2}$</td></tr>
<tr><td>la vitesse à la sortie d'un accélérateur</td><td>$\Delta E_c = W(\vec{F}_e) = |q|U$</td></tr></tbody></table></div>
<p>Et si le ballon a un rayon, ou part d'une hauteur $h$&nbsp;: faire un schéma avant d'écrire la condition.</p>
{{< /bac >}}

{{< bac titre="Extrait de sujet&nbsp;: la portée d'une lance à incendie" icone="fa-pen-nib" etiquette="S'entraîner" >}}
<p>{{< sujet "26-PYCJ2AG1" "1" >}} L'eau sort d'une lance à la vitesse $v_\mathrm{B} = \pu{38 m*s-1}$, à la hauteur $z_\mathrm{B} = \pu{1,30 m}$, avec l'angle $\alpha = 44{,}7°$. En chute libre, sa trajectoire a pour équation $z(x) = -6{,}72\times10^{-3}\,x^2 + 0{,}990\,x + 1{,}30$. La documentation annonce une portée maximale de 40 m.</p>
<ol class="nt-q">
<li><p>Retrouver le coefficient $-6{,}72\times10^{-3}$.</p></li>
<li><p>Calculer la portée prévue.</p></li>
<li><p>Interpréter l'écart.</p></li>
</ol>
{{< indice >}}<p>La goutte touche le sol quand $z(x) = 0$&nbsp;: c'est une équation du second degré. Combien de solutions ont un sens ici&nbsp;?</p>{{< /indice >}}
{{< corrige >}}
<div class="oe-page cp">
<div class="cp-q">
<p><b class="cp-n">Q1.</b> En chute libre, l'équation de la trajectoire est&nbsp;:</p>
<p class="oe-calc">$z(x) = -\dfrac{g}{2\,v_\mathrm{B}^2\cos^2\alpha}\,x^2 + (\tan\alpha)\,x + z_\mathrm{B}$</p>
<p>Le coefficient de $x^2$ vaut donc&nbsp;:</p>
<p class="oe-calc">$-\dfrac{g}{2\,v_\mathrm{B}^2\cos^2\alpha} = -\dfrac{9{,}81}{2\times38^2\times\cos^2(44{,}7°)}$</p>
<p class="oe-calc"><span class="oe-res">$-6{,}72\times10^{-3}\ \pu{m-1}$</span></p>
<p>On retrouve bien le coefficient de l'énoncé.</p>
</div>
<div class="cp-q">
<p><b class="cp-n">Q2.</b> L'eau touche le sol quand son altitude est nulle. La portée $x_\mathrm{max}$ est donc solution de $z(x) = 0$, soit&nbsp;:</p>
<p class="oe-calc">$-6{,}72\times10^{-3}\,x^2 + 0{,}990\,x + 1{,}30 = 0$</p>
<p>Le discriminant de cette équation du second degré est&nbsp;:</p>
<p class="oe-calc">$\Delta = 0{,}990^2 - 4\times(-6{,}72\times10^{-3})\times1{,}30 = 1{,}015$</p>
<p>Il est positif&nbsp;: l'équation a deux solutions. L'une est négative&nbsp;; elle correspond à un point situé derrière la lance et n'a pas de sens ici. L'autre est la portée&nbsp;:</p>
<p class="oe-calc">$x_\mathrm{max} = \dfrac{-0{,}990 - \sqrt{1{,}015}}{2\times(-6{,}72\times10^{-3})}$</p>
<p class="oe-calc"><span class="oe-res">$x_\mathrm{max} = \pu{149 m}$</span></p>
</div>
<div class="cp-q">
<p><b class="cp-n">Q3.</b> La portée prévue, 149&nbsp;m, est presque quatre fois plus grande que la portée réelle, 40&nbsp;m. Le modèle de la chute libre néglige la force de frottement de l'air devant le poids. Or le jet se disperse en gouttelettes légères et rapides, que l'air freine fortement. La chute libre n'est donc pas un modèle adapté à cette situation.</p>
</div>
</div>
{{< /corrige >}}
{{< /bac >}}

{{< ordre titre="Des forces à l'équation de la trajectoire" consigne=`Un ballon est lancé de l'origine O avec une vitesse $\vec{v}_0$ inclinée d'un angle α. L'axe (Oz) est vertical, vers le haut.` >}}
<li>Système {ballon}, dans le référentiel terrestre supposé galiléen. Seule force&nbsp;: le poids $\vec{P} = m\vec{g}$ (chute libre).</li>
<li>Deuxième loi de Newton&nbsp;: $m\vec{a} = m\vec{g}$, donc $\vec{a} = \vec{g}$.</li>
<li>En projection&nbsp;: $a_x = 0$ et $a_z = -g$.</li>
<li>On cherche des primitives&nbsp;: $v_x = C_1$ et $v_z = -gt + C_2$.</li>
<li>À $t = 0$, $\vec{v} = \vec{v}_0$&nbsp;: $C_1 = v_0\cos\alpha$ et $C_2 = v_0\sin\alpha$.</li>
<li>Nouvelles primitives, avec le ballon en O à $t = 0$&nbsp;: $x = (v_0\cos\alpha)\,t$ et $z = -\frac12 gt^2 + (v_0\sin\alpha)\,t$.</li>
<li>On isole le temps&nbsp;: $t = \dfrac{x}{v_0\cos\alpha}$.</li>
<li>On le reporte dans $z$&nbsp;: $z(x) = -\dfrac{g}{2v_0^2\cos^2\alpha}\,x^2 + x\tan\alpha$.</li>
{{< /ordre >}}

## Tremplins pour le supérieur {.nt-h2}

{{< tremplin titre="Le cyclotron&nbsp;: un champ pour accélérer, un autre pour tourner" voies="prepa licence sante but" >}}
<p>Un accélérateur linéaire doit être long. L'idée de Lawrence (1931)&nbsp;: faire repasser la particule des dizaines de fois dans le <b>même</b> petit champ électrique, en la ramenant au départ grâce à un champ magnétique $\vec{B}$. Celui-ci exerce sur une charge en mouvement une force de valeur $qvB$, <b>toujours perpendiculaire à la vitesse</b>&nbsp;: elle ne travaille pas, et ne fait que courber la trajectoire.</p>
{{< anim id="lab-cyclo" titre="Un proton dans un cyclotron" h="400" >}}Le nombre de tours est réduit pour que la trajectoire reste lisible.{{< /anim >}}
<p>Mouvement circulaire uniforme dans un demi-cylindre&nbsp;: $\dfrac{mv^2}{R} = qvB$, d'où $R = \dfrac{mv}{qB}$. Le rayon grandit avec la vitesse, mais la durée d'un demi-tour, $\dfrac{\pi R}{v} = \dfrac{\pi m}{qB}$, <b>n'en dépend pas</b>&nbsp;: il suffit d'inverser la tension à une cadence fixe. C'est ce petit miracle qui rend la machine possible.</p>
<p>Deux sujets l'ont proposé, avec la force magnétique donnée&nbsp;: la protonthérapie {{< sujet "24-PYCJ1PO1" "2" >}} et la production de fluor 18 pour l'imagerie {{< sujet "26-PYCJ2G11" "1" >}}.</p>
{{< /tremplin >}}

{{< tremplin titre="Champ, potentiel, énergie&nbsp;: le trio du supérieur" voies="prepa licence" icone="fa-mountain" >}}
<p>Dans un condensateur, $E = U/d$&nbsp;: le champ est la <b>pente</b> du potentiel électrique, comme le poids est lié à la pente de l'altitude. Une charge positive «&nbsp;dévale&nbsp;» les potentiels, une charge négative les «&nbsp;remonte&nbsp;».</p>
<p>D'où une relation valable pour toute force conservative, que l'on écrit dès la première année&nbsp;: $F_x = -\dfrac{\mathrm{d}E_p}{\mathrm{d}x}$. Vérifiez-la sur deux exemples connus&nbsp;: avec $E_{pp} = mgz$, on trouve $F_z = -mg$, le poids&nbsp;; avec un ressort, $E_p = \frac12kx^2$ donne $F_x = -kx$.</p>
<p>Conséquence pratique&nbsp;: le tracé de $E_p(x)$ suffit à décrire un mouvement sans résoudre d'équation. La particule ne peut aller que là où $E_p(x) \leq E_m$, et elle fait demi-tour où $E_p = E_m$.</p>
{{< /tremplin >}}

{{< tremplin titre="Un peu d'aire et de géométrie&nbsp;: l'angle de portée maximale" voies="prepa but" icone="fa-ruler-combined" >}}
<p>Depuis le sol, la portée vaut $x_P = \dfrac{v_0^2\sin(2\alpha)}{g}$. Elle est maximale quand $\sin(2\alpha) = 1$, soit $\alpha = 45°$. Et comme $\sin(2\alpha) = \sin(180° - 2\alpha)$, deux tirs d'angles complémentaires (30° et 60°) tombent au même endroit.</p>
<p>Lancé d'une hauteur $h$, l'angle optimal est <b>inférieur</b> à 45°&nbsp;: un lanceur de poids vise plutôt 38° à 42°. Dans l'animation du lancer, plus haut dans la page, cherchez-le à la main pour $h = \pu{2 m}$, puis pour une hauteur plus grande.</p>
{{< /tremplin >}}
<!-- bac:fin -->

<script>
(function () {
  'use strict';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ROOT = getComputedStyle(document.documentElement);
  function col(name) { return ROOT.getPropertyValue(name).trim() || '#2A6BC4'; }
  var CP = '#2A6BC4', CV = '#D97706', CA = '#059669', CF = '#E11D48';
  function fr(x, nd) { return x.toFixed(nd).replace('.', ',').replace('-', '\u2212'); }
  function sci(x, nd) {
    if (x === 0) { return '0'; }
    var s = x < 0 ? '\u2212' : ''; x = Math.abs(x);
    var n = Math.floor(Math.log10(x) + 1e-9), a = x / Math.pow(10, n), t = a.toFixed(nd);
    if (parseFloat(t) >= 10) { n += 1; t = (a / 10).toFixed(nd); }
    return s + t.replace('.', ',') + ' \u00d7 10<sup>' + String(n).replace('-', '\u2212') + '</sup>';
  }
  function $(root, sel) { return root.querySelector(sel); }
  function $$(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function canvasCtx(cv) {
    var dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }
  function onResize(fn) { var t = null; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fn, 150); }); }
  function watchVisible(el, cb) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (es) { cb(es[es.length - 1].isIntersecting); }).observe(el);
  }
  function playLabel(btn, playing) { btn.innerHTML = playing ? '<i class="fa-solid fa-pause"></i>&nbsp; Pause' : '<i class="fa-solid fa-play"></i>&nbsp; Lecture'; }
  function arrow(c, x1, y1, x2, y2, color, w, dash) {
    var dx = x2 - x1, dy = y2 - y1, n = Math.hypot(dx, dy);
    if (n < 1) { return; }
    var ux = dx / n, uy = dy / n, L = Math.min(11, n * 0.45), W = L * 0.5;
    c.strokeStyle = color; c.fillStyle = color; c.lineWidth = w || 2.4; c.lineCap = 'round'; c.setLineDash(dash || []);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - ux * L * 0.8, y2 - uy * L * 0.8); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - ux * L - uy * W, y2 - uy * L + ux * W); c.lineTo(x2 - ux * L + uy * W, y2 - uy * L - ux * W); c.closePath(); c.fill();
  }
  function txt(c, s, x, y, color, font, align) {
    c.font = font || '700 12px system-ui, sans-serif'; c.textAlign = align || 'center'; c.lineJoin = 'round';
    c.lineWidth = 4; c.strokeStyle = 'rgba(248,250,252,.9)'; c.strokeText(s, x, y);
    c.fillStyle = color; c.fillText(s, x, y);
  }
  function vecLabel(c, s, x, y, color) {
    c.font = 'italic 700 15px Georgia, serif'; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineCap = 'round';
    var w = c.measureText(s).width;
    c.lineWidth = 4; c.strokeStyle = 'rgba(248,250,252,.9)'; c.strokeText(s, x, y);
    c.fillStyle = color; c.fillText(s, x, y);
    c.strokeStyle = color; c.lineWidth = 1.3; c.beginPath();
    c.moveTo(x - w / 2, y - 14); c.lineTo(x + w / 2, y - 14); c.moveTo(x + w / 2, y - 14); c.lineTo(x + w / 2 - 4, y - 16.5); c.moveTo(x + w / 2, y - 14); c.lineTo(x + w / 2 - 4, y - 11.5); c.stroke();
  }
  /* boucle d'animation générique : f(dt) appelée à chaque image visible */
  function loop(cv, btn, f) {
    var st = { playing: !RM, visible: true, last: null };
    function step(ts) {
      var dt = st.last === null ? 0 : Math.min(0.05, (ts - st.last) / 1000); st.last = ts;
      if (st.visible) { f(st.playing ? dt : 0); }
      requestAnimationFrame(step);
    }
    if (btn) { playLabel(btn, st.playing); btn.addEventListener('click', function () { st.playing = !st.playing; playLabel(btn, st.playing); }); }
    watchVisible(cv, function (v) { st.visible = v; });
    requestAnimationFrame(step);
    return st;
  }
  /* ================= 1. g selon la latitude et l'altitude ================= */
  (function () {
    var root = document.getElementById('lab-g');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rL = $(root, '[data-p="lat"]'), rA = $(root, '[data-p="alt"]'), oL = $(root, '.out-lat'), oA = $(root, '.out-alt'), oG = $(root, '.out-g'), S;
    /* formule de Somigliana (ellipsoïde WGS 84) et correction d'altitude (air libre) */
    function g(lat, alt) {
      var s2 = Math.pow(Math.sin(lat * Math.PI / 180), 2);
      return 9.7803253359 * (1 + 0.00193185265241 * s2) / Math.sqrt(1 - 0.00669437999013 * s2) - 3.086e-6 * alt;
    }
    function draw() {
      var lat = +rL.value, alt = +rA.value, gv = g(lat, alt), c = S.ctx, w = S.w, h = S.h, large = w >= 560;
      oL.textContent = Math.round(lat) + '\u00b0'; oA.textContent = Math.round(alt).toLocaleString('fr-FR') + ' m'; oG.textContent = fr(gv, 4) + ' m\u00b7s\u207b\u00b2';
      c.clearRect(0, 0, w, h); c.setLineDash([]); c.lineCap = 'round';
      /* ---- coupe de la Terre (aplatissement exagéré) ---- */
      var cx = large ? w * 0.27 : w / 2, cy = large ? h / 2 + 6 : h * 0.34;
      var a = large ? Math.min(w * 0.2, h * 0.36) : Math.min(w * 0.34, h * 0.24), b = a * 0.86, th = lat * Math.PI / 180;
      /* axe de rotation et sens de rotation */
      /* globe : ombre portée douce, dégradé océan éclairé en haut à gauche, liseré sombre */
      c.save(); c.shadowColor = 'rgba(15,23,42,.22)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
      var gr = c.createRadialGradient(cx - a * 0.38, cy - b * 0.42, a * 0.05, cx - a * 0.1, cy - b * 0.1, a * 1.1);
      gr.addColorStop(0, '#EFF6FF'); gr.addColorStop(0.35, '#BFDBFE'); gr.addColorStop(0.75, '#60A5FA'); gr.addColorStop(1, '#2563EB');
      c.fillStyle = gr; c.beginPath(); c.ellipse(cx, cy, a, b, 0, 0, 2 * Math.PI); c.fill(); c.restore();
      c.strokeStyle = '#1E3A8A'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(cx, cy, a, b, 0, 0, 2 * Math.PI); c.stroke();
      /* parallèles à 30° et 60° (traits fins sombres), puis équateur (tirets plus marqués) */
      c.strokeStyle = 'rgba(30,58,138,.4)'; c.lineWidth = 0.9;
      [30, 60].forEach(function (l) { var yy = b * Math.sin(l * Math.PI / 180), xx = a * Math.cos(l * Math.PI / 180); [-1, 1].forEach(function (sg) { c.beginPath(); c.moveTo(cx - xx, cy + sg * yy); c.lineTo(cx + xx, cy + sg * yy); c.stroke(); }); });
      c.strokeStyle = '#1E3A8A'; c.lineWidth = 1.3; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(cx - a, cy); c.lineTo(cx + a, cy); c.stroke(); c.setLineDash([]);
      /* axe de rotation (tirets) et sens de rotation d'ouest en est */
      var yP = cy - b, yS = cy + b;
      c.strokeStyle = 'rgba(30,58,138,.6)'; c.lineWidth = 1; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(cx, yP - 26); c.lineTo(cx, yS + 8); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#1E3A8A'; c.beginPath(); c.arc(cx, yP, 2.6, 0, 2 * Math.PI); c.fill();
      var ex = 15, ey = 5, ye = yP - 15, t0 = 0.12 * Math.PI, t1 = 0.92 * Math.PI;   /* arc avant de l'ellipse, flèche à droite : vu du nord, la Terre tourne dans le sens direct */
      c.strokeStyle = '#1E3A8A'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx, ye, ex, ey, 0, t0, t1); c.stroke();
      var hx = cx + ex * Math.cos(t0), hy = ye + ey * Math.sin(t0), dx = ex * Math.sin(t0), dy = -ey * Math.cos(t0), dn = Math.hypot(dx, dy); dx /= dn; dy /= dn;
      c.fillStyle = '#1E3A8A'; c.beginPath(); c.moveTo(hx + dx * 6, hy + dy * 6); c.lineTo(hx - dy * 3.5, hy + dx * 3.5); c.lineTo(hx + dy * 3.5, hy - dx * 3.5); c.closePath(); c.fill();
      txt(c, 'équateur', cx - a * 0.55, cy - 7, '#1E3A8A', '600 11px system-ui, sans-serif');
      txt(c, 'pôle Nord', cx + ex + 8, yP - 12, '#1E3A8A', '600 11px system-ui, sans-serif', 'left');
      /* point de la surface, latitude et normale sortante */
      var px = cx + a * Math.cos(th), py = cy - b * Math.sin(th);
      c.strokeStyle = 'rgba(30,58,138,.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke();
      var ra = Math.min(24, a * 0.22);
      if (lat > 4) { c.beginPath(); c.arc(cx, cy, ra, -th, 0); c.stroke(); txt(c, Math.round(lat) + '\u00b0', cx + (ra + 14) * Math.cos(th / 2), cy - (ra + 14) * Math.sin(th / 2) + 4, '#1E3A8A', '600 10.5px system-ui, sans-serif'); }
      var nxo = Math.cos(th) / a, nyo = -Math.sin(th) / b, nno = Math.hypot(nxo, nyo); nxo /= nno; nyo /= nno;
      var hgt = alt / 9000 * 0.18 * a, qx = px + nxo * hgt, qy = py + nyo * hgt;
      if (alt > 0) {   /* montagne posée sur la surface, enneigée au sommet si elle est haute */
        var tx = -nyo, ty = nxo, base = Math.max(7, hgt * 0.75);
        c.fillStyle = '#92643A'; c.strokeStyle = '#5B3A1E'; c.lineWidth = 1; c.lineJoin = 'round'; c.beginPath(); c.moveTo(px + tx * base, py + ty * base); c.lineTo(qx, qy); c.lineTo(px - tx * base, py - ty * base); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(px, py); c.lineTo(qx, qy); c.lineTo(px - tx * base, py - ty * base); c.closePath(); c.fill();   /* versant à l'ombre */
        if (alt > 3000) { var f = 0.35; c.fillStyle = '#F8FAFC'; c.beginPath(); c.moveTo(qx + (px + tx * base - qx) * f, qy + (py + ty * base - qy) * f); c.lineTo(qx, qy); c.lineTo(qx + (px - tx * base - qx) * f, qy + (py - ty * base - qy) * f); c.closePath(); c.fill(); }
      }
      var L = a * (0.36 + 0.16 * (gv - 9.76) / 0.08);   /* la flèche reste loin du centre et de l'angle */
      arrow(c, qx, qy, qx - nxo * L, qy - nyo * L, CA, 3);
      c.fillStyle = CF; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.arc(qx, qy, 4.5, 0, 2 * Math.PI); c.fill(); c.stroke();
      vecLabel(c, 'g', qx - nxo * L * 0.55 - nyo * 15, qy - nyo * L * 0.55 + nxo * 15 + 5, CA);
      c.font = '10px system-ui, sans-serif'; c.fillStyle = col('--muted'); c.textAlign = 'center'; c.fillText('aplatissement exagéré', cx, cy + b + 24);
      /* ---- jauge de g ---- */
      var L0 = large ? w * 0.56 : 30, R0 = w - 30, yb = large ? h / 2 + 10 : h * 0.8, gmin = 9.76, gmax = 9.84;
      function X(v) { return L0 + (v - gmin) / (gmax - gmin) * (R0 - L0); }
      var tr = c.createLinearGradient(L0, 0, R0, 0); tr.addColorStop(0, '#E2E8F0'); tr.addColorStop(1, '#CBD5E1');
      c.fillStyle = tr; c.beginPath(); if (c.roundRect) { c.roundRect(L0, yb - 4, R0 - L0, 8, 4); } else { c.rect(L0, yb - 4, R0 - L0, 8); } c.fill();
      c.fillStyle = 'rgba(5,150,105,.35)'; c.beginPath(); if (c.roundRect) { c.roundRect(L0, yb - 4, Math.max(8, X(gv) - L0), 8, 4); } else { c.rect(L0, yb - 4, X(gv) - L0, 8); } c.fill();
      /* graduation discrète, sous la jauge */
      c.strokeStyle = '#94A3B8'; c.lineWidth = 1;
      for (var v = gmin; v <= gmax + 1e-9; v += 0.01) { var xx = X(v), big = Math.round(v * 100) % 2 === 0; c.beginPath(); c.moveTo(xx, yb + 7); c.lineTo(xx, yb + (big ? 13 : 10)); c.stroke(); if (big) { c.font = '10.5px system-ui, sans-serif'; c.fillStyle = '#64748B'; c.textAlign = 'center'; c.fillText(fr(v, 2), xx, yb + 26); } }
      c.font = '11px system-ui, sans-serif'; c.fillStyle = '#64748B'; c.textAlign = 'center'; c.fillText('g (m\u00b7s\u207b\u00b2)', (L0 + R0) / 2, yb + 44);
      var xg = X(Math.max(gmin, Math.min(gmax, gv))), byy = yb - 66;
      c.strokeStyle = CA; c.lineWidth = 1.2; c.beginPath(); c.moveTo(xg, byy + 20); c.lineTo(xg, yb - 8); c.stroke();   /* trait de rappel, sous les étiquettes */
      /* repères nommés, au-dessus */
      [['pôles', g(90, 0)], ['équateur', g(0, 0)], ['Everest', g(28, 8849)]].forEach(function (q, i) {
        var xr = X(q[1]); c.fillStyle = '#64748B'; c.beginPath(); c.moveTo(xr, yb - 6); c.lineTo(xr - 4, yb - 13); c.lineTo(xr + 4, yb - 13); c.closePath(); c.fill();
        c.font = '600 10.5px system-ui, sans-serif'; var lw2 = c.measureText(q[0]).width;
        txt(c, q[0], Math.max(4 + lw2 / 2, Math.min(w - 4 - lw2 / 2, xr)), yb - (i === 2 ? 32 : 18), '#475569', '600 10.5px system-ui, sans-serif');   /* jamais coupée ; Everest sur une seconde ligne */
      });
      /* valeur courante */
      c.fillStyle = CA; c.beginPath(); c.arc(xg, yb, 7, 0, 2 * Math.PI); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
      var lab = fr(gv, 3); c.font = '700 12px system-ui, sans-serif'; var lw = c.measureText(lab).width + 14, bxx = Math.max(L0, Math.min(R0 - lw, xg - lw / 2));
      c.fillStyle = CA; c.beginPath(); if (c.roundRect) { c.roundRect(bxx, byy, lw, 20, 6); } else { c.rect(bxx, byy, lw, 20); } c.fill();
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(lab, bxx + lw / 2, byy + 14);
    }
    [rL, rA].forEach(function (r) { r.addEventListener('input', draw); });
    $$(root, '[data-preset]').forEach(function (b) { b.addEventListener('click', function () { var v = b.getAttribute('data-preset').split(','); rL.value = v[0]; rA.value = v[1]; draw(); }); });
    function setup() { cv.style.height = (cv.clientWidth < 560 ? 420 : 300) + 'px'; S = canvasCtx(cv); draw(); }
    setup(); onResize(setup);
  })();
  /* ================= 2. Le champ devient uniforme quand on zoome ================= */
  (function () {
    var root = document.getElementById('lab-zoom');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rZ = $(root, 'input[type="range"]'), oW = $(root, '.out-w'), oD = $(root, '.out-dir'), oN = $(root, '.out-norm'), S, R = 6371;
    function draw() {
      var c = S.ctx, w = S.w, h = S.h, z = +rZ.value, W = Math.max(3.2 * R, 2.7 * R * w / h) * Math.pow(10, -z), H = W * h / w;   /* au départ, toute la Terre est visible */
      /* au départ, la Terre entière est centrée ; en zoomant, la fenêtre glisse vers un point de la surface */
      var f = 1 - Math.exp(-2.5 * z), cx0 = 0, cy0 = f * (R + H * 0.25);
      function X(x) { return w / 2 + (x - cx0) / W * w; }
      function Y(y) { return h / 2 - (y - cy0) / W * w; }
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#E0F2FE'; c.fillRect(0, 0, w, h);
      var rpx = R / W * w;
      c.fillStyle = '#86EFAC'; c.beginPath(); c.arc(X(0), Y(0), rpx, 0, 2 * Math.PI); c.fill();
      c.strokeStyle = '#16A34A'; c.lineWidth = 2; c.stroke();
      var nx = 9, ny = 6, maxDir = 0, gmin = 1e9, gmax = 0;
      for (var i = 0; i < nx; i++) {
        for (var j = 0; j < ny; j++) {
          var sx = (i + 0.5) / nx * w, sy = (j + 0.5) / ny * h;
          var x = cx0 + (sx - w / 2) / w * W, y = cy0 - (sy - h / 2) / w * W, r = Math.hypot(x, y);
          if (r < R) { continue; }
          var gr = Math.pow(R / r, 2), L = 30 * gr, ux = -x / r, uy = -y / r;
          maxDir = Math.max(maxDir, Math.abs(Math.atan2(ux, -uy))); gmin = Math.min(gmin, gr); gmax = Math.max(gmax, gr);
          arrow(c, sx, sy, sx + ux * L, sy - uy * L, CA, 2);
        }
      }
      oW.textContent = W >= 10 ? Math.round(W).toLocaleString('fr-FR') + ' km' : fr(W * 1000, 0) + ' m';
      oD.textContent = fr(2 * maxDir * 180 / Math.PI, maxDir > 0.05 ? 0 : 2) + '\u00b0';
      oN.textContent = gmax > 0 ? fr((gmax - gmin) / gmax * 100, (gmax - gmin) / gmax > 0.1 ? 0 : 2) + ' %' : '\u2014';
    }
    rZ.addEventListener('input', draw);
    function setup() { S = canvasCtx(cv); draw(); }
    setup(); onResize(setup);
  })();
  /* ================= 3. La chute libre ================= */
  var G = 9.81;
  function traj(v0, al, h) {
    var vx = v0 * Math.cos(al), vz = v0 * Math.sin(al), T = (vz + Math.sqrt(vz * vz + 2 * G * h)) / G;
    return { vx: vx, vz: vz, T: T, P: function (t) { return [vx * t, -0.5 * G * t * t + vz * t + h]; } };
  }
  (function () {
    var root = document.getElementById('lab-chute');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rV = $(root, '[data-p="v0"]'), rA = $(root, '[data-p="al"]'), rH = $(root, '[data-p="h"]'), rM = $(root, '[data-p="m"]'), btn = $(root, '[data-act="play"]');
    var oV = $(root, '.out-v0'), oA = $(root, '.out-al'), oH = $(root, '.out-h'), oM = $(root, '.out-m'), oX = $(root, '.out-x'), oZ = $(root, '.out-z'), oT = $(root, '.out-t'), S, t = 0;
    /* flèche avec un fin liseré clair, pour rester lisible sur le quadrillage et la trajectoire */
    function vec(c, x1, y1, x2, y2, color, w) {
      arrow(c, x1, y1, x2, y2, 'rgba(255,255,255,.85)', w + 3.2);
      arrow(c, x1, y1, x2, y2, color, w);
    }
    /* cote verticale (hauteur h) : deux petites flèches et un texte tourné */
    function cote(c, x, y0, y1, s, sh) {
      c.strokeStyle = '#64748B'; c.fillStyle = '#64748B'; c.lineWidth = 1; c.setLineDash([]);
      c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
      [[y0, -1], [y1, 1]].forEach(function (p) { c.beginPath(); c.moveTo(x, p[0]); c.lineTo(x - 3.5, p[0] + p[1] * 7); c.lineTo(x + 3.5, p[0] + p[1] * 7); c.closePath(); c.fill(); });
      c.font = '600 11px system-ui, sans-serif';
      if (c.measureText(s).width + 14 < y0 - y1) { c.save(); c.translate(x - 7, (y0 + y1) / 2); c.rotate(-Math.PI / 2); txt(c, s, 0, 0, '#475569', '600 11px system-ui, sans-serif'); c.restore(); }
      else { txt(c, sh, x, y1 - 9, '#475569', '600 11px system-ui, sans-serif'); }   /* cote trop courte (téléphone) : simple « h » */
    }
    /* ballon de basket : dégradé, coutures qui tournent, reflet */
    function ball(c, x, y, R, spin) {
      var g = c.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R * 1.05);
      g.addColorStop(0, '#FDBA74'); g.addColorStop(0.55, '#F97316'); g.addColorStop(1, '#C2410C');
      c.save(); c.beginPath(); c.arc(x, y, R, 0, 2 * Math.PI); c.fillStyle = g; c.fill(); c.clip();
      c.translate(x, y); c.rotate(spin); c.strokeStyle = 'rgba(67,20,7,.7)'; c.lineWidth = Math.max(1, R * 0.11); c.lineCap = 'round';
      c.beginPath(); c.moveTo(-R, 0); c.lineTo(R, 0); c.moveTo(0, -R); c.lineTo(0, R); c.stroke();
      c.beginPath(); c.arc(-R * 1.6, 0, R * 1.05, -0.9, 0.9); c.moveTo(R * 1.6 - R * 1.05 * Math.cos(0.9), -R * 1.05 * Math.sin(0.9)); c.arc(R * 1.6, 0, R * 1.05, Math.PI - 0.9, Math.PI + 0.9); c.stroke();
      c.restore();
      c.beginPath(); c.arc(x, y, R, 0, 2 * Math.PI); c.strokeStyle = '#9A3412'; c.lineWidth = 1.2; c.stroke();
      c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x - R * 0.38, y - R * 0.42, R * 0.22, R * 0.13, -0.7, 0, 2 * Math.PI); c.fill();
    }
    function draw(dt) {
      if (!S) { return; }
      var v0 = +rV.value, al = +rA.value * Math.PI / 180, h = +rH.value, m = +rM.value, tr = traj(v0, al, h);
      var Tvol = tr.T;
      tr.T = Math.max(tr.T, 0.05);   /* lancer à l'horizontale depuis le sol : durée nulle, que l'on évite pour ne pas boucler à l'infini */
      oV.textContent = fr(v0, 1) + ' m·s⁻¹'; oA.textContent = Math.round(+rA.value) + '°'; oH.textContent = fr(h, 1) + ' m'; oM.textContent = fr(m, 1) + ' kg';
      var ta = tr.vz > 0 ? tr.vz / G : 0, zmax = h + (tr.vz > 0 ? tr.vz * tr.vz / (2 * G) : 0), xmax = tr.vx * tr.T;
      oX.textContent = fr(tr.vx * Tvol, 2) + ' m'; oZ.textContent = fr(zmax, 2) + ' m'; oT.textContent = fr(Tvol, 2) + ' s';
      t += dt * 0.6; var tc = t % (tr.T + 1.0), ts = Math.min(tc, tr.T);
      /* cadrage adapté à la trajectoire (même échelle sur les deux axes) */
      var c = S.ctx, w = S.w, hh = S.h, small = w < 460, X0 = small ? 54 : 76, R = 7 + 4 * Math.cbrt(m);   /* la taille du ballon suit (un peu) la masse : la trajectoire, elle, n'en dépend pas */
      var WX = Math.max(6, xmax * 1.12 + 1), WZ = Math.max(3, zmax * 1.25 + 0.5), k = Math.min((w - X0 - 18) / WX, (hh - 38 - R) / WZ);
      function X(x) { return X0 + x * k; }
      function Y(z) { return hh - 30 - R - z * k; }
      var yS = Y(0) + R;   /* sol : un rayon de ballon sous la trajectoire du centre, pour que le ballon le touche sans s'y enfoncer */
      c.clearRect(0, 0, w, hh); c.setLineDash([]); c.lineCap = 'round'; c.lineJoin = 'round';
      /* ciel et quadrillage au mètre (ou tous les 5 ou 10 m) */
      var sky = c.createLinearGradient(0, 0, 0, yS); sky.addColorStop(0, '#DBEAFE'); sky.addColorStop(1, '#F0F9FF'); c.fillStyle = sky; c.fillRect(0, 0, w, yS);
      function nice(px) { var a = [1, 2, 5, 10, 20, 50, 100]; for (var j = 0; j < a.length; j++) { if (a[j] * k >= px) { return a[j]; } } return 100; }
      var stp = nice(46), stz = nice(36), gx, gz;   /* graduations jamais plus serrées que lisibles */
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1;
      for (gx = stp; gx <= WX; gx += stp) { c.beginPath(); c.moveTo(Math.round(X(gx)) + 0.5, 0); c.lineTo(Math.round(X(gx)) + 0.5, yS); c.stroke(); }
      for (gz = stz; gz <= WZ; gz += stz) { c.beginPath(); c.moveTo(0, Math.round(Y(gz)) + 0.5); c.lineTo(w, Math.round(Y(gz)) + 0.5); c.stroke(); }
      for (gz = stz; gz <= WZ; gz += stz) { txt(c, gz + ' m', w - 20, Y(gz) - 4, '#64748B', '600 10px system-ui, sans-serif'); }   /* étiquettes après les traits : txt() change l'épaisseur du trait */
      /* sol : herbe, terre et graduations */
      var gr = c.createLinearGradient(0, yS, 0, hh); gr.addColorStop(0, '#86D39B'); gr.addColorStop(1, '#6BBF84'); c.fillStyle = gr; c.fillRect(0, yS, w, hh - yS);
      c.fillStyle = '#4FB06B'; c.fillRect(0, yS, w, 3);
      for (gx = 0; gx <= WX; gx += stp) {
        c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(X(gx), yS + 3); c.lineTo(X(gx), yS + 8); c.stroke();
        c.font = '700 11px system-ui, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#14532D'; c.fillText(gx + ' m', X(gx), yS + 22);
      }
      /* muret de lancement (sa hauteur est h) et sa cote */
      if (h > 0.05) {
        var bw = small ? 30 : 46, top = Y(h) + R, bg = c.createLinearGradient(0, top, 0, yS); bg.addColorStop(0, '#CBD5E1'); bg.addColorStop(1, '#94A3B8');
        c.fillStyle = bg; c.fillRect(X(0) - bw, top, bw, yS - top);
        c.fillStyle = '#E2E8F0'; c.fillRect(X(0) - bw - 2, top - 3, bw + 2, 5);
        c.strokeStyle = 'rgba(71,85,105,.28)'; c.lineWidth = 1;
        for (var by2 = top + 12; by2 < yS - 3; by2 += 12) { c.beginPath(); c.moveTo(X(0) - bw, by2); c.lineTo(X(0), by2); c.stroke(); }
        cote(c, X(0) - bw - 11, yS, top, 'h = ' + fr(h, 1) + ' m', 'h');
      }
      /* angle de tir */
      var ar = Math.min(34, 8 + 3 * k);
      if (+rA.value > 2) {
        c.fillStyle = 'rgba(249,168,212,.5)'; c.beginPath(); c.moveTo(X(0), Y(h)); c.arc(X(0), Y(h), ar, -al, 0); c.closePath(); c.fill();
        c.strokeStyle = CF; c.lineWidth = 1.4; c.beginPath(); c.arc(X(0), Y(h), ar, -al, 0); c.stroke();
        c.font = 'italic 700 14px Georgia, serif'; c.textAlign = 'center'; c.fillStyle = CF; c.fillText('α', X(0) + (ar + 11) * Math.cos(al / 2), Y(h) - (ar + 11) * Math.sin(al / 2) + 5);
      }
      c.strokeStyle = 'rgba(100,116,139,.55)'; c.lineWidth = 1; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(X(0), Y(h)); c.lineTo(X(0) + ar + 18, Y(h)); c.stroke(); c.setLineDash([]);
      /* trajectoire complète (pointillée, pâle) puis partie déjà parcourue (pleine) */
      var s;
      c.strokeStyle = 'rgba(42,107,196,.4)'; c.setLineDash([2, 5]); c.lineWidth = 2; c.beginPath();
      for (s = 0; s <= tr.T + 1e-9; s += tr.T / 120) { var p = tr.P(s); if (s === 0) { c.moveTo(X(p[0]), Y(p[1])); } else { c.lineTo(X(p[0]), Y(p[1])); } }
      c.stroke(); c.setLineDash([]);
      c.strokeStyle = 'rgba(42,107,196,.8)'; c.lineWidth = 2.2; c.beginPath();
      for (s = 0; s <= ts + 1e-9; s += tr.T / 120) { var pp = tr.P(Math.min(s, ts)); if (s === 0) { c.moveTo(X(pp[0]), Y(pp[1])); } else { c.lineTo(X(pp[0]), Y(pp[1])); } }
      c.lineTo(X(tr.P(ts)[0]), Y(tr.P(ts)[1])); c.stroke();
      /* sommet : repère et projection au sol, une fois atteint */
      if (ta > 0.02 && ts >= ta) {
        var ap = tr.P(ta);
        c.strokeStyle = 'rgba(100,116,139,.6)'; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(X(ap[0]), Y(ap[1])); c.lineTo(X(ap[0]), Y(0)); c.stroke(); c.setLineDash([]);
        txt(c, 'sommet', X(ap[0]), Y(ap[1]) - 12, '#475569', '600 10.5px system-ui, sans-serif');
      }
      /* chronophotographie : un point tous les 0,1 s, repère daté régulièrement */
      var ivl = tr.T > 3 ? 10 : (tr.T > 1 ? 5 : 2);
      for (var i = 0; i * 0.1 <= ts + 1e-9; i++) {
        var q = tr.P(i * 0.1), qx = X(q[0]), qy = Y(q[1]), mark = i > 0 && i % ivl === 0;
        c.fillStyle = mark ? '#2A6BC4' : 'rgba(42,107,196,.7)'; c.beginPath(); c.arc(qx, qy, mark ? 3.8 : 2.7, 0, 2 * Math.PI); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 1.2; c.stroke();
        if (mark && Math.abs(i * 0.1 - ta) > 0.3 && i * 0.1 < tr.T - 0.1) {
          var vzq = tr.vz - G * i * 0.1, nl = Math.hypot(tr.vx, vzq) || 1;   /* étiquette du côté extérieur de la courbe : normale (-v_z, -v_x)/||v|| en coordonnées écran */
          txt(c, fr(i * 0.1, 1) + ' s', qx - vzq / nl * 16, qy - tr.vx / nl * 16 + 4, '#2A6BC4', '700 10.5px system-ui, sans-serif');
        }
      }
      /* ballon : ombre portée, vecteurs, ballon */
      var P = tr.P(ts), px = X(P[0]), py = Y(P[1]), vz = tr.vz - G * ts, tcl = Math.min(1, P[1] / Math.max(zmax, 0.5));
      c.fillStyle = 'rgba(20,83,45,' + (0.28 - 0.16 * tcl) + ')'; c.beginPath(); c.ellipse(px, yS + 3, R * (1.25 - 0.45 * tcl), R * 0.28, 0, 0, 2 * Math.PI); c.fill();
      var vmax = Math.sqrt(tr.vx * tr.vx + Math.pow(tr.vz - G * Tvol, 2)), KV = Math.min(0.32 * k, 90 / Math.max(vmax, v0)), tx = px + tr.vx * KV, ty = py - vz * KV;
      c.strokeStyle = 'rgba(217,119,6,.55)'; c.lineWidth = 1.4; c.setLineDash([4, 3]);   /* composantes de la vitesse : v_x constante, v_z qui s'inverse */
      c.beginPath(); c.moveTo(px, py); c.lineTo(tx, py); c.lineTo(tx, ty); c.stroke(); c.setLineDash([]);
      ball(c, px, py, R, ts * 5);
      c.save(); c.beginPath(); c.rect(0, 0, w, yS); c.clip();   /* les flèches ne s'enfoncent pas dans le sol */
      vec(c, px, py, tx, ty, CV, 3); vecLabel(c, 'v', tx + 12, ty - 6, CV);
      vec(c, px, py, px, py + G * 0.12 * k, CA, 3); vecLabel(c, 'a', px + 14, py + G * 0.12 * k, CA);
      c.restore();
      /* point d'impact, une fois arrivé */
      if (tc >= tr.T && xmax > 0.05) { c.strokeStyle = '#14532D'; c.lineWidth = 2; c.beginPath(); c.arc(X(xmax), yS + 3, 4, 0, 2 * Math.PI); c.stroke(); }
    }
    [rV, rA, rH, rM].forEach(function (r) { r.addEventListener('input', function () { t = 0; draw(0); }); });
    function setup() { S = canvasCtx(cv); draw(0); }
    setup(); onResize(setup); loop(cv, btn, draw);
  })();
  /* ================= 3 bis. Les équations horaires en deux graphes ================= */
  (function () {
    var root = document.getElementById('lab-eqhor');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rV = $(root, '[data-p="v0"]'), rA = $(root, '[data-p="al"]'), rH = $(root, '[data-p="h"]'), rT = $(root, '[data-p="t"]'), cT = $(root, '[data-p="tan"]'), btn = $(root, '[data-act="play"]');
    var oV = $(root, '.out-v0'), oA = $(root, '.out-al'), oH = $(root, '.out-h'), oT = $(root, '.out-t'), oX = $(root, '.out-x'), oZ = $(root, '.out-z'), oVx = $(root, '.out-vx'), oVz = $(root, '.out-vz'), S, t = 0, st;
    var CX = '#2A6BC4', CZ = '#0F9D8A';
    function lancer() {
      var v0 = +rV.value, al = +rA.value * Math.PI / 180, h = +rH.value, vx = v0 * Math.cos(al), vz0 = v0 * Math.sin(al);
      var T = Math.max(0.05, (vz0 + Math.sqrt(vz0 * vz0 + 2 * G * h)) / G);
      return { vx: vx, vz0: vz0, h: h, T: T, xmax: vx * T, zmax: h + (vz0 > 0 ? vz0 * vz0 / (2 * G) : 0) };
    }
    function pas(e, n) { var b = e / n, p = Math.pow(10, Math.floor(Math.log10(b))), u = b / p; return (u < 1.5 ? 1 : u < 3.5 ? 2 : u < 7.5 ? 5 : 10) * p; }
    function nb(x, d) { return x.toFixed(d).replace('.', ','); }
    function draw(dt) {
      if (!S) { return; }
      var P = lancer(), c = S.ctx, w = S.w, hh = S.h, small = w < 460;
      oV.textContent = fr(+rV.value, 1) + ' m·s⁻¹'; oA.textContent = Math.round(+rA.value) + '°'; oH.textContent = fr(P.h, 1) + ' m';
      if (dt > 0) { t += dt * 0.6; }
      var tc = t % (P.T + 1.0), ts = Math.min(tc, P.T);
      if (dt > 0) { rT.value = Math.round(ts / P.T * 1000); }
      var xt = function (u) { return P.vx * u; }, zt = function (u) { return -0.5 * G * u * u + P.vz0 * u + P.h; };
      var X1 = xt(ts), Z1 = zt(ts), vz = P.vz0 - G * ts;
      oT.textContent = fr(ts, 2) + ' s'; oX.textContent = fr(X1, 2) + ' m'; oZ.textContent = fr(Z1, 2) + ' m'; oVx.textContent = fr(P.vx, 2) + ' m·s⁻¹'; oVz.textContent = fr(vz, 2) + ' m·s⁻¹';
      /* deux graphes l'un sur l'autre, qui partagent l'axe des dates */
      var ml = small ? 40 : 52, mr = 18, mt = 26, mb = 34, gap = 30, gh = (hh - mt - mb - gap) / 2, gw = w - ml - mr, TM = P.T * 1.06;
      function GX(u) { return ml + gw * u / TM; }
      c.clearRect(0, 0, w, hh); c.setLineDash([]); c.lineCap = 'round'; c.lineJoin = 'round';
      var pt = pas(TM, small ? 4 : 6);
      function graphe(g) {
        function GY(v) { return g.y0 + gh * (1 - v / g.YM); }
        var py = pas(g.YM, 3), u, v;
        c.fillStyle = '#FFFFFF'; c.fillRect(ml, g.y0, gw, gh);
        c.strokeStyle = '#E2E8F0'; c.lineWidth = 1;
        for (u = 0; u <= TM + 1e-9; u += pt) { c.beginPath(); c.moveTo(GX(u), g.y0); c.lineTo(GX(u), g.y0 + gh); c.stroke(); if (g.bas && u > 1e-9) { txt(c, nb(u, pt < 1 ? 1 : 0), GX(u), g.y0 + gh + 14, '#64748B', '600 11px system-ui, sans-serif'); } }
        for (v = 0; v <= g.YM + 1e-9; v += py) { c.beginPath(); c.moveTo(ml, GY(v)); c.lineTo(ml + gw, GY(v)); c.stroke(); if (v > 1e-9 && !(g.bas && P.h > 0.05 && Math.abs(v - P.h) < 0.4 * py)) { txt(c, nb(v, py < 1 ? 1 : 0), ml - 8, GY(v) + 4, '#64748B', '600 11px system-ui, sans-serif', 'right'); } }
        c.strokeStyle = '#64748B'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ml, g.y0 - 4); c.lineTo(ml, g.y0 + gh); c.lineTo(ml + gw + 4, g.y0 + gh); c.stroke();
        c.fillStyle = '#64748B'; c.beginPath(); c.moveTo(ml, g.y0 - 9); c.lineTo(ml - 3.5, g.y0 - 2); c.lineTo(ml + 3.5, g.y0 - 2); c.fill();
        c.beginPath(); c.moveTo(ml + gw + 9, g.y0 + gh); c.lineTo(ml + gw + 2, g.y0 + gh - 3.5); c.lineTo(ml + gw + 2, g.y0 + gh + 3.5); c.fill();
        c.font = 'italic 700 16px Georgia, serif'; c.textAlign = 'left'; c.fillStyle = g.c; c.fillText(g.nom, ml + 8, g.y0 - 8);
        c.font = '600 11px system-ui, sans-serif'; c.fillStyle = '#64748B'; c.fillText('(m)', ml + 8 + c.measureText(g.nom).width + 6, g.y0 - 8);
        if (g.bas) { c.font = 'italic 700 15px Georgia, serif'; c.fillStyle = '#475569'; c.textAlign = 'right'; c.fillText('t (s)', ml + gw, g.y0 + gh + 30); }
        /* courbe : complète (estompée), puis partie déjà parcourue */
        c.save(); c.beginPath(); c.rect(ml, g.y0 - 3, gw, gh + 6); c.clip();
        c.strokeStyle = g.c; c.lineWidth = 3; c.globalAlpha = 0.25; c.beginPath();
        var i, n = 120;
        for (i = 0; i <= n; i++) { u = P.T * i / n; if (i) { c.lineTo(GX(u), GY(g.f(u))); } else { c.moveTo(GX(u), GY(g.f(u))); } }
        c.stroke(); c.globalAlpha = 1; c.lineWidth = 3.4; c.beginPath();
        n = Math.max(2, Math.ceil(120 * ts / P.T));
        for (i = 0; i <= n; i++) { u = ts * i / n; if (i) { c.lineTo(GX(u), GY(g.f(u))); } else { c.moveTo(GX(u), GY(g.f(u))); } }
        c.stroke(); c.restore();
        /* projection sur l'axe des ordonnées */
        c.strokeStyle = g.c; c.globalAlpha = 0.6; c.lineWidth = 1.3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(ml, GY(g.v)); c.lineTo(GX(ts), GY(g.v)); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
        c.fillStyle = g.c; c.beginPath(); c.arc(ml, GY(g.v), 3.6, 0, 2 * Math.PI); c.fill();
        /* tangente : sa pente est la composante de la vitesse */
        if (cT.checked) {
          var d = TM * 0.15; c.save(); c.beginPath(); c.rect(ml, g.y0 - 3, gw, gh + 6); c.clip();
          c.strokeStyle = g.c; c.lineWidth = 2.2; c.beginPath(); c.moveTo(GX(ts - d), GY(g.v - g.pente * d)); c.lineTo(GX(ts + d), GY(g.v + g.pente * d)); c.stroke(); c.restore();
        }
        return GY;
      }
      var gH = { y0: mt, YM: Math.max(P.xmax, 0.5) * 1.12, f: xt, c: CX, nom: 'x', v: X1, pente: P.vx, bas: false };
      var gB = { y0: mt + gh + gap, YM: Math.max(P.zmax, 0.5) * 1.12, f: zt, c: CZ, nom: 'z', v: Z1, pente: vz, bas: true };
      var GYh = graphe(gH), GYb = graphe(gB);
      if (P.h > 0.05) { c.strokeStyle = CZ; c.globalAlpha = 0.6; c.lineWidth = 1.3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(ml, GYb(P.h)); c.lineTo(GX(P.T * 0.1), GYb(P.h)); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; c.font = 'italic 700 15px Georgia, serif'; c.fillStyle = CZ; c.textAlign = 'right'; c.fillText('h', ml - 8, GYb(P.h) + 5); }
      /* curseur de date : une verticale d'un graphe à l'autre */
      c.strokeStyle = '#475569'; c.lineWidth = 1.4; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(GX(ts), GYh(X1)); c.lineTo(GX(ts), GYb(0)); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#475569'; c.beginPath(); c.arc(GX(ts), GYb(0), 3.6, 0, 2 * Math.PI); c.fill();
      [[GYh(X1), CX], [GYb(Z1), CZ]].forEach(function (q) { c.fillStyle = q[1]; c.beginPath(); c.arc(GX(ts), q[0], 6.5, 0, 2 * Math.PI); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); });
    }
    [rV, rA, rH].forEach(function (r) { r.addEventListener('input', function () { t = 0; rT.value = 0; draw(0); }); });
    cT.addEventListener('change', function () { draw(0); });
    rT.addEventListener('input', function () { var P = lancer(); st.playing = false; playLabel(btn, false); t = rT.value / 1000 * P.T; draw(0); });
    function setup() { cv.style.height = (cv.clientWidth < 460 ? 380 : 420) + 'px'; S = canvasCtx(cv); draw(0); }
    setup(); onResize(setup); st = loop(cv, btn, draw);
  })();
  /* ================= 4. Le service au volley ================= */
  (function () {
    var root = document.getElementById('lab-volley');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rV = $(root, 'input[type="range"]'), oV = $(root, '.out-v0'), msg = $(root, '.nt-msg'), btn = $(root, '[data-act="play"]'), S, t = 0;
    var Hh = 3.5, Hn = 2.40, Lc = 18, rb = 0.10;
    function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function cote(c, x, y0, y1, s) {   /* cote verticale avec petites flèches et texte à gauche */
      c.strokeStyle = '#64748B'; c.fillStyle = '#64748B'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
      [[y0, y1 < y0 ? -1 : 1], [y1, y1 < y0 ? 1 : -1]].forEach(function (p) { c.beginPath(); c.moveTo(x, p[0]); c.lineTo(x - 3.5, p[0] + p[1] * 7); c.lineTo(x + 3.5, p[0] + p[1] * 7); c.closePath(); c.fill(); });   /* pointe exactement à l'altitude visée */
      c.font = '600 10.5px system-ui, sans-serif';
      if (c.measureText(s).width + 6 < Math.abs(y1 - y0)) { c.save(); c.translate(x - 6, (y0 + y1) / 2); c.rotate(-Math.PI / 2); txt(c, s, 0, 0, '#475569', '600 10.5px system-ui, sans-serif'); c.restore(); }
      else { txt(c, s, x, Math.min(y0, y1) - 8, '#475569', '600 10.5px system-ui, sans-serif'); }   /* cote trop courte (téléphone) : texte horizontal, au-dessus */
    }
    function draw(dt) {
      if (!S) { return; }
      var v0 = +rV.value; oV.textContent = fr(v0, 1) + ' m\u00b7s\u207b\u00b9';
      function z(x) { return -G / (2 * v0 * v0) * x * x + Hh; }
      var zNet = z(Lc / 2), xs = v0 * Math.sqrt(2 * (Hh - rb) / G), ok1 = zNet > Hn + rb, ok2 = xs < Lc;
      var xEnd = ok1 ? xs : Lc / 2 - rb;
      var c = S.ctx, w = S.w, h = S.h, k = Math.min((w - 60) / 22, (h - 46) / 4.3);
      var x0 = (w - 21 * k) / 2 + 1.2 * k;   /* scène centrée : du serveur (-1,2 m) à 20 m */
      function X(x) { return x0 + x * k; }
      function Y(y) { return h - 30 - y * k; }
      c.clearRect(0, 0, w, h); c.setLineDash([]); c.lineCap = 'round'; c.lineJoin = 'round';
      /* gymnase : mur, plinthe, parquet */
      var wall = c.createLinearGradient(0, 0, 0, Y(0)); wall.addColorStop(0, '#EEF2F7'); wall.addColorStop(1, '#E2E8F0'); c.fillStyle = wall; c.fillRect(0, 0, w, Y(0));
      c.fillStyle = '#CBD5E1'; c.fillRect(0, Y(0) - 8, w, 8);
      var fl = c.createLinearGradient(0, Y(0), 0, h); fl.addColorStop(0, '#E9B872'); fl.addColorStop(1, '#D9A35A'); c.fillStyle = fl; c.fillRect(0, Y(0), w, h - Y(0));
      c.strokeStyle = 'rgba(146,95,35,.25)'; c.lineWidth = 1; for (var px = 0; px < w; px += 46) { c.beginPath(); c.moveTo(px, Y(0) + 1); c.lineTo(px - 18, h); c.stroke(); }
      c.fillStyle = '#F97316'; c.fillRect(X(0), Y(0), Lc * k, 3);   /* aire de jeu */
      c.fillStyle = '#FFFFFF'; [0, Lc].forEach(function (xl) { c.fillRect(X(xl) - 1.5, Y(0), 3, 6); });
      c.font = '600 10.5px system-ui, sans-serif'; var l1 = c.measureText('ligne de fond').width, l2 = c.measureText('fin du terrain (18 m)').width;
      txt(c, 'ligne de fond', Math.max(4 + l1 / 2, X(0)), Y(0) + 20, '#7C4A21', '600 10.5px system-ui, sans-serif');
      txt(c, 'fin du terrain (18 m)', Math.min(w - 4 - l2 / 2, X(Lc)), Y(0) + 20, '#7C4A21', '600 10.5px system-ui, sans-serif');
      /* filet : poteau, maillage, bande blanche, antenne */
      var xn = X(Lc / 2), ytop = Y(Hn), ybot = Y(Hn - 1.0);
      c.fillStyle = '#94A3B8'; c.fillRect(xn - 2.5, ytop, 5, Y(0) - ytop);
      c.strokeStyle = 'rgba(30,41,59,.45)'; c.lineWidth = 0.8;
      for (var yy = ybot; yy >= ytop; yy -= 5) { c.beginPath(); c.moveTo(xn - 3, yy); c.lineTo(xn + 3, yy); c.stroke(); }
      c.beginPath(); c.moveTo(xn - 3, ytop); c.lineTo(xn - 3, ybot); c.moveTo(xn + 3, ytop); c.lineTo(xn + 3, ybot); c.stroke();
      c.fillStyle = '#F8FAFC'; c.fillRect(xn - 4, ytop, 8, 5); c.strokeStyle = '#94A3B8'; c.strokeRect(xn - 4, ytop, 8, 5);   /* le haut de la bande est exactement à 2,40 m */
      cote(c, xn - 14, Y(0), ytop, '2,40 m');
      cote(c, X(-0.5), Y(0), Y(Hh), 'h = 3,50 m');
      /* trajectoire */
      var good = ok1 && ok2, colr = good ? '#16A34A' : CF;
      c.strokeStyle = colr; c.setLineDash([6, 4]); c.lineWidth = 2; c.beginPath();
      for (var x = 0; x <= xEnd + 1e-9; x += 0.1) { if (x === 0) { c.moveTo(X(x), Y(z(x))); } else { c.lineTo(X(x), Y(z(x))); } }
      c.stroke(); c.setLineDash([]);
      if (good || !ok1) { c.fillStyle = colr; c.beginPath(); c.arc(X(xEnd), ok1 ? Y(0) : Y(z(xEnd)), 3, 0, 2 * Math.PI); c.fill(); }
      /* ballon et son ombre */
      t += dt; var T = xEnd / v0, ts = Math.min(t % (T + 1.2), T), xb = v0 * ts, zb = z(xb), R = Math.max(6, rb * k * 1.6), bx = X(xb), by = Y(zb);
      c.fillStyle = 'rgba(120,72,20,' + (0.12 + 0.18 * (1 - zb / Hh)) + ')'; c.beginPath(); c.ellipse(bx, Y(0) + 2, R * (1.4 - 0.5 * zb / Hh), R * 0.35, 0, 0, 2 * Math.PI); c.fill();
      var bg = c.createRadialGradient(bx - R * 0.35, by - R * 0.35, R * 0.1, bx, by, R); bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(1, '#E2E8F0');
      c.fillStyle = bg; c.beginPath(); c.arc(bx, by, R, 0, 2 * Math.PI); c.fill();
      c.save(); c.beginPath(); c.arc(bx, by, R, 0, 2 * Math.PI); c.clip();
      var rot = xb * 1.8; c.lineWidth = R * 0.42;
      [['#FACC15', 0], ['#2563EB', 2.1]].forEach(function (p) { c.strokeStyle = p[0]; c.beginPath(); c.arc(bx + R * Math.cos(rot + p[1]) * 0.9, by + R * Math.sin(rot + p[1]) * 0.9, R * 0.95, 0, 2 * Math.PI); c.stroke(); });
      c.restore(); c.strokeStyle = '#475569'; c.lineWidth = 1; c.beginPath(); c.arc(bx, by, R, 0, 2 * Math.PI); c.stroke();
      msg.textContent = !ok1 ? 'Le ballon est trop lent : il touche le filet (hauteur au niveau du filet : ' + fr(zNet, 2) + ' m, il faudrait plus de 2,50 m).'
        : (!ok2 ? 'Le ballon passe le filet mais sort du terrain : il touche le sol à ' + fr(xs, 1) + ' m du serveur (plus de 18 m).'
          : 'Service réussi : le ballon passe le filet (centre à ' + fr(zNet, 2) + ' m) et retombe à ' + fr(xs, 1) + ' m, dans le terrain.');
    }
    rV.addEventListener('input', function () { t = 0; draw(0); });
    function setup() { var k = (cv.clientWidth - 60) / 22; cv.style.height = Math.round(Math.max(150, Math.min(300, 4.3 * k + 56))) + 'px'; S = canvasCtx(cv); draw(0); }
    setup(); onResize(setup); loop(cv, btn, draw);
  })();
  /* ================= 5. Énergies au cours de la chute libre ================= */
  (function () {
    var root = document.getElementById('lab-energie');
    if (!root) { return; }
    var cv = $(root, 'canvas.scene'), cvG = $(root, 'canvas.graph'), rV = $(root, '[data-p="v0"]'), rA = $(root, '[data-p="al"]'), rE = $(root, '[data-p="e"]'), cbF = $(root, '[data-p="frot"]'), btn = $(root, '[data-act="play"]'), msg = $(root, '.nt-msg');
    var oV = $(root, '.out-v0'), oA = $(root, '.out-al'), oE = $(root, '.out-e'), S, SG, t = 0, M = 0.60, H0 = 2.0, KD = 0.02, XMAX = 16, TMAXS = 8, DT = 0.002, REC = 0.01;
    var CE = '#D97706', CPP = '#2A6BC4', CM = '#E11D48', sim = null;
    /* simulation : position du centre du ballon (z = 0 quand il touche le sol), rebonds de coefficient e, frottement fluide F = KD v² */
    function simuler() {
      var v0 = +rV.value, al = +rA.value * Math.PI / 180, e = +rE.value, fr2 = cbF.checked;
      var x = 0, z = H0, vx = v0 * Math.cos(al), vz = v0 * Math.sin(al), tt = 0, n = 0, roule = false, rebonds = 0, pts = [];
      function rec() { pts.push([tt, x, z, 0.5 * M * (vx * vx + vz * vz), M * G * z]); }
      rec();
      while (tt < TMAXS && x < XMAX) {
        var v = Math.hypot(vx, vz), ax = fr2 ? -KD / M * v * vx : 0, az = roule ? 0 : -G - (fr2 ? KD / M * v * vz : 0);
        var vx0 = vx, vz0 = vz, z0 = z; vx += ax * DT; vz += az * DT; x += 0.5 * (vx0 + vx) * DT; z += 0.5 * (vz0 + vz) * DT; tt += DT;   /* trapèzes : exact à accélération constante */
        if (!roule && z <= 0 && vz < 0) {
          /* rebond : instant exact du contact dans le pas, vitesse verticale inversée et multipliée par e, puis fin du pas */
          var tau = (-vz0 - Math.sqrt(Math.max(0, vz0 * vz0 - 2 * az * z0))) / az, rem = DT - tau, vzr = -e * (vz0 + az * tau);
          rebonds++;
          if (vzr < 0.25) { z = 0; vz = 0; roule = true; } else { z = vzr * rem + 0.5 * az * rem * rem; vz = vzr + az * rem; }
        }   /* rebond : position réfléchie sous le sol, vitesse verticale inversée et multipliée par e */
        /* (rebonds devenus imperceptibles : le ballon roule) */
        if (roule) { z = 0; vz = 0; if (Math.abs(vx) < 0.05) { break; } }
        if (++n % Math.round(REC / DT) === 0) { rec(); }
      }
      rec();
      return { pts: pts, T: tt, Em0: pts[0][3] + pts[0][4], e: e, frot: fr2, rebonds: rebonds };
    }
    function etat(ts) { var i = Math.min(sim.pts.length - 1, Math.round(ts / REC)); return sim.pts[i]; }
    function draw(dt) {
      if (!S) { return; }
      if (!sim) { sim = simuler(); }
      oV.textContent = fr(+rV.value, 1) + ' m\u00b7s\u207b\u00b9'; oA.textContent = Math.round(+rA.value) + '\u00b0'; oE.textContent = fr(+rE.value, 2);
      t += dt * 0.6; var ts = Math.min(t % (sim.T + 1.0), sim.T), q = etat(ts), Em0 = sim.Em0, Em = q[3] + q[4];
      /* ---- scène ---- */
      var c = S.ctx, w = S.w, h = S.h, sw = w < 520 ? w * 0.46 : w * 0.64, k = Math.min((sw - 30) / XMAX, (h - 40) / 8), rb = 8;
      function X(x) { return 20 + x * k; }
      function Y(z) { return h - 18 - rb - z * k; }   /* z est la hauteur du centre au-dessus de sa position « posé au sol » */
      var yS = Y(0) + rb;
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#F1F5F9'; c.fillRect(0, yS, sw, h - yS); c.strokeStyle = '#CBD5E1'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, yS + 0.5); c.lineTo(sw, yS + 0.5); c.stroke();
      c.strokeStyle = 'rgba(42,107,196,.3)'; c.setLineDash([5, 4]); c.lineWidth = 1.5; c.beginPath();
      sim.pts.forEach(function (p, i) { if (i === 0) { c.moveTo(X(p[1]), Y(p[2])); } else { c.lineTo(X(p[1]), Y(p[2])); } });
      c.stroke(); c.setLineDash([]);
      if (X(q[1]) < sw + rb) {
        var bg = c.createRadialGradient(X(q[1]) - 2.5, Y(q[2]) - 2.5, 1, X(q[1]), Y(q[2]), rb); bg.addColorStop(0, '#FDBA74'); bg.addColorStop(1, '#EA580C');
        c.fillStyle = bg; c.beginPath(); c.arc(X(q[1]), Y(q[2]), rb, 0, 2 * Math.PI); c.fill();
      }
      /* barres : valeur initiale de Em en pointillés */
      var bx = sw + (w < 520 ? 14 : 30), bw = (w - bx - 14) / 3 - 8, bb = h - 34, bt = 22;
      function hb(v) { return Math.max(0, v) / Em0 * (bb - bt) * 0.95; }
      [[q[3], CE, 'Ec'], [q[4], CPP, 'Epp'], [Em, CM, 'Em']].forEach(function (b, i) {
        var x = bx + i * (bw + 8), hg = hb(b[0]);
        c.fillStyle = '#E2E8F0'; c.fillRect(x, bt, bw, bb - bt);
        c.fillStyle = b[1]; c.fillRect(x, bb - hg, bw, hg);
        txt(c, b[2], x + bw / 2, bb + 16, b[1], '700 13px system-ui, sans-serif');
        txt(c, Math.round(b[0]) + ' J', x + bw / 2, bb - hg - 6, b[1], '600 11px system-ui, sans-serif');
        if (i === 2 && Em0 - Em > 0.3) { c.strokeStyle = CM; c.setLineDash([4, 3]); c.lineWidth = 1.5; c.strokeRect(x + 0.75, bb - hb(Em0), bw - 1.5, hb(Em0) - hg); c.setLineDash([]); }
      });
      /* ---- graphe en fonction du temps ---- */
      var g = SG.ctx, W = SG.w, HG = SG.h, L = 40, R = W - 12, T = 10, B = HG - 26;
      function GX(s) { return L + s / sim.T * (R - L); }
      function GY(v) { return B - v / (Em0 * 1.08) * (B - T); }
      g.clearRect(0, 0, W, HG);
      g.strokeStyle = col('--line'); g.lineWidth = 1; g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(R, B); g.stroke();
      txt(g, 'temps \u2192', (L + R) / 2, HG - 6, col('--muted'), '11px system-ui, sans-serif');
      g.save(); g.translate(L - 10, (T + B) / 2); g.rotate(-Math.PI / 2); txt(g, 'énergie (J) \u2192', 0, 0, col('--muted'), '11px system-ui, sans-serif'); g.restore();
      g.strokeStyle = 'rgba(225,29,72,.4)'; g.setLineDash([4, 4]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(GX(0), GY(Em0)); g.lineTo(GX(sim.T), GY(Em0)); g.stroke(); g.setLineDash([]);
      [[3, CE], [4, CPP], [-1, CM]].forEach(function (cfg) {
        g.strokeStyle = cfg[1]; g.lineWidth = 2.2; g.beginPath();
        sim.pts.forEach(function (p, i) { var v = cfg[0] < 0 ? p[3] + p[4] : p[cfg[0]]; if (i === 0) { g.moveTo(GX(p[0]), GY(v)); } else { g.lineTo(GX(p[0]), GY(v)); } });
        g.stroke();
      });
      g.strokeStyle = 'rgba(30,41,59,.4)'; g.setLineDash([3, 3]); g.lineWidth = 1; g.beginPath(); g.moveTo(GX(ts), T); g.lineTo(GX(ts), B); g.stroke(); g.setLineDash([]);
      /* commentaire */
      var parfait = sim.e >= 0.999;
      msg.innerHTML = (!sim.frot && parfait) ? 'Sans frottement et avec des rebonds parfaits, aucune énergie n\u2019est dissipée&nbsp;: E<sub>m</sub> reste constante, seuls E<sub>c</sub> et E<sub>pp</sub> s\u2019échangent.'
        : ((sim.frot ? 'Les frottements de l\u2019air dissipent de l\u2019énergie tout au long du mouvement&nbsp;: E<sub>m</sub> diminue continûment. ' : '') +
           (!parfait ? 'À chaque rebond imparfait (e&nbsp;&lt;&nbsp;1), une partie de l\u2019énergie est dissipée (déformation du ballon, échauffement, son)&nbsp;: E<sub>m</sub> diminue par paliers. ' : '') +
           'L\u2019énergie perdue apparaît en pointillés.');
    }
    function refaire() { sim = null; t = 0; draw(0); }
    [rV, rA, rE].forEach(function (r) { r.addEventListener('input', refaire); });
    cbF.addEventListener('change', refaire);
    function setup() { S = canvasCtx(cv); SG = canvasCtx(cvG); draw(0); }
    setup(); onResize(setup); loop(cv, btn, draw);
  })();
  /* ================= 6. Le condensateur plan ================= */
  (function () {
    var root = document.getElementById('lab-condo');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rU = $(root, '[data-p="U"]'), rD = $(root, '[data-p="d"]'), cbI = $(root, '[data-p="inv"]'), oU = $(root, '.out-U'), oD = $(root, '.out-d'), oE = $(root, '.out-E'), S;
    function draw() {
      var U = +rU.value, d = +rD.value / 100, E = U / d, inv = cbI.checked, c = S.ctx, w = S.w, h = S.h;
      oU.textContent = U + ' V'; oD.textContent = fr(d * 100, 1) + ' cm'; oE.innerHTML = Math.round(E).toLocaleString('fr-FR') + ' V\u00b7m<sup>\u22121</sup>';
      c.clearRect(0, 0, w, h);
      var gap = d / 0.10 * (w * 0.55), x1 = w / 2 - gap / 2, x2 = w / 2 + gap / 2, top = 30, bot = h - 30;
      var cl = inv ? '#2A6BC4' : '#E11D48', cr = inv ? '#E11D48' : '#2A6BC4';
      c.fillStyle = cl; c.fillRect(x1 - 12, top, 12, bot - top); c.fillStyle = cr; c.fillRect(x2, top, 12, bot - top);
      var nq = Math.max(2, Math.min(14, Math.round(E / 900)));
      for (var i = 0; i < nq; i++) {
        var y = top + (i + 0.5) / nq * (bot - top);
        c.fillStyle = '#fff'; c.font = '700 13px system-ui, sans-serif'; c.textAlign = 'center';
        c.fillText(inv ? '\u2212' : '+', x1 - 6, y + 4); c.fillText(inv ? '+' : '\u2212', x2 + 6, y + 4);
      }
      var Lr = Math.min(gap * 0.5, 14 + E / 450), dir = inv ? -1 : 1;
      for (var j = 0; j < 6; j++) {
        var yy = top + (j + 0.5) / 6 * (bot - top);
        c.strokeStyle = 'rgba(5,150,105,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x1, yy); c.lineTo(x2, yy); c.stroke();
        for (var m = 0; m < 2; m++) { var xm = x1 + (m + 0.5) / 2 * gap; arrow(c, xm - dir * Lr / 2, yy, xm + dir * Lr / 2, yy, CA, 2.2); }
      }
      vecLabel(c, 'E', w / 2, top + (bot - top) / 12 + 22, CA);
      txt(c, 'champ uniforme entre les plaques', w / 2, h - 8, col('--slate'), '600 11px system-ui, sans-serif');
    }
    [rU, rD].forEach(function (r) { r.addEventListener('input', draw); }); cbI.addEventListener('change', draw);
    function setup() { S = canvasCtx(cv); draw(); }
    setup(); onResize(setup);
  })();
  /* ================= 7. L'imprimante à jet d'encre ================= */
  (function () {
    var root = document.getElementById('lab-jet');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rQ = $(root, '[data-p="q"]'), rE = $(root, '[data-p="E"]'), rV = $(root, '[data-p="v0"]'), btn = $(root, '[data-act="play"]');
    var oQ = $(root, '.out-q'), oE = $(root, '.out-E'), oV = $(root, '.out-v0'), oI = $(root, '.out-hi'), S, t = 0;
    var m = 2e-10, Lm = 0.02, Dm = 0.03;
    function draw(dt) {
      if (!S) { return; }
      var q = -(+rQ.value) * 1e-13, E = +rE.value * 1e5, v0 = +rV.value;
      oQ.innerHTML = q === 0 ? '0 C (goutte non chargée)' : sci(q, 1) + ' C'; oE.innerHTML = sci(E, 1) + ' V\u00b7m<sup>\u22121</sup>'; oV.textContent = v0 + ' m\u00b7s\u207b\u00b9';
      var K = -q * E / m;   /* accélération verticale (vers le haut si q < 0) */
      var tS = Lm / v0, zS = 0.5 * K * tS * tS, tana = K * Lm / (v0 * v0), zI = zS + tana * Dm;
      oI.textContent = fr(zI * 1000, 2) + ' mm';
      var c = S.ctx, w = S.w, h = S.h, k = (w - 80) / 0.055;   /* px par mètre (même échelle sur les deux axes) */
      var xO = 40, yO = h * 0.62;
      function X(x) { return xO + x * k; }
      function Y(z) { return yO - z * k; }
      c.clearRect(0, 0, w, h);
      c.fillStyle = 'rgba(226,232,240,.6)'; c.fillRect(X(0), Y(0.006), Lm * k, 0.012 * k);
      c.fillStyle = '#E11D48'; c.fillRect(X(0), Y(0.006) - 6, Lm * k, 6); c.fillStyle = '#2A6BC4'; c.fillRect(X(0), Y(-0.006), Lm * k, 6);
      txt(c, 'P\u2081', X(Lm) + 14, Y(0.006), '#E11D48', '700 12px system-ui, sans-serif'); txt(c, 'P\u2082', X(Lm) + 14, Y(-0.006) + 10, '#2A6BC4', '700 12px system-ui, sans-serif');
      c.strokeStyle = col('--muted'); c.setLineDash([4, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(0, yO); c.lineTo(w, yO); c.stroke(); c.setLineDash([]);
      c.strokeStyle = col('--ink'); c.lineWidth = 4; c.beginPath(); c.moveTo(X(Lm + Dm), 10); c.lineTo(X(Lm + Dm), h - 10); c.stroke();
      txt(c, 'support', X(Lm + Dm) + 4, 22, col('--ink'), '600 11px system-ui, sans-serif', 'left');
      /* trajectoire : parabole dans le déflecteur, droite ensuite */
      function z(x) { return x <= Lm ? 0.5 * K * Math.pow(x / v0, 2) : zS + tana * (x - Lm); }
      c.strokeStyle = CP; c.lineWidth = 2.2; c.beginPath();
      for (var x = 0; x <= Lm + Dm + 1e-9; x += (Lm + Dm) / 200) { var zz = Math.min(z(x), 0.02); if (x === 0) { c.moveTo(X(x), Y(zz)); } else { c.lineTo(X(x), Y(zz)); } }
      c.stroke();
      /* gouttes : une sur deux est chargée */
      t += dt;
      for (var i = 0; i < 8; i++) {
        var u = ((t * 0.35 + i / 8) % 1), xd = u * (Lm + Dm), charged = i % 2 === 0;
        var zd = charged ? z(xd) : 0;
        if (Math.abs(zd) > 0.02) { continue; }
        c.fillStyle = charged ? CP : 'rgba(100,116,139,.6)'; c.beginPath(); c.arc(X(xd), Y(zd), 4, 0, 2 * Math.PI); c.fill();
      }
      c.fillStyle = col('--ink'); c.beginPath(); c.arc(X(Lm + Dm), Y(Math.min(zI, 0.02)), 4, 0, 2 * Math.PI); c.fill();
      txt(c, 'I', X(Lm + Dm) - 10, Y(Math.min(zI, 0.02)) - 6, col('--ink'), 'italic 700 13px Georgia, serif');
      txt(c, w < 500 ? 'non chargées \u2192 gouttière' : 'gouttes non chargées \u2192 gouttière', X(Lm + Dm) - 8, w < 500 ? Y(-0.006) + 30 : yO + 18, col('--slate'), '600 11px system-ui, sans-serif', 'right');   /* sous les plaques sur téléphone, pour ne rien chevaucher */
      vecLabel(c, 'E', X(Lm * 0.15), Y(0.003) + 6, CA); arrow(c, X(Lm * 0.15) + 14, Y(0.004), X(Lm * 0.15) + 14, Y(-0.003), CA, 2);
    }
    [rQ, rE, rV].forEach(function (r) { r.addEventListener('input', function () { draw(0); }); });
    function setup() { S = canvasCtx(cv); draw(0); }
    setup(); onResize(setup); loop(cv, btn, draw);
  })();
  /* ================= 8. Accélérer un électron ================= */
  (function () {
    var root = document.getElementById('lab-accel');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rU = $(root, 'input[type="range"]'), oU = $(root, '.out-U'), oC = $(root, '.out-vc'), oR = $(root, '.out-vr'), S;
    var e = 1.602e-19, me = 9.109e-31, c0 = 2.998e8, UMAX = 500e3;
    function vc(U) { return Math.sqrt(2 * e * U / me); }
    function vr(U) { var gm = 1 + e * U / (me * c0 * c0); return c0 * Math.sqrt(1 - 1 / (gm * gm)); }
    function draw() {
      var U = +rU.value * 1e3, c = S.ctx, w = S.w, h = S.h, L = 56, R = w - 14, T = 12, B = h - 32;
      oU.textContent = fr(U / 1e3, 1) + ' kV'; oC.innerHTML = sci(vc(U), 2) + ' m\u00b7s\u207b\u00b9 (' + fr(vc(U) / c0, 2) + ' c)'; oR.innerHTML = sci(vr(U), 2) + ' m\u00b7s\u207b\u00b9 (' + fr(vr(U) / c0, 2) + ' c)';
      function X(u) { return L + u / UMAX * (R - L); }
      function Y(v) { return B - v / (1.6 * c0) * (B - T); }
      c.clearRect(0, 0, w, h);
      c.strokeStyle = col('--ink'); c.lineWidth = 1; c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
      c.strokeStyle = col('--muted'); c.setLineDash([5, 4]); c.beginPath(); c.moveTo(L, Y(c0)); c.lineTo(R, Y(c0)); c.stroke(); c.setLineDash([]);
      if (w >= 500) txt(c, 'c (vitesse de la lumière)', L + 8, Y(c0) - 6, col('--slate'), '600 11px system-ui, sans-serif', 'left');   /* à gauche, au-dessus de la ligne : les courbes y sont encore bien plus bas */
      [[0, '0'], [0.5, '0,5 c'], [1, 'c'], [1.5, '1,5 c']].forEach(function (q) { txt(c, q[1], L - 6, Y(q[0] * c0) + 4, col('--muted'), '10px system-ui, sans-serif', 'right'); });
      txt(c, 'vitesse', L + 4, T + 10, col('--muted'), '11px system-ui, sans-serif', 'left');
      (w < 500 ? [0, 250, 500] : [0, 100, 200, 300, 400, 500]).forEach(function (u) { txt(c, u + ' kV', Math.min(X(u * 1e3), R - 12), B + 14, col('--muted'), '10px system-ui, sans-serif'); });   /* moins de graduations sur téléphone */
      txt(c, 'tension accélératrice U', (L + R) / 2, h - 3, col('--muted'), '11px system-ui, sans-serif');
      [[vc, CV, 'mécanique de Newton'], [vr, CP, 'relativité restreinte']].forEach(function (f, i) {
        c.strokeStyle = f[1]; c.lineWidth = 2.4; c.beginPath();
        for (var u = 0; u <= UMAX; u += UMAX / 200) { var v = Math.min(f[0](u), 1.6 * c0); if (u === 0) { c.moveTo(X(u), Y(v)); } else { c.lineTo(X(u), Y(v)); } }
        c.stroke(); if (i) { txt(c, f[2], X(UMAX * 0.75), Y(f[0](UMAX * 0.75)) + 18, f[1], '700 11px system-ui, sans-serif'); } else { txt(c, f[2], R - 4, Y(Math.min(f[0](UMAX), 1.55 * c0)) - 10, f[1], '700 11px system-ui, sans-serif', 'right'); }   /* « Newton » au bout de sa courbe, au-dessus de la ligne c */
        c.fillStyle = f[1]; c.beginPath(); c.arc(X(U), Y(Math.min(f[0](U), 1.6 * c0)), 5, 0, 2 * Math.PI); c.fill();
      });
    }
    rU.addEventListener('input', draw);
    function setup() { S = canvasCtx(cv); draw(); }
    setup(); onResize(setup);
  })();
  /* ================= 9. La pierre dans le puits ================= */
  (function () {
    var root = document.getElementById('lab-puits');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rH = $(root, '[data-p="h"]'), cbF = $(root, '[data-p="frot"]'), cbS = $(root, '[data-p="son"]'), btn = $(root, '[data-act="go"]');
    var oH = $(root, '.out-h'), oT0 = $(root, '.out-t0'), oT = $(root, '.out-t'), oP = $(root, '.out-plouf'), S, obj = 'pierre';
    /* coefficient de frottement quadratique : F = k v² ; OBJ[...] = [masse (kg), k (kg/m)] */
    var OBJ = { pierre: [0.20, 5.9e-4], balle: [0.0027, 3.8e-4] }, CS = 340;
    var st = { t: 0, z: 0, v: 0, phase: 'attente', tf: 0, ts: 0, sp: -1 };   /* sp : temps réel écoulé depuis l'impact (éclaboussure), -1 avant */
    function tFall(h, frot) {   /* durée de chute, avec ou sans frottements (intégration numérique) */
      if (!frot) { return Math.sqrt(2 * h / G); }
      var m = OBJ[obj][0], k = OBJ[obj][1], z = 0, v = 0, t = 0, dt = 1e-3;
      while (z < h) { var a = G - k / m * v * v; v += a * dt; z += v * dt; t += dt; }
      return t;
    }
    function upd() {
      var h = +rH.value, t0 = tFall(h, false), t1 = tFall(h, cbF.checked);
      oH.textContent = h + ' m'; oT0.textContent = fr(t0, 2) + ' s'; oT.textContent = fr(t1, 2) + ' s';
      oP.textContent = fr(t1 + (cbS.checked ? h / CS : 0), 2) + ' s';
    }
    function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function draw() {
      var c = S.ctx, w = S.w, hh = S.h, h = +rH.value, yG = 104, bot = hh - 26, cx = Math.max(130, w * 0.4), ww = 54, wl = cx - ww / 2, wr = cx + ww / 2, rimW = 9, rimH = 14;
      c.clearRect(0, 0, w, hh); c.setLineDash([]); c.lineCap = 'round'; c.lineJoin = 'round';
      /* ciel, sol, herbe */
      var sky = c.createLinearGradient(0, 0, 0, yG); sky.addColorStop(0, '#E0F2FE'); sky.addColorStop(1, '#F8FAFC'); c.fillStyle = sky; c.fillRect(0, 0, w, yG);
      var earth = c.createLinearGradient(0, yG, 0, hh); earth.addColorStop(0, '#D6C7B0'); earth.addColorStop(1, '#B8A68C'); c.fillStyle = earth; c.fillRect(0, yG, w, hh - yG);
      c.fillStyle = '#86C47A'; c.fillRect(0, yG - 4, wl - rimW, 6); c.fillRect(wr + rimW, yG - 4, w - wr - rimW, 6);
      /* conduit du puits : maçonnerie */
      c.fillStyle = '#334155'; c.fillRect(wl, yG, ww, bot - yG);
      var shaft = c.createLinearGradient(wl, 0, wr, 0); shaft.addColorStop(0, 'rgba(15,23,42,.55)'); shaft.addColorStop(0.5, 'rgba(15,23,42,.15)'); shaft.addColorStop(1, 'rgba(15,23,42,.55)'); c.fillStyle = shaft; c.fillRect(wl, yG, ww, bot - yG);
      for (var y = yG, row = 0; y < bot; y += 11, row++) {
        [wl - 9, wr].forEach(function (x0, j) { c.fillStyle = (row + j) % 2 ? '#A8A29E' : '#9CA3AF'; rr(c, x0 + 0.5, y + 0.5, 8, 10, 1.5); c.fill(); });
      }
      /* eau au fond, avec quelques vaguelettes */
      var wat = c.createLinearGradient(0, bot, 0, hh); wat.addColorStop(0, '#38BDF8'); wat.addColorStop(1, '#0369A1'); c.fillStyle = wat; c.fillRect(wl, bot, ww, hh - bot);
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1; for (var q = 0; q < 2; q++) { c.beginPath(); c.moveTo(wl + 8 + q * 22, bot + 6 + q * 5); c.quadraticCurveTo(wl + 16 + q * 22, bot + 3 + q * 5, wl + 24 + q * 22, bot + 6 + q * 5); c.stroke(); }
      /* margelle */
      c.fillStyle = '#A8A29E'; c.strokeStyle = '#78716C'; c.lineWidth = 1;
      [wl - rimW, wr].forEach(function (x0) { rr(c, x0, yG - rimH, rimW, rimH + 2, 2); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x0, yG - rimH / 2); c.lineTo(x0 + rimW, yG - rimH / 2); c.stroke(); });
      /* graduations de profondeur, à droite */
      var stp = h > 60 ? 20 : (h > 25 ? 10 : 5);
      for (var d = 0; d <= h + 1e-9; d += stp) { var yy = yG + d / h * (bot - yG); c.strokeStyle = '#64748B'; c.lineWidth = 1; c.beginPath(); c.moveTo(wr + rimW + 4, yy); c.lineTo(wr + rimW + 11, yy); c.stroke(); txt(c, d + ' m', wr + rimW + 15, yy + 4, '#334155', '10.5px system-ui, sans-serif', 'left'); }
      /* point de départ de la pierre : au-dessus du milieu du puits */
      var handX = cx, handY = yG - rimH - 8;
      /* pierre (ou balle) : elle disparaît dans l'eau à l'impact */
      var y0s = handY + 7, ys = y0s + Math.min(st.z, h) / h * (bot - 6 - y0s);
      if (st.phase === 'chute' || st.phase === 'attente') { c.fillStyle = obj === 'pierre' ? '#D6D3D1' : '#FB923C'; c.strokeStyle = obj === 'pierre' ? '#57534E' : '#C2410C'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(handX, ys, obj === 'pierre' ? 6.5 : 5.5, 5.5, 0, 0, 2 * Math.PI); c.fill(); c.stroke(); }
      /* éclaboussure : des gouttes jaillissent puis retombent ; des ronds s'étalent et s'effacent */
      if (st.sp >= 0 && st.sp < 1.2) {
        var tau = st.sp;
        [[-1, 1.0], [-0.5, 1.35], [0.15, 1.5], [0.6, 1.25], [1, 0.95]].forEach(function (d) {
          var vxs = d[0] * 26, vys = d[1] * 60, xd = handX + vxs * tau, yd = bot - (vys * tau - 0.5 * 260 * tau * tau);
          if (yd < bot) { c.fillStyle = 'rgba(186,230,253,.95)'; c.beginPath(); c.arc(xd, yd, 2.2, 0, 2 * Math.PI); c.fill(); }
        });
        for (var rg = 0; rg < 2; rg++) { var tt = tau - rg * 0.25; if (tt > 0) { var al = Math.max(0, 1 - tt / 0.9); c.strokeStyle = 'rgba(255,255,255,' + (0.85 * al) + ')'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(handX, bot + 3, 4 + 30 * tt, 1.5 + 4 * tt, 0, 0, 2 * Math.PI); c.stroke(); } }
      }
      if (cbS.checked && st.phase === 'son') {
        var zsnd = h - (st.t - st.tf) * CS, ysn = yG + Math.max(0, zsnd) / h * (bot - yG);
        c.strokeStyle = 'rgba(225,29,72,.7)'; c.lineWidth = 2; for (var r = 0; r < 3; r++) { c.beginPath(); c.arc(cx, ysn + r * 6 + 14, 16 - r * 3, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); }
      }
      if (st.phase === 'fini') { txt(c, '« plouf ! »', cx, handY - 22, CF, '700 15px system-ui, sans-serif'); }
      /* chronomètre */
      var cw = 128, cxx = w - cw - 16;
      c.fillStyle = '#0B1220'; rr(c, cxx, 16, cw, 44, 9); c.fill();
      c.fillStyle = '#4ADE80'; c.font = '700 22px ui-monospace, Menlo, monospace'; c.textAlign = 'center'; c.fillText(fr(st.t, 2) + ' s', cxx + cw / 2, 46);
      txt(c, 'chronomètre', cxx + cw / 2, 76, '#475569', '600 11px system-ui, sans-serif');
    }
    function step(dt) {
      if (st.sp >= 0 && st.sp < 1.2) { st.sp += dt; }
      if (st.phase === 'attente' || st.phase === 'fini') { draw(); return; }
      var h = +rH.value, m = OBJ[obj][0], kk = OBJ[obj][1], n = 20;
      for (var i = 0; i < n; i++) {
        var d = dt / n; st.t += d;
        if (st.phase === 'chute') {
          var a = G - (cbF.checked ? kk / m * st.v * st.v : 0); st.v += a * d; st.z += st.v * d;
          if (st.z >= h) { st.z = h; st.tf = st.t; st.sp = 0; st.phase = cbS.checked ? 'son' : 'fini'; if (!cbS.checked) { break; } }
        } else if (st.phase === 'son' && st.t - st.tf >= h / CS) { st.t = st.tf + h / CS; st.phase = 'fini'; break; }
      }
      draw();
    }
    btn.addEventListener('click', function () { st.t = 0; st.z = 0; st.v = 0; st.sp = -1; st.phase = 'chute'; });
    [rH].forEach(function (r) { r.addEventListener('input', function () { st.phase = 'attente'; st.t = 0; st.z = 0; upd(); draw(); }); });
    [cbF, cbS].forEach(function (x) { x.addEventListener('change', function () { st.phase = 'attente'; st.t = 0; st.z = 0; upd(); draw(); }); });
    $$(root, 'input[name="objet"]').forEach(function (x) { x.addEventListener('change', function () { obj = x.value; st.phase = 'attente'; st.t = 0; st.z = 0; upd(); draw(); }); });
    function setup() { S = canvasCtx(cv); upd(); draw(); }
    setup(); onResize(setup);
    var lst = null; (function anim(ts) { var dt = lst === null ? 0 : Math.min(0.05, (ts - lst) / 1000); lst = ts; step(dt); requestAnimationFrame(anim); })(performance.now());
  })();
  /* ================= 10. Énigme : les deux tours ================= */
  (function () {
    var root = document.getElementById('lab-tours');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rA = $(root, '[data-p="ang"]'), rV = $(root, '[data-p="v0"]'), btn = $(root, '[data-act="tir"]'), oA = $(root, '.out-ang'), oV = $(root, '.out-v0'), msg = $(root, '.nt-msg');
    var S, H = 20, D = 16, R = 0.35, TW = 2.2, st = { t: 0, on: false, done: false, res: '' }, SLOW = 0.6;
    var HA = H + 1.0, HB = HA;   /* bouche du canon et main du lanceur : exactement à la même hauteur, au-dessus du sommet des tours */
    function A(t, th, v0) { return [v0 * Math.cos(th) * t, HA + v0 * Math.sin(th) * t - 0.5 * G * t * t]; }
    function Bp(t) { return [D, HB - 0.5 * G * t * t]; }
    function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
    function tour(c, X, Y, k, x0, x1) {   /* tour en pierre crénelée, de x0 à x1 (m), haute de H */
      var L = X(x0), Rr = X(x1), T = Y(H), B = Y(0), wpx = Rr - L;
      var gr = c.createLinearGradient(L, 0, Rr, 0); gr.addColorStop(0, '#9CA3AF'); gr.addColorStop(0.5, '#D1D5DB'); gr.addColorStop(1, '#9CA3AF');
      c.fillStyle = gr; c.fillRect(L, T, wpx, B - T);
      c.strokeStyle = 'rgba(71,85,105,.35)'; c.lineWidth = 1;
      var hb = Math.max(6, k * 0.9);
      for (var y = T + hb, row = 0; y < B; y += hb, row++) { c.beginPath(); c.moveTo(L, y); c.lineTo(Rr, y); c.stroke(); var off = row % 2 ? wpx / 4 : wpx / 2; for (var xx = L + off; xx < Rr; xx += wpx / 2) { c.beginPath(); c.moveTo(xx, y - hb); c.lineTo(xx, y); c.stroke(); } }
      var nm = 3, mw = wpx / (2 * nm - 1);   /* créneaux */
      c.fillStyle = '#9CA3AF'; for (var i = 0; i < nm; i++) { c.fillRect(L + i * 2 * mw, T - mw * 0.9, mw, mw * 0.9); }
      c.strokeStyle = '#6B7280'; c.lineWidth = 1; c.strokeRect(L, T, wpx, B - T);
      c.fillStyle = 'rgba(30,41,59,.55)'; rr(c, L + wpx * 0.35, T + (B - T) * 0.35, wpx * 0.3, Math.max(8, k * 1.4), wpx * 0.15); c.fill();   /* meurtrière */
    }
    function draw() {
      var th = +rA.value * Math.PI / 180, v0 = +rV.value, c = S.ctx, w = S.w, hh = S.h, k = Math.min((w - 60) / (D + 2 * TW + 2), (hh - 50) / (H + 5));
      oA.textContent = (+rA.value > 0 ? '+' : '') + Math.round(+rA.value) + '\u00b0'; oV.textContent = fr(v0, 1) + ' m\u00b7s\u207b\u00b9';
      var x0 = w / 2 - (D / 2) * k;   /* scène centrée sur l'espace entre les tours */
      function X(x) { return x0 + x * k; }
      function Y(z) { return hh - 28 - z * k; }
      c.clearRect(0, 0, w, hh); c.setLineDash([]); c.lineCap = 'round';
      /* décor */
      var sky = c.createLinearGradient(0, 0, 0, Y(0)); sky.addColorStop(0, '#DBEAFE'); sky.addColorStop(1, '#F8FAFC'); c.fillStyle = sky; c.fillRect(0, 0, w, Y(0));
      c.fillStyle = 'rgba(255,255,255,.85)'; [[0.18, 0.18, 1], [0.7, 0.12, 0.8]].forEach(function (n) { var nx = n[0] * w, ny = n[1] * hh, s = 16 * n[2]; c.beginPath(); c.arc(nx, ny, s, 0, 2 * Math.PI); c.arc(nx + s, ny - s * 0.4, s * 0.9, 0, 2 * Math.PI); c.arc(nx + 2 * s, ny, s * 0.8, 0, 2 * Math.PI); c.fill(); });
      c.fillStyle = '#BBDDB0'; c.beginPath(); c.ellipse(w * 0.18, Y(0) + 6, w * 0.3, hh * 0.18, 0, Math.PI, 2 * Math.PI); c.fill();
      c.fillStyle = '#A7D49B'; c.beginPath(); c.ellipse(w * 0.85, Y(0) + 6, w * 0.32, hh * 0.24, 0, Math.PI, 2 * Math.PI); c.fill();
      c.fillStyle = '#86C47A'; c.fillRect(0, Y(0), w, 5); c.fillStyle = '#D6C7B0'; c.fillRect(0, Y(0) + 5, w, hh - Y(0) - 5);
      c.fillStyle = '#5BAE69'; [0.06, 0.12, 0.9, 0.95].forEach(function (f, i) { var bx2 = f * w, rbu = 9 + (i % 2) * 4; c.beginPath(); c.arc(bx2, Y(0) - rbu * 0.6, rbu, Math.PI, 2 * Math.PI); c.arc(bx2 + rbu, Y(0) - rbu * 0.5, rbu * 0.8, Math.PI, 2 * Math.PI); c.fill(); });
      /* tours : la balle lâchée part du bord de la tour de droite */
      tour(c, X, Y, k, -TW, 0); tour(c, X, Y, k, D + R, D + R + TW);
      /* canon sur son affût, au sommet de la tour de gauche : sa bouche est le point de départ du boulet */
      var mx = X(0), my = Y(HA), Lb = 1.5 * k, rw = 0.42 * k, ca = Math.cos(th), sa = Math.sin(th);
      var pvx = mx - Lb * ca, pvy = my + Lb * sa;   /* culasse */
      var wx = pvx + 0.35 * k * ca, wy = Y(H) - rw;   /* roue posée sur la tour */
      c.fillStyle = '#7C4A21'; c.beginPath(); c.moveTo(wx - 0.55 * k, Y(H)); c.lineTo(wx + 0.25 * k, Y(H)); c.lineTo(pvx + 0.6 * k * ca, pvy - 0.6 * k * sa + 0.18 * k); c.lineTo(pvx, pvy + 0.2 * k); c.closePath(); c.fill();   /* affût */
      c.save(); c.translate(pvx, pvy); c.rotate(-th);
      var cg = c.createLinearGradient(0, -0.28 * k, 0, 0.28 * k); cg.addColorStop(0, '#475569'); cg.addColorStop(0.5, '#94A3B8'); cg.addColorStop(1, '#334155');
      c.fillStyle = cg; rr(c, -0.15 * k, -0.27 * k, Lb + 0.15 * k, 0.54 * k, 0.14 * k); c.fill();
      c.fillStyle = '#334155'; c.fillRect(Lb - 0.18 * k, -0.31 * k, 0.18 * k, 0.62 * k); c.restore();
      c.fillStyle = '#5B3A1A'; c.beginPath(); c.arc(wx, wy, rw, 0, 2 * Math.PI); c.fill(); c.fillStyle = '#A16207'; c.beginPath(); c.arc(wx, wy, rw * 0.35, 0, 2 * Math.PI); c.fill();
      /* lanceur au sommet de la tour de droite, bras tendu au-dessus du vide */
      var lx = X(D + 1.0), lf = Y(H), sk = k;
      c.lineCap = 'round'; c.strokeStyle = '#334155'; c.lineWidth = Math.max(2, 0.16 * sk);
      c.beginPath(); c.moveTo(lx - 0.12 * sk, lf); c.lineTo(lx, lf - 0.85 * sk); c.lineTo(lx + 0.12 * sk, lf); c.stroke();
      c.fillStyle = '#E11D48'; rr(c, lx - 0.17 * sk, lf - 1.45 * sk, 0.34 * sk, 0.7 * sk, 0.12 * sk); c.fill();
      c.strokeStyle = '#BE123C'; c.lineWidth = Math.max(2, 0.13 * sk);
      var bx = X(D), by = Y(HB), handOn = st.t === 0 && !st.on && st.res === '';
      c.beginPath(); c.moveTo(lx - 0.05 * sk, lf - 1.32 * sk); c.lineTo(bx + 0.28 * sk, handOn ? by : by - 0.05 * sk); c.stroke();
      c.fillStyle = '#F2C9A5'; c.beginPath(); c.arc(lx, lf - 1.65 * sk, 0.2 * sk, 0, 2 * Math.PI); c.fill();
      c.fillStyle = '#7C4A21'; c.beginPath(); c.arc(lx, lf - 1.69 * sk, 0.21 * sk, Math.PI, 2 * Math.PI); c.fill();
      /* ligne de visée */
      c.strokeStyle = 'rgba(30,41,59,.4)'; c.setLineDash([6, 5]); c.lineWidth = 1.2; c.beginPath(); c.moveTo(X(0), Y(HA)); c.lineTo(X(0) + Math.cos(th) * (D + 2) * k, Y(HA) - Math.sin(th) * (D + 2) * k); c.stroke(); c.setLineDash([]);
      txt(c, 'direction du tir', X(0) + Math.cos(th) * 7 * k, Y(HA) - Math.sin(th) * 7 * k - 12, '#475569', '600 11px system-ui, sans-serif');
      /* positions successives */
      var t = st.t;
      for (var s = 0; s <= t + 1e-9; s += 0.08) {
        var pa = A(s, th, v0), pb = Bp(s);
        if (pa[1] > 0) { c.fillStyle = 'rgba(42,107,196,.35)'; c.beginPath(); c.arc(X(pa[0]), Y(pa[1]), 2.4, 0, 2 * Math.PI); c.fill(); }
        if (pb[1] > 0) { c.fillStyle = 'rgba(225,29,72,.35)'; c.beginPath(); c.arc(X(pb[0]), Y(pb[1]), 2.4, 0, 2 * Math.PI); c.fill(); }
      }
      var a = A(t, th, v0), b = Bp(t), rb = Math.max(4, R * k);
      function balle(x, y, col1, col2) { var g = c.createRadialGradient(x - rb * 0.35, y - rb * 0.35, rb * 0.1, x, y, rb); g.addColorStop(0, col2); g.addColorStop(1, col1); c.fillStyle = g; c.beginPath(); c.arc(x, y, rb, 0, 2 * Math.PI); c.fill(); }
      balle(X(a[0]), Y(Math.max(a[1], R)), '#1D4ED8', '#93C5FD');
      balle(X(b[0]), Y(Math.max(b[1], R)), '#BE123C', '#FDA4AF');
      if (st.res === 'hit') {
        var hx = X(a[0]), hy = Y(a[1]); c.strokeStyle = '#F59E0B'; c.lineWidth = 2;
        for (var i = 0; i < 8; i++) { var an = i * Math.PI / 4; c.beginPath(); c.moveTo(hx + Math.cos(an) * rb * 1.6, hy + Math.sin(an) * rb * 1.6); c.lineTo(hx + Math.cos(an) * rb * 2.6, hy + Math.sin(an) * rb * 2.6); c.stroke(); }
        txt(c, 'Touché !', hx, hy - rb * 3 - 6, '#16A34A', '800 16px system-ui, sans-serif');
      }
    }
    function step(dt) {
      if (st.on) {
        var th = +rA.value * Math.PI / 180, v0 = +rV.value;
        st.t += dt * SLOW;
        var a = A(st.t, th, v0), b = Bp(st.t);
        if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 2 * R && b[1] > 0) { st.on = false; st.res = 'hit'; msg.textContent = 'Touché ! Les deux balles tombent de la même hauteur pendant la même durée : visée vers la cible, la balle tirée la rejoint, quelle que soit sa vitesse (pourvu qu\u2019elle arrive avant le sol).'; }
        else if (a[0] > D + 2 * R || (a[1] <= R && b[1] <= R)) { st.on = false; st.res = 'miss'; msg.textContent = a[0] < D ? 'Raté : la balle tirée touche le sol avant d\u2019atteindre la seconde tour. Tirez plus fort.' : 'Raté ! Essayez une autre direction de tir\u2026'; }
        else if (b[1] <= R && a[0] < D) { st.on = false; st.res = 'miss'; msg.textContent = 'Raté : la balle lâchée a touché le sol avant d\u2019être rejointe. Tirez plus fort.'; }
      }
      draw();
    }
    btn.addEventListener('click', function () { st.t = 0; st.on = true; st.res = ''; msg.textContent = 'Les deux balles partent au même instant\u2026'; });
    [rA, rV].forEach(function (r) { r.addEventListener('input', function () { st.on = false; st.t = 0; st.res = ''; msg.textContent = 'Réglez le tir, puis cliquez sur « Tirer ».'; draw(); }); });
    function setup() { S = canvasCtx(cv); draw(); }
    setup(); onResize(setup);
    var lst = null; (function anim(ts) { var dt = lst === null ? 0 : Math.min(0.05, (ts - lst) / 1000); lst = ts; step(dt); requestAnimationFrame(anim); })(performance.now());
  })();
  /* ================= 11. Mémo : la position est une aire sous la courbe de vitesse ================= */
  (function () {
    var root = document.getElementById('lab-aire');
    if (!root) { return; }
    var cv = $(root, 'canvas'), rV = $(root, '[data-p="v0"]'), rA = $(root, '[data-p="a"]'), rT = $(root, '[data-p="t"]');
    var oV = $(root, '.out-v0'), oA = $(root, '.out-a'), oT = $(root, '.out-t'), oR = $(root, '.out-rect'), oTr = $(root, '.out-tri'), oX = $(root, '.out-x'), S;
    function draw() {
      var v0 = +rV.value, a = +rA.value, t = +rT.value, TM = 5, c = S.ctx, w = S.w, h = S.h, L = 50, Rr = w - 16, T = 14, B = h - 30, VM = 10 + 4 * 5;
      oV.textContent = fr(v0, 1) + ' m\u00b7s\u207b\u00b9'; oA.textContent = fr(a, 1) + ' m\u00b7s\u207b\u00b2'; oT.textContent = fr(t, 1) + ' s';
      function X(s) { return L + s / TM * (Rr - L); }
      function Y(v) { return B - v / VM * (B - T); }
      c.clearRect(0, 0, w, h);
      c.fillStyle = 'rgba(42,107,196,.18)'; c.fillRect(X(0), Y(v0), X(t) - X(0), Y(0) - Y(v0));
      c.fillStyle = 'rgba(5,150,105,.22)'; c.beginPath(); c.moveTo(X(0), Y(v0)); c.lineTo(X(t), Y(v0 + a * t)); c.lineTo(X(t), Y(v0)); c.closePath(); c.fill();
      c.strokeStyle = col('--ink'); c.lineWidth = 1; c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(Rr, B); c.stroke();
      for (var s = 0; s <= TM; s++) { txt(c, s + ' s', X(s), B + 14, col('--muted'), '10px system-ui, sans-serif'); }
      [0, 10, 20, 30].forEach(function (v) { txt(c, v, L - 6, Y(v) + 4, col('--muted'), '10px system-ui, sans-serif', 'right'); });
      txt(c, 'v (m\u00b7s\u207b\u00b9)', L + 6, T + 8, CV, '700 11px system-ui, sans-serif', 'left');
      c.strokeStyle = CV; c.lineWidth = 2.6; c.beginPath(); c.moveTo(X(0), Y(v0)); c.lineTo(X(TM), Y(v0 + a * TM)); c.stroke();
      c.strokeStyle = 'rgba(30,41,59,.5)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(X(t), T); c.lineTo(X(t), B); c.stroke(); c.setLineDash([]);
      if (t > 0.3) {
        txt(c, 'v\u2080 \u00d7 t', (X(0) + X(t)) / 2, (Y(v0) + Y(0)) / 2 + 4, CP, '700 12px system-ui, sans-serif');
        if (a * t > 2) { txt(c, '\u00bd a t\u00b2', X(t) - (X(t) - X(0)) / 3, Y(v0 + a * t / 3) + 4, CA, '700 12px system-ui, sans-serif'); }
      }
      oR.textContent = fr(v0 * t, 1) + ' m'; oTr.textContent = fr(0.5 * a * t * t, 1) + ' m'; oX.textContent = fr(v0 * t + 0.5 * a * t * t, 1) + ' m';
    }
    [rV, rA, rT].forEach(function (r) { r.addEventListener('input', draw); });
    function setup() { S = canvasCtx(cv); draw(); }
    setup(); onResize(setup);
  })();
  /* les liens vers le mémo ouvrent le cadre repliable */
  Array.prototype.forEach.call(document.querySelectorAll('a[href="#memo-primitives"]'), function (l) {
    l.addEventListener('click', function () { var d = document.getElementById('memo-primitives'); if (d) { d.open = true; } });
  });
})();
</script>

<script>
/* ================= Quiz de fin de chapitre (autonome) ================= */
(function () {
  var root = document.getElementById('quiz-final'); if (!root) { return; }
  var Q = [
    [
    "Dans le champ de pesanteur, un système de masse $m$ subit la force…",
    [
    "$\\vec{P} = m\\vec{g}$",
    "$\\vec{P} = \\dfrac{\\vec{g}}{m}$",
    "$\\vec{P} = m\\,g\\,\\vec{v}$",
    "$\\vec{P} = q\\vec{E}$"
    ],
    "C'est le poids, de même direction et de même sens que $\\vec{g}$."
    ],
    [
    "Un système est en chute libre lorsque…",
    [
    "la seule force qu'il subit est son poids",
    "il tombe verticalement",
    "sa vitesse est constante",
    "il n'est soumis à aucune force"
    ],
    "La chute libre n'implique pas un mouvement vertical&nbsp;: un ballon lancé en l'air (frottements négligés) est en chute libre."
    ],
    [
    "En chute libre, le vecteur accélération du centre de masse est…",
    [
    "égal à $\\vec{g}$, quelle que soit la masse",
    "proportionnel à la masse",
    "nul",
    "dirigé selon la vitesse"
    ],
    "Deuxième loi de Newton&nbsp;: $m\\vec{a} = m\\vec{g}$, donc $\\vec{a} = \\vec{g}$."
    ],
    [
    "Pour obtenir les équations horaires de la vitesse à partir de l'accélération, on cherche…",
    [
    "des primitives, en utilisant les conditions initiales",
    "des dérivées",
    "la tangente à la trajectoire",
    "la valeur moyenne de l'accélération"
    ],
    "La vitesse est une primitive de l'accélération&nbsp;; les constantes sont fixées par les conditions initiales."
    ],
    [
    "Un projectile lancé obliquement dans le champ de pesanteur (frottements négligés) a une trajectoire…",
    [
    "parabolique",
    "rectiligne",
    "circulaire",
    "elliptique"
    ],
    "Les équations horaires donnent $z$ fonction du second degré de $x$&nbsp;: une parabole."
    ],
    [
    "Sans frottements, au cours d'un mouvement dans le champ de pesanteur, l'énergie mécanique…",
    [
    "se conserve",
    "augmente",
    "diminue",
    "est toujours nulle"
    ],
    "Seul le poids, force conservative, travaille&nbsp;: $E_\\mathrm{m} = E_\\mathrm{c} + E_\\mathrm{pp}$ est constante."
    ],
    [
    "Entre les armatures d'un condensateur plan, le champ électrique est…",
    [
    "uniforme, perpendiculaire aux armatures, orienté de la plaque positive vers la plaque négative",
    "uniforme, parallèle aux armatures",
    "nul",
    "dirigé de la plaque négative vers la plaque positive"
    ],
    "Le champ $\\vec{E}$ est uniforme entre les armatures, orienté vers la plaque chargée négativement."
    ],
    [
    "Un électron (charge $-e$) placé dans un champ électrique uniforme $\\vec{E}$ subit la force…",
    [
    "$\\vec{F} = -e\\vec{E}$, de sens opposé à $\\vec{E}$",
    "$\\vec{F} = e\\vec{E}$, de même sens que $\\vec{E}$",
    "$\\vec{F} = m\\vec{E}$",
    "aucune force"
    ],
    "$\\vec{F} = q\\vec{E}$ avec $q = -e < 0$&nbsp;: la force est opposée au champ."
    ]
    ];   /* [question, [bonne réponse, autres réponses…], explication] */
  function $(s) { return root.querySelector(s); }
  function melange(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function compose(el) { if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([el]).catch(function () {}); } }   /* formules des questions et des réponses */
  var qEl = $('.nt-ql-q'), bx = $('.nt-ql-btns'), msg = $('.nt-msg'), sc = $('.out-score'), next = $('[data-act="next"]'), prog = $('.nt-prog'), num = $('.nt-qnum');
  var lbl = '<i class="fa-solid fa-forward-step"></i>&nbsp; Question suivante', order = [], k = 0, good = 0, answered = false, fini = false, res = [];
  function bilan(r) { return r === 1 ? 'Parfait&nbsp;: tout est juste&nbsp;!' : (r >= 0.75 ? 'Très bien&nbsp;: relisez seulement les points manqués.' : (r >= 0.5 ? 'C\u2019est un début&nbsp;: reprenez les parties du cours correspondant aux erreurs.' : 'Relisez le cours, puis recommencez le quiz.')); }
  function progres() { prog.innerHTML = order.map(function (_, i) { return '<i class="' + (res[i] === true ? 'ok' : (res[i] === false ? 'ko' : '')) + (i === k && !fini ? ' cur' : '') + '"></i>'; }).join(''); num.textContent = fini ? 'Bilan' : 'Question ' + (k + 1) + ' sur ' + order.length; }
  function show() {
    answered = false; var q = Q[order[k]], idx = melange(q[1].map(function (_, i) { return i; }));
    qEl.innerHTML = q[0]; msg.textContent = ''; msg.className = 'nt-msg'; bx.innerHTML = '';
    idx.forEach(function (i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-btn nt-choix'; b.innerHTML = q[1][i];
      b.addEventListener('click', function () {
        if (answered) { return; } answered = true; var ok = i === 0; res[k] = ok; if (ok) { good++; }
        b.classList.add(ok ? 'nt-choix-ok' : 'nt-choix-ko'); if (!ok) { bx.children[idx.indexOf(0)].classList.add('nt-choix-ok'); }
        msg.className = 'nt-msg nt-fb ' + (ok ? 'ok' : 'ko'); msg.innerHTML = (ok ? '<b>Bravo&nbsp;!</b> ' : '<b>Non.</b> ') + q[2]; compose(msg);
        sc.textContent = good + ' / ' + (k + 1); progres();
      });
      bx.appendChild(b);
    });
    compose(qEl); compose(bx);
    next.innerHTML = k === order.length - 1 ? '<i class="fa-solid fa-flag-checkered"></i>&nbsp; Voir le bilan' : lbl; progres();
  }
  function start() { order = melange(Q.map(function (_, i) { return i; })); k = 0; good = 0; fini = false; res = []; bx.hidden = false; sc.textContent = '0 / 0'; show(); }
  next.addEventListener('click', function () {
    if (fini) { start(); return; }
    if (!answered) { msg.className = 'nt-msg'; msg.textContent = 'Choisissez d\u2019abord une réponse.'; return; }
    k++;
    if (k >= order.length) { fini = true; bx.hidden = true; qEl.innerHTML = '<span class="nt-big-score">' + good + ' / ' + order.length + '</span> ' + bilan(good / order.length); msg.textContent = ''; msg.className = 'nt-msg'; next.innerHTML = '<i class="fa-solid fa-rotate-left"></i>&nbsp; Recommencer'; progres(); return; }
    show();
  });
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
</script>
