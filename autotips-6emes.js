/* Auto'Tips 6èmes : noms, générateurs de questions et séries.
   Nécessite autotips.js (chargé avant). Pour ajouter une série : la déclarer dans SERIES (numéros d'Auto'Tips) ;
   elle devient disponible dès que tous ses Auto'Tips ont un générateur dans GEN. */
(function () {
  'use strict';
  var AT = (typeof window !== 'undefined' && window.AutoTips) || require('./autotips.js');
  var O = AT.outils, rnd = O.rnd, pick = O.pick, shuffle = O.shuffle, fr = O.fr, frStr = O.frStr, deplacer = O.deplacer,
    frac = O.frac, unique4 = O.unique4, vNum = O.vNum, vFrac = O.vFrac, vOuiNon = O.vOuiNon, vOrdre = O.vOrdre,
    vMots = O.vMots, vTexte = O.vTexte, NBSP = O.NBSP;

  /* nombre décimal tiré au hasard : entier, 1 ou 2 décimales (chaîne avec point) */
  function decimal6() {
    var k = rnd(0, 2);
    return k === 0 ? String(rnd(2, 99)) : deplacer(String(k === 1 ? rnd(11, 999) : rnd(101, 999)), -k);
  }
  function nonMultipleDe10(a, b) { var n; do { n = rnd(a, b); } while (n % 10 === 0); return n; }

  /* 1 – Tables de multiplication */
  function gen1() {
    return unique4(function (i) {
      var a = rnd(2, 9), b = rnd(2, 9), c = a * b;
      if (i < 2) return { q: 'Calcule ' + a + ' \u00d7 ' + b + '.', a: a + ' \u00d7 ' + b + ' = ' + c, v: vNum(c) };
      if (i === 2) return { q: 'Complète : ' + a + ' \u00d7 \u2026 = ' + c, a: a + ' \u00d7 ' + b + ' = ' + c, v: vNum(b) };
      return { q: 'Complète : \u2026 \u00d7 ' + b + ' = ' + c, a: a + ' \u00d7 ' + b + ' = ' + c, v: vNum(a) };
    });
  }

  /* 2 – Relations entre 1 ; 1/10 ; 1/100 et 1/1000 */
  function gen2() {
    var noms = ['unité', 'dixième', 'centième', 'millième'], f = [1, 10, 100, 1000], paires = [];
    for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) paires.push([i, j]);
    return shuffle(paires).slice(0, 4).map(function (p) {
      var r = f[p[1]] / f[p[0]];
      return { q: 'Combien y a-t-il de ' + noms[p[1]] + 's dans 1 ' + noms[p[0]] + ' ?', a: '1 ' + noms[p[0]] + ' = ' + fr(r) + ' ' + noms[p[1]] + 's', v: vNum(r) };
    });
  }

  /* 3 – Fractions décimales */
  function gen3() {
    var oui = pick([[3, 10], [7, 10], [9, 10], [1, 100], [13, 100], [47, 100], [5, 1000], [23, 1000]]);
    var non = pick([[1, 3], [2, 3], [5, 7], [4, 9], [3, 11], [1, 6], [2, 7], [5, 12]]);
    var noms = ['dixième', 'centième', 'millième'], den = [10, 100, 1000], max = [9, 99, 999];
    var ks = shuffle([0, 1, 2]).slice(0, 2);
    var out = [
      { q: 'La fraction ' + frac(oui[0], oui[1]) + ' est-elle une fraction décimale ? (Oui ou non)', a: 'Oui : son dénominateur est ' + oui[1] + '.', v: vOuiNon(true) },
      { q: 'La fraction ' + frac(non[0], non[1]) + ' est-elle une fraction décimale ? (Oui ou non)', a: 'Non : son dénominateur (' + non[1] + ') n\u2019est ni 10, ni 100, ni 1 000.', v: vOuiNon(false) }
    ];
    ks.forEach(function (k) {
      var n = rnd(1, max[k]);
      out.push({ q: 'Écris \u00ab ' + n + ' ' + noms[k] + (n > 1 ? 's' : '') + ' \u00bb sous la forme d\u2019une fraction décimale.', a: frac(n, den[k]), v: vFrac(n, den[k], true) });
    });
    return shuffle(out);
  }

  /* 4 – Fractions décimales <-> écriture décimale */
  function gen4() {
    var d = pick([10, 100, 1000]), p = Math.round(Math.log(d) / Math.LN10);
    var n1 = nonMultipleDe10(d === 10 ? 11 : d + 1, d === 10 ? 99 : d * 9);
    var dec1 = deplacer(String(n1), -p);
    var a = rnd(0, 9), b = rnd(1, 9), c = rnd(1, 9), dec2 = a + '.' + b + c;
    var k1 = nonMultipleDe10(11, 99), k2 = nonMultipleDe10(101, 999);
    return shuffle([
      { q: 'Écris ' + frac(n1, d) + ' en écriture décimale.', a: frac(n1, d) + ' = ' + frStr(dec1), v: vNum(Number(dec1)) },
      { q: 'Écris ' + (a ? a + ' + ' : '') + frac(b, 10) + ' + ' + frac(c, 100) + ' en écriture décimale.', a: frStr(dec2), v: vNum(Number(dec2)) },
      { q: 'Écris ' + frStr(deplacer(String(k1), -1)) + ' sous la forme d\u2019une fraction décimale.', a: frac(k1, 10), v: vFrac(k1, 10, true) },
      { q: 'Écris ' + frStr(deplacer(String(k2), -2)) + ' sous la forme d\u2019une fraction décimale.', a: frac(k2, 100), v: vFrac(k2, 100, true) }
    ]);
  }

  /* 5 et 6 – Multiplier / diviser un nombre décimal par 1, 10, 100 ou 1 000 */
  function calcul10(multiplier) {
    return shuffle([1, 10, 100, 1000]).map(function (m) {
      var v = decimal6(), p = Math.round(Math.log(m) / Math.LN10), res = deplacer(v, multiplier ? p : -p);
      return {
        q: 'Calcule ' + frStr(v) + (multiplier ? ' \u00d7 ' : ' \u00f7 ') + frStr(String(m)) + '.',
        a: frStr(v) + (multiplier ? ' \u00d7 ' : ' \u00f7 ') + frStr(String(m)) + ' = ' + frStr(res), v: vNum(Number(res))
      };
    });
  }
  function gen5() { return calcul10(true); }
  function gen6() { return calcul10(false); }

  /* 8 – Relations entre fractions usuelles */
  function gen8() {
    var vide = '\u2026';
    var pool = [
      { q: 'Complète : ' + frac(1, 2) + ' = ' + frac(vide, 4), a: frac(1, 2) + ' = ' + frac(2, 4), r: 2 },
      { q: 'Complète : ' + frac(1, 2) + ' = ' + frac(vide, 10), a: frac(1, 2) + ' = ' + frac(5, 10), r: 5 },
      { q: 'Complète : ' + frac(1, 4) + ' = ' + frac(vide, 8), a: frac(1, 4) + ' = ' + frac(2, 8), r: 2 },
      { q: 'Complète : ' + frac(3, 4) + ' = ' + frac(vide, 8), a: frac(3, 4) + ' = ' + frac(6, 8), r: 6 },
      { q: 'Complète : ' + frac(1, 5) + ' = ' + frac(vide, 10), a: frac(1, 5) + ' = ' + frac(2, 10), r: 2 },
      { q: 'Complète : ' + frac(2, 4) + ' = ' + frac(1, vide), a: frac(2, 4) + ' = ' + frac(1, 2), r: 2 },
      { q: 'Complète : ' + frac(2, 10) + ' = ' + frac(1, vide), a: frac(2, 10) + ' = ' + frac(1, 5), r: 5 },
      { q: 'Combien y a-t-il de quarts dans 1 ?', a: '4 quarts, car 1 = ' + frac(4, 4), r: 4 },
      { q: 'Combien y a-t-il de demis dans 1 ?', a: '2 demis, car 1 = ' + frac(2, 2), r: 2 }
    ];
    return shuffle(pool).slice(0, 4).map(function (x) { return { q: x.q, a: x.a, v: vNum(x.r) }; });
  }

  /* 9 – Fractions usuelles */
  var USUELLES = [[1, 2, '0,5'], [1, 4, '0,25'], [3, 4, '0,75'], [1, 5, '0,2'], [2, 5, '0,4'], [3, 5, '0,6'], [4, 5, '0,8'], [1, 10, '0,1'], [3, 10, '0,3']];
  var MOTS_FRACTION = [['la moitié', 1, 2], ['le tiers', 1, 3], ['le quart', 1, 4], ['le cinquième', 1, 5], ['le dixième', 1, 10], ['les trois quarts', 3, 4]];
  function gen9() {
    var us = shuffle(USUELLES), m = pick(MOTS_FRACTION);
    function versDecimal(u) {
      return { q: 'Écris ' + frac(u[0], u[1]) + ' en écriture décimale.', a: frac(u[0], u[1]) + ' = ' + u[2], v: vNum(Number(u[2].replace(',', '.'))) };
    }
    return shuffle([
      versDecimal(us[0]), versDecimal(us[1]),
      { q: 'Écris ' + us[2][2] + ' sous la forme d\u2019une fraction (la plus simple possible).', a: us[2][2] + ' = ' + frac(us[2][0], us[2][1]), v: vFrac(us[2][0], us[2][1], true) },
      { q: 'Quelle fraction représente \u00ab ' + m[0] + ' \u00bb d\u2019un tout ?', a: m[0] + ' = ' + frac(m[1], m[2]), v: vFrac(m[1], m[2], true) }
    ]);
  }

  /* 10 – Multiples et diviseurs */
  function gen10() {
    var oui = pick([[36, 9], [42, 7], [56, 8], [63, 9], [35, 5], [54, 6], [48, 6]]);
    var non = pick([[45, 6], [27, 4], [30, 7], [64, 9], [50, 8], [38, 5]]);
    var multipleQuestion = Math.random() < 0.5;
    function ouiNon(p, estOui, phrase) {
      return {
        q: phrase ? p[1] + ' est-il un diviseur de ' + p[0] + ' ? (Oui ou non)' : 'Le nombre ' + p[0] + ' est-il un multiple de ' + p[1] + ' ? (Oui ou non)',
        a: estOui ? 'Oui : ' + p[0] + ' = ' + p[1] + ' \u00d7 ' + (p[0] / p[1]) + '.' : 'Non : ' + p[0] + ' \u00f7 ' + p[1] + ' n\u2019est pas un nombre entier.',
        v: vOuiNon(estOui)
      };
    }
    var k = pick([4, 6, 7, 8, 9]), n = rnd(20, 60), plusPetit = (Math.floor(n / k) + 1) * k;
    var N = pick([12, 18, 20, 24, 28, 30, 36]), div = [];
    for (var i = 1; i <= N; i++) if (N % i === 0) div.push(i);
    return shuffle([
      ouiNon(multipleQuestion ? oui : non, multipleQuestion, false),
      ouiNon(multipleQuestion ? non : oui, !multipleQuestion, true),
      { q: 'Quel est le plus petit multiple de ' + k + ' supérieur à ' + n + ' ?', a: String(plusPetit), v: vNum(plusPetit) },
      { q: 'Donne tous les diviseurs de ' + N + ' (dans l\u2019ordre croissant).', a: div.join(' ; '), v: vOrdre(div) }
    ]);
  }

  /* 11 – Fraction d'une quantité */
  function gen11() {
    return unique4(function (i) {
      if (i < 2) {
        var m = pick([['la moitié', 2], ['le tiers', 3], ['le quart', 4], ['le cinquième', 5], ['le dixième', 10]]), k = rnd(2, 12), N = m[1] * k;
        return { q: 'Calcule ' + m[0] + ' de ' + fr(N) + '.', a: m[0] + ' de ' + fr(N) + ' = ' + fr(k), v: vNum(k) };
      }
      var d = pick([3, 4, 5, 10]), n, k2 = rnd(2, 10);
      do { n = rnd(2, d - 1); } while (O.gcd(n, d) !== 1);
      return { q: 'Calcule ' + frac(n, d) + ' de ' + fr(d * k2) + '.', a: frac(n, d) + ' de ' + fr(d * k2) + ' = ' + fr(n * k2), v: vNum(n * k2) };
    });
  }

  /* 18 – Aire de 1 cm², 1 dm², 1 m² */
  function gen18() {
    var u = shuffle([['cm', 'cm\u00b2'], ['dm', 'dm\u00b2'], ['m', 'm\u00b2']]);
    function direct(x) { return { q: 'Un carré a un côté de 1 ' + x[0] + '. Donne son aire (avec l\u2019unité).', a: '1 ' + x[1], v: vNum(1, x[1], true) }; }
    function inverse(x) { return { q: 'Un carré a pour aire 1 ' + x[1] + '. Quelle est la longueur de son côté ? (avec l\u2019unité)', a: '1 ' + x[0], v: vNum(1, x[0], true) }; }
    return shuffle([direct(u[0]), direct(u[1]), inverse(u[2]), inverse(u[0])]);
  }

  /* 20 – Relations entre deux unités successives d'aire */
  function gen20() {
    var U = ['km\u00b2', 'hm\u00b2', 'dam\u00b2', 'm\u00b2', 'dm\u00b2', 'cm\u00b2', 'mm\u00b2'];
    return unique4(function () {
      var i = rnd(0, 6), j = i === 0 ? 1 : i === 6 ? 5 : i + pick([-1, 1]);
      var v = String(j > i ? rnd(1, 50) : rnd(1, 20) * 100), res = deplacer(v, 2 * (j - i));
      return { q: 'Convertis ' + frStr(v) + NBSP + U[i] + ' en ' + U[j] + '.', a: frStr(v) + NBSP + U[i] + ' = ' + frStr(res) + NBSP + U[j], v: vNum(Number(res), U[j]) };
    });
  }

  /* 23 – Unités de durée : on réutilise les conversions s, min, h, jour des 3èmes */
  function gen23() { return O.questionsDuree(); }

  /* 24 – Jours d'une année, années d'un siècle et d'un millénaire */
  function gen24() {
    var an1 = pick([2012, 2016, 2020, 2024, 2028, 2032]), an2 = pick([2019, 2021, 2022, 2023, 2025, 2026]);
    return shuffle([
      { q: 'Combien de jours y a-t-il dans une année non bissextile ?', a: '365 jours.', v: vNum(365) },
      { q: 'Combien de jours y a-t-il dans une année bissextile ?', a: '366 jours.', v: vNum(366) },
      { q: 'Combien d\u2019années y a-t-il dans un siècle ?', a: '100 ans.', v: vNum(100) },
      { q: 'Combien d\u2019années y a-t-il dans un millénaire ?', a: '1 000 ans.', v: vNum(1000) },
      { q: 'L\u2019année ' + an1 + ' est-elle bissextile ? (Oui ou non)', a: 'Oui : ' + an1 + ' est un multiple de 4.', v: vOuiNon(true) },
      { q: 'L\u2019année ' + an2 + ' est-elle bissextile ? (Oui ou non)', a: 'Non : ' + an2 + ' n\u2019est pas un multiple de 4.', v: vOuiNon(false) }
    ]).slice(0, 4);
  }

  /* 25 – Fractions d'heure usuelles */
  function gen25() {
    var t = shuffle([[30, 1, 2], [15, 1, 4], [45, 3, 4], [20, 1, 3], [40, 2, 3], [10, 1, 6]]);
    function enFraction(x) { return { q: 'Quelle fraction d\u2019heure représentent ' + x[0] + ' minutes ?', a: x[0] + ' min = ' + frac(x[1], x[2]) + ' h', v: vFrac(x[1], x[2], true) }; }
    function enMinutes(x) { return { q: 'Combien de minutes représentent ' + frac(x[1], x[2]) + ' d\u2019heure ?', a: frac(x[1], x[2]) + ' h = ' + x[0] + ' min', v: vNum(x[0], 'min') }; }
    return shuffle([enFraction(t[0]), enFraction(t[1]), enMinutes(t[2]), enMinutes(t[3])]);
  }

  /* 26 – Lexique et codage géométriques */
  var LETTRES = [['A', 'B'], ['M', 'N'], ['R', 'S'], ['E', 'F'], ['K', 'L'], ['X', 'Y']];
  var VOC_PERP = ['perpendiculaire', 'parallele'];
  function gen26() {
    var l = shuffle(LETTRES), X = l[0][0], Y = l[0][1], P = l[1][0], Q = l[1][1], R = l[2][0], S = l[2][1];
    var notations = [
      { q: 'Comment note-t-on le segment d\u2019extrémités ' + X + ' et ' + Y + ' ?', a: '[' + X + Y + ']', v: vTexte(['[' + X + Y + ']', '[' + Y + X + ']']) },
      { q: 'Comment note-t-on la droite qui passe par les points ' + P + ' et ' + Q + ' ?', a: '(' + P + Q + ')', v: vTexte(['(' + P + Q + ')', '(' + Q + P + ')']) },
      { q: 'Comment note-t-on la demi-droite d\u2019origine ' + R + ' qui passe par ' + S + ' ?', a: '[' + R + S + ')', v: vTexte(['[' + R + S + ')']) }
    ];
    var lexique = [
      { q: 'Comment appelle-t-on le point qui partage un segment en deux segments de même longueur ?', a: 'Le milieu du segment.', v: vMots([['milieu']], []) },
      { q: 'Que signifie un petit carré dessiné dans un angle ?', a: 'C\u2019est un angle droit.', v: vMots([['droit']], []) },
      { q: 'Comment appelle-t-on deux droites qui se coupent en formant un angle droit ?', a: 'Des droites perpendiculaires.', v: vMots([['perpendiculaire']], VOC_PERP) },
      { q: 'Comment appelle-t-on deux droites qui ne se coupent jamais ?', a: 'Des droites parallèles.', v: vMots([['parallele']], VOC_PERP) },
      { q: 'Deux segments qui ont le même codage ont la même\u2026 (un mot)', a: 'Longueur.', v: vMots([['longueur']], []) },
      { q: 'Comment appelle-t-on le point où se rejoignent deux côtés d\u2019un polygone ?', a: 'Un sommet.', v: vMots([['sommet']], []) }
    ];
    return shuffle(shuffle(notations).slice(0, 2).concat(shuffle(lexique).slice(0, 2)));
  }

  /* 27 – Reconnaître un carré, un rectangle, un triangle */
  var VOC_FIGURES = ['triangle', 'carre', 'rectangle', 'losange', 'cercle'];
  function gen27() {
    var pool = [
      { q: 'Comment s\u2019appelle une figure qui a 3 côtés ?', a: 'Un triangle.', v: vMots([['triangle']], VOC_FIGURES) },
      { q: 'Comment s\u2019appelle une figure qui a 4 côtés de même longueur et 4 angles droits ?', a: 'Un carré.', v: vMots([['carre']], VOC_FIGURES) },
      { q: 'Comment s\u2019appelle une figure qui a 4 angles droits et dont les côtés opposés ont la même longueur, mais pas tous les côtés ?', a: 'Un rectangle.', v: vMots([['rectangle']], VOC_FIGURES) },
      { q: 'Un carré est-il un rectangle particulier ? (Oui ou non)', a: 'Oui : un carré a 4 angles droits et ses côtés opposés ont la même longueur.', v: vOuiNon(true) },
      { q: 'Un rectangle a-t-il toujours ses 4 côtés de même longueur ? (Oui ou non)', a: 'Non : seuls les côtés opposés ont la même longueur (sauf pour un carré).', v: vOuiNon(false) },
      { q: 'Combien de côtés a un triangle ?', a: '3', v: vNum(3) },
      { q: 'Combien d\u2019angles droits a un rectangle ?', a: '4', v: vNum(4) }
    ];
    return shuffle(pool).slice(0, 4);
  }

  /* 29 – Identifier des solides */
  var VOC_SOLIDES = ['cube', 'pave', 'parallelepipede', 'cylindre', 'cone', 'pyramide', 'sphere', 'boule', 'prisme'];
  function gen29() {
    var noms = shuffle([
      { q: 'Quel solide a 6 faces carrées toutes identiques ?', a: 'Un cube.', v: vMots([['cube']], VOC_SOLIDES) },
      { q: 'Quel solide a 6 faces rectangulaires ?', a: 'Un pavé droit.', v: vMots([['pave'], ['parallelepipede']], VOC_SOLIDES) },
      { q: 'Quel solide a deux bases qui sont des disques et une face latérale courbe ?', a: 'Un cylindre.', v: vMots([['cylindre']], VOC_SOLIDES) },
      { q: 'Quel solide a une base qui est un disque et un seul sommet ?', a: 'Un cône.', v: vMots([['cone']], VOC_SOLIDES) },
      { q: 'Quel solide a une base polygonale et des faces latérales triangulaires qui se rejoignent en un sommet ?', a: 'Une pyramide.', v: vMots([['pyramide']], VOC_SOLIDES) },
      { q: 'Comment s\u2019appelle le solide parfaitement rond comme un ballon ?', a: 'Une boule (sa surface est une sphère).', v: vMots([['boule'], ['sphere']], VOC_SOLIDES.filter(function (w) { return w !== 'boule' && w !== 'sphere'; })) }
    ]).slice(0, 3);
    var nombres = pick([
      { q: 'Combien de faces a un cube ?', a: '6', v: vNum(6) },
      { q: 'Combien d\u2019arêtes a un cube ?', a: '12', v: vNum(12) },
      { q: 'Combien de sommets a un pavé droit ?', a: '8', v: vNum(8) },
      { q: 'Combien de faces a un pavé droit ?', a: '6', v: vNum(6) }
    ]);
    return shuffle(noms.concat([nombres]));
  }

  /* 31 – Relations multiplicatives simples */
  var VOC_REL = ['double', 'triple', 'quadruple', 'moitie', 'tiers', 'quart'];
  function gen31() {
    var rel = [
      { mot: 'double', det: 'le', grand: 'a', f: 2 }, { mot: 'triple', det: 'le', grand: 'a', f: 3 }, { mot: 'quadruple', det: 'le', grand: 'a', f: 4 },
      { mot: 'moitié', det: 'la', grand: 'b', f: 2 }, { mot: 'tiers', det: 'le', grand: 'b', f: 3 }, { mot: 'quart', det: 'le', grand: 'b', f: 4 }
    ];
    return shuffle(rel).slice(0, 4).map(function (r) {
      var petit = r.f === 2 && r.grand === 'b' ? rnd(2, 10) : rnd(2, 12), grand = petit * r.f;
      var x = r.grand === 'a' ? grand : petit, y = r.grand === 'a' ? petit : grand;
      var motSansAccent = r.mot.replace('é', 'e');
      return { q: x + ' est ' + r.det + ' \u2026 de ' + y + '.', a: x + ' est ' + r.det + ' ' + r.mot + ' de ' + y + '.', v: vMots([[motSansAccent]], VOC_REL) };
    });
  }

  /* 32 – « 4 fois plus grand », « 5 fois moins »… */
  function gen32() {
    var gens = shuffle([['Léa', 'elle'], ['Tom', 'il'], ['Inès', 'elle'], ['Hugo', 'il'], ['Jade', 'elle'], ['Noé', 'il']]);
    var objets = shuffle(['billes', 'bonbons', 'timbres', 'cartes']);
    function facteur() { return pick([2, 3, 4, 5, 10]); }
    var k1 = facteur(), k2 = facteur(), k3 = facteur(), k4 = facteur(), x1 = rnd(2, 12), x2 = rnd(2, 12);
    var L1 = rnd(2, 12), L2 = rnd(2, 12);
    function combien(g, objet) { return 'Combien en a-t-' + g[1] + ' ? (nombre de ' + objet + ')'; }
    return shuffle([
      { q: gens[0][0] + ' a ' + x1 + ' ' + objets[0] + '. ' + gens[1][0] + ' en a ' + k1 + ' fois plus. ' + combien(gens[1], objets[0]), a: x1 + ' \u00d7 ' + k1 + ' = ' + (x1 * k1), v: vNum(x1 * k1) },
      { q: gens[2][0] + ' a ' + (x2 * k2) + ' ' + objets[1] + '. ' + gens[3][0] + ' en a ' + k2 + ' fois moins. ' + combien(gens[3], objets[1]), a: (x2 * k2) + ' \u00f7 ' + k2 + ' = ' + x2, v: vNum(x2) },
      { q: 'Le segment [AB] mesure ' + L1 + ' cm. Le segment [CD] est ' + k3 + ' fois plus grand. Combien mesure [CD] ?', a: L1 + ' \u00d7 ' + k3 + ' = ' + (L1 * k3) + ' cm', v: vNum(L1 * k3, 'cm') },
      { q: 'Le segment [EF] mesure ' + (L2 * k4) + ' cm. Le segment [GH] est ' + k4 + ' fois plus petit. Combien mesure [GH] ?', a: (L2 * k4) + ' \u00f7 ' + k4 + ' = ' + L2 + ' cm', v: vNum(L2, 'cm') }
    ]);
  }

  /* 7 – Reconnaître une fraction sur des représentations variées (figures dessinées en SVG) */
  var CLAIR = '#F2E5E4', FONCE = '#C29F9D', TRAIT = '#231C1B';
  function svg(w, h, contenu) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" style="display:block;max-width:100%;height:auto;margin-top:8px" role="img" aria-label="Figure à observer">' + contenu + '</svg>';
  }
  /* d cases dont n sont choisies au hasard : tableau de booléens */
  function choix(d, n) {
    var idx = shuffle(Array.apply(null, { length: d }).map(function (x, i) { return i; })).slice(0, n), t = [];
    for (var i = 0; i < d; i++) t.push(idx.indexOf(i) >= 0);
    return t;
  }
  function style7(rempli) { return ' fill="' + (rempli ? FONCE : CLAIR) + '" stroke="' + TRAIT + '" stroke-width="2" stroke-linejoin="round"'; }
  function svgDisque(d, n) {
    var c = 75, R = 70, ch = choix(d, n), s = '';
    for (var i = 0; i < d; i++) {
      var a0 = -Math.PI / 2 + i * 2 * Math.PI / d, a1 = a0 + 2 * Math.PI / d;
      s += '<path d="M' + c + ' ' + c + ' L' + (c + R * Math.cos(a0)).toFixed(2) + ' ' + (c + R * Math.sin(a0)).toFixed(2) +
        ' A' + R + ' ' + R + ' 0 0 1 ' + (c + R * Math.cos(a1)).toFixed(2) + ' ' + (c + R * Math.sin(a1)).toFixed(2) + ' Z"' + style7(ch[i]) + '/>';
    }
    return svg(150, 150, s);
  }
  function svgBarre(d, n) {
    var ch = choix(d, n), w = 240 / d, s = '';
    for (var i = 0; i < d; i++) s += '<rect x="' + (2 + i * w).toFixed(2) + '" y="2" width="' + w.toFixed(2) + '" height="56"' + style7(ch[i]) + '/>';
    return svg(244, 60, s);
  }
  function svgGrille(lignes, colonnes, n) {
    var ch = choix(lignes * colonnes, n), s = '';
    for (var i = 0; i < lignes * colonnes; i++) {
      s += '<rect x="' + (2 + (i % colonnes) * 36) + '" y="' + (2 + Math.floor(i / colonnes) * 36) + '" width="36" height="36"' + style7(ch[i]) + '/>';
    }
    return svg(colonnes * 36 + 4, lignes * 36 + 4, s);
  }
  function svgDroite(d, L, n) {
    var x0 = 20, unite = 260 / L, s = '<line x1="10" y1="40" x2="296" y2="40" stroke="' + TRAIT + '" stroke-width="2"/>';
    for (var i = 0; i <= d * L; i++) {
      var x = (x0 + i * unite / d).toFixed(2), grand = i % d === 0;
      s += '<line x1="' + x + '" y1="' + (grand ? 30 : 34) + '" x2="' + x + '" y2="' + (grand ? 50 : 46) + '" stroke="' + TRAIT + '" stroke-width="2"/>';
      if (grand) s += '<text x="' + x + '" y="68" text-anchor="middle" font-size="14" fill="' + TRAIT + '">' + (i / d) + '</text>';
    }
    var px = (x0 + n * unite / d).toFixed(2);
    s += '<circle cx="' + px + '" cy="40" r="5" fill="' + TRAIT + '"/><text x="' + px + '" y="22" text-anchor="middle" font-size="15" font-weight="bold" fill="' + TRAIT + '">A</text>';
    return svg(310, 76, s);
  }
  function gen7() {
    var d1 = pick([3, 4, 5, 6, 8, 10]), n1 = rnd(1, d1 - 1);
    var d2 = pick([3, 4, 5, 6, 8, 10]), n2 = rnd(1, d2 - 1);
    var dims = pick([[2, 3], [2, 4], [3, 3], [2, 5], [3, 4]]), t3 = dims[0] * dims[1], n3 = rnd(1, t3 - 1);
    var d4 = pick([2, 3, 4, 5, 6, 8, 10]), L = pick([1, 2]), n4;
    do { n4 = rnd(1, d4 * L - 1); } while (n4 % d4 === 0);
    return shuffle([
      { q: 'Quelle fraction du disque est coloriée ?' + svgDisque(d1, n1), a: n1 + (n1 > 1 ? ' parts coloriées' : ' part coloriée') + ' sur ' + d1 + ' parts égales : ' + frac(n1, d1), v: vFrac(n1, d1) },
      { q: 'Quelle fraction du rectangle est coloriée ?' + svgBarre(d2, n2), a: n2 + (n2 > 1 ? ' parts coloriées' : ' part coloriée') + ' sur ' + d2 + ' parts égales : ' + frac(n2, d2), v: vFrac(n2, d2) },
      { q: 'Quelle fraction de la figure est coloriée ?' + svgGrille(dims[0], dims[1], n3), a: n3 + (n3 > 1 ? ' cases coloriées' : ' case coloriée') + ' sur ' + t3 + ' : ' + frac(n3, t3), v: vFrac(n3, t3) },
      { q: 'Quelle fraction repère le point A sur cette droite graduée ?' + svgDroite(d4, L, n4), a: 'Une unité est partagée en ' + d4 + ' : le point A est à ' + frac(n4, d4), v: vFrac(n4, d4) }
    ]);
  }

  /* 12 – Préfixes (kilo à milli) et relations entre le mètre et ses multiples / sous-multiples */
  var VOC_PREFIXES = ['kilo', 'hecto', 'deca', 'deci', 'centi', 'milli'];
  function gen12() {
    var nombres = [['1 km', 'm', 1000], ['1 hm', 'm', 100], ['1 dam', 'm', 10], ['1 m', 'dm', 10], ['1 m', 'cm', 100], ['1 m', 'mm', 1000]];
    var prefixes = [['\u00ab mille \u00bb', 'kilo'], ['\u00ab cent \u00bb', 'hecto'], ['\u00ab dix \u00bb', 'déca'], ['\u00ab un dixième \u00bb', 'déci'],
      ['\u00ab un centième \u00bb', 'centi'], ['\u00ab un millième \u00bb', 'milli']];
    var out = shuffle(nombres).slice(0, 2).map(function (x) {
      return { q: 'Complète : ' + x[0] + ' = \u2026 ' + x[1], a: x[0] + ' = ' + fr(x[2]) + ' ' + x[1], v: vNum(x[2]) };
    });
    shuffle(prefixes).slice(0, 2).forEach(function (x) {
      out.push({ q: 'Quel préfixe signifie ' + x[0] + ' ?', a: 'Le préfixe ' + x[1] + '.', v: vMots([[x[1].replace('é', 'e')]], VOC_PREFIXES) });
    });
    return shuffle(out);
  }

  /* 13 et 14 – Longueurs : unités successives, puis conversions de 1 à 3 rangs */
  var UNITES_LONGUEUR = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
  function conversionsLongueur(maxRangs) {
    return unique4(function () {
      var i = rnd(0, 6), j, rangs;
      do { j = rnd(0, 6); rangs = Math.abs(j - i); } while (j === i || rangs > maxRangs);
      var v = String(j > i ? (Math.random() < 0.3 ? rnd(11, 99) / 10 : rnd(1, 99)) : rnd(1, 99) * Math.pow(10, rangs - 1));
      var res = deplacer(v, j - i);
      return { q: 'Convertis ' + frStr(v) + NBSP + UNITES_LONGUEUR[i] + ' en ' + UNITES_LONGUEUR[j] + '.', a: frStr(v) + NBSP + UNITES_LONGUEUR[i] + ' = ' + frStr(res) + NBSP + UNITES_LONGUEUR[j], v: vNum(Number(res), UNITES_LONGUEUR[j]) };
    });
  }
  function gen13() { return conversionsLongueur(1); }
  function gen14() { return conversionsLongueur(3); }

  var TITRES = {
    1: 'Connaître les tables de multiplication',
    2: 'Connaître les relations entre 1 ; 1/10 ; 1/100 et 1/1000',
    3: 'Connaître les fractions décimales',
    4: 'Passer d\u2019une fraction décimale ou somme de fractions décimales à une écriture décimale et inversement',
    5: 'Multiplier un nombre décimal par 1, 10, 100 ou 1 000',
    6: 'Diviser un nombre décimal par 1, 10, 100 ou 1 000',
    7: 'Reconnaître une fraction sur des représentations variées',
    8: 'Connaître des relations entre fractions usuelles',
    9: 'Connaître les fractions usuelles',
    10: 'Connaître les notions de multiple et diviseur',
    11: 'Calculer la fraction d\u2019une quantité',
    12: 'Connaître les préfixes (kilo à milli) et les relations entre le mètre et ses multiples/sous-multiples',
    13: 'Connaître les relations entre deux unités successives de longueur',
    14: 'Convertir des longueurs',
    18: 'Savoir l\u2019aire de 1 cm\u00b2, 1 m\u00b2, 1 dm\u00b2',
    20: 'Connaître les relations entre deux unités successives d\u2019aire',
    23: 'Connaître les unités de mesure de durée : jour, heure, minute, seconde et leurs relations',
    24: 'Connaître le nombre de jours d\u2019une année (bissextile ou non), d\u2019années dans un siècle, un millénaire',
    25: 'Connaître les fractions d\u2019heure usuelles',
    26: 'Connaître le lexique et le codage géométriques',
    27: 'Reconnaître un carré, un rectangle, un triangle',
    29: 'Identifier des solides',
    31: 'Repérer des relations multiplicatives simples (double, quadruple, moitié, tiers, quart)',
    32: 'Associer \u00ab 4 fois plus grand, 4 fois plus petit, 5 fois plus, 5 fois moins \u00bb à une multiplication ou division'
  };
  var GEN = { 1: gen1, 2: gen2, 3: gen3, 4: gen4, 5: gen5, 6: gen6, 7: gen7, 8: gen8, 9: gen9, 10: gen10, 11: gen11, 12: gen12, 13: gen13, 14: gen14, 18: gen18, 20: gen20,
    23: gen23, 24: gen24, 25: gen25, 26: gen26, 27: gen27, 29: gen29, 31: gen31, 32: gen32 };

  /* Séries 14 à 35 : à compléter. */
  var SERIES = {
    1: [1, 7], 2: [1, 2, 7, 12], 3: [2, 12, 23, 31], 4: [1, 3, 7, 13, 23, 31], 5: [2, 3, 4, 12, 13, 24], 6: [4, 5, 14, 23, 24, 31],
    7: [3, 5, 9, 25], 8: [1, 9, 24, 25], 9: [2, 4, 5, 26], 10: [9, 26, 31, 32], 11: [18, 23, 25, 32], 12: [6, 18, 24, 26], 13: [3, 5, 6, 32]
  };

  AT.enregistrer('6emes', { nbAutotips: 32, total: 35, titres: TITRES, gen: GEN, series: SERIES, dossier: 'images/6emes/lecons/' });
})();
