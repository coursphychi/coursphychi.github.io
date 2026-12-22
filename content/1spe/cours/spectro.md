+++
title = "Spectrophotométrie"
draft = false
+++

<link rel="stylesheet" href="/css/cours.css">
<script src="/js/cours.js" defer></script>

<style>
.nt-lab [hidden] { display: none !important; }
.nt-lab .nt-msg { margin-top: 0.8em !important; }
.nt-lab > .nt-btns { margin-bottom: 0.7em; }
.nt-seg { justify-content: center; }
.nt-champ input[type="text"] { width: 6em !important; }
.nt-tr-ans { display: flex; align-items: center; justify-content: center; gap: 0.5em; flex-wrap: wrap; margin: 0.6em 0; }
.nt-ql-q { font-size: 1.05em; text-align: center; margin: 0.5em 0 0.7em !important; min-height: 1.6em; }
.nt-etapes-calc p { margin: 0.35em 0 !important; }
/* « prédire avant d'observer » */
.nt-predi { margin: 0.6em auto; max-width: 640px; padding: 0.6em 0.9em; border-radius: 12px; background: #FFF7ED; border: 1.5px dashed #FDBA74; text-align: center; }
.nt-predi p { margin: 0 0 0.4em !important; font-weight: 600; color: #9A3412; }
.nt-predi .nt-btn[aria-pressed="true"] { background: #EA580C; border-color: #EA580C; color: #fff; }
.nt-predi.fait { background: #F8FAFC; border-color: var(--line); } .nt-predi.fait p { color: var(--ink); }
.nt-predi .nt-btn:disabled { opacity: 0.45; cursor: default; }
.nt-predi-res { display: flex; gap: 0.8em; align-items: center; max-width: 640px; margin: 0.8em auto 0.2em; padding: 0.75em 1em; border-radius: 14px; font-size: 1.02em; }
.nt-predi-res > i { font-size: 2em; flex: none; } .nt-predi-res div { display: flex; flex-direction: column; gap: 0.15em; } .nt-predi-res b { font-size: 1.12em; }
.nt-predi-res.ok { background: #DCFCE7; border: 2px solid #22C55E; color: #14532D; } .nt-predi-res.ok > i { color: #16A34A; }
.nt-predi-res.ko { background: #FFE4E6; border: 2px solid #F43F5E; color: #881337; } .nt-predi-res.ko > i { color: #E11D48; }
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

<p>Un <span class="imp nt-hole">spectrophotomètre</span> envoie dans une solution une lumière d'une seule longueur d'onde $\lambda$, puis compare l'intensité $I$ qui ressort à l'intensité $I_0$ qui est entrée.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 725 222" role="img" aria-label="La lumière blanche d’une lampe est décomposée par un prisme ; une fente ne laisse passer qu’une radiation, qui traverse la cuve et atteint le détecteur" font-family="system-ui, sans-serif"><g transform="translate(50 120) scale(1)"><circle r="30" fill="#fff3b0"/><circle r="30" fill="none" stroke="#D97706" stroke-width="5"/><rect x="-14" y="27" width="28" height="20" rx="4" fill="#93a1a1"/><path d="M-10 -2L-4 10L4 -6L10 6" fill="none" stroke="#e08a2f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><text x="50" y="208" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">lampe</text><path d="M84 116H190V124H84Z" fill="#FCD34D"/><path d="M190 68L240 164H140Z" fill="#F1F5F9" stroke="#64748B" stroke-width="5" stroke-linejoin="round"/><text x="190" y="208" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">prisme</text><path d="M212 112L330 52L330 74L212 114Z" fill="#4026f2"/><path d="M212 114L330 76L330 98L212 116Z" fill="#1c96eb"/><path d="M212 116L330 100L330 122L212 118Z" fill="#2ece5e"/><path d="M212 118L330 124L330 146L212 120Z" fill="#b8e026"/><path d="M212 120L330 148L330 170L212 122Z" fill="#ffc023"/><path d="M212 122L330 172L330 194L212 124Z" fill="#eb3826"/><path d="M334 30V94M334 126V216" stroke="#5c6e73" stroke-width="13" stroke-linecap="round"/><text x="334" y="20" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">fente</text><path d="M341 102H452V118H341Z" fill="#2ece5e"/><path d="M452.0 71.6H528.0V164Q528.0 170 522.0 170H458.0Q452.0 170 452.0 164Z" fill="#ffc2e5"/><path d="M452.0 50V164Q452.0 170 458.0 170H522.0Q528.0 170 528.0 164V50" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M528 107H606V113H528Z" fill="#2ece5e"/><rect x="456" y="102" width="68" height="16" fill="#2ece5e" fill-opacity=".45"/><text x="490" y="208" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">cuve</text><rect x="608" y="70" width="104" height="80" rx="10" fill="#c9d5da"/><rect x="618" y="82" width="84" height="38" rx="5" fill="#17242b"/><text x="660" y="108" font-size="20" fill="#7ef0a0" text-anchor="middle" font-weight="700">0,82</text><text x="660" y="208" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">détecteur</text></svg>
<p class="nt-cap">Le prisme sépare les radiations de la lumière blanche. En déplaçant la fente, on choisit celle qui traverse la solution.</p>

<p>La solution est placée dans une <b>cuve</b> aux parois parallèles, large de $\pu{1,0 cm}$ le plus souvent. Avant toute mesure, on place dans l'appareil une cuve remplie de <b>solvant seul</b> et on règle le zéro&nbsp;: ce «&nbsp;blanc&nbsp;» élimine l'effet du verre et du solvant. Il ne reste que celui de l'espèce colorée.</p>

### Une cuve, deux cuves, trois cuves {.nt-h3}

<p>Une solution laisse passer la moitié de la lumière. Que reste-t-il si l'on place deux cuves identiques l'une derrière l'autre&nbsp;?</p>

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
</div>

<p>La deuxième cuve ne retire pas autant de lumière que la première&nbsp;: elle retire <b>la moitié de ce qui lui parvient</b>. Chaque tranche de solution absorbe la même <span class="imp nt-hole">proportion</span> de la lumière qu'elle reçoit.</p>

<svg class="nt-svg nt-svg-m" viewBox="0 0 470 232" role="img" aria-label="Trois cuves identiques à la suite laissent passer 50 %, puis 25 %, puis 12,5 % de la lumière ; l’absorbance vaut 0,3, puis 0,6, puis 0,9" font-family="system-ui, sans-serif"><rect x="12" y="68.0" width="66" height="64" fill="#F59E0B"/><text x="45" y="26" font-size="18" fill="#B45309" text-anchor="middle" font-weight="800">100 %</text><text x="45" y="218" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="800">A = 0</text><path d="M78.0 65.2H138.0V174Q138.0 180 132.0 180H84.0Q78.0 180 78.0 174Z" fill="#A9C4EC"/><path d="M78.0 40V174Q78.0 180 84.0 180H132.0Q138.0 180 138.0 174V40" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="78" y="84.0" width="60" height="32.0" fill="#F59E0B" fill-opacity=".45"/><rect x="138" y="84.0" width="66" height="32.0" fill="#F59E0B"/><text x="171" y="26" font-size="18" fill="#B45309" text-anchor="middle" font-weight="800">50 %</text><text x="171" y="218" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="800">A = 0,3</text><path d="M204.0 65.2H264.0V174Q264.0 180 258.0 180H210.0Q204.0 180 204.0 174Z" fill="#A9C4EC"/><path d="M204.0 40V174Q204.0 180 210.0 180H258.0Q264.0 180 264.0 174V40" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="204" y="92.0" width="60" height="16.0" fill="#F59E0B" fill-opacity=".45"/><rect x="264" y="92.0" width="66" height="16.0" fill="#F59E0B"/><text x="297" y="26" font-size="18" fill="#B45309" text-anchor="middle" font-weight="800">25 %</text><text x="297" y="218" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="800">A = 0,6</text><path d="M330.0 65.2H390.0V174Q390.0 180 384.0 180H336.0Q330.0 180 330.0 174Z" fill="#A9C4EC"/><path d="M330.0 40V174Q330.0 180 336.0 180H384.0Q390.0 180 390.0 174V40" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="330" y="96.0" width="60" height="8.0" fill="#F59E0B" fill-opacity=".45"/><rect x="390" y="96.0" width="66" height="8.0" fill="#F59E0B"/><text x="423" y="26" font-size="18" fill="#B45309" text-anchor="middle" font-weight="800">12,5 %</text><text x="423" y="218" font-size="18" fill="#1E293B" text-anchor="middle" font-weight="800">A = 0,9</text></svg>
<p class="nt-cap">À chaque cuve, la lumière est divisée par 2. L'absorbance, elle, augmente de 0,3.</p>

<p>L'<b>absorbance</b> est une façon commode de compter&nbsp;: au lieu de divisions successives, on obtient des additions. Deux tranches identiques ont une absorbance deux fois plus grande qu'une seule.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>L'<span class="imp nt-hole">absorbance</span> $A_\lambda$ d'une solution indique à quel point elle absorbe la radiation de longueur d'onde $\lambda$. C'est un nombre <span class="imp nt-hole">sans unité</span>, nul si toute la lumière traverse. Chaque fois que $A$ augmente de 1, la lumière transmise est divisée par <span class="imp nt-hole">10</span>.</p>
</div>

<svg class="nt-svg nt-svg-m" viewBox="0 0 665 232" role="img" aria-label="Sur 100 grains de lumière envoyés, 100 traversent si A = 0, 50 si A = 0,3, 10 si A = 1 et 1 seul si A = 2" font-family="system-ui, sans-serif"><circle cx="24" cy="20" r="4.6" fill="#D97706"/><circle cx="37" cy="20" r="4.6" fill="#D97706"/><circle cx="50" cy="20" r="4.6" fill="#D97706"/><circle cx="63" cy="20" r="4.6" fill="#D97706"/><circle cx="76" cy="20" r="4.6" fill="#D97706"/><circle cx="89" cy="20" r="4.6" fill="#D97706"/><circle cx="102" cy="20" r="4.6" fill="#D97706"/><circle cx="115" cy="20" r="4.6" fill="#D97706"/><circle cx="128" cy="20" r="4.6" fill="#D97706"/><circle cx="141" cy="20" r="4.6" fill="#D97706"/><circle cx="24" cy="33" r="4.6" fill="#D97706"/><circle cx="37" cy="33" r="4.6" fill="#D97706"/><circle cx="50" cy="33" r="4.6" fill="#D97706"/><circle cx="63" cy="33" r="4.6" fill="#D97706"/><circle cx="76" cy="33" r="4.6" fill="#D97706"/><circle cx="89" cy="33" r="4.6" fill="#D97706"/><circle cx="102" cy="33" r="4.6" fill="#D97706"/><circle cx="115" cy="33" r="4.6" fill="#D97706"/><circle cx="128" cy="33" r="4.6" fill="#D97706"/><circle cx="141" cy="33" r="4.6" fill="#D97706"/><circle cx="24" cy="46" r="4.6" fill="#D97706"/><circle cx="37" cy="46" r="4.6" fill="#D97706"/><circle cx="50" cy="46" r="4.6" fill="#D97706"/><circle cx="63" cy="46" r="4.6" fill="#D97706"/><circle cx="76" cy="46" r="4.6" fill="#D97706"/><circle cx="89" cy="46" r="4.6" fill="#D97706"/><circle cx="102" cy="46" r="4.6" fill="#D97706"/><circle cx="115" cy="46" r="4.6" fill="#D97706"/><circle cx="128" cy="46" r="4.6" fill="#D97706"/><circle cx="141" cy="46" r="4.6" fill="#D97706"/><circle cx="24" cy="59" r="4.6" fill="#D97706"/><circle cx="37" cy="59" r="4.6" fill="#D97706"/><circle cx="50" cy="59" r="4.6" fill="#D97706"/><circle cx="63" cy="59" r="4.6" fill="#D97706"/><circle cx="76" cy="59" r="4.6" fill="#D97706"/><circle cx="89" cy="59" r="4.6" fill="#D97706"/><circle cx="102" cy="59" r="4.6" fill="#D97706"/><circle cx="115" cy="59" r="4.6" fill="#D97706"/><circle cx="128" cy="59" r="4.6" fill="#D97706"/><circle cx="141" cy="59" r="4.6" fill="#D97706"/><circle cx="24" cy="72" r="4.6" fill="#D97706"/><circle cx="37" cy="72" r="4.6" fill="#D97706"/><circle cx="50" cy="72" r="4.6" fill="#D97706"/><circle cx="63" cy="72" r="4.6" fill="#D97706"/><circle cx="76" cy="72" r="4.6" fill="#D97706"/><circle cx="89" cy="72" r="4.6" fill="#D97706"/><circle cx="102" cy="72" r="4.6" fill="#D97706"/><circle cx="115" cy="72" r="4.6" fill="#D97706"/><circle cx="128" cy="72" r="4.6" fill="#D97706"/><circle cx="141" cy="72" r="4.6" fill="#D97706"/><circle cx="24" cy="85" r="4.6" fill="#D97706"/><circle cx="37" cy="85" r="4.6" fill="#D97706"/><circle cx="50" cy="85" r="4.6" fill="#D97706"/><circle cx="63" cy="85" r="4.6" fill="#D97706"/><circle cx="76" cy="85" r="4.6" fill="#D97706"/><circle cx="89" cy="85" r="4.6" fill="#D97706"/><circle cx="102" cy="85" r="4.6" fill="#D97706"/><circle cx="115" cy="85" r="4.6" fill="#D97706"/><circle cx="128" cy="85" r="4.6" fill="#D97706"/><circle cx="141" cy="85" r="4.6" fill="#D97706"/><circle cx="24" cy="98" r="4.6" fill="#D97706"/><circle cx="37" cy="98" r="4.6" fill="#D97706"/><circle cx="50" cy="98" r="4.6" fill="#D97706"/><circle cx="63" cy="98" r="4.6" fill="#D97706"/><circle cx="76" cy="98" r="4.6" fill="#D97706"/><circle cx="89" cy="98" r="4.6" fill="#D97706"/><circle cx="102" cy="98" r="4.6" fill="#D97706"/><circle cx="115" cy="98" r="4.6" fill="#D97706"/><circle cx="128" cy="98" r="4.6" fill="#D97706"/><circle cx="141" cy="98" r="4.6" fill="#D97706"/><circle cx="24" cy="111" r="4.6" fill="#D97706"/><circle cx="37" cy="111" r="4.6" fill="#D97706"/><circle cx="50" cy="111" r="4.6" fill="#D97706"/><circle cx="63" cy="111" r="4.6" fill="#D97706"/><circle cx="76" cy="111" r="4.6" fill="#D97706"/><circle cx="89" cy="111" r="4.6" fill="#D97706"/><circle cx="102" cy="111" r="4.6" fill="#D97706"/><circle cx="115" cy="111" r="4.6" fill="#D97706"/><circle cx="128" cy="111" r="4.6" fill="#D97706"/><circle cx="141" cy="111" r="4.6" fill="#D97706"/><circle cx="24" cy="124" r="4.6" fill="#D97706"/><circle cx="37" cy="124" r="4.6" fill="#D97706"/><circle cx="50" cy="124" r="4.6" fill="#D97706"/><circle cx="63" cy="124" r="4.6" fill="#D97706"/><circle cx="76" cy="124" r="4.6" fill="#D97706"/><circle cx="89" cy="124" r="4.6" fill="#D97706"/><circle cx="102" cy="124" r="4.6" fill="#D97706"/><circle cx="115" cy="124" r="4.6" fill="#D97706"/><circle cx="128" cy="124" r="4.6" fill="#D97706"/><circle cx="141" cy="124" r="4.6" fill="#D97706"/><circle cx="24" cy="137" r="4.6" fill="#D97706"/><circle cx="37" cy="137" r="4.6" fill="#D97706"/><circle cx="50" cy="137" r="4.6" fill="#D97706"/><circle cx="63" cy="137" r="4.6" fill="#D97706"/><circle cx="76" cy="137" r="4.6" fill="#D97706"/><circle cx="89" cy="137" r="4.6" fill="#D97706"/><circle cx="102" cy="137" r="4.6" fill="#D97706"/><circle cx="115" cy="137" r="4.6" fill="#D97706"/><circle cx="128" cy="137" r="4.6" fill="#D97706"/><circle cx="141" cy="137" r="4.6" fill="#D97706"/><text x="83" y="190" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="800">A = 0</text><text x="83" y="220" font-size="19" fill="#64748B" text-anchor="middle" font-weight="600">100 % traverse</text><circle cx="196" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="209" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="222" cy="20" r="4.6" fill="#D97706"/><circle cx="235" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="248" cy="20" r="4.6" fill="#D97706"/><circle cx="261" cy="20" r="4.6" fill="#D97706"/><circle cx="274" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="287" cy="20" r="4.6" fill="#D97706"/><circle cx="300" cy="20" r="4.6" fill="#D97706"/><circle cx="313" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="196" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="209" cy="33" r="4.6" fill="#D97706"/><circle cx="222" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="235" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="248" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="261" cy="33" r="4.6" fill="#D97706"/><circle cx="274" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="287" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="300" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="313" cy="33" r="4.6" fill="#D97706"/><circle cx="196" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="209" cy="46" r="4.6" fill="#D97706"/><circle cx="222" cy="46" r="4.6" fill="#D97706"/><circle cx="235" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="248" cy="46" r="4.6" fill="#D97706"/><circle cx="261" cy="46" r="4.6" fill="#D97706"/><circle cx="274" cy="46" r="4.6" fill="#D97706"/><circle cx="287" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="300" cy="46" r="4.6" fill="#D97706"/><circle cx="313" cy="46" r="4.6" fill="#D97706"/><circle cx="196" cy="59" r="4.6" fill="#D97706"/><circle cx="209" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="222" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="235" cy="59" r="4.6" fill="#D97706"/><circle cx="248" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="261" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="274" cy="59" r="4.6" fill="#D97706"/><circle cx="287" cy="59" r="4.6" fill="#D97706"/><circle cx="300" cy="59" r="4.6" fill="#D97706"/><circle cx="313" cy="59" r="4.6" fill="#D97706"/><circle cx="196" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="209" cy="72" r="4.6" fill="#D97706"/><circle cx="222" cy="72" r="4.6" fill="#D97706"/><circle cx="235" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="248" cy="72" r="4.6" fill="#D97706"/><circle cx="261" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="274" cy="72" r="4.6" fill="#D97706"/><circle cx="287" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="300" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="313" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="196" cy="85" r="4.6" fill="#D97706"/><circle cx="209" cy="85" r="4.6" fill="#D97706"/><circle cx="222" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="235" cy="85" r="4.6" fill="#D97706"/><circle cx="248" cy="85" r="4.6" fill="#D97706"/><circle cx="261" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="274" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="287" cy="85" r="4.6" fill="#D97706"/><circle cx="300" cy="85" r="4.6" fill="#D97706"/><circle cx="313" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="196" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="209" cy="98" r="4.6" fill="#D97706"/><circle cx="222" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="235" cy="98" r="4.6" fill="#D97706"/><circle cx="248" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="261" cy="98" r="4.6" fill="#D97706"/><circle cx="274" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="287" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="300" cy="98" r="4.6" fill="#D97706"/><circle cx="313" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="196" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="209" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="222" cy="111" r="4.6" fill="#D97706"/><circle cx="235" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="248" cy="111" r="4.6" fill="#D97706"/><circle cx="261" cy="111" r="4.6" fill="#D97706"/><circle cx="274" cy="111" r="4.6" fill="#D97706"/><circle cx="287" cy="111" r="4.6" fill="#D97706"/><circle cx="300" cy="111" r="4.6" fill="#D97706"/><circle cx="313" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="196" cy="124" r="4.6" fill="#D97706"/><circle cx="209" cy="124" r="4.6" fill="#D97706"/><circle cx="222" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="235" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="248" cy="124" r="4.6" fill="#D97706"/><circle cx="261" cy="124" r="4.6" fill="#D97706"/><circle cx="274" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="287" cy="124" r="4.6" fill="#D97706"/><circle cx="300" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="313" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="196" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="209" cy="137" r="4.6" fill="#D97706"/><circle cx="222" cy="137" r="4.6" fill="#D97706"/><circle cx="235" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="248" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="261" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="274" cy="137" r="4.6" fill="#D97706"/><circle cx="287" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="300" cy="137" r="4.6" fill="#D97706"/><circle cx="313" cy="137" r="4.6" fill="#E2E8F0"/><text x="255" y="190" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="800">A = 0,3</text><text x="255" y="220" font-size="19" fill="#64748B" text-anchor="middle" font-weight="600">50 % traverse</text><circle cx="368" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="20" r="4.6" fill="#D97706"/><circle cx="407" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="20" r="4.6" fill="#D97706"/><circle cx="472" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="485" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="368" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="485" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="368" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="485" cy="46" r="4.6" fill="#D97706"/><circle cx="368" cy="59" r="4.6" fill="#D97706"/><circle cx="381" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="59" r="4.6" fill="#D97706"/><circle cx="420" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="485" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="368" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="485" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="368" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="85" r="4.6" fill="#D97706"/><circle cx="485" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="368" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="98" r="4.6" fill="#D97706"/><circle cx="485" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="368" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="111" r="4.6" fill="#D97706"/><circle cx="433" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="485" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="368" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="394" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="124" r="4.6" fill="#D97706"/><circle cx="446" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="485" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="368" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="381" cy="137" r="4.6" fill="#D97706"/><circle cx="394" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="407" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="420" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="433" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="446" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="459" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="472" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="485" cy="137" r="4.6" fill="#E2E8F0"/><text x="427" y="190" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="800">A = 1</text><text x="427" y="220" font-size="19" fill="#64748B" text-anchor="middle" font-weight="600">10 % traverse</text><circle cx="540" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="20" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="33" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="46" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="59" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="72" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="85" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="98" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="111" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="566" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="124" r="4.6" fill="#E2E8F0"/><circle cx="540" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="553" cy="137" r="4.6" fill="#D97706"/><circle cx="566" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="579" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="592" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="605" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="618" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="631" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="644" cy="137" r="4.6" fill="#E2E8F0"/><circle cx="657" cy="137" r="4.6" fill="#E2E8F0"/><text x="599" y="190" font-size="28" fill="#1E293B" text-anchor="middle" font-weight="800">A = 2</text><text x="599" y="220" font-size="19" fill="#64748B" text-anchor="middle" font-weight="600">1 % traverse</text></svg>
<p class="nt-cap">Sur 100 grains de lumière envoyés, voici ceux qui traversent. L'absorbance peut dépasser 1.</p>

<details class="nt-d">
<summary><span class="nt-tag"><i class="fa-solid fa-plus"></i>Pour aller plus loin</span><span class="nt-sum">La formule de l'absorbance</span></summary>
<div class="nt-d-body">
<p>L'absorbance répond à la question&nbsp;: combien de fois faut-il diviser par 10 pour passer de $I_0$ à $I$&nbsp;? Si la lumière est divisée par $100 = 10^2$, alors $A = 2$. Si elle est divisée par $1000 = 10^3$, alors $A = 3$.</p>
<p>De façon générale, $\dfrac{I_0}{I} = 10^A$. La fonction qui donne l'exposant à partir du résultat s'appelle le <b>logarithme décimal</b>, étudié en terminale&nbsp;: $A = \log\left(\dfrac{I_0}{I}\right)$.</p>
<p>On retrouve la valeur 0,3 d'une division par 2, puisque $10^{0{,}3} \approx 2$.</p>
</div>
</details>

## Le spectre d'absorption {.nt-h2}

### À chaque longueur d'onde son absorbance {.nt-h3}

<p>Une solution bleue laisse très bien passer la lumière bleue, mais arrête la lumière orange. Son absorbance dépend donc de la longueur d'onde.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Le <span class="imp nt-hole">spectre d'absorption</span> d'une espèce en solution est la courbe qui représente son absorbance $A_\lambda$ en fonction de la longueur d'onde $\lambda$. La longueur d'onde pour laquelle l'absorbance est maximale est notée <span class="imp nt-hole">$\lambda_{max}$</span>.</p>
</div>

<p>Le domaine visible s'étend d'environ $\pu{400 nm}$ (violet) à $\pu{800 nm}$ (rouge). L'ultraviolet correspond aux longueurs d'onde plus courtes, d'où le nom de <b>spectrophotométrie UV-visible</b>.</p>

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

<p>Quand la concentration change, la courbe s'étire en hauteur, mais <b>$\lambda_{max}$ ne bouge pas</b>. La position du maximum est caractéristique de l'espèce&nbsp;; sa hauteur renseigne sur sa concentration.</p>

### La couleur d'une solution {.nt-h3}

<p>Éclairée en lumière blanche, une solution se comporte comme un <span class="imp nt-hole">filtre</span>. Elle retient certaines radiations, et l'œil reçoit tout le reste.</p>

<svg class="nt-svg nt-svg-s" viewBox="0 0 490 280" role="img" aria-label="La lumière blanche entre dans une solution jaune, qui absorbe le bleu ; l’œil reçoit le reste et voit du jaune" font-family="system-ui, sans-serif"><text x="75" y="70" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">lumière</text><text x="75" y="94" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">blanche</text><rect x="10" y="112.0" width="150" height="11.0" fill="#5920e5"/><rect x="10" y="123.0" width="150" height="11.0" fill="#1e6ef0"/><rect x="10" y="134.0" width="150" height="11.0" fill="#1ac6ac"/><rect x="10" y="145.0" width="150" height="11.0" fill="#42d04a"/><rect x="10" y="156.0" width="150" height="11.0" fill="#edde26"/><rect x="10" y="167.0" width="150" height="11.0" fill="#ffa320"/><rect x="10" y="178.0" width="150" height="11.0" fill="#e23224"/><path d="M162.0 90.6H258.0V224Q258.0 230 252.0 230H168.0Q162.0 230 162.0 224Z" fill="#faff78"/><path d="M162.0 60V224Q162.0 230 168.0 230H252.0Q258.0 230 258.0 224V60" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="258" y="127.8" width="142" height="1.3" fill="#1e6ef0"/><rect x="258" y="136.2" width="142" height="6.6" fill="#1ac6ac"/><rect x="258" y="145.0" width="142" height="11.0" fill="#42d04a"/><rect x="258" y="156.0" width="142" height="11.0" fill="#edde26"/><rect x="258" y="167.0" width="142" height="11.0" fill="#ffa320"/><rect x="258" y="178.0" width="142" height="11.0" fill="#e23224"/><g transform="translate(440 150) scale(1.1)"><path d="M-30 0Q0 -30 34 0Q0 30 -30 0Z" fill="#fffaf0" stroke="#17242b" stroke-width="2"/><circle cx="-8" cy="0" r="14" fill="#3f9b7a"/><circle cx="-12" cy="0" r="6.5" fill="#17242b"/></g><text x="210" y="264" font-size="21" fill="#1E293B" text-anchor="middle" font-weight="600">bleu absorbé</text><text x="400" y="70" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">on voit</text><text x="400" y="94" font-size="22" fill="#1E293B" text-anchor="middle" font-weight="800">du jaune</text></svg>
<p class="nt-cap">Une solution de tartrazine absorbe surtout le bleu et le violet. Le mélange de ce qui reste est perçu jaune.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>À retenir</p>
<p>La couleur perçue d'une solution est la couleur <span class="imp nt-hole">complémentaire</span> de la couleur qu'elle absorbe. Les deux sont diamétralement opposées sur le cercle chromatique.</p>
</div>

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

<svg class="nt-svg nt-svg-m" viewBox="0 0 810 365" role="img" aria-label="Allure des spectres des chlorophylles a et b : un maximum dans le bleu-violet, un autre dans le rouge, presque rien dans le vert" font-family="system-ui, sans-serif"><rect x="60" y="50" width="600" height="250" fill="#F8FAFC"/><rect x="60.0" y="303" width="9.2" height="11" fill="#730eb7"/><rect x="68.6" y="303" width="9.2" height="11" fill="#7312c1"/><rect x="77.1" y="303" width="9.2" height="11" fill="#7315ca"/><rect x="85.7" y="303" width="9.2" height="11" fill="#7318d4"/><rect x="94.3" y="303" width="9.2" height="11" fill="#6c1bdc"/><rect x="102.9" y="303" width="9.2" height="11" fill="#601ee2"/><rect x="111.4" y="303" width="9.2" height="11" fill="#5321e9"/><rect x="120.0" y="303" width="9.2" height="11" fill="#4625ef"/><rect x="128.6" y="303" width="9.2" height="11" fill="#3c2bf2"/><rect x="137.1" y="303" width="9.2" height="11" fill="#3636f2"/><rect x="145.7" y="303" width="9.2" height="11" fill="#2f40f2"/><rect x="154.3" y="303" width="9.2" height="11" fill="#294af2"/><rect x="162.9" y="303" width="9.2" height="11" fill="#2254f2"/><rect x="171.4" y="303" width="9.2" height="11" fill="#1e63f1"/><rect x="180.0" y="303" width="9.2" height="11" fill="#1d78ee"/><rect x="188.6" y="303" width="9.2" height="11" fill="#1c8cec"/><rect x="197.1" y="303" width="9.2" height="11" fill="#1ba1e9"/><rect x="205.7" y="303" width="9.2" height="11" fill="#1ab5e7"/><rect x="214.3" y="303" width="9.2" height="11" fill="#1ac1d7"/><rect x="222.9" y="303" width="9.2" height="11" fill="#1ac4ba"/><rect x="231.4" y="303" width="9.2" height="11" fill="#1ac79e"/><rect x="240.0" y="303" width="9.2" height="11" fill="#1aca81"/><rect x="248.6" y="303" width="9.2" height="11" fill="#1fcd6e"/><rect x="257.1" y="303" width="9.2" height="11" fill="#29ce63"/><rect x="265.7" y="303" width="9.2" height="11" fill="#33cf59"/><rect x="274.3" y="303" width="9.2" height="11" fill="#3dd04f"/><rect x="282.9" y="303" width="9.2" height="11" fill="#47d145"/><rect x="291.4" y="303" width="9.2" height="11" fill="#57d33d"/><rect x="300.0" y="303" width="9.2" height="11" fill="#6dd638"/><rect x="308.6" y="303" width="9.2" height="11" fill="#82d933"/><rect x="317.1" y="303" width="9.2" height="11" fill="#97dc2e"/><rect x="325.7" y="303" width="9.2" height="11" fill="#addf29"/><rect x="334.3" y="303" width="9.2" height="11" fill="#c1e026"/><rect x="342.9" y="303" width="9.2" height="11" fill="#d2df26"/><rect x="351.4" y="303" width="9.2" height="11" fill="#e4df26"/><rect x="360.0" y="303" width="9.2" height="11" fill="#f6de26"/><rect x="368.6" y="303" width="9.2" height="11" fill="#ffd625"/><rect x="377.1" y="303" width="9.2" height="11" fill="#ffc824"/><rect x="385.7" y="303" width="9.2" height="11" fill="#ffb922"/><rect x="394.3" y="303" width="9.2" height="11" fill="#ffaa21"/><rect x="402.9" y="303" width="9.2" height="11" fill="#ff9b1f"/><rect x="411.4" y="303" width="9.2" height="11" fill="#fe8d1f"/><rect x="420.0" y="303" width="9.2" height="11" fill="#fb8020"/><rect x="428.6" y="303" width="9.2" height="11" fill="#f87321"/><rect x="437.1" y="303" width="9.2" height="11" fill="#f56622"/><rect x="445.7" y="303" width="9.2" height="11" fill="#f25924"/><rect x="454.3" y="303" width="9.2" height="11" fill="#ef4c25"/><rect x="462.9" y="303" width="9.2" height="11" fill="#ec3f26"/><rect x="471.4" y="303" width="9.2" height="11" fill="#e83726"/><rect x="480.0" y="303" width="9.2" height="11" fill="#e43425"/><rect x="488.6" y="303" width="9.2" height="11" fill="#e03124"/><rect x="497.1" y="303" width="9.2" height="11" fill="#dc2e23"/><rect x="505.7" y="303" width="9.2" height="11" fill="#d72b21"/><rect x="514.3" y="303" width="9.2" height="11" fill="#d32820"/><rect x="522.9" y="303" width="9.2" height="11" fill="#cf251f"/><rect x="531.4" y="303" width="9.2" height="11" fill="#cb221e"/><rect x="540.0" y="303" width="9.2" height="11" fill="#c61f1d"/><rect x="548.6" y="303" width="9.2" height="11" fill="#c21c1c"/><rect x="557.1" y="303" width="9.2" height="11" fill="#be191b"/><rect x="565.7" y="303" width="9.2" height="11" fill="#ba161a"/><rect x="574.3" y="303" width="9.2" height="11" fill="#b51419"/><rect x="582.9" y="303" width="9.2" height="11" fill="#af1318"/><rect x="591.4" y="303" width="9.2" height="11" fill="#a91218"/><rect x="600.0" y="303" width="9.2" height="11" fill="#a31117"/><rect x="608.6" y="303" width="9.2" height="11" fill="#9d1016"/><rect x="617.1" y="303" width="9.2" height="11" fill="#970f15"/><rect x="625.7" y="303" width="9.2" height="11" fill="#910e14"/><rect x="634.3" y="303" width="9.2" height="11" fill="#8b0d14"/><rect x="642.9" y="303" width="9.2" height="11" fill="#850c13"/><rect x="651.4" y="303" width="9.2" height="11" fill="#800b12"/><path d="M145.7 300V50" stroke="#E2E8F0" stroke-width="2"/><text x="145.714" y="336" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">450</text><path d="M231.4 300V50" stroke="#E2E8F0" stroke-width="2"/><text x="231.429" y="336" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">500</text><path d="M317.1 300V50" stroke="#E2E8F0" stroke-width="2"/><text x="317.143" y="336" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">550</text><path d="M402.9 300V50" stroke="#E2E8F0" stroke-width="2"/><text x="402.857" y="336" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">600</text><path d="M488.6 300V50" stroke="#E2E8F0" stroke-width="2"/><text x="488.571" y="336" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">650</text><path d="M574.3 300V50" stroke="#E2E8F0" stroke-width="2"/><text x="574.286" y="336" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">700</text><path d="M60.0 136.3L65.1 126.3L70.3 115.2L75.4 102.8L80.6 89.1L85.7 74.6L90.9 60.8L96.0 49.5L101.1 43.1L106.3 43.6L111.4 52.5L116.6 70.0L121.7 94.8L126.9 124.9L132.0 157.2L137.1 188.9L142.3 217.6L147.4 241.8L152.6 260.8L157.7 274.8L162.9 284.6L168.0 291.0L173.1 294.9L178.3 297.3L183.4 298.6L188.6 299.3L193.7 299.6L198.9 299.8L204.0 299.9L209.1 299.9L214.3 300.0L219.4 300.0L224.6 300.0L229.7 300.0L234.9 299.9L240.0 299.9L245.1 299.9L250.3 299.8L255.4 299.7L260.6 299.6L265.7 299.5L270.9 299.3L276.0 299.1L281.1 298.9L286.3 298.6L291.4 298.2L296.6 297.8L301.7 297.4L306.9 296.8L312.0 296.3L317.1 295.7L322.3 295.0L327.4 294.4L332.6 293.7L337.7 293.1L342.9 292.5L348.0 292.0L353.1 291.5L358.3 291.1L363.4 290.7L368.6 290.3L373.7 289.8L378.9 289.2L384.0 288.3L389.1 287.1L394.3 285.6L399.4 283.7L404.6 281.7L409.7 279.5L414.9 277.6L420.0 276.1L425.1 275.3L430.3 275.4L435.4 276.4L440.6 278.2L445.7 280.6L450.9 283.3L456.0 285.6L461.1 286.9L466.3 285.9L471.4 281.5L476.6 272.2L481.7 256.9L486.9 235.6L492.0 210.3L497.1 184.8L502.3 164.5L507.4 154.1L512.6 156.4L517.7 170.7L522.9 193.6L528.0 220.0L533.1 245.0L538.3 265.5L543.4 280.2L548.6 289.6L553.7 295.0L558.9 297.8L564.0 299.1L569.1 299.7L574.3 299.9L579.4 300.0L584.6 300.0L589.7 300.0L594.9 300.0L600.0 300.0L605.1 300.0L610.3 300.0L615.4 300.0L620.6 300.0L625.7 300.0L630.9 300.0L636.0 300.0L641.1 300.0L646.3 300.0L651.4 300.0L656.6 300.0" fill="none" stroke="#15803D" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M60.0 287.0L65.1 281.8L70.3 275.3L75.4 267.6L80.6 258.6L85.7 248.6L90.9 237.4L96.0 225.2L101.1 211.6L106.3 196.1L111.4 178.3L116.6 158.0L121.7 135.2L126.9 111.0L132.0 87.3L137.1 67.0L142.3 52.9L147.4 47.7L152.6 53.1L157.7 69.0L162.9 94.0L168.0 125.0L173.1 158.6L178.3 191.5L183.4 220.9L188.6 245.3L193.7 264.0L198.9 277.6L204.0 286.7L209.1 292.6L214.3 296.0L219.4 298.0L224.6 299.0L229.7 299.6L234.9 299.8L240.0 299.9L245.1 300.0L250.3 300.0L255.4 300.0L260.6 300.0L265.7 300.0L270.9 300.0L276.0 300.0L281.1 300.0L286.3 300.0L291.4 300.0L296.6 299.9L301.7 299.9L306.9 299.8L312.0 299.6L317.1 299.5L322.3 299.2L327.4 298.8L332.6 298.3L337.7 297.7L342.9 296.9L348.0 295.9L353.1 294.9L358.3 293.7L363.4 292.4L368.6 291.2L373.7 290.0L378.9 289.0L384.0 288.2L389.1 287.7L394.3 287.5L399.4 287.6L404.6 288.1L409.7 288.8L414.9 289.5L420.0 290.1L425.1 290.1L430.3 289.1L435.4 286.4L440.6 281.6L445.7 274.2L450.9 264.3L456.0 252.8L461.1 241.2L466.3 231.5L471.4 225.7L476.6 225.0L481.7 229.6L486.9 238.6L492.0 250.3L497.1 262.6L502.3 273.9L507.4 283.1L512.6 289.8L517.7 294.3L522.9 297.1L528.0 298.6L533.1 299.4L538.3 299.7L543.4 299.9L548.6 300.0L553.7 300.0L558.9 300.0L564.0 300.0L569.1 300.0L574.3 300.0L579.4 300.0L584.6 300.0L589.7 300.0L594.9 300.0L600.0 300.0L605.1 300.0L610.3 300.0L615.4 300.0L620.6 300.0L625.7 300.0L630.9 300.0L636.0 300.0L641.1 300.0L646.3 300.0L651.4 300.0L656.6 300.0" fill="none" stroke="#D97706" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M60 36V300H674" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="58" y="26" font-size="22" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">A</text><text x="660" y="358" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600">longueur d’onde λ (nm)</text><text x="523.143" y="146.429" font-size="21" fill="#15803D" text-anchor="start" font-weight="800">chlorophylle a</text><text x="172.857" y="85.7143" font-size="21" fill="#D97706" text-anchor="start" font-weight="800">chlorophylle b</text><text x="308.571" y="242.857" font-size="22" fill="#1E293B" text-anchor="middle" font-weight="800">le vert passe</text><g transform="translate(745 190)"><path d="M0 90Q-64 40 -44 -40Q-20 -84 6 -100Q50 -60 50 0Q50 60 0 90Z" fill="#4c9a3f"/><path d="M0 118Q2 20 4 -78M2 40L-34 6M2 40L38 10M3 0L-28 -34M3 0L34 -28" fill="none" stroke="#2f6b2a" stroke-width="5" stroke-linecap="round"/></g></svg>
<p class="nt-cap">Allure des spectres des chlorophylles&nbsp;: un maximum dans le bleu-violet, un autre dans le rouge, et presque rien au milieu.</p>

<p>Une solution est <b>incolore</b> si elle n'absorbe aucune radiation visible. Elle peut très bien absorber dans l'ultraviolet&nbsp;: c'est le cas d'une crème solaire transparente.</p>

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

### Deux fois plus de soluté {.nt-h3}

<p>Une radiation traverse la solution en croisant des entités colorées, qui peuvent l'absorber. Pour doubler le nombre d'entités sur son chemin, on peut <b>doubler la largeur de la cuve</b> ou <b>doubler la concentration</b>&nbsp;: pour la lumière, c'est pareil. Les deux doublent donc l'absorbance.</p>

<svg class="nt-svg nt-svg-s" viewBox="0 0 470 450" role="img" aria-label="Cinq cuves de plus en plus foncées et les cinq points correspondants, alignés avec l’origine" font-family="system-ui, sans-serif"><path d="M18.0 41.28H62.0V114Q62.0 120 56.0 120H24.0Q18.0 120 18.0 114Z" fill="#ffffff"/><path d="M18.0 24V114Q18.0 120 24.0 120H56.0Q62.0 120 62.0 114V24" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M104.0 41.28H148.0V114Q148.0 120 142.0 120H110.0Q104.0 120 104.0 114Z" fill="#dcfaff"/><path d="M104.0 24V114Q104.0 120 110.0 120H142.0Q148.0 120 148.0 114V24" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M190.0 41.28H234.0V114Q234.0 120 228.0 120H196.0Q190.0 120 190.0 114Z" fill="#bcf5ff"/><path d="M190.0 24V114Q190.0 120 196.0 120H228.0Q234.0 120 234.0 114V24" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M276.0 41.28H320.0V114Q320.0 120 314.0 120H282.0Q276.0 120 276.0 114Z" fill="#a0f0ff"/><path d="M276.0 24V114Q276.0 120 282.0 120H314.0Q320.0 120 320.0 114V24" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M362.0 41.28H406.0V114Q406.0 120 400.0 120H368.0Q362.0 120 362.0 114Z" fill="#85ebff"/><path d="M362.0 24V114Q362.0 120 368.0 120H400.0Q406.0 120 406.0 114V24" fill="none" stroke="#64748B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="48" y="170" width="400" height="220" fill="#F8FAFC"/><path d="M48.0 390.0L432.0 178.8" fill="none" stroke="#e5534b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M48 156V390H462" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="46" y="146" font-size="22" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">A</text><text x="448" y="434" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600">C</text><circle cx="48.0" cy="390.0" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="138.0" cy="340.5" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="228.0" cy="291.0" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="318.0" cy="241.5" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="408.0" cy="192.0" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/></svg>
<p class="nt-cap">Des solutions régulièrement plus concentrées ont des absorbances régulièrement plus grandes.</p>

<div class="nt-b nt-prop">
<p class="nt-tag"><i class="fa-solid fa-star"></i>Loi de Beer-Lambert</p>
<p>Pour une longueur d'onde et une largeur de cuve fixées, l'absorbance d'une espèce chimique en solution diluée est <span class="imp nt-hole">proportionnelle</span> à sa concentration.</p>
</div>

<div class="nt-f">
<p class="nt-tag"><i class="fa-solid fa-square-root-variable"></i>Formule</p>
<p class="nt-f-math">$A = k \times C$</p>
<div class="nt-f-units"><span>$A$&nbsp;: absorbance, <b>sans unité</b></span><span>$C$&nbsp;: concentration en <b>mol·L<sup>−1</sup></b></span><span>$k$&nbsp;: coefficient de proportionnalité en <b>L·mol<sup>−1</sup></b></span></div>
</div>

<p>Le coefficient $k$ dépend de l'espèce, de la longueur d'onde et de la largeur de la cuve. On peut aussi utiliser la concentration en masse&nbsp;: $k$ s'exprime alors en $\pu{L*g-1}$.</p>

<div class="nt-lab" id="lab-phet">
<p class="nt-tag"><i class="fa-solid fa-sliders"></i>Simulation</p>
<p class="nt-lab-title">La loi de Beer-Lambert (PhET, université du Colorado)</p>
<div class="nt-embed nt-large"><iframe src="https://phet.colorado.edu/sims/html/beers-law-lab/latest/beers-law-lab_fr.html" title="Simulation PhET : loi de Beer-Lambert" loading="lazy" allowfullscreen></iframe></div>
<p class="nt-note nt-center"><a href="https://phet.colorado.edu/sims/html/beers-law-lab/latest/beers-law-lab_fr.html" target="_blank" rel="noopener">Ouvrir la simulation dans un nouvel onglet</a></p>
</div>

<div class="nt-b nt-ask">
<p class="nt-tag"><i class="fa-solid fa-circle-question"></i>Questions</p>
<p>Choisissez «&nbsp;Loi de Beer&nbsp;», puis réglez le détecteur sur l'absorbance.</p>
<ul class="nt-facts">
<li>Relevez $A$ pour une concentration, puis pour une concentration double. La loi est-elle vérifiée&nbsp;?</li>
<li>Que devient $A$ quand on élargit la cuve&nbsp;?</li>
<li>Prenez une lumière de la même couleur que la solution. Que constatez-vous&nbsp;?</li>
</ul>
</div>
<details class="nt-d nt-rep">
<summary><span class="nt-tag"><i class="fa-solid fa-comment-dots"></i>Réponse</span><span class="nt-sum">Voir les réponses</span></summary>
<div class="nt-d-body">
<p><b>Concentration double&nbsp;:</b> l'absorbance double aussi, elle est proportionnelle à $C$.</p>
<p><b>Cuve plus large&nbsp;:</b> $A$ augmente, proportionnellement à la largeur. C'est pourquoi on utilise toujours la même cuve pour comparer des solutions.</p>
<p><b>Lumière de la couleur de la solution&nbsp;:</b> $A$ est presque nulle. La solution laisse passer les radiations qui lui donnent sa couleur&nbsp;: la mesure n'apprend presque rien.</p>
</div>
</details>

### Pourquoi se placer à $\lambda_{max}$&nbsp;? {.nt-h3}

<svg class="nt-svg nt-svg-m" viewBox="0 0 700 310" role="img" aria-label="Spectre d’un colorant bleu et droites d’étalonnage à 560, 600 et 628 nm : la pente est la plus grande à 628 nm" font-family="system-ui, sans-serif"><rect x="60" y="45" width="270" height="205" fill="#F8FAFC"/><rect x="60.0" y="253" width="4.5" height="11" fill="#730eb7"/><rect x="63.9" y="253" width="4.5" height="11" fill="#7312c1"/><rect x="67.7" y="253" width="4.5" height="11" fill="#7315ca"/><rect x="71.6" y="253" width="4.5" height="11" fill="#7318d4"/><rect x="75.4" y="253" width="4.5" height="11" fill="#6c1bdc"/><rect x="79.3" y="253" width="4.5" height="11" fill="#601ee2"/><rect x="83.1" y="253" width="4.5" height="11" fill="#5321e9"/><rect x="87.0" y="253" width="4.5" height="11" fill="#4625ef"/><rect x="90.9" y="253" width="4.5" height="11" fill="#3c2bf2"/><rect x="94.7" y="253" width="4.5" height="11" fill="#3636f2"/><rect x="98.6" y="253" width="4.5" height="11" fill="#2f40f2"/><rect x="102.4" y="253" width="4.5" height="11" fill="#294af2"/><rect x="106.3" y="253" width="4.5" height="11" fill="#2254f2"/><rect x="110.1" y="253" width="4.5" height="11" fill="#1e63f1"/><rect x="114.0" y="253" width="4.5" height="11" fill="#1d78ee"/><rect x="117.9" y="253" width="4.5" height="11" fill="#1c8cec"/><rect x="121.7" y="253" width="4.5" height="11" fill="#1ba1e9"/><rect x="125.6" y="253" width="4.5" height="11" fill="#1ab5e7"/><rect x="129.4" y="253" width="4.5" height="11" fill="#1ac1d7"/><rect x="133.3" y="253" width="4.5" height="11" fill="#1ac4ba"/><rect x="137.1" y="253" width="4.5" height="11" fill="#1ac79e"/><rect x="141.0" y="253" width="4.5" height="11" fill="#1aca81"/><rect x="144.9" y="253" width="4.5" height="11" fill="#1fcd6e"/><rect x="148.7" y="253" width="4.5" height="11" fill="#29ce63"/><rect x="152.6" y="253" width="4.5" height="11" fill="#33cf59"/><rect x="156.4" y="253" width="4.5" height="11" fill="#3dd04f"/><rect x="160.3" y="253" width="4.5" height="11" fill="#47d145"/><rect x="164.1" y="253" width="4.5" height="11" fill="#57d33d"/><rect x="168.0" y="253" width="4.5" height="11" fill="#6dd638"/><rect x="171.9" y="253" width="4.5" height="11" fill="#82d933"/><rect x="175.7" y="253" width="4.5" height="11" fill="#97dc2e"/><rect x="179.6" y="253" width="4.5" height="11" fill="#addf29"/><rect x="183.4" y="253" width="4.5" height="11" fill="#c1e026"/><rect x="187.3" y="253" width="4.5" height="11" fill="#d2df26"/><rect x="191.1" y="253" width="4.5" height="11" fill="#e4df26"/><rect x="195.0" y="253" width="4.5" height="11" fill="#f6de26"/><rect x="198.9" y="253" width="4.5" height="11" fill="#ffd625"/><rect x="202.7" y="253" width="4.5" height="11" fill="#ffc824"/><rect x="206.6" y="253" width="4.5" height="11" fill="#ffb922"/><rect x="210.4" y="253" width="4.5" height="11" fill="#ffaa21"/><rect x="214.3" y="253" width="4.5" height="11" fill="#ff9b1f"/><rect x="218.1" y="253" width="4.5" height="11" fill="#fe8d1f"/><rect x="222.0" y="253" width="4.5" height="11" fill="#fb8020"/><rect x="225.9" y="253" width="4.5" height="11" fill="#f87321"/><rect x="229.7" y="253" width="4.5" height="11" fill="#f56622"/><rect x="233.6" y="253" width="4.5" height="11" fill="#f25924"/><rect x="237.4" y="253" width="4.5" height="11" fill="#ef4c25"/><rect x="241.3" y="253" width="4.5" height="11" fill="#ec3f26"/><rect x="245.1" y="253" width="4.5" height="11" fill="#e83726"/><rect x="249.0" y="253" width="4.5" height="11" fill="#e43425"/><rect x="252.9" y="253" width="4.5" height="11" fill="#e03124"/><rect x="256.7" y="253" width="4.5" height="11" fill="#dc2e23"/><rect x="260.6" y="253" width="4.5" height="11" fill="#d72b21"/><rect x="264.4" y="253" width="4.5" height="11" fill="#d32820"/><rect x="268.3" y="253" width="4.5" height="11" fill="#cf251f"/><rect x="272.1" y="253" width="4.5" height="11" fill="#cb221e"/><rect x="276.0" y="253" width="4.5" height="11" fill="#c61f1d"/><rect x="279.9" y="253" width="4.5" height="11" fill="#c21c1c"/><rect x="283.7" y="253" width="4.5" height="11" fill="#be191b"/><rect x="287.6" y="253" width="4.5" height="11" fill="#ba161a"/><rect x="291.4" y="253" width="4.5" height="11" fill="#b51419"/><rect x="295.3" y="253" width="4.5" height="11" fill="#af1318"/><rect x="299.1" y="253" width="4.5" height="11" fill="#a91218"/><rect x="303.0" y="253" width="4.5" height="11" fill="#a31117"/><rect x="306.9" y="253" width="4.5" height="11" fill="#9d1016"/><rect x="310.7" y="253" width="4.5" height="11" fill="#970f15"/><rect x="314.6" y="253" width="4.5" height="11" fill="#910e14"/><rect x="318.4" y="253" width="4.5" height="11" fill="#8b0d14"/><rect x="322.3" y="253" width="4.5" height="11" fill="#850c13"/><rect x="326.1" y="253" width="4.5" height="11" fill="#800b12"/><path d="M98.6 250V45" stroke="#E2E8F0" stroke-width="2"/><text x="98.5714" y="286" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">450</text><path d="M175.7 250V45" stroke="#E2E8F0" stroke-width="2"/><text x="175.714" y="286" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">550</text><path d="M252.9 250V45" stroke="#E2E8F0" stroke-width="2"/><text x="252.857" y="286" font-size="18" fill="#64748B" text-anchor="middle" font-weight="600">650</text><path d="M60.0 236.6L63.9 237.1L67.7 238.3L71.6 240.5L75.4 243.1L79.3 245.4L83.1 247.2L87.0 248.4L90.9 249.1L94.7 249.5L98.6 249.7L102.4 249.8L106.3 249.8L110.1 249.8L114.0 249.8L117.9 249.7L121.7 249.3L125.6 248.7L129.4 248.1L133.3 247.7L137.1 247.2L141.0 246.5L144.9 245.6L148.7 244.5L152.6 243.1L156.4 241.3L160.3 239.3L164.1 237.0L168.0 234.7L171.9 231.9L175.7 228.4L179.6 224.3L183.4 219.3L187.3 213.4L191.1 207.1L195.0 200.9L198.9 194.7L202.7 188.4L206.6 181.7L210.4 173.1L214.3 162.0L218.1 147.2L222.0 128.0L225.9 106.3L229.7 86.5L233.6 74.0L237.4 74.0L241.3 88.2L245.1 113.0L249.0 142.3L252.9 171.0L256.7 194.9L260.6 212.5L264.4 225.3L268.3 233.7L272.1 239.0L276.0 242.4L279.9 244.7L283.7 246.0L287.6 246.8L291.4 247.3L295.3 247.7L299.1 248.0L303.0 248.2L306.9 248.5L310.7 248.8L314.6 248.9L318.4 248.9L322.3 249.1L326.1 249.3L330.0 249.5" fill="none" stroke="#0284C7" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M60 31V250H344" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="58" y="21" font-size="22" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">A</text><text x="330" y="308" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600">λ (nm)</text><path d="M183.4 45V250" stroke="#7C3AED" stroke-width="3.5" stroke-dasharray="7 6"/><path d="M214.3 45V250" stroke="#D97706" stroke-width="3.5" stroke-dasharray="7 6"/><path d="M235.9 45V250" stroke="#C2410C" stroke-width="3.5" stroke-dasharray="7 6"/><rect x="420" y="45" width="250" height="205" fill="#F8FAFC"/><path d="M420.0 250.0L670.0 220.1" fill="none" stroke="#7C3AED" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M420.0 250.0L670.0 163.6" fill="none" stroke="#D97706" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M420.0 250.0L670.0 72.3" fill="none" stroke="#C2410C" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M420 31V250H684" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="418" y="21" font-size="22" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">A</text><text x="670" y="294" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600">C</text><text x="574.667" y="121.556" font-size="17" fill="#C2410C" text-anchor="end" font-weight="800">628 nm</text><text x="636.667" y="198.833" font-size="17" fill="#D97706" text-anchor="middle" font-weight="800">600 nm</text><text x="636.667" y="246.944" font-size="17" fill="#7C3AED" text-anchor="middle" font-weight="800">560 nm</text></svg>
<p class="nt-cap">Le même colorant bleu, mesuré à trois longueurs d'onde. C'est à $\lambda_{max} = \pu{628 nm}$ que la droite est la plus pentue.</p>

<ul class="nt-facts">
<li><b>La mesure est plus <span class="imp nt-hole">sensible</span>.</b> L'absorbance est la plus grande possible&nbsp;: une petite différence de concentration se voit bien.</li>
<li><b>La mesure est plus <span class="imp nt-hole">précise</span>.</b> Au sommet, la courbe est presque plate&nbsp;: un réglage décalé de quelques nanomètres ne change presque rien. Sur un flanc, l'écart serait important.</li>
</ul>

### Quand la loi ne marche plus {.nt-h3}

<svg class="nt-svg nt-svg-s" viewBox="0 0 460 342" role="img" aria-label="Les points s’alignent aux faibles concentrations, puis passent sous la droite quand la solution est trop concentrée" font-family="system-ui, sans-serif"><rect x="60" y="45" width="370" height="255" fill="#F8FAFC"/><rect x="60" y="45" width="169" height="255" fill="#5fce83" fill-opacity=".22"/><path d="M60 300L405.6 55.2" stroke="#64748B" stroke-width="4" stroke-dasharray="9 8"/><path d="M60.0 300.0L67.2 294.9L74.4 289.9L81.6 284.8L88.8 279.8L96.0 274.7L103.2 269.7L110.4 264.7L117.6 259.6L124.8 254.6L132.0 249.7L139.2 244.7L146.4 239.7L153.6 234.8L160.8 229.9L168.0 225.0L175.2 220.1L182.4 215.3L189.6 210.6L196.8 205.8L204.0 201.1L211.2 196.5L218.4 191.9L225.6 187.4L232.8 183.0L240.0 178.7L247.2 174.5L254.4 170.3L261.6 166.3L268.8 162.4L276.0 158.6L283.2 155.0L290.4 151.5L297.6 148.2L304.8 145.0L312.0 142.1L319.2 139.2L326.4 136.6L333.6 134.1L340.8 131.8L348.0 129.7L355.2 127.8L362.4 126.0L369.6 124.3L376.8 122.9L384.0 121.5L391.2 120.3L398.4 119.2L405.6 118.3L412.8 117.4L420.0 116.6" fill="none" stroke="#e5534b" stroke-width="6" stroke-linecap="round"/><circle cx="96.0" cy="274.7" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="132.0" cy="249.7" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="168.0" cy="225.0" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="204.0" cy="201.1" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="240.0" cy="178.7" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="276.0" cy="158.6" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="312.0" cy="142.1" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="348.0" cy="129.7" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="384.0" cy="121.5" r="7" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><path d="M60 32V300H446" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="58" y="22" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">A</text><text x="436" y="328" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">C</text><text x="145" y="328" font-size="20" fill="#15803D" text-anchor="middle" font-weight="800">loi valable</text><text x="330" y="328" font-size="20" fill="#1E293B" text-anchor="middle" font-weight="600">trop concentré</text></svg>
<p class="nt-cap">Dans une solution trop concentrée, les points passent sous la droite.</p>

<p>Avec une absorbance de 3, un millième seulement de la lumière atteint le détecteur&nbsp;: la moindre lumière parasite fausse la mesure. De plus, dans une solution concentrée, les entités sont si proches qu'elles se gênent et n'absorbent plus de la même façon. La loi n'est donc valable que pour des solutions <span class="imp nt-hole">diluées</span>, dont l'absorbance reste modérée&nbsp;: souvent moins de 1,5 à 2 avec les appareils de lycée.</p>
<p>La limite dépend de l'appareil et de l'espèce. On la trouve en vérifiant que les points de mesure sont bien <b>alignés avec l'origine</b>. <a href="https://hal.science/hal-03885627/document" target="_blank" rel="noopener">Cet article</a> compare plusieurs spectrophotomètres.</p>

## Le dosage par étalonnage {.nt-h2}

### Comparer l'inconnu au connu {.nt-h3}

<p>Un pèse-lettre à ressort ne connaît pas les grammes. On y pose des masses connues, on repère à chaque fois la position de l'aiguille, et l'on obtient une graduation. N'importe quel objet peut ensuite être pesé. Avec des solutions colorées, la démarche est la même.</p>

<div class="nt-b nt-def">
<p class="nt-tag"><i class="fa-solid fa-book-open"></i>Définition</p>
<p>Un <span class="imp nt-hole">dosage par étalonnage</span> détermine la concentration d'un soluté à l'aide d'une courbe de référence, la <span class="imp nt-hole">courbe d'étalonnage</span>. Elle relie une grandeur facile à mesurer (absorbance, masse volumique, conductivité…) à la concentration.</p>
<p>La solution n'est pas transformée par la mesure&nbsp;: la méthode est généralement <b>non destructive</b>.</p>
</div>

<p>La courbe d'étalonnage n'est pas forcément une droite. Il faut seulement qu'elle <b>monte toujours</b>, ou descende toujours&nbsp;: une valeur mesurée correspond alors à une seule concentration. Une droite reste préférable, car la précision est la même sur toute la gamme.</p>

<svg class="nt-svg nt-svg-s" viewBox="0 0 460 330" role="img" aria-label="Droite d’étalonnage : de l’absorbance mesurée, on rejoint la droite, puis on descend sur l’axe des concentrations" font-family="system-ui, sans-serif"><rect x="56" y="50" width="370" height="220" fill="#F8FAFC"/><path d="M56.0 270.0L411.2 58.8" fill="none" stroke="#e5534b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M56 36V270H440" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="54" y="26" font-size="24" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">A</text><text x="426" y="318" font-size="20" fill="#1E293B" text-anchor="end" font-weight="600">C</text><path d="M56 133.6H285.4V270" fill="none" stroke="#C2410C" stroke-width="4" stroke-dasharray="9 7"/><text x="46" y="140.6" font-size="22" fill="#C2410C" text-anchor="end" font-weight="800" font-style="italic">A<tspan dy="5" font-size="15">x</tspan></text><text x="285.4" y="294" font-size="22" fill="#C2410C" text-anchor="middle" font-weight="800" font-style="italic">C<tspan dy="5" font-size="15">x</tspan></text><circle cx="56.0" cy="270.0" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="139.2" cy="220.5" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="222.5" cy="171.0" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="305.8" cy="121.5" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/><circle cx="389.0" cy="72.0" r="7.5" fill="#4fb3f0" stroke="#1E293B" stroke-width="2"/></svg>
<p class="nt-cap">On construit la droite avec les étalons, puis on la lit à l'envers&nbsp;: de l'absorbance $A_x$ vers la concentration $C_x$.</p>

### Le protocole {.nt-h3}

<ol class="nt-steps">
<li><p class="nt-step-t">Choisir la longueur d'onde</p><p>On réalise le spectre d'absorption de l'espèce à doser et on repère <span class="imp nt-hole">$\lambda_{max}$</span>.</p></li>
<li><p class="nt-step-t">Préparer la gamme étalon</p><p>À partir d'une solution mère de concentration connue de la même espèce, on prépare plusieurs solutions par <a href="../../../tspe/cours/dilution">dilution</a>.</p></li>
<li><p class="nt-step-t">Régler l'appareil</p><p>On règle le spectrophotomètre sur $\lambda_{max}$, puis on fait le <span class="imp nt-hole">blanc</span> avec le solvant.</p></li>
<li><p class="nt-step-t">Tracer la courbe d'étalonnage</p><p>On mesure l'absorbance de chaque étalon dans des cuves identiques, puis on trace $A$ en fonction de $C$.</p></li>
<li><p class="nt-step-t">Mesurer la solution inconnue</p><p>On mesure son absorbance $A_x$ dans les mêmes conditions. Si elle sort de la gamme, on <span class="imp nt-hole">dilue</span> la solution et on recommence.</p></li>
<li><p class="nt-step-t">En déduire la concentration</p><p>On lit $C_x$ sur la courbe ou, si c'est une droite qui passe par l'origine, on calcule $C_x = \dfrac{A_x}{k}$. Si l'on a dilué, on multiplie par le facteur de dilution.</p></li>
</ol>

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

<ul class="nt-facts">
<li>L'espèce doit <b>absorber dans le domaine <span class="imp nt-hole">UV-visible</span></b>. Si elle absorbe dans le visible, la solution est colorée.</li>
<li>Elle doit être <b>la <span class="imp nt-hole">seule</span> à absorber</b> à la longueur d'onde choisie. Sinon, l'absorbance mesurée additionne les contributions de plusieurs espèces.</li>
</ul>

<svg class="nt-svg nt-svg-m" viewBox="0 0 760 290" role="img" aria-label="À gauche, les spectres des deux espèces ne se recouvrent pas : le dosage est possible ; à droite, ils se recouvrent : il est impossible" font-family="system-ui, sans-serif"><rect x="46" y="50" width="300" height="170" fill="#F8FAFC"/><rect x="46.0" y="223" width="4.9" height="11" fill="#730eb7"/><rect x="50.3" y="223" width="4.9" height="11" fill="#7312c1"/><rect x="54.6" y="223" width="4.9" height="11" fill="#7315ca"/><rect x="58.9" y="223" width="4.9" height="11" fill="#7318d4"/><rect x="63.1" y="223" width="4.9" height="11" fill="#6c1bdc"/><rect x="67.4" y="223" width="4.9" height="11" fill="#601ee2"/><rect x="71.7" y="223" width="4.9" height="11" fill="#5321e9"/><rect x="76.0" y="223" width="4.9" height="11" fill="#4625ef"/><rect x="80.3" y="223" width="4.9" height="11" fill="#3c2bf2"/><rect x="84.6" y="223" width="4.9" height="11" fill="#3636f2"/><rect x="88.9" y="223" width="4.9" height="11" fill="#2f40f2"/><rect x="93.1" y="223" width="4.9" height="11" fill="#294af2"/><rect x="97.4" y="223" width="4.9" height="11" fill="#2254f2"/><rect x="101.7" y="223" width="4.9" height="11" fill="#1e63f1"/><rect x="106.0" y="223" width="4.9" height="11" fill="#1d78ee"/><rect x="110.3" y="223" width="4.9" height="11" fill="#1c8cec"/><rect x="114.6" y="223" width="4.9" height="11" fill="#1ba1e9"/><rect x="118.9" y="223" width="4.9" height="11" fill="#1ab5e7"/><rect x="123.1" y="223" width="4.9" height="11" fill="#1ac1d7"/><rect x="127.4" y="223" width="4.9" height="11" fill="#1ac4ba"/><rect x="131.7" y="223" width="4.9" height="11" fill="#1ac79e"/><rect x="136.0" y="223" width="4.9" height="11" fill="#1aca81"/><rect x="140.3" y="223" width="4.9" height="11" fill="#1fcd6e"/><rect x="144.6" y="223" width="4.9" height="11" fill="#29ce63"/><rect x="148.9" y="223" width="4.9" height="11" fill="#33cf59"/><rect x="153.1" y="223" width="4.9" height="11" fill="#3dd04f"/><rect x="157.4" y="223" width="4.9" height="11" fill="#47d145"/><rect x="161.7" y="223" width="4.9" height="11" fill="#57d33d"/><rect x="166.0" y="223" width="4.9" height="11" fill="#6dd638"/><rect x="170.3" y="223" width="4.9" height="11" fill="#82d933"/><rect x="174.6" y="223" width="4.9" height="11" fill="#97dc2e"/><rect x="178.9" y="223" width="4.9" height="11" fill="#addf29"/><rect x="183.1" y="223" width="4.9" height="11" fill="#c1e026"/><rect x="187.4" y="223" width="4.9" height="11" fill="#d2df26"/><rect x="191.7" y="223" width="4.9" height="11" fill="#e4df26"/><rect x="196.0" y="223" width="4.9" height="11" fill="#f6de26"/><rect x="200.3" y="223" width="4.9" height="11" fill="#ffd625"/><rect x="204.6" y="223" width="4.9" height="11" fill="#ffc824"/><rect x="208.9" y="223" width="4.9" height="11" fill="#ffb922"/><rect x="213.1" y="223" width="4.9" height="11" fill="#ffaa21"/><rect x="217.4" y="223" width="4.9" height="11" fill="#ff9b1f"/><rect x="221.7" y="223" width="4.9" height="11" fill="#fe8d1f"/><rect x="226.0" y="223" width="4.9" height="11" fill="#fb8020"/><rect x="230.3" y="223" width="4.9" height="11" fill="#f87321"/><rect x="234.6" y="223" width="4.9" height="11" fill="#f56622"/><rect x="238.9" y="223" width="4.9" height="11" fill="#f25924"/><rect x="243.1" y="223" width="4.9" height="11" fill="#ef4c25"/><rect x="247.4" y="223" width="4.9" height="11" fill="#ec3f26"/><rect x="251.7" y="223" width="4.9" height="11" fill="#e83726"/><rect x="256.0" y="223" width="4.9" height="11" fill="#e43425"/><rect x="260.3" y="223" width="4.9" height="11" fill="#e03124"/><rect x="264.6" y="223" width="4.9" height="11" fill="#dc2e23"/><rect x="268.9" y="223" width="4.9" height="11" fill="#d72b21"/><rect x="273.1" y="223" width="4.9" height="11" fill="#d32820"/><rect x="277.4" y="223" width="4.9" height="11" fill="#cf251f"/><rect x="281.7" y="223" width="4.9" height="11" fill="#cb221e"/><rect x="286.0" y="223" width="4.9" height="11" fill="#c61f1d"/><rect x="290.3" y="223" width="4.9" height="11" fill="#c21c1c"/><rect x="294.6" y="223" width="4.9" height="11" fill="#be191b"/><rect x="298.9" y="223" width="4.9" height="11" fill="#ba161a"/><rect x="303.1" y="223" width="4.9" height="11" fill="#b51419"/><rect x="307.4" y="223" width="4.9" height="11" fill="#af1318"/><rect x="311.7" y="223" width="4.9" height="11" fill="#a91218"/><rect x="316.0" y="223" width="4.9" height="11" fill="#a31117"/><rect x="320.3" y="223" width="4.9" height="11" fill="#9d1016"/><rect x="324.6" y="223" width="4.9" height="11" fill="#970f15"/><rect x="328.9" y="223" width="4.9" height="11" fill="#910e14"/><rect x="333.1" y="223" width="4.9" height="11" fill="#8b0d14"/><rect x="337.4" y="223" width="4.9" height="11" fill="#850c13"/><rect x="341.7" y="223" width="4.9" height="11" fill="#800b12"/><path d="M46.0 105.9L50.3 101.9L54.6 97.8L58.9 95.0L63.1 93.6L67.4 94.3L71.7 97.0L76.0 101.3L80.3 107.5L84.6 115.9L88.9 125.8L93.1 136.6L97.4 147.7L101.7 158.4L106.0 168.9L110.3 179.6L114.6 190.0L118.9 199.0L123.1 205.8L127.4 210.7L131.7 213.8L136.0 215.5L140.3 216.5L144.6 217.2L148.9 217.5L153.1 217.7L157.4 217.7L161.7 217.7L166.0 217.9L170.3 218.2L174.6 218.3L178.9 218.3L183.1 218.4L187.4 218.4L191.7 218.4L196.0 218.2L200.3 218.2L204.6 218.7L208.9 219.2L213.1 219.4L217.4 219.2L221.7 219.0L226.0 218.7L230.3 218.6L234.6 218.5L238.9 218.4L243.1 218.4L247.4 218.3L251.7 218.4L256.0 218.6L260.3 218.7L264.6 218.7L268.9 218.6L273.1 218.4L277.4 218.3L281.7 218.3L286.0 218.3L290.3 218.4L294.6 218.4L298.9 218.3L303.1 218.1L307.4 218.2L311.7 218.4L316.0 218.5L320.3 218.6L324.6 218.5L328.9 218.5L333.1 218.7L337.4 218.9L341.7 219.2L346.0 219.4" fill="none" stroke="#D97706" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M46.0 208.9L50.3 209.3L54.6 210.3L58.9 212.1L63.1 214.2L67.4 216.2L71.7 217.7L76.0 218.7L80.3 219.3L84.6 219.6L88.9 219.8L93.1 219.8L97.4 219.8L101.7 219.9L106.0 219.9L110.3 219.7L114.6 219.4L118.9 219.0L123.1 218.4L127.4 218.1L131.7 217.7L136.0 217.1L140.3 216.3L144.6 215.4L148.9 214.2L153.1 212.8L157.4 211.1L161.7 209.2L166.0 207.3L170.3 205.0L174.6 202.1L178.9 198.7L183.1 194.5L187.4 189.6L191.7 184.4L196.0 179.2L200.3 174.1L204.6 169.0L208.9 163.3L213.1 156.2L217.4 147.0L221.7 134.8L226.0 118.9L230.3 100.9L234.6 84.4L238.9 74.0L243.1 74.0L247.4 85.8L251.7 106.4L256.0 130.7L260.3 154.5L264.6 174.3L268.9 188.9L273.1 199.5L277.4 206.5L281.7 210.8L286.0 213.7L290.3 215.6L294.6 216.7L298.9 217.3L303.1 217.7L307.4 218.1L311.7 218.3L316.0 218.5L320.3 218.8L324.6 219.0L328.9 219.1L333.1 219.1L337.4 219.2L341.7 219.4L346.0 219.6" fill="none" stroke="#0284C7" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M46 36V220H360" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="44" y="26" font-size="22" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">A</text><text x="346" y="278" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600"></text><path d="M241.4 72.7V220" stroke="#1E293B" stroke-width="4" stroke-dasharray="8 7"/><text x="196" y="272" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">possible : seul le bleu absorbe</text><rect x="436" y="50" width="300" height="170" fill="#F8FAFC"/><rect x="436.0" y="223" width="4.9" height="11" fill="#730eb7"/><rect x="440.3" y="223" width="4.9" height="11" fill="#7312c1"/><rect x="444.6" y="223" width="4.9" height="11" fill="#7315ca"/><rect x="448.9" y="223" width="4.9" height="11" fill="#7318d4"/><rect x="453.1" y="223" width="4.9" height="11" fill="#6c1bdc"/><rect x="457.4" y="223" width="4.9" height="11" fill="#601ee2"/><rect x="461.7" y="223" width="4.9" height="11" fill="#5321e9"/><rect x="466.0" y="223" width="4.9" height="11" fill="#4625ef"/><rect x="470.3" y="223" width="4.9" height="11" fill="#3c2bf2"/><rect x="474.6" y="223" width="4.9" height="11" fill="#3636f2"/><rect x="478.9" y="223" width="4.9" height="11" fill="#2f40f2"/><rect x="483.1" y="223" width="4.9" height="11" fill="#294af2"/><rect x="487.4" y="223" width="4.9" height="11" fill="#2254f2"/><rect x="491.7" y="223" width="4.9" height="11" fill="#1e63f1"/><rect x="496.0" y="223" width="4.9" height="11" fill="#1d78ee"/><rect x="500.3" y="223" width="4.9" height="11" fill="#1c8cec"/><rect x="504.6" y="223" width="4.9" height="11" fill="#1ba1e9"/><rect x="508.9" y="223" width="4.9" height="11" fill="#1ab5e7"/><rect x="513.1" y="223" width="4.9" height="11" fill="#1ac1d7"/><rect x="517.4" y="223" width="4.9" height="11" fill="#1ac4ba"/><rect x="521.7" y="223" width="4.9" height="11" fill="#1ac79e"/><rect x="526.0" y="223" width="4.9" height="11" fill="#1aca81"/><rect x="530.3" y="223" width="4.9" height="11" fill="#1fcd6e"/><rect x="534.6" y="223" width="4.9" height="11" fill="#29ce63"/><rect x="538.9" y="223" width="4.9" height="11" fill="#33cf59"/><rect x="543.1" y="223" width="4.9" height="11" fill="#3dd04f"/><rect x="547.4" y="223" width="4.9" height="11" fill="#47d145"/><rect x="551.7" y="223" width="4.9" height="11" fill="#57d33d"/><rect x="556.0" y="223" width="4.9" height="11" fill="#6dd638"/><rect x="560.3" y="223" width="4.9" height="11" fill="#82d933"/><rect x="564.6" y="223" width="4.9" height="11" fill="#97dc2e"/><rect x="568.9" y="223" width="4.9" height="11" fill="#addf29"/><rect x="573.1" y="223" width="4.9" height="11" fill="#c1e026"/><rect x="577.4" y="223" width="4.9" height="11" fill="#d2df26"/><rect x="581.7" y="223" width="4.9" height="11" fill="#e4df26"/><rect x="586.0" y="223" width="4.9" height="11" fill="#f6de26"/><rect x="590.3" y="223" width="4.9" height="11" fill="#ffd625"/><rect x="594.6" y="223" width="4.9" height="11" fill="#ffc824"/><rect x="598.9" y="223" width="4.9" height="11" fill="#ffb922"/><rect x="603.1" y="223" width="4.9" height="11" fill="#ffaa21"/><rect x="607.4" y="223" width="4.9" height="11" fill="#ff9b1f"/><rect x="611.7" y="223" width="4.9" height="11" fill="#fe8d1f"/><rect x="616.0" y="223" width="4.9" height="11" fill="#fb8020"/><rect x="620.3" y="223" width="4.9" height="11" fill="#f87321"/><rect x="624.6" y="223" width="4.9" height="11" fill="#f56622"/><rect x="628.9" y="223" width="4.9" height="11" fill="#f25924"/><rect x="633.1" y="223" width="4.9" height="11" fill="#ef4c25"/><rect x="637.4" y="223" width="4.9" height="11" fill="#ec3f26"/><rect x="641.7" y="223" width="4.9" height="11" fill="#e83726"/><rect x="646.0" y="223" width="4.9" height="11" fill="#e43425"/><rect x="650.3" y="223" width="4.9" height="11" fill="#e03124"/><rect x="654.6" y="223" width="4.9" height="11" fill="#dc2e23"/><rect x="658.9" y="223" width="4.9" height="11" fill="#d72b21"/><rect x="663.1" y="223" width="4.9" height="11" fill="#d32820"/><rect x="667.4" y="223" width="4.9" height="11" fill="#cf251f"/><rect x="671.7" y="223" width="4.9" height="11" fill="#cb221e"/><rect x="676.0" y="223" width="4.9" height="11" fill="#c61f1d"/><rect x="680.3" y="223" width="4.9" height="11" fill="#c21c1c"/><rect x="684.6" y="223" width="4.9" height="11" fill="#be191b"/><rect x="688.9" y="223" width="4.9" height="11" fill="#ba161a"/><rect x="693.1" y="223" width="4.9" height="11" fill="#b51419"/><rect x="697.4" y="223" width="4.9" height="11" fill="#af1318"/><rect x="701.7" y="223" width="4.9" height="11" fill="#a91218"/><rect x="706.0" y="223" width="4.9" height="11" fill="#a31117"/><rect x="710.3" y="223" width="4.9" height="11" fill="#9d1016"/><rect x="714.6" y="223" width="4.9" height="11" fill="#970f15"/><rect x="718.9" y="223" width="4.9" height="11" fill="#910e14"/><rect x="723.1" y="223" width="4.9" height="11" fill="#8b0d14"/><rect x="727.4" y="223" width="4.9" height="11" fill="#850c13"/><rect x="731.7" y="223" width="4.9" height="11" fill="#800b12"/><path d="M436.0 218.2L440.3 217.6L444.6 216.4L448.9 215.2L453.1 214.1L457.4 213.6L461.7 213.4L466.0 213.3L470.3 213.1L474.6 212.9L478.9 212.6L483.1 212.5L487.4 212.5L491.7 212.6L496.0 212.5L500.3 212.0L504.6 211.3L508.9 210.4L513.1 209.1L517.4 207.5L521.7 205.9L526.0 204.0L530.3 201.7L534.6 198.7L538.9 195.2L543.1 191.2L547.4 186.4L551.7 181.1L556.0 175.7L560.3 169.9L564.6 163.4L568.9 156.7L573.1 150.2L577.4 143.4L581.7 136.2L586.0 128.8L590.3 121.4L594.6 113.9L598.9 106.5L603.1 99.5L607.4 93.8L611.7 90.7L616.0 90.6L620.3 93.8L624.6 100.5L628.9 110.4L633.1 122.5L637.4 136.2L641.7 150.3L646.0 163.5L650.3 175.6L654.6 185.9L658.9 194.2L663.1 200.8L667.4 205.9L671.7 209.5L676.0 212.2L680.3 214.0L684.6 215.4L688.9 216.3L693.1 216.9L697.4 217.1L701.7 217.3L706.0 217.5L710.3 217.8L714.6 218.0L718.9 218.2L723.1 218.4L727.4 218.6L731.7 218.8L736.0 219.0" fill="none" stroke="#7C3AED" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M436.0 208.9L440.3 209.3L444.6 210.3L448.9 212.1L453.1 214.2L457.4 216.2L461.7 217.7L466.0 218.7L470.3 219.3L474.6 219.6L478.9 219.8L483.1 219.8L487.4 219.8L491.7 219.9L496.0 219.9L500.3 219.7L504.6 219.4L508.9 219.0L513.1 218.4L517.4 218.1L521.7 217.7L526.0 217.1L530.3 216.3L534.6 215.4L538.9 214.2L543.1 212.8L547.4 211.1L551.7 209.2L556.0 207.3L560.3 205.0L564.6 202.1L568.9 198.7L573.1 194.5L577.4 189.6L581.7 184.4L586.0 179.2L590.3 174.1L594.6 169.0L598.9 163.3L603.1 156.2L607.4 147.0L611.7 134.8L616.0 118.9L620.3 100.9L624.6 84.4L628.9 74.0L633.1 74.0L637.4 85.8L641.7 106.4L646.0 130.7L650.3 154.5L654.6 174.3L658.9 188.9L663.1 199.5L667.4 206.5L671.7 210.8L676.0 213.7L680.3 215.6L684.6 216.7L688.9 217.3L693.1 217.7L697.4 218.1L701.7 218.3L706.0 218.5L710.3 218.8L714.6 219.0L718.9 219.1L723.1 219.1L727.4 219.2L731.7 219.4L736.0 219.6" fill="none" stroke="#0284C7" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M436 36V220H750" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="434" y="26" font-size="22" fill="#1E293B" text-anchor="middle" font-weight="800" font-style="italic">A</text><text x="736" y="278" font-size="18" fill="#1E293B" text-anchor="end" font-weight="600"></text><path d="M631.4 72.7V220" stroke="#1E293B" stroke-width="4" stroke-dasharray="8 7"/><text x="586" y="272" font-size="19" fill="#1E293B" text-anchor="middle" font-weight="600">impossible : les deux absorbent</text></svg>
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
    if ('IntersectionObserver' in window) { new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && want) { kick(); } }).observe(el); }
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
  function Prediction(root, avant, question, choix, bon, quand) {   /* « prédire avant d'observer » : boutons de choix, puis bilan après l'observation */
    var d = document.createElement('div'), P = { choix: -1 }; d.className = 'nt-predi';
    d.innerHTML = '<p><i class="fa-solid fa-lightbulb"></i>&nbsp; Avant d\u2019observer, faites une prédiction&nbsp;: ' + question + '</p><div class="nt-btns"></div>';
    var bx = d.querySelector('.nt-btns');
    choix.forEach(function (c, i) { var b = document.createElement('button'); b.type = 'button'; b.className = 'nt-btn'; b.textContent = c; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { if (P.choix >= 0) { return; } P.choix = i; $$(bx, 'button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); x.disabled = x !== b; }); d.classList.add('fait'); if (quand) { quand(i); } }); bx.appendChild(b); });   /* une seule prédiction, définitive */
    avant.parentNode.insertBefore(d, avant);
    P.el = d;
    var res = document.createElement('div'); res.className = 'nt-predi-res'; res.hidden = true; var m = root.querySelector('.nt-msg'); m.parentNode.insertBefore(res, m.nextSibling);   /* verdict, séparé de l'explication et placé dessous */
    P.montrer = function () { if (P.choix < 0 || P.vu) { return; } P.vu = true; var ok = P.choix === bon; res.className = 'nt-predi-res ' + (ok ? 'ok' : 'ko'); res.innerHTML = '<i class="fa-solid fa-' + (ok ? 'circle-check' : 'circle-xmark') + '"></i><div><b>' + (ok ? 'Prédiction confirmée&nbsp;!' : 'Prédiction infirmée') + '</b><span>Vous aviez prédit&nbsp;: «&nbsp;' + choix[P.choix] + '&nbsp;»' + (ok ? '' : '. La bonne réponse&nbsp;: «&nbsp;' + choix[bon] + '&nbsp;».') + '</span></div>'; res.hidden = false; };
    P.cacher = function () {};   /* le verdict, une fois donné, reste affiché */
    P.bilan = function () { if (P.choix < 0) { return ''; } return P.choix === bon ? '<b>Votre prédiction («&nbsp;' + choix[P.choix] + '&nbsp;») était juste&nbsp;!</b>' : '<b>Vous aviez prédit «&nbsp;' + choix[P.choix] + '&nbsp;»</b>&nbsp;: ce n\u2019est pas ce qu\u2019on observe.'; };
    return P;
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
    ctx.save(); ctx.fillStyle = col; ctx.fillRect(x - w / 2, yb - h * 0.84, w, h * 0.84); ctx.strokeStyle = '#64748B'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w / 2, yb - h); ctx.lineTo(x - w / 2, yb); ctx.lineTo(x + w / 2, yb); ctx.lineTo(x + w / 2, yb - h); ctx.stroke(); ctx.restore();
  }
  function axes(ctx, x, y, w, h) { ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x, y - h - 8); ctx.lineTo(x, y); ctx.lineTo(x + w + 8, y); ctx.stroke(); ctx.restore(); txt(ctx, 'A', x, y - h - 18, { size: 15, italic: true, serif: true }); }
  function trait(ctx, x1, y1, x2, y2, col, e, d) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = e || 1; if (d) { ctx.setLineDash(d); } ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); }
  function fond(o) { o.ctx.clearRect(0, 0, o.W, o.H); o.ctx.fillStyle = '#F8FAFC'; o.ctx.fillRect(0, 0, o.W, o.H); }

  /* =================== 1. Grains de lumière à travers une cuve =================== */
  (function () {
    var root = document.getElementById('lab-cuve'); if (!root) { return; }
    var inL = $(root, '[data-in="l"]'), inC = $(root, '[data-in="c"]'), msg = $(root, '.nt-msg'), cnv, G = [], F = [], att = 0, envoi = 0, passe = 0, B = [];
    for (var i = 0; i < 120; i++) { B.push([(0.5 + i * 0.7548777) % 1, (0.5 + i * 0.5698403) % 1]); }   /* entités colorées, régulièrement dispersées */
    var P = Prediction(root, $(root, 'canvas'), 'une cuve de 1 cm laisse passer la moitié de la lumière. Et une cuve de 2 cm&nbsp;?', ['plus rien ne passe', 'il en passe un quart', 'il en passe toujours la moitié'], 1);
    function A() { return 0.1 * inC.value * inL.value; }
    function geo(o) { var cm = Math.min(120, o.W * 0.17), l = cm * inL.value; return { cm: cm, l: l, x: o.W * 0.42 - l / 2 + 10, y: 40, h: o.H - 80, fin: o.W - 12 }; }
    function draw(o) {
      var ctx = o.ctx, g = geo(o), n, i; fond(o);
      ctx.fillStyle = teinte('ery', 0.35 * inC.value); ctx.fillRect(g.x, g.y + 12, g.l, g.h - 12);
      n = Math.round(inC.value * inL.value * 6); ctx.fillStyle = 'rgba(190,24,93,0.55)'; for (i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(g.x + 6 + B[i][0] * (g.l - 12), g.y + 20 + B[i][1] * (g.h - 28), 3.2, 0, 7); ctx.fill(); }
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(g.x, g.y - 4); ctx.lineTo(g.x, g.y + g.h); ctx.lineTo(g.x + g.l, g.y + g.h); ctx.lineTo(g.x + g.l, g.y - 4); ctx.stroke();
      arrow(ctx, g.x, g.y + g.h + 14, g.x + g.l, g.y + g.h + 14, SLATE, true); txt(ctx, fmt(+inL.value, 1) + ' cm', g.x + g.l / 2, g.y + g.h + 28, { size: 13, col: SLATE });
      F.forEach(function (f) { ctx.globalAlpha = Math.max(0, 1 - f[2] / 0.35); ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f[0], f[1], 3 + 22 * f[2], 0, 7); ctx.stroke(); }); ctx.globalAlpha = 1;
      ctx.fillStyle = '#16A34A'; G.forEach(function (p) { ctx.beginPath(); ctx.arc(p.x, p.y, 3.4, 0, 7); ctx.fill(); });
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
      if (l >= 2) { P.montrer(); } draw(cnv);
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
      ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.beginPath(); for (p = 400; p <= 750; p += 2.5) { ctx.lineTo(X(p), Y(c * absorb(cle, p))); } ctx.stroke();
      axes(ctx, x, y, w, h); for (p = 400; p <= 750; p += 50) { if (!pt || p % 100 === 0) { txt(ctx, String(p), X(p), y + 13, { size: 11, col: SLATE }); } } txt(ctx, 'λ (nm)', x + w, y - 12, { size: 12, col: SLATE, align: 'right' });
      txt(ctx, 'lumière envoyée', x, y + 35, { size: 12, col: SLATE, align: 'left' }); txt(ctx, 'lumière transmise', x, y + 79, { size: 12, col: SLATE, align: 'left' });
      trait(ctx, X(l), y - h, X(l), y, '#C2410C', 2, [6, 5]); trait(ctx, X(l), y + 45, X(l), y + 67, '#fff', 2.5); trait(ctx, X(l), y + 89, X(l), y + 111, '#fff', 2.5); ctx.fillStyle = '#C2410C'; ctx.beginPath(); ctx.arc(X(l), Y(c * absorb(cle, l)), 5.5, 0, 7); ctx.fill();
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
      for (i = 0; i < 12; i++) { var a = -Math.PI / 2 + (i - 0.5) * Math.PI / 6, r = i === k || i === j ? g.r + 9 : g.r; ctx.fillStyle = CC[i][2]; ctx.globalAlpha = i === k || i === j ? 1 : 0.5; ctx.beginPath(); ctx.arc(g.x, g.y, r, a, a + Math.PI / 6); ctx.arc(g.x, g.y, g.r * 0.6, a + Math.PI / 6, a, true); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); }
      var p = P(g.r * 0.54, k), q = P(g.r * 0.54, j); vec(ctx, p[0], p[1], q[0], q[1], INK, 2.5, 13);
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
    return '<svg viewBox="0 0 345 162" role="img" aria-label="Spectre d’absorption, maximum à ' + pics.map(function (p) { return p[0]; }).join(' et ') + ' nm" style="display:block;width:100%;max-width:400px;margin:0.5em auto"><path d="' + d + '" fill="none" stroke="#1E293B" stroke-width="3"/><path d="M20 12V130H336" fill="none" stroke="#1E293B" stroke-width="2"/><text x="8" y="22" font-size="15" font-style="italic" text-anchor="middle">A</text>' + b + '</svg>';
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

  /* =================== 5. Laboratoire virtuel : dosage =================== */
  (function () {
    var root = document.getElementById('lab-dosage'); if (!root) { return; }
    var inX = $(root, '[data-in="x"]'), msg = $(root, '.nt-msg'), ver = $(root, '.nt-verdict'), inp = $(root, '#dos-x'), l = 500, E = [], ax = null, dil = 1, C = 0, cnv, bG = $(root, '[data-act="gamme"]'), bI = $(root, '[data-act="inc"]'), bD = $(root, '[data-act="dil"]');
    function k(l) { return 0.13 * absorb('bri', l) / absorb('bri', 630); }
    function mesure(c) { var a = k(l) * c, r = 0.006 * (Math.random() + Math.random() - 1); return Math.max(0, -Math.log10(Math.pow(10, -a) + 0.004) + Math.log10(1.004) + r); }   /* lumière parasite : saturation aux fortes absorbances */
    function pente() { var a = 0, b = 0; E.forEach(function (e) { a += e[0] * e[1]; b += e[0] * e[0]; }); return b ? a / b : 0; }
    function draw(o) {
      var ctx = o.ctx, W = o.W, pt = W < 560, x = 44, w = W - x - 22, y = o.H - 40, h = y - 100, i, X = function (c) { return x + w * c / 10; }, Y = function (a) { return y - h * a / 2.5; }, p = pente(); fond(o);
      for (i = 1; i <= 5; i++) { cuve(ctx, x + w * (0.16 * i - 0.08), 62, pt ? 24 : 34, 50, teinte('bri', 0.32 * i)); }
      cuve(ctx, x + w * 0.94, 62, pt ? 24 : 34, 50, teinte('bri', 0.16 * C / dil)); 
      txt(ctx, 'gamme étalon', x + w * 0.4, 76, { size: 12, col: SLATE }); txt(ctx, 'boisson', x + w * 0.94, 76, { size: 12, col: '#C2410C' });
      ctx.fillStyle = '#fff'; ctx.fillRect(x, y - h, w, h); for (i = 1; i <= 5; i++) { trait(ctx, x, Y(i / 2), x + w, Y(i / 2), GRID); txt(ctx, fmt(i / 2, 1), x - 7, Y(i / 2), { align: 'right', col: SLATE }); } for (i = 0; i <= 10; i += 2) { trait(ctx, X(i), y, X(i), y - h, GRID); txt(ctx, String(i), X(i), y + 13, { col: SLATE }); }
      if (p) { trait(ctx, x, y, X(10), Y(10 * p), '#E5534B', 2.5); }
      E.forEach(function (e) { ctx.fillStyle = '#0284C7'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(e[0]), Y(e[1]), 5.5, 0, 7); ctx.fill(); ctx.stroke(); });
      if (ax !== null) { trait(ctx, x, Y(ax), x + w, Y(ax), '#C2410C', 2, [7, 5]); pill(ctx, 'boisson' + (dil > 1 ? ' diluée' : '') + ' : A = ' + fmt(ax, 2), x + 10, Y(ax) - 14, { size: 12, col: '#C2410C', align: 'left' }); }
      if (p) { var u = +inX.value; trait(ctx, X(u), y, X(u), Y(u * p), INK, 1.6, [4, 4]); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(X(u), Y(u * p), 4.5, 0, 7); ctx.fill(); }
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

  /* =================== 6. Entraînement : calculs =================== */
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

  /* =================== 7. Quiz final =================== */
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
