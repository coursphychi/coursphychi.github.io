+++
title = "Piles"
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

## Rappels sur l'oxydoréduction {.nt-h2}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Une <span class="imp nt-hole">réaction d'oxydoréduction</span> modélise une transformation mettant en jeu <span class="imp nt-hole">un transfert d'électrons</span> entre deux couples oxydant-réducteur&nbsp;: l'oxydant d'un premier couple oxyde le réducteur d'un deuxième couple.</p>
</div>

<svg class="nt-svg nt-svg-s" viewBox="0 0 520 230" role="img" aria-label="Des électrons passent du réducteur du couple 2 à l'oxydant du couple 1"><text x="300" y="62" font-size="30" text-anchor="middle" fill="#1E293B" font-family="Georgia, 'Times New Roman', serif">(<tspan fill="#E11D48">Ox</tspan><tspan fill="#E11D48" font-size="18" dy="7">1</tspan><tspan dy="-7"> / </tspan><tspan fill="#2A6BC4">Red</tspan><tspan fill="#2A6BC4" font-size="18" dy="7">1</tspan><tspan dy="-7">)</tspan></text><text x="300" y="192" font-size="30" text-anchor="middle" fill="#1E293B" font-family="Georgia, 'Times New Roman', serif">(<tspan fill="#E11D48">Ox</tspan><tspan fill="#E11D48" font-size="18" dy="7">2</tspan><tspan dy="-7"> / </tspan><tspan fill="#2A6BC4">Red</tspan><tspan fill="#2A6BC4" font-size="18" dy="7">2</tspan><tspan dy="-7">)</tspan></text><text x="180" y="48" font-size="14" text-anchor="end" fill="#E11D48" font-weight="700">réduction</text><text x="180" y="66" font-size="13" text-anchor="end" fill="#E11D48">Ox₁ capte des électrons</text><text x="180" y="178" font-size="14" text-anchor="end" fill="#2A6BC4" font-weight="700">oxydation</text><text x="180" y="196" font-size="13" text-anchor="end" fill="#2A6BC4">Red₂ cède des électrons</text><path d="M352,160 Q326.6,98.3 269.8,84.0" fill="none" stroke="#0EA5E9" stroke-width="3"/><polygon points="262.0,82.0 272.9,79.6 270.5,89.3" fill="#0EA5E9"/><circle cx="345" cy="112" r="11" fill="#0EA5E9"/><text x="345" y="117" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">e⁻</text><text x="364" y="117" font-size="14" fill="#0EA5E9" font-weight="700">électrons</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Deux demi-équations électroniques</p>
<p>On peut décomposer cette réaction en deux <span class="imp nt-hole">demi-équations électroniques</span>&nbsp;:</p>
<ul class="nt-facts">
<li>lors d'une <b style="color:#E11D48;">réduction</b>, un oxydant <span class="imp nt-hole">capte</span> des électrons et devient son réducteur conjugué&nbsp;: $\ce{Ox_1 + m e- = Red_1}$&nbsp;;</li>
<li>lors d'une <b style="color:#2A6BC4;">oxydation</b>, un réducteur <span class="imp nt-hole">cède</span> des électrons et devient son oxydant conjugué&nbsp;: $\ce{Red_2 = Ox_2 + n e-}$.</li>
</ul>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>L'équation de la réaction</p>
<p>Il y a forcément autant d'électrons perdus par les uns que d'électrons gagnés par les autres&nbsp;: pour obtenir l'équation de la réaction, on multiplie les demi-équations de façon à <span class="imp nt-hole">équilibrer le nombre d'électrons</span>, qui disparaissent alors du bilan.</p>
<p class="nt-center" style="overflow-x:auto;">$\begin{array}{rcll} \ce{Ox_1} + {\color{#CA8A04}\ce{m e-}} &=& \ce{Red_1} & {\color{#2A6BC4}(\times n)} \\ \ce{Red_2} &=& \ce{Ox_2} + {\color{#2A6BC4}\ce{n e-}} & {\color{#CA8A04}(\times m)} \\ \hline \ce{n Ox_1 + m Red_2} &\longrightarrow& \ce{n Red_1 + m Ox_2} & \end{array}$</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: écrire une demi-équation électronique (en milieu acide)</p>
<ol class="nt-steps">
<li><p>Écrire l'oxydant et le réducteur de part et d'autre du signe «&nbsp;=&nbsp;».</p></li>
<li><p>Équilibrer les éléments autres que O et H.</p></li>
<li><p>Équilibrer l'élément oxygène avec des molécules d'eau $\ce{H2O}$.</p></li>
<li><p>Équilibrer l'élément hydrogène avec des ions $\ce{H+}$.</p></li>
<li><p>Équilibrer les charges avec des électrons $\ce{e-}$, du côté de l'oxydant.</p></li>
</ol>
</div>

### Établir une équation d'oxydoréduction {.nt-h3}

<p class="nt-lead">Cinq exercices, de difficulté croissante.</p>

<div class="nt-b nt-ask">
<p class="nt-tag">🐣&nbsp; Exercice 1</p>
<p>Réaction d'oxydoréduction entre l'ion fer II et l'ion cuivre II. Les couples sont $\ce{(Fe^{3+}(aq) / Fe^{2+}(aq))}$ et $\ce{(Cu^{2+}(aq) / Cu(s))}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p class="nt-center">$\begin{array}{rcll} \mathrm{Cu^{2+}} + \ce{2 e-} &=& \ce{Cu} & (\times 1) \\ \mathrm{Fe^{2+}} &=& \mathrm{Fe^{3+}} + \ce{e-} & (\times 2) \\ \hline \ce{Cu^{2+} + 2 Fe^{2+}} &\longrightarrow& \ce{Cu + 2 Fe^{3+}} & \end{array}$</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag">🐥&nbsp; Exercice 2</p>
<p>Réaction d'oxydoréduction entre l'aluminium et le diiode. Les couples sont $\ce{(Al^{3+}(aq) / Al(s))}$ et $\ce{(I2(aq) / I-(aq))}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p class="nt-center">$\begin{array}{rcll} \ce{Al} &=& \mathrm{Al^{3+}} + \ce{3 e-} & (\times 2) \\ \ce{I2} + \ce{2 e-} &=& \ce{2 I-} & (\times 3) \\ \hline \ce{2 Al + 3 I2} &\longrightarrow& \ce{2 Al^{3+} + 6 I-} & \end{array}$</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag">🐥&nbsp; Exercice 3</p>
<p>Réaction d'oxydoréduction entre le dioxygène et le zinc. Les couples sont $\ce{(O2(aq) / H2O(\ell))}$ et $\ce{(Zn^{2+}(aq) / Zn(s))}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p class="nt-center">$\begin{array}{rcll} \ce{O2} + \ce{4 H+} + \ce{4 e-} &=& \ce{2 H2O} & (\times 1) \\ \ce{Zn} &=& \mathrm{Zn^{2+}} + \ce{2 e-} & (\times 2) \\ \hline \ce{O2 + 4 H+ + 2 Zn} &\longrightarrow& \ce{2 H2O + 2 Zn^{2+}} & \end{array}$</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag">🐓&nbsp; Exercice 4</p>
<p>Réaction d'oxydoréduction entre le dioxyde de soufre et l'ion permanganate. Les couples sont $\ce{(SO4^{2-}(aq) / SO2(aq))}$ et $\ce{(MnO4-(aq) / Mn^{2+}(aq))}$. Pensez à simplifier à la fin.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p class="nt-center">$\begin{array}{rcll} \ce{MnO4-} + \ce{8 H+} + \ce{5 e-} &=& \mathrm{Mn^{2+}} + \ce{4 H2O} & (\times 2) \\ \ce{SO2} + \ce{2 H2O} &=& \ce{SO4^{2-}} + \ce{4 H+} + \ce{2 e-} & (\times 5) \\ \hline \ce{2 MnO4- + 16 H+ + 5 SO2 + 10 H2O} &\longrightarrow& \ce{2 Mn^{2+} + 8 H2O + 5 SO4^{2-} + 20 H+} & \end{array}$</p>
<p>On simplifie les molécules d'eau et les ions $\ce{H+}$ présents des deux côtés&nbsp;:</p>
<p class="nt-center">$\ce{2 MnO4- + 5 SO2 + 2 H2O -> 2 Mn^{2+} + 5 SO4^{2-} + 4 H+}$</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag">🦚&nbsp; Exercice 5</p>
<p>Réaction d'oxydoréduction entre l'éthanol et les ions dichromate. Les couples sont $\ce{(Cr2O7^{2-}(aq) / Cr^{3+}(aq))}$ et $\ce{(CH3COOH(\ell) / CH3CH2OH(\ell))}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p class="nt-center">$\begin{array}{rcll} \ce{Cr2O7^{2-}} + \ce{14 H+} + \ce{6 e-} &=& \ce{2 Cr^{3+}} + \ce{7 H2O} & (\times 2) \\ \ce{CH3CH2OH} + \ce{H2O} &=& \ce{CH3COOH} + \ce{4 H+} + \ce{4 e-} & (\times 3) \\ \hline \ce{2 Cr2O7^{2-} + 28 H+ + 3 CH3CH2OH + 3 H2O} &\longrightarrow& \ce{4 Cr^{3+} + 14 H2O + 3 CH3COOH + 12 H+} & \end{array}$</p>
<p>Après simplification&nbsp;:</p>
<p class="nt-center">$\ce{2 Cr2O7^{2-} + 3 CH3CH2OH + 16 H+ -> 4 Cr^{3+} + 3 CH3COOH + 11 H2O}$</p>
<p class="nt-note">C'est le principe des anciens éthylotests chimiques&nbsp;: les cristaux orange de dichromate virent au vert (couleur des ions $\mathrm{Cr^{3+}}$) en présence d'éthanol.</p>
</div>
</details>

## Oxydants et réducteurs usuels {.nt-h2}

<div class="nt-grid">
<div class="nt-b nt-def" style="margin:0; --c:#E11D48;">
<p class="nt-tag"><i class="fa-solid fa-fire"></i>Quelques oxydants</p>
<ul class="nt-facts">
<li>le <b>dioxygène</b> $\ce{O2(g)}$, dans la respiration et les piles à combustible&nbsp;;</li>
<li>le <b>dioxygène dissous</b> $\ce{O2(aq)}$, responsable de la corrosion&nbsp;;</li>
<li>l'<b>ion hypochlorite</b> $\ce{ClO-}$, dans l'eau de Javel&nbsp;;</li>
<li>le <b>dichlore</b> $\ce{Cl2}$, pour produire l'acide chlorhydrique (et, tristement, utilisé comme arme chimique dès la Première Guerre mondiale).</li>
</ul>
</div>
<div class="nt-b nt-def" style="margin:0;">
<p class="nt-tag"><i class="fa-solid fa-bolt"></i>Quelques réducteurs</p>
<ul class="nt-facts">
<li>le <b>dihydrogène</b> $\ce{H2(g)}$, dans les piles à hydrogène et la production d'acide chlorhydrique&nbsp;;</li>
<li>le <b>glucose</b>, réducteur dans la respiration aérobie&nbsp;;</li>
<li>l'<b>acide ascorbique</b> (vitamine C), antioxydant dans l'alimentation&nbsp;;</li>
<li>les <b>métaux</b>, en particulier ceux du bloc s.</li>
</ul>
</div>
</div>

<svg class="nt-svg" viewBox="0 0 720 350" role="img" aria-label="Corrosion du fer sous une goutte d'eau : au centre, moins oxygéné, le fer est oxydé (site anodique) ; sur les bords, bien oxygénés, le dioxygène est réduit (sites cathodiques) ; les électrons circulent dans le métal du centre vers les bords ; la rouille se forme entre les deux"><defs><linearGradient id="gDrop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DBEAFE"/><stop offset="1" stop-color="#93C5FD"/></linearGradient><linearGradient id="gFe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2E8F0"/><stop offset="1" stop-color="#94A3B8"/></linearGradient></defs><rect x="20" y="210" width="680" height="80" rx="4" fill="url(#gFe)"/><text x="36" y="280" font-size="14" fill="#334155" font-weight="700">fer</text><path d="M70,210 C130,62 590,62 650,210 Z" fill="url(#gDrop)" stroke="#60A5FA" stroke-width="1.5"/><text x="360" y="58" font-size="14" text-anchor="middle" fill="#1D4ED8" font-weight="700">goutte d'eau</text><path d="M335,210 C340,232 380,232 385,210 Z" fill="#F8FAFC" stroke="#94A3B8"/><ellipse cx="250" cy="206" rx="34" ry="11" fill="#B45309"/><ellipse cx="470" cy="206" rx="34" ry="11" fill="#B45309"/><text x="250" y="186" font-size="12" text-anchor="middle" fill="#92400E" font-weight="700">rouille</text><text x="470" y="186" font-size="12" text-anchor="middle" fill="#92400E" font-weight="700">rouille</text><path d="M360,222 Q360.0,181.0 360.0,148.0" fill="none" stroke="#2A6BC4" stroke-width="2.4"/><polygon points="360.0,140.0 365.0,150.0 355.0,150.0" fill="#2A6BC4"/><text x="372" y="146" font-size="14" fill="#2A6BC4" font-weight="700">Fe²⁺</text><text x="360" y="252" font-size="13" text-anchor="middle" fill="#2A6BC4" font-weight="700">site anodique</text><path d="M100,120 Q107.4,168.0 134.6,198.1" fill="none" stroke="#E11D48" stroke-width="2.2"/><polygon points="140.0,204.0 129.6,200.0 137.0,193.2" fill="#E11D48"/><text x="90" y="114" font-size="13" text-anchor="middle" fill="#E11D48" font-weight="700">O₂</text><path d="M620,120 Q612.6,168.0 585.4,198.1" fill="none" stroke="#E11D48" stroke-width="2.2"/><polygon points="580.0,204.0 583.0,193.2 590.4,200.0" fill="#E11D48"/><text x="630" y="114" font-size="13" text-anchor="middle" fill="#E11D48" font-weight="700">O₂</text><path d="M152,204 Q163.4,175.5 183.1,164.0" fill="none" stroke="#E11D48" stroke-width="2.2"/><polygon points="190.0,160.0 183.9,169.4 178.8,160.7" fill="#E11D48"/><text x="196" y="156" font-size="13" fill="#E11D48" font-weight="700">HO⁻</text><path d="M568,204 Q556.6,175.5 536.9,164.0" fill="none" stroke="#E11D48" stroke-width="2.2"/><polygon points="530.0,160.0 541.2,160.7 536.1,169.4" fill="#E11D48"/><text x="524" y="156" font-size="13" text-anchor="end" fill="#E11D48" font-weight="700">HO⁻</text><text x="140" y="252" font-size="13" text-anchor="middle" fill="#E11D48" font-weight="700">site cathodique</text><text x="580" y="252" font-size="13" text-anchor="middle" fill="#E11D48" font-weight="700">site cathodique</text><path d="M338,270 Q249.0,262.0 168.0,269.3" fill="none" stroke="#0EA5E9" stroke-width="2.4"/><polygon points="160.0,270.0 169.5,264.1 170.4,274.1" fill="#0EA5E9"/><path d="M382,270 Q471.0,262.0 552.0,269.3" fill="none" stroke="#0EA5E9" stroke-width="2.4"/><polygon points="560.0,270.0 549.6,274.1 550.5,264.1" fill="#0EA5E9"/><circle cx="250" cy="274" r="9" fill="#0EA5E9"/><text x="250" y="278" font-size="10" text-anchor="middle" fill="#fff" font-weight="700">e⁻</text><circle cx="470" cy="274" r="9" fill="#0EA5E9"/><text x="470" y="278" font-size="10" text-anchor="middle" fill="#fff" font-weight="700">e⁻</text><text x="360" y="318" font-size="13" text-anchor="middle" fill="#2A6BC4" font-weight="700">oxydation (site anodique) : Fe(s) = Fe²⁺(aq) + 2 e⁻</text><text x="360" y="340" font-size="13" text-anchor="middle" fill="#E11D48" font-weight="700">réduction (sites cathodiques) : O₂(aq) + 2 H₂O(ℓ) + 4 e⁻ = 4 HO⁻(aq)</text></svg>

<p class="nt-cap">La corrosion du fer est une pile en miniature&nbsp;: sous la goutte, le fer est oxydé au centre (site anodique)&nbsp;; les électrons traversent le métal jusqu'aux bords de la goutte, où le dioxygène dissous est réduit (sites cathodiques). La rouille se forme entre les deux, là où les ions fer rencontrent les ions hydroxyde.</p>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Site anodique&nbsp;? Site cathodique&nbsp;? Rouille&nbsp;?</span></summary>
<div class="nt-d-body">
<p><b>L'aération différentielle.</b> Toute la plaque est du même fer&nbsp;: pourquoi s'oxyde-t-il au centre et pas sur les bords&nbsp;? Parce que le dioxygène dissous vient de l'air, à travers la surface de la goutte. Près des bords, la couche d'eau est mince&nbsp;: le dioxygène arrive vite jusqu'au métal, qui devient le siège de sa réduction (site cathodique). Au centre, l'eau est plus épaisse&nbsp;: le dioxygène, consommé en chemin, y arrive mal, et c'est là que le fer s'oxyde (site anodique). On peut le vérifier avec l'expérience de la goutte d'Evans&nbsp;: en ajoutant à l'eau salée deux indicateurs, l'un qui bleuit en présence d'ions $\mathrm{Fe^{2+}}$ (le ferricyanure de potassium) et l'autre qui rosit en milieu basique (la phénolphtaléine), le centre de la goutte devient bleu et son pourtour rose.</p>
<p>D'autres hétérogénéités jouent le même rôle&nbsp;: impuretés, zones déformées ou soudées, contact avec un autre métal… Dans tous les cas, deux zones du métal qui ne sont pas dans les mêmes conditions forment une pile, et c'est toujours la zone anodique qui est rongée.</p>
<p><b>La formation de la rouille.</b> En milieu neutre, les ions formés aux deux types de sites se rencontrent et précipitent, puis l'hydroxyde de fer II est oxydé à son tour par le dioxygène&nbsp;:</p>
<p class="nt-center">$\ce{Fe -> Fe^2+ + 2 e-}$ (site anodique) $\qquad \ce{O2 + 2 H2O + 4 e- -> 4 HO-}$ (sites cathodiques)</p>
<p class="nt-center">$\ce{Fe^2+ + 2 HO- -> Fe(OH)2} \qquad \ce{4 Fe(OH)2 + O2 -> 4 FeO(OH) + 2 H2O}$</p>
<p>Le bilan global s'écrit $\ce{4 Fe + 3 O2 + 2 H2O -> 4 FeO(OH)}$&nbsp;: la rouille est un mélange d'oxydes et d'hydroxydes de fer III, souvent noté $\ce{Fe2O3 . $n$ H2O}$. Contrairement à la patine du cuivre ou à la couche d'alumine de l'aluminium, elle est poreuse et friable&nbsp;: elle ne protège pas le métal, et la corrosion continue en profondeur. De plus, elle occupe un volume plusieurs fois supérieur à celui du fer consommé&nbsp;: elle fait gonfler et éclater ce qui l'entoure (béton armé, peinture, assemblages).</p>
<p><b>Un enjeu économique majeur.</b> La production mondiale d'acier atteint environ 1,9 milliard de tonnes par an, et l'acier est partout&nbsp;: bâtiments, ponts, navires, voitures, canalisations… L'étude IMPACT de l'association internationale des ingénieurs en corrosion (NACE, 2016) estime le coût mondial de la corrosion à 2&nbsp;500 milliards de dollars par an, soit environ 3,4&nbsp;% du produit intérieur brut mondial. La même étude estime qu'appliquer les bonnes pratiques de protection (peintures, galvanisation, protection cathodique, choix des matériaux) permettrait d'en économiser 15 à 35&nbsp;%.</p>
</div>
</details>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Les métaux du bloc s, de bons réducteurs</p>
<p>Les métaux du <span class="imp nt-hole">bloc s</span> du tableau périodique (lithium, sodium, magnésium…) n'ont qu'un ou deux électrons de valence, dont ils «&nbsp;se débarrassent&nbsp;» facilement&nbsp;: ils ont un caractère <span class="imp nt-hole">fortement réducteur</span>.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 780 260" role="img" aria-label="Tableau périodique simplifié : le bloc s, deux premières colonnes, contient les métaux alcalins et alcalino-terreux, fortement réducteurs"><rect x="30" y="20" width="38" height="28" rx="3" fill="#F1F5F9" stroke="#CA8A04"/><text x="49.0" y="40" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">H</text><rect x="710" y="20" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="729.0" y="40" font-size="12" text-anchor="middle" fill="#64748B">He</text><rect x="30" y="50" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="49.0" y="70" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Li</text><rect x="70" y="50" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="89.0" y="70" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Be</text><rect x="510" y="50" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="529.0" y="70" font-size="12" text-anchor="middle" fill="#64748B">B</text><rect x="550" y="50" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="569.0" y="70" font-size="12" text-anchor="middle" fill="#64748B">C</text><rect x="590" y="50" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="609.0" y="70" font-size="12" text-anchor="middle" fill="#64748B">N</text><rect x="630" y="50" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="649.0" y="70" font-size="12" text-anchor="middle" fill="#64748B">O</text><rect x="670" y="50" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="689.0" y="70" font-size="12" text-anchor="middle" fill="#64748B">F</text><rect x="710" y="50" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="729.0" y="70" font-size="12" text-anchor="middle" fill="#64748B">Ne</text><rect x="30" y="80" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="49.0" y="100" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Na</text><rect x="70" y="80" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="89.0" y="100" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Mg</text><rect x="510" y="80" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="529.0" y="100" font-size="12" text-anchor="middle" fill="#64748B">Al</text><rect x="550" y="80" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="569.0" y="100" font-size="12" text-anchor="middle" fill="#64748B">Si</text><rect x="590" y="80" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="609.0" y="100" font-size="12" text-anchor="middle" fill="#64748B">P</text><rect x="630" y="80" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="649.0" y="100" font-size="12" text-anchor="middle" fill="#64748B">S</text><rect x="670" y="80" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="689.0" y="100" font-size="12" text-anchor="middle" fill="#64748B">Cl</text><rect x="710" y="80" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="729.0" y="100" font-size="12" text-anchor="middle" fill="#64748B">Ar</text><rect x="30" y="110" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="49.0" y="130" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">K</text><rect x="70" y="110" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="89.0" y="130" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Ca</text><rect x="110" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="150" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="190" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="230" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="270" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="310" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="350" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="390" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="430" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="470" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="510" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="550" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="590" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="630" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="670" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="710" y="110" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="30" y="140" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="49.0" y="160" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Rb</text><rect x="70" y="140" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="89.0" y="160" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Sr</text><rect x="110" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="150" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="190" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="230" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="270" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="310" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="350" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="390" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="430" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="470" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="510" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="550" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="590" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="630" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="670" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="710" y="140" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="30" y="170" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="49.0" y="190" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Cs</text><rect x="70" y="170" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="89.0" y="190" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Ba</text><rect x="110" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="150" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="190" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="230" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="270" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="310" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="350" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="390" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="430" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="470" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="510" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="550" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="590" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="630" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="670" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="710" y="170" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="30" y="200" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="49.0" y="220" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Fr</text><rect x="70" y="200" width="38" height="28" rx="3" fill="#FDE68A" stroke="#CA8A04"/><text x="89.0" y="220" font-size="13" text-anchor="middle" fill="#1E293B" font-weight="700">Ra</text><rect x="110" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="150" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="190" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="230" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="270" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="310" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="350" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="390" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="430" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="470" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="510" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="550" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="590" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="630" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="670" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><rect x="710" y="200" width="38" height="28" rx="3" fill="#E2E8F0"/><text x="70" y="252" font-size="13" text-anchor="middle" fill="#CA8A04" font-weight="700">bloc s</text><text x="310" y="252" font-size="13" text-anchor="middle" fill="#64748B" font-weight="700">bloc d</text><text x="630" y="252" font-size="13" text-anchor="middle" fill="#64748B" font-weight="700">bloc p</text></svg>

<p class="nt-lead">C'est la raison pour laquelle on les retrouve au cœur de nombreuses piles et batteries récentes&nbsp;: piles au lithium, accumulateurs lithium-ion, et, en développement, sodium-ion ou magnésium-soufre.</p>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarques</p>
<ul class="nt-facts">
<li>Malgré son nom, la pile alcaline n'utilise pas de métal alcalin&nbsp;: son réducteur est le zinc. Elle doit son nom à son électrolyte, l'hydroxyde de potassium, qui est basique («&nbsp;alcalin&nbsp;»).</li>
<li>Les métaux alcalins sont même capables de réduire l'eau, par exemple $\ce{2 Na + 2 H2O -> 2 Na+ + 2 HO- + H2}$&nbsp;: le dihydrogène formé peut s'enflammer au contact de l'air.<br>
<a href="https://www.youtube.com/shorts/yGDkiUAwxRs" target="_blank" rel="noopener"><b>Cette vidéo</b></a> par exemple, montre ce qui se passe lorsqu'on jette dans l'eau du lithium métallique (récupéré dans une pile) 😱</li>
</ul>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Deux vidéos sur l'électrolyse de l'eau et la pile à hydrogène</span></summary>
<div class="nt-d-body">
<ul class="nt-facts">
<li><a href="https://www.youtube.com/watch?v=AFZZoMc8PjU" target="_blank" rel="noopener">Une vidéo générale pour présenter le principe</a>&nbsp;;</li>
<li><a href="https://www.youtube.com/watch?v=qdGrzroYcIk" target="_blank" rel="noopener">Une vidéo où on détaille diverses notions et où on donne la recette d'une pile à hydrogène maison</a>&nbsp;;</li>
</ul>
</div>
</details>

## Principe de fonctionnement {.nt-h2}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Le principe d'une pile</p>
<p>Lorsqu'un oxydant est en contact avec un réducteur, une transformation spontanée peut avoir lieu&nbsp;: c'est une réaction d'oxydoréduction, un transfert d'électrons <span class="imp nt-hole">du réducteur vers l'oxydant</span>.</p>
<p>Séparer les réactifs et les relier par un conducteur permet d'<span class="imp nt-hole">externaliser le transfert d'électrons</span>&nbsp;: c'est le principe d'une <span class="imp">pile</span>.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Deux demi-piles</p>
<p>Une pile est constituée de deux <span class="imp nt-hole">demi-piles</span>. Chaque demi-pile abrite les deux membres d'un couple oxydant-réducteur&nbsp;: $(\mathrm{Ox_1}/\mathrm{Red_1})$ dans la demi-pile 1, $(\mathrm{Ox_2}/\mathrm{Red_2})$ dans la demi-pile 2. Chaque demi-pile est le siège d'une des deux demi-équations électroniques.</p>
<p>Chaque demi-pile a besoin de deux ingrédients supplémentaires&nbsp;:</p>
<ul class="nt-facts">
<li>une <span class="imp nt-hole">électrode</span>, faite d'un matériau conducteur solide, qui sert d'interface avec le circuit extérieur&nbsp;;</li>
<li>un <span class="imp nt-hole">électrolyte</span>, milieu conducteur par <span class="imp nt-hole">déplacement d'ions</span>.</li>
</ul>
<p class="nt-note">L'électrode peut être directement l'oxydant ou le réducteur, s'il est métallique, ou un conducteur inerte, comme du graphite ou du platine.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Anode et cathode</p>
<p>Supposons que la réaction spontanée ait lieu entre $\mathrm{Ox_1}$ et $\mathrm{Red_2}$.</p>
<ul class="nt-facts">
<li>La demi-pile 2 est le siège de l'<b style="color:#2A6BC4;"><u>o</u>xydation</b>&nbsp;: elle <span class="imp nt-hole">fournit</span> les électrons. Son électrode, appelée <b style="color:#2A6BC4;"><u>a</u>node</b>, est le pôle <span class="imp nt-hole">négatif</span> de la pile.</li>
<li>La demi-pile 1 est le siège de la <b style="color:#E11D48;"><u>r</u>éduction</b>&nbsp;: elle <span class="imp nt-hole">capte</span> les électrons. Son électrode, appelée <b style="color:#E11D48;"><u>c</u>athode</b>, est le pôle <span class="imp nt-hole">positif</span> de la pile.</li>
</ul>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>Les noms anode et cathode ne sont pas liés à la polarité&nbsp;: dans un électrolyseur, que l'on étudiera plus tard, les polarités sont inversées (l'anode est le pôle $\oplus$, la cathode le pôle $\ominus$). Mais les noms sont liés à la réaction&nbsp;:</p>
<ul class="nt-facts">
<li>l'<b style="color:#2A6BC4;"><u>a</u>node</b> est toujours le siège de l'<b style="color:#2A6BC4;"><u>o</u>xydation</b> (deux voyelles)&nbsp;;</li>
<li>la <b style="color:#E11D48;"><u>c</u>athode</b> est toujours le siège de la <b style="color:#E11D48;"><u>r</u>éduction</b> (deux consonnes).</li>
</ul>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>La jonction électrolytique</p>
<p>Il ne reste plus qu'à connecter les deux électrodes au circuit électrique à alimenter. Mais pour que le courant circule, il faut assurer un contact électrique entre les deux demi-piles grâce à une <span class="imp nt-hole">jonction électrolytique</span>&nbsp;: <span class="imp nt-hole">pont salin</span>, membrane, vase poreux…</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Rôle du pont salin</p>
<p>Le pont salin <span class="imp nt-hole">ferme le circuit</span> et <span class="imp nt-hole">maintient la neutralité électrique</span> des solutions.</p>
<p>Lorsque la réaction se produit, des électrons circulent dans le circuit extérieur, ce qui crée un déséquilibre de charges dans les solutions des deux demi-piles. Le pont salin permet alors le déplacement d'ions (<b>anions vers l'anode</b> et <b>cations vers la cathode</b>) pour compenser ce déséquilibre.</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>Que se passerait-il sans le pont salin&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la réponse</span></summary>
<div class="nt-d-body">
<p>Le déséquilibre de charges créerait un champ électrique qui finirait par stopper le flux d'électrons&nbsp;: c'est la polarisation des demi-piles. C'est finalement ce qui se passe pour tout générateur branché sur un circuit ouvert.</p>
<p>L'intérêt du pont salin est d'assurer cette jonction <b>sans mélanger</b> les deux solutions&nbsp;: sinon, on irait à l'encontre du principe même de la pile, qui est de séparer l'oxydation et la réduction pour externaliser le transfert d'électrons.</p>
</div>
</details>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Et pourtant… une pile sans pont salin</span></summary>
<div class="nt-d-body">
<p>La pile Callaud (ou «&nbsp;<i>gravity cell</i>&nbsp;» aux États-Unis) a été très utilisée à partir des années 1860, notamment pour alimenter les télégraphes. Comme la pile Daniell, elle contient deux électrolytes, mais <b>sans séparation</b>&nbsp;: la solution de sulfate de cuivre, plus dense, reste au fond, autour de l'électrode de cuivre, et la solution de sulfate de zinc, plus légère, flotte au-dessus, autour de l'électrode de zinc.</p>
<svg class="nt-svg nt-svg-s" viewBox="0 0 480 360" role="img" aria-label="Pile Callaud : une électrode de cuivre au fond, dans une solution dense de sulfate de cuivre, et une électrode de zinc en haut, dans une solution plus légère de sulfate de zinc, sans séparation"><path d="M90,70 L90,330 Q90,340 100,340 L320,340 Q330,340 330,330 L330,70" fill="none" stroke="#64748B" stroke-width="3"/><rect x="92" y="215" width="236" height="123" fill="#60A5FA" opacity=".65"/><rect x="92" y="95" width="236" height="120" fill="#E0F2FE" opacity=".9"/><line x1="92" y1="215" x2="328" y2="215" stroke="#3B82F6" stroke-dasharray="6 4"/><rect x="130" y="305" width="160" height="16" rx="3" fill="#C2410C"/><polyline points="140,305 110,290 110,40" fill="none" stroke="#C2410C" stroke-width="3"/><rect x="214" y="40" width="0" height="0"/><path d="M140,120 L280,120 L270,150 L250,135 L230,155 L210,135 L190,155 L170,135 L150,150 Z" fill="#94A3B8" stroke="#475569"/><line x1="280" y1="120" x2="280" y2="40" stroke="#475569" stroke-width="3"/><text x="345" y="140" font-size="13" fill="#0369A1" font-weight="700">ZnSO₄ (léger)</text><text x="345" y="280" font-size="13" fill="#1D4ED8" font-weight="700">CuSO₄ (dense)</text><text x="60" y="140" font-size="13" text-anchor="end" fill="#475569" font-weight="700">zinc</text><line x1="64" y1="136" x2="140" y2="134" stroke="#475569"/><text x="60" y="318" font-size="13" text-anchor="end" fill="#C2410C" font-weight="700">cuivre</text><line x1="64" y1="314" x2="130" y2="313" stroke="#C2410C"/><text x="280" y="32" font-size="15" text-anchor="middle" fill="#2A6BC4" font-weight="700">⊖</text><text x="110" y="32" font-size="15" text-anchor="middle" fill="#E11D48" font-weight="700">⊕</text></svg>
<p>Il y a malgré tout un léger mélange des solutions (c'est aussi le cas avec un pont salin)&nbsp;; mais tant que les concentrations restent très différentes dans les deux zones, la réaction est maintenue. La pile devait rester immobile et débiter de façon quasi continue, et il fallait ajouter périodiquement des cristaux de sulfate de cuivre, car l'électrolyte s'appauvrissait.</p>
<p><a href="https://www.youtube.com/watch?v=TQ1BN93FoDs" target="_blank" rel="noopener">Voir une pile de ce type en fonctionnement</a>.</p>
</div>
</details>

## Déplacement des charges {.nt-h2}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À savoir indiquer sur le schéma d'une pile</p>
<ul class="nt-facts">
<li>les <span class="imp nt-hole">polarités des électrodes</span>&nbsp;;</li>
<li>le <span class="imp nt-hole">déplacement des électrons</span> dans le circuit électrique&nbsp;;</li>
<li>le <span class="imp nt-hole">sens conventionnel du courant</span> dans le circuit électrique&nbsp;;</li>
<li>le <span class="imp nt-hole">déplacement des ions</span> dans le pont salin.</li>
</ul>
</div>

<div class="nt-lab" id="lab-pile">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">La pile Daniell</p>
<canvas style="height:400px;" aria-label="Pile Daniell : électrode de cuivre dans une solution de sulfate de cuivre, électrode de zinc dans une solution de sulfate de zinc, reliées par un pont salin et un circuit extérieur"></canvas>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-ctrl">Circuit extérieur&nbsp;:
<div class="nt-seg" role="radiogroup">
<label><input type="radio" name="pmode" value="lampe" checked><span>fermé sur une lampe</span></label>
<label><input type="radio" name="pmode" value="volt"><span>ouvert (voltmètre)</span></label>
</div>
</div>
<div class="nt-btns">
<label class="nt-check"><input type="checkbox" data-p="el" checked> électrons</label>
<label class="nt-check"><input type="checkbox" data-p="i" checked> sens du courant</label>
<label class="nt-check"><input type="checkbox" data-p="pont" checked> ions du pont salin</label>
<label class="nt-check"><input type="checkbox" data-p="react" checked> demi-équations</label>
</div>
<div class="nt-btns">
<button type="button" class="nt-btn" data-act="reset"><i class="fa-solid fa-rotate-left"></i>&nbsp; Électrodes neuves</button>
<button type="button" class="nt-btn nt-btn-main" data-act="play"><i class="fa-solid fa-pause"></i>&nbsp; Pause</button>
</div>
<p class="nt-note">Laissez la pile débiter&nbsp;: l'électrode de zinc s'amincit pendant que du cuivre se dépose sur l'autre électrode. Chaque fois qu'un ion $\mathrm{Zn^{2+}}$ apparaît dans la demi-pile du zinc, deux ions $\mathrm{Cl^-}$ y entrent depuis le pont salin&nbsp;; chaque fois qu'un ion $\mathrm{Cu^{2+}}$ disparaît de la demi-pile du cuivre, deux ions $\mathrm{K^+}$ y entrent&nbsp;: les deux solutions restent électriquement neutres.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Équation de fonctionnement de la pile Daniell</p>
<p class="nt-center">$\ce{Zn(s) + Cu^{2+}(aq) -> Zn^{2+}(aq) + Cu(s)}$</p>
</div>

<p class="nt-center"><a href="https://www.youtube.com/watch?v=GT4yJjJ9OKE" target="_blank" rel="noopener"><i class="fa-brands fa-youtube"></i>&nbsp; Voir une vidéo sur le fonctionnement de la pile Daniell</a></p>

## Étude quantitative {.nt-h2}

### Tension à vide {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">tension à vide</span> d'une pile est la valeur absolue de la tension mesurée entre ses électrodes en <b>circuit ouvert</b>, c'est-à-dire quand aucun courant électrique ne la traverse. On la mesure en branchant les électrodes aux bornes d'un <span class="imp nt-hole">voltmètre</span>.</p>
<p class="nt-note">La tension à vide est aussi appelée force électromotrice (f.é.m.) de la pile.</p>
</div>

### Capacité électrique {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>La <span class="imp nt-hole">capacité électrique $Q$</span> d'une pile est la charge électrique maximale que la pile est susceptible de faire circuler dans un circuit extérieur.</p>
</div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Capacité électrique</p>
<p class="nt-f-math">$$Q = n(\text{é})_\mathrm{max}\times N_\mathrm{A}\times e = n(\text{é})_\mathrm{max}\times \mathcal{F}$$</p>
<div class="nt-f-units"><span>$Q$ en <b>C</b></span><span>$n(\text{é})_\mathrm{max}$&nbsp;: quantité maximale d'électrons échangés, en <b>mol</b></span><span>$N_\mathrm{A}=\pu{6,02E23 mol-1}$&nbsp;: nombre d'Avogadro</span><span>$e=\pu{1,60E-19 C}$&nbsp;: charge élémentaire</span><span>$\mathcal{F}=e\times N_\mathrm{A}=$ <b>$\pu{9,65E4 C*mol-1}$</b>&nbsp;: constante de Faraday</span></div>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Comment trouver $n(\text{é})_\mathrm{max}$&nbsp;?</p>
<ol class="nt-steps">
<li><p>On détermine le nombre $\nu_\text{é}$ d'électrons échangés dans l'équation de la réaction de fonctionnement de la pile.</p></li>
<li><p>On détermine l'avancement maximal $x_\mathrm{max}$ de la réaction.</p></li>
<li><p>On a alors $n(\text{é})_\mathrm{max} = \nu_\text{é}\times x_\mathrm{max}$.</p></li>
</ol>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exemple</p>
<p>Une pile cuivre-aluminium repose sur les deux couples oxydant/réducteur $\ce{(Al^{3+}(aq)/Al(s))}$ et $\ce{(Cu^{2+}(aq)/Cu(s))}$. La transformation spontanée a lieu entre les ions cuivre et l'aluminium.</p>
<ol class="nt-steps">
<li><p>Écrire l'équation de la réaction de fonctionnement de la pile à partir des demi-équations. Combien d'électrons sont échangés dans cette réaction&nbsp;?</p></li>
<li><p>La pile est composée de deux demi-piles&nbsp;: une électrode de 35&nbsp;g d'aluminium dans 200&nbsp;mL d'une solution de sulfate d'aluminium à $\pu{0,50 mol*L-1}$, et une électrode de 50&nbsp;g de cuivre dans 200&nbsp;mL d'une solution de sulfate de cuivre à $\pu{0,50 mol*L-1}$. Calculer l'avancement maximal de la réaction, supposée totale, et en déduire la capacité électrique de la pile.</p></li>
</ol>
<p class="nt-note">Donnée&nbsp;: $M(\ce{Al}) = \pu{27,0 g*mol-1}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<ol class="nt-steps">
<li><p>$\begin{array}{rcll} \ce{Al} &=& \mathrm{Al^{3+}} + \ce{3 e-} & (\times 2) \\ \mathrm{Cu^{2+}} + \ce{2 e-} &=& \ce{Cu} & (\times 3) \\ \hline \ce{2 Al + 3 Cu^{2+}} &\longrightarrow& \ce{2 Al^{3+} + 3 Cu} & \end{array}$</p>
<p>$\nu_\text{é} = 6$ électrons sont échangés.</p></li>
<li><p>Les réactifs sont $\ce{Al}$ et $\mathrm{Cu^{2+}}$ (la masse de l'électrode de cuivre, un produit, ne sert à rien)&nbsp;:</p>
<p class="nt-center">$n_\mathrm{i}(\ce{Al}) = \dfrac{m(\ce{Al})}{M(\ce{Al})} = \dfrac{35}{27{,}0} = \pu{1,3 mol} \qquad n_\mathrm{i}(\mathrm{Cu^{2+}}) = C\times V = 0{,}50\times 0{,}200 = \pu{1,0E-1 mol}$</p></li>
<li><p>Hypothèse 1&nbsp;: $\ce{Al}$ limitant, $n_\mathrm{i}(\ce{Al}) - 2x_\mathrm{max} = 0$, soit $x_\mathrm{max} = \pu{0,65 mol}$.<br>Hypothèse 2&nbsp;: $\mathrm{Cu^{2+}}$ limitant, $n_\mathrm{i}(\mathrm{Cu^{2+}}) - 3x_\mathrm{max} = 0$, soit $x_\mathrm{max} = \pu{3,3E-2 mol}$.<br>On retient la plus petite valeur&nbsp;: $x_\mathrm{max} = \pu{3,3E-2 mol}$, et les ions cuivre sont le réactif limitant.</p></li>
<li><p>$Q = \nu_\text{é}\times x_\mathrm{max}\times\mathcal{F} = 6\times 3{,}33\times10^{-2}\times 9{,}65\times10^{4} = \pu{1,9E4 C}$, soit environ 5,4&nbsp;A·h.</p></li>
</ol>
<p class="nt-note">On aurait pu demander directement la capacité de la pile, sans les questions intermédiaires&nbsp;!</p>
</div>
</details>

<div class="nt-lab" id="lab-capa">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Capacité et durée de vie de la pile cuivre-aluminium</p>
<div class="nt-ctrls">
<label class="nt-ctrl" style="color:#2A6BC4;">Masse de l'électrode d'aluminium&nbsp;: <b class="out-m"></b><input style="accent-color:#2A6BC4;" type="range" data-p="m" min="0.5" max="40" step="0.5" value="35"></label>
<label class="nt-ctrl" style="color:#059669;">Volume de chaque solution&nbsp;: <b class="out-v"></b><input style="accent-color:#059669;" type="range" data-p="v" min="50" max="500" step="10" value="200"></label>
<label class="nt-ctrl" style="color:#7C3AED;">Concentration en ions cuivre&nbsp;: <b class="out-c"></b><input style="accent-color:#7C3AED;" type="range" data-p="c" min="0.05" max="2" step="0.05" value="0.5"></label>
<label class="nt-ctrl" style="color:#D97706;">Intensité délivrée $I$&nbsp;: <b class="out-i"></b><input style="accent-color:#D97706;" type="range" data-p="i" min="10" max="1000" step="10" value="100"></label>
</div>
<div class="nt-b nt-ex nt-capa-out" aria-live="polite" style="margin-top:.8em;"></div>
<p class="nt-note">Diminuez fortement la masse d'aluminium&nbsp;: c'est alors lui qui devient le réactif limitant.</p>
</div>

### Durée de fonctionnement {.nt-h3}

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Durée de fonctionnement</p>
<p class="nt-f-math">$$\Delta t_\mathrm{max} = \frac{Q}{I}$$</p>
<div class="nt-f-units"><span>$\Delta t_\mathrm{max}$ (durée de vie de la pile) en <b>s</b></span><span>$Q$ en <b>C</b></span><span>$I$ (intensité délivrée, supposée constante) en <b>A</b></span></div>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarques</p>
<ul class="nt-facts">
<li>Cette relation permet aussi de trouver la capacité $Q$, si l'on connaît l'intensité $I$ et la durée maximale de fonctionnement $\Delta t_\mathrm{max}$.</li>
<li>Cela permet de comprendre pourquoi, industriellement, la capacité est le plus souvent donnée en <b>A·h</b> ou en <b>mA·h</b>.</li>
</ul>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Conversion</p>
<p>Montrer que $\pu{1,0 mA.h}=\pu{3,6 C}$</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la réponse</span></summary>
<div class="nt-d-body">
Comme $\pu{1 C} = \pu{1 A}\times \pu{1 s}$,<br>
$\pu{1,0 mA*h} = \pu{1E-3 A}\times\pu{3600 s} = \pu{3,6 C}$
</div>
</details>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-landmark"></i>Application</span><span class="nt-sum">La statue de la Liberté🗽, une pile géante</span></summary>
<div class="nt-d-body">
<p>Inaugurée en 1886, la statue de la Liberté est faite d'une «&nbsp;peau&nbsp;» de cuivre de 2,4&nbsp;mm d'épaisseur (environ $\pu{1000 m^2}$) fixée sur une armature de fer conçue par Gustave Eiffel. La peau est tenue par environ 1&nbsp;350 barres de fer, reliées au cuivre par des «&nbsp;selles&nbsp;» en cuivre. Eiffel savait que le contact entre deux métaux différents, en présence d'humidité, forme une pile&nbsp;: il avait isolé le fer du cuivre avec du tissu imprégné de gomme-laque.</p>
<p>Mais en un siècle, cet isolant s'est dégradé, et il s'est mis à retenir l'humidité. L'eau de condensation et de pluie, chargée du sel de l'air marin, a joué le rôle d'électrolyte&nbsp;: une pile s'est formée à chacune des jonctions. Le fer, plus réducteur, a joué le rôle d'anode et a été rongé&nbsp;; le cuivre a servi de cathode, siège de la réduction du dioxygène. Lors de l'inspection de 1980-1981, certaines barres avaient perdu jusqu'à la moitié de leur épaisseur, et la rouille, en gonflant, déformait les selles et arrachait des rivets.</p>
<p>Lors de la restauration de 1984-1986, toutes les barres de fer de l'armature ont été remplacées par des barres d'acier inoxydable (316L), séparées du cuivre par un film de téflon.</p>
<p><b>Comment se rend-on compte qu'une pile s'est formée&nbsp;?</b> D'abord par l'observation&nbsp;: la corrosion du fer est localisée précisément là où il touche le cuivre, alors que le fer isolé est bien moins attaqué. Ensuite par la mesure&nbsp;: un voltmètre branché entre le fer et le cuivre, plongés dans de l'eau salée, indique une tension non nulle, de l'ordre de 0,3&nbsp;V (la tension à vide de cette pile)&nbsp;; et si l'on relie les deux métaux par un ampèremètre, un courant circule pendant que le fer perd de la masse. C'est ce type de mesures de «&nbsp;couplage galvanique&nbsp;» qui a servi, avant la restauration, à choisir le matériau des nouvelles barres.</p>
<p>Le courant d'une telle pile est faible, mais il circule en permanence, jour et nuit, pendant des décennies. Or la masse de métal oxydé est proportionnelle à la charge échangée, $Q = I\times\Delta t$&nbsp;: même avec une intensité de l'ordre du milliampère, un siècle de fonctionnement suffit à transformer en rouille des kilogrammes de fer à chaque jonction.</p>
</div>
</details>


## Conversion d'énergie {.nt-h2}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Une pile convertit de l'<span class="imp nt-hole">énergie chimique</span> en <span class="imp nt-hole">énergie électrique</span>.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-battery-half"></i>Accumulateur et batterie</p>
<ul class="nt-facts">
<li>Un <span class="imp">accumulateur</span>, contrairement à une pile, peut se <span class="imp nt-hole">recharger</span> (par électrolyse, que l'on étudiera plus tard). Lors de la recharge, il convertit de l'énergie électrique en énergie chimique.</li>
<li>Une <span class="imp">batterie</span> est une association de plusieurs accumulateurs.</li>
</ul>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>Quoi d'autre permet de stocker de l'énergie sous forme chimique&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la réponse</span></summary>
<div class="nt-d-body">
<p>Les plantes, grâce à la photosynthèse&nbsp;! La chlorophylle capte l'énergie lumineuse, qui est stockée sous forme d'énergie chimique dans le glucose fabriqué à partir de dioxyde de carbone et d'eau. La respiration, qui oxyde ensuite ce glucose, libère cette énergie.</p>
</div>
</details>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur les piles</p>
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

{{< bac-bilan "piles" >}}Souvent un exercice complet, autour d'une batterie d'actualité&nbsp;: <b>lithium-soufre, batterie à flux, batterie comestible</b>. Schéma d'abord, capacité et durée ensuite.{{< /bac-bilan >}}

{{< bac titre="Les formulations qui reviennent" icone="fa-list-check" >}}
<ul class="nt-tombe">
<li>«&nbsp;Écrire les équations des réactions électrochimiques aux électrodes, en tenant compte de la polarité.&nbsp;» {{< sujet "24-PYCJ2ME1" "3" >}} {{< sujet "24-PYCJ1AN1" "2" >}} {{< sujet "24-PYCJ2AN1" "2" >}}</li>
<li>«&nbsp;Indiquer sur le schéma&nbsp;: le sens du courant, celui des électrons, celui des ions dans l'électrolyte.&nbsp;» {{< sujet "24-PYCJ2ME1" "3" >}} {{< sujet "24-PYCJ2AN1" "2" >}} {{< sujet "24-PYCJ1AN1" "2" >}}</li>
<li>«&nbsp;Justifier que le lithium se comporte comme un réducteur.&nbsp;» Il <b>cède</b> un électron&nbsp;: $\ce{Li -> Li+ + e-}$. {{< sujet "24-PYCJ2ME1" "3" >}}</li>
<li>«&nbsp;Déterminer la charge délivrée, puis la durée d'utilisation.&nbsp;» {{< sujet "24-PYCJ2ME1" "3" >}} {{< sujet "24-PYCJ2AN1" "2" >}}</li>
<li>«&nbsp;Indiquer le rôle joué par le film d'algue Nori.&nbsp;» Même réponse que pour un pont salin&nbsp;: assurer la neutralité électrique et fermer le circuit, sans mélanger les réactifs. {{< sujet "24-PYCJ2AN1" "2" >}}</li>
</ul>
{{< /bac >}}

{{< bac titre="Dérouler un schéma de pile sans hésiter" icone="fa-diagram-project" >}}
<p>Une seule information suffit (la polarité, une demi-équation, un sens de courant)&nbsp;: tout le reste s'en déduit, dans cet ordre.</p>
<ol class="nt-steps">
<li><p>Les électrons sortent de la borne <b>−</b> et rejoignent la borne + par le circuit extérieur.</p></li>
<li><p>Le courant va dans le sens opposé, du + vers le −, à l'extérieur de la pile.</p></li>
<li><p>À la borne −, des électrons sont <b>libérés</b>&nbsp;: oxydation, c'est l'<b>anode</b>.</p></li>
<li><p>À la borne +, des électrons sont <b>captés</b>&nbsp;: réduction, c'est la <b>cathode</b>.</p></li>
<li><p>Dans l'électrolyte, les <b>cations</b> vont vers la <b>cathode</b> et les <b>anions</b> vers l'<b>anode</b>. Jamais d'électrons libres dans une solution.</p></li>
</ol>
{{< /bac >}}

{{< bac titre="Extrait de sujet&nbsp;: une batterie que l'on peut avaler" icone="fa-pen-nib" etiquette="S'entraîner" >}}
<p>{{< sujet "24-PYCJ2AN1" "2" >}} Une pile comestible débite $\pu{48 µA}$ pendant 12 minutes. L'une de ses électrodes contient $\pu{0,60 mg}$ de quercétine ($M = \pu{302,24 g*mol-1}$), du couple $\ce{C15H10O7}/\ce{C15H12O7}$. $\mathcal{F} = \pu{96500 C*mol-1}$.</p>
<p>Quel pourcentage de la quercétine a été consommé pendant cette durée&nbsp;?</p>
{{< indice >}}<p>Commencez par équilibrer la demi-équation du couple&nbsp;: combien d'électrons par molécule de quercétine&nbsp;?</p>{{< /indice >}}
{{< corrige >}}
<div class="oe-page cp">
<p>La charge électrique délivrée par la pile est&nbsp;:</p>
<p class="oe-calc">$Q = I\,\Delta t = 48\times10^{-6}\times12\times60 = \pu{3,5E-2 C}$</p>
<p>La quantité d'électrons échangés est donc&nbsp;:</p>
<p class="oe-calc">$n(\ce{e-}) = \dfrac{Q}{\mathcal F} = \dfrac{3{,}5\times10^{-2}}{96\,500} = \pu{3,6E-7 mol}$</p>
<p>La demi-équation du couple est&nbsp;:</p>
<p class="oe-calc">$\ce{C15H10O7 + 2 H+ + 2 e- <=> C15H12O7}$</p>
<p>Une molécule de quercétine échange deux électrons. La quantité de quercétine consommée est donc&nbsp;:</p>
<p class="oe-calc">$n = \dfrac{n(\ce{e-})}{2} = \pu{1,8E-7 mol}$</p>
<p>Or la quantité présente au départ était&nbsp;:</p>
<p class="oe-calc">$n_0 = \dfrac{m}{M} = \dfrac{0{,}60\times10^{-3}}{302{,}24} = \pu{2,0E-6 mol}$</p>
<p>La proportion de quercétine consommée est&nbsp;:</p>
<p class="oe-calc">$\dfrac{n}{n_0} = \dfrac{1{,}8\times10^{-7}}{2{,}0\times10^{-6}} = 0{,}09$</p>
<p class="oe-calc"><span class="oe-res">9&nbsp;% de la quercétine a été consommée</span></p>
<p>En douze minutes, la pile est loin d'être déchargée.</p>
</div>
{{< /corrige >}}
{{< /bac >}}

{{< copie-eleve titre="Une copie à corriger&nbsp;: capacité d'une pile au zinc" enonce="Une pile contient 6,54 g de zinc (M = 65,4 g·mol⁻¹), réactif limitant. Demi-équation&nbsp;: Zn → Zn²⁺ + 2 e⁻. Elle débite 0,20 A. Durée de fonctionnement&nbsp;?" >}}
<li><span class="nt-copie-l">$n(\ce{Zn}) = \dfrac{6{,}54}{65{,}4} = \pu{0,100 mol}$.</span></li>
<li><span class="nt-copie-l">$n_e = \dfrac{n(\ce{Zn})}{2} = \pu{0,050 mol}$.</span>{{< faux >}}Chaque atome de zinc libère <b>deux</b> électrons&nbsp;: $n_e = 2\,n(\ce{Zn}) = \pu{0,200 mol}$.{{< /faux >}}</li>
<li><span class="nt-copie-l">$Q = n_e\,\mathcal{F}$ et $Q = I\,\Delta t$.</span></li>
<li><span class="nt-copie-l">$\Delta t = \dfrac{0{,}200\times96\,500}{0{,}20} = 96\,500$ heures.</span>{{< faux >}}Avec des coulombs et des ampères, la durée est en <b>secondes</b>&nbsp;: $\pu{9,65E4 s}$, soit 27 h.{{< /faux >}}</li>
{{< /copie-eleve >}}

## Tremplins pour le supérieur {.nt-h2}

{{< tremplin titre="Prévoir la tension d'une pile&nbsp;: les potentiels standard" voies="prepa licence but" >}}
<p>À chaque couple, on attribue un <b>potentiel standard</b> $E°$, en volts, d'autant plus grand que l'oxydant est fort. La référence, 0 V, est le couple $\ce{H+}/\ce{H2}$.</p>
<div class="nt-scroll"><table class="nt-t"><thead><tr><th>Couple</th><th>$\ce{Li+/Li}$</th><th>$\ce{Zn^2+/Zn}$</th><th>$\ce{Fe^2+/Fe}$</th><th>$\ce{H+/H2}$</th><th>$\ce{Cu^2+/Cu}$</th><th>$\ce{O2/H2O}$</th></tr></thead><tbody><tr><th>$E°$ (V)</th><td>−3,04</td><td>−0,76</td><td>−0,44</td><td>0,00</td><td>+0,34</td><td>+1,23</td></tr></tbody></table></div>
<p>L'oxydant du couple le plus haut réagit spontanément avec le réducteur du couple le plus bas, et la tension à vide est la <b>différence</b>&nbsp;: pile Daniell, $0{,}34 - (-0{,}76) = \pu{1,10 V}$. Le lithium, tout en bas de l'échelle, donne les tensions les plus élevées&nbsp;; il est aussi le plus léger des métaux&nbsp;: la recette des batteries modernes.</p>
<p>Quand les concentrations changent, la <b>relation de Nernst</b> ajoute un terme $\dfrac{0{,}059}{n}\log(\ldots)$ à 25 °C. À l'équilibre, la tension s'annule&nbsp;: une pile «&nbsp;à plat&nbsp;» est simplement un système chimique arrivé à $Q_r = K$.</p>
{{< /tremplin >}}

{{< tremplin titre="Des piles dans nos cellules" voies="sante licence" icone="fa-heart-pulse" >}}
<p>La relation de Nernst vaut pour toute membrane qui sépare deux solutions de concentrations différentes. Dans un neurone, l'ion potassium est trente fois plus concentré à l'intérieur qu'à l'extérieur&nbsp;: $61\times\log\dfrac{1}{30} \approx \pu{-90 mV}$ à 37 °C. C'est, à peu de chose près, le <b>potentiel de repos</b> de la cellule.</p>
<p>La respiration, elle, est une oxydoréduction dont les électrons passent du glucose au dioxygène par une cascade de petites marches, le long de la membrane des mitochondries, chacune récupérant un peu d'énergie. La combustion directe, elle, brûlerait tout d'un coup.</p>
{{< /tremplin >}}
<!-- bac:fin -->

<script>
(function () {
  'use strict';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ROOT = getComputedStyle(document.documentElement);
  function col(name) { return ROOT.getPropertyValue(name).trim() || '#2A6BC4'; }
  var CAN = '#2A6BC4', CCA = '#E11D48', CEL = '#0EA5E9', CI = '#DC2626';   /* anode, cathode, électrons, courant */
  function fr(x, nd) { return x.toFixed(nd).replace('.', ',').replace('-', '\u2212'); }
  function sci(x, nd) {
    if (x === 0) { return '0'; }
    var n = Math.floor(Math.log10(Math.abs(x)) + 1e-9), a = x / Math.pow(10, n), t = a.toFixed(nd);
    if (Math.abs(parseFloat(t)) >= 10) { n += 1; t = (a / 10).toFixed(nd); }
    if (n === 0) { return t.replace('.', ','); }
    return t.replace('.', ',') + ' \u00d7 10<sup>' + String(n).replace('-', '\u2212') + '</sup>';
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
  function playLabel(btn, playing) { btn.innerHTML = playing ? '<i class="fa-solid fa-pause"></i>&nbsp; Pause' : '<i class="fa-solid fa-play"></i>&nbsp; Lecture'; }
  function txt(c, s, x, y, color, font, align) {
    c.font = font || '700 12px system-ui, sans-serif'; c.textAlign = align || 'center'; c.lineJoin = 'round';
    c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.92)'; c.strokeText(s, x, y);
    c.fillStyle = color; c.fillText(s, x, y);
  }
  function arrowHead(c, x, y, ux, uy, color, L) { L = L || 10; c.fillStyle = color; c.beginPath(); c.moveTo(x, y); c.lineTo(x - ux * L - uy * L * 0.5, y - uy * L + ux * L * 0.5); c.lineTo(x - ux * L + uy * L * 0.5, y - uy * L - ux * L * 0.5); c.closePath(); c.fill(); }
  /* position le long d'une ligne brisée, s entre 0 et 1 */
  function along(pts, s) {
    var L = 0, seg = [];
    for (var i = 0; i + 1 < pts.length; i++) { var d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
    var target = ((s % 1) + 1) % 1 * L;
    for (i = 0; i < seg.length; i++) {
      if (target <= seg[i]) { var u = target / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, (pts[i + 1][0] - pts[i][0]) / seg[i], (pts[i + 1][1] - pts[i][1]) / seg[i]]; }
      target -= seg[i];
    }
    return [pts[pts.length - 1][0], pts[pts.length - 1][1], 1, 0];
  }
  function ion(c, x, y, r, fill, label, tcol) {
    c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill();
    c.fillStyle = tcol || '#fff'; c.font = '700 ' + Math.round(r * 0.75) + 'px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText(label, x, y + r * 0.27);
  }
  /* ================= 1. La pile Daniell ================= */
  (function () {
    var root = document.getElementById('lab-pile');
    if (!root) { return; }
    var cv = $(root, 'canvas'), btn = $(root, '[data-act="play"]'), cbE = $(root, '[data-p="el"]'), cbI = $(root, '[data-p="i"]'), cbP = $(root, '[data-p="pont"]'), cbR = $(root, '[data-p="react"]'), msg = $(root, '.nt-msg');
    var S, mode = 'lampe', phi = 0, playing = !RM, visible = true, last = null, RATE = 1.5;   /* électrons par seconde */
    var NE = 14, NB = 10;   /* électrons visibles dans le fil, ions de chaque sorte dans le pont salin */
    function geom() {
      var w = S.w, h = S.h, bw = Math.min(200, w * 0.27), bh = 150, by = h - bh - 52;   /* place sous les béchers pour les demi-équations */
      var xC = w * 0.22, xA = w * 0.78;   /* centres des béchers : cathode (Cu) à gauche, anode (Zn) à droite */
      return { w: w, h: h, bw: bw, bh: bh, by: by, xC: xC, xA: xA, ytop: 58, ew: 18, eTop: by - 70, eBot: by + bh - 28 };
    }
    function wirePath(G) {   /* des électrons : de l'anode (Zn) vers la cathode (Cu), par le haut */
      var xa = G.xA + 30, xc = G.xC - 30;
      return [[xa, G.eTop], [xa, G.ytop], [xc, G.ytop], [xc, G.eTop]];
    }
    function bridgePath(G) {   /* pont salin, de la cathode vers l'anode */
      var y0 = G.by + 60, yb = G.by - 34, x1 = G.xC + G.bw / 2 - 40, x2 = G.xA - G.bw / 2 + 40;
      return [[x1, y0], [x1, yb], [x2, yb], [x2, y0]];
    }
    function draw(dt) {
      if (!S) { return; }
      var G = geom(), c = S.ctx, on = mode === 'lampe';
      if (on && playing) { phi += dt * RATE; }
      var wear = Math.min(1, phi / 400);
      c.clearRect(0, 0, G.w, G.h);
      /* béchers et solutions */
      [[G.xC, 'rgba(56,189,248,.55)', '(Cu\u00b2\u207a ; SO\u2084\u00b2\u207b)'], [G.xA, 'rgba(186,230,253,.55)', '(Zn\u00b2\u207a ; SO\u2084\u00b2\u207b)']].forEach(function (q) {
        c.fillStyle = q[1]; c.fillRect(q[0] - G.bw / 2, G.by + 24, G.bw, G.bh - 24);
        c.strokeStyle = '#64748B'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(q[0] - G.bw / 2, G.by); c.lineTo(q[0] - G.bw / 2, G.by + G.bh); c.lineTo(q[0] + G.bw / 2, G.by + G.bh); c.lineTo(q[0] + G.bw / 2, G.by); c.stroke();
        txt(c, q[2], q[0], G.by + G.bh - 10, '#1E3A8A', '600 12px system-ui, sans-serif');
      });
      /* pont salin */
      var bp = bridgePath(G);
      c.strokeStyle = 'rgba(244,114,182,.55)'; c.lineWidth = 26; c.lineJoin = 'round'; c.lineCap = 'butt'; c.beginPath(); bp.forEach(function (p, i) { if (i === 0) { c.moveTo(p[0], p[1]); } else { c.lineTo(p[0], p[1]); } }); c.stroke();
      txt(c, 'pont salin (K\u207a ; Cl\u207b)', (bp[1][0] + bp[2][0]) / 2, bp[1][1] - 18, '#BE185D', '700 12px system-ui, sans-serif');
      /* électrodes (le zinc s'amincit, le cuivre s'épaissit quand la pile débite) */
      var ewA = G.ew * (1 - 0.45 * wear), ewC = G.ew * (1 + 0.35 * wear);
      c.fillStyle = '#C2410C'; c.fillRect(G.xC - 30 - ewC / 2, G.eTop, ewC, G.eBot - G.eTop);
      c.fillStyle = '#94A3B8'; c.fillRect(G.xA + 30 - ewA / 2, G.eTop, ewA, G.eBot - G.eTop);
      txt(c, 'Cu', Math.max(12, G.xC - 30 - 26), G.eTop + 22, '#C2410C', '700 14px system-ui, sans-serif'); txt(c, 'Zn', Math.min(G.w - 12, G.xA + 30 + 24), G.eTop + 22, '#475569', '700 14px system-ui, sans-serif');   /* dans le cadre */
      /* noms des électrodes à l'extérieur du fil, signes juste à côté du fil, près du métal */
      if (on) {   /* à l'extérieur des électrodes s'il y a la place, sinon au-dessus */
        c.font = '700 13px system-ui, sans-serif'; var l1 = c.measureText('cathode').width, l2 = c.measureText('anode').width;
        if (G.xC - 42 - l1 > 2) { txt(c, 'cathode', G.xC - 30 - 12, G.eTop - 12, CCA, '700 13px system-ui, sans-serif', 'right'); } else { txt(c, 'cathode', Math.max(2, G.xC - 30 - l1 / 2), G.eTop - 26, CCA, '700 13px system-ui, sans-serif', 'left'); }
        if (G.xA + 42 + l2 < G.w - 2) { txt(c, 'anode', G.xA + 30 + 12, G.eTop - 12, CAN, '700 13px system-ui, sans-serif', 'left'); } else { txt(c, 'anode', Math.min(G.w - 2, G.xA + 30 + l2 / 2), G.eTop - 26, CAN, '700 13px system-ui, sans-serif', 'right'); }
      }
      txt(c, '\u2295', G.xC - 30 + 13, G.eTop - 8, CCA, '700 15px system-ui, sans-serif');
      txt(c, '\u2296', G.xA + 30 - 13, G.eTop - 8, CAN, '700 15px system-ui, sans-serif');
      /* fils et appareil */
      var wp = wirePath(G), xm = (wp[1][0] + wp[2][0]) / 2;
      c.strokeStyle = '#1E293B'; c.lineWidth = 2.5; c.beginPath(); wp.forEach(function (p, i) { if (i === 0) { c.moveTo(p[0], p[1]); } else { c.lineTo(p[0], p[1]); } }); c.stroke();
      c.fillStyle = '#fff'; c.strokeStyle = '#1E293B'; c.lineWidth = 2.5; c.beginPath(); c.arc(xm, G.ytop, 22, 0, 2 * Math.PI); c.fill(); c.stroke();
      if (on) {
        var gl = c.createRadialGradient(xm, G.ytop, 2, xm, G.ytop, 46); gl.addColorStop(0, 'rgba(253,224,71,.85)'); gl.addColorStop(1, 'rgba(253,224,71,0)');
        c.fillStyle = gl; c.beginPath(); c.arc(xm, G.ytop, 46, 0, 2 * Math.PI); c.fill();
        c.strokeStyle = '#1E293B'; c.lineWidth = 2; c.beginPath(); c.moveTo(xm - 15, G.ytop - 15); c.lineTo(xm + 15, G.ytop + 15); c.moveTo(xm + 15, G.ytop - 15); c.lineTo(xm - 15, G.ytop + 15); c.stroke();
        c.beginPath(); c.arc(xm, G.ytop, 22, 0, 2 * Math.PI); c.stroke();
      } else {
        txt(c, 'V', xm, G.ytop + 6, '#1E293B', '700 18px system-ui, sans-serif');
        txt(c, 'U = 1,10 V', xm, G.ytop + 44, '#1E293B', '700 13px system-ui, sans-serif');
      }
      if (on) {
        /* électrons dans le fil : chacun avance d'un intervalle quand un électron est transféré */
        if (cbE.checked) {
          for (var k = 0; k < NE; k++) { var p = along(wp, (k + phi) / NE); c.fillStyle = CEL; c.beginPath(); c.arc(p[0], p[1], 5, 0, 2 * Math.PI); c.fill(); c.fillStyle = '#fff'; c.font = '700 8px system-ui'; c.textAlign = 'center'; c.fillText('e\u207b', p[0], p[1] + 3); }
          txt(c, 'électrons', wp[1][0] - 40, G.ytop - 10, CEL, '700 12px system-ui, sans-serif');
        }
        /* sens conventionnel du courant : opposé à celui des électrons */
        if (cbI.checked) {
          [0.3, 0.7].forEach(function (s) { var q = along(wp.slice().reverse(), s); arrowHead(c, q[0] + q[2] * 8, q[1] + q[3] * 8, q[2], q[3], CI, 13); });
          var qI = along(wp.slice().reverse(), 0.3); txt(c, 'I', qI[0] + 2, qI[1] - 14, CI, 'italic 700 16px Georgia, serif');   /* au-dessus de la flèche de gauche */
        }
        /* pont salin, au même rythme : pour chaque électron transféré, un K⁺ entre dans la demi-pile du cuivre
           et un Cl⁻ dans celle du zinc ; l'ion qui sort du pont continue dans la solution */
        var lag = 0.5 / NB;   /* K⁺ et Cl⁻ décalés d'un demi-intervalle pour ne pas se chevaucher */
        if (cbP.checked) {
          for (k = 0; k < NB; k++) {
            var pk = along(bp.slice().reverse(), (k + phi) / NB); ion(c, pk[0], pk[1] - 4, 7.5, '#EC4899', 'K\u207a');
            var pc = along(bp, (k + phi) / NB + lag); ion(c, pc[0], pc[1] + 5, 7.5, '#16A34A', 'Cl\u207b');
          }
          /* les deux derniers ions sortis de chaque côté descendent dans la solution en s'effaçant */
          [[0, bp[0][0], '#EC4899', 'K\u207a'], [0.5, bp[3][0], '#16A34A', 'Cl\u207b']].forEach(function (sp) {
            var ph = phi + sp[0];   /* l'ion sort du pont quand sa position atteint la fin du trajet */
            for (var m = 0; m < 2; m++) {
              var age = (ph % 1) + m, idn = Math.floor(ph) - m, dx = (((idn * 53) % 3 + 3) % 3 - 1) * 12;
              c.globalAlpha = Math.max(0, 1 - age / 2);
              ion(c, sp[1] + dx * age / 2, bp[0][1] + 4 + age * 26, 7.5, sp[2], sp[3]);
              c.globalAlpha = 1;
            }
          });
        }
        /* aux électrodes, au même rythme : un Zn²⁺ formé et un Cu²⁺ consommé tous les 2 électrons */
        var nEv = Math.floor(phi / 2), u = (phi / 2) - nEv;   /* u : avancement (0 → 1) de l'événement en cours */
        for (k = 0; k < 2; k++) {
          var s2 = u + k, al = Math.max(0, 1 - s2 / 2), id = nEv - k, yy = G.eTop + 100 + (((id * 37) % 5 + 5) % 5) * (G.eBot - G.eTop - 110) / 4;
          c.globalAlpha = al;
          ion(c, G.xA + 30 - ewA / 2 - 10 - s2 * 32, yy, 9, '#64748B', 'Zn\u00b2\u207a');                       /* s'éloigne de l'électrode de zinc */
          c.globalAlpha = s2 < 1 ? 1 : 2 - s2;   /* une fois déposé, l'ion devient du cuivre métallique : il s'efface */
          ion(c, G.xC - 30 + ewC / 2 + 10 + Math.max(0, 1 - s2) * 60, yy, 9, '#2563EB', 'Cu\u00b2\u207a');      /* s'approche de l'électrode de cuivre, puis s'y dépose */
          c.globalAlpha = 1;
        }
        if (cbR.checked) {
          [['réduction', 'Cu\u00b2\u207a + 2 e\u207b \u2192 Cu', G.xC, CCA], ['oxydation', 'Zn \u2192 Zn\u00b2\u207a + 2 e\u207b', G.xA, CAN]].forEach(function (q) {
            c.font = '700 13px system-ui, sans-serif'; var t1 = q[0] + ' : ' + q[1], lw = c.measureText(t1).width;
            if (lw <= Math.abs(G.xA - G.xC) - 16 && q[2] - lw / 2 > 2 && q[2] + lw / 2 < G.w - 2) { txt(c, t1, q[2], G.by + G.bh + 24, q[3], '700 13px system-ui, sans-serif'); }
            else { c.font = '700 12px system-ui, sans-serif'; var x2 = Math.max(4 + c.measureText(q[1]).width / 2, Math.min(G.w - 4 - c.measureText(q[1]).width / 2, q[2])); txt(c, q[0] + ' :', x2, G.by + G.bh + 20, q[3], '700 12px system-ui, sans-serif'); txt(c, q[1], x2, G.by + G.bh + 36, q[3], '700 12px system-ui, sans-serif'); }   /* sur deux lignes, dans le cadre, sur téléphone */
          });
        }
      }
    }
    function upd() {
      msg.innerHTML = mode === 'lampe'
        ? 'Circuit fermé : la pile débite. À l\u2019<b style="color:' + CAN + ';">anode</b> (zinc, pôle \u2296), le zinc est oxydé et libère des électrons ; ils traversent le circuit extérieur jusqu\u2019à la <b style="color:' + CCA + ';">cathode</b> (cuivre, pôle \u2295), où les ions Cu\u00b2\u207a sont réduits. Le courant circule en sens inverse des électrons. Dans le pont salin, les cations vont vers la cathode et les anions vers l\u2019anode.'
        : 'Circuit ouvert : aucun courant ne circule, rien n\u2019évolue. Le voltmètre mesure la tension à vide de la pile, 1,10 V pour la pile Daniell dans les conditions standard.';
    }
    $$(root, 'input[name="pmode"]').forEach(function (x) { x.addEventListener('change', function () { mode = x.value; upd(); draw(0); }); });
    [cbE, cbI, cbP, cbR].forEach(function (x) { x.addEventListener('change', function () { draw(0); }); });
    $(root, '[data-act="reset"]').addEventListener('click', function () { phi = 0; draw(0); });
    btn.addEventListener('click', function () { playing = !playing; playLabel(btn, playing); });
    function setup() { S = canvasCtx(cv); draw(0); }
    if ('IntersectionObserver' in window) { new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; }).observe(cv); }
    playLabel(btn, playing); upd(); setup(); onResize(setup);
    (function step(ts) { var dt = last === null ? 0 : Math.min(0.05, (ts - last) / 1000); last = ts; if (visible) { draw(dt); } requestAnimationFrame(step); })(performance.now());
  })();
  /* ================= 2. Capacité et durée de fonctionnement ================= */
  (function () {
    var root = document.getElementById('lab-capa');
    if (!root) { return; }
    var rM = $(root, '[data-p="m"]'), rV = $(root, '[data-p="v"]'), rC = $(root, '[data-p="c"]'), rI = $(root, '[data-p="i"]'), out = $(root, '.nt-capa-out'), F = 96500;
    var oM = $(root, '.out-m'), oV = $(root, '.out-v'), oC = $(root, '.out-c'), oI = $(root, '.out-i');
    var KM = '#2A6BC4', KV = '#059669', KC = '#7C3AED', KI = '#D97706';   /* masse, volume, concentration, intensité */
    function k(color, s) { return '<b style="color:' + color + ';">' + s + '</b>'; }
    function upd() {
      var m = +rM.value, V = +rV.value / 1000, C = +rC.value, I = +rI.value / 1000;
      oM.textContent = m + ' g'; oV.textContent = Math.round(V * 1000) + ' mL'; oC.innerHTML = fr(C, 2) + ' mol\u00b7L<sup>\u22121</sup>'; oI.textContent = Math.round(I * 1000) + ' mA';
      var nAl = m / 27.0, nCu = C * V, xAl = nAl / 2, xCu = nCu / 3, xm = Math.min(xAl, xCu), lim = xAl < xCu ? 'l\u2019aluminium Al' : 'les ions cuivre Cu\u00b2\u207a';
      var Q = 6 * xm * F, dt = Q / I;
      out.innerHTML = '<p>Quantités initiales&nbsp;: n(Al) = ' + k(KM, fr(m, 1) + ' g') + ' / 27,0 g\u00b7mol<sup>\u22121</sup> = ' + k(KM, fr(nAl, 2) + ' mol') +
        '&nbsp;; n(Cu\u00b2\u207a) = ' + k(KC, fr(C, 2) + ' mol\u00b7L<sup>\u22121</sup>') + ' \u00d7 ' + k(KV, fr(V, 3) + ' L') + ' = ' + k(KC, sci(nCu, 2) + ' mol') + '.</p>' +
        '<p>Hypothèses&nbsp;: x<sub>max</sub> = n(Al)/2 = ' + k(KM, sci(xAl, 2) + ' mol') + ', ou x<sub>max</sub> = n(Cu\u00b2\u207a)/3 = ' + k(KC, sci(xCu, 2) + ' mol') + '. On retient la plus petite (réactif limitant&nbsp;: ' + lim + ')&nbsp;: x<sub>max</sub> = ' + sci(xm, 2) + ' mol.</p>' +
        '<p>Électrons échangés&nbsp;: n(e\u207b)<sub>max</sub> = 6 \u00d7 x<sub>max</sub> = ' + sci(6 * xm, 2) + ' mol.</p>' +
        '<p><b>Capacité&nbsp;: Q = n(e\u207b)<sub>max</sub> \u00d7 \u2131 = ' + sci(Q, 2) + ' C, soit ' + fr(Q / 3600, 2) + ' A\u00b7h.</b></p>' +
        '<p><b>Durée de fonctionnement&nbsp;: \u0394t<sub>max</sub> = Q / ' + k(KI, 'I') + ' = ' + sci(Q, 2) + ' C / ' + k(KI, fr(I, 3) + ' A') + ' = ' + sci(dt, 2) + ' s, soit ' + (dt / 3600 < 48 ? fr(dt / 3600, 1) + ' h' : fr(dt / 86400, 1) + ' jours') + '.</b></p>';
    }
    [rM, rV, rC, rI].forEach(function (r) { r.addEventListener('input', upd); });
    upd();
  })();
})();
</script>

<script>
/* ================= Quiz de fin de chapitre (autonome) ================= */
(function () {
  var root = document.getElementById('quiz-final'); if (!root) { return; }
  var Q = [
    [
    "Une réaction d'oxydoréduction est un transfert…",
    [
    "d'électrons, du réducteur d'un couple vers l'oxydant d'un autre couple",
    "d'ions hydrogène",
    "d'électrons, de l'oxydant vers le réducteur",
    "de neutrons"
    ],
    "Le réducteur cède des électrons, l'oxydant les capte."
    ],
    [
    "Un oxydant est une espèce capable de…",
    [
    "capter un ou plusieurs électrons",
    "céder un ou plusieurs électrons",
    "céder un ion $\\ce{H+}$",
    "capter un ion $\\ce{H+}$"
    ],
    "Un réducteur, lui, cède des électrons."
    ],
    [
    "Dans une pile, les électrons circulent dans le circuit extérieur…",
    [
    "de la borne négative vers la borne positive",
    "de la borne positive vers la borne négative",
    "dans le pont salin",
    "dans les deux sens"
    ],
    "Le courant conventionnel circule en sens inverse, de la borne positive vers la borne négative."
    ],
    [
    "Le pont salin d'une pile…",
    [
    "ferme le circuit et maintient la neutralité électrique des solutions, par déplacement d'ions",
    "transporte les électrons",
    "sert de réservoir d'énergie",
    "empêche le courant de circuler"
    ],
    "Dans le pont salin et les solutions, le courant est assuré par des ions, pas par des électrons."
    ],
    [
    "L'électrode où se produit l'oxydation, dans une pile, est…",
    [
    "l'anode, qui est le pôle négatif",
    "la cathode, qui est le pôle négatif",
    "l'anode, qui est le pôle positif",
    "la cathode, qui est le pôle positif"
    ],
    "Le réducteur y cède des électrons, qui partent dans le circuit."
    ],
    [
    "La tension à vide d'une pile se mesure…",
    [
    "avec un voltmètre, la pile ne débitant aucun courant",
    "avec un ampèremètre",
    "en court-circuitant la pile",
    "en pesant les électrodes"
    ],
    "On parle aussi de force électromotrice."
    ],
    [
    "La capacité électrique $Q$ d'une pile est…",
    [
    "la charge électrique maximale qu'elle peut débiter",
    "sa tension à vide",
    "sa puissance",
    "sa masse"
    ],
    "$Q = n(\\mathrm{e^-}) \\times \\mathcal{F}$, souvent exprimée en mA·h."
    ],
    [
    "Une pile convertit…",
    [
    "de l'énergie chimique en énergie électrique",
    "de l'énergie électrique en énergie chimique",
    "de l'énergie thermique en énergie électrique",
    "de l'énergie lumineuse en énergie électrique"
    ],
    "L'électrolyse réalise la conversion inverse&nbsp;: c'est ainsi qu'on recharge un accumulateur."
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
