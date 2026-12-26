+++
title = "Acide/Base"
draft = false
+++

<link rel="stylesheet" href="/css/cours.css">
<script src="/js/cours.js" defer></script>
<script src="/js/bac.js" defer></script>
<script src="/js/tspe-labs.js" defer></script>
<script src="/js/mol3d.js"></script>

<style>
.nt-acides3d { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin: 1em 0 0.4em; }
.nt-acides3d figure { margin: 0; text-align: center; }
.nt-acides3d .nt-mol3d { height: 160px; background: #fff; border-radius: 12px; border: 1px solid var(--line); }
.nt-acides3d figcaption { font-size: 0.88em; color: var(--slate); margin-top: 0.35em; line-height: 1.4; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<p>Le mode révision masque les mots-clés&nbsp;: essayez de les retrouver de mémoire, puis cliquez dessus pour vérifier.</p>
</div>

## Acides et bases selon Brønsted {.nt-h2}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>L'acide sulfurique $\ce{H2SO4}$, l'acide carbonique $\ce{H2CO3}$, l'acide chlorhydrique $\ce{HCl}$ et l'acide nitrique $\ce{HNO3}$&nbsp;: quel est le point commun de ces acides&nbsp;?</p>
</div>

<div class="nt-acides3d"><figure><div class="nt-mol3d" data-mol="h2so4" role="img" aria-label="Modèle moléculaire de l'acide sulfurique, en boules et bâtons, à faire tourner"></div><figcaption>l'acide sulfurique<br>$\ce{H2SO4}$</figcaption></figure><figure><div class="nt-mol3d" data-mol="h2co3" role="img" aria-label="Modèle moléculaire de l'acide carbonique, en boules et bâtons, à faire tourner"></div><figcaption>l'acide carbonique<br>$\ce{H2CO3}$</figcaption></figure><figure><div class="nt-mol3d" data-mol="hcl" role="img" aria-label="Modèle moléculaire de l'acide chlorhydrique, en boules et bâtons, à faire tourner"></div><figcaption>l'acide chlorhydrique<br>$\ce{HCl}$</figcaption></figure><figure><div class="nt-mol3d" data-mol="hno3" role="img" aria-label="Modèle moléculaire de l'acide nitrique, en boules et bâtons, à faire tourner"></div><figcaption>l'acide nitrique<br>$\ce{HNO3}$</figcaption></figure></div>
<p class="nt-cap">Atomes d'hydrogène en blanc, d'oxygène en rouge, de carbone en gris, d'azote en bleu, de soufre en jaune, de chlore en vert.</p>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la réponse</span></summary>
<div class="nt-d-body">
<p>Ils contiennent tous au moins un atome d'hydrogène.</p>
</div>
</details>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>La présence d'atomes d'hydrogène ne fait pas systématiquement d'une molécule un acide&nbsp;! Le méthane $\ce{CH4}$ ou l'éthanol $\ce{C2H5OH}$ en contiennent, mais ne sont pas des acides&nbsp;: il faut que la molécule puisse donner facilement cet atome d'hydrogène une fois dissoute dans l'eau.</p>
</div>

<div class="nt-grid">
<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition d'un acide de Brønsted</p>
<p>Espèce chimique capable de <span class="imp nt-hole">céder un ion hydrogène $\ce{H+}$</span>.</p>
</div>
<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition d'une base de Brønsted</p>
<p>Une espèce chimique capable de <span class="imp nt-hole">capter un ion hydrogène $\ce{H+}$</span>.</p>
</div>
</div>

## Couples acide-base {.nt-h2}

<p class="nt-lead">En cédant un <span style="color:#C026D3;font-weight:700;">proton</span>, un acide ${\color{#E11D48}\ce{AH}}$ se transforme en sa base conjuguée ${\color{#2A6BC4}\ce{A-}}$&nbsp;:</p>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Demi-équation acide-base</p>
<p class="nt-f-math">$${\color{#FCA5A5}\ce{AH}} = {\color{#93C5FD}\ce{A-}} + {\color{#F0ABFC}\ce{H+}}$$</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>$(\color{#E11D48}{\ce{AH}}\,/\,\color{#2A6BC4}{\ce{A-}})$ est un <span class="imp nt-hole">couple acide-base</span>.</p>
</div>

<div class="nt-grid">
<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple</p>
<p class="nt-center">$(\color{#E11D48}{\ce{CH3COOH}}\,/\,$<span class="nt-hole">$\color{#2A6BC4}{\ce{CH3COO-}}$</span>$)$</p>
<p class="nt-center">acide éthanoïque / ion éthanoate</p>
</div>
<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple</p>
<p class="nt-center">$($<span class="nt-hole">$\color{#E11D48}{\ce{NH4+}}$</span>$\,/\,\color{#2A6BC4}{\ce{NH3}})$</p>
<p class="nt-center">ion ammonium / ammoniac</p>
</div>
</div>

<p class="nt-lead">Les deux exemples précédents font partie de deux familles chimiques ayant des propriétés acidobasiques&nbsp;:</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li><span class="imp nt-hole">acide carboxylique / ion carboxylate</span>&nbsp;;</li>
<li><span class="imp nt-hole">ion ammonium / amine</span>.</li>
</ul>
</div>

<svg class='nt-svg nt-svg-m' viewBox='0 0 556 232' role='img' aria-label="Schémas de Lewis de l'acide carboxylique et de l'ion carboxylate : l'ion a perdu l'atome d'hydrogène du groupe –OH, et son atome d'oxygène porte un troisième doublet non liant et une charge négative"><rect x='1' y='1' width='241.0' height='229.53074360871938' rx='12' fill='#E11D48' fill-opacity='.06' stroke='#E11D48' stroke-opacity='.5'/><text x='121.5' y='26' font-size='14' text-anchor='middle' fill='#E11D48' font-family='system-ui, sans-serif'>acide carboxylique</text><g transform='translate(10.0,40.0)'><line x1='56.4' y1='90.8' x2='85.6' y2='90.8' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='101.9' y1='78.7' x2='116.5' y2='53.4' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='106.5' y1='81.3' x2='121.1' y2='56.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='104.2' y1='101.5' x2='118.8' y2='126.8' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='137.4' y1='137.5' x2='166.6' y2='137.5' stroke='#C026D3' stroke-width='1.6' stroke-linecap='round'/><text x='44.0' y='98.0' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>R</text><text x='98.0' y='98.0' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>C</text><text x='125.0' y='51.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>O</text><line x1='111.8' y1='33.1' x2='122.2' y2='27.1' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='141.0' y1='38.0' x2='141.0' y2='50.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='125.0' y='144.7' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>O</text><line x1='133.7' y1='152.2' x2='121.9' y2='154.3' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='112.0' y1='148.6' x2='107.9' y2='137.4' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='179.0' y='144.7' font-size='20' text-anchor='middle' fill='#C026D3' font-family='Georgia, "Times New Roman", serif'>H</text></g><g transform='translate(278.0,119.76537180435969)' stroke='#475569' stroke-width='1.4' fill='#475569'><line x1='-18' y1='-5' x2='16' y2='-5'/><polygon points='20,-5 13,-9 13,-1' stroke='none'/><line x1='18' y1='5' x2='-16' y2='5'/><polygon points='-20,5 -13,1 -13,9' stroke='none'/></g><rect x='314.0' y='1' width='241.0' height='229.53074360871938' rx='12' fill='#2A6BC4' fill-opacity='.06' stroke='#2A6BC4' stroke-opacity='.5'/><text x='434.5' y='26' font-size='14' text-anchor='middle' fill='#2A6BC4' font-family='system-ui, sans-serif'>ion carboxylate</text><g transform='translate(350.0,40.0)'><line x1='56.4' y1='90.8' x2='85.6' y2='90.8' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='101.9' y1='78.7' x2='116.5' y2='53.4' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='106.5' y1='81.3' x2='121.1' y2='56.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='104.2' y1='101.5' x2='118.8' y2='126.8' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='44.0' y='98.0' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>R</text><text x='98.0' y='98.0' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>C</text><text x='125.0' y='51.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>O</text><line x1='111.8' y1='33.1' x2='122.2' y2='27.1' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='141.0' y1='38.0' x2='141.0' y2='50.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='125.0' y='144.7' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>O</text><line x1='135.9' y1='124.3' x2='141.9' y2='134.7' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='138.2' y1='148.4' x2='127.8' y2='154.4' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='114.1' y1='150.7' x2='108.1' y2='140.3' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><circle cx='118.3' cy='162.6' r='5.4' fill='none' stroke='#1E293B' stroke-width='1.2'/><line x1='115.3' y1='162.6' x2='121.2' y2='162.6' stroke='#1E293B' stroke-width='1.3'/></g></svg>

<p class="nt-cap">Exemple&nbsp;: acide propanoïque $\ce{CH3-CH2-COOH}$ / ion propanoate $\ce{CH3-CH2-COO-}$. L'atome d'hydrogène cédé (en violet) est celui du groupe $\ce{-OH}$.</p>

<svg class='nt-svg nt-svg-m' viewBox='0 0 502 246' role='img' aria-label="Schémas de Lewis de l'ion ammonium et de l'amine : l'amine possède un doublet non liant sur l'atome d'azote ; en captant un ion hydrogène, elle forme une quatrième liaison et porte une charge positive"><rect x='1' y='1' width='214' height='244' rx='12' fill='#E11D48' fill-opacity='.06' stroke='#E11D48' stroke-opacity='.5'/><text x='108.0' y='26' font-size='14' text-anchor='middle' fill='#E11D48' font-family='system-ui, sans-serif'>ion ammonium</text><g transform='translate(10.0,40.0)'><line x1='56.4' y1='98.0' x2='85.6' y2='98.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='110.4' y1='98.0' x2='139.6' y2='98.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='98.0' y1='85.6' x2='98.0' y2='56.4' stroke='#C026D3' stroke-width='1.6' stroke-linecap='round'/><line x1='98.0' y1='110.4' x2='98.0' y2='139.6' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='44.0' y='105.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>R</text><text x='98.0' y='105.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>N</text><circle cx='116.4' cy='116.4' r='5.4' fill='none' stroke='#1E293B' stroke-width='1.2'/><line x1='113.4' y1='116.4' x2='119.4' y2='116.4' stroke='#1E293B' stroke-width='1.3'/><line x1='116.4' y1='113.4' x2='116.4' y2='119.4' stroke='#1E293B' stroke-width='1.3'/><text x='152.0' y='105.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>H</text><text x='98.0' y='51.2' font-size='20' text-anchor='middle' fill='#C026D3' font-family='Georgia, "Times New Roman", serif'>H</text><text x='98.0' y='159.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>H</text></g><g transform='translate(251,127.0)' stroke='#475569' stroke-width='1.4' fill='#475569'><line x1='-18' y1='-5' x2='16' y2='-5'/><polygon points='20,-5 13,-9 13,-1' stroke='none'/><line x1='18' y1='5' x2='-16' y2='5'/><polygon points='-20,5 -13,1 -13,9' stroke='none'/></g><rect x='287' y='1' width='214' height='244' rx='12' fill='#2A6BC4' fill-opacity='.06' stroke='#2A6BC4' stroke-opacity='.5'/><text x='394.0' y='26' font-size='14' text-anchor='middle' fill='#2A6BC4' font-family='system-ui, sans-serif'>amine</text><g transform='translate(296.0,67.0)'><line x1='56.4' y1='44.0' x2='85.6' y2='44.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='110.4' y1='44.0' x2='139.6' y2='44.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='98.0' y1='56.4' x2='98.0' y2='85.6' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='44.0' y='51.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>R</text><text x='98.0' y='51.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>N</text><line x1='92.0' y1='28.0' x2='104.0' y2='28.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='152.0' y='51.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>H</text><text x='98.0' y='105.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>H</text></g></svg>

<p class="nt-cap">Exemple&nbsp;: ion méthylammonium $\ce{CH3-NH3+}$ / méthylamine $\ce{CH3-NH2}$. En captant un ion $\ce{H+}$ grâce à son doublet non liant, l'atome d'azote de l'amine forme une quatrième liaison et porte une charge $+$.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Autre exemple</p>
<p class="nt-center">$(\color{#E11D48}{\ce{H2CO3}}\,/\,$<span class="nt-hole">$\color{#2A6BC4}{\ce{HCO3-}}$</span>$)$&nbsp;: acide carbonique / ion bicarbonate</p>
<p class="nt-center">$($<span class="nt-hole">$\color{#E11D48}{\ce{HCO3-}}$</span>$\,/\,\color{#2A6BC4}{\ce{CO3^2-}})$&nbsp;: ion bicarbonate / ion carbonate</p>
<p class="nt-note nt-center">L'ion bicarbonate est aussi appelé ion hydrogénocarbonate (son nom officiel).</p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>Que peut-on dire de l'acide carbonique $\color{#E11D48}{\ce{H2CO3}}$&nbsp;?</p>
</div>

<svg class='nt-svg nt-svg-s' viewBox='0 0 290 169' role='img' aria-label="Schéma de Lewis de l'acide carbonique : deux atomes d'hydrogène, en violet, liés à des atomes d'oxygène"><line x1='142.2' y1='85.6' x2='142.2' y2='56.4' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='147.4' y1='85.6' x2='147.4' y2='56.4' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='134.0' y1='104.2' x2='108.7' y2='118.8' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='155.5' y1='104.2' x2='180.8' y2='118.8' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='85.6' y1='125.0' x2='56.4' y2='125.0' stroke='#C026D3' stroke-width='1.6' stroke-linecap='round'/><line x1='203.9' y1='125.0' x2='233.1' y2='125.0' stroke='#C026D3' stroke-width='1.6' stroke-linecap='round'/><text x='144.8' y='105.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>C</text><text x='144.8' y='51.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>O</text><line x1='127.9' y1='41.2' x2='133.9' y2='30.8' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='155.6' y1='30.8' x2='161.6' y2='41.2' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='98.0' y='132.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>O</text><line x1='88.1' y1='111.1' x2='99.7' y2='108.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='107.9' y1='138.9' x2='96.3' y2='142.0' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='191.5' y='132.2' font-size='20' text-anchor='middle' fill='#1E293B' font-family='Georgia, "Times New Roman", serif'>O</text><line x1='193.2' y1='142.0' x2='181.6' y2='138.9' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><line x1='189.9' y1='108.0' x2='201.5' y2='111.1' stroke='#1E293B' stroke-width='1.6' stroke-linecap='round'/><text x='44.0' y='132.2' font-size='20' text-anchor='middle' fill='#C026D3' font-family='Georgia, "Times New Roman", serif'>H</text><text x='245.5' y='132.2' font-size='20' text-anchor='middle' fill='#C026D3' font-family='Georgia, "Times New Roman", serif'>H</text></svg>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Capable de céder successivement deux ions $\ce{H+}$, l'acide carbonique est un <span class="imp nt-hole">diacide</span>&nbsp;!</p>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarque</p>
<p>L'acide carbonique est formé par la réaction du dioxyde de carbone dissous avec l'eau&nbsp;:</p>
<p class="nt-center">$\ce{CO2 (aq) + H2O (\ell) -> H2CO3 (aq)}$</p>
<p>Il est responsable de l'acidification des océans&nbsp;!</p>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">L'acidification des océans</span></summary>
<div class="nt-d-body">
<p>Les océans absorbent environ le quart du dioxyde de carbone émis par les activités humaines. En se dissolvant, ce $\ce{CO2}$ forme de l'acide carbonique, qui cède des ions $\ce{H+}$ à l'eau&nbsp;: le pH de surface des océans est passé d'environ 8,2 avant l'ère industrielle à environ 8,1 aujourd'hui.</p>
<p>Cela paraît peu, mais le pH est une échelle logarithmique&nbsp;: une baisse de 0,1 correspond à une augmentation d'environ 25&nbsp;% de la concentration en ions oxonium. Les organismes qui fabriquent un squelette ou une coquille en carbonate de calcium (coraux, mollusques, certains planctons) en souffrent, car les ions carbonate $\ce{CO3^2-}$ dont ils ont besoin captent alors des ions $\ce{H+}$ et deviennent moins disponibles.</p>
</div>
</details>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi l'eau distillée du labo n'a-t-elle pas un pH de 7&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Lorsqu'on mesure le pH de l'eau distillée du labo, on trouve une valeur compris entre 5 et 6. Pourquoi pas 7&nbsp;?</p>
<p><b>La raison principale&nbsp;: le dioxyde de carbone de l'air.</b> Dès qu'elle est au contact de l'air (pendant sa production, son stockage dans la pissette ou pendant la mesure), l'eau dissout un peu de $\ce{CO2}$. Comme on vient de le voir, celui-ci forme de l'acide carbonique, qui cède des ions $\ce{H+}$ à l'eau&nbsp;: $\ce{[H3O+]}$ augmente et le pH diminue. Une eau en contact prolongé avec l'air atteint un pH voisin de 5,6&nbsp;: c'est d'ailleurs le pH naturel de l'eau de pluie, avant toute pollution.</p>
<p><b>Une mesure délicate.</b> L'eau distillée conduit très mal le courant, ce qui rend la mesure au pH-mètre lente et instable&nbsp;: il faut attendre longtemps que la valeur se stabilise.</p>
<p><b>Un 7 qui dépend de la température.</b> Enfin, le pH d'une eau parfaitement pure ne vaut exactement 7 qu'à 25&nbsp;°C&nbsp;: il vaut environ 7,5 à 0&nbsp;°C et 6,1 à 100&nbsp;°C, alors que l'eau reste neutre. Pour obtenir une eau proche de pH 7, on peut la faire bouillir (ce qui chasse le $\ce{CO2}$ dissous), puis la laisser refroidir à l'abri de l'air.</p>
</div>
</details>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Question</p>
<p>Et que peut-on dire de l'ion bicarbonate $\ce{HCO3-}$&nbsp;?</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>C'est à la fois la base de l'acide carbonique et l'acide de l'ion carbonate. On dit qu'il s'agit d'une espèce <span class="imp nt-hole">amphotère</span> ou d'un <span class="imp nt-hole">ampholyte</span>.</p>
<p class="nt-note">«&nbsp;Amphotère&nbsp;» est l'adjectif, «&nbsp;ampholyte&nbsp;» le nom correspondant.</p>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarque</p>
<p>Le caractère amphotère de l'ion bicarbonate lui permet de jouer un rôle de <b>tampon</b>.</p>
<p>Une <b>solution tampon</b> est une solution dont le pH varie peu lors de l'addition d'une petite quantité d'un acide, d'une base ou lors d'une légère dilution.</p>
<p>Dans le sang, l'ion bicarbonate participe ainsi à la régulation du pH (maintenu entre 7,35 et 7,45).</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-droplet"></i>Dernier exemple</p>
<p class="nt-center">$(\color{#E11D48}{\ce{H3O+}}\,/\,$<span class="nt-hole">$\color{#2A6BC4}{\ce{H2O}}$</span>$)$&nbsp;: <span class="imp nt-hole">ion oxonium</span> / <u>eau</u></p>
<p class="nt-center">$($<span class="nt-hole">$\color{#E11D48}{\ce{H2O}}$</span>$\,/\,\color{#2A6BC4}{\ce{HO-}})$&nbsp;: <u>eau</u> / <span class="imp nt-hole">ion hydroxyde</span></p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>Que peut-on dire de l'eau&nbsp;? L'eau est une espèce <span class="imp nt-hole">amphotère</span>, ou encore un <span class="imp nt-hole">ampholyte</span>.</p>
</div>

<div class="nt-lab" id="lab-couples">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Acide, base ou les deux&nbsp;?</p>
<p class="nt-note">Cliquez sur une espèce pour voir le ou les couples auxquels elle appartient.</p>
<div class="nt-btns">
<button type="button" class="nt-btn" data-sp="CH3COOH"></button>
<button type="button" class="nt-btn" data-sp="CH3COO^-"></button>
<button type="button" class="nt-btn" data-sp="NH4^+"></button>
<button type="button" class="nt-btn" data-sp="NH3"></button>
<button type="button" class="nt-btn" data-sp="H2CO3"></button>
<button type="button" class="nt-btn" data-sp="HCO3^-"></button>
<button type="button" class="nt-btn" data-sp="CO3^2-"></button>
<button type="button" class="nt-btn" data-sp="H3O^+"></button>
<button type="button" class="nt-btn" data-sp="H2O"></button>
<button type="button" class="nt-btn" data-sp="HO^-"></button>
</div>
<div class="nt-couple-out" aria-live="polite"></div>
</div>

## Réaction acido-basique {.nt-h2}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>C'est la réaction entre l'<span class="imp nt-hole">acide d'un couple</span> et la <span class="imp nt-hole">base d'un autre couple</span>.</p>
<p>Il y a alors échange d'<b style="color:#C026D3;">un ion hydrogène $\ce{H+}$</b> donné par l'acide et capté par la base.</p>
</div>

<p class="nt-lead">Soient les couples $({\color{#E11D48}\ce{AH}}/\ce{A-})$ et $(\ce{BH}/{\color{#2A6BC4}\ce{B-}})$, la réaction entre ${\color{#E11D48}\ce{AH}}$ et ${\color{#2A6BC4}\ce{B-}}$ s'écrit&nbsp;:</p>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Réaction acide-base</p>
<p class="nt-f-math">$${\color{#FCA5A5}\ce{AH}} \; + \; {\color{#93C5FD}\ce{B-}} \ce{->} \ce{A-} + \ce{BH}$$</p>
</div>

<div class="nt-lab" id="lab-transfert">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Un ion hydrogène passe de l'acide à la base</p>
<svg class="nt-svg" viewBox="0 0 640 190" role="img" aria-label="Animation : l'ion hydrogène H+ quitte l'acide et rejoint la base"></svg>
<p class="nt-eq" aria-live="polite"></p>
<p class="nt-note nt-center nt-cp"></p>
<div class="nt-ctrl">Réaction&nbsp;:
<div class="nt-seg" role="radiogroup">
<label><input type="radio" name="reac" value="gen" checked><span>cas général</span></label>
<label><input type="radio" name="reac" value="nh3"><span>acide éthanoïque + ammoniac</span></label>
<label><input type="radio" name="reac" value="eau"><span>ammoniac + eau</span></label>
<label><input type="radio" name="reac" value="eth"><span>acide éthanoïque + eau</span></label>
</div>
</div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="play"><i class="fa-solid fa-play"></i>&nbsp; Lancer l'échange</button></div>
<p class="nt-msg">L'acide devient sa base conjuguée, la base devient son acide conjugué&nbsp;: une réaction acide-base met toujours en jeu deux couples.</p>
</div>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-list-ol"></i>Méthode&nbsp;: écrire l'équation d'une réaction acide-base</p>
<ol class="nt-steps">
<li><p>Repérer l'acide et la base qui réagissent, et les couples auxquels ils appartiennent.</p></li>
<li><p>Écrire la demi-équation de chaque couple, dans le sens où l'acide cède l'ion $\ce{H+}$ et où la base le capte.</p></li>
<li><p>Additionner les deux demi-équations&nbsp;: l'ion $\ce{H+}$ cédé par l'un est capté par l'autre, il disparaît du bilan.</p></li>
</ol>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Remarque</p>
<p>C'est la même méthode que pour l'écriture d'une réaction d'oxydoréduction où l'échange d'électrons est remplacé par une échange de protons. Mais dans le cas acido-basique, il n'y a systématiquement qu'un seul ion $\ce{H+}$ échangé entre l'acide et la base conjuguée et rien d'autre n'est à équilibrer. C'est tellement simple que la méthode paraît inutile. Elle ne sert que si on demande de justifier l'équation de réaction.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple 1</p>
<p>Écrire la réaction entre l'ammoniac $\color{#2A6BC4}{\ce{NH3}}$ et l'acide éthanoïque $\color{#E11D48}{\ce{CH3COOH}}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p>Les deux couples acide-base mis en jeu&nbsp;: $(\ce{NH4+}/{\color{#2A6BC4}\ce{NH3}})$ et $({\color{#E11D48}\ce{CH3COOH}}/\ce{CH3COO-})$.</p>
<p>Demi-équations&nbsp;:</p>
<ul style="margin-top:0em; margin-bottom:0em;">
<li>${\color{#E11D48}\ce{CH3COOH}} = \ce{CH3COO-} + {\color{#C026D3}\ce{H+}}$</li>
<li>${\color{#2A6BC4}\ce{NH3}} + {\color{#C026D3}\ce{H+}} = \ce{NH4+}$</li>
</ul>
<p>En les additionnant, on obtient&nbsp;:</p>
<p class="nt-center">${\color{#E11D48}\ce{CH3COOH}} + {\color{#2A6BC4}\ce{NH3}} \ce{->} \ce{CH3COO-} + \ce{NH4+}$</p>
</div>
</details>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple 2</p>
<p>Écrire la réaction entre l'ammoniac $\ce{NH3}$ et l'eau $\ce{H2O}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p>Les trois couples acide-base mis en jeu&nbsp;: $(\ce{NH4+}/\ce{NH3})$, $(\ce{H3O+}/\ce{H2O})$ et $(\ce{H2O}/\ce{HO-})$.</p>
<p>L'ammoniac est une base&nbsp;: il réagit avec l'eau jouant le rôle d'acide, donc avec le couple $(\ce{H2O}/\ce{HO-})$.</p>
<p class="nt-center">$\ce{H2O + NH3 -> HO- + NH4+}$</p>
</div>
</details>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple 3</p>
<p>Écrire la réaction entre l'acide éthanoïque $\ce{CH3COOH}$ et l'eau $\ce{H2O}$.</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p>L'acide éthanoïque est un acide&nbsp;: il réagit avec l'eau jouant le rôle de base, donc avec le couple $(\ce{H3O+}/\ce{H2O})$.</p>
<p class="nt-center">$\ce{CH3COOH + H2O -> CH3COO- + H3O+}$</p>
</div>
</details>

## Le potentiel hydrogène (pH) {.nt-h2}

<svg class="nt-svg" viewBox="0 0 750 270" role="img" aria-label="Échelle de pH de 0 à 14 avec des exemples de la vie courante"><defs><linearGradient id="gPH" x1="0" x2="1"><stop offset="0.000" stop-color="#C62828"/><stop offset="0.143" stop-color="#E53935"/><stop offset="0.286" stop-color="#FB8C00"/><stop offset="0.429" stop-color="#FDD835"/><stop offset="0.500" stop-color="#43A047"/><stop offset="0.643" stop-color="#00897B"/><stop offset="0.786" stop-color="#1E88E5"/><stop offset="0.929" stop-color="#5E35B1"/><stop offset="1.000" stop-color="#4A148C"/></linearGradient></defs><rect x="50" y="120" width="644" height="26" rx="13" fill="url(#gPH)"/><text x="50" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">0</text><text x="96" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">1</text><text x="142" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">2</text><text x="188" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">3</text><text x="234" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">4</text><text x="280" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">5</text><text x="326" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">6</text><text x="372" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">7</text><text x="418" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">8</text><text x="464" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">9</text><text x="510" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">10</text><text x="556" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">11</text><text x="602" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">12</text><text x="648" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">13</text><text x="694" y="166" font-size="13" text-anchor="middle" fill="var(--ink)" font-weight="700">14</text><line x1="119.0" y1="102" x2="119.0" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="119.0" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="119.0" y="96" font-size="12.5" text-anchor="middle" fill="var(--ink)">suc gastrique</text><line x1="160.4" y1="78" x2="160.4" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="160.4" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="160.4" y="72" font-size="12.5" text-anchor="middle" fill="var(--ink)">jus de citron</text><line x1="183.4" y1="54" x2="183.4" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="183.4" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="183.4" y="48" font-size="12.5" text-anchor="middle" fill="var(--ink)">vinaigre</text><line x1="280.0" y1="102" x2="280.0" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="280.0" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="280.0" y="96" font-size="12.5" text-anchor="middle" fill="var(--ink)">café</text><line x1="372.0" y1="102" x2="372.0" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="372.0" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="372.0" y="96" font-size="12.5" text-anchor="middle" fill="var(--ink)">eau pure</text><line x1="390.4" y1="78" x2="390.4" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="390.4" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="390.4" y="72" font-size="12.5" text-anchor="middle" fill="var(--ink)">sang</text><line x1="422.6" y1="54" x2="422.6" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="422.6" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="422.6" y="48" font-size="12.5" text-anchor="middle" fill="var(--ink)">eau de mer</text><line x1="602.0" y1="102" x2="602.0" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="602.0" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="602.0" y="96" font-size="12.5" text-anchor="middle" fill="var(--ink)">eau de Javel</text><line x1="671.0" y1="78" x2="671.0" y2="118" stroke="var(--muted)" stroke-dasharray="2 2"/><circle cx="671.0" cy="133" r="4" fill="#fff" stroke="var(--ink)" stroke-width="1.5"/><text x="671.0" y="72" font-size="12.5" text-anchor="middle" fill="var(--ink)">déboucheur</text><text x="197.2" y="200" font-size="14" text-anchor="middle" fill="#C62828" font-weight="700">solution acide</text><text x="372.0" y="200" font-size="14" text-anchor="middle" fill="#2E7D32" font-weight="700">neutre</text><text x="546.8" y="200" font-size="14" text-anchor="middle" fill="#4527A0" font-weight="700">solution basique</text><line x1="50" y1="214" x2="362.8" y2="214" stroke="#C62828" stroke-width="2"/><line x1="381.2" y1="214" x2="694" y2="214" stroke="#4527A0" stroke-width="2"/><text x="372.0" y="246" font-size="12" text-anchor="middle" fill="var(--slate)">valeurs approximatives, à 25 °C</text></svg>

<p class="nt-lead">Lorsqu'une espèce acide $\ce{AH}$ est ajoutée à une solution aqueuse, l'acide cède un ion hydrogène à l'eau qui forme un ion oxonium $\ce{H3O+}$.</p>

<div class="nt-grid">
<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>ajout de $\ce{AH}$ $\Rightarrow$ $\ce{[H3O+]}$ <span class="imp nt-hole">➚</span></p>
<p>Et on sait aussi que si on ajoute une espèce acide ($\ce{AH}$) en solution, $\text{pH}$ <span class="imp nt-hole">➘</span></p>
</div>
<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p><b>Le $\text{pH}$ est lié à la concentration en ions oxonium $\ce{[H3O+]}$.</b></p>
<p>Quand l'un augmente, l'autre <span class="imp nt-hole">diminue</span>.</p>
</div>
</div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Définition du pH</p>
<p class="nt-f-math">$$\text{pH} = -\log\left(\frac{\ce{[H3O+]}}{c^\circ}\right)$$</p>
<div class="nt-f-units"><span>le pH est <span class="nt-hole">sans unité</span></span><span>$c^\circ = \pu{1 mol*L-1}$ (concentration standard)</span></div>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-calculator"></i>À la calculatrice</p>
<p>On utilise la touche <kbd>log</kbd> (logarithme décimal), puis on change le signe. Le logarithme décimal «&nbsp;donne l'exposant&nbsp;» d'une puissance de 10&nbsp;: c'est pourquoi un pH de 3 correspond à une concentration de $10^{-3}\ \pu{mol*L-1}$.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemples</p>
<ul class="nt-facts">
<li>Si $\ce{[H3O+]}=\pu{1,0E-8 mol*L-1}$, $\text{pH}=$ <span class="imp nt-hole">$8{,}0$</span></li>
<li>Si $\ce{[H3O+]}=\pu{1,00E-12 mol*L-1}$, $\text{pH}=$ <span class="imp nt-hole">$12{,}0$</span></li>
<li>Si $\ce{[H3O+]}=\pu{2,5E-2 mol*L-1}$, $\text{pH}=$ <span class="imp nt-hole">$1{,}6$</span></li>
<li>Si $\ce{[H3O+]}=\pu{8,4E-13 mol*L-1}$, $\text{pH}=$ <span class="imp nt-hole">$12{,}1$</span></li>
</ul>
</div>

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Précision sur la précision</p>
<p>On écrit généralement le pH avec <b>un seul chiffre après la virgule</b>.<br>
En effet, les mesures de pH les plus courantes (pH-mètre de lycée) sont précises à 0,1 près environ&nbsp;: écrire davantage de décimales n'aurait pas de sens.</p>

<p>Mathématiquement, un pH avec un chiffre après la virgule implique une concentration à un seul chiffre significatif. Mais en pratique, les grilles de correction du Bac tolèrent ou attendent souvent qu'on garde <b>deux chiffres significatifs sur la concentration</b>, même si c'est mathématiquement abusif.</p>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Pourquoi un seul chiffre significatif théoriquement&nbsp;?</span></summary>
<div class="nt-d-body">
<p>La partie entière du pH ne renseigne que sur l'ordre de grandeur de la concentration, donc seulement sur la puissance de 10 de la notation scientifique. La mantisse reste, elle, encore indéterminée.<br>
Ce n'est qu'à partir du premier chiffre après la virgule sur la valeur du pH qu'elle commence à se préciser. Et s'il n'y a qu'un seul chiffre après la virgule, $\ce{[H3O+]}$ n'a donc théoriquement droit qu'à un chiffre significatif.</p>
</div>
</details>

<p class="nt-lead">Pour obtenir $\ce{[H3O+]}$ à partir du $\text{pH}$&nbsp;?</p>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Formule</p>
<p class="nt-f-math">$$\ce{[H3O+]} = c^\circ\times10^{-\text{pH}}$$</p>
</div>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-calculator"></i>À la calculatrice</p>
<p>On utilise la touche <kbd>10<sup>x</sup></kbd>, souvent accessible par <kbd>2nde</kbd> puis <kbd>log</kbd>, sans oublier le signe «&nbsp;−&nbsp;» devant le pH.</p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemples</p>
<ul class="nt-facts">
<li>Si $\text{pH}=7{,}0$, $\ce{[H3O+]}=$ <span class="imp nt-hole">$\pu{1,0E-7 mol*L-1}$</span></li>
<li>Si $\text{pH}=1{,}0$, $\ce{[H3O+]}=$ <span class="imp nt-hole">$\pu{1,0E-1 mol*L-1}$</span></li>
<li>Si $\text{pH}=9{,}8$, $\ce{[H3O+]}=$ <span class="imp nt-hole">$\pu{1,6E-10 mol*L-1}$</span></li>
<li>Si $\text{pH}=0{,}5$, $\ce{[H3O+]}=$ <span class="imp nt-hole">$\pu{3,2E-1 mol*L-1}$</span></li>
</ul>
</div>

<div class="nt-lab" id="lab-ph">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Du pH à la concentration, et aux couleurs</p>
<svg class="nt-svg" viewBox="0 0 750 175" role="img" aria-label="Correspondance entre le pH et la concentration en ions oxonium"><defs><linearGradient id="gPH2" x1="0" x2="1"><stop offset="0.000" stop-color="#C62828"/><stop offset="0.143" stop-color="#E53935"/><stop offset="0.286" stop-color="#FB8C00"/><stop offset="0.429" stop-color="#FDD835"/><stop offset="0.500" stop-color="#43A047"/><stop offset="0.643" stop-color="#00897B"/><stop offset="0.786" stop-color="#1E88E5"/><stop offset="0.929" stop-color="#5E35B1"/><stop offset="1.000" stop-color="#4A148C"/></linearGradient></defs><text x="375" y="18" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">pH : chaque graduation ajoute 1</text><rect x="50" y="62" width="644" height="14" rx="7" fill="url(#gPH2)"/><line x1="50" y1="56" x2="50" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="50" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">0</text><text x="50" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">1</text><line x1="96" y1="56" x2="96" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="96" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">1</text><text x="96" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−1</tspan></text><line x1="142" y1="56" x2="142" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="142" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">2</text><text x="142" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−2</tspan></text><line x1="188" y1="56" x2="188" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="188" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">3</text><text x="188" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−3</tspan></text><line x1="234" y1="56" x2="234" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="234" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">4</text><text x="234" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−4</tspan></text><line x1="280" y1="56" x2="280" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="280" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">5</text><text x="280" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−5</tspan></text><line x1="326" y1="56" x2="326" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="326" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">6</text><text x="326" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−6</tspan></text><line x1="372" y1="56" x2="372" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="372" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">7</text><text x="372" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−7</tspan></text><line x1="418" y1="56" x2="418" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="418" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">8</text><text x="418" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−8</tspan></text><line x1="464" y1="56" x2="464" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="464" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">9</text><text x="464" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−9</tspan></text><line x1="510" y1="56" x2="510" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="510" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">10</text><text x="510" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−10</tspan></text><line x1="556" y1="56" x2="556" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="556" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">11</text><text x="556" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−11</tspan></text><line x1="602" y1="56" x2="602" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="602" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">12</text><text x="602" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−12</tspan></text><line x1="648" y1="56" x2="648" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="648" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">13</text><text x="648" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−13</tspan></text><line x1="694" y1="56" x2="694" y2="82" stroke="var(--ink)" stroke-width="1.2"/><text x="694" y="46" font-size="13" text-anchor="middle" fill="var(--blue)" font-weight="700">14</text><text x="694" y="102" font-size="12" text-anchor="middle" fill="var(--rose)">10<tspan dy="-7" font-size="9">−14</tspan></text><text x="375" y="134" font-size="13" text-anchor="middle" fill="var(--rose)" font-weight="700">[H₃O⁺] (mol·L⁻¹) : chaque graduation divise la concentration par 10</text><g class="lab-mark" transform="translate(372,0)"><path d="M-8,50 L8,50 L0,61 z" fill="var(--ink)"/><line x1="0" y1="58" x2="0" y2="82" stroke="var(--ink)" stroke-width="3"/></g></svg>
<label class="nt-ctrl">pH de la solution&nbsp;: <b class="out-ph"></b><input type="range" min="0" max="14" step="0.1" value="7"></label>
<div class="nt-read" aria-live="polite"><span>$\ce{[H3O+]}$ = <b class="out-c"></b></span></div>
<svg class="nt-svg nt-svg-s" viewBox="0 0 420 190" role="img" aria-label="Bécher contenant du jus de chou rouge et bandelette de papier pH, dont les couleurs dépendent du pH"><path class="liq" d="M58,70 L58,160 Q58,174 72,174 L148,174 Q162,174 162,160 L162,70 Z" fill="#6A5ACD"/><path d="M50,30 L50,160 Q50,180 70,180 L150,180 Q170,180 170,160 L170,30" fill="none" stroke="var(--slate)" stroke-width="3"/><line x1="44" y1="30" x2="56" y2="30" stroke="var(--slate)" stroke-width="3"/><text x="110" y="20" font-size="12.5" text-anchor="middle" fill="var(--slate)">jus de chou rouge</text><rect x="270" y="20" width="44" height="160" rx="6" fill="#F8FAFC" stroke="var(--slate)" stroke-width="1.5"/><rect class="strip" x="274" y="110" width="36" height="66" rx="3" fill="#43A047"/><text x="292" y="12" font-size="12.5" text-anchor="middle" fill="var(--slate)">papier pH</text></svg>
<p class="nt-msg" aria-live="polite"></p>
<p class="nt-note">Couleurs approximatives du jus de chou rouge (indicateur coloré naturel) et d'un papier pH universel.</p>
</div>

### Comment mesure-t-on le pH&nbsp;? {.nt-h3}

<div class="nt-grid">
<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-gauge-high"></i>pH-mètre</p>
<p>Une sonde plongée dans la solution, reliée à un boîtier qui affiche directement le pH. C'est la méthode la plus précise (au dixième près environ), à condition d'étalonner l'appareil avec des solutions de pH connu.</p>
</div>
<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-note-sticky"></i>Papier pH, bandelette test</p>
<p>Un papier imprégné d'un mélange d'indicateurs colorés, qui change de couleur selon le pH. On compare sa couleur à une échelle de teintes&nbsp;: rapide mais peu précis (à l'unité près environ).</p>
</div>
</div>

<div style="position:relative;margin-left:auto;margin-right:auto;width:500px;max-width:100%;margin-bottom:-1em;margin-top:-1em;">
<img src="/montagephmetre.png" style="box-shadow:none;background:none;">
</div>

<div class="nt-b nt-proto">
<p class="nt-tag"><i class="fa-solid fa-flask-vial"></i>Protocole&nbsp;: mesurer le pH d'une solution au pH-mètre</p>
<p class="nt-proto-legend"><span><span class="nt-must">surligné</span>&nbsp;: à écrire sur une copie</span><span class="nt-ece">gestes utiles en TP</span></p>
<ol class="nt-steps">
<li><p><span class="nt-must">Étalonner le pH-mètre avec deux solutions tampons de pH connu</span>&nbsp;: d'abord le tampon de pH 7, puis le tampon de pH 4 si l'on mesure des solutions acides, ou de pH 10 si l'on mesure des solutions basiques.</p>
<p class="nt-ece">Les solutions tampons doivent être à la même température que les solutions à mesurer. Suivre la procédure de l'appareil (touche «&nbsp;CAL&nbsp;»), et rincer la sonde entre les deux tampons.</p></li>
<li><p><span class="nt-must">Rincer la sonde à l'eau distillée</span>, puis la sécher en la tamponnant délicatement avec du papier absorbant.</p>
<p class="nt-ece">Rincer au-dessus d'un bécher «&nbsp;poubelle&nbsp;», avec la pissette. Ne jamais frotter le bulbe&nbsp;: la membrane de verre est fragile, et le frottement la charge électriquement, ce qui fausse la mesure.</p></li>
<li><p><span class="nt-must">Plonger la sonde dans la solution</span>, de façon que le bulbe et la jonction poreuse soient immergés.</p>
<p class="nt-ece">La sonde ne doit toucher ni le fond, ni les parois du bécher, ni le barreau aimanté&nbsp;: la tenir avec une pince. Si l'on agite, le faire doucement, sans tourbillon ni bulles près du bulbe.</p></li>
<li><p><span class="nt-must">Attendre la stabilisation de l'affichage, puis lire le pH</span>.</p>
<p class="nt-ece">Noter la valeur avec le nombre de chiffres significatifs adapté (généralement au dixième, parfois au centième), sans oublier qu'elle n'est valable qu'à la température de mesure.</p></li>
<li><p><span class="nt-must">Rincer la sonde à l'eau distillée après la mesure</span>, et la ranger dans sa solution de conservation.</p>
<p class="nt-ece">La sonde se conserve dans une solution de chlorure de potassium (souvent dans son capuchon), jamais à sec ni dans de l'eau distillée, qui l'abîmerait à la longue.</p></li>
</ol>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Comment fonctionne une sonde de pH&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Une sonde de pH ne «&nbsp;compte&nbsp;» pas les ions oxonium&nbsp;: elle mesure une <b>tension électrique</b>, qui dépend du pH. On l'appelle électrode combinée, car elle réunit deux électrodes dans un même tube.</p>
<svg class='nt-svg nt-svg-m' viewBox='0 0 560 470' role='img' aria-label="Coupe d'une électrode combinée : au centre, l'électrode de verre (fil d'argent dans une solution de pH fixé, fermée par le bulbe de verre) ; autour, l'électrode de référence (fil d'argent dans une solution de chlorure de potassium, reliée à la solution par une jonction poreuse)"><rect x='120' y='20' width='80' height='60' rx='6' fill='#1E293B'/><path d='M160,20 C160,5 180,0 200,0' fill='none' stroke='#1E293B' stroke-width='4'/><path d='M126,80 L126,380 Q126,392 138,392 L182,392 Q194,392 194,380 L194,80' fill='#DCFCE7' stroke='#475569' stroke-width='1.4'/><path d='M150,80 L150,392 M170,80 L170,392' fill='none' stroke='#475569' stroke-width='1.2'/><path d='M151,90 L151,392 L169,392 L169,90 Z' fill='#FEF3C7'/><circle cx='160' cy='410' r='24' fill='#FEF3C7' stroke='#0EA5E9' stroke-width='2'/><rect x='150' y='388' width='20' height='8' fill='#FEF3C7'/><line x1='160' y1='80' x2='160' y2='400' stroke='#64748B' stroke-width='2'/><ellipse cx='160' cy='402' rx='3' ry='7' fill='#78716C'/><line x1='138' y1='80' x2='138' y2='300' stroke='#64748B' stroke-width='2'/><ellipse cx='138' cy='302' rx='3' ry='7' fill='#78716C'/><rect x='190' y='350' width='8' height='14' fill='#A8A29E' stroke='#57534E'/><path d='M60,330 L60,455 L300,455 L300,330' fill='none' stroke='#94A3B8' stroke-width='1' stroke-dasharray='4 3'/><text x='70' y='448' font-size='12' fill='#0369A1' font-family='system-ui, sans-serif'>solution testée</text><line x1='200' y1='40' x2='300' y2='40' stroke='#475569' stroke-width='1'/><text x='306' y='44' font-size='13' fill='#334155' font-family='system-ui, sans-serif'>câble vers le pH-mètre</text><line x1='138' y1='200' x2='300' y2='110' stroke='#475569' stroke-width='1'/><text x='306' y='114' font-size='13' fill='#334155' font-family='system-ui, sans-serif'>électrode de référence</text><text x='306' y='130' font-size='11.5' fill='#64748B' font-family='system-ui, sans-serif'>fil d’argent recouvert de chlorure d’argent</text><line x1='190' y1='230' x2='300' y2='170' stroke='#475569' stroke-width='1'/><text x='306' y='174' font-size='13' fill='#334155' font-family='system-ui, sans-serif'>solution de chlorure de potassium</text><text x='306' y='190' font-size='11.5' fill='#64748B' font-family='system-ui, sans-serif'>concentrée (KCl)</text><line x1='160' y1='260' x2='300' y2='230' stroke='#475569' stroke-width='1'/><text x='306' y='234' font-size='13' fill='#334155' font-family='system-ui, sans-serif'>électrode interne</text><text x='306' y='250' font-size='11.5' fill='#64748B' font-family='system-ui, sans-serif'>fil d’argent recouvert de chlorure d’argent</text><line x1='166' y1='330' x2='300' y2='290' stroke='#475569' stroke-width='1'/><text x='306' y='294' font-size='13' fill='#334155' font-family='system-ui, sans-serif'>solution interne de pH fixé</text><line x1='198' y1='357' x2='300' y2='350' stroke='#475569' stroke-width='1'/><text x='306' y='354' font-size='13' fill='#334155' font-family='system-ui, sans-serif'>jonction poreuse</text><text x='306' y='370' font-size='11.5' fill='#64748B' font-family='system-ui, sans-serif'>laisse passer les ions</text><line x1='182' y1='418' x2='300' y2='405' stroke='#475569' stroke-width='1'/><text x='306' y='409' font-size='13' fill='#334155' font-family='system-ui, sans-serif'>membrane de verre (bulbe)</text><text x='306' y='425' font-size='11.5' fill='#64748B' font-family='system-ui, sans-serif'>sensible aux ions oxonium</text></svg>
<ul class="nt-facts">
<li><b>L'électrode de verre</b>, au centre, se termine par un bulbe de verre très mince. Ce verre spécial échange des ions avec les solutions qui le baignent, à l'intérieur comme à l'extérieur&nbsp;: il apparaît une tension entre ses deux faces, qui dépend de la différence de pH entre la solution testée et la solution interne, de pH fixé.</li>
<li><b>L'électrode de référence</b>, autour, plonge dans une solution de chlorure de potassium&nbsp;: elle fournit une tension de référence, qui ne dépend pas de la solution testée. La jonction poreuse laisse passer les ions et ferme le circuit électrique.</li>
<li><b>Le pH-mètre</b> est en fait un voltmètre très particulier&nbsp;: le verre du bulbe est si peu conducteur (sa résistance électrique atteint une centaine de mégaohms) qu'il faut un appareil qui ne prélève presque aucun courant. Il convertit ensuite la tension en pH.</li>
</ul>
<p>À 25&nbsp;°C, la tension diminue d'environ 59&nbsp;mV quand le pH augmente d'une unité. C'est une conséquence de la loi de Nernst&nbsp;: la pente vaut $\dfrac{RT\ln 10}{\mathcal{F}}$, où $R$ est la constante des gaz parfaits, $T$ la température absolue et $\mathcal{F}$ la constante de Faraday. Elle dépend donc de la température, d'où la sonde de température de nombreux pH-mètres.</p>
<svg class='nt-svg nt-svg-m' viewBox='0 0 560 300' role='img' aria-label="Tension délivrée par la sonde en fonction du pH à 25 degrés : une droite décroissante qui passe par zéro à pH 7, de pente moins 59 millivolts par unité de pH"><line x1='60' y1='20' x2='60' y2='280' stroke='#E2E8F0'/><text x='60' y='296' font-size='11' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>0</text><line x1='124' y1='20' x2='124' y2='280' stroke='#E2E8F0'/><text x='124' y='296' font-size='11' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>2</text><line x1='188' y1='20' x2='188' y2='280' stroke='#E2E8F0'/><text x='188' y='296' font-size='11' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>4</text><line x1='252' y1='20' x2='252' y2='280' stroke='#E2E8F0'/><text x='252' y='296' font-size='11' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>6</text><line x1='316' y1='20' x2='316' y2='280' stroke='#E2E8F0'/><text x='316' y='296' font-size='11' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>8</text><line x1='380' y1='20' x2='380' y2='280' stroke='#E2E8F0'/><text x='380' y='296' font-size='11' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>10</text><line x1='444' y1='20' x2='444' y2='280' stroke='#E2E8F0'/><text x='444' y='296' font-size='11' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>12</text><line x1='508' y1='20' x2='508' y2='280' stroke='#E2E8F0'/><text x='508' y='296' font-size='11' text-anchor='middle' fill='#475569' font-family='system-ui, sans-serif'>14</text><line x1='60' y1='278.0' x2='508' y2='278.0' stroke='#E2E8F0'/><text x='54' y='282.0' font-size='11' text-anchor='end' fill='#475569' font-family='system-ui, sans-serif'>−400</text><line x1='60' y1='214.0' x2='508' y2='214.0' stroke='#E2E8F0'/><text x='54' y='218.0' font-size='11' text-anchor='end' fill='#475569' font-family='system-ui, sans-serif'>−200</text><line x1='60' y1='150.0' x2='508' y2='150.0' stroke='#E2E8F0'/><text x='54' y='154.0' font-size='11' text-anchor='end' fill='#475569' font-family='system-ui, sans-serif'>0</text><line x1='60' y1='86.0' x2='508' y2='86.0' stroke='#E2E8F0'/><text x='54' y='90.0' font-size='11' text-anchor='end' fill='#475569' font-family='system-ui, sans-serif'>200</text><line x1='60' y1='22.0' x2='508' y2='22.0' stroke='#E2E8F0'/><text x='54' y='26.0' font-size='11' text-anchor='end' fill='#475569' font-family='system-ui, sans-serif'>400</text><line x1='60' y1='150.0' x2='512' y2='150.0' stroke='#1E293B'/><line x1='60' y1='20' x2='60' y2='280' stroke='#1E293B'/><text x='516' y='154.0' font-size='12' fill='#1E293B' font-family='system-ui, sans-serif'>pH</text><text x='66' y='18' font-size='12' fill='#1E293B' font-family='system-ui, sans-serif'>U (mV)</text><line x1='60' y1='17.481599999999986' x2='508' y2='282.51840000000004' stroke='#2A6BC4' stroke-width='2'/><circle cx='188' cy='93.2064' r='5' fill='#E11D48'/><text x='196' y='85.2064' font-size='11.5' fill='#E11D48' font-family='system-ui, sans-serif'>tampon pH 4</text><circle cx='284' cy='150.0' r='5' fill='#16A34A'/><text x='292' y='142.0' font-size='11.5' fill='#16A34A' font-family='system-ui, sans-serif'>tampon pH 7</text><circle cx='380' cy='206.7936' r='5' fill='#7C3AED'/><text x='388' y='198.7936' font-size='11.5' fill='#7C3AED' font-family='system-ui, sans-serif'>tampon pH 10</text><text x='72.8' y='255.60000000000002' font-size='12' fill='#2A6BC4' font-family='system-ui, sans-serif'>pente : − 59 mV par unité de pH (à 25 °C)</text></svg>
<p><b>À quoi sert l'étalonnage&nbsp;?</b> Chaque sonde vieillit différemment&nbsp;: la tension à pH 7 et la pente réelle s'écartent un peu des valeurs théoriques. Mesurer deux tampons de pH connu donne deux points, qui suffisent à déterminer la droite propre à la sonde, dans son état du jour.</p>
<p class="nt-note">Le verre doit rester hydraté pour échanger des ions avec la solution&nbsp;: c'est pourquoi on ne laisse jamais une sonde sécher. On évite aussi l'eau distillée, dans laquelle les ions de la solution interne et de la solution de référence finiraient par diffuser.</p>
</div>
</details>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-seedling"></i>Des indicateurs colorés naturels</p>
<p><b>Chou rouge.</b> Son jus contient des pigments (des anthocyanes) dont la couleur dépend du pH&nbsp;: rouge en milieu très acide, violet vers la neutralité, bleu puis vert en milieu basique, jaune en milieu très basique.</p>
<p><b>Hortensias.</b> Leurs fleurs sont bleues dans un sol acide et roses dans un sol neutre ou basique&nbsp;: en sol acide, les ions aluminium du sol deviennent assimilables par la plante et colorent ses pigments en bleu.</p>
</div>

### Petit exercice {.nt-h3}

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice</p>
<p>On fait barboter $n=\pu{5,0E-3 mol}$ de chlorure d'hydrogène $\ce{HCl (g)}$ dans $V=\pu{500 mL}$ d'eau.</p>
<p>La dissociation du chlorure d'hydrogène est totale et l'équation de la réaction est&nbsp;:</p>
<p class="nt-center">$\ce{HCl (g) + H2O (\ell) -> H3O+ (aq) + Cl^- (aq)}$</p>
<p><b>1.</b> Que vaut le pH de la solution (appelée solution d'acide chlorhydrique)&nbsp;?</p>
<p><b>2.</b> Et si on dilue la solution 10 fois, que devient le pH&nbsp;?</p>
</div>

<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-key"></i>Réponse</span><span class="nt-sum">Voir la résolution</span></summary>
<div class="nt-d-body">
<p><b>1.</b> La réaction étant totale, chaque molécule de $\ce{HCl}$ forme un ion $\ce{H3O+}$&nbsp;:<br>
$n(\ce{H3O+}) = n = \pu{5,0E-3 mol}$.<br>
D'où&nbsp;:</p>
<p class="nt-center">$\ce{[H3O+]} = \dfrac{n}{V} = \dfrac{\pu{5,0E-3 mol}}{\pu{0,500 L}} = \pu{1,0E-2 mol*L-1}$<br>
$$
\Rightarrow \text{pH} = -\log\left(\frac{[\ce{H3O+]}}{c^\circ}\right) =-\log\left(1{,}0\times10^{-2}\right) = 2{,}0
$$
</p>
<p><b>2.</b> Diluer 10 fois divise la concentration par 10&nbsp;: $\ce{[H3O+]} = \pu{1,0E-3 mol*L-1}$, donc $\text{pH} = 3{,}0$. Le pH augmente de 1.</p>
</div>
</details>

<div class="nt-lab" id="lab-dilution">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Animation interactive</p>
<p class="nt-lab-title">Diluer la solution d'acide chlorhydrique</p>
<p class="nt-note">On part de la solution de l'exercice&nbsp;: $\ce{[H3O+]} = \pu{1,0E-2 mol*L-1}$.</p>
<label class="nt-ctrl">Facteur de dilution&nbsp;: <b class="out-f"></b><input type="range" min="0" max="4" step="0.01" value="1"></label>
<div class="nt-read" aria-live="polite"><span>$\ce{[H3O+]}$ = <b class="out-c"></b></span><span>$\text{pH}$ = <b class="out-ph"></b></span></div>
<div class="nt-bar nt-bar-ph" aria-hidden="true"><div></div></div>
<p class="nt-msg"></p>
</div>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">Peut-on rendre une solution basique en diluant un acide&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Non&nbsp;! La règle «&nbsp;dilution par 10, pH + 1&nbsp;» cesse de marcher quand on s'approche de pH 7&nbsp;: l'eau elle-même contient toujours des ions oxonium, en concentration $\pu{1,0E-7 mol*L-1}$ à 25&nbsp;°C. Une solution d'acide, même extrêmement diluée, a donc <b>un pH qui tend vers 7</b> sans jamais le dépasser.</p>
</div>
</details>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur les acides et les bases</p>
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

{{< bac-bilan "acide" >}}Ces notions ouvrent les exercices de chimie&nbsp;: <b>définition de Brønsted, couples, équation avec l'eau, caractère amphotère</b>. Des points rapides, sur lesquels s'appuient ensuite les titrages et la force des acides.{{< /bac-bilan >}}

{{< bac titre="Les formulations qui reviennent" icone="fa-list-check" >}}
<ul class="nt-tombe">
<li>«&nbsp;Donner la définition d'un acide au sens de Brønsted.&nbsp;» Espèce chimique capable de <b>céder</b> un ion hydrogène $\ce{H+}$. {{< sujet "26-PYCJ2AG1" "3" >}} {{< sujet "25-PYCJ1JA1" "2" >}}</li>
<li>«&nbsp;Justifier le caractère amphotère de l'ion hydrogénocarbonate.&nbsp;» Citer les <b>deux couples</b> où il intervient, une fois comme acide, une fois comme base. {{< sujet "26-PYCJ1AG1" "1" >}} {{< sujet "24-PYCJ1G11" "1" >}} {{< sujet "25-PYCJ2NC1" "1" >}}</li>
<li>«&nbsp;Écrire l'équation de la réaction entre l'acide sulfureux et l'eau.&nbsp;» {{< sujet "24-PYCJ1G11" "1" >}} {{< sujet "25-PYCJ1NC1" "1" >}}</li>
<li>«&nbsp;Représenter le schéma de Lewis de l'ammoniac&nbsp;», «&nbsp;de la base conjuguée de l'acide éthanoïque&nbsp;». {{< sujet "25-PYCJ1JA1" "2" >}} {{< sujet "22-PYCJ2ME3" "B" >}}</li>
<li>«&nbsp;Écrire l'équation de la réaction entre $\ce{H3O+}$ et $\ce{HCO3-}$. Justifier l'effervescence.&nbsp;» Il se forme $\ce{CO2}$, un gaz peu soluble. {{< sujet "24-PYCJ2ME1" "2" >}}</li>
</ul>
{{< /bac >}}

{{< bac titre="Les pièges qui coûtent des points" icone="fa-triangle-exclamation" >}}
<ul>
<li><b>Flèche ou double flèche&nbsp;?</b> On écrit $\ce{->}$ si la transformation est totale, $\ce{<=>}$ si elle ne l'est pas. L'énoncé le précise&nbsp;; le chapitre <a href="../ka/">Force des acides et des bases</a> apprendra à le prévoir.</li>
<li><b>Les charges.</b> Compter la charge totale de chaque côté&nbsp;: c'est la vérification la plus rapide.</li>
<li><b>Pas de $\ce{H+}$ seul</b> dans l'équation d'une réaction acide-base&nbsp;: il passe d'une espèce à l'autre.</li>
<li><b>Le logarithme ne prend pas d'unité</b>&nbsp;: $\mathrm{pH} = -\log\left(\dfrac{\ce{[H3O+]}}{c°}\right)$, avec $c° = \pu{1 mol*L-1}$. Oublier $c°$ dans une démonstration est sanctionné.</li>
<li><b>Lewis</b>&nbsp;: l'oxygène neutre porte deux doublets non liants, trois s'il porte une charge −. L'azote en porte un, zéro dans l'ion ammonium.</li>
</ul>
{{< /bac >}}

{{< bac titre="Extrait de sujet&nbsp;: neutraliser l'acide après une synthèse" icone="fa-pen-nib" etiquette="S'entraîner" >}}
<p>{{< sujet "24-PYCJ2ME1" "2" >}} À la fin d'une synthèse, le mélange contient au plus $n = \pu{5,0E-2 mol}$ de chlorure d'hydrogène $\ce{HCl}$, qui réagit totalement avec l'eau en formant des ions $\ce{H3O+}$ et $\ce{Cl-}$. On l'élimine avec une solution d'hydrogénocarbonate de sodium ($\ce{Na+} + \ce{HCO3-}$) de concentration $C = \pu{0,50 mol*L-1}$. On observe une effervescence.</p>
<p>Données&nbsp;: couples $\ce{H3O+}/\ce{H2O}$ et $\ce{CO2,H2O}/\ce{HCO3-}$.</p>
<ol class="nt-q">
<li><p>Écrire l'équation de la réaction entre les ions $\ce{H3O+}$ et $\ce{HCO3-}$.</p></li>
<li><p>Expliquer l'effervescence.</p></li>
<li><p>Quel volume de solution faut-il au minimum pour faire disparaître tous les ions $\ce{H3O+}$&nbsp;?</p></li>
</ol>
{{< indice >}}<p>Qui cède un ion $\ce{H+}$, qui le capte&nbsp;? L'équation dit ensuite combien d'ions $\ce{HCO3-}$ il faut pour un ion $\ce{H3O+}$.</p>{{< /indice >}}
{{< corrige >}}
<div class="oe-page cp">
<div class="cp-q">
<p><b class="cp-n">Q1.</b> L'acide $\ce{H3O+}$ cède un ion hydrogène à la base $\ce{HCO3-}$. L'équation de la réaction est&nbsp;:</p>
<p class="oe-calc"><span class="oe-res">$\ce{H3O+(aq) + HCO3-(aq) -> CO2,H2O(aq) + H2O(l)}$</span></p>
</div>
<div class="cp-q">
<p><b class="cp-n">Q2.</b> La réaction produit $\ce{CO2,H2O}$, c'est-à-dire du dioxyde de carbone dissous. Or ce gaz est peu soluble dans l'eau&nbsp;: une grande partie s'échappe de la solution sous forme de bulles, d'où l'effervescence.</p>
</div>
<div class="cp-q">
<p><b class="cp-n">Q3.</b> Le chlorure d'hydrogène réagit totalement avec l'eau&nbsp;: la solution contient donc $n = \pu{5,0E-2 mol}$ d'ions $\ce{H3O+}$.</p>
<p>D'après l'équation, un ion $\ce{H3O+}$ consomme un ion $\ce{HCO3-}$. Il faut donc apporter au moins $n(\ce{HCO3-}) = n$.</p>
<p>Le volume minimal de solution à verser est&nbsp;:</p>
<p class="oe-calc">$V = \dfrac{n}{C} = \dfrac{5{,}0\times10^{-2}}{0{,}50}$</p>
<p class="oe-calc"><span class="oe-res">$V = \pu{0,10 L} = \pu{100 mL}$</span></p>
</div>
</div>
<p class="cp-note"><i class="fa-solid fa-lightbulb"></i> En pratique, on verse jusqu'à ce que les bulles cessent&nbsp;: c'est le signe qu'il ne reste plus d'acide.</p>
{{< /corrige >}}
{{< /bac >}}

{{< copie-eleve titre="Une copie à corriger&nbsp;: diluer un acide" enonce="Une solution d'acide chlorhydrique a un pH de 2,0. On la dilue 100 fois. Quel est le nouveau pH&nbsp;?" >}}
<li><span class="nt-copie-l">$\ce{[H3O+]} = c°\times10^{-\mathrm{pH}} = \pu{1,0E-2 mol*L-1}$.</span></li>
<li><span class="nt-copie-l">Diluer 100 fois divise le pH par 100.</span>{{< faux >}}Diluer divise la <b>concentration</b> par 100, pas le pH.{{< /faux >}}</li>
<li><span class="nt-copie-l">Nouvelle concentration&nbsp;: $\pu{1,0E-4 mol*L-1}$, donc $\mathrm{pH} = 4{,}0$.</span></li>
<li><span class="nt-copie-l">Le pH a augmenté, donc la solution est devenue plus acide.</span>{{< faux >}}Un pH plus <b>grand</b> correspond à une solution <b>moins</b> acide.{{< /faux >}}</li>
{{< /copie-eleve >}}

## Tremplins pour le supérieur {.nt-h2}

{{< tremplin titre="Pourquoi l'acide éthanoïque cède-t-il son proton, et pas l'éthanol&nbsp;?" voies="prepa licence sante" >}}
<p>Les deux molécules possèdent un groupe $\ce{-OH}$. Pourtant, l'acide est plus fort que l'alcool d'un facteur $10^{11}$. Il faut regarder ce qui <b>reste</b> après le départ du proton.</p>
<ul><li>Dans l'ion éthanolate $\ce{CH3CH2O-}$, la charge négative est concentrée sur un seul atome d'oxygène.</li><li>Dans l'ion éthanoate, elle est <b>partagée</b> entre deux oxygènes&nbsp;: on peut écrire deux schémas de Lewis équivalents, et la réalité est une moyenne des deux. C'est la <b>mésomérie</b>. Une charge étalée est plus stable, donc l'ion se forme plus volontiers.</li></ul>
<p>Avec trois atomes de chlore voisins, qui attirent les électrons, la charge s'étale encore plus&nbsp;: l'acide trichloroéthanoïque a un p$K_\mathrm{A}$ de 0,7, contre 4,8 (plus ce nombre est petit, plus l'acide est fort&nbsp;: voir <a href="../ka/">Force des acides et des bases</a>). C'est l'<b>effet inductif</b>. Ces deux idées, mésomérie et effet inductif, expliquent l'essentiel de la chimie organique de première année.</p>
{{< /tremplin >}}

{{< tremplin titre="Une définition plus large encore&nbsp;: les acides de Lewis" voies="prepa licence" icone="fa-puzzle-piece" >}}
<p>Quand l'ammoniac capte $\ce{H+}$, c'est son doublet non liant qui agit. Mais ce doublet peut aussi bien combler une autre lacune&nbsp;: celle du bore dans $\ce{BF3}$, ou celle d'un ion métallique. Lewis propose donc&nbsp;: une <b>base</b> donne un doublet, un <b>acide</b> accepte un doublet.</p>
<p>Les réactions de Brønsted deviennent un cas particulier, et l'on inclut d'un coup la fixation du dioxygène sur le fer de l'hémoglobine, les complexes colorés comme $\ce{[Cu(NH3)4]^2+}$, bleu nuit, et bien des catalyseurs. Le formalisme de la flèche courbe ne dit pas autre chose&nbsp;: du site donneur vers le site accepteur.</p>
{{< /tremplin >}}
<!-- bac:fin -->

<script>
(function () {
  'use strict';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fr(x, nd) { return x.toFixed(nd).replace('.', ',').replace('-', '\u2212'); }
  function sci(x, nd) {
    var n = Math.floor(Math.log10(x) + 1e-9), a = x / Math.pow(10, n), t = a.toFixed(nd);
    if (parseFloat(t) >= 10) { n += 1; t = (a / 10).toFixed(nd); }
    return t.replace('.', ',') + ' \u00d7 10<sup>' + String(n).replace('-', '\u2212') + '</sup>';
  }
  function $(root, sel) { return root.querySelector(sel); }
  /* « CH3COO^- » -> HTML avec indices et exposants */
  function chem(s) {
    var parts = s.split('^'), base = parts[0].replace(/(\d+)/g, '<sub>$1</sub>');
    return base + (parts[1] ? '<sup>' + parts[1].replace('-', '\u2212') + '</sup>' : '');
  }
  /* même chose pour un texte SVG (tspan avec décalage vertical) */
  function chemSVG(s) {
    /* le décalage dy s'applique au caractère suivant : on remonte la ligne de base sur le morceau qui suit l'indice */
    var parts = s.split('^'), out = '', toks = parts[0].match(/\d+|\D+/g) || [], low = false;
    toks.forEach(function (tk) {
      if (/\d/.test(tk[0])) { out += '<tspan dy="6" font-size="70%">' + tk + '</tspan>'; low = true; }
      else { out += low ? '<tspan dy="-6">' + tk + '</tspan>' : tk; low = false; }
    });
    if (parts[1]) { out += '<tspan dy="' + (low ? -15 : -9) + '" font-size="70%">' + parts[1].replace('-', '\u2212') + '</tspan>'; }
    return out;
  }
  function mix(c1, c2, t) {
    var a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
    var r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t), g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t), bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }
  function scale(stops, p) {
    for (var i = 0; i < stops.length - 1; i++) {
      if (p <= stops[i + 1][0]) { return mix(stops[i][1], stops[i + 1][1], (p - stops[i][0]) / (stops[i + 1][0] - stops[i][0])); }
    }
    return stops[stops.length - 1][1];
  }
  /* ================= 1. Explorateur de couples ================= */
  (function () {
    var root = document.getElementById('lab-couples');
    if (!root) { return; }
    var out = $(root, '.nt-couple-out');
    var COUPLES = [
      ['CH3COOH', 'CH3COO^-', 'acide éthanoïque', 'ion éthanoate'],
      ['NH4^+', 'NH3', 'ion ammonium', 'ammoniac'],
      ['H2CO3', 'HCO3^-', 'acide carbonique', 'ion hydrogénocarbonate'],
      ['HCO3^-', 'CO3^2-', 'ion hydrogénocarbonate', 'ion carbonate'],
      ['H3O^+', 'H2O', 'ion oxonium', 'eau'],
      ['H2O', 'HO^-', 'eau', 'ion hydroxyde']
    ];
    var NAMES = {};
    COUPLES.forEach(function (c) { NAMES[c[0]] = c[2]; NAMES[c[1]] = c[3]; });
    function show(sp) {
      var asAcid = COUPLES.filter(function (c) { return c[0] === sp; }), asBase = COUPLES.filter(function (c) { return c[1] === sp; });
      var html = '<p class="nt-couple-name">' + chem(sp) + ' : ' + NAMES[sp] + '</p>';
      asAcid.forEach(function (c) {
        html += '<p><span class="nt-role nt-role-a">acide</span> du couple (' + chem(c[0]) + ' / ' + chem(c[1]) + ')&nbsp;: en cédant un ion H<sup>+</sup>, il donne ' + chem(c[1]) + '.<br><span class="nt-demi">' + chem(c[0]) + ' = ' + chem(c[1]) + ' + H<sup>+</sup></span></p>';
      });
      asBase.forEach(function (c) {
        html += '<p><span class="nt-role nt-role-b">base</span> du couple (' + chem(c[0]) + ' / ' + chem(c[1]) + ')&nbsp;: en captant un ion H<sup>+</sup>, elle donne ' + chem(c[0]) + '.<br><span class="nt-demi">' + chem(c[1]) + ' + H<sup>+</sup> = ' + chem(c[0]) + '</span></p>';
      });
      if (asAcid.length && asBase.length) { html += '<p><span class="nt-role nt-role-amph">amphotère</span> Cette espèce est à la fois un acide et une base&nbsp;: c\u2019est un ampholyte.</p>'; }
      out.innerHTML = html;
      Array.prototype.forEach.call(root.querySelectorAll('[data-sp]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-sp') === sp ? 'true' : 'false'); });
    }
    Array.prototype.forEach.call(root.querySelectorAll('[data-sp]'), function (b) {
      b.innerHTML = chem(b.getAttribute('data-sp'));
      b.addEventListener('click', function () { show(b.getAttribute('data-sp')); });
    });
    show('HCO3^-');
  })();
  /* ================= 2. Le transfert d'un ion hydrogène ================= */
  (function () {
    var root = document.getElementById('lab-transfert');
    if (!root) { return; }
    var svg = $(root, 'svg'), eq = $(root, '.nt-eq'), cp = $(root, '.nt-cp'), btn = $(root, '[data-act="play"]');
    var R = {
      gen: { a: 'AH', b: 'B^-', ca: 'A^-', cb: 'BH', couples: '(AH / A^-) et (BH / B^-)' },
      nh3: { a: 'CH3COOH', b: 'NH3', ca: 'CH3COO^-', cb: 'NH4^+', couples: '(CH3COOH / CH3COO^-) et (NH4^+ / NH3)' },
      eau: { a: 'H2O', b: 'NH3', ca: 'HO^-', cb: 'NH4^+', couples: '(H2O / HO^-) et (NH4^+ / NH3)' },
      eth: { a: 'CH3COOH', b: 'H2O', ca: 'CH3COO^-', cb: 'H3O^+', couples: '(CH3COOH / CH3COO^-) et (H3O^+ / H2O)' }
    };
    var cur = 'gen', t0 = null, raf = null;
    var XA = 170, XB = 470, Y = 110, DUR = 2.6;
    function couplesHTML(s) { return s.replace(/[A-Za-z0-9^+\-]+/g, function (m) { return /[A-Z]/.test(m) ? chem(m) : m; }); }
    function frame(p) {
      var r = R[cur], moved = p > 0.68, k = Math.min(1, Math.max(0, (p - 0.2) / 0.48)), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      var x0 = XA + 62, x1 = XB - 62, x = x0 + (x1 - x0) * e, y = Y - 70 * Math.sin(Math.PI * e);
      var colA = moved ? 'var(--blue)' : 'var(--rose)', colB = moved ? 'var(--rose)' : 'var(--blue)';
      svg.innerHTML =
        '<rect x="' + (XA - 70) + '" y="' + (Y - 30) + '" width="140" height="60" rx="30" fill="' + colA + '" fill-opacity=".12" stroke="' + colA + '" stroke-width="2"/>' +
        '<rect x="' + (XB - 70) + '" y="' + (Y - 30) + '" width="140" height="60" rx="30" fill="' + colB + '" fill-opacity=".12" stroke="' + colB + '" stroke-width="2"/>' +
        '<text x="' + XA + '" y="' + (Y + 8) + '" font-size="22" text-anchor="middle" fill="' + colA + '" font-weight="700">' + chemSVG(moved ? r.ca : r.a) + '</text>' +
        '<text x="' + XB + '" y="' + (Y + 8) + '" font-size="22" text-anchor="middle" fill="' + colB + '" font-weight="700">' + chemSVG(moved ? r.cb : r.b) + '</text>' +
        '<text x="' + XA + '" y="' + (Y + 56) + '" font-size="13" text-anchor="middle" fill="var(--slate)">' + (moved ? 'base conjuguée' : 'acide') + '</text>' +
        '<text x="' + XB + '" y="' + (Y + 56) + '" font-size="13" text-anchor="middle" fill="var(--slate)">' + (moved ? 'acide conjugué' : 'base') + '</text>' +
        (p < 0.999 || !moved ? '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#C026D3"/><text x="' + x + '" y="' + (y + 5) + '" font-size="13" text-anchor="middle" fill="#fff" font-weight="700">H<tspan dy="-5" font-size="9">+</tspan></text>' : '');
      eq.innerHTML = chem(r.a) + ' + ' + chem(r.b) + ' \u2192 ' + chem(r.ca) + ' + ' + chem(r.cb);
      eq.style.opacity = p >= 0.999 ? 1 : 0.25;
      cp.innerHTML = 'Couples mis en jeu&nbsp;: ' + couplesHTML(r.couples);
    }
    function step(ts) {
      if (t0 === null) { t0 = ts; }
      var p = Math.min(1, (ts - t0) / 1000 / DUR);
      frame(p);
      if (p < 1) { raf = requestAnimationFrame(step); }
    }
    function play() {
      if (raf) { cancelAnimationFrame(raf); }
      if (RM) { frame(1); return; }
      t0 = null; raf = requestAnimationFrame(step);
    }
    Array.prototype.forEach.call(root.querySelectorAll('input[name="reac"]'), function (r) {
      r.addEventListener('change', function () { cur = r.value; play(); });
    });
    btn.addEventListener('click', play);
    frame(0);
  })();
  /* ================= 3. pH, concentration et indicateurs colorés ================= */
  (function () {
    var root = document.getElementById('lab-ph');
    if (!root) { return; }
    var r = $(root, 'input[type="range"]'), mark = $(root, '.lab-mark'), liq = $(root, '.liq'), strip = $(root, '.strip');
    var oP = $(root, '.out-ph'), oC = $(root, '.out-c'), msg = $(root, '.nt-msg');
    var CHOU = [[0, '#C2185B'], [2, '#E91E63'], [4, '#C2448F'], [6, '#7E57C2'], [7, '#5C6BC0'], [8, '#3F7FD6'], [9, '#26A69A'], [10, '#43A047'], [12, '#9CCC65'], [13, '#FDD835'], [14, '#FBC02D']];
    var UNIV = [[0, '#C62828'], [2, '#E53935'], [4, '#FB8C00'], [6, '#FDD835'], [7, '#43A047'], [9, '#00897B'], [11, '#1E88E5'], [13, '#5E35B1'], [14, '#4A148C']];
    function upd() {
      var p = parseFloat(r.value), c = Math.pow(10, -p);
      mark.setAttribute('transform', 'translate(' + (50 + 46 * p).toFixed(1) + ',0)');
      liq.setAttribute('fill', scale(CHOU, p)); strip.setAttribute('fill', scale(UNIV, p));
      oP.textContent = fr(p, 1); oC.innerHTML = sci(c, 1) + ' mol\u00b7L<sup>\u22121</sup>';
      msg.textContent = p < 6.95 ? 'Solution acide : [H\u2083O\u207a] est supérieure à 10\u207b\u2077 mol\u00b7L\u207b\u00b9.' :
        (p <= 7.05 ? 'Solution neutre (à 25 °C) : [H\u2083O\u207a] = 10\u207b\u2077 mol\u00b7L\u207b\u00b9.' : 'Solution basique : [H\u2083O\u207a] est inférieure à 10\u207b\u2077 mol\u00b7L\u207b\u00b9.');
    }
    r.addEventListener('input', upd); upd();
  })();
  /* ================= 4. Diluer une solution d'acide chlorhydrique ================= */
  (function () {
    var root = document.getElementById('lab-dilution');
    if (!root) { return; }
    var r = $(root, 'input[type="range"]'), oF = $(root, '.out-f'), oC = $(root, '.out-c'), oP = $(root, '.out-ph'), bar = $(root, '.nt-bar > div'), msg = $(root, '.nt-msg');
    var C0 = 1.0e-2;
    function upd() {
      var e = parseFloat(r.value), F = Math.pow(10, e), c = C0 / F, p = -Math.log10(c);
      oF.textContent = (F < 10 ? fr(F, 1) : Math.round(F).toLocaleString('fr-FR'));
      oC.innerHTML = sci(c, 1) + ' mol\u00b7L<sup>\u22121</sup>';
      oP.textContent = fr(p, 1);
      bar.style.width = (p / 14 * 100) + '%';
      var whole = Math.abs(e - Math.round(e)) < 0.02;
      msg.textContent = whole && e > 0.5 ? 'Diluer ' + Math.round(F).toLocaleString('fr-FR') + ' fois divise [H\u2083O\u207a] par ' + Math.round(F).toLocaleString('fr-FR') + ' : le pH augmente de ' + Math.round(e) + '.' :
        'Chaque dilution par 10 divise [H\u2083O\u207a] par 10 et augmente le pH de 1.';
    }
    r.addEventListener('input', upd); upd();
  })();
  /* ================= Modèles moléculaires 3D (boules et bâtons), à faire tourner ================= */
  (function () {
    var MODELS = {"h2so4": {"a": [["O", 1.324, -0.301, 0.098], ["S", -0.253, -0.145, 0.35], ["O", -0.449, 0.75, 1.462], ["O", -0.809, -1.472, 0.279], ["O", -0.698, 0.66, -0.964], ["H", 1.451, -1.105, -0.447], ["H", -0.566, 1.613, -0.777]], "b": [[0, 1, 1], [1, 2, 2], [1, 3, 2], [1, 4, 1], [0, 5, 1], [4, 6, 1]]}, "h2co3": {"a": [["O", 1.104, -0.641, -0.128], ["C", -0.001, 0.091, 0.014], ["O", -0.019, 1.291, 0.196], ["O", -1.084, -0.681, -0.072], ["H", 1.833, 0.004, -0.052], ["H", -1.832, -0.064, 0.043]], "b": [[0, 1, 1], [1, 2, 2], [1, 3, 1], [0, 4, 1], [3, 5, 1]]}, "hcl": {"a": [["Cl", 0.683, 0.0, 0.0], ["H", -0.683, 0.0, 0.0]], "b": [[0, 1, 1]]}, "hno3": {"a": [["O", 0.846, -0.546, 0.229], ["N", -0.415, -0.044, -0.033], ["O", -1.326, -0.855, 0.075], ["O", -0.394, 1.145, -0.332], ["H", 1.289, 0.3, 0.062]], "b": [[0, 1, 1], [1, 2, 2], [1, 3, 1], [0, 4, 1]]}};
    Mol3D.modeles(MODELS);   /* dessin et rotation : /js/mol3d.js */
  })();
})();
</script>

<script>
/* ================= Quiz de fin de chapitre (autonome) ================= */
(function () {
  var root = document.getElementById('quiz-final'); if (!root) { return; }
  var Q = [
    [
    "Selon Brønsted, un acide est une espèce chimique capable de…",
    [
    "céder un ion hydrogène $\\ce{H+}$",
    "capter un ion hydrogène $\\ce{H+}$",
    "céder un électron",
    "capter un ion hydroxyde $\\ce{HO-}$"
    ],
    "C'est la définition d'un acide de Brønsted&nbsp;; une base, elle, capte un ion $\\ce{H+}$."
    ],
    [
    "Quelle est la base conjuguée de l'acide éthanoïque $\\ce{CH3COOH}$&nbsp;?",
    [
    "l'ion éthanoate $\\ce{CH3COO-}$",
    "l'ion $\\ce{CH3COOH2+}$",
    "l'ion hydroxyde $\\ce{HO-}$",
    "l'eau"
    ],
    "En cédant un ion $\\ce{H+}$, l'acide éthanoïque devient l'ion éthanoate&nbsp;: couple $\\ce{CH3COOH}/\\ce{CH3COO-}$."
    ],
    [
    "Une espèce amphotère (ou ampholyte) est une espèce qui…",
    [
    "est l'acide d'un couple et la base d'un autre couple",
    "ne réagit ni avec les acides ni avec les bases",
    "est un acide fort",
    "contient deux atomes d'hydrogène"
    ],
    "Exemple&nbsp;: l'eau, acide du couple $\\ce{H2O}/\\ce{HO-}$ et base du couple $\\ce{H3O+}/\\ce{H2O}$."
    ],
    [
    "Quel couple acide-base fait intervenir l'ion oxonium&nbsp;?",
    [
    "$\\ce{H3O+}/\\ce{H2O}$",
    "$\\ce{H2O}/\\ce{HO-}$",
    "$\\ce{NH4+}/\\ce{NH3}$",
    "$\\ce{H2O}/\\ce{H2}$"
    ],
    "L'ion oxonium $\\ce{H3O+}$ est l'acide conjugué de l'eau."
    ],
    [
    "Une réaction acido-basique est un transfert d'ion $\\ce{H+}$…",
    [
    "de l'acide d'un couple vers la base d'un autre couple",
    "de la base d'un couple vers l'acide du même couple",
    "entre deux acides",
    "entre deux bases"
    ],
    "L'acide d'un couple cède un ion $\\ce{H+}$, capté par la base d'un autre couple."
    ],
    [
    "Quelle est la relation entre le pH et la concentration en ions oxonium&nbsp;?",
    [
    "$\\mathrm{pH} = -\\log\\left(\\dfrac{[\\ce{H3O+}]}{c^\\circ}\\right)$",
    "$\\mathrm{pH} = \\log\\left(\\dfrac{[\\ce{H3O+}]}{c^\\circ}\\right)$",
    "$\\mathrm{pH} = 10^{-[\\ce{H3O+}]}$",
    "$\\mathrm{pH} = -[\\ce{H3O+}]$"
    ],
    "Avec $c^\\circ = \\pu{1 mol*L-1}$, la concentration standard&nbsp;; inversement, $[\\ce{H3O+}] = c^\\circ \\times 10^{-\\mathrm{pH}}$."
    ],
    [
    "Quand la concentration en ions oxonium est multipliée par 10, le pH…",
    [
    "diminue de 1",
    "augmente de 1",
    "est divisé par 10",
    "est multiplié par 10"
    ],
    "$-\\log(10\\,x) = -\\log(x) - 1$&nbsp;: le pH diminue d'une unité."
    ],
    [
    "Une solution a un pH de 3,0. Sa concentration en ions oxonium vaut…",
    [
    "$\\pu{1,0E-3 mol*L-1}$",
    "$\\pu{3,0 mol*L-1}$",
    "$\\pu{1,0E3 mol*L-1}$",
    "$\\pu{3,0E-3 mol*L-1}$"
    ],
    "$[\\ce{H3O+}] = c^\\circ \\times 10^{-3{,}0} = \\pu{1,0E-3 mol*L-1}$."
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
