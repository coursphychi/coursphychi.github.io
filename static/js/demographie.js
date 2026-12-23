/* Page « Modèles démographiques » (TES) : population mondiale, taux de croissance et population par continent.
   Bibliothèque : Chart.js (chargée dans la page). Style : static/css/premiere-accueil.css (cadre .demo-graphe). */
(function () {
  'use strict';
  // milieu d’année, en millions. Avant 1950 : HYDE et Gapminder, par Our World in Data. Depuis 1950 : ONU, World Population Prospects 2024 (scénario médian après 2023).
  var ANC = [-10000,4,-9000,6,-8000,7,-7000,10,-6000,13,-5000,19,-4000,29,-3000,44,-2000,73,-1000,110,0,232,100,237,200,241,300,228,400,242,500,253,600,271,700,278,800,286,900,311,1000,323,1100,398,1200,445,1300,456,1400,442,1500,503,1600,516,1700,591.7,1710,613.2,1720,642.7,1730,664.7,1740,695.3,1750,753.3,1760,788.3,1770,828,1780,900.9,1790,942.3,1800,983.1,1801,986.5,1802,989.9,1803,993.3,1804,996.8,1805,1000.3,1806,1003.9,1807,1007.5,1808,1011.1,1809,1014.8,1810,1020.2,1811,1025.6,1812,1031.6,1813,1038.3,1814,1045.2,1815,1052.3,1816,1059.6,1817,1067,1818,1074.6,1819,1082.1,1820,1089.5,1821,1096.5,1822,1103.4,1823,1110.6,1824,1117.9,1825,1125.3,1826,1132.9,1827,1140.5,1828,1148.3,1829,1155.6,1830,1162.5,1831,1168.9,1832,1174.8,1833,1180.2,1834,1185.7,1835,1191.2,1836,1196.8,1837,1202.5,1838,1208.2,1839,1213.9,1840,1219.6,1841,1225.3,1842,1230.9,1843,1236.6,1844,1242.3,1845,1248,1846,1253.9,1847,1259.9,1848,1265.9,1849,1271.1,1850,1275.6,1851,1278.8,1852,1281.2,1853,1282.8,1854,1284.5,1855,1286.4,1856,1288.3,1857,1290.4,1858,1292.6,1859,1295.1,1860,1298,1861,1301.3,1862,1304.9,1863,1308.8,1864,1312.9,1865,1317,1866,1321.1,1867,1325.4,1868,1329.7,1869,1334.7,1870,1340.2,1871,1346.2,1872,1352.9,1873,1360.2,1874,1367.5,1875,1374.9,1876,1382.5,1877,1390,1878,1397.7,1879,1405.8,1880,1414.6,1881,1423.9,1882,1433.9,1883,1444.4,1884,1455,1885,1465.9,1886,1476.8,1887,1487.9,1888,1499.1,1889,1510.1,1890,1520.9,1891,1531.4,1892,1541.7,1893,1551.8,1894,1561.9,1895,1572.3,1896,1582.7,1897,1593.3,1898,1604,1899,1615.3,1900,1627.3,1901,1639.9,1902,1653.2,1903,1667.1,1904,1681.2,1905,1695.4,1906,1709.9,1907,1724.6,1908,1739.4,1909,1753.7,1910,1767.4,1911,1780.4,1912,1792.9,1913,1804.8,1914,1816.9,1915,1829.1,1916,1841.4,1917,1853.8,1918,1866.8,1919,1880.6,1920,1895.4,1921,1910.9,1922,1927.2,1923,1944.2,1924,1961.5,1925,1979,1926,1996.8,1927,2014.8,1928,2033.2,1929,2052.1,1930,2071.8,1931,2092.2,1932,2113.2,1933,2134.9,1934,2156.9,1935,2179.1,1936,2201.8,1937,2224.7,1938,2248.1,1939,2270.7,1940,2292,1941,2312.1,1942,2331.1,1943,2349,1944,2366.9,1945,2384.7,1946,2402.3,1947,2421.3,1948,2441.9,1949,2467.9];
  var ONU = [2493,2537,2584,2634,2686,2740,2795,2853,2911,2966,3015,3065,3123,3193,3264,3335,3404,3473,3545,3619,3695,3770,3845,3921,3996,4071,4144,4218,4292,4369,4448,4529,4613,4697,4782,4869,4958,5050,5142,5234,5328,5419,5506,5592,5676,5759,5842,5925,6007,6089,6172,6255,6338,6420,6503,6587,6671,6757,6844,6933,7022,7111,7201,7292,7382,7470,7559,7646,7730,7811,7887,7954,8021,8092,8162,8232,8301,8369,8437,8503,8569,8634,8698,8761,8824,8885,8946,9005,9064,9121,9177,9232,9286,9339,9390,9440,9488,9535,9580,9623,9664,9704,9742,9779,9813,9846,9878,9908,9936,9963,9989,10014,10037,10060,10081,10102,10121,10140,10157,10174,10189,10204,10217,10229,10240,10250,10259,10267,10274,10279,10283,10286,10288,10289,10289,10288,10287,10284,10281,10277,10272,10266,10259,10252,10244,10235,10226,10216,10204,10193,10180]; // 1950 à 2100
  var BAS = [8222,8285,8346,8406,8465,8523,8580,8636,8689,8742,8794,8844,8894,8944,8991,9037,9082,9123,9164,9204,9244,9283,9319,9352,9386,9416,9443,9468,9492,9512,9529,9548,9567,9583,9598,9612,9625,9634,9642,9647,9649,9652,9658,9658,9658,9657,9651,9648,9642,9633,9622,9612,9602,9592,9581,9568,9554,9542,9524,9503,9488,9469,9448,9426,9398,9372,9346,9317,9286,9254,9224,9192,9156,9122,9087,9047], HAUT = [8240,8316,8391,8466,8540,8613,8686,8759,8830,8901,8971,9040,9109,9178,9245,9310,9374,9436,9497,9558,9618,9674,9732,9789,9846,9900,9952,10004,10054,10104,10153,10200,10242,10283,10324,10364,10402,10441,10481,10518,10550,10582,10616,10651,10686,10721,10755,10786,10815,10849,10882,10910,10939,10965,10993,11022,11048,11074,11099,11119,11136,11156,11176,11196,11222,11249,11274,11300,11317,11329,11343,11364,11393,11420,11432,11438]; // intervalle de prévision à 95 %, 2025 à 2100
  // 1500, 1600, 1700, 1750, 1800, 1850, 1900, puis chaque année de 1950 à 2100
  var CONT = [
    ["Asie", '#b69cff', [282,350,411,502,635,809,947,1368,1395,1424,1456,1489,1524,1559,1595,1632,1665,1692,1719,1754,1800,1848,1895,1941,1987,2035,2086,2138,2188,2238,2290,2340,2389,2437,2485,2533,2581,2632,2685,2739,2795,2850,2907,2966,3026,3087,3148,3210,3269,3326,3381,3435,3488,3541,3593,3645,3697,3748,3799,3848,3897,3945,3994,4043,4092,4140,4190,4240,4289,4340,4389,4437,4483,4528,4572,4614,4652,4688,4718,4748,4778,4807,4835,4863,4891,4918,4944,4969,4994,5017,5040,5062,5083,5103,5122,5141,5158,5175,5190,5205,5218,5230,5242,5252,5261,5269,5275,5280,5284,5287,5288,5288,5287,5285,5282,5278,5273,5267,5260,5253,5245,5236,5227,5217,5207,5196,5184,5173,5160,5147,5134,5119,5105,5089,5073,5057,5040,5022,5004,4986,4967,4948,4928,4908,4888,4868,4847,4826,4806,4785,4764,4743,4721,4700,4678,4657,4635,4613]],
    ["Afrique", '#5cc8ff', [86,114,106,106,107,111,133,228,233,238,243,248,254,259,265,271,277,284,291,298,305,313,321,329,338,347,356,366,375,385,396,407,418,430,443,456,469,483,498,513,528,544,560,576,593,609,626,644,661,679,697,715,733,751,770,790,810,831,852,873,896,919,943,967,992,1018,1045,1072,1100,1129,1159,1189,1220,1251,1283,1315,1348,1381,1414,1447,1481,1515,1550,1585,1620,1656,1691,1727,1763,1800,1836,1873,1910,1947,1984,2021,2058,2096,2133,2170,2208,2245,2282,2319,2356,2393,2430,2467,2503,2539,2576,2611,2647,2682,2718,2752,2787,2822,2856,2889,2923,2956,2988,3020,3052,3084,3115,3145,3175,3205,3234,3263,3291,3319,3346,3373,3399,3425,3450,3474,3498,3521,3544,3566,3588,3609,3629,3649,3668,3687,3705,3722,3739,3755,3770,3786,3800,3814]],
    ["Europe", '#38f0c4', [168,170,178,190,203,276,408,549,554,559,564,570,575,581,587,594,600,606,612,618,624,629,634,639,644,649,653,657,661,666,670,674,677,681,684,687,691,694,698,700,703,706,709,712,715,718,721,724,726,728,728,729,729,729,729,729,728,728,728,729,730,731,732,733,734,736,737,738,739,740,741,743,744,746,747,749,750,750,749,747,746,745,744,743,742,741,740,738,737,735,734,732,731,729,727,726,724,722,720,719,717,715,713,711,709,707,705,703,701,698,696,693,690,688,685,682,679,676,673,670,668,665,662,659,656,654,651,649,646,644,641,639,637,635,633,630,628,626,625,623,621,619,617,615,614,612,610,609,607,605,604,602,601,599,597,596,594,592]],
    ["Amérique latine", '#ffd166', [40,20,10,16,24,38,74,168,172,177,181,186,191,197,202,208,213,219,225,232,238,245,251,258,265,272,279,286,293,300,307,315,322,329,337,345,353,360,368,376,384,393,401,409,417,425,434,442,450,458,466,474,482,490,498,506,514,521,529,536,543,549,556,563,569,576,583,589,595,602,608,614,620,626,632,637,642,647,650,654,659,663,668,672,676,680,684,688,691,695,698,701,704,707,710,712,715,717,719,721,723,724,726,727,728,729,730,730,730,731,731,731,730,730,730,729,728,727,726,725,724,722,721,719,717,715,713,711,709,706,704,701,699,696,693,690,687,684,681,678,675,671,668,665,661,658,654,650,647,643,639,636,632,628,625,621,617,613]],
    ["Amérique du Nord", '#ff6fb5', [6,3,2,2,7,26,82,168,171,173,176,179,182,185,188,191,195,198,202,205,209,212,215,218,221,224,226,229,232,235,238,240,242,245,247,249,252,255,257,260,263,265,268,270,273,275,278,281,285,288,292,295,298,301,304,307,310,312,316,319,322,325,328,332,335,339,342,345,349,352,356,359,362,366,369,372,376,378,379,380,383,385,388,390,392,394,396,397,399,401,403,405,406,408,410,411,413,414,416,417,419,420,421,422,423,425,426,427,428,429,430,430,431,432,433,434,435,436,437,438,439,440,441,443,444,445,446,447,448,449,451,452,453,454,455,456,457,458,459,460,460,461,462,463,464,465,466,466,467,468,469,470,471,472,473,473,474,475]],
    ["Océanie", '#ffb36b', [null,null,null,2,2,2,6,13,13,13,14,14,14,14,15,15,16,16,16,17,17,17,18,18,18,19,19,19,20,20,21,21,22,22,22,22,23,23,23,24,24,24,25,25,26,26,26,27,27,28,28,29,29,30,30,30,31,31,32,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,44,44,45,45,46,46,47,47,48,48,49,49,50,50,50,51,51,52,52,53,53,54,54,54,55,55,56,56,56,57,57,58,58,58,59,59,60,60,60,61,61,61,62,62,62,63,63,63,64,64,64,65,65,65,66,66,66,67,67,67,67,68,68,68,69,69,69,69,70,70,70,70,71,71,71,71,72,72,72,72,73,73]]
  ];
  var AC = [1500, 1600, 1700, 1750, 1800, 1850, 1900], i;
  for (i = 0; i <= 150; i++) AC.push(1950 + i);

  /* séries du graphique mondial : observé (jusqu'à 2023), projeté, intervalle, taux annuel */
  var OBS = [], PROJ = [], INF = [], SUP = [], TOUT = [], TAUX = [], TAUXP = [];
  for (i = 0; i < ANC.length; i += 2) TOUT.push({ x: ANC[i], y: ANC[i + 1] / 1000 });
  ONU.forEach(function (v, k) { TOUT.push({ x: 1950 + k, y: v / 1000 }); });
  TOUT.forEach(function (p) { if (p.x <= 2024) OBS.push(p); if (p.x >= 2024) PROJ.push(p); });
  INF.push({ x: 2024, y: ONU[74] / 1000 }); SUP.push(INF[0]);
  BAS.forEach(function (v, k) { INF.push({ x: 2025 + k, y: v / 1000 }); SUP.push({ x: 2025 + k, y: HAUT[k] / 1000 }); });
  for (i = 1; i < TOUT.length; i++) { // taux annuel moyen : d'une année à la suivante, mais sur dix ans avant 1950 (données trop imprécises)
    var a = TOUT[i - 1], b = TOUT[i]; if (a.x < 1700) continue; if (a.x >= 1800 && b.x < 1810) continue; if (a.x >= 1809 && b.x <= 1950) a = TOUT[i - 10];
    var q = { x: (a.x + b.x) / 2, y: (Math.pow(b.y / a.y, 1 / (b.x - a.x)) - 1) * 100 }; if (q.x < 2024) TAUX.push(q); if (q.x > 2023) TAUXP.push(q);
  }
  /* jalons : première année où chaque milliard est atteint */
  var JAL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (m) { var p = TOUT.find(function (t) { return t.y >= m; }); return { x: p.x, y: p.y, t: m + ' Md', a: p.x }; });
  JAL[0].a = 1804; JAL[1].a = 1927;
  var MAX = PROJ.reduce(function (m, p) { return p.y >= m.y ? p : m; });

  function fr(v, d) { return v.toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d }).replace('-', '−'); }
  function annee(x) { x = Math.floor(x); return Math.abs(x) < 10000 ? String(x).replace('-', '−') : fr(x, 0); }
  function pop(y) { return y < 1 ? fr(y * 1000, y < .1 ? 1 : 0) + ' millions d’habitants' : fr(y, 2) + ' milliards d’habitants'; }
  var MUT = '#a9b2d6', GR = 'rgba(255,255,255,.09)';
  function axes(ny, x0, x1, o) {
    return {
      x: { type: 'linear', min: x0, max: x1, grid: { color: GR }, ticks: { color: MUT, maxTicksLimit: 9, maxRotation: 0, callback: function (v) { return annee(v); } } },
      y: Object.assign({ type: 'linear', beginAtZero: true, grid: { color: GR }, ticks: { color: MUT, maxTicksLimit: 8, callback: function (v) { return fr(v, v % 1 ? 1 : 0); } }, title: { display: window.innerWidth > 600, text: ny, color: MUT }, afterFit: function (s) { s.width = window.innerWidth > 600 ? 62 : 38; } }, o || {})
    };
  }
  function start() {
    var c1 = document.getElementById('graphe-monde'), c2 = document.getElementById('graphe-taux'), c3 = document.getElementById('graphe-continents');
    if (!window.Chart || !c1 || !c2 || !c3) return;
    Chart.defaults.font.family = "'Outfit', sans-serif"; Chart.defaults.font.size = 14; Chart.defaults.color = '#e6eaff'; Chart.defaults.animation.duration = 700;
    var tel = window.innerWidth < 600, bulle = { backgroundColor: 'rgba(10,14,44,.95)', borderColor: 'rgba(255,255,255,.2)', borderWidth: 1, padding: 10, displayColors: false };
    function titre(t) { return { display: true, text: t, color: '#ffffff', font: { size: tel ? 14 : 17, weight: '600' }, padding: { bottom: 14 } }; }
    function an(l) { var x = l[0].raw.a || l[0].parsed.x; return (x < 1700 ? 'Vers ' : '') + annee(x) + (x >= 2024 ? ' (projection)' : x < 1950 ? ' (estimation)' : ''); }

    /* jalons, maximum prévu et légende directement sur la courbe */
    var jalons = { id: 'jalons', afterDatasetsDraw: function (ch) {
      var g = ch.ctx, X = ch.scales.x, Y = ch.scales.y, z = ch.chartArea, dern = -99, yd = 0; g.save(); g.beginPath(); g.rect(z.left, z.top - 24, z.right - z.left + 4, z.bottom - z.top + 24); g.clip();
      JAL.forEach(function (j) {
        if (j.x < X.min || (X.min < 1700 && j.y > 1.5 && j.x < 2020) || (X.min < 1950 && j.y > 9)) return; var x = X.getPixelForValue(j.x), y = Y.getPixelForValue(j.y), c = j.x > 2024 ? '#d9c8ff' : '#ffffff';
        g.fillStyle = c; g.beginPath(); g.arc(x, y, tel ? 3 : 4.5, 0, 7); g.fill(); if (tel && j.y % 1 > .5) return; if (tel && Math.round(j.y) % 2) return;
        g.font = '600 ' + (tel ? 11 : 13) + "px 'Outfit', sans-serif"; g.textAlign = 'right'; var w = g.measureText(j.t).width, l = w + (tel ? 12 : 58); if (x - l < dern && Math.abs(y - yd) < 18) return; dern = x; yd = y;
        g.fillText(j.t, x - 9, y - 4); if (!tel) { g.font = "400 12px 'Outfit', sans-serif"; g.fillStyle = MUT; g.fillText(j.a, x - 17 - w, y - 4); }
      });
      if (X.max > 2084) { var mx = X.getPixelForValue(MAX.x), my = Y.getPixelForValue(MAX.y); g.fillStyle = '#ffd166'; g.beginPath(); g.arc(mx, my, 5.5, 0, 7); g.fill(); g.textAlign = 'right'; g.font = '600 ' + (tel ? 11 : 13) + "px 'Outfit', sans-serif"; var tm = 'maximum ' + MAX.x + ' : ' + fr(MAX.y, 1) + ' Md'; g.fillText(tm, Math.min(z.right, mx + g.measureText(tm).width / 2), Y.getPixelForValue(SUP[MAX.x - 2024].y) - 10); }
      g.restore();
    } };
    /* repères sur la courbe du taux */
    var reperes = { id: 'reperes', afterDatasetsDraw: function (ch) {
      var g = ch.ctx, X = ch.scales.x, Y = ch.scales.y; g.save(); g.textAlign = 'center'; g.font = '600 ' + (tel ? 11 : 13) + "px 'Outfit', sans-serif";
      [[1963, 2.31, '1963 : maximum', '#ffd166', -10, 1700], [1960, 1.6, 'famine en Chine', '#ff9db0', 20, 1950], [2084, 0, 'croissance nulle', '#d9c8ff', -30, 1700]].forEach(function (r) {
        if (X.min < r[5] || r[0] > X.max) return; var p = TAUX.concat(TAUXP).reduce(function (m, t) { return Math.abs(t.x - r[0] - .5) < Math.abs(m.x - r[0] - .5) ? t : m; }), x = X.getPixelForValue(p.x), y = Y.getPixelForValue(p.y);
        g.fillStyle = r[3]; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); g.textAlign = r[0] > 2050 ? 'right' : 'center'; g.fillText(r[2], r[0] > 2050 ? x + 20 : Math.max(x, X.left + g.measureText(r[2]).width / 2 + 6), y + r[4]);
      }); g.restore();
    } };
    function serie(d, c, o) { return Object.assign({ data: d, borderColor: c, backgroundColor: c, borderWidth: 3, pointRadius: 0, pointHoverRadius: 6, pointHitRadius: 12 }, o || {}); }
    var monde = new Chart(c1, {
      type: 'line', plugins: [jalons],
      data: { datasets: [
        serie(OBS, '#5cc8ff', { backgroundColor: 'rgba(92,200,255,.2)', fill: 'origin' }), serie(PROJ, '#b69cff', { backgroundColor: 'rgba(182,156,255,.13)', fill: 'origin', borderDash: [7, 5] }),
        serie(INF, 'transparent', { borderWidth: 0, pointHoverRadius: 0, pointHitRadius: 0, fill: false }), serie(SUP, 'transparent', { borderWidth: 0, pointHoverRadius: 0, pointHitRadius: 0, fill: '-1', backgroundColor: 'rgba(182,156,255,.32)' })
      ] },
      options: { aspectRatio: tel ? 1 : 1.75, layout: { padding: { top: 4, right: 8 } }, interaction: { mode: 'nearest', axis: 'x', intersect: false }, scales: axes('milliards d’habitants', 1700, 2100, { max: 12 }),
        plugins: { title: titre('La population mondiale'), legend: { display: false }, tooltip: Object.assign({ filter: function (i, k) { return i.datasetIndex < 2 && k === 0; }, callbacks: { title: an, label: function (i) {
          var x = i.parsed.x, L = [pop(i.parsed.y)], k = TOUT.findIndex(function (p) { return p.x === x; }); if (k > 0 && x >= 1710) L.push('croissance : ' + fr((Math.pow(TOUT[k].y / TOUT[k - 1].y, 1 / (x - TOUT[k - 1].x)) - 1) * 100, 2) + ' % par an');
          if (x > 2024) L.push('entre ' + fr(INF[x - 2024].y, 1) + ' et ' + fr(SUP[x - 2024].y, 1) + ' milliards (à 95 %)'); return L; } } }, bulle) } }
    });
    var taux = new Chart(c2, {
      type: 'line', plugins: [reperes], data: { datasets: [serie(TAUX, '#ff6fb5', { backgroundColor: 'rgba(255,111,181,.16)', fill: 'origin', borderWidth: 2.5 }), serie(TAUXP, '#ff6fb5', { borderDash: [6, 5], borderWidth: 2.5 })] },
      options: { aspectRatio: tel ? 1.6 : 3.3, layout: { padding: { right: 8 } }, interaction: { mode: 'nearest', axis: 'x', intersect: false }, scales: axes('% par an', 1700, 2100, { min: -.4, max: 2.8, ticks: { color: MUT, stepSize: 1, callback: function (v) { return v % 1 ? '' : fr(v, 0) + ' %'; } } }),
        plugins: { title: titre('Son taux de croissance annuel'), legend: { display: false }, tooltip: Object.assign({ filter: function (i, k) { return k === 0; }, callbacks: { title: an, label: function (i) { return fr(i.parsed.y, 2) + ' % par an'; } } }, bulle) } }
    });
    var src = document.getElementById('demo-taux');
    document.querySelectorAll('[data-demo]').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[data-demo]').forEach(function (q) { q.classList.toggle('on', q === b); q.setAttribute('aria-pressed', q === b); });
        var x0 = +b.getAttribute('data-demo'); monde.options.scales.x.min = x0; monde.update(); src.hidden = x0 < 1700; taux.options.scales.x.min = Math.max(1700, x0); taux.update();
      });
    });
    var log = document.getElementById('demo-log'); log.addEventListener('click', function () {
      var on = !log.classList.contains('on'), y = monde.options.scales.y; log.classList.toggle('on', on); log.setAttribute('aria-pressed', on);
      y.type = on ? 'logarithmic' : 'linear'; y.min = on ? .003 : 0; y.max = on ? 20 : 12; y.beginAtZero = !on; y.ticks.callback = on ? function (v) { return /^1/.test(String(v / Math.pow(10, Math.floor(Math.log10(v) + 1e-9)))) ? (v < 1 ? fr(v, v < .1 ? v < .01 ? 3 : 2 : 1) : fr(v, 0)) : ''; } : function (v) { return fr(v, v % 1 ? 1 : 0); };
      monde.update();
    });
    new Chart(c3, {
      type: 'line',
      data: { datasets: CONT.map(function (c) { return serie(c[2].map(function (v, k) { return { x: AC[k], y: v == null ? null : v / 1000 }; }), c[1], { label: c[0], pointHitRadius: 4, segment: { borderDash: function (s) { return s.p0.parsed.x >= 2024 ? [6, 5] : undefined; } } }); }) },
      options: { aspectRatio: tel ? .95 : 1.75, layout: { padding: { right: 8 } }, interaction: { mode: 'index', intersect: false }, scales: axes('milliards d’habitants', 1500, 2100),
        plugins: { title: titre('Population par continent'), legend: { position: 'bottom', labels: { usePointStyle: true, pointStyle: 'circle', boxHeight: 7, padding: 14 } }, tooltip: Object.assign({}, bulle, { displayColors: true, itemSort: function (p, q) { return q.parsed.y - p.parsed.y; }, callbacks: { title: an, label: function (i) { return ' ' + i.dataset.label + ' : ' + fr(i.parsed.y * 1000, 0) + ' millions'; } } }) } }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
