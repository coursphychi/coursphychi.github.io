+++
title = "Spectrophotométrie"
draft = false
+++

<link rel="stylesheet" href="/css/cours.css">
<link rel="stylesheet" href="/css/cours-1spe.css">
<script src="/js/cours.js" defer></script>
<script src="/js/cours-1spe.js" defer></script>

<style>
.nt-lab [hidden] { display: none !important; }
.nt-lab .nt-msg { margin-top: 0.8em !important; }
.nt-lab > .nt-btns { margin-bottom: 0.7em; }
.nt-seg { justify-content: center; }
.nt-champ input[type="text"] { width: 6em !important; }
.nt-tr-ans { display: flex; align-items: center; justify-content: center; gap: 0.5em; flex-wrap: wrap; margin: 0.6em 0; }
.nt-ql-q { font-size: 1.05em; text-align: center; margin: 0.5em 0 0.7em !important; min-height: 1.6em; }
.nt-etapes-calc p { margin: 0.35em 0 !important; }
.nt-verdict:empty { display: none; }
.nt-verdict { text-align: center; margin: 0.6em auto !important; }
.nt-tr-ans label { white-space: normal; }
</style>

<div class="nt-quizbar">
<button type="button" class="nt-btn nt-quiz-toggle" aria-pressed="false"><i class="fa-solid fa-eye-slash"></i>&nbsp; Mode révision</button>
<span class="nt-note">masque les mots importants&nbsp;: cliquez dessus pour les retrouver</span>
</div>

<p class="nt-lead">Deux verres de sirop de menthe&nbsp;: le plus foncé est le plus concentré, un coup d'œil suffit pour le dire. Mais de combien&nbsp;? En mesurant la lumière qui traverse une solution colorée, on transforme cette comparaison en mesure de concentration.</p>

## L'absorbance {.nt-h2}

### Mesurer la lumière qui traverse {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Spectrophotomètre</p>
<p>Un <span class="imp nt-hole">spectrophotomètre</span> envoie dans une solution une lumière d'une seule longueur d'onde $\lambda$, puis compare l'intensité $I$ qui ressort à l'intensité $I_0$ qui est entrée.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 570 178" role="img" aria-label="La lumière blanche d’une lampe est décomposée par un prisme ; une fente ne laisse passer qu’une radiation, qui traverse la cuve et atteint le détecteur" font-family="system-ui, sans-serif"><path d="M58 92H142" fill="none" stroke="#64748B" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M172 90.0L268 46.0" fill="none" stroke="#5920e5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 90.2L268 48.7" fill="none" stroke="#4724ee" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 90.4L268 51.3" fill="none" stroke="#3a2ef2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 90.5L268 54.0" fill="none" stroke="#313df2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 90.7L268 56.7" fill="none" stroke="#284bf2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 90.9L268 59.3" fill="none" stroke="#1f59f2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 91.1L268 62.0" fill="none" stroke="#1d76ef" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 91.3L268 64.7" fill="none" stroke="#1c92eb" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 91.5L268 67.3" fill="none" stroke="#1aafe8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 91.6L268 70.0" fill="none" stroke="#1ac1d4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 91.8L268 72.7" fill="none" stroke="#1ac6ac" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 92.0L268 75.3" fill="none" stroke="#1aca84" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 92.2L268 78.0" fill="none" stroke="#22cd6b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 92.4L268 80.7" fill="none" stroke="#30ce5c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 92.5L268 83.3" fill="none" stroke="#3ed04e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 92.7L268 86.0" fill="none" stroke="#4cd140" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 92.9L268 88.7" fill="none" stroke="#6ad539" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 93.1L268 91.3" fill="none" stroke="#88da31" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 93.3L268 94.0" fill="none" stroke="#a6de2a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 93.5L268 96.7" fill="none" stroke="#c2e026" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 93.6L268 99.3" fill="none" stroke="#dbdf26" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 93.8L268 102.0" fill="none" stroke="#f4de26" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 94.0L268 104.7" fill="none" stroke="#ffd225" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 94.2L268 107.3" fill="none" stroke="#ffbd23" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 94.4L268 110.0" fill="none" stroke="#ffa921" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 94.5L268 112.7" fill="none" stroke="#ff941f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 94.7L268 115.3" fill="none" stroke="#fb8220" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 94.9L268 118.0" fill="none" stroke="#f76f22" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 95.1L268 120.7" fill="none" stroke="#f35d23" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 95.3L268 123.3" fill="none" stroke="#ef4a25" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 95.5L268 126.0" fill="none" stroke="#eb3826" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 95.6L268 128.7" fill="none" stroke="#e53425" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M172 95.8L268 131.3" fill="none" stroke="#df3023" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><circle cx="42" cy="92" r="15" fill="#FFFBEB" stroke="#64748B" stroke-width="1.1"/><path d="M36 105V94L39 88L42 94L45 88L48 94V105" fill="none" stroke="#D97706" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 106V117H49V106M35 110H49M35 113.5H49" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M157 60L187 114H127Z" fill="#F1F5F980" stroke="#64748B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M268 36V88M268 96V144" fill="none" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M286.0 138.0L286.0 116.9" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M286.0 112.0L288.1 118.7L286.0 117.0L283.9 118.7Z" fill="#64748B"/><path d="M286.0 46.0L286.0 67.1" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M286.0 72.0L283.9 65.3L286.0 67.0L288.1 65.3Z" fill="#64748B"/><path d="M268.0 92.0L367.1 92.0" fill="none" stroke="#2ece5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M372.0 92.0L365.3 94.1L367.0 92.0L365.3 89.9Z" fill="#2ece5e"/><path d="M378.6 58.4Q397 62.9 415.4 58.4V130.4H378.6Z" fill="#FBD5E6"/><path d="M378.6 58.4Q397 62.9 415.4 58.4" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M376.0 42V134H418.0V42M378.6 42V130.4H415.4V42M376.0 42H378.6M415.4 42H418.0" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M379 92H415" fill="none" stroke="#2ece5e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/><path d="M419.0 92.0L481.1 92.0" fill="none" stroke="#2ece5e" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M486.0 92.0L479.3 94.1L481.0 92.0L479.3 89.9Z" fill="#2ece5e"/><rect x="488" y="68" width="66" height="48" rx="4" fill="#F8FAFC" stroke="#64748B" stroke-width="1.1"/><rect x="495" y="76" width="52" height="22" rx="2" fill="#fff" stroke="#E2E8F0"/><text x="521" y="92" font-size="12" fill="#1E293B" text-anchor="middle">A = 0,82</text><text x="338" y="82" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">I<tspan font-size="10.9" dy="4">0</tspan></text><text x="452" y="82" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">I</text><text x="42" y="168" font-size="13" fill="#64748B" text-anchor="middle">lampe</text><text x="157" y="168" font-size="13" fill="#64748B" text-anchor="middle">prisme</text><text x="268" y="168" font-size="13" fill="#64748B" text-anchor="middle">fente mobile</text><text x="397" y="168" font-size="13" fill="#64748B" text-anchor="middle">cuve</text><text x="521" y="168" font-size="13" fill="#64748B" text-anchor="middle">détecteur</text></svg>
<p class="nt-cap">Le prisme sépare les radiations de la lumière blanche. En déplaçant la fente, on choisit celle qui traverse la solution.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Le blanc</p>
<p>Avant toute mesure, on règle le zéro avec une cuve remplie de <span class="imp nt-hole">solvant seul</span>&nbsp;: ce «&nbsp;blanc&nbsp;» élimine l'effet du verre et du solvant. Il ne reste que celui de l'espèce colorée.</p>
</div>

### L'absorbance {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<span class="imp nt-hole">absorbance</span> $A_\lambda$ d'une solution indique à quel point elle absorbe la radiation de longueur d'onde $\lambda$. C'est un nombre <span class="imp nt-hole">sans unité</span>, nul si toute la lumière traverse. Chaque fois que $A$ augmente de 1, la lumière transmise est divisée par <span class="imp nt-hole">10</span>.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<div class="nt-scroll"><table class="nt-t"><thead><tr><th>$A$</th><th>0</th><th>0,3</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody><tr><td>lumière transmise</td><td>100&nbsp;%</td><td><span class="imp nt-hole">50&nbsp;%</span></td><td><span class="imp nt-hole">10&nbsp;%</span></td><td><span class="imp nt-hole">1&nbsp;%</span></td><td>0,1&nbsp;%</td></tr><tr><td>divisée par</td><td>1</td><td>2</td><td>10</td><td>100</td><td>1000</td></tr></tbody></table></div>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 552 154" role="img" aria-label="Sur 100 grains de lumière envoyés, 100 traversent si A = 0, 50 si A = 0,3, 10 si A = 1 et 1 seul si A = 2" font-family="system-ui, sans-serif"><circle cx="22.0" cy="14.0" r="2.7" fill="#D97706"/><circle cx="31.6" cy="14.0" r="2.7" fill="#D97706"/><circle cx="41.2" cy="14.0" r="2.7" fill="#D97706"/><circle cx="50.8" cy="14.0" r="2.7" fill="#D97706"/><circle cx="60.4" cy="14.0" r="2.7" fill="#D97706"/><circle cx="70.0" cy="14.0" r="2.7" fill="#D97706"/><circle cx="79.6" cy="14.0" r="2.7" fill="#D97706"/><circle cx="89.2" cy="14.0" r="2.7" fill="#D97706"/><circle cx="98.8" cy="14.0" r="2.7" fill="#D97706"/><circle cx="108.4" cy="14.0" r="2.7" fill="#D97706"/><circle cx="22.0" cy="23.6" r="2.7" fill="#D97706"/><circle cx="31.6" cy="23.6" r="2.7" fill="#D97706"/><circle cx="41.2" cy="23.6" r="2.7" fill="#D97706"/><circle cx="50.8" cy="23.6" r="2.7" fill="#D97706"/><circle cx="60.4" cy="23.6" r="2.7" fill="#D97706"/><circle cx="70.0" cy="23.6" r="2.7" fill="#D97706"/><circle cx="79.6" cy="23.6" r="2.7" fill="#D97706"/><circle cx="89.2" cy="23.6" r="2.7" fill="#D97706"/><circle cx="98.8" cy="23.6" r="2.7" fill="#D97706"/><circle cx="108.4" cy="23.6" r="2.7" fill="#D97706"/><circle cx="22.0" cy="33.2" r="2.7" fill="#D97706"/><circle cx="31.6" cy="33.2" r="2.7" fill="#D97706"/><circle cx="41.2" cy="33.2" r="2.7" fill="#D97706"/><circle cx="50.8" cy="33.2" r="2.7" fill="#D97706"/><circle cx="60.4" cy="33.2" r="2.7" fill="#D97706"/><circle cx="70.0" cy="33.2" r="2.7" fill="#D97706"/><circle cx="79.6" cy="33.2" r="2.7" fill="#D97706"/><circle cx="89.2" cy="33.2" r="2.7" fill="#D97706"/><circle cx="98.8" cy="33.2" r="2.7" fill="#D97706"/><circle cx="108.4" cy="33.2" r="2.7" fill="#D97706"/><circle cx="22.0" cy="42.8" r="2.7" fill="#D97706"/><circle cx="31.6" cy="42.8" r="2.7" fill="#D97706"/><circle cx="41.2" cy="42.8" r="2.7" fill="#D97706"/><circle cx="50.8" cy="42.8" r="2.7" fill="#D97706"/><circle cx="60.4" cy="42.8" r="2.7" fill="#D97706"/><circle cx="70.0" cy="42.8" r="2.7" fill="#D97706"/><circle cx="79.6" cy="42.8" r="2.7" fill="#D97706"/><circle cx="89.2" cy="42.8" r="2.7" fill="#D97706"/><circle cx="98.8" cy="42.8" r="2.7" fill="#D97706"/><circle cx="108.4" cy="42.8" r="2.7" fill="#D97706"/><circle cx="22.0" cy="52.4" r="2.7" fill="#D97706"/><circle cx="31.6" cy="52.4" r="2.7" fill="#D97706"/><circle cx="41.2" cy="52.4" r="2.7" fill="#D97706"/><circle cx="50.8" cy="52.4" r="2.7" fill="#D97706"/><circle cx="60.4" cy="52.4" r="2.7" fill="#D97706"/><circle cx="70.0" cy="52.4" r="2.7" fill="#D97706"/><circle cx="79.6" cy="52.4" r="2.7" fill="#D97706"/><circle cx="89.2" cy="52.4" r="2.7" fill="#D97706"/><circle cx="98.8" cy="52.4" r="2.7" fill="#D97706"/><circle cx="108.4" cy="52.4" r="2.7" fill="#D97706"/><circle cx="22.0" cy="62.0" r="2.7" fill="#D97706"/><circle cx="31.6" cy="62.0" r="2.7" fill="#D97706"/><circle cx="41.2" cy="62.0" r="2.7" fill="#D97706"/><circle cx="50.8" cy="62.0" r="2.7" fill="#D97706"/><circle cx="60.4" cy="62.0" r="2.7" fill="#D97706"/><circle cx="70.0" cy="62.0" r="2.7" fill="#D97706"/><circle cx="79.6" cy="62.0" r="2.7" fill="#D97706"/><circle cx="89.2" cy="62.0" r="2.7" fill="#D97706"/><circle cx="98.8" cy="62.0" r="2.7" fill="#D97706"/><circle cx="108.4" cy="62.0" r="2.7" fill="#D97706"/><circle cx="22.0" cy="71.6" r="2.7" fill="#D97706"/><circle cx="31.6" cy="71.6" r="2.7" fill="#D97706"/><circle cx="41.2" cy="71.6" r="2.7" fill="#D97706"/><circle cx="50.8" cy="71.6" r="2.7" fill="#D97706"/><circle cx="60.4" cy="71.6" r="2.7" fill="#D97706"/><circle cx="70.0" cy="71.6" r="2.7" fill="#D97706"/><circle cx="79.6" cy="71.6" r="2.7" fill="#D97706"/><circle cx="89.2" cy="71.6" r="2.7" fill="#D97706"/><circle cx="98.8" cy="71.6" r="2.7" fill="#D97706"/><circle cx="108.4" cy="71.6" r="2.7" fill="#D97706"/><circle cx="22.0" cy="81.2" r="2.7" fill="#D97706"/><circle cx="31.6" cy="81.2" r="2.7" fill="#D97706"/><circle cx="41.2" cy="81.2" r="2.7" fill="#D97706"/><circle cx="50.8" cy="81.2" r="2.7" fill="#D97706"/><circle cx="60.4" cy="81.2" r="2.7" fill="#D97706"/><circle cx="70.0" cy="81.2" r="2.7" fill="#D97706"/><circle cx="79.6" cy="81.2" r="2.7" fill="#D97706"/><circle cx="89.2" cy="81.2" r="2.7" fill="#D97706"/><circle cx="98.8" cy="81.2" r="2.7" fill="#D97706"/><circle cx="108.4" cy="81.2" r="2.7" fill="#D97706"/><circle cx="22.0" cy="90.8" r="2.7" fill="#D97706"/><circle cx="31.6" cy="90.8" r="2.7" fill="#D97706"/><circle cx="41.2" cy="90.8" r="2.7" fill="#D97706"/><circle cx="50.8" cy="90.8" r="2.7" fill="#D97706"/><circle cx="60.4" cy="90.8" r="2.7" fill="#D97706"/><circle cx="70.0" cy="90.8" r="2.7" fill="#D97706"/><circle cx="79.6" cy="90.8" r="2.7" fill="#D97706"/><circle cx="89.2" cy="90.8" r="2.7" fill="#D97706"/><circle cx="98.8" cy="90.8" r="2.7" fill="#D97706"/><circle cx="108.4" cy="90.8" r="2.7" fill="#D97706"/><circle cx="22.0" cy="100.4" r="2.7" fill="#D97706"/><circle cx="31.6" cy="100.4" r="2.7" fill="#D97706"/><circle cx="41.2" cy="100.4" r="2.7" fill="#D97706"/><circle cx="50.8" cy="100.4" r="2.7" fill="#D97706"/><circle cx="60.4" cy="100.4" r="2.7" fill="#D97706"/><circle cx="70.0" cy="100.4" r="2.7" fill="#D97706"/><circle cx="79.6" cy="100.4" r="2.7" fill="#D97706"/><circle cx="89.2" cy="100.4" r="2.7" fill="#D97706"/><circle cx="98.8" cy="100.4" r="2.7" fill="#D97706"/><circle cx="108.4" cy="100.4" r="2.7" fill="#D97706"/><text x="65" y="128" font-size="14" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="16">A</tspan> = 0</text><text x="65" y="146" font-size="13" fill="#64748B" text-anchor="middle">100 % transmis</text><circle cx="162.0" cy="14.0" r="2.7" fill="#D97706"/><circle cx="171.6" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="181.2" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="190.8" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="200.4" cy="14.0" r="2.7" fill="#D97706"/><circle cx="210.0" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="219.6" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="229.2" cy="14.0" r="2.7" fill="#D97706"/><circle cx="238.8" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="248.4" cy="14.0" r="2.7" fill="#D97706"/><circle cx="162.0" cy="23.6" r="2.7" fill="#D97706"/><circle cx="171.6" cy="23.6" r="2.7" fill="#D97706"/><circle cx="181.2" cy="23.6" r="2.7" fill="#D97706"/><circle cx="190.8" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="200.4" cy="23.6" r="2.7" fill="#D97706"/><circle cx="210.0" cy="23.6" r="2.7" fill="#D97706"/><circle cx="219.6" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="229.2" cy="23.6" r="2.7" fill="#D97706"/><circle cx="238.8" cy="23.6" r="2.7" fill="#D97706"/><circle cx="248.4" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="162.0" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="171.6" cy="33.2" r="2.7" fill="#D97706"/><circle cx="181.2" cy="33.2" r="2.7" fill="#D97706"/><circle cx="190.8" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="200.4" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="210.0" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="219.6" cy="33.2" r="2.7" fill="#D97706"/><circle cx="229.2" cy="33.2" r="2.7" fill="#D97706"/><circle cx="238.8" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="248.4" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="162.0" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="171.6" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="181.2" cy="42.8" r="2.7" fill="#D97706"/><circle cx="190.8" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="200.4" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="210.0" cy="42.8" r="2.7" fill="#D97706"/><circle cx="219.6" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="229.2" cy="42.8" r="2.7" fill="#D97706"/><circle cx="238.8" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="248.4" cy="42.8" r="2.7" fill="#D97706"/><circle cx="162.0" cy="52.4" r="2.7" fill="#D97706"/><circle cx="171.6" cy="52.4" r="2.7" fill="#D97706"/><circle cx="181.2" cy="52.4" r="2.7" fill="#D97706"/><circle cx="190.8" cy="52.4" r="2.7" fill="#D97706"/><circle cx="200.4" cy="52.4" r="2.7" fill="#D97706"/><circle cx="210.0" cy="52.4" r="2.7" fill="#D97706"/><circle cx="219.6" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="229.2" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="238.8" cy="52.4" r="2.7" fill="#D97706"/><circle cx="248.4" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="162.0" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="171.6" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="181.2" cy="62.0" r="2.7" fill="#D97706"/><circle cx="190.8" cy="62.0" r="2.7" fill="#D97706"/><circle cx="200.4" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="210.0" cy="62.0" r="2.7" fill="#D97706"/><circle cx="219.6" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="229.2" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="238.8" cy="62.0" r="2.7" fill="#D97706"/><circle cx="248.4" cy="62.0" r="2.7" fill="#D97706"/><circle cx="162.0" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="171.6" cy="71.6" r="2.7" fill="#D97706"/><circle cx="181.2" cy="71.6" r="2.7" fill="#D97706"/><circle cx="190.8" cy="71.6" r="2.7" fill="#D97706"/><circle cx="200.4" cy="71.6" r="2.7" fill="#D97706"/><circle cx="210.0" cy="71.6" r="2.7" fill="#D97706"/><circle cx="219.6" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="229.2" cy="71.6" r="2.7" fill="#D97706"/><circle cx="238.8" cy="71.6" r="2.7" fill="#D97706"/><circle cx="248.4" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="162.0" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="171.6" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="181.2" cy="81.2" r="2.7" fill="#D97706"/><circle cx="190.8" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="200.4" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="210.0" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="219.6" cy="81.2" r="2.7" fill="#D97706"/><circle cx="229.2" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="238.8" cy="81.2" r="2.7" fill="#D97706"/><circle cx="248.4" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="162.0" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="171.6" cy="90.8" r="2.7" fill="#D97706"/><circle cx="181.2" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="190.8" cy="90.8" r="2.7" fill="#D97706"/><circle cx="200.4" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="210.0" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="219.6" cy="90.8" r="2.7" fill="#D97706"/><circle cx="229.2" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="238.8" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="248.4" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="162.0" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="171.6" cy="100.4" r="2.7" fill="#D97706"/><circle cx="181.2" cy="100.4" r="2.7" fill="#D97706"/><circle cx="190.8" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="200.4" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="210.0" cy="100.4" r="2.7" fill="#D97706"/><circle cx="219.6" cy="100.4" r="2.7" fill="#D97706"/><circle cx="229.2" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="238.8" cy="100.4" r="2.7" fill="#D97706"/><circle cx="248.4" cy="100.4" r="2.7" fill="#D97706"/><text x="205" y="128" font-size="14" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="16">A</tspan> = 0,3</text><text x="205" y="146" font-size="13" fill="#64748B" text-anchor="middle">50 % transmis</text><circle cx="302.0" cy="14.0" r="2.7" fill="#D97706"/><circle cx="311.6" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="321.2" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="330.8" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="14.0" r="2.7" fill="#D97706"/><circle cx="350.0" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="359.6" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="23.6" r="2.7" fill="#D97706"/><circle cx="321.2" cy="23.6" r="2.7" fill="#D97706"/><circle cx="330.8" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="350.0" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="359.6" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="321.2" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="330.8" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="350.0" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="359.6" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="321.2" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="330.8" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="350.0" cy="42.8" r="2.7" fill="#D97706"/><circle cx="359.6" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="52.4" r="2.7" fill="#D97706"/><circle cx="321.2" cy="52.4" r="2.7" fill="#D97706"/><circle cx="330.8" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="350.0" cy="52.4" r="2.7" fill="#D97706"/><circle cx="359.6" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="321.2" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="330.8" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="350.0" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="359.6" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="321.2" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="330.8" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="71.6" r="2.7" fill="#D97706"/><circle cx="350.0" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="359.6" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="321.2" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="330.8" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="350.0" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="359.6" cy="81.2" r="2.7" fill="#D97706"/><circle cx="369.2" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="321.2" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="330.8" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="350.0" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="359.6" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="302.0" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="311.6" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="321.2" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="330.8" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="340.4" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="350.0" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="359.6" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="369.2" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="378.8" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="388.4" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><text x="345" y="128" font-size="14" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="16">A</tspan> = 1</text><text x="345" y="146" font-size="13" fill="#64748B" text-anchor="middle">10 % transmis</text><circle cx="442.0" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="14.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="23.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="33.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="42.8" r="2.7" fill="#D97706"/><circle cx="499.6" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="42.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="52.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="62.0" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="71.6" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="81.2" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="90.8" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="442.0" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="451.6" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="461.2" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="470.8" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="480.4" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="490.0" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="499.6" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="509.2" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="518.8" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><circle cx="528.4" cy="100.4" r="2.7" fill="none" stroke="#CBD5E1" stroke-width=".9"/><text x="485" y="128" font-size="14" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="16">A</tspan> = 2</text><text x="485" y="146" font-size="13" fill="#64748B" text-anchor="middle">1 % transmis</text></svg>
<p class="nt-cap">Sur 100 grains de lumière envoyés, voici ceux qui traversent. L'absorbance peut dépasser 1.</p>

<div class="nt-lab" id="lab-cuve">
<p class="nt-tag"><i class="fa-solid fa-flask"></i>Animation</p>
<p class="nt-lab-title">Grain de lumière par grain de lumière</p>
<canvas role="img" aria-label="Des grains de lumière traversent une cuve de solution colorée ; certains sont absorbés en chemin"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Largeur de la cuve&nbsp;: <b class="out-l"></b><input type="range" data-in="l" min="1" max="3" step="0.5" value="1"></label>
<label class="nt-ctrl">Concentration&nbsp;: <b class="out-c"></b><input type="range" data-in="c" min="0" max="6" step="0.5" value="3"></label>
</div>
<div class="nt-read"><span>lumière transmise&nbsp;: <b class="out-t"></b></span><span>absorbance&nbsp;: <b class="out-a"></b></span></div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-cle"><i class="fa-solid fa-lightbulb"></i><div><b>Avec une cuve deux fois plus large, il passe encore un quart de la lumière.</b> La seconde moitié du trajet ne retient que la moitié de ce qui reste.</div></div>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 512 162" role="img" aria-label="Trois cuves identiques à la suite laissent passer 50 %, puis 25 %, puis 12,5 % de la lumière ; l’absorbance vaut 0,3, puis 0,6, puis 0,9" font-family="system-ui, sans-serif"><rect x="18" y="62.0" width="62" height="44" fill="#FDE68A"/><path d="M18 62.0h62M18 106.0h62" fill="none" stroke="#D97706" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/><text x="49" y="26" font-size="13" fill="#B45309" text-anchor="middle">100 %</text><text x="49" y="150" font-size="13" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="15">A</tspan> = 0</text><path d="M80 62.0L156 73.0V95.0L80 106.0Z" fill="#FDE68A" opacity=".55"/><rect x="97" y="46" width="44" height="76" fill="#BFDBFE" opacity=".6"/><path d="M97.1 46.6Q119 51.1 140.9 46.6V121.4H97.1Z" fill="none"/><path d="M97.1 46.6Q119 51.1 140.9 46.6" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M94.5 33V125H143.5V33M97.1 33V121.4H140.9V33M94.5 33H97.1M140.9 33H143.5" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><rect x="156" y="73.0" width="62" height="22" fill="#FDE68A"/><path d="M156 73.0h62M156 95.0h62" fill="none" stroke="#D97706" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/><text x="187" y="26" font-size="13" fill="#B45309" text-anchor="middle">50 %</text><text x="187" y="150" font-size="13" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="15">A</tspan> = 0,3</text><path d="M218 73.0L294 78.5V89.5L218 95.0Z" fill="#FDE68A" opacity=".55"/><rect x="235" y="46" width="44" height="76" fill="#BFDBFE" opacity=".6"/><path d="M235.1 46.6Q257 51.1 278.9 46.6V121.4H235.1Z" fill="none"/><path d="M235.1 46.6Q257 51.1 278.9 46.6" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M232.5 33V125H281.5V33M235.1 33V121.4H278.9V33M232.5 33H235.1M278.9 33H281.5" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><rect x="294" y="78.5" width="62" height="11" fill="#FDE68A"/><path d="M294 78.5h62M294 89.5h62" fill="none" stroke="#D97706" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/><text x="325" y="26" font-size="13" fill="#B45309" text-anchor="middle">25 %</text><text x="325" y="150" font-size="13" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="15">A</tspan> = 0,6</text><path d="M356 78.5L432 81.25V86.75L356 89.5Z" fill="#FDE68A" opacity=".55"/><rect x="373" y="46" width="44" height="76" fill="#BFDBFE" opacity=".6"/><path d="M373.1 46.6Q395 51.1 416.9 46.6V121.4H373.1Z" fill="none"/><path d="M373.1 46.6Q395 51.1 416.9 46.6" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M370.5 33V125H419.5V33M373.1 33V121.4H416.9V33M370.5 33H373.1M416.9 33H419.5" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><rect x="432" y="81.25" width="62" height="5.5" fill="#FDE68A"/><path d="M432 81.25h62M432 86.75h62" fill="none" stroke="#D97706" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/><text x="463" y="26" font-size="13" fill="#B45309" text-anchor="middle">12,5 %</text><text x="463" y="150" font-size="13" fill="#1E293B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="15">A</tspan> = 0,9</text></svg>
<p class="nt-cap">À chaque cuve, la lumière est divisée par 2. L'absorbance, elle, augmente de 0,3.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Des divisions qui deviennent des additions</span></summary>
<div class="nt-d-body">
<p>La deuxième cuve ne retire pas autant de lumière que la première&nbsp;: elle retire <b>la moitié de ce qui lui parvient</b>. Chaque tranche de solution absorbe la même <span class="imp nt-hole">proportion</span> de la lumière qu'elle reçoit.</p>
<p>L'absorbance est une façon commode de compter&nbsp;: au lieu de divisions successives, on obtient des additions. Deux tranches identiques ont une absorbance deux fois plus grande qu'une seule.</p>
</div>
</details>

<details class="nt-d nt-plus">
<summary><span class="nt-tag"><i class="fa-solid fa-rocket"></i>Pour aller plus loin</span><span class="nt-sum">La formule de l'absorbance</span></summary>
<div class="nt-d-body">
<p>L'absorbance répond à la question&nbsp;: combien de fois faut-il diviser par 10 pour passer de $I_0$ à $I$&nbsp;? Si la lumière est divisée par $100 = 10^2$, alors $A = 2$. Si elle est divisée par $1000 = 10^3$, alors $A = 3$.</p>
<p>De façon générale, $\dfrac{I_0}{I} = 10^A$. La fonction qui donne l'exposant à partir du résultat s'appelle le <b>logarithme décimal</b>, étudié en terminale&nbsp;: $A = \log\left(\dfrac{I_0}{I}\right)$.</p>
<p>On retrouve la valeur 0,3 d'une division par 2, puisque $10^{0{,}3} \approx 2$.</p>
</div>
</details>

## Le spectre d'absorption {.nt-h2}

### À chaque longueur d'onde son absorbance {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">spectre d'absorption</span> d'une espèce en solution est la courbe qui représente son absorbance $A_\lambda$ en fonction de la longueur d'onde $\lambda$. La longueur d'onde pour laquelle l'absorbance est maximale est notée <span class="imp nt-hole">$\lambda_{max}$</span>.</p>
</div>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>La <b>position</b> du maximum, <span class="imp nt-hole">$\lambda_{max}$</span>, est caractéristique de l'<span class="imp nt-hole">espèce</span>. Elle ne change pas avec la concentration.</li>
<li>La <b>hauteur</b> du maximum renseigne sur la <span class="imp nt-hole">concentration</span>.</li>
</ul>
</div>

<div class="nt-lab" id="lab-spectre">
<p class="nt-tag"><i class="fa-solid fa-wave-square"></i>Animation</p>
<p class="nt-lab-title">Du spectre à la couleur de la solution</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup" aria-label="Espèce colorée">
<label><input type="radio" name="sp" value="tar" checked><span>tartrazine</span></label><label><input type="radio" name="sp" value="ora"><span>jaune orangé S</span></label><label><input type="radio" name="sp" value="all"><span>rouge allura</span></label><label><input type="radio" name="sp" value="ery"><span>érythrosine</span></label><label><input type="radio" name="sp" value="ind"><span>carmin d'indigo</span></label><label><input type="radio" name="sp" value="bri"><span>bleu brillant</span></label><label><input type="radio" name="sp" value="cui"><span>sulfate de cuivre</span></label><label><input type="radio" name="sp" value="ver"><span>tartrazine + bleu brillant</span></label>
</div></div>
<canvas role="img" aria-label="Spectre d'absorption de l'espèce choisie, lumière transmise et couleur de la solution"></canvas>
<div class="nt-ctrls">
<label class="nt-ctrl">Longueur d'onde&nbsp;: <b class="out-l"></b><input type="range" data-in="l" min="400" max="750" step="5" value="500"></label>
<label class="nt-ctrl">Concentration&nbsp;: <b class="out-c"></b><input type="range" data-in="c" min="0" max="3" step="0.25" value="1.5"></label>
</div>
<div class="nt-read"><span>absorbance&nbsp;: <b class="out-a"></b></span><span>lumière transmise&nbsp;: <b class="out-t"></b></span></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<p class="nt-cap">Spectres mesurés au laboratoire. La couleur de la cuve est calculée à partir de la lumière qui la traverse.</p>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Le domaine UV-visible</p>
<p>Le visible s'étend d'environ $\pu{400 nm}$ (violet) à $\pu{800 nm}$ (rouge). L'ultraviolet correspond aux longueurs d'onde plus courtes, d'où le nom de <b>spectrophotométrie UV-visible</b>.</p>
</div>

### La couleur d'une solution {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La couleur perçue d'une solution est la couleur <span class="imp nt-hole">complémentaire</span> de la couleur qu'elle absorbe. Les deux sont diamétralement opposées sur le cercle chromatique.</p>
</div>

<svg class="nt-svg nt-svg-s" viewBox="0 0 470 208" role="img" aria-label="La lumière blanche entre dans une solution jaune, qui absorbe le bleu ; l’œil reçoit le reste et voit du jaune" font-family="system-ui, sans-serif"><path d="M186.6 68.4Q220 72.9 253.4 68.4V172.4H186.6Z" fill="#FBF58A"/><path d="M186.6 68.4Q220 72.9 253.4 68.4" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M184.0 44V176H256.0V44M186.6 44V172.4H253.4V44M184.0 44H186.6M253.4 44H256.0" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M40.0 80.0L175.8 80.0" fill="none" stroke="#731ad9" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 80.0L174.3 81.8L175.7 80.0L174.3 78.2Z" fill="#731ad9"/><path d="M187 80H201" fill="none" stroke="#731ad9" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M40.0 90.0L175.8 90.0" fill="none" stroke="#3930f2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 90.0L174.3 91.8L175.7 90.0L174.3 88.2Z" fill="#3930f2"/><path d="M187 90H210" fill="none" stroke="#3930f2" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M40.0 100.0L175.8 100.0" fill="none" stroke="#1e6ef0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 100.0L174.3 101.8L175.7 100.0L174.3 98.2Z" fill="#1e6ef0"/><path d="M187 100H253" fill="none" stroke="#1e6ef0" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M260.0 100.0L363.8 100.0" fill="none" stroke="#1e6ef0" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"/><path d="M368.0 100.0L362.3 101.8L363.7 100.0L362.3 98.2Z" fill="#1e6ef0"/><path d="M40.0 110.0L175.8 110.0" fill="none" stroke="#1ac6ac" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 110.0L174.3 111.8L175.7 110.0L174.3 108.2Z" fill="#1ac6ac"/><path d="M187 110H253" fill="none" stroke="#1ac6ac" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M260.0 110.0L363.8 110.0" fill="none" stroke="#1ac6ac" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M368.0 110.0L362.3 111.8L363.7 110.0L362.3 108.2Z" fill="#1ac6ac"/><path d="M40.0 120.0L175.8 120.0" fill="none" stroke="#42d04a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 120.0L174.3 121.8L175.7 120.0L174.3 118.2Z" fill="#42d04a"/><path d="M187 120H253" fill="none" stroke="#42d04a" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M260.0 120.0L363.8 120.0" fill="none" stroke="#42d04a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M368.0 120.0L362.3 121.8L363.7 120.0L362.3 118.2Z" fill="#42d04a"/><path d="M40.0 130.0L175.8 130.0" fill="none" stroke="#b8e026" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 130.0L174.3 131.8L175.7 130.0L174.3 128.2Z" fill="#b8e026"/><path d="M187 130H253" fill="none" stroke="#b8e026" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M260.0 130.0L363.8 130.0" fill="none" stroke="#b8e026" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M368.0 130.0L362.3 131.8L363.7 130.0L362.3 128.2Z" fill="#b8e026"/><path d="M40.0 140.0L175.8 140.0" fill="none" stroke="#ffcf25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 140.0L174.3 141.8L175.7 140.0L174.3 138.2Z" fill="#ffcf25"/><path d="M187 140H253" fill="none" stroke="#ffcf25" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M260.0 140.0L363.8 140.0" fill="none" stroke="#ffcf25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M368.0 140.0L362.3 141.8L363.7 140.0L362.3 138.2Z" fill="#ffcf25"/><path d="M40.0 150.0L175.8 150.0" fill="none" stroke="#f97a21" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 150.0L174.3 151.8L175.7 150.0L174.3 148.2Z" fill="#f97a21"/><path d="M187 150H253" fill="none" stroke="#f97a21" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M260.0 150.0L363.8 150.0" fill="none" stroke="#f97a21" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M368.0 150.0L362.3 151.8L363.7 150.0L362.3 148.2Z" fill="#f97a21"/><path d="M40.0 160.0L175.8 160.0" fill="none" stroke="#e23224" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M180.0 160.0L174.3 161.8L175.7 160.0L174.3 158.2Z" fill="#e23224"/><path d="M187 160H253" fill="none" stroke="#e23224" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/><path d="M260.0 160.0L363.8 160.0" fill="none" stroke="#e23224" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M368.0 160.0L362.3 161.8L363.7 160.0L362.3 158.2Z" fill="#e23224"/><path d="M386 120Q412 98 440 120Q412 142 386 120Z" fill="#fff" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="404" cy="120" r="9.5" fill="#D1FAE5" stroke="#1E293B" stroke-width="1"/><circle cx="401.5" cy="120" r="4.4" fill="#1E293B"/><text x="110" y="62" font-size="13" fill="#64748B" text-anchor="middle">lumière blanche</text><text x="314" y="62" font-size="13" fill="#64748B" text-anchor="middle">lumière transmise</text><text x="413" y="160" font-size="13" fill="#64748B" text-anchor="middle">on voit</text><text x="413" y="177" font-size="13" fill="#1E293B" text-anchor="middle">du jaune</text><text x="220" y="198" font-size="13" fill="#64748B" text-anchor="middle">bleu et violet absorbés</text></svg>
<p class="nt-cap">Une solution de tartrazine absorbe surtout le bleu et le violet. Le mélange de ce qui reste est perçu jaune.</p>

<div class="nt-lab" id="lab-cercle">
<p class="nt-tag"><i class="fa-solid fa-palette"></i>Animation</p>
<p class="nt-lab-title">Le cercle chromatique</p>
<p class="nt-note nt-center">Touchez la couleur absorbée par la solution.</p>
<canvas role="img" aria-label="Cercle chromatique : la couleur absorbée et sa complémentaire sont opposées"></canvas>
<div class="nt-ctrls"><label class="nt-ctrl">Couleur absorbée&nbsp;: <b class="out-abs"></b><input type="range" data-in="k" min="0" max="11" step="1" value="6"></label></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: le vert des feuilles</p>
<p>Le vert est l'opposé du magenta. Or il n'existe aucune radiation magenta&nbsp;: cette couleur est un mélange de rouge et de bleu-violet. Une solution verte doit donc absorber <b>aux deux extrémités du spectre</b>. C'est ce que fait la chlorophylle.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 520 262" role="img" aria-label="Allure des spectres des chlorophylles a et b : un maximum dans le bleu-violet, un autre dans le rouge, presque rien dans le vert" font-family="system-ui, sans-serif"><linearGradient id="g542"><stop offset="0.000" stop-color="#730db2"/><stop offset="0.028" stop-color="#7313c5"/><stop offset="0.056" stop-color="#7319d8"/><stop offset="0.083" stop-color="#5b1fe4"/><stop offset="0.111" stop-color="#4326f1"/><stop offset="0.139" stop-color="#3438f2"/><stop offset="0.167" stop-color="#274cf2"/><stop offset="0.194" stop-color="#1e66f1"/><stop offset="0.222" stop-color="#1c8dec"/><stop offset="0.250" stop-color="#1ab5e7"/><stop offset="0.278" stop-color="#1ac4bc"/><stop offset="0.306" stop-color="#1aca84"/><stop offset="0.333" stop-color="#27cd65"/><stop offset="0.361" stop-color="#3bcf51"/><stop offset="0.389" stop-color="#51d23f"/><stop offset="0.417" stop-color="#7bd835"/><stop offset="0.444" stop-color="#a5de2b"/><stop offset="0.472" stop-color="#cae026"/><stop offset="0.500" stop-color="#edde26"/><stop offset="0.528" stop-color="#ffd025"/><stop offset="0.556" stop-color="#ffb322"/><stop offset="0.583" stop-color="#ff961f"/><stop offset="0.611" stop-color="#fa7d21"/><stop offset="0.639" stop-color="#f46323"/><stop offset="0.667" stop-color="#ee4a25"/><stop offset="0.694" stop-color="#e83626"/><stop offset="0.722" stop-color="#e03024"/><stop offset="0.750" stop-color="#d72b21"/><stop offset="0.778" stop-color="#cf251f"/><stop offset="0.806" stop-color="#c71f1d"/><stop offset="0.833" stop-color="#bf191b"/><stop offset="0.861" stop-color="#b61419"/><stop offset="0.889" stop-color="#aa1218"/><stop offset="0.917" stop-color="#9f1016"/><stop offset="0.944" stop-color="#940f15"/><stop offset="0.972" stop-color="#880d13"/><stop offset="1.000" stop-color="#7d0b12"/></linearGradient><rect x="36" y="211" width="440" height="6" fill="url(#g542)"/><path d="M36.0 210V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M36.0 219v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="36" y="236" font-size="12" fill="#64748B" text-anchor="middle">400</text><path d="M98.9 210V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M98.9 219v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="98.8571" y="236" font-size="12" fill="#64748B" text-anchor="middle">450</text><path d="M161.7 210V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M161.7 219v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="161.714" y="236" font-size="12" fill="#64748B" text-anchor="middle">500</text><path d="M224.6 210V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M224.6 219v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="224.571" y="236" font-size="12" fill="#64748B" text-anchor="middle">550</text><path d="M287.4 210V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M287.4 219v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="287.429" y="236" font-size="12" fill="#64748B" text-anchor="middle">600</text><path d="M350.3 210V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M350.3 219v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="350.286" y="236" font-size="12" fill="#64748B" text-anchor="middle">650</text><path d="M413.1 210V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M413.1 219v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="413.143" y="236" font-size="12" fill="#64748B" text-anchor="middle">700</text><path d="M476.0 210V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M476.0 219v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="476" y="236" font-size="12" fill="#64748B" text-anchor="middle">750</text><path d="M36.0 210.0L36.0 26.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M36.0 22.0L38.1 28.7L36.0 27.0L33.9 28.7Z" fill="#1E293B"/><path d="M36.0 210.0L491.1 210.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M496.0 210.0L489.3 212.1L491.0 210.0L489.3 207.9Z" fill="#1E293B"/><text x="26" y="30" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A</text><text x="496" y="253" font-size="13" fill="#64748B" text-anchor="end"><tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">λ</tspan> (nm)</text><path d="M36.0 98.7L38.5 94.2L41.0 89.5L43.5 84.4L46.1 78.8L48.6 72.9L51.1 66.6L53.6 60.0L56.1 53.5L58.6 47.3L61.1 41.9L63.7 37.8L66.2 35.3L68.7 35.0L71.2 37.0L73.7 41.7L76.2 49.0L78.7 58.7L81.3 70.5L83.8 83.8L86.3 98.2L88.8 112.9L91.3 127.4L93.8 141.2L96.3 154.0L98.9 165.3L101.4 175.1L103.9 183.3L106.4 190.0L108.9 195.4L111.4 199.5L113.9 202.6L116.5 204.9L119.0 206.6L121.5 207.7L124.0 208.5L126.5 209.0L129.0 209.4L131.5 209.6L134.1 209.8L136.6 209.8L139.1 209.9L141.6 209.9L144.1 210.0L146.6 210.0L149.1 210.0L151.7 210.0L154.2 210.0L156.7 210.0L159.2 210.0L161.7 210.0L164.2 210.0L166.7 209.9L169.3 209.9L171.8 209.9L174.3 209.9L176.8 209.8L179.3 209.8L181.8 209.8L184.3 209.7L186.9 209.7L189.4 209.6L191.9 209.5L194.4 209.4L196.9 209.3L199.4 209.2L201.9 209.0L204.5 208.9L207.0 208.7L209.5 208.5L212.0 208.3L214.5 208.1L217.0 207.8L219.5 207.6L222.1 207.3L224.6 207.0L227.1 206.8L229.6 206.5L232.1 206.2L234.6 205.9L237.1 205.6L239.7 205.3L242.2 205.0L244.7 204.8L247.2 204.5L249.7 204.3L252.2 204.1L254.7 203.9L257.3 203.8L259.8 203.6L262.3 203.4L264.8 203.2L267.3 202.9L269.8 202.6L272.3 202.3L274.9 201.8L277.4 201.2L279.9 200.6L282.4 199.8L284.9 198.9L287.4 198.0L289.9 197.0L292.5 196.1L295.0 195.2L297.5 194.4L300.0 193.8L302.5 193.3L305.0 193.2L307.5 193.3L310.1 193.7L312.6 194.3L315.1 195.2L317.6 196.3L320.1 197.4L322.6 198.6L325.1 199.7L327.7 200.6L330.2 201.1L332.7 200.9L335.2 199.8L337.7 197.5L340.2 193.6L342.7 188.1L345.3 180.7L347.8 171.4L350.3 160.6L352.8 149.0L355.3 137.3L357.8 126.5L360.3 117.9L362.9 112.3L365.4 110.3L367.9 112.3L370.4 118.0L372.9 126.8L375.4 137.7L377.9 149.6L380.5 161.5L383.0 172.6L385.5 182.3L388.0 190.3L390.5 196.5L393.0 201.1L395.5 204.4L398.1 206.6L400.6 208.0L403.1 208.9L405.6 209.4L408.1 209.7L410.6 209.8L413.1 209.9L415.7 210.0L418.2 210.0L420.7 210.0L423.2 210.0L425.7 210.0L428.2 210.0L430.7 210.0L433.3 210.0L435.8 210.0L438.3 210.0L440.8 210.0L443.3 210.0L445.8 210.0L448.3 210.0L450.9 210.0L453.4 210.0L455.9 210.0L458.4 210.0L460.9 210.0L463.4 210.0L465.9 210.0L468.5 210.0L471.0 210.0L473.5 210.0L476.0 210.0" fill="none" stroke="#15803D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36.0 201.2L38.5 198.9L41.0 196.3L43.5 193.2L46.1 189.8L48.6 186.0L51.1 181.9L53.6 177.4L56.1 172.6L58.6 167.5L61.1 162.0L63.7 156.2L66.2 149.9L68.7 143.0L71.2 135.5L73.7 127.3L76.2 118.2L78.7 108.4L81.3 97.9L83.8 87.0L86.3 76.0L88.8 65.4L91.3 55.8L93.8 47.8L96.3 42.0L98.9 38.9L101.4 38.8L103.9 42.1L106.4 48.6L108.9 58.0L111.4 69.9L113.9 83.7L116.5 98.6L119.0 113.9L121.5 129.0L124.0 143.2L126.5 156.2L129.0 167.7L131.5 177.4L134.1 185.5L136.6 192.1L139.1 197.1L141.6 201.0L144.1 203.8L146.6 205.9L149.1 207.3L151.7 208.3L154.2 208.9L156.7 209.4L159.2 209.6L161.7 209.8L164.2 209.9L166.7 209.9L169.3 210.0L171.8 210.0L174.3 210.0L176.8 210.0L179.3 210.0L181.8 210.0L184.3 210.0L186.9 210.0L189.4 210.0L191.9 210.0L194.4 210.0L196.9 210.0L199.4 210.0L201.9 210.0L204.5 210.0L207.0 210.0L209.5 209.9L212.0 209.9L214.5 209.9L217.0 209.8L219.5 209.8L222.1 209.7L224.6 209.6L227.1 209.5L229.6 209.4L232.1 209.2L234.6 209.0L237.1 208.7L239.7 208.4L242.2 208.1L244.7 207.7L247.2 207.2L249.7 206.8L252.2 206.2L254.7 205.7L257.3 205.1L259.8 204.6L262.3 204.0L264.8 203.5L267.3 202.9L269.8 202.5L272.3 202.1L274.9 201.8L277.4 201.6L279.9 201.5L282.4 201.5L284.9 201.6L287.4 201.8L289.9 202.1L292.5 202.4L295.0 202.7L297.5 203.0L300.0 203.3L302.5 203.3L305.0 203.1L307.5 202.6L310.1 201.5L312.6 199.9L315.1 197.5L317.6 194.3L320.1 190.4L322.6 185.7L325.1 180.6L327.7 175.2L330.2 170.0L332.7 165.4L335.2 161.8L337.7 159.5L340.2 158.7L342.7 159.6L345.3 162.1L347.8 165.9L350.3 170.8L352.8 176.2L355.3 181.8L357.8 187.3L360.3 192.3L362.9 196.6L365.4 200.2L367.9 203.1L370.4 205.3L372.9 206.9L375.4 208.0L377.9 208.8L380.5 209.3L383.0 209.6L385.5 209.8L388.0 209.9L390.5 209.9L393.0 210.0L395.5 210.0L398.1 210.0L400.6 210.0L403.1 210.0L405.6 210.0L408.1 210.0L410.6 210.0L413.1 210.0L415.7 210.0L418.2 210.0L420.7 210.0L423.2 210.0L425.7 210.0L428.2 210.0L430.7 210.0L433.3 210.0L435.8 210.0L438.3 210.0L440.8 210.0L443.3 210.0L445.8 210.0L448.3 210.0L450.9 210.0L453.4 210.0L455.9 210.0L458.4 210.0L460.9 210.0L463.4 210.0L465.9 210.0L468.5 210.0L471.0 210.0L473.5 210.0L476.0 210.0" fill="none" stroke="#B45309" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="377.943" y="112.857" font-size="13" fill="#15803D" text-anchor="start">chlorophylle <tspan font-style="italic">a</tspan></text><text x="118.971" y="70.3571" font-size="13" fill="#B45309" text-anchor="start">chlorophylle <tspan font-style="italic">b</tspan></text><path d="M208.2 173.6L156.6 173.6" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M151.7 173.6L158.3 171.5L156.7 173.6L158.3 175.6Z" fill="#64748B"/><path d="M208.2 173.6L259.9 173.6" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M264.8 173.6L258.1 175.6L259.8 173.6L258.1 171.5Z" fill="#64748B"/><text x="208.229" y="165.571" font-size="13" fill="#1E293B" text-anchor="middle">le vert passe</text></svg>
<p class="nt-cap">Allure des spectres des chlorophylles&nbsp;: un maximum dans le bleu-violet, un autre dans le rouge, et presque rien au milieu.</p>

<div class="nt-b nt-demo-box">
<p class="nt-tag"><i class="fa-solid fa-eye"></i>Et une solution incolore&nbsp;?</p>
<p>Elle n'absorbe aucune radiation visible. Elle peut très bien absorber dans l'ultraviolet&nbsp;: c'est le cas d'une crème solaire transparente.</p>
</div>

<div class="nt-lab nt-quizlab" id="tr-couleur">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Quelle est la couleur de la solution&nbsp;?</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q"></p>
<div class="nt-ql-btns"></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="next">Question suivante</button></div>
</div>

## La loi de Beer-Lambert {.nt-h2}

### Absorbance et concentration {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Loi de Beer-Lambert</p>
<p>Pour une longueur d'onde et une largeur de cuve fixées, l'absorbance d'une espèce chimique en solution diluée est <span class="imp nt-hole">proportionnelle</span> à sa concentration.</p>
</div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-equals"></i>Loi de Beer-Lambert</p>
<p class="nt-f-math">$$A = k \times C$$</p>
<div class="nt-f-units"><span>$A$ <b>sans unité</b></span><span>$C$ en <b>mol·L<sup>−1</sup></b></span><span>$k$ en <b>L·mol<sup>−1</sup></b></span></div>
</div>

<svg class="nt-svg nt-svg-s" viewBox="0 0 430 332" role="img" aria-label="Cinq cuves de plus en plus foncées et les cinq points correspondants, alignés avec l’origine" font-family="system-ui, sans-serif"><path d="M48.0 300.0L48.0 116.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M48.0 112.0L50.1 118.7L48.0 117.0L45.9 118.7Z" fill="#1E293B"/><path d="M48.0 300.0L403.1 300.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M408.0 300.0L401.3 302.1L403.0 300.0L401.3 297.9Z" fill="#1E293B"/><path d="M48.0 300.0L380.3 140.8" fill="none" stroke="#0369A1" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M35.6 32.4Q48.0 36.9 60.4 32.4V80.4H35.6Z" fill="#F8FAFC"/><path d="M35.6 32.4Q48.0 36.9 60.4 32.4" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M33.0 22V84H63.0V22M35.6 22V80.4H60.4V22M33.0 22H35.6M60.4 22H63.0" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M48.0 92V285.0" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 4"/><path d="M44.4 300.0H51.6M48.0 296.4V303.6" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M112.87272727272726 32.4Q125.27272727272727 36.9 137.67272727272726 32.4V80.4H112.87272727272726Z" fill="#d8f9ff"/><path d="M112.87272727272726 32.4Q125.27272727272727 36.9 137.67272727272726 32.4" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M110.27272727272727 22V84H140.27272727272725V22M112.87272727272726 22V80.4H137.67272727272726V22M110.27272727272727 22H112.87272727272726M137.67272727272726 22H140.27272727272725" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M125.3 92V255.9" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 4"/><path d="M121.7 262.9H128.9M125.3 259.3V266.5" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M125.3 300v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M125.3 269.9V300M118.3 262.9H48" fill="none" stroke="#E2E8F0" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><path d="M44 262.9h4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M190.14545454545453 32.4Q202.54545454545453 36.9 214.94545454545454 32.4V80.4H190.14545454545453Z" fill="#b5f4ff"/><path d="M190.14545454545453 32.4Q202.54545454545453 36.9 214.94545454545454 32.4" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M187.54545454545453 22V84H217.54545454545453V22M190.14545454545453 22V80.4H214.94545454545454V22M187.54545454545453 22H190.14545454545453M214.94545454545454 22H217.54545454545453" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M202.5 92V218.8" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 4"/><path d="M198.9 225.8H206.1M202.5 222.2V229.4" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M202.5 300v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M202.5 232.8V300M195.5 225.8H48" fill="none" stroke="#E2E8F0" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><path d="M44 225.8h4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M267.41818181818184 32.4Q279.8181818181818 36.9 292.2181818181818 32.4V80.4H267.41818181818184Z" fill="#96eeff"/><path d="M267.41818181818184 32.4Q279.8181818181818 36.9 292.2181818181818 32.4" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M264.8181818181818 22V84H294.8181818181818V22M267.41818181818184 22V80.4H292.2181818181818V22M264.8181818181818 22H267.41818181818184M292.2181818181818 22H294.8181818181818" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M279.8 92V181.7" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 4"/><path d="M276.2 188.7H283.4M279.8 185.1V192.3" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M279.8 300v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M279.8 195.7V300M272.8 188.7H48" fill="none" stroke="#E2E8F0" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><path d="M44 188.7h4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M344.6909090909091 32.4Q357.09090909090907 36.9 369.49090909090904 32.4V80.4H344.6909090909091Z" fill="#78e8ff"/><path d="M344.6909090909091 32.4Q357.09090909090907 36.9 369.49090909090904 32.4" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M342.09090909090907 22V84H372.09090909090907V22M344.6909090909091 22V80.4H369.49090909090904V22M342.09090909090907 22H344.6909090909091M369.49090909090904 22H372.09090909090907" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M357.1 92V144.6" fill="none" stroke="#64748B" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 4"/><path d="M353.5 151.6H360.7M357.1 148.0V155.2" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M357.1 300v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M357.1 158.6V300M350.1 151.6H48" fill="none" stroke="#E2E8F0" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><path d="M44 151.6h4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="125.3" y="320" font-size="13" fill="#64748B" text-anchor="middle"><tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">C</tspan></text><text x="38" y="266.9" font-size="13" fill="#64748B" text-anchor="end"><tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">A</tspan></text><text x="202.5" y="320" font-size="13" fill="#64748B" text-anchor="middle">2<tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">C</tspan></text><text x="38" y="229.8" font-size="13" fill="#64748B" text-anchor="end">2<tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">A</tspan></text><text x="279.8" y="320" font-size="13" fill="#64748B" text-anchor="middle">3<tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">C</tspan></text><text x="38" y="192.7" font-size="13" fill="#64748B" text-anchor="end">3<tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">A</tspan></text><text x="357.1" y="320" font-size="13" fill="#64748B" text-anchor="middle">4<tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">C</tspan></text><text x="38" y="155.6" font-size="13" fill="#64748B" text-anchor="end">4<tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">A</tspan></text><text x="48" y="320" font-size="12" fill="#64748B" text-anchor="middle">solvant seul</text></svg>
<p class="nt-cap">Des solutions régulièrement plus concentrées ont des absorbances régulièrement plus grandes.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<ul class="nt-facts">
<li>$k$ dépend de l'<span class="imp nt-hole">espèce</span>, de la <span class="imp nt-hole">longueur d'onde</span> et de la <span class="imp nt-hole">largeur de la cuve</span>.</li>
<li>Avec la concentration en masse, $k$ s'exprime en $\pu{L*g-1}$.</li>
</ul>
</div>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Deux fois plus de soluté</span></summary>
<div class="nt-d-body">
<p>Une radiation traverse la solution en croisant des entités colorées, qui peuvent l'absorber. Pour doubler le nombre d'entités sur son chemin, on peut <b>doubler la largeur de la cuve</b> ou <b>doubler la concentration</b>&nbsp;: pour la lumière, c'est pareil. Les deux doublent donc l'absorbance.</p>
</div>
</details>

<div class="nt-lab" id="lab-loi">
<p class="nt-tag"><i class="fa-solid fa-chart-line"></i>Animation</p>
<p class="nt-lab-title">Mettre la loi à l'épreuve</p>
<p class="nt-note nt-center">Une solution bleue de carmin d'indigo. Relevez quelques points pour chaque réglage.</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup" aria-label="Grandeur en abscisse"><label><input type="radio" name="lo" value="c" checked><span><i>A</i> en fonction de <i>C</i></span></label><label><input type="radio" name="lo" value="l"><span><i>A</i> en fonction de la largeur <i>ℓ</i></span></label></div></div>
<canvas role="img" aria-label="Un faisceau traverse une cuve de solution bleue ; l'absorbance mesurée est reportée sur un graphique"></canvas>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="pt"><i class="fa-solid fa-plus"></i>&nbsp; Relever ce point</button><button type="button" class="nt-btn" data-act="raz">Effacer les points</button></div>
<div class="nt-ctrls">
<label class="nt-ctrl">Concentration&nbsp;: <b class="out-c"></b><input type="range" data-in="c" min="0" max="40" step="5" value="10"></label>
<label class="nt-ctrl">Largeur de la cuve&nbsp;: <b class="out-l"></b><input type="range" data-in="l" min="0.5" max="2" step="0.5" value="1"></label>
<label class="nt-ctrl">Longueur d'onde&nbsp;: <b class="out-w"></b><input type="range" data-in="w" min="400" max="750" step="5" value="605"></label>
</div>
<div class="nt-read"><span>absorbance&nbsp;: <b class="out-a"></b></span><span class="out-q"></span></div>
<p class="nt-msg" aria-live="polite"></p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Questions</p>
<ul class="nt-facts">
<li>À $\pu{605 nm}$, dans une cuve de $\pu{1,0 cm}$, relevez $A$ pour plusieurs concentrations. Comment les points sont-ils disposés&nbsp;?</li>
<li>Recommencez dans une cuve de $\pu{2,0 cm}$. Qu'est-ce qui change&nbsp;?</li>
<li>Éclairez la solution en bleu, à $\pu{460 nm}$. Pourquoi l'absorbance reste-t-elle presque nulle&nbsp;?</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Voir les réponses</span></summary>
<div class="nt-d-body">
<p><b>Disposition des points&nbsp;:</b> ils sont alignés avec l'origine. Quand la concentration double, l'absorbance double aussi, et le quotient $\dfrac{A}{C} = k$ garde la même valeur.</p>
<p><b>Cuve de $\pu{2,0 cm}$&nbsp;:</b> les points sont encore alignés avec l'origine, mais la droite est deux fois plus pentue. Le coefficient $k$ a doublé&nbsp;: c'est pourquoi on utilise toujours la même cuve pour comparer des solutions.</p>
<p><b>Lumière bleue&nbsp;:</b> la solution est bleue parce qu'elle laisse passer le bleu. À cette longueur d'onde, la mesure n'apprend presque rien.</p>
</div>
</details>

### Pourquoi se placer à $\lambda_{max}$&nbsp;? {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À $\lambda_{max}$, la mesure est</p>
<ul class="nt-facts">
<li>plus <span class="imp nt-hole">sensible</span>&nbsp;: l'absorbance est la plus grande possible, une petite différence de concentration se voit bien&nbsp;;</li>
<li>plus <span class="imp nt-hole">précise</span>&nbsp;: au sommet, la courbe est presque plate, et un réglage décalé de quelques nanomètres ne change presque rien.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 600 240" role="img" aria-label="Spectre d’un colorant bleu et droites d’étalonnage à 560, 600 et 628 nm : la pente est la plus grande à 628 nm" font-family="system-ui, sans-serif"><linearGradient id="g3994"><stop offset="0.000" stop-color="#730db2"/><stop offset="0.028" stop-color="#7313c5"/><stop offset="0.056" stop-color="#7319d8"/><stop offset="0.083" stop-color="#5b1fe4"/><stop offset="0.111" stop-color="#4326f1"/><stop offset="0.139" stop-color="#3438f2"/><stop offset="0.167" stop-color="#274cf2"/><stop offset="0.194" stop-color="#1e66f1"/><stop offset="0.222" stop-color="#1c8dec"/><stop offset="0.250" stop-color="#1ab5e7"/><stop offset="0.278" stop-color="#1ac4bc"/><stop offset="0.306" stop-color="#1aca84"/><stop offset="0.333" stop-color="#27cd65"/><stop offset="0.361" stop-color="#3bcf51"/><stop offset="0.389" stop-color="#51d23f"/><stop offset="0.417" stop-color="#7bd835"/><stop offset="0.444" stop-color="#a5de2b"/><stop offset="0.472" stop-color="#cae026"/><stop offset="0.500" stop-color="#edde26"/><stop offset="0.528" stop-color="#ffd025"/><stop offset="0.556" stop-color="#ffb322"/><stop offset="0.583" stop-color="#ff961f"/><stop offset="0.611" stop-color="#fa7d21"/><stop offset="0.639" stop-color="#f46323"/><stop offset="0.667" stop-color="#ee4a25"/><stop offset="0.694" stop-color="#e83626"/><stop offset="0.722" stop-color="#e03024"/><stop offset="0.750" stop-color="#d72b21"/><stop offset="0.778" stop-color="#cf251f"/><stop offset="0.806" stop-color="#c71f1d"/><stop offset="0.833" stop-color="#bf191b"/><stop offset="0.861" stop-color="#b61419"/><stop offset="0.889" stop-color="#aa1218"/><stop offset="0.917" stop-color="#9f1016"/><stop offset="0.944" stop-color="#940f15"/><stop offset="0.972" stop-color="#880d13"/><stop offset="1.000" stop-color="#7d0b12"/></linearGradient><rect x="34" y="191" width="230" height="6" fill="url(#g3994)"/><path d="M66.9 190V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M66.9 199v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="66.8571" y="216" font-size="12" fill="#64748B" text-anchor="middle">450</text><path d="M132.6 190V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M132.6 199v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="132.571" y="216" font-size="12" fill="#64748B" text-anchor="middle">550</text><path d="M198.3 190V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M198.3 199v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="198.286" y="216" font-size="12" fill="#64748B" text-anchor="middle">650</text><path d="M264.0 190V40" fill="none" stroke="#E2E8F0" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M264.0 199v4" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><text x="264" y="216" font-size="12" fill="#64748B" text-anchor="middle">750</text><path d="M34.0 190.0L34.0 26.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M34.0 22.0L36.1 28.7L34.0 27.0L31.9 28.7Z" fill="#1E293B"/><path d="M34.0 190.0L279.1 190.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M284.0 190.0L277.3 192.1L279.0 190.0L277.3 187.9Z" fill="#1E293B"/><text x="24" y="30" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A</text><text x="284" y="233" font-size="13" fill="#64748B" text-anchor="end"><tspan font-family="Georgia, serif" font-style="italic" font-size="15" fill="#1E293B">λ</tspan> (nm)</text><path d="M34.0 180.2L37.3 180.5L40.6 181.4L43.9 183.0L47.1 184.9L50.4 186.6L53.7 188.0L57.0 188.8L60.3 189.4L63.6 189.7L66.9 189.8L70.1 189.8L73.4 189.8L76.7 189.9L80.0 189.9L83.3 189.8L86.6 189.5L89.9 189.1L93.1 188.6L96.4 188.3L99.7 188.0L103.0 187.4L106.3 186.8L109.6 186.0L112.9 184.9L116.1 183.7L119.4 182.2L122.7 180.5L126.0 178.8L129.3 176.8L132.6 174.2L135.9 171.2L139.1 167.5L142.4 163.2L145.7 158.6L149.0 154.0L152.3 149.5L155.6 145.0L158.9 140.0L162.1 133.8L165.4 125.6L168.7 114.8L172.0 100.8L175.3 84.9L178.6 70.3L181.9 61.2L185.1 61.2L188.4 71.6L191.7 89.8L195.0 111.2L198.3 132.2L201.6 149.7L204.9 162.6L208.1 171.9L211.4 178.1L214.7 181.9L218.0 184.5L221.3 186.1L224.6 187.1L227.9 187.6L231.1 188.0L234.4 188.3L237.7 188.5L241.0 188.7L244.3 188.9L247.6 189.1L250.9 189.2L254.1 189.2L257.4 189.3L260.7 189.5L264.0 189.6" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M139.1 190V167.5" fill="none" stroke="#7C3AED" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><circle cx="139.1" cy="167.5" r="2.8" fill="#7C3AED"/><path d="M165.4 190V125.6" fill="none" stroke="#B45309" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><circle cx="165.4" cy="125.6" r="2.8" fill="#B45309"/><path d="M183.8 190V58.3" fill="none" stroke="#C2410C" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><circle cx="183.8" cy="58.3" r="2.8" fill="#C2410C"/><path d="M350.0 190.0L350.0 26.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M350.0 22.0L352.1 28.7L350.0 27.0L347.9 28.7Z" fill="#1E293B"/><path d="M350.0 190.0L555.1 190.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M560.0 190.0L553.3 192.1L555.0 190.0L553.3 187.9Z" fill="#1E293B"/><text x="340" y="30" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A</text><text x="560" y="208" font-size="16" fill="#1E293B" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-style="italic">C</text><path d="M350.0 190.0L540.0 167.8" fill="none" stroke="#7C3AED" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="545" y="171.826" font-size="12" fill="#7C3AED" text-anchor="start">560 nm</text><path d="M350.0 190.0L540.0 126.4" fill="none" stroke="#B45309" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="545" y="130.399" font-size="12" fill="#B45309" text-anchor="start">600 nm</text><path d="M350.0 190.0L540.0 60.0" fill="none" stroke="#C2410C" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><text x="545" y="64" font-size="12" fill="#C2410C" text-anchor="start">628 nm</text></svg>
<p class="nt-cap">Le même colorant bleu, mesuré à trois longueurs d'onde. C'est à $\lambda_{max} = \pu{628 nm}$ que la droite est la plus pentue.</p>

### Quand la loi ne marche plus {.nt-h3}

<div class="nt-b nt-warn">
<p class="nt-tag"><i class="fa-solid fa-triangle-exclamation"></i>Attention</p>
<p>La loi n'est valable que pour des solutions <span class="imp nt-hole">diluées</span>, dont l'absorbance reste modérée&nbsp;: souvent moins de 1,5 à 2 avec les appareils de lycée. On le vérifie en regardant si les points de mesure sont bien <b>alignés avec l'origine</b>.</p>
</div>

<svg class="nt-svg nt-svg-s" viewBox="0 0 430 282" role="img" aria-label="Les points s’alignent aux faibles concentrations, puis passent sous la droite quand la solution est trop concentrée" font-family="system-ui, sans-serif"><rect x="36" y="45" width="158.2" height="205" fill="#ECFDF5"/><path d="M36.0 250.0L36.0 31.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M36.0 27.0L38.1 33.7L36.0 32.0L33.9 33.7Z" fill="#1E293B"/><path d="M36.0 250.0L401.1 250.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M406.0 250.0L399.3 252.1L401.0 250.0L399.3 247.9Z" fill="#1E293B"/><text x="26" y="35" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A</text><text x="416" y="255" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">C</text><path d="M194.2 250V45" fill="none" stroke="#6EE7B7" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 3"/><path d="M36.0 250.0L365.8 49.1" fill="none" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M36.0 250.0L39.4 248.0L42.7 245.9L46.1 243.9L49.5 241.9L52.8 239.8L56.2 237.8L59.6 235.8L62.9 233.7L66.3 231.7L69.7 229.7L73.0 227.7L76.4 225.6L79.8 223.6L83.1 221.6L86.5 219.6L89.8 217.6L93.2 215.5L96.6 213.5L99.9 211.5L103.3 209.5L106.7 207.5L110.0 205.5L113.4 203.5L116.8 201.5L120.1 199.6L123.5 197.6L126.9 195.6L130.2 193.6L133.6 191.7L137.0 189.7L140.3 187.8L143.7 185.8L147.1 183.9L150.4 181.9L153.8 180.0L157.2 178.1L160.5 176.2L163.9 174.3L167.2 172.4L170.6 170.5L174.0 168.7L177.3 166.8L180.7 165.0L184.1 163.1L187.4 161.3L190.8 159.5L194.2 157.7L197.5 156.0L200.9 154.2L204.3 152.5L207.6 150.8L211.0 149.1L214.4 147.4L217.7 145.7L221.1 144.1L224.5 142.5L227.8 140.9L231.2 139.4L234.6 137.9L237.9 136.4L241.3 134.9L244.7 133.4L248.0 132.0L251.4 130.6L254.8 129.3L258.1 128.0L261.5 126.7L264.8 125.4L268.2 124.2L271.6 123.0L274.9 121.9L278.3 120.8L281.7 119.7L285.0 118.6L288.4 117.6L291.8 116.6L295.1 115.7L298.5 114.8L301.9 113.9L305.2 113.1L308.6 112.3L312.0 111.5L315.3 110.8L318.7 110.1L322.1 109.4L325.4 108.8L328.8 108.2L332.2 107.6L335.5 107.0L338.9 106.5L342.2 106.0L345.6 105.5L349.0 105.1L352.3 104.7L355.7 104.3L359.1 103.9L362.4 103.5L365.8 103.2L369.2 102.9L372.5 102.6L375.9 102.3L379.3 102.0" fill="none" stroke="#0369A1" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M66.1 229.7H73.3M69.7 226.1V233.3" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M99.7 209.5H106.9M103.3 205.9V213.1" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M133.4 189.7H140.6M137.0 186.1V193.3" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M167.0 170.5H174.2M170.6 166.9V174.1" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M200.7 152.5H207.9M204.3 148.9V156.1" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M234.3 136.4H241.5M237.9 132.8V140.0" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M268.0 123.0H275.2M271.6 119.4V126.6" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M301.6 113.1H308.8M305.2 109.5V116.7" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M335.3 106.5H342.5M338.9 102.9V110.1" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M368.9 102.6H376.1M372.5 99.0V106.2" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><text x="115.087" y="270" font-size="13" fill="#047857" text-anchor="middle">loi valable</text><text x="290.087" y="270" font-size="13" fill="#64748B" text-anchor="middle">solution trop concentrée</text></svg>
<p class="nt-cap">Dans une solution trop concentrée, les points passent sous la droite.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">D'où vient cette limite&nbsp;?</span></summary>
<div class="nt-d-body">
<p>Avec une absorbance de 3, un millième seulement de la lumière atteint le détecteur&nbsp;: la moindre lumière parasite fausse la mesure. De plus, dans une solution concentrée, les entités sont si proches qu'elles se gênent et n'absorbent plus de la même façon. La limite dépend de l'appareil et de l'espèce. <a href="https://hal.science/hal-03885627/document" target="_blank" rel="noopener">Cet article</a> compare plusieurs spectrophotomètres.</p>
</div>
</details>

## Le dosage par étalonnage {.nt-h2}

### Comparer l'inconnu au connu {.nt-h3}

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un <span class="imp nt-hole">dosage par étalonnage</span> détermine la concentration d'un soluté à l'aide d'une courbe de référence, la <span class="imp nt-hole">courbe d'étalonnage</span>. Elle relie une grandeur facile à mesurer (absorbance, masse volumique, conductivité…) à la concentration.</p>
<p>La solution n'est pas transformée par la mesure&nbsp;: la méthode est généralement <b>non destructive</b>.</p>
</div>

<svg class="nt-svg nt-svg-s" viewBox="0 0 430 272" role="img" aria-label="Droite d’étalonnage : de l’absorbance mesurée, on rejoint la droite, puis on descend sur l’axe des concentrations" font-family="system-ui, sans-serif"><path d="M44.0 240.0L44.0 36.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M44.0 32.0L46.1 38.7L44.0 37.0L41.9 38.7Z" fill="#1E293B"/><path d="M44.0 240.0L389.1 240.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M394.0 240.0L387.3 242.1L389.0 240.0L387.3 237.9Z" fill="#1E293B"/><text x="34" y="40" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A</text><text x="402" y="245" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">C</text><path d="M44.0 240.0L361.3 57.6" fill="none" stroke="#0369A1" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M97.5 205.3H104.7M101.1 201.7V208.9" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M154.6 176.2H161.8M158.2 172.6V179.8" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M211.7 140.3H218.9M215.3 136.7V143.9" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M268.9 110.2H276.1M272.5 106.6V113.8" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M326.0 74.6H333.2M329.6 71.0V78.2" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M44.0 125.1L238.0 125.1" fill="none" stroke="#C2410C" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M242.9 125.1L236.2 127.2L237.9 125.1L236.2 123.0Z" fill="#C2410C"/><path d="M243.9 128.1L243.9 234.1" fill="none" stroke="#C2410C" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><path d="M243.9 239.0L241.8 232.3L243.9 234.0L246.0 232.3Z" fill="#C2410C"/><text x="34" y="130.088" font-size="16" fill="#C2410C" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A<tspan font-size="10.9" dy="4">x</tspan></text><text x="243.904" y="260" font-size="16" fill="#C2410C" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">C<tspan font-size="10.9" dy="4">x</tspan></text><text x="278.808" y="145.76" font-size="13" fill="#0369A1" text-anchor="start">droite d’étalonnage</text><circle cx="243.9" cy="125.1" r="2.6" fill="#C2410C"/></svg>
<p class="nt-cap">On construit la droite avec les étalons, puis on la lit à l'envers&nbsp;: de l'absorbance $A_x$ vers la concentration $C_x$.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Explication</span><span class="nt-sum">Comme un pèse-lettre</span></summary>
<div class="nt-d-body">
<p>Un pèse-lettre à ressort ne connaît pas les grammes. On y pose des masses connues, on repère à chaque fois la position de l'aiguille, et l'on obtient une graduation. N'importe quel objet peut ensuite être pesé.</p>
<p>La courbe d'étalonnage n'est pas forcément une droite. Il faut seulement qu'elle <b>monte toujours</b>, ou descende toujours&nbsp;: une valeur mesurée correspond alors à une seule concentration. Une droite reste préférable, car la précision est la même sur toute la gamme.</p>
</div>
</details>

### Le protocole {.nt-h3}

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-list-check"></i>Méthode&nbsp;: doser par étalonnage</p>
<ol class="nt-steps">
<li><p class="nt-step-t">Choisir la longueur d'onde</p><p>On réalise le spectre d'absorption de l'espèce à doser et on repère <span class="imp nt-hole">$\lambda_{max}$</span>.</p></li>
<li><p class="nt-step-t">Préparer la gamme étalon</p><p>À partir d'une solution mère de concentration connue de la même espèce, on prépare plusieurs solutions par <a href="../../../tspe/cours/dilution">dilution</a>.</p></li>
<li><p class="nt-step-t">Régler l'appareil</p><p>On règle le spectrophotomètre sur $\lambda_{max}$, puis on fait le <span class="imp nt-hole">blanc</span> avec le solvant.</p></li>
<li><p class="nt-step-t">Tracer la courbe d'étalonnage</p><p>On mesure l'absorbance de chaque étalon dans des cuves identiques, puis on trace $A$ en fonction de $C$.</p></li>
<li><p class="nt-step-t">Mesurer la solution inconnue</p><p>On mesure son absorbance $A_x$ dans les mêmes conditions. Si elle sort de la gamme, on <span class="imp nt-hole">dilue</span> la solution et on recommence.</p></li>
<li><p class="nt-step-t">En déduire la concentration</p><p>On lit $C_x$ sur la courbe ou, si c'est une droite qui passe par l'origine, on calcule $C_x = \dfrac{A_x}{k}$. Si l'on a dilué, on multiplie par le facteur de dilution.</p></li>
</ol>
</div>

<div class="nt-cle"><i class="fa-solid fa-hand-point-right"></i><div><b>Pour préparer la gamme</b>&nbsp;: <a href="../../../tspe/cours/dilution/#utiliser-une-propipette">prélever à la pipette jaugée</a>, puis <a href="../../../tspe/cours/dilution/#ajuster-au-trait">compléter la fiole jusqu'au trait</a>.</div></div>

Le réglage de l'appareil, en vidéo&nbsp;:

{{< youtube-plus id="aTcJy2S1eCs" ratio="16x9" width="500" shadow=true rounded=true >}}

### Placer la cuve {.nt-h3}

La lumière doit traverser deux faces bien transparentes, toujours les mêmes, pour le blanc comme pour les mesures.

{{< cuve-spectro >}}

### S'entraîner {.nt-h3}

<div class="nt-lab" id="lab-dosage">
<p class="nt-tag"><i class="fa-solid fa-vial-circle-check"></i>Laboratoire virtuel</p>
<p class="nt-lab-title">Doser le colorant bleu E133 d'une boisson</p>
<div class="nt-btns"><div class="nt-seg" role="radiogroup" aria-label="Longueur d'onde"><label><input type="radio" name="dl" value="500" checked><span>500 nm</span></label><label><input type="radio" name="dl" value="580"><span>580 nm</span></label><label><input type="radio" name="dl" value="630"><span>630 nm</span></label></div></div>
<canvas role="img" aria-label="Courbe d'étalonnage : absorbance en fonction de la concentration en micromoles par litre"></canvas>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="gamme">Mesurer la gamme</button><button type="button" class="nt-btn" data-act="inc">Mesurer la boisson</button><button type="button" class="nt-btn" data-act="dil">Diluer la boisson 10 fois</button></div>
<div class="nt-ctrls"><label class="nt-ctrl">Lecture sur la droite&nbsp;: <b class="out-x"></b><input type="range" data-in="x" min="0" max="10" step="0.1" value="1"></label></div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-tr-ans"><span class="nt-champ"><label for="dos-x">$C$ de la boisson&nbsp;=</label><input id="dos-x" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 3,5"><span class="nt-u">µmol·L<sup>−1</sup></span></span><button type="button" class="nt-btn nt-btn-main" data-act="check"><i class="fa-solid fa-check"></i>&nbsp; Valider</button></div>
<p class="nt-verdict" aria-live="polite"></p>
<div class="nt-btns"><button type="button" class="nt-btn" data-act="new"><i class="fa-solid fa-rotate"></i>&nbsp; Une autre boisson</button></div>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Exercice</p>
<p>Une boisson bleue contient le colorant E133 ($M = \pu{793 g*mol-1}$). À $\pu{630 nm}$, dans la même cuve, un étalon de concentration $\pu{6,0 µmol*L-1}$ a une absorbance de 0,78. La boisson, <b>diluée 5 fois</b>, a une absorbance de 0,52.</p>
<ul class="nt-facts">
<li>Quelle est la concentration en quantité de matière de E133 dans la boisson&nbsp;?</li>
<li>Quelle est sa concentration en masse&nbsp;?</li>
<li>La dose journalière admissible est de $\pu{6 mg}$ par kilogramme de masse corporelle. Quel volume de boisson faudrait-il boire en une journée pour l'atteindre, à $\pu{60 kg}$&nbsp;?</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">20 µmol·L<sup>−1</sup>, soit 16 mg·L<sup>−1</sup></span></summary>
<div class="nt-d-body">
<p><b>Coefficient $k$&nbsp;:</b><br>
$k = \dfrac{A}{C} = \dfrac{0{,}78}{\pu{6,0 µmol*L-1}} = \pu{0,13 L*µmol-1}$.</p>
<p><b>Solution diluée&nbsp;:</b><br>
$C_\text{diluée} = \dfrac{0{,}52}{\pu{0,13 L*µmol-1}} = \pu{4,0 µmol*L-1}$.</p>
<p><b>Boisson&nbsp;:</b> elle est 5 fois plus concentrée.<br>
$C = 5 \times \pu{4,0 µmol*L-1} = \pu{20 µmol*L-1}$.</p>
<p><b>Concentration en masse&nbsp;:</b><br>
$C_m = C \times M = \pu{20E-6 mol*L-1} \times \pu{793 g*mol-1} \approx \pu{1,6E-2 g*L-1} = \pu{16 mg*L-1}$.</p>
<p><b>Dose journalière&nbsp;:</b> $60 \times 6 = \pu{360 mg}$.<br>
$V = \dfrac{\pu{360 mg}}{\pu{16 mg*L-1}} \approx \pu{23 L}$.</p>
</div>
</details>

### À quelles conditions&nbsp;? {.nt-h3}

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Deux conditions</p>
<ul class="nt-facts">
<li>L'espèce doit absorber dans le domaine <span class="imp nt-hole">UV-visible</span>. Si elle absorbe dans le visible, la solution est colorée.</li>
<li>Elle doit être <span class="imp nt-hole">la seule</span> à absorber à la longueur d'onde choisie. Sinon, l'absorbance mesurée additionne les contributions de plusieurs espèces.</li>
</ul>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 560 232" role="img" aria-label="À gauche, les spectres des deux espèces ne se recouvrent pas : le dosage est possible ; à droite, ils se recouvrent : il est impossible" font-family="system-ui, sans-serif"><linearGradient id="g3229"><stop offset="0.000" stop-color="#730db2"/><stop offset="0.028" stop-color="#7313c5"/><stop offset="0.056" stop-color="#7319d8"/><stop offset="0.083" stop-color="#5b1fe4"/><stop offset="0.111" stop-color="#4326f1"/><stop offset="0.139" stop-color="#3438f2"/><stop offset="0.167" stop-color="#274cf2"/><stop offset="0.194" stop-color="#1e66f1"/><stop offset="0.222" stop-color="#1c8dec"/><stop offset="0.250" stop-color="#1ab5e7"/><stop offset="0.278" stop-color="#1ac4bc"/><stop offset="0.306" stop-color="#1aca84"/><stop offset="0.333" stop-color="#27cd65"/><stop offset="0.361" stop-color="#3bcf51"/><stop offset="0.389" stop-color="#51d23f"/><stop offset="0.417" stop-color="#7bd835"/><stop offset="0.444" stop-color="#a5de2b"/><stop offset="0.472" stop-color="#cae026"/><stop offset="0.500" stop-color="#edde26"/><stop offset="0.528" stop-color="#ffd025"/><stop offset="0.556" stop-color="#ffb322"/><stop offset="0.583" stop-color="#ff961f"/><stop offset="0.611" stop-color="#fa7d21"/><stop offset="0.639" stop-color="#f46323"/><stop offset="0.667" stop-color="#ee4a25"/><stop offset="0.694" stop-color="#e83626"/><stop offset="0.722" stop-color="#e03024"/><stop offset="0.750" stop-color="#d72b21"/><stop offset="0.778" stop-color="#cf251f"/><stop offset="0.806" stop-color="#c71f1d"/><stop offset="0.833" stop-color="#bf191b"/><stop offset="0.861" stop-color="#b61419"/><stop offset="0.889" stop-color="#aa1218"/><stop offset="0.917" stop-color="#9f1016"/><stop offset="0.944" stop-color="#940f15"/><stop offset="0.972" stop-color="#880d13"/><stop offset="1.000" stop-color="#7d0b12"/></linearGradient><rect x="26" y="171" width="215" height="6" fill="url(#g3229)"/><path d="M26.0 170.0L26.0 26.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M26.0 22.0L28.1 28.7L26.0 27.0L23.9 28.7Z" fill="#1E293B"/><path d="M26.0 170.0L256.1 170.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M261.0 170.0L254.3 172.1L256.0 170.0L254.3 167.9Z" fill="#1E293B"/><text x="16" y="30" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A</text><text x="269" y="175" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">λ</text><path d="M26.0 82.7L29.1 79.7L32.1 76.6L35.2 74.4L38.3 73.4L41.4 73.9L44.4 75.9L47.5 79.2L50.6 84.0L53.6 90.4L56.7 98.0L59.8 106.2L62.9 114.7L65.9 122.9L69.0 130.9L72.1 139.1L75.1 147.0L78.2 153.9L81.3 159.2L84.4 162.9L87.4 165.3L90.5 166.5L93.6 167.3L96.6 167.9L99.7 168.1L102.8 168.2L105.9 168.3L108.9 168.3L112.0 168.4L115.1 168.6L118.1 168.7L121.2 168.7L124.3 168.8L127.4 168.8L130.4 168.8L133.5 168.6L136.6 168.6L139.6 169.0L142.7 169.4L145.8 169.5L148.9 169.4L151.9 169.2L155.0 169.0L158.1 168.9L161.1 168.9L164.2 168.8L167.3 168.8L170.4 168.7L173.4 168.8L176.5 168.9L179.6 169.0L182.6 169.0L185.7 168.9L188.8 168.8L191.9 168.7L194.9 168.7L198.0 168.7L201.1 168.8L204.1 168.8L207.2 168.7L210.3 168.5L213.4 168.6L216.4 168.8L219.5 168.9L222.6 168.9L225.6 168.9L228.7 168.9L231.8 169.0L234.9 169.1L237.9 169.3L241.0 169.5" fill="none" stroke="#B45309" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M26.0 161.5L29.1 161.8L32.1 162.6L35.2 164.0L38.3 165.6L41.4 167.1L44.4 168.2L47.5 169.0L50.6 169.5L53.6 169.7L56.7 169.8L59.8 169.9L62.9 169.9L65.9 169.9L69.0 169.9L72.1 169.8L75.1 169.6L78.2 169.2L81.3 168.8L84.4 168.5L87.4 168.2L90.5 167.8L93.6 167.2L96.6 166.5L99.7 165.6L102.8 164.5L105.9 163.2L108.9 161.8L112.0 160.3L115.1 158.6L118.1 156.3L121.2 153.7L124.3 150.5L127.4 146.8L130.4 142.8L133.5 138.8L136.6 134.9L139.6 131.0L142.7 126.7L145.8 121.2L148.9 114.2L151.9 104.8L155.0 92.7L158.1 78.9L161.1 66.3L164.2 58.4L167.3 58.4L170.4 67.4L173.4 83.2L176.5 101.7L179.6 119.9L182.6 135.0L185.7 146.2L188.8 154.3L191.9 159.7L194.9 163.0L198.0 165.2L201.1 166.6L204.1 167.5L207.2 167.9L210.3 168.3L213.4 168.6L216.4 168.7L219.5 168.8L222.6 169.1L225.6 169.2L228.7 169.3L231.8 169.3L234.9 169.4L237.9 169.6L241.0 169.7" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M166.1 170V45.8" fill="none" stroke="#1E293B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="166.057" y="38.7778" font-size="15" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">λ<tspan font-size="10.2" dy="3.75">max</tspan></text><text x="133" y="206" font-size="13" fill="#1E293B" text-anchor="middle">dosage possible</text><text x="133" y="223" font-size="13" fill="#64748B" text-anchor="middle">seul le colorant bleu absorbe</text><linearGradient id="g4346"><stop offset="0.000" stop-color="#730db2"/><stop offset="0.028" stop-color="#7313c5"/><stop offset="0.056" stop-color="#7319d8"/><stop offset="0.083" stop-color="#5b1fe4"/><stop offset="0.111" stop-color="#4326f1"/><stop offset="0.139" stop-color="#3438f2"/><stop offset="0.167" stop-color="#274cf2"/><stop offset="0.194" stop-color="#1e66f1"/><stop offset="0.222" stop-color="#1c8dec"/><stop offset="0.250" stop-color="#1ab5e7"/><stop offset="0.278" stop-color="#1ac4bc"/><stop offset="0.306" stop-color="#1aca84"/><stop offset="0.333" stop-color="#27cd65"/><stop offset="0.361" stop-color="#3bcf51"/><stop offset="0.389" stop-color="#51d23f"/><stop offset="0.417" stop-color="#7bd835"/><stop offset="0.444" stop-color="#a5de2b"/><stop offset="0.472" stop-color="#cae026"/><stop offset="0.500" stop-color="#edde26"/><stop offset="0.528" stop-color="#ffd025"/><stop offset="0.556" stop-color="#ffb322"/><stop offset="0.583" stop-color="#ff961f"/><stop offset="0.611" stop-color="#fa7d21"/><stop offset="0.639" stop-color="#f46323"/><stop offset="0.667" stop-color="#ee4a25"/><stop offset="0.694" stop-color="#e83626"/><stop offset="0.722" stop-color="#e03024"/><stop offset="0.750" stop-color="#d72b21"/><stop offset="0.778" stop-color="#cf251f"/><stop offset="0.806" stop-color="#c71f1d"/><stop offset="0.833" stop-color="#bf191b"/><stop offset="0.861" stop-color="#b61419"/><stop offset="0.889" stop-color="#aa1218"/><stop offset="0.917" stop-color="#9f1016"/><stop offset="0.944" stop-color="#940f15"/><stop offset="0.972" stop-color="#880d13"/><stop offset="1.000" stop-color="#7d0b12"/></linearGradient><rect x="306" y="171" width="215" height="6" fill="url(#g4346)"/><path d="M306.0 170.0L306.0 26.9" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M306.0 22.0L308.1 28.7L306.0 27.0L303.9 28.7Z" fill="#1E293B"/><path d="M306.0 170.0L536.1 170.0" fill="none" stroke="#1E293B" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M541.0 170.0L534.3 172.1L536.0 170.0L534.3 167.9Z" fill="#1E293B"/><text x="296" y="30" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">A</text><text x="549" y="175" font-size="16" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">λ</text><path d="M306.0 168.6L309.1 168.1L312.1 167.3L315.2 166.3L318.3 165.5L321.4 165.1L324.4 165.0L327.5 164.9L330.6 164.8L333.6 164.5L336.7 164.4L339.8 164.3L342.9 164.3L345.9 164.3L349.0 164.3L352.1 163.9L355.1 163.3L358.2 162.7L361.3 161.6L364.4 160.4L367.4 159.2L370.5 157.8L373.6 156.0L376.6 153.7L379.7 151.0L382.8 147.9L385.9 144.3L388.9 140.3L392.0 136.1L395.1 131.7L398.1 126.7L401.2 121.6L404.3 116.7L407.4 111.4L410.4 106.0L413.5 100.3L416.6 94.6L419.6 88.9L422.7 83.2L425.8 77.9L428.9 73.5L431.9 71.1L435.0 71.1L438.1 73.5L441.1 78.6L444.2 86.2L447.3 95.4L450.4 105.9L453.4 116.7L456.5 126.8L459.6 136.0L462.6 143.9L465.7 150.2L468.8 155.4L471.9 159.2L474.9 162.0L478.0 164.0L481.1 165.4L484.1 166.5L487.2 167.2L490.3 167.6L493.4 167.8L496.4 167.9L499.5 168.1L502.6 168.3L505.6 168.5L508.7 168.6L511.8 168.8L514.9 168.9L517.9 169.1L521.0 169.2" fill="none" stroke="#7C3AED" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M306.0 161.5L309.1 161.8L312.1 162.6L315.2 164.0L318.3 165.6L321.4 167.1L324.4 168.2L327.5 169.0L330.6 169.5L333.6 169.7L336.7 169.8L339.8 169.9L342.9 169.9L345.9 169.9L349.0 169.9L352.1 169.8L355.1 169.6L358.2 169.2L361.3 168.8L364.4 168.5L367.4 168.2L370.5 167.8L373.6 167.2L376.6 166.5L379.7 165.6L382.8 164.5L385.9 163.2L388.9 161.8L392.0 160.3L395.1 158.6L398.1 156.3L401.2 153.7L404.3 150.5L407.4 146.8L410.4 142.8L413.5 138.8L416.6 134.9L419.6 131.0L422.7 126.7L425.8 121.2L428.9 114.2L431.9 104.8L435.0 92.7L438.1 78.9L441.1 66.3L444.2 58.4L447.3 58.4L450.4 67.4L453.4 83.2L456.5 101.7L459.6 119.9L462.6 135.0L465.7 146.2L468.8 154.3L471.9 159.7L474.9 163.0L478.0 165.2L481.1 166.6L484.1 167.5L487.2 167.9L490.3 168.3L493.4 168.6L496.4 168.7L499.5 168.8L502.6 169.1L505.6 169.2L508.7 169.3L511.8 169.3L514.9 169.4L517.9 169.6L521.0 169.7" fill="none" stroke="#0369A1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M446.1 170V45.8" fill="none" stroke="#1E293B" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3"/><text x="446.057" y="38.7778" font-size="15" fill="#1E293B" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic">λ<tspan font-size="10.2" dy="3.75">max</tspan></text><text x="413" y="206" font-size="13" fill="#1E293B" text-anchor="middle">dosage impossible</text><text x="413" y="223" font-size="13" fill="#64748B" text-anchor="middle">les deux colorants absorbent</text></svg>
<p class="nt-cap">Dosage d'un colorant bleu. À gauche, l'autre colorant n'absorbe pas à $\lambda_{max}$. À droite, il absorbe lui aussi.</p>

<div class="nt-b nt-ex">
<p class="nt-tag"><i class="fa-solid fa-lightbulb"></i>Exemple&nbsp;: un sirop de menthe</p>
<p>Un sirop de menthe contient souvent un mélange de tartrazine (jaune) et d'un colorant bleu. À $\pu{630 nm}$, la tartrazine n'absorbe pas&nbsp;: on peut y doser le bleu sans séparer les deux colorants. Autour de $\pu{425 nm}$, le bleu absorbe très peu&nbsp;: on y dose la tartrazine.</p>
</div>

<div class="nt-lab nt-trainer" id="tr-dosage">
<p class="nt-tag"><i class="fa-solid fa-dumbbell"></i>Entraînement</p>
<p class="nt-lab-title">Calculer avec la loi de Beer-Lambert</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q nt-tr-q"></p>
<div class="nt-tr-ans"><span class="nt-champ"><label for="trd-x"><span class="out-g"></span>&nbsp;=</label><input id="trd-x" type="text" inputmode="decimal" autocomplete="off" placeholder="ex. 2,5"><span class="nt-u"></span></span><button type="button" class="nt-btn nt-btn-main" data-act="check"><i class="fa-solid fa-check"></i>&nbsp; Valider</button></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn" data-act="next">Question suivante</button></div>
</div>

## Testez-vous {.nt-h2}

<div class="nt-lab nt-quizlab" id="quiz-final">
<p class="nt-tag"><i class="fa-solid fa-hand-pointer"></i>Quiz</p>
<p class="nt-lab-title">Testez-vous sur la spectrophotométrie</p>
<p class="nt-qnum"></p>
<div class="nt-prog" aria-hidden="true"></div>
<div class="nt-qcard">
<p class="nt-ql-q"></p>
<div class="nt-ql-btns"></div>
</div>
<p class="nt-msg" aria-live="polite"></p>
<div class="nt-read" aria-live="polite"><span>score&nbsp;: <b class="out-score">0 / 0</b></span></div>
<div class="nt-btns"><button type="button" class="nt-btn nt-btn-main" data-act="next">Question suivante</button></div>
</div>

<script>
(function () {
  'use strict';
  /* =================== utilitaires communs =================== */
  var INK = '#1E293B', BLUE = '#2A6BC4', BLUE_LT = '#458EEC', NAVY = '#12305A', SKY = '#0284C7', AMBER = '#D97706', EMER = '#059669', ROSE = '#E11D48', SLATE = '#475569', MUTED = '#94A3B8', GRID = '#E2E8F0', GRID2 = '#CBD5E1';
  var FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function $(r, s) { return r.querySelector(s); }
  function $$(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }
  function grp(s) {   /* espaces fines entre groupes de trois chiffres, de part et d'autre de la virgule */
    var p = s.split('.'), neg = p[0].charAt(0) === '-'; if (neg) { p[0] = p[0].slice(1); }
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');
    if (p[1]) { p[1] = p[1].replace(/(\d{3})(?=\d)/g, '$1\u202F'); }
    return (neg ? '\u2212' : '') + p.join(',');
  }
  function fmt(x, d) { return grp(x.toFixed(d === undefined ? 0 : d)); }
  function sig(x, n) {   /* n chiffres significatifs */
    if (x === 0) { return '0'; }
    var e = Math.floor(Math.log10(Math.abs(x))), d = Math.max(0, n - 1 - e);
    return grp(Number(x.toPrecision(n)).toFixed(d));
  }
  function num(s) {
    s = String(s).trim().replace(/[\s\u202F\u00A0]/g, '').replace(',', '.');
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) { return NaN; }
    return parseFloat(s);
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* un curseur envoie des dizaines de changements : on ne compose que la dernière version de chaque bloc,
     un bloc à la fois, et seulement après la première passe de MathJax sur la page */
  var aComposer = [], minuteur = null, enCours = false;
  function typeset(el) {
    if (aComposer.indexOf(el) < 0) aComposer.push(el);
    if (!minuteur) minuteur = setTimeout(composer, 60);
  }
  function composer() {
    var M = window.MathJax, blocs;
    minuteur = null;
    if (enCours) return;
    if (!M || !M.startup || !M.startup.promise || !M.typesetPromise) { minuteur = setTimeout(composer, 250); return; }
    blocs = aComposer; aComposer = []; enCours = true;
    M.startup.promise.then(function () { M.typesetClear(blocs); return M.typesetPromise(blocs); })
      .catch(function (e) { console.error(e); })
      .then(function () { enCours = false; if (aComposer.length && !minuteur) minuteur = setTimeout(composer, 0); });
  }
  function Canvas(cv, hFn, draw) {   /* canevas à la résolution de l'écran, redessiné au redimensionnement */
    var o = { cv: cv, W: 0, H: 0, ctx: null };
    o.size = function () {
      var dpr = window.devicePixelRatio || 1, W = cv.clientWidth || (cv.parentNode && cv.parentNode.clientWidth) || 600;
      var H = hFn(W); cv.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      o.W = W; o.H = H; o.ctx = cv.getContext('2d'); o.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(o);
    };
    var to; window.addEventListener('resize', function () { clearTimeout(to); to = setTimeout(o.size, 80); });
    o.size(); return o;
  }
  function Loop(el, step) {   /* boucle d'animation, suspendue quand l'élément est hors écran ; step(dt) renvoie false pour s'arrêter */
    var vis = true, on = false, want = false, last = 0;
    function frame(t) {
      if (!on) { return; }
      if (!vis) { on = false; return; }
      var dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t;
      if (step(dt) === false) { on = false; want = false; return; }
      requestAnimationFrame(frame);
    }
    function kick() { want = true; if (on) { return; } on = true; last = 0; requestAnimationFrame(frame); }
    if ('IntersectionObserver' in window) { new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (vis && want) { kick(); } }).observe(el); }
    return { kick: kick, stop: function () { want = false; on = false; } };
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function pill(ctx, s, x, y, o) {   /* étiquette sur pastille de fond */
    o = o || {}; var sz = o.size || 12; ctx.save(); ctx.font = (o.italic ? 'italic ' : '') + sz + 'px ' + (o.serif ? 'Georgia, serif' : FONT);
    var w = ctx.measureText(s).width + 12, h = sz + 8, x0 = o.align === 'left' ? x : (o.align === 'right' ? x - w : x - w / 2);
    rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || 'rgba(255,255,255,0.93)'; ctx.fill();
    if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.fillStyle = o.col || INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x0 + w / 2, y + 0.5); ctx.restore(); return w;
  }
  function txt(ctx, s, x, y, o) {
    o = o || {}; ctx.save(); ctx.font = (o.italic ? 'italic ' : '') + (o.size || 12) + 'px ' + (o.serif ? 'Georgia, serif' : FONT);
    ctx.fillStyle = o.col || INK; ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.fillText(s, x, y); ctx.restore();
  }
  function arrow(ctx, x1, y1, x2, y2, col, both, L) {   /* flèche fine, éventuellement double */
    L = L || 7; var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x1 + (both ? ux * L * 0.8 : 0), y1 + (both ? uy * L * 0.8 : 0)); ctx.lineTo(x2 - ux * L * 0.8, y2 - uy * L * 0.8); ctx.stroke();
    function hd(x, y, a, b) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - a * L - b * 3.2, y - b * L + a * 3.2); ctx.lineTo(x - a * L + b * 3.2, y - b * L - a * 3.2); ctx.closePath(); ctx.fill(); }
    hd(x2, y2, ux, uy); if (both) { hd(x1, y1, -ux, -uy); }
    ctx.restore();
  }
  /* série de questions : numéro, pastilles de progression, score, bilan */
  function Serie(root, N, api) {
    var prog = $(root, '.nt-prog'), num0 = $(root, '.nt-qnum'), sc = $(root, '.out-score'), next = $(root, '[data-act="next"]'), msg = $(root, '.nt-msg');
    var S = { k: 0, res: [], good: 0, fini: false, answered: false, N: N };
    S.progres = function () {
      var h = ''; for (var i = 0; i < N; i++) { h += '<i class="' + (S.res[i] === true ? 'ok' : (S.res[i] === false ? 'ko' : '')) + (i === S.k && !S.fini ? ' cur' : '') + '"></i>'; }
      prog.innerHTML = h; num0.textContent = S.fini ? 'Bilan' : 'Question ' + (S.k + 1) + ' sur ' + N;
    };
    S.answer = function (ok, html, pre) {
      S.answered = true; S.res[S.k] = ok; if (ok) { S.good++; }
      msg.className = 'nt-msg nt-fb ' + (ok ? 'ok' : 'ko'); msg.innerHTML = (pre || (ok ? '<b>Bravo&nbsp;!</b> ' : '<b>Pas tout à fait.</b> ')) + html; typeset(msg);
      sc.textContent = S.good + ' / ' + (S.k + 1); S.progres(); next.disabled = false; next.textContent = S.k === N - 1 ? 'Voir le bilan' : 'Question suivante';
    };
    S.go = function () { S.answered = false; msg.className = 'nt-msg'; msg.innerHTML = ''; next.disabled = true; next.textContent = S.k === N - 1 ? 'Voir le bilan' : 'Question suivante'; api.show(S.k); S.progres(); };
    S.start = function () { S.k = 0; S.res = []; S.good = 0; S.fini = false; sc.textContent = '0 / 0'; if (api.init) { api.init(); } S.go(); };
    S.say = function (html) { msg.className = 'nt-msg'; msg.innerHTML = html; };
    next.addEventListener('click', function () {
      if (S.fini) { S.start(); return; }
      if (!S.answered) { return; }
      if (S.k < N - 1) { S.k++; S.go(); }
      else {
        S.fini = true; S.progres(); msg.className = 'nt-msg'; msg.innerHTML = '';
        var r = S.good / N;
        api.bilan(S.good, r >= 0.85 ? 'Excellent&nbsp;: c\u2019est maîtrisé&nbsp;!' : (r >= 0.5 ? 'Bien. Relisez les corrections des questions manquées, puis recommencez avec de nouvelles valeurs.' : 'Relisez le cours, puis recommencez&nbsp;: les valeurs changent à chaque fois.'));
        next.textContent = 'Recommencer'; next.disabled = false;
      }
    });
    return S;
  }
  function vec(ctx, x1, y1, x2, y2, col, w, L) {   /* flèche de vecteur, tête pleine */
    var dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy); if (d < 0.5) { return; }
    L = Math.min(L || 11, d * 0.6); var ux = dx / d, uy = dy / d, W2 = L * 0.45;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * L * 0.8, y2 - uy * L * 0.8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * L - uy * W2, y2 - uy * L + ux * W2); ctx.lineTo(x2 - ux * L + uy * W2, y2 - uy * L - ux * W2); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  /* =================== quiz à choix =================== */
  function Quiz(root, BANQUE, nb, fabrique) {
    var qEl = $(root, '.nt-ql-q'), bx = $(root, '.nt-ql-btns'), Q = [];
    var S = Serie(root, nb, {
      init: function () { Q = fabrique ? fabrique() : shuffle(BANQUE.slice()).slice(0, nb); },
      show: function (k) {
        var q = Q[k], ordre = q[3] ? q[1].map(function (_, i) { return i; }) : shuffle(q[1].map(function (_, i) { return i; })); qEl.innerHTML = q[0]; bx.innerHTML = ''; bx.hidden = false;
        ordre.forEach(function (i) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-btn nt-choix'; b.innerHTML = q[1][i]; b.setAttribute('data-i', i);
          b.addEventListener('click', function () {
            if (S.answered) { return; } var ok = i === (q[4] || 0);
            b.classList.add(ok ? 'nt-choix-ok' : 'nt-choix-ko'); if (!ok) { $(bx, '[data-i="' + (q[4] || 0) + '"]').classList.add('nt-choix-ok'); }
            S.answer(ok, q[2], ok ? null : '<b>Non.</b> ');
          });
          bx.appendChild(b);
        });
        typeset(qEl); typeset(bx);   /* les réponses peuvent contenir des formules */
      },
      bilan: function (g) { qEl.innerHTML = '<span class="nt-big-score">' + g + '&nbsp;/&nbsp;' + nb + '</span><br>' + (g / nb >= 0.85 ? 'Excellent&nbsp;!' : 'Relisez les explications des questions manquées, puis recommencez&nbsp;: les questions seront mélangées.'); bx.innerHTML = ''; bx.hidden = true; }
    });
    S.start();
  }

  /* =================== outils du chapitre =================== */
  function tex(s) { return String(s).replace(/\u202F/g, ''); }
  function choix(root, nom, f) { $$(root, 'input[name="' + nom + '"]').forEach(function (r) { r.addEventListener('change', function () { f(r.value); }); }); }
  /* spectres mesurés, de 380 à 780 nm par pas de 5 nm */
  var TAB = {"all": [0.217,0.211,0.192,0.166,0.15,0.149,0.153,0.159,0.166,0.172,0.179,0.19,0.209,0.238,0.276,0.318,0.361,0.403,0.444,0.487,0.53,0.568,0.596,0.613,0.621,0.619,0.608,0.592,0.57,0.539,0.498,0.448,0.39,0.325,0.26,0.199,0.148,0.108,0.079,0.058,0.043,0.031,0.021,0.015,0.013,0.013,0.011,0.01,0.011,0.011,0.012,0.012,0.011,0.011,0.011,0.009,0.009,0.01,0.011,0.011,0.011,0.011,0.011,0.011,0.012,0.012,0.011,0.009,0.009,0.009,0.009,0.008,0.008,0.007,0.007,0.007,0.007,0.006,0.006,0.006,0.005],
    "ery": [0.009,0.006,0.006,0.008,0.011,0.014,0.018,0.021,0.025,0.028,0.032,0.037,0.044,0.051,0.059,0.069,0.083,0.103,0.13,0.163,0.198,0.229,0.257,0.288,0.332,0.396,0.477,0.557,0.602,0.579,0.481,0.348,0.225,0.134,0.074,0.042,0.027,0.02,0.016,0.013,0.01,0.009,0.009,0.009,0.008,0.007,0.007,0.007,0.006,0.004,0.003,0.003,0.003,0.004,0.004,0.004,0.004,0.004,0.004,0.003,0.003,0.003,0.002,0.002,0.002,0.001,0.001,0.002,0.002,0.002,0.002,0.001,0.001,0.001,0.001,0.001,0.001,0.001,0.0,0.0,0.0],
    "tar": [0.422,0.418,0.406,0.398,0.403,0.417,0.431,0.441,0.446,0.444,0.434,0.419,0.397,0.367,0.333,0.294,0.255,0.217,0.18,0.142,0.106,0.074,0.05,0.033,0.022,0.016,0.012,0.01,0.009,0.008,0.008,0.008,0.007,0.007,0.006,0.006,0.006,0.005,0.006,0.006,0.006,0.005,0.003,0.002,0.003,0.004,0.005,0.005,0.005,0.006,0.006,0.006,0.006,0.005,0.005,0.005,0.005,0.006,0.006,0.006,0.006,0.006,0.005,0.006,0.007,0.007,0.006,0.005,0.005,0.005,0.005,0.005,0.004,0.003,0.002,0.002,0.002,0.002,0.003,0.003,0.004],
    "ora": [0.257,0.246,0.243,0.252,0.263,0.273,0.284,0.297,0.313,0.333,0.359,0.392,0.431,0.475,0.52,0.563,0.602,0.637,0.661,0.672,0.668,0.653,0.636,0.615,0.584,0.537,0.471,0.387,0.292,0.204,0.133,0.083,0.054,0.038,0.027,0.019,0.016,0.015,0.014,0.012,0.009,0.009,0.011,0.011,0.01,0.009,0.009,0.01,0.011,0.01,0.009,0.008,0.007,0.006,0.007,0.006,0.005,0.005,0.004,0.004,0.004,0.004,0.004,0.003,0.002,0.002,0.002,0.003,0.002,0.002,0.002,0.001,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],
    "bri": [0.083,0.081,0.073,0.064,0.059,0.057,0.052,0.042,0.031,0.02,0.012,0.007,0.004,0.002,0.001,0.001,0.001,0.001,0.001,0.002,0.003,0.005,0.008,0.01,0.012,0.015,0.019,0.024,0.03,0.038,0.047,0.057,0.067,0.079,0.095,0.113,0.135,0.161,0.188,0.216,0.243,0.27,0.3,0.338,0.387,0.451,0.535,0.631,0.718,0.773,0.773,0.71,0.601,0.473,0.347,0.242,0.164,0.108,0.071,0.049,0.033,0.023,0.018,0.014,0.012,0.01,0.009,0.008,0.006,0.005,0.005,0.005,0.004,0.003,0.002,0.002,0.001,0.001,0.002,0.003,0.003],
    "ind": [0.046,0.042,0.03,0.016,0.01,0.014,0.02,0.027,0.033,0.036,0.037,0.037,0.038,0.04,0.041,0.042,0.042,0.041,0.042,0.044,0.049,0.053,0.061,0.07,0.079,0.089,0.102,0.119,0.138,0.161,0.188,0.217,0.247,0.279,0.315,0.352,0.389,0.427,0.467,0.508,0.55,0.591,0.632,0.671,0.703,0.721,0.721,0.704,0.666,0.611,0.543,0.467,0.388,0.315,0.247,0.19,0.144,0.107,0.079,0.058,0.044,0.033,0.026,0.021,0.018,0.016,0.015,0.014,0.012,0.011,0.01,0.009,0.008,0.007,0.006,0.005,0.004,0.004,0.005,0.005,0.005],
    "cui": [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.001,0.003,0.005,0.007,0.009,0.01,0.011,0.01,0.009,0.009,0.01,0.011,0.013,0.014,0.014,0.014,0.015,0.017,0.018,0.019,0.021,0.024,0.025,0.026,0.028,0.032,0.034,0.036,0.04,0.045,0.05,0.054,0.059,0.066,0.073,0.08,0.087,0.096,0.107,0.119,0.133,0.148,0.164,0.181,0.2,0.221,0.244,0.268,0.291,0.317,0.342,0.368,0.396,0.426,0.458,0.491,0.524,0.558,0.594,0.629,0.662,0.694,0.723,0.751,0.777,0.802,0.825,0.848,0.868,0.888,0.907,0.925,0.936]};
  TAB.ver = TAB.tar.map(function (a, i) { return a + 0.6 * TAB.bri[i]; });
  function absorb(cle, l) { var u = Math.min(79.999, Math.max(0, (l - 380) / 5)), i = Math.floor(u); return TAB[cle][i] + (u - i) * (TAB[cle][i + 1] - TAB[cle][i]); }
  /* couleur d'une radiation */
  var RAD = [[380, .45, 0, .55], [420, .45, .1, .85], [440, .25, .15, .95], [465, .12, .35, .95], [490, .1, .75, .9], [510, .1, .8, .45], [535, .3, .82, .25], [560, .72, .88, .15], [580, 1, .87, .15], [605, 1, .58, .12], [640, .92, .22, .15], [700, .72, .08, .1], [780, .35, .02, .05]];
  function lam(l, f) {
    var i = 0; f = f === undefined ? 1 : f; l = Math.min(779.9, Math.max(380, l)); while (l > RAD[i + 1][0]) { i++; }
    var a = RAD[i], b = RAD[i + 1], u = (l - a[0]) / (b[0] - a[0]);
    return 'rgb(' + [1, 2, 3].map(function (k) { return Math.round(255 * f * (a[k] + u * (b[k] - a[k]))); }).join(',') + ')';
  }
  /* couleur perçue en lumière blanche, à partir de la lumière transmise (fonctions colorimétriques CIE 1931 approchées) */
  function gs(x, m, a, b) { var s = x < m ? a : b; return Math.exp(-0.5 * (x - m) * (x - m) / (s * s)); }
  function rvb(A) {
    var X = 0, Y = 0, Z = 0;
    for (var i = 0; i < 81; i++) { var l = 380 + 5 * i, T = Math.pow(10, -A(i)); X += T * (1.056 * gs(l, 599.8, 37.9, 31) + .362 * gs(l, 442, 16, 26.7) - .065 * gs(l, 501.1, 20.4, 26.2)); Y += T * (.821 * gs(l, 568.8, 46.9, 40.5) + .286 * gs(l, 530.9, 16.3, 31.1)); Z += T * (1.217 * gs(l, 437, 11.8, 36) + .681 * gs(l, 459, 26, 13.8)); }
    return [3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .204 * Y + 1.057 * Z];
  }
  var BLANC = rvb(function () { return 0; });
  function couleur(A) { return 'rgb(' + rvb(A).map(function (v, k) { v = Math.min(1, Math.max(0, v / BLANC[k])); return Math.round(255 * (v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055)); }).join(',') + ')'; }
  function teinte(cle, c) { return couleur(function (i) { return c * TAB[cle][i]; }); }
  function cuve(ctx, x, yb, w, h, col) {   /* cuve posée en yb, centrée en x */
    ctx.save(); ctx.fillStyle = col; ctx.fillRect(x - w / 2, yb - h * 0.84, w, h * 0.84); verre(ctx, x - w / 2, yb - h, w, h); ctx.restore();
  }
  function verre(ctx, x, y, w, h) {   /* parois d'une cuve, en double trait fin */
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y); ctx.lineTo(x - 3, y + h + 3); ctx.lineTo(x + w + 3, y + h + 3); ctx.lineTo(x + w + 3, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.stroke();
  }
  function axes(ctx, x, y, w, h) { arrow(ctx, x, y, x, y - h - 14, INK, false, 7); arrow(ctx, x, y, x + w + 14, y, INK, false, 7); txt(ctx, 'A', x - 11, y - h - 9, { size: 16, italic: true, serif: true }); }
  function trait(ctx, x1, y1, x2, y2, col, e, d) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = e || 1; if (d) { ctx.setLineDash(d); } ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }
  function croix(ctx, x, y, col) { trait(ctx, x - 4.5, y, x + 4.5, y, col, 1.6); trait(ctx, x, y - 4.5, x, y + 4.5, col, 1.6); }
  function fond(o) { o.ctx.clearRect(0, 0, o.W, o.H); o.ctx.fillStyle = '#F8FAFC'; o.ctx.fillRect(0, 0, o.W, o.H); }

  /* =================== 1. Grains de lumière à travers une cuve =================== */
  (function () {
    var root = document.getElementById('lab-cuve'); if (!root) { return; }
    var inL = $(root, '[data-in="l"]'), inC = $(root, '[data-in="c"]'), msg = $(root, '.nt-msg'), cnv, G = [], F = [], att = 0, envoi = 0, passe = 0, B = [];
    for (var i = 0; i < 120; i++) { B.push([(0.5 + i * 0.7548777) % 1, (0.5 + i * 0.5698403) % 1]); }   /* entités colorées, régulièrement dispersées */
    function A() { return 0.1 * inC.value * inL.value; }
    function geo(o) { var cm = Math.min(120, o.W * 0.17), l = cm * inL.value; return { cm: cm, l: l, x: o.W * 0.42 - l / 2 + 10, y: 40, h: o.H - 80, fin: o.W - 12 }; }
    function draw(o) {
      var ctx = o.ctx, g = geo(o), n, i; fond(o);
      ctx.fillStyle = teinte('ery', 0.35 * inC.value); ctx.fillRect(g.x, g.y + 12, g.l, g.h - 12);
      n = Math.round(inC.value * inL.value * 6); ctx.fillStyle = 'rgba(190,24,93,0.55)'; for (i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(g.x + 6 + B[i][0] * (g.l - 12), g.y + 20 + B[i][1] * (g.h - 28), 2.6, 0, 7); ctx.fill(); }
      verre(ctx, g.x, g.y - 4, g.l, g.h + 4);
      arrow(ctx, g.x, g.y + g.h + 14, g.x + g.l, g.y + g.h + 14, SLATE, true); txt(ctx, fmt(+inL.value, 1) + ' cm', g.x + g.l / 2, g.y + g.h + 28, { size: 13, col: SLATE });
      F.forEach(function (f) { ctx.globalAlpha = Math.max(0, 1 - f[2] / 0.35); ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(f[0], f[1], 3 + 22 * f[2], 0, 7); ctx.stroke(); }); ctx.globalAlpha = 1;
      ctx.fillStyle = '#16A34A'; G.forEach(function (p) { ctx.beginPath(); ctx.arc(p.x, p.y, 2.6, 0, 7); ctx.fill(); });
      var pt = o.W < 560; txt(ctx, pt ? 'envoyés' : 'grains envoyés', pt ? 34 : 60, 14, { size: 12, col: SLATE }); txt(ctx, pt ? 'transmis' : 'grains transmis', o.W - (pt ? 36 : 62), 14, { size: 12, col: SLATE });
      txt(ctx, String(envoi), pt ? 34 : 60, 32, { size: 16 }); txt(ctx, String(passe), o.W - (pt ? 36 : 62), 32, { size: 16, col: '#15803D' });
    }
    function pas(dt) {
      var o = cnv, g = geo(o), v = 190; att += dt * 34;
      while (att > 1) { att--; var c = Math.log(10) * 0.1 * inC.value; G.push({ x: 0, y: g.y + 24 + Math.random() * (g.h - 36), d: c ? -Math.log(1 - Math.random()) / c * g.cm : 1e9, n: 0 }); envoi++; }
      G = G.filter(function (p) {
        p.x += v * dt; var s = p.x - g.x;
        if (s > Math.min(p.d, g.l) && p.d < g.l) { F.push([g.x + p.d, p.y, 0]); return false; }
        if (s > g.l && !p.n) { p.n = 1; passe++; } return p.x < o.W + 5;
      });
      F.forEach(function (f) { f[2] += dt; }); F = F.filter(function (f) { return f[2] < 0.35; });
    }
    function maj(raz) {
      var a = A(), l = +inL.value, c = +inC.value; if (raz) { G = []; F = []; envoi = 0; passe = 0; if (RM) { for (var i = 0; i < 240; i++) { pas(0.03); } } }
      $(root, '.out-l').textContent = fmt(l, 1) + ' cm'; $(root, '.out-c').textContent = fmt(c, 1) + ' mmol/L'; $(root, '.out-a').textContent = fmt(a, 2); $(root, '.out-t').textContent = sig(100 * Math.pow(10, -a), 2) + ' %';
      msg.innerHTML = c === 0 ? 'Sans espèce colorée, rien n’est absorbé&nbsp;: l’absorbance est nulle.' : (l === 1 ? 'Élargissez la cuve, ou augmentez la concentration.' : (l === 2 && c === 3 ? 'Le second centimètre retire la moitié de ce qui lui parvient&nbsp;: il reste la moitié de la moitié. L’absorbance a doublé.' : 'Un grain peut être absorbé dès l’entrée ou tout au bout&nbsp;: c’est le hasard. En moyenne, chaque centimètre retire la même proportion de la lumière.'));
      draw(cnv);
    }
    cnv = Canvas($(root, 'canvas'), function (W) { return W < 560 ? 230 : 270; }, draw);
    [inL, inC].forEach(function (e) { e.addEventListener('input', function () { maj(true); }); });
    var loop = Loop(root, function (dt) { pas(dt); draw(cnv); return true; }); maj(true); if (!RM) { loop.kick(); }
  })();

  /* =================== 2. Du spectre à la couleur =================== */
  (function () {
    var root = document.getElementById('lab-spectre'); if (!root) { return; }
    var inL = $(root, '[data-in="l"]'), inC = $(root, '[data-in="c"]'), msg = $(root, '.nt-msg'), cle = 'tar', cnv;
    var N = {
      tar: 'La tartrazine absorbe le violet et le bleu, avec $\\lambda_{max} \\approx \\pu{425 nm}$&nbsp;: la solution est jaune.',
      ora: 'Le maximum, vers $\\pu{475 nm}$, est dans le bleu&nbsp;: la solution est orange.',
      all: 'Le maximum, vers $\\pu{500 nm}$, est dans le cyan&nbsp;: la solution est rouge orangé.',
      ery: 'Le pic, vers $\\pu{520 nm}$, est dans le vert&nbsp;: la solution est rose.',
      ind: 'Le maximum, vers $\\pu{605 nm}$, est dans l’orange&nbsp;: la solution est bleue.',
      bri: 'Le pic, vers $\\pu{630 nm}$, est dans l’orangé-rouge&nbsp;: la solution est bleu turquoise.',
      cui: 'Le maximum est dans l’infrarouge, vers $\\pu{830 nm}$. Dans le visible, c’est surtout le rouge qui est absorbé&nbsp;: la solution est bleu clair.',
      ver: 'Deux colorants, deux maximums&nbsp;: le bleu-violet et le rouge sont absorbés, le vert passe. Les absorbances des deux espèces s’ajoutent.'
    };
    function draw(o) {
      var ctx = o.ctx, W = o.W, pt = W < 560, c = +inC.value, x = 38, w = W - x - (pt ? 14 : 150), h = 190, y = 226, l = +inL.value, i, p, X = function (l) { return x + w * (l - 400) / 350; }, Y = function (a) { return y - h * Math.min(a, 2.45) / 2.4; };
      fond(o); ctx.fillStyle = '#fff'; ctx.fillRect(x, y - h, w, h);
      for (i = 1; i <= 2; i++) { trait(ctx, x, Y(i), x + w, Y(i), GRID); txt(ctx, String(i), x - 8, Y(i), { align: 'right', col: SLATE }); } txt(ctx, '0', x - 8, y, { align: 'right', col: SLATE });
      for (i = 0; i < w; i += 2) { p = 400 + 350 * i / w; ctx.fillStyle = lam(p); ctx.globalAlpha = 0.28; ctx.fillRect(x + i, Y(c * absorb(cle, p)), 2.5, y - Y(c * absorb(cle, p))); ctx.globalAlpha = 1; ctx.fillRect(x + i, y + 46, 2.5, 20); ctx.fillStyle = lam(p, Math.pow(10, -c * absorb(cle, p) * 0.75)); ctx.fillRect(x + i, y + 90, 2.5, 20); }
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.beginPath(); for (p = 400; p <= 750; p += 2.5) { ctx.lineTo(X(p), Y(c * absorb(cle, p))); } ctx.stroke();
      axes(ctx, x, y, w, h); for (p = 400; p <= 750; p += 50) { if (!pt || p % 100 === 0) { txt(ctx, String(p), X(p), y + 13, { size: 11, col: SLATE }); } } txt(ctx, 'λ (nm)', x + w, y - 12, { size: 12, col: SLATE, align: 'right' });
      txt(ctx, 'lumière envoyée', x, y + 35, { size: 12, col: SLATE, align: 'left' }); txt(ctx, 'lumière transmise', x, y + 79, { size: 12, col: SLATE, align: 'left' });
      trait(ctx, X(l), y - h, X(l), y, '#C2410C', 1.1, [5, 4]); trait(ctx, X(l), y + 45, X(l), y + 67, '#fff', 1.6); trait(ctx, X(l), y + 89, X(l), y + 111, '#fff', 1.6); ctx.fillStyle = '#C2410C'; ctx.beginPath(); ctx.arc(X(l), Y(c * absorb(cle, l)), 4, 0, 7); ctx.fill();
      if (pt) { cuve(ctx, W / 2, y + 224, 70, 96, teinte(cle, c)); } else { cuve(ctx, W - 72, y, 86, 160, teinte(cle, c)); txt(ctx, 'solution', W - 72, y + 18, { size: 12, col: SLATE }); }
    }
    function maj(t) {
      var a = inC.value * absorb(cle, +inL.value); $(root, '.out-l').textContent = inL.value + ' nm'; $(root, '.out-c').textContent = '× ' + fmt(+inC.value, 2); $(root, '.out-a').textContent = fmt(a, 2); $(root, '.out-t').textContent = sig(100 * Math.pow(10, -a), 2) + ' %';
      if (t) { msg.innerHTML = N[cle]; typeset(msg); } draw(cnv);
    }
    cnv = Canvas($(root, 'canvas'), function (W) { return W < 560 ? 462 : 348; }, draw);
    choix(root, 'sp', function (v) { cle = v; maj(true); }); [inL, inC].forEach(function (e) { e.addEventListener('input', function () { maj(false); }); }); maj(true);
  })();

  /* =================== 3. Cercle chromatique =================== */
  var CC = [['le jaune', 'jaune', '#F7DC4A', '560 à 590 nm'], ['l’orange', 'orange', '#EE9B34', '590 à 625 nm'], ['le rouge orangé', 'rouge orangé', '#DD4836', '625 à 650 nm'], ['le rouge', 'rouge', '#B3303F', '650 à 800 nm'], ['le magenta', 'magenta', '#D63384', ''], ['le violet', 'violette', '#7A3AA0', '400 à 420 nm'], ['le bleu indigo', 'bleu indigo', '#4535A3', '420 à 465 nm'], ['le bleu', 'bleue', '#2F6FD0', '465 à 485 nm'], ['le cyan', 'cyan', '#3FB4E6', '485 à 510 nm'], ['le bleu-vert', 'bleu-vert', '#3BB39C', '510 à 520 nm'], ['le vert', 'verte', '#63B84A', '520 à 550 nm'], ['le jaune-vert', 'jaune-vert', '#C9DC3F', '550 à 560 nm']];
  (function () {
    var root = document.getElementById('lab-cercle'); if (!root) { return; }
    var inK = $(root, '[data-in="k"]'), msg = $(root, '.nt-msg'), cv = $(root, 'canvas'), cnv, g = {};
    function P(r, k) { var a = -Math.PI / 2 + k * Math.PI / 6; return [g.x + r * Math.cos(a), g.y + r * Math.sin(a)]; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, pt = W < 560, k = +inK.value, j = (k + 6) % 12, i; g = { x: pt ? W / 2 : W * 0.36, y: 150, r: 128 }; fond(o);
      for (i = 0; i < 12; i++) { var a = -Math.PI / 2 + (i - 0.5) * Math.PI / 6, r = i === k || i === j ? g.r + 9 : g.r; ctx.fillStyle = CC[i][2]; ctx.globalAlpha = i === k || i === j ? 1 : 0.5; ctx.beginPath(); ctx.arc(g.x, g.y, r, a, a + Math.PI / 6); ctx.arc(g.x, g.y, g.r * 0.6, a + Math.PI / 6, a, true); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke(); }
      var p = P(g.r * 0.54, k), q = P(g.r * 0.54, j); vec(ctx, p[0], p[1], q[0], q[1], INK, 1.4, 10);
      p = P(g.r * 0.8, k); q = P(g.r * 0.8, j); pill(ctx, 'absorbé', p[0], p[1], { size: 12 }); pill(ctx, 'perçu', q[0], q[1], { size: 12 });
      if (pt) { cuve(ctx, W / 2, 410, 80, 100, CC[j][2]); } else { cuve(ctx, W * 0.8, 236, 100, 170, CC[j][2]); }
    }
    function maj() { var k = +inK.value, j = (k + 6) % 12; $(root, '.out-abs').textContent = CC[k][1]; msg.innerHTML = 'La solution absorbe ' + CC[k][0] + (CC[k][3] ? ' (' + CC[k][3] + ')' : ', c’est-à-dire à la fois le rouge et le bleu-violet') + '&nbsp;: elle est perçue <b>' + CC[j][1] + '</b>.'; draw(cnv); }
    cnv = Canvas(cv, function (W) { return W < 560 ? 425 : 300; }, draw); cv.style.cursor = 'pointer';
    cv.addEventListener('click', function (e) { var b = cv.getBoundingClientRect(), x = e.clientX - b.left - g.x, y = e.clientY - b.top - g.y, d = Math.hypot(x, y); if (d > g.r + 14 || d < g.r * 0.5) { return; } inK.value = (Math.round((Math.atan2(y, x) + Math.PI / 2) / (Math.PI / 6)) + 12) % 12; maj(); });
    inK.addEventListener('input', maj); maj();
  })();

  /* =================== 4. Entraînement : du spectre à la couleur =================== */
  function spectreSVG(pics, uv) {   /* pics : [longueur d'onde, hauteur, largeur] */
    var l0 = uv ? 250 : 400, X = function (l) { return 20 + 300 * (l - l0) / (750 - l0); }, d = '', b = '', l; for (l = l0; l <= 750; l += 5) { var a = 0.02; pics.forEach(function (p) { a += p[1] * Math.exp(-0.5 * Math.pow((l - p[0]) / p[2], 2)); }); d += (d ? 'L' : 'M') + X(l).toFixed(1) + ' ' + (128 - 104 * a).toFixed(1); }
    for (l = l0; l < 750; l += 10) { b += '<rect x="' + X(l).toFixed(1) + '" y="131" width="' + (3000 / (750 - l0) + 0.5).toFixed(1) + '" height="9" fill="' + (l < 390 ? '#CBD5E1' : lam(l + 5)) + '"/>'; }
    for (l = l0 === 250 ? 300 : 400; l <= 750; l += 100) { b += '<text x="' + X(l) + '" y="156" font-size="12" text-anchor="middle" fill="#475569">' + l + '</text>'; }
    return '<svg viewBox="0 0 345 162" role="img" aria-label="Spectre d’absorption, maximum à ' + pics.map(function (p) { return p[0]; }).join(' et ') + ' nm" style="display:block;width:100%;max-width:400px;margin:0.5em auto"><path d="' + d + '" fill="none" stroke="#1E293B" stroke-width="1.5"/><path d="M20 12V130H336" fill="none" stroke="#1E293B" stroke-width="1.1"/><text x="8" y="22" font-size="15" font-style="italic" text-anchor="middle">A</text>' + b + '</svg>';
  }
  (function () {
    var root = document.getElementById('tr-couleur'); if (!root) { return; }
    var Z = 'De quelle couleur est la solution&nbsp;?';
    Quiz(root, [
      [spectreSVG([[430, 0.9, 28]]) + Z, ['jaune', 'bleu indigo', 'orange'], 'Le maximum, vers 430&nbsp;nm, est dans le bleu indigo. Sa couleur complémentaire est le jaune.'],
      [spectreSVG([[535, 0.9, 24]]) + Z, ['magenta', 'verte', 'jaune'], 'La solution absorbe le vert. Le magenta est la couleur opposée au vert&nbsp;: c’est le cas du permanganate de potassium.'],
      [spectreSVG([[608, 0.9, 30]]) + Z, ['bleue', 'orange', 'verte'], 'La solution absorbe l’orange. Elle est donc perçue bleue.'],
      [spectreSVG([[472, 0.9, 26]]) + Z, ['orange', 'bleue', 'verte'], 'La solution absorbe le bleu, dont l’orange est la couleur complémentaire. C’est le cas du diiode en solution diluée.'],
      [spectreSVG([[435, 0.8, 22], [660, 0.85, 22]]) + Z, ['verte', 'magenta', 'incolore'], 'Le bleu-violet et le rouge sont absorbés&nbsp;: il reste surtout du vert.'],
      [spectreSVG([[300, 0.9, 20]], true) + Z, ['incolore', 'violette', 'noire'], 'Elle n’absorbe que dans l’ultraviolet. Toutes les radiations visibles la traversent.'],
      [spectreSVG([[498, 0.9, 24]]) + Z, ['rouge orangé', 'cyan', 'violette'], 'Le maximum, vers 500&nbsp;nm, est dans le cyan. La couleur opposée est le rouge orangé.']
    ], 5);
  })();

  /* =================== 5. Vérifier la loi de Beer-Lambert =================== */
  (function () {
    var root = document.getElementById('lab-loi'); if (!root) { return; }
    var inC = $(root, '[data-in="c"]'), inL = $(root, '[data-in="l"]'), inW = $(root, '[data-in="w"]'), msg = $(root, '.nt-msg'), mode = 'c', PT = [], cnv;
    function k(w) { return 0.02 * absorb('ind', w) / absorb('ind', 605); }   /* en L/µmol, pour 1 cm */
    function etat() { var p = { c: +inC.value, l: +inL.value, w: +inW.value }; p.a = k(p.w) * p.c * p.l; return p; }
    function autre(p) { return p.w + '|' + (mode === 'c' ? p.l : p.c); }
    function series() { var S = {}; PT.forEach(function (p) { if (p[mode] > 0) { (S[autre(p)] = S[autre(p)] || []).push(p); } }); return S; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, pt = W < 560, e = etat(), ym = 78, u = pt ? 46 : 74, l = u * e.l, xc = W * (pt ? 0.46 : 0.45), x0 = xc - l / 2, x1 = xc + l / 2, T = Math.pow(10, -e.a), col = lam(e.w), i; fond(o);
      /* faisceau : son épaisseur diminue le long de la cuve */
      ctx.fillStyle = col; ctx.globalAlpha = 0.55; ctx.fillRect(pt ? 40 : 66, ym - 9, x0 - (pt ? 40 : 66), 18);
      ctx.beginPath(); for (i = 0; i <= 20; i++) { ctx.lineTo(x0 + l * i / 20, ym - 9 * Math.pow(T, i / 20)); } for (i = 20; i >= 0; i--) { ctx.lineTo(x0 + l * i / 20, ym + 9 * Math.pow(T, i / 20)); } ctx.fill();
      ctx.fillRect(x1, ym - 9 * T, W - (pt ? 74 : 104) - x1, 18 * T); ctx.globalAlpha = 1;
      ctx.fillStyle = couleur(function (j) { return 0.0274 * e.c * TAB.ind[j]; }); ctx.globalAlpha = 0.5; ctx.fillRect(x0, 38, l, 82); ctx.globalAlpha = 1; verre(ctx, x0, 26, l, 94);
      arrow(ctx, x0, 134, x1, 134, SLATE, true, 6); txt(ctx, '\u2113 = ' + fmt(e.l, 1) + ' cm', xc, 148, { size: 12, col: SLATE });
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1; ctx.fillStyle = '#fff'; rr(ctx, pt ? 8 : 14, ym - 18, pt ? 32 : 52, 36, 4); ctx.fill(); ctx.stroke(); rr(ctx, W - (pt ? 74 : 104), ym - 22, pt ? 66 : 90, 44, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(pt ? 24 : 40, ym, 7, 0, 7); ctx.fill();
      txt(ctx, 'A = ' + fmt(e.a, 2), W - (pt ? 41 : 59), ym, { size: pt ? 12 : 14 }); txt(ctx, 'source', pt ? 24 : 40, ym + 34, { size: 12, col: SLATE }); txt(ctx, 'détecteur', W - (pt ? 41 : 59), ym + 38, { size: 12, col: SLATE });
      txt(ctx, e.w + ' nm', ((pt ? 40 : 66) + x0) / 2, ym - 20, { size: 12, col: SLATE });
      /* graphique */
      var x = 44, w = W - x - 34, y = o.H - 42, h = y - 200, mx = mode === 'c' ? 40 : 2, X = function (v) { return x + w * v / mx; }, Y = function (a) { return y - h * a / 1.7; }, S = series();
      for (i = 1; i <= 3; i++) { trait(ctx, x, Y(i / 2), x + w, Y(i / 2), GRID); txt(ctx, fmt(i / 2, 1), x - 7, Y(i / 2), { align: 'right', col: SLATE }); }
      for (i = 0; i <= 4; i++) { trait(ctx, X(mx * i / 4), y, X(mx * i / 4), y - h, GRID); txt(ctx, fmt(mx * i / 4, mode === 'c' ? 0 : 1), X(mx * i / 4), y + 13, { col: SLATE }); }
      axes(ctx, x, y, w, h); txt(ctx, mode === 'c' ? 'C (µmol/L)' : '\u2113 (cm)', x + w + 10, y + 30, { size: 12, col: SLATE, align: 'right' });
      Object.keys(S).forEach(function (c) { var q = S[c], s = q[0].a / q[0][mode]; if (q.length > 1) { trait(ctx, x, y, X(mx), Y(s * mx), lam(q[0].w, 0.8), 1.2); } });
      PT.forEach(function (p) { croix(ctx, X(p[mode]), Y(p.a), lam(p.w, 0.8)); });
      ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(X(e[mode]), Y(e.a), 5.5, 0, 7); ctx.stroke();
    }
    function maj() {
      var e = etat(), S = series()[autre(e)] || [], q = e[mode] > 0 ? e.a / e[mode] : NaN, n = mode === 'c' ? '<i>A</i> ÷ <i>C</i>' : '<i>A</i> ÷ <i>\u2113</i>';
      $(root, '.out-c').textContent = fmt(e.c, 0) + ' µmol/L'; $(root, '.out-l').textContent = fmt(e.l, 1) + ' cm'; $(root, '.out-w').textContent = e.w + ' nm'; $(root, '.out-a').textContent = fmt(e.a, 2);
      $(root, '.out-q').innerHTML = n + '&nbsp;: <b>' + (isNaN(q) ? '—' : fmt(q, 4) + (mode === 'c' ? ' L/µmol' : ' cm<sup>−1</sup>')) + '</b>';
      msg.innerHTML = S.length > 1 ? 'Les points sont alignés avec l’origine&nbsp;: l’absorbance est proportionnelle à la ' + (mode === 'c' ? 'concentration' : 'largeur de la cuve') + '. Le quotient garde la même valeur.' : (k(e.w) < 0.0025 ? 'À cette longueur d’onde, la solution bleue absorbe très peu&nbsp;: l’absorbance reste presque nulle.' : (PT.length ? 'Changez ' + (mode === 'c' ? 'la concentration' : 'la largeur de la cuve') + ', sans toucher au reste, puis relevez un nouveau point.' : 'Le cercle indique la mesure en cours. Relevez-la, puis changez un seul réglage à la fois.'));
      $(root, '[data-act="raz"]').disabled = !PT.length; draw(cnv);
    }
    cnv = Canvas($(root, 'canvas'), function (W) { return W < 560 ? 410 : 440; }, draw);
    [inC, inL, inW].forEach(function (i) { i.addEventListener('input', maj); }); choix(root, 'lo', function (v) { mode = v; maj(); });
    $(root, '[data-act="pt"]').addEventListener('click', function () { var e = etat(); if (!PT.some(function (p) { return p.c === e.c && p.l === e.l && p.w === e.w; })) { PT.push(e); } maj(); });
    $(root, '[data-act="raz"]').addEventListener('click', function () { PT = []; maj(); });
    maj();
  })();

  /* =================== 6. Laboratoire virtuel : dosage =================== */
  (function () {
    var root = document.getElementById('lab-dosage'); if (!root) { return; }
    var inX = $(root, '[data-in="x"]'), msg = $(root, '.nt-msg'), ver = $(root, '.nt-verdict'), inp = $(root, '#dos-x'), l = 500, E = [], ax = null, dil = 1, C = 0, cnv, bG = $(root, '[data-act="gamme"]'), bI = $(root, '[data-act="inc"]'), bD = $(root, '[data-act="dil"]');
    function k(l) { return 0.13 * absorb('bri', l) / absorb('bri', 630); }
    function mesure(c) { var a = k(l) * c, r = 0.006 * (Math.random() + Math.random() - 1); return Math.max(0, -Math.log10(Math.pow(10, -a) + 0.004) + Math.log10(1.004) + r); }   /* lumière parasite : saturation aux fortes absorbances */
    function pente() { var a = 0, b = 0; E.forEach(function (e) { a += e[0] * e[1]; b += e[0] * e[0]; }); return b ? a / b : 0; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, pt = W < 560, x = 44, w = W - x - 22, y = o.H - 40, h = y - 100, i, X = function (c) { return x + w * c / 10; }, Y = function (a) { return y - h * a / 2.8; }, p = pente(); fond(o);
      for (i = 1; i <= 5; i++) { cuve(ctx, x + w * (0.16 * i - 0.08), 62, pt ? 24 : 34, 50, teinte('bri', 0.32 * i)); }
      cuve(ctx, x + w * 0.94, 62, pt ? 24 : 34, 50, teinte('bri', 0.16 * C / dil)); 
      txt(ctx, 'gamme étalon', x + w * 0.4, 76, { size: 12, col: SLATE }); txt(ctx, 'boisson', x + w * 0.94, 76, { size: 12, col: '#C2410C' });
      ctx.fillStyle = '#fff'; ctx.fillRect(x, y - h, w, h); for (i = 1; i <= 5; i++) { trait(ctx, x, Y(i / 2), x + w, Y(i / 2), GRID); txt(ctx, fmt(i / 2, 1), x - 7, Y(i / 2), { align: 'right', col: SLATE }); } for (i = 0; i <= 10; i += 2) { trait(ctx, X(i), y, X(i), y - h, GRID); txt(ctx, String(i), X(i), y + 13, { col: SLATE }); }
      if (p) { trait(ctx, x, y, X(10), Y(10 * p), '#0369A1', 1.3); }
      E.forEach(function (e) { croix(ctx, X(e[0]), Y(e[1]), '#0369A1'); });
      if (ax !== null) { trait(ctx, x, Y(ax), x + w, Y(ax), '#C2410C', 1.2, [5, 4]); pill(ctx, 'boisson' + (dil > 1 ? ' diluée' : '') + ' : A = ' + fmt(ax, 2), x + 10, Y(ax) - 14, { size: 12, col: '#C2410C', align: 'left' }); }
      if (p) { var u = +inX.value; trait(ctx, X(u), y, X(u), Y(u * p), INK, 1, [3, 3]); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(X(u), Y(u * p), 3.6, 0, 7); ctx.fill(); }
      axes(ctx, x, y, w, h); txt(ctx, 'C (µmol/L)', x + w, y + 29, { size: 12, col: SLATE, align: 'right' });
    }
    function lect() { var p = pente(); $(root, '.out-x').textContent = fmt(+inX.value, 1) + ' µmol/L' + (p ? ' ; A = ' + fmt(inX.value * p, 2) : ''); draw(cnv); }
    function maj() { bI.disabled = !E.length; bD.disabled = ax === null || dil > 1; inX.disabled = !E.length; lect(); }
    function bilan() {
      if (!E.length) { msg.innerHTML = 'Choisissez la longueur d’onde, puis mesurez la gamme.'; }
      else if (ax === null) { msg.innerHTML = l === 500 ? 'Les points sont presque sur l’axe&nbsp;: à 500&nbsp;nm, ce colorant bleu n’absorbe presque pas. Cherchez une meilleure longueur d’onde.' : (l === 580 ? 'Les points sont alignés, mais la pente est faible. On peut faire mieux.' : 'Les points sont alignés avec l’origine, et la pente est la plus grande possible. Mesurez la boisson.'); }
      else if (l === 500) { msg.innerHTML = 'Impossible de lire une valeur fiable à 500&nbsp;nm&nbsp;: la droite est trop peu pentue. Changez de longueur d’onde.'; }
      else if (ax > pente() * 9.6) { msg.innerHTML = 'La boisson sort de la gamme&nbsp;: au-delà du dernier point, rien ne garantit que la loi reste valable. Il faut la diluer.'; }
      else { msg.innerHTML = 'Déplacez le curseur pour amener le point noir sur la ligne pointillée' + (dil > 1 ? ', puis pensez à la dilution.' : '.'); }
      if (ax !== null) { msg.innerHTML = 'Absorbance mesurée&nbsp;: <b class="out-ax">' + fmt(ax, 2) + '</b>. ' + msg.innerHTML; }
    }
    function neuf() { C = Math.random() < 0.35 ? Math.round(30 + Math.random() * 55) / 10 : Math.round(25 + Math.random() * 60); dil = 1; E = []; ax = null; inp.value = ''; ver.innerHTML = ''; ver.className = 'nt-verdict'; inX.value = 1; if (cnv) { maj(); bilan(); } }
    neuf(); cnv = Canvas($(root, 'canvas'), function (W) { return W < 560 ? 380 : 420; }, draw); maj(); bilan();
    choix(root, 'dl', function (v) { l = +v; E = []; ax = null; maj(); bilan(); });
    bG.addEventListener('click', function () { E = [2, 4, 6, 8, 10].map(function (c) { return [c, mesure(c)]; }); maj(); bilan(); });
    bI.addEventListener('click', function () { ax = mesure(C / dil); maj(); bilan(); });
    bD.addEventListener('click', function () { dil = 10; ax = null; ax = mesure(C / dil); maj(); bilan(); });
    inX.addEventListener('input', lect); $(root, '[data-act="new"]').addEventListener('click', neuf);
    function verif() {
      var x = num(inp.value), ok; if (isNaN(x)) { ver.className = 'nt-verdict'; ver.textContent = 'Entrez une valeur numérique, par exemple 3,5.'; return; }
      ok = Math.abs(x - C) <= 0.06 * C; ver.className = 'nt-verdict nt-msg nt-fb ' + (ok ? 'ok' : 'ko');
      ver.innerHTML = ok ? '<b>Bravo&nbsp;!</b> La boisson contient ' + fmt(C, C < 10 ? 1 : 0) + '&nbsp;µmol·L<sup>−1</sup> de E133.' : (C > 10 && Math.abs(x - C / 10) <= 0.006 * C ? '<b>Presque&nbsp;:</b> c’est la concentration de la solution diluée. La boisson est 10 fois plus concentrée.' : '<b>Pas encore.</b> ' + (l !== 630 ? 'La mesure serait plus précise à 630&nbsp;nm.' : 'Vérifiez que l’absorbance de la boisson est dans la gamme, puis relisez la valeur sur la droite.'));
    }
    $(root, '[data-act="check"]').addEventListener('click', verif); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { verif(); } });
  })();

  /* =================== 7. Entraînement : calculs =================== */
  (function () {
    var root = document.getElementById('tr-dosage'); if (!root) { return; }
    var qEl = $(root, '.nt-tr-q'), inp = $(root, '#trd-x'), uE = $(root, '.nt-u'), gE = $(root, '.out-g'), bt = $(root, '[data-act="check"]'), Q = [], P = null, UM = 'µmol·L<sup>−1</sup>';
    function v(x, d) { return x.toFixed(d).replace('.', ','); } function m(x, d) { return v(x, d).replace(',', '{,}'); }
    var GEN = [
      function () { var C = pick([2, 4, 5, 8]), k = pick([0.05, 0.08, 0.12]), A = k * C; return { q: 'Une solution de concentration ' + v(C, 1) + '&nbsp;' + UM + ' a une absorbance de ' + v(A, 2) + '. Quel est le coefficient $k$ de la loi $A = k \\times C$&nbsp;?', g: '$k$', u: 'L·µmol<sup>−1</sup>', r: A / C, d: 2, c: '$k = \\dfrac{A}{C} = \\dfrac{' + m(A, 2) + '}{\\pu{' + v(C, 1) + ' µmol*L-1}}$' }; },
      function () { var k = pick([0.1, 0.15, 0.2]), C = pick([2, 3, 6]), A = k * C; return { q: 'La courbe d’étalonnage est la droite $A = ' + m(k, 2) + ' \\times C$, avec $C$ en $\\pu{µmol*L-1}$. Une solution a une absorbance de ' + v(A, 2) + '. Quelle est sa concentration&nbsp;?', g: '$C$', u: UM, r: C, d: 1, c: '$C = \\dfrac{A}{k} = \\dfrac{' + m(A, 2) + '}{' + m(k, 2) + '}$' }; },
      function () { var C = pick([2, 3, 4]), A = pick([0.24, 0.3, 0.36]), n = pick([2, 3]); return { q: 'Une solution de concentration ' + v(C, 1) + '&nbsp;' + UM + ' a une absorbance de ' + v(A, 2) + '. Quelle est l’absorbance d’une solution de la même espèce à ' + v(C * n, 1) + '&nbsp;' + UM + ', dans les mêmes conditions&nbsp;?', g: '$A$', u: '', r: A * n, d: 2, c: 'La concentration est multipliée par ' + n + ', l’absorbance aussi&nbsp;: $A = ' + n + ' \\times ' + m(A, 2) + '$' }; },
      function () { var F = pick([5, 10, 20]), k = pick([0.1, 0.2]), C = pick([2, 3, 4]), A = k * C; return { q: 'Une boisson est diluée ' + F + ' fois. La solution obtenue a une absorbance de ' + v(A, 2) + ', et l’étalonnage donne $k = \\pu{' + v(k, 2) + ' L*µmol-1}$. Quelle est la concentration de la boisson&nbsp;?', g: '$C$', u: UM, r: C * F, d: 0, c: 'Solution diluée&nbsp;: $\\dfrac{' + m(A, 2) + '}{' + m(k, 2) + '} = \\pu{' + v(C, 1) + ' µmol*L-1}$. Boisson&nbsp;: $C = ' + F + ' \\times ' + m(C, 1) + '$' }; },
      function () { var A = pick([0.2, 0.35, 0.45]), l = pick([2, 4]); return { q: 'Dans une cuve de 1,0&nbsp;cm, une solution a une absorbance de ' + v(A, 2) + '. Quelle serait son absorbance dans une cuve de ' + v(l, 1) + '&nbsp;cm&nbsp;?', g: '$A$', u: '', r: A * l, d: 2, c: 'Chaque centimètre ajoute la même absorbance&nbsp;: $A = ' + l + ' \\times ' + m(A, 2) + '$' }; }
    ];
    var S = Serie(root, 5, {
      init: function () { Q = shuffle(GEN.map(function (g) { return g(); })); },
      show: function (i) { P = Q[i]; qEl.innerHTML = P.q; gE.innerHTML = P.g; uE.innerHTML = P.u; inp.value = ''; bt.disabled = false; typeset(qEl); typeset(gE); },
      bilan: function (g, t0) { qEl.innerHTML = '<span class="nt-big-score">' + g + '&nbsp;/&nbsp;5</span><br>' + t0; }
    });
    function verif() { if (S.answered || S.fini) { return; } var x = num(inp.value); if (isNaN(x)) { S.say('Entrez une valeur numérique, par exemple 2,5.'); return; } bt.disabled = true; S.answer(Math.abs(x - P.r) <= 0.03 * P.r, P.c + ' $=$ <b>' + v(P.r, P.d) + (P.u ? '&nbsp;' + P.u : '') + '</b>.', null); }
    bt.addEventListener('click', verif); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { verif(); } });
    S.start();
  })();

  /* =================== 8. Quiz final =================== */
  (function () {
    var root = document.getElementById('quiz-final'); if (!root) { return; }
    Quiz(root, [
      ['Une solution a une absorbance de 1 à une certaine longueur d’onde. Quelle part de cette lumière la traverse&nbsp;?', ['10 %', '1 %', 'rien du tout'], 'Une absorbance de 1 correspond à une division par 10. L’absorbance peut dépasser 1&nbsp;: à $A = 2$, il passe encore 1&nbsp;%.'],
      ['Quelle est l’unité de l’absorbance&nbsp;?', ['elle n’a pas d’unité', 'le nanomètre', 'la mole par litre'], 'Elle compare deux intensités lumineuses&nbsp;: c’est un nombre sans unité.'],
      ['Un spectre d’absorption représente…', ['l’absorbance en fonction de la longueur d’onde', 'l’absorbance en fonction de la concentration', 'la longueur d’onde en fonction de la concentration'], 'L’absorbance en fonction de la concentration, c’est la courbe d’étalonnage.'],
      ['Une solution bleue absorbe surtout…', ['l’orange', 'le bleu', 'le violet'], 'Elle laisse passer le bleu et absorbe sa couleur complémentaire, l’orange.'],
      ['On dilue une solution colorée. Que devient $\\lambda_{max}$&nbsp;?', ['il ne change pas', 'il diminue', 'il augmente'], 'La courbe s’aplatit, mais son maximum reste à la même longueur d’onde&nbsp;: il est caractéristique de l’espèce.'],
      ['D’après la loi de Beer-Lambert, si l’on divise la concentration par 3…', ['l’absorbance est divisée par 3', 'la lumière transmise est multipliée par 3', '$\\lambda_{max}$ est divisé par 3'], 'C’est l’absorbance, et non la lumière transmise, qui est proportionnelle à la concentration.'],
      ['Pourquoi règle-t-on l’appareil sur $\\lambda_{max}$&nbsp;?', ['la mesure y est la plus sensible', 'la lumière y traverse le mieux la solution', 'la solution y est la plus concentrée'], 'L’absorbance y est maximale&nbsp;: une petite différence de concentration se voit mieux.'],
      ['À quoi sert le «&nbsp;blanc&nbsp;»&nbsp;?', ['à éliminer l’effet de la cuve et du solvant', 'à éclairer la solution en lumière blanche', 'à nettoyer la cuve'], 'On règle le zéro avec une cuve de solvant seul. L’absorbance mesurée ensuite n’est due qu’à l’espèce dissoute.'],
      ['L’absorbance de la solution inconnue dépasse celle de tous les étalons. Que faire&nbsp;?', ['la diluer', 'prolonger la droite', 'utiliser une cuve plus large'], 'Hors de la gamme, la loi n’est peut-être plus valable. Une cuve plus large augmenterait encore l’absorbance.'],
      ['Une solution diluée 10 fois a une concentration de $\\pu{0,30 mmol*L-1}$. Que vaut celle de la solution de départ&nbsp;?', ['$\\pu{3,0 mmol*L-1}$', '$\\pu{0,030 mmol*L-1}$', '$\\pu{0,30 mmol*L-1}$'], 'Avant la dilution, la solution était 10 fois plus concentrée.'],
      ['Deux espèces absorbent à la longueur d’onde choisie. L’absorbance mesurée est…', ['la somme des deux absorbances', 'la plus grande des deux', 'la moyenne des deux'], 'Les absorbances s’ajoutent&nbsp;: on ne peut pas savoir quelle part revient à l’espèce à doser.'],
      ['Une courbe d’étalonnage doit obligatoirement…', ['être toujours croissante ou toujours décroissante', 'être une droite', 'passer par le point $(1\\,;1)$'], 'À une valeur mesurée doit correspondre une seule concentration. La droite est le cas le plus pratique, mais pas une obligation.']
    ], 8);
  })();

})();
</script>
