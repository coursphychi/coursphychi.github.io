+++
title = "Réussir l'écrit du bac"
draft = false
+++

<link rel="stylesheet" href="/css/cours.css">
<script src="/js/cours.js" defer></script>
<script src="/js/bac.js" defer></script>
<script src="/js/tspe-labs.js" defer></script>
<script src="/js/oral-ece.js" defer></script>

<div class="nt-quizbar nt-leger">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<p>Le mode révision masque les mots-clés&nbsp;: essayez de les retrouver de mémoire, puis cliquez dessus pour vérifier.</p>
</div>

## L'épreuve en bref {.nt-h2}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li><b>3 h 30</b>, <b>trois exercices indépendants</b>, 20 points au total. On peut les traiter dans l'ordre que l'on veut.</li>
<li>La partie écrite compte pour <span class="imp nt-hole">80 %</span> de la note de spécialité, l'épreuve pratique (ECE) pour <span class="imp nt-hole">20 %</span>.</li>
<li>Tout le programme de <b>terminale</b> peut tomber. Les notions de première non reprises en terminale doivent être connues, mais ne peuvent pas être le cœur du sujet.</li>
<li>Chaque sujet comporte des questions avec <b>prise d'initiative</b>, des aspects <b>expérimentaux</b> et souvent quelques lignes de <b>Python</b>.</li>
<li>Depuis la session 2027, la <b>maîtrise de la langue</b> compte pour <span class="imp nt-hole">2 points sur 20</span>&nbsp;: orthographe, phrases bien construites, vocabulaire précis, raisonnement organisé.</li>
</ul>
<p class="nt-note">Source&nbsp;: <a href="https://www.education.gouv.fr/sites/default/files/document/20260917boenjsspe4pdf-520753.pdf#page=117" target="_blank" rel="noopener">définition officielle de l'épreuve</a> (Bulletin officiel spécial n°&nbsp;4 du 17 septembre 2026, page 117), en vigueur à partir de la session 2027. Le <a href="https://eduscol.education.gouv.fr/sites/default/files/document/spe249annexe1158929pdf-82269.pdf" target="_blank" rel="noopener">programme de terminale</a> liste les «&nbsp;capacités exigibles&nbsp;»&nbsp;: ce sont, presque mot pour mot, les questions posées.</p>
</div>

### Ce qui tombe le plus {.nt-h3}

Nombre de sujets, sur les 30 relus pour ces pages (2021 à 2026), où chaque chapitre intervient. Cliquez pour réviser.

{{< frequences-bac >}}

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>«&nbsp;Rare&nbsp;» ne veut pas dire «&nbsp;peu payé&nbsp;». Les titrages reviennent dans presque chaque sujet, mais pour quelques points&nbsp;; la gravitation ou le nucléaire, quand ils tombent, valent <b>un exercice entier</b>. Faire une impasse, c'est jouer 5 points à pile ou face.</p>
</div>

### Répartir son temps {.nt-h3}

<div class="nt-lab nt-route">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Plan de route</p>
<p class="nt-lab-title">À quelle heure changer d'exercice&nbsp;?</p>
<div class="nt-ctrls">
<label class="nt-ctrl">Exercice 1&nbsp;: <b class="nt-route-p"></b><input type="range" min="4" max="12" step="0.5" value="9"></label>
<label class="nt-ctrl">Exercice 2&nbsp;: <b class="nt-route-p"></b><input type="range" min="4" max="12" step="0.5" value="6"></label>
<label class="nt-ctrl">Exercice 3&nbsp;: <b class="nt-route-p"></b></label>
<label class="nt-ctrl">Début de l'épreuve <select><option value="480" selected>8 h</option><option value="840">14 h</option></select></label>
</div>
<div class="nt-route-b" aria-hidden="true"></div>
<div class="nt-scroll"><table class="nt-t"><thead><tr><th>Étape</th><th>Durée</th><th>Horaires</th></tr></thead><tbody></tbody></table></div>
<p class="nt-note">On compte 9 minutes par point, 10 minutes pour lire tout le sujet et choisir par où commencer, 15 minutes pour se relire. Notez ces heures au brouillon.</p>
</div>

## Lire la consigne {.nt-h2}

Le premier mot de la question dit ce qui sera noté.

<div class="nt-scroll"><table class="nt-t">
<thead><tr><th>Verbe</th><th>Ce que le correcteur attend</th></tr></thead>
<tbody>
<tr><td><b>Montrer que, vérifier que</b></td><td style="text-align:left">Le résultat est donné&nbsp;: seul le <b>chemin</b> rapporte. Écrire chaque étape. Et si l'on ne trouve pas, on utilise quand même le résultat pour la suite.</td></tr>
<tr><td><b>Établir</b></td><td style="text-align:left">Une démonstration complète, à partir d'une loi que l'on nomme, avec système et référentiel en mécanique.</td></tr>
<tr><td><b>Déterminer</b></td><td style="text-align:left">Trouver une valeur ou une expression, par le moyen de son choix (calcul, graphique), en expliquant la démarche.</td></tr>
<tr><td><b>Calculer</b></td><td style="text-align:left">Expression littérale, application numérique, résultat avec unité et chiffres significatifs.</td></tr>
<tr><td><b>Justifier</b></td><td style="text-align:left">Un argument, introduit par «&nbsp;car&nbsp;» ou «&nbsp;donc&nbsp;», tiré d'une loi, d'un calcul ou d'un document. La réponse seule ne suffit pas.</td></tr>
<tr><td><b>En déduire</b></td><td style="text-align:left">Utiliser la réponse précédente. Refaire un autre calcul est hors sujet.</td></tr>
<tr><td><b>Définir, citer, nommer</b></td><td style="text-align:left">Du cours, en une phrase précise. Des points à prendre en trente secondes.</td></tr>
<tr><td><b>Estimer</b></td><td style="text-align:left">Un ordre de grandeur, avec des arrondis assumés. Un ou deux chiffres significatifs suffisent.</td></tr>
<tr><td><b>Commenter, discuter</b></td><td style="text-align:left"><b>Comparer</b> à une valeur connue ou donnée, puis dire pourquoi l'écart existe ou ce qu'il implique.</td></tr>
<tr><td><b>Représenter sans souci d'échelle</b></td><td style="text-align:left">Direction, sens et point d'application corrects&nbsp;; longueurs cohérentes entre elles si des forces se compensent.</td></tr>
</tbody></table></div>

<p>Un document plus complet&nbsp;: <a href="/verbesdaction.pdf" target="_blank" rel="noopener">les verbes d'action au bac</a>.</p>

## Rédiger {.nt-h2}

### Un calcul qui rapporte tous ses points {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-pen-to-square"></i>Le modèle, en quatre temps</p>
<ol class="nt-steps">
<li><p><b>La loi, nommée</b>&nbsp;: «&nbsp;D'après la troisième loi de Kepler…&nbsp;»</p></li>
<li><p><b>L'expression littérale</b> de la grandeur cherchée, isolée&nbsp;:<br>$M = \dfrac{4\pi^2R^3}{G\,T^2}$.</p></li>
<li><p><b>L'application numérique</b>, où l'on voit les conversions&nbsp;:<br>$M = \dfrac{4\pi^2\times(1{,}08\times10^{10})^3}{6{,}67\times10^{-11}\times(11{,}4\times86\,400)^2}$.</p></li>
<li><p><b>Le résultat</b>, avec son unité et le bon nombre de chiffres significatifs, puis une <b>phrase</b> si la question le demande&nbsp;:<br>$M = \pu{7,7E29 kg}$.</p></li>
</ol>
</div>

<p>Un calcul se présente <b>seul sur sa ligne</b>, détaché du texte&nbsp;: une phrase l'annonce, une autre conclut.</p>

<div class="oe-pages">
<figure><div class="oe-page oe-tasse">Q3. on a C=n/V donc C=1,04×10^-3/10×10^-3=0,104 et sur l'étiquette c'est 0,100 donc z=0,104-0,100/0,002=2 donc c'est bon Q4. l'équation c'est…</div><figcaption><i class="fa-solid fa-xmark"></i>Tout se suit&nbsp;: rien ne ressort.</figcaption></figure>
<figure><div class="oe-page"><p><b>Q3.</b> La concentration de la solution est&nbsp;:</p><p class="oe-calc">$C = \dfrac nV = \dfrac{1{,}04\times10^{-3}}{10{,}0\times10^{-3}}$</p><p class="oe-calc"><span class="oe-res">$C = \pu{0,104 mol*L-1}$</span></p><p>Elle est compatible avec celle de l'étiquette.</p></div><figcaption><i class="fa-solid fa-check"></i>On suit d'un coup d'œil.</figcaption></figure>
</div>

### La langue&nbsp;: deux points sur vingt {.nt-h3}

En physique-chimie comme en maths, en NSI et en sciences de l'ingénieur, deux points portent sur l'orthographe et la syntaxe, mais aussi sur la capacité à <b>formuler un raisonnement</b> et à employer un <b>vocabulaire juste</b>. Le correcteur s'appuie sur une grille officielle à quatre lignes&nbsp;:

<div class="nt-lab oe-grille" data-top="garder ce niveau quand le temps presse." id="lab-langue">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>S'évaluer</p>
<p class="nt-lab-title">Prenez une de vos copies&nbsp;: où en est-elle&nbsp;?</p>
<table><colgroup><col style="width:17%"><col><col><col><col></colgroup><thead><tr><th></th><th class="n0"><span>😭</span>Très insuffisant</th><th class="n1"><span>😥</span>Insuffisant</th><th class="n2"><span>😄</span>Satisfaisant</th><th class="n3"><span>😍</span>Très satisfaisant</th></tr></thead>
<tbody>
<tr data-c0="relisez en ne cherchant qu'une chose&nbsp;: pour chaque verbe, trouvez son sujet." data-c1="notez les deux erreurs qui reviennent dans vos copies, et relisez seulement pour elles." data-c2="vérifiez les participes passés et les homophones&nbsp;: a/à, et/est, ce/se, quel que/quelque." data-c3="gardez cinq minutes de relecture&nbsp;: les dernières fautes sont celles de la fatigue."><th scope="row" data-n="Orthographe"><i class="fa-solid fa-spell-check"></i>Orthographe</th><td class="n0" data-l="😭 Très insuffisant">Erreurs très fréquentes, notamment sur des règles simples (accords sujet-verbe, accords dans le groupe nominal, etc.).</td><td class="n1" data-l="😥 Insuffisant">Erreurs fréquentes et/ou répétées (accords, conjugaison, homophones, etc.).</td><td class="n2" data-l="😄 Satisfaisant">Erreurs ponctuelles, lexicales ou grammaticales (accords, homophones grammaticaux, etc.), mais qui ne se répètent pas de façon systématique.</td><td class="n3" data-l="😍 Très satisfaisant">Orthographe lexicale et grammaticale maîtrisée&nbsp;; erreurs rares, isolées, sans caractère systématique.</td></tr>
<tr data-c0="une idée par phrase&nbsp;: un sujet, un verbe, un point." data-c1="ne commencez pas une phrase par «&nbsp;car&nbsp;» ou «&nbsp;parce que&nbsp;»&nbsp;: rattachez-la à la précédente." data-c2="remplacez «&nbsp;c'est quoi&nbsp;» et «&nbsp;ça&nbsp;» par des mots précis." data-c3="reliez cause et conséquence dans la même phrase&nbsp;: «&nbsp;comme…, …&nbsp;»."><th scope="row" data-n="Syntaxe, construction des phrases"><i class="fa-solid fa-align-left"></i>Syntaxe, construction des phrases</th><td class="n0" data-l="😭 Très insuffisant">Syntaxe très défaillante&nbsp;: nombreuses phrases mal construites, incorrectes, incompréhensibles ou à la ponctuation inopérante.</td><td class="n1" data-l="😥 Insuffisant">Construction de phrases fragile&nbsp;: maladresses récurrentes, phrases parfois mal structurées.</td><td class="n2" data-l="😄 Satisfaisant">Phrases globalement bien construites malgré quelques maladresses syntaxiques ponctuelles.</td><td class="n3" data-l="😍 Très satisfaisant">Phrases correctement construites, syntaxe maîtrisée voire riche (subordination, coordination, etc.).</td></tr>
<tr data-c0="apprenez les définitions du cours mot pour mot&nbsp;: ce sont les mots attendus." data-c1="nommez toujours la grandeur&nbsp;: «&nbsp;la tension&nbsp;», et non «&nbsp;ça&nbsp;» ou «&nbsp;la valeur&nbsp;»." data-c2="distinguez les mots proches&nbsp;: fondre et dissoudre, chaleur et température, affine et linéaire." data-c3="utilisez les verbes précis&nbsp;: céder, dissoudre, diffracter, prédominer."><th scope="row" data-n="Lexique"><i class="fa-solid fa-book"></i>Lexique</th><td class="n0" data-l="😭 Très insuffisant">Le lexique, notamment celui de la discipline, est employé à mauvais escient ou très pauvre.</td><td class="n1" data-l="😥 Insuffisant">Le lexique, notamment celui de la discipline, est pauvre et parfois employé à mauvais escient.</td><td class="n2" data-l="😄 Satisfaisant">Le lexique, notamment celui de la discipline, est globalement correct.</td><td class="n3" data-l="😍 Très satisfaisant">Le lexique, notamment celui de la discipline, est riche et correctement utilisé.</td></tr>
<tr data-c0="numérotez chaque réponse comme dans le sujet, et sautez une ligne entre deux questions." data-c1="annoncez avant de calculer, concluez après." data-c2="un mot de liaison à la fois&nbsp;: «&nbsp;or&nbsp;» apporte une information, «&nbsp;donc&nbsp;» en tire la conséquence." data-c3="encadrez les résultats&nbsp;: le correcteur suit votre raisonnement d'un coup d'œil."><th scope="row" data-n="Mise en forme et organisation de la réflexion"><i class="fa-solid fa-list-ol"></i>Mise en forme et organisation de la réflexion</th><td class="n0" data-l="😭 Très insuffisant">Le propos n'est pas organisé.</td><td class="n1" data-l="😥 Insuffisant">Le propos est organisé de manière peu pertinente.</td><td class="n2" data-l="😄 Satisfaisant">Le propos est organisé de manière globalement cohérente.</td><td class="n3" data-l="😍 Très satisfaisant">Le propos est organisé de manière cohérente. Il suit un fil conducteur perceptible et pertinent.</td></tr>
</tbody></table>
<p class="nt-msg" aria-live="polite" data-vide="Cliquez dans chaque ligne sur la case qui lui ressemble."></p>
</div>

<p class="nt-note">Source&nbsp;: <a href="https://www.education.gouv.fr/sites/default/files/document/20260917boenjsspe4pdf-520753.pdf#page=119" target="_blank" rel="noopener">Bulletin officiel spécial n°&nbsp;4 du 17 septembre 2026</a>, annexe de l'épreuve de physique-chimie. Le texte ne dit pas comment les deux points se partagent entre les quatre lignes.</p>

Quelques fautes fréquentes, critère par critère&nbsp;:

<div class="nt-scroll"><table class="nt-t oe-g">
<thead><tr><th style="width:14%">Critère</th><th>Sur la copie</th><th>Mieux</th><th>Pourquoi</th></tr></thead>
<tbody>
<tr><td><b>Orthographe</b></td><td data-l="Sur la copie">«&nbsp;Les forces <s>exercée</s> sur le système…&nbsp;»</td><td data-l="Mieux">«&nbsp;Les forces <u>exercées</u> sur le système…&nbsp;»</td><td data-l="Pourquoi">accord avec «&nbsp;les forces&nbsp;»</td></tr>
<tr><td></td><td data-l="Sur la copie">«&nbsp;La vitesse a <s>augmentée</s>.&nbsp;»</td><td data-l="Mieux">«&nbsp;La vitesse a <u>augmenté</u>.&nbsp;»</td><td data-l="Pourquoi">avec «&nbsp;avoir&nbsp;», pas d'accord avec le sujet</td></tr>
<tr><td></td><td data-l="Sur la copie">«&nbsp;<s>Quelque soit</s> la masse, la chute est la même.&nbsp;»</td><td data-l="Mieux">«&nbsp;<u>Quelle que soit</u> la masse…&nbsp;»</td><td data-l="Pourquoi">trois mots, accord avec «&nbsp;la masse&nbsp;»</td></tr>
<tr><td><b>Syntaxe</b></td><td data-l="Sur la copie">«&nbsp;Le réactif est épuisé. <s>Car</s> la réaction est totale.&nbsp;»</td><td data-l="Mieux">«&nbsp;Le réactif est épuisé, <u>car</u> la réaction est totale.&nbsp;»</td><td data-l="Pourquoi">«&nbsp;car&nbsp;» relie deux idées, il n'ouvre pas une phrase</td></tr>
<tr><td></td><td data-l="Sur la copie">«&nbsp;En dérivant, <s>la vitesse</s> est obtenue.&nbsp;»</td><td data-l="Mieux">«&nbsp;En dérivant la position, <u>on</u> obtient la vitesse.&nbsp;»</td><td data-l="Pourquoi">ce n'est pas la vitesse qui dérive</td></tr>
<tr><td></td><td data-l="Sur la copie">«&nbsp;On cherche <s>c'est quoi</s> la concentration.&nbsp;»</td><td data-l="Mieux">«&nbsp;On cherche <u>quelle est</u> la concentration.&nbsp;»</td><td data-l="Pourquoi">interrogation indirecte</td></tr>
<tr><td><b>Lexique</b></td><td data-l="Sur la copie">«&nbsp;Le sucre <s>a fondu</s> dans l'eau.&nbsp;»</td><td data-l="Mieux">«&nbsp;Le sucre <u>s'est dissous</u> dans l'eau.&nbsp;»</td><td data-l="Pourquoi">fondre, c'est passer à l'état liquide</td></tr>
<tr><td></td><td data-l="Sur la copie">«&nbsp;Le thé <s>perd de la température</s>.&nbsp;»</td><td data-l="Mieux">«&nbsp;Le thé <u>cède de l'énergie</u>&nbsp;: sa température diminue.&nbsp;»</td><td data-l="Pourquoi">une température ne s'échange pas</td></tr>
<tr><td><b>Organisation</b></td><td data-l="Sur la copie">«&nbsp;<s>Donc</s> pH = 3,4 <s>donc</s> l'acide est faible <s>donc</s>…&nbsp;»</td><td data-l="Mieux">«&nbsp;Le pH vaut 3,4. <u>Or</u> un acide fort donnerait 2,0. <u>Donc</u> l'acide est faible.&nbsp;»</td><td data-l="Pourquoi">«&nbsp;or&nbsp;» apporte un fait, «&nbsp;donc&nbsp;» conclut</td></tr>
</tbody></table></div>

### Être précis {.nt-h3}

Ces phrases-ci sont correctes en français. C'est la physique qui n'y est pas&nbsp;: elles peuvent coûter des points dans la question elle-même.

<div class="nt-scroll"><table class="nt-t oe-g">
<thead><tr><th>Trop vague</th><th>Précis</th><th>Ce qui change</th></tr></thead>
<tbody>
<tr><td>«&nbsp;Ça augmente.&nbsp;»</td><td data-l="Précis">«&nbsp;La conductivité de la solution augmente.&nbsp;»</td><td data-l="Ce qui change">on nomme la <b>grandeur</b></td></tr>
<tr><td>«&nbsp;C'est accéléré car il y a une force.&nbsp;»</td><td data-l="Précis">«&nbsp;D'après la deuxième loi de Newton, l'accélération a la direction et le sens de la résultante des forces.&nbsp;»</td><td data-l="Ce qui change">on cite la <b>loi</b></td></tr>
<tr><td>«&nbsp;On néglige les frottements.&nbsp;»</td><td data-l="Précis">«&nbsp;On néglige la force de frottement de l'air devant le poids.&nbsp;»</td><td data-l="Ce qui change">on dit <b>devant quoi</b></td></tr>
<tr><td>«&nbsp;D'après la courbe, c'est bon.&nbsp;»</td><td data-l="Précis">«&nbsp;Les points sont alignés avec l'origine&nbsp;: l'absorbance est proportionnelle à la concentration.&nbsp;»</td><td data-l="Ce qui change">on dit <b>ce que l'on voit</b></td></tr>
</tbody></table></div>

### Corriger une copie {.nt-h3}

Six copies à corriger. Repérez les lignes fausses avant de lire l'explication.

<div class="nt-copies">

{{< copie-eleve titre="Une concentration" enonce="«&nbsp;Déterminer la concentration de la solution, puis comparer à l'étiquette (0,100 mol·L⁻¹, avec u(C) = 0,002 mol·L⁻¹).&nbsp;» On a mesuré n = 1,04 × 10⁻³ mol dans V = 10,0 mL." >}}
<li><span class="nt-copie-l">$C = \dfrac nV$</span></li>
<li><span class="nt-copie-l">$C = \dfrac{1{,}04\times10^{-3}}{10{,}0} = 0{,}000104$</span>{{< faux >}}Deux oublis&nbsp;: le volume doit être en <b>litres</b>, et le résultat n'a pas d'<b>unité</b>. $C = \dfrac{1{,}04\times10^{-3}}{10{,}0\times10^{-3}} = \pu{0,104 mol*L-1}$.{{< /faux >}}</li>
<li><span class="nt-copie-l">Comparaison&nbsp;: $z = \dfrac{|0{,}104 - 0{,}100|}{0{,}002} = 2$.</span></li>
<li><span class="nt-copie-l">C'est à peu près pareil.</span>{{< faux >}}Il faut conclure <b>avec le critère de l'énoncé</b>&nbsp;: «&nbsp;$z \leq 2$, la valeur mesurée est compatible avec celle de l'étiquette&nbsp;».{{< /faux >}}</li>
{{< /copie-eleve >}}

{{< copie-eleve titre="Une chute" enonce="Un ballon part de l'origine O avec une vitesse horizontale. L'axe (Oz) est orienté vers le haut. On néglige l'air. Établir z(t)." >}}
<li><span class="nt-copie-l">Système {ballon}, référentiel terrestre supposé galiléen.</span></li>
<li><span class="nt-copie-l">La seule force est le poids&nbsp;: $\vec P = mg$.</span>{{< faux >}}Un vecteur n'est pas égal à un nombre. On écrit $\vec P = m\vec g$.{{< /faux >}}</li>
<li><span class="nt-copie-l">Deuxième loi de Newton&nbsp;: $m\vec a = m\vec g$, donc $\vec a = \vec g$.</span></li>
<li><span class="nt-copie-l">Sur l'axe vertical&nbsp;: $a_z = g$.</span>{{< faux >}}L'axe monte, la pesanteur descend&nbsp;: $a_z = -g$. Le signe vient du choix de l'axe.{{< /faux >}}</li>
<li><span class="nt-copie-l">La vitesse initiale est horizontale, donc $v_z(0) = 0$ et $v_z(t) = -g\,t$.</span></li>
<li><span class="nt-copie-l">De même, $z(t) = -g\,t^2$, car $z(0) = 0$.</span>{{< faux >}}Une primitive de $t$ est $\dfrac{t^2}{2}$&nbsp;: $z(t) = -\dfrac12\,g\,t^2$. Dériver le résultat aurait montré l'oubli.{{< /faux >}}</li>
{{< /copie-eleve >}}

{{< copie-eleve titre="Un condensateur" enonce="On charge un condensateur sous 6,0 V à travers R = 10 kΩ. Déterminer C à partir de la courbe de la tension." >}}
<li><span class="nt-copie-l">La courbe tend vers 6,0 V&nbsp;: c'est la tension finale.</span></li>
<li><span class="nt-copie-l">$\tau$ est la date où la tension atteint la moitié de sa valeur finale.</span>{{< faux >}}C'est à <b>63&nbsp;%</b> de la valeur finale. La moitié correspond à une durée plus courte, $\tau\ln 2$.{{< /faux >}}</li>
<li><span class="nt-copie-l">$0{,}63\times6{,}0 = \pu{3,8 V}$&nbsp;: on lit $\tau = \pu{2,2 ms}$.</span></li>
<li><span class="nt-copie-l">$C = \tau R = 2{,}2\times10^{-3}\times10\times10^3 = \pu{22 F}$.</span>{{< faux >}}$\tau = RC$, donc $C = \dfrac{\tau}{R} = \dfrac{2{,}2\times10^{-3}}{10\times10^3} = \pu{2,2E-7 F}$. L'ordre de grandeur devait alerter&nbsp;: un condensateur courant vaut bien moins d'un millième de farad.{{< /faux >}}</li>
<li><span class="nt-copie-l">Après $5\tau$, soit 11 ms, la charge est pratiquement terminée.</span></li>
{{< /copie-eleve >}}

{{< copie-eleve titre="Une bouilloire" enonce="Une bouilloire de 2 000 W porte 1,5 kg d'eau de 20 °C à 100 °C. c = 4,18 × 10³ J·kg⁻¹·K⁻¹. Quelle est la durée minimale&nbsp;?" >}}
<li><span class="nt-copie-l">Système {eau}. Sans travail échangé, le premier principe donne $\Delta U = Q$.</span></li>
<li><span class="nt-copie-l">Or $\Delta U = m\,c\,(T_f - T_i)$.</span></li>
<li><span class="nt-copie-l">$T_f - T_i = 80\ °\mathrm{C}$, soit $\pu{353 K}$.</span>{{< faux >}}Un <b>écart</b> de température a la même valeur dans les deux unités&nbsp;: $\pu{80 K}$. On n'ajoute 273 qu'à une température.{{< /faux >}}</li>
<li><span class="nt-copie-l">$Q = 1{,}5\times4{,}18\times10^3\times80 = \pu{5,0E5 J}$.</span></li>
<li><span class="nt-copie-l">$\Delta t = Q\times\mathcal P = \pu{1,0E9 s}$.</span>{{< faux >}}$Q = \mathcal P\,\Delta t$, donc $\Delta t = \dfrac{Q}{\mathcal P} = \dfrac{5{,}0\times10^5}{2\,000} = \pu{250 s}$, un peu plus de 4 min. Un milliard de secondes, c'est trente ans.{{< /faux >}}</li>
<li><span class="nt-copie-l">La durée réelle est plus longue, car la bouilloire chauffe aussi l'air et ses propres parois.</span></li>
{{< /copie-eleve >}}

{{< copie-eleve titre="Un acide" enonce="Une solution d'acide éthanoïque de concentration C = 1,0 × 10⁻² mol·L⁻¹ a un pH de 3,4. Cet acide est-il fort ou faible&nbsp;?" >}}
<li><span class="nt-copie-l">$[\ce{H3O+}] = c°\times10^{-\mathrm{pH}} = \pu{4,0E-4 mol*L-1}$.</span></li>
<li><span class="nt-copie-l">Si l'acide était fort, on aurait $[\ce{H3O+}] = C$.</span></li>
<li><span class="nt-copie-l">Le taux d'avancement final vaut $\tau = \dfrac{C}{[\ce{H3O+}]} = 25$.</span>{{< faux >}}C'est l'inverse&nbsp;: $\tau = \dfrac{[\ce{H3O+}]}{C} = 0{,}040$, soit 4&nbsp;%. Un taux d'avancement ne dépasse jamais 1.{{< /faux >}}</li>
<li><span class="nt-copie-l">Or un acide fort donnerait un pH de 2,0&nbsp;: l'acide est faible.</span></li>
<li><span class="nt-copie-l">L'équation est $\ce{CH3COOH + H2O -> CH3COO- + H3O+}$.</span>{{< faux >}}La réaction n'est pas totale&nbsp;: on écrit une <b>double flèche</b>, $\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$.{{< /faux >}}</li>
{{< /copie-eleve >}}

{{< copie-eleve titre="La langue seulement" enonce="La physique est juste. Quatre lignes contiennent une faute de français." >}}
<li><span class="nt-copie-l">Le système étudié est le thé contenu dans la tasse.</span></li>
<li><span class="nt-copie-l">Sa température et supérieure à celle de la pièce.</span>{{< faux >}}«&nbsp;Sa température <b>est</b> supérieure&nbsp;»&nbsp;: on peut dire «&nbsp;était&nbsp;», c'est donc le verbe.{{< /faux >}}</li>
<li><span class="nt-copie-l">Le thé cède de l'énergie à l'air qui l'entoure.</span></li>
<li><span class="nt-copie-l">Une partie des transferts thermiques ce fait par convection.</span>{{< faux >}}«&nbsp;<b>se</b> fait&nbsp;»&nbsp;: devant un verbe pronominal, c'est «&nbsp;se&nbsp;».{{< /faux >}}</li>
<li><span class="nt-copie-l">L'écart de température diminue peu à peu. Donc le flux aussi.</span>{{< faux >}}La seconde phrase n'a pas de verbe&nbsp;: «&nbsp;L'écart de température diminue peu à peu, donc le flux <b>diminue</b> aussi.&nbsp;»{{< /faux >}}</li>
<li><span class="nt-copie-l">Quelque soit la tasse, la température finale est celle de la pièce.</span>{{< faux >}}«&nbsp;<b>Quelle que</b> soit la tasse&nbsp;».{{< /faux >}}</li>
{{< /copie-eleve >}}

</div>

### «&nbsp;Le candidat est invité à prendre des initiatives&nbsp;» {.nt-h3}

Cette phrase annonce une question à plusieurs étapes, sans étapes indiquées. Elle précise que la démarche est évaluée <b>même si elle n'a pas abouti</b>&nbsp;: une page blanche est la seule mauvaise réponse.

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Méthode&nbsp;: partir de la fin</p>
<ol class="nt-steps">
<li><p><b>Qu'est-ce que je cherche&nbsp;?</b> L'écrire avec un symbole et une unité.</p></li>
<li><p><b>Quelle relation contient cette grandeur&nbsp;?</b> On obtient de nouvelles inconnues.</p></li>
<li><p><b>Où sont-elles&nbsp;?</b> Dans le texte, un document, un graphique, une question précédente. Sinon, on recommence l'étape 2.</p></li>
<li><p><b>Rédiger dans l'autre sens</b>, des données vers la réponse, en annonçant chaque étape par une phrase.</p></li>
<li><p><b>Conclure</b> en répondant à la question posée, et critiquer le résultat.</p></li>
</ol>
</div>

{{< bac titre="Sur un exemple&nbsp;: que vaut la vitesse de l'avion&nbsp;?" icone="fa-route" etiquette="S'entraîner" ouvert="1" >}}
<p>{{< sujet "24-PYCJ1ME1" "2" >}} On connaît les fréquences reçues à l'approche ($f_A = \pu{2,2 kHz}$) et à l'éloignement ($f_E = \pu{1,5 kHz}$), et la célérité du son. La fréquence du moteur n'est pas donnée.</p>
<ul>
<li><b>Je cherche</b> $v$.</li>
<li><b>Relation</b>&nbsp;: $f_A = f_0\dfrac{c}{c-v}$. Nouvelle inconnue&nbsp;: $f_0$.</li>
<li><b>Où est $f_0$&nbsp;?</b> Nulle part. Mais la seconde mesure donne une seconde équation&nbsp;: $f_E = f_0\dfrac{c}{c+v}$.</li>
<li><b>Deux équations, deux inconnues</b>&nbsp;: le quotient $\dfrac{f_A}{f_E}$ élimine $f_0$.</li>
</ul>
<p>Même si le calcul n'aboutit pas, ces quatre lignes montrent une démarche&nbsp;: il faut les écrire. La fin est dans <a href="/tspe/cours/doppler/">la page sur l'effet Doppler</a>.</p>
{{< /bac >}}

### Annexes, schémas et graphiques {.nt-h3}

<ul class="nt-facts">
<li>Les traits de construction <b>doivent rester visibles</b>&nbsp;: tangentes, projections en pointillés, valeurs lues sur les axes.</li>
<li>Rendre l'annexe avec la copie, même incomplète.</li>
<li>Nommer la méthode graphique dans la copie, en une phrase&nbsp;: «&nbsp;le volume équivalent est l'abscisse du maximum de la dérivée&nbsp;».</li>
<li>Une droite <b>passant par l'origine</b> traduit une proportionnalité&nbsp;; une droite quelconque, une fonction affine. Les deux mots ne sont pas interchangeables.</li>
<li>Pour une pente, choisir deux points <b>de la droite</b>, éloignés, et donner l'unité du quotient.</li>
</ul>

## Python&nbsp;: toujours les mêmes lignes {.nt-h2}

On ne demande jamais d'écrire un programme entier, mais de <b>compléter une ligne</b> ou d'expliquer ce qu'elle fait. Quatre cas couvrent presque tous les sujets&nbsp;:

<div class="nt-scroll"><table class="nt-t">
<thead><tr><th>On veut…</th><th>La ligne</th><th>Vu dans</th></tr></thead>
<tbody>
<tr><td>une vitesse, une accélération</td><td><code>vx.append((x[i+1]-x[i])/dt)</code></td><td>{{< sujet "25-PYCJ1AN1" "2" >}} {{< sujet "25-PYCJ1NC1" "1" >}}</td></tr>
<tr><td>une énergie</td><td><code>Ec.append(0.5*m*v[i]**2)</code></td><td>{{< sujet "25-PYCJ2NC1" "2" >}}</td></tr>
<tr><td>un volume équivalent, une quantité de matière</td><td><code>V_E = C_1*V_1/C_2</code></td><td>{{< sujet "25-PYCJ2ME1" "2" >}} {{< sujet "26-PYCJ2ME1" "1" >}}</td></tr>
<tr><td>traduire une condition</td><td><code>if y > Ha and x < L:</code></td><td>{{< sujet "24-PYCJ2ME1" "1" >}}</td></tr>
</tbody></table></div>

Les noms de variables sont définis en haut du programme&nbsp;: les réutiliser <b>exactement</b>. Les autres programmes du cours sont sur <a href="/tspe/python/">la page Python</a>.

## Une équation pour cinq chapitres {.nt-h2}

Condensateur, thermos, noyaux, cinétique, bille dans l'huile&nbsp;: la même équation différentielle, donc la même courbe, la même lecture de $\tau$ et la même vérification de solution. Bien la comprendre une fois, c'est réviser cinq chapitres.

{{< anim id="lab-equadiff" titre="Changez de chapitre&nbsp;: la courbe ne bouge pas" h="330" >}}Les traits orange mesurent l'écart qui reste à combler, à chaque nouvelle durée τ.{{< /anim >}}

{{< ordre titre="Vérifier qu'une fonction est solution" consigne=`On veut vérifier que $y(t) = y_\infty\left(1 - \mathrm{e}^{-t/\tau}\right)$ est solution de $\dfrac{\mathrm{d}y}{\mathrm{d}t} + \dfrac y\tau = \dfrac{y_\infty}{\tau}$.` >}}
<li>On dérive la fonction proposée&nbsp;: $\dfrac{\mathrm{d}y}{\mathrm{d}t} = \dfrac{y_\infty}{\tau}\,\mathrm{e}^{-t/\tau}$.</li>
<li>On calcule le second terme&nbsp;: $\dfrac y\tau = \dfrac{y_\infty}{\tau} - \dfrac{y_\infty}{\tau}\,\mathrm{e}^{-t/\tau}$.</li>
<li>On additionne&nbsp;: les deux exponentielles s'éliminent, il reste $\dfrac{y_\infty}{\tau}$.</li>
<li>C'est le second membre&nbsp;: la fonction est bien solution de l'équation différentielle.</li>
<li>On vérifie aussi la condition initiale&nbsp;: $y(0) = y_\infty(1 - 1) = 0$.</li>
{{< /ordre >}}

## Les dix dernières minutes {.nt-h2}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>La relecture qui rapporte</p>
<ul class="nt-facts">
<li>Chaque résultat a-t-il une <b>unité</b>&nbsp;?</li>
<li>Les <b>chiffres significatifs</b>&nbsp;: autant que la donnée la moins précise.</li>
<li>L'<b>ordre de grandeur</b> est-il plausible&nbsp;? Un avion à 6 500 km·h⁻¹ ou un ballon à 3 mm·s⁻¹ signalent une conversion oubliée.</li>
<li>Les <b>flèches</b> sur les vecteurs, les <b>charges</b> dans les équations, les <b>doubles flèches</b> des équilibres.</li>
<li>Les questions de cours laissées vides&nbsp;: une définition se tente toujours.</li>
<li>L'<b>orthographe</b>&nbsp;: accords du verbe avec son sujet, accords dans le groupe nominal, «&nbsp;a/à&nbsp;», «&nbsp;ou/où&nbsp;».</li>
<li>Les numéros des questions et les annexes.</li>
</ul>
</div>

## Tous les sujets, par chapitre {.nt-h2}

Énoncés officiels publiés par le ministère. Les chapitres renvoient aux pages de cours, où plusieurs extraits sont corrigés.

{{< index-sujets >}}
