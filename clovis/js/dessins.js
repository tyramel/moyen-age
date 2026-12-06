/* ==========================================================================
   Schémas dessinés en SVG, dans un cadre 1600 x 900 comme les images.
   Aucun nom de lieu en dur : les noms sont des étiquettes (CONTENU.etiquettes),
   posées par mise-en-scene.js. La frise écrit ses dates (CONTENU.etiquettes.frise).

   carte   : la Gaule et ses royaumes (481, 486, 511), d'après Natural Earth (js/carte-donnees.js).
             Frontières approximatives (voir verification.md).
   frise   : la flèche du temps, de l'Empire romain à aujourd'hui.
   objets  : la francisque et le casque franc.

   États (f) : un groupe data-f="2-9" n'est visible que si f est entre 2 et 9.
   ========================================================================== */
(function () {
  'use strict';

  var ENCRE = '#2a1d14', MER = '#a9cfdc', MER_F = '#86b6c9', TERRE = '#e9dfc4', TERRE_B = '#b5a37f',
      EAU = '#2b6aa3', EAU_C = '#cfe8f5', OR = '#e3b23c', OR_F = '#c8932a', ROUGE = '#c1272d',
      BOIS = '#9a6a3c', BOIS_C = '#c08a52', BOIS_F = '#6f4726', FER = '#7d8a96', FER_C = '#b4bfc8', FER_F = '#4f5a64';

  // une couleur par peuple (le rouge reste réservé aux mots du cahier, aux sceaux et aux gestes)
  var COUL = {
    romain: '#c9a27e',      // la Gaule romaine, puis le royaume de Syagrius (le dernier morceau romain)
    francs: '#4a63a6',      // les Francs, puis le royaume de Clovis
    alamans: '#a98cc4',
    burgondes: '#86ad5c',
    wisigoths: '#e0954a',
    ostrogoths: '#4fa39b',
    bretons: '#d5ccb6'
  };

  var r1 = function (n) { return Math.round(n * 10) / 10; };
  var echap = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var svg = function (nom, corps, style) {
    return '<svg class="dessin dessin--' + nom + '" viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      (style ? '<style>' + style + '</style>' : '') + corps + '</svg>';
  };
  var STYLE_COMMUN =
    '.pulse{animation:pulser 1.8s ease-in-out infinite}' +
    '@keyframes pulser{50%{opacity:.45}}' +
    '.coule{stroke-dasharray:14 12;animation:filer 1.2s linear infinite}' +
    '@keyframes filer{to{stroke-dashoffset:-26}}' +
    '@media (prefers-reduced-motion: reduce){.pulse,.coule{animation:none}}';

  /* ====================================================================
     LA CARTE DE LA GAULE
     Chaque état (f) dit : la date des frontières, les royaumes montrés, celui qui est
     mis en avant, les villes, les flèches de conquête et les batailles.
     ==================================================================== */
  // régions dessinées (clés de CARTE.royaumes) et le peuple qui les tient à chaque date.
  // 481 : quand Clovis devient roi ; 486 : après Soissons (puis, en quelques années, jusqu'à la Loire) ;
  // 507 : les Alamans sont passés en grande partie sous la domination des Francs ; 511 : à la mort de Clovis.
  // Pas d'Ostrogoths en Gaule avant 508 (voir verification.md).
  var REGIONS = ['bretons', 'francs481', 'syagrius481', 'alamans481', 'burgondes', 'wisigoths481', 'septimanie', 'provence'];
  var TENU = {
    481: { bretons: 'bretons', francs481: 'francs', syagrius481: 'romain', alamans481: 'alamans', burgondes: 'burgondes', wisigoths481: 'wisigoths' },
    486: { bretons: 'bretons', francs481: 'francs', syagrius481: 'francs', alamans481: 'alamans', burgondes: 'burgondes', wisigoths481: 'wisigoths' },
    507: { bretons: 'bretons', francs481: 'francs', syagrius481: 'francs', alamans481: 'francs', burgondes: 'burgondes', wisigoths481: 'wisigoths' },
    511: { bretons: 'bretons', francs481: 'francs', syagrius481: 'francs', alamans481: 'francs', burgondes: 'burgondes', wisigoths481: 'francs',
      septimanie: 'wisigoths', provence: 'ostrogoths' }
  };
  /* Les états de la carte (f) :
     0  la Gaule romaine, d'une seule couleur ; 1 la Gaule mise en avant
     2  la Gaule partagée : les royaumes vers 481
     3  les Francs (Tournai) ; 4 les Burgondes ; 5 les Alamans ; 6 les Wisigoths (Toulouse) ; 7 Syagrius (Soissons)
     8  toute la carte, et les Bretons ; 9 la même, sans rien de mis en avant (défi)
     10 Tournai, le royaume de Clovis (pas de liseré : son royaume n'est qu'un morceau du pays des Francs)
     11 486 : Clovis bat Syagrius à Soissons ; 12 en quelques années, le royaume va jusqu'à la Loire ; 13 la même, sans rien de mis en avant
     14 507 : Clovis bat les Wisigoths à Vouillé
     15 511 : le royaume à la mort de Clovis ; 16 la Provence aux Ostrogoths (508) ; 17 on compare avec le royaume de 481 (pointillés)
     18 511 et Paris, la capitale */
  var ETATS = {
    0: { date: 'romain' },
    1: { date: 'romain', gaule: true },
    2: { date: 481, tout: true },
    3: { date: 481, tout: true, focus: 'francs481', villes: ['tournai'] },
    4: { date: 481, tout: true, focus: 'burgondes' },
    5: { date: 481, tout: true, focus: 'alamans481' },
    6: { date: 481, tout: true, focus: 'wisigoths481', villes: ['toulouse'] },
    7: { date: 481, tout: true, focus: 'syagrius481', villes: ['soissons'] },
    8: { date: 481, tout: true, focus: 'bretons' },
    9: { date: 481, tout: true },
    10: { date: 481, tout: true, villes: ['tournai'] },
    11: { date: 481, tout: true, villes: ['tournai', 'soissons'], fleches: ['soissons'], batailles: ['soissons'] },
    12: { date: 486, tout: true, focus: 'syagrius481', loire: true },
    13: { date: 486, tout: true },
    14: { date: 507, tout: true, fleches: ['vouille'], batailles: ['vouille'] },
    15: { date: 511, tout: true },
    16: { date: 511, tout: true, focus: 'provence' },
    17: { date: 511, tout: true, contour481: true },
    18: { date: 511, tout: true, villes: ['paris'] }
  };
  // d'un point de départ vers la bataille (le départ de Vouillé n'est pas une ville nommée).
  // fin : où la pointe s'arrête, à côté du lieu (l'étiquette est au-dessus, les épées en dessous) ; cote : de quel côté la flèche se courbe
  var FLECHES = {
    soissons: { de: 'tournai', a: 'soissons', fin: [-46, 0], cote: 1 },
    vouille: { de: 'orleans', a: 'vouille', fin: [46, 0], cote: -1 }
  };
  var VILLES = ['tournai', 'soissons', 'toulouse', 'paris'];
  var BATAILLES = ['soissons', 'vouille'];
  var pt = function (nom) { var p = window.CARTE.lieux[nom]; return [p[0] * 16, p[1] * 9]; };

  function epees(x, y) {   // deux épées croisées : une bataille
    var e = function (rot) {
      return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + x + ' ' + (y - 30) + ' l5 8 v30 h-10 v-30 z" fill="' + FER_C + '" stroke="' + ENCRE + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M' + (x - 12) + ' ' + (y + 8) + ' h24" stroke="' + ENCRE + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M' + x + ' ' + (y + 10) + ' v12" stroke="' + BOIS_F + '" stroke-width="6" stroke-linecap="round"/></g>';
    };
    return '<circle cx="' + x + '" cy="' + y + '" r="28" fill="#fbf3dd" stroke="' + ENCRE + '" stroke-width="2.5" opacity=".92"/>' + e(-40) + e(40);
  }

  function carte() {
    var K = window.CARTE, o = '';
    o += '<defs>' +
      '<pattern id="vagues" width="46" height="22" patternUnits="userSpaceOnUse"><path d="M3 14 q8 -7 16 0 t16 0" fill="none" stroke="' + MER_F + '" stroke-width="1.6" opacity=".7"/></pattern>' +
      '<clipPath id="clip-terre"><path d="' + K.terre + '"/></clipPath>' +
      '<clipPath id="clip-alamans"><path d="' + K.royaumes.alamans481 + '"/></clipPath>' +
      '<mask id="masque-mer"><rect width="1600" height="900" fill="#fff"/><path d="' + K.terre + '" fill="#000"/></mask>' +
      '<filter id="ombre" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#3a2a1d" flood-opacity=".3"/></filter>' +
      '<marker id="pointe" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="' + ROUGE + '"/></marker>' +
      '</defs>';
    // la mer et la terre (sans frontières d'aujourd'hui : seulement les côtes)
    o += '<rect width="1600" height="900" fill="' + MER + '"/><rect width="1600" height="900" fill="url(#vagues)"/>';
    o += '<path d="' + K.terre + '" fill="' + TERRE + '" filter="url(#ombre)"/>';
    // la Gaule romaine (états 0 et 1)
    o += '<g class="romaine" clip-path="url(#clip-terre)"><path d="' + K.gaule + '" fill="' + COUL.romain + '"/></g>';
    // les royaumes
    o += '<g class="royaumes" clip-path="url(#clip-terre)">';
    REGIONS.forEach(function (k) {
      o += '<path class="reg reg--' + k + '" data-reg="' + k + '" d="' + K.royaumes[k] + '" stroke="' + ENCRE + '" stroke-width="2.4" stroke-linejoin="round"/>';
    });
    o += '</g>';
    // 507 et 511 : une partie des Alamans échappe à Clovis (au sud, sous la protection du roi des Ostrogoths,
    // Cassiodore, Variae II, 41) ; limite inconnue, tracée vers 48,15° N (au-dessus du Rhin supérieur et du lac de Constance)
    var yAl = r1(450 - (48.15 - 46.62) * 82);
    o += '<g data-f="14-18" clip-path="url(#clip-alamans)"><rect x="0" y="' + yAl + '" width="1600" height="' + r1(900 - yAl) + '" fill="' + COUL.alamans + '"/>' +
      '<line x1="0" y1="' + yAl + '" x2="1600" y2="' + yAl + '" stroke="' + ENCRE + '" stroke-width="2.4"/></g>';
    // la mise en avant d'un royaume (un liseré d'or qui pulse)
    o += '<g clip-path="url(#clip-terre)">';
    REGIONS.forEach(function (k) {
      o += '<path class="focus focus--' + k + ' pulse" d="' + K.royaumes[k] + '" fill="none" stroke="' + OR + '" stroke-width="10" stroke-linejoin="round"/>';
    });
    o += '</g>';
    // la Gaule mise en avant (état 1) et le contour de 481 (état 16)
    o += '<g data-f="1" clip-path="url(#clip-terre)"><path class="pulse" d="' + K.gaule + '" fill="' + OR + '" fill-opacity=".35" stroke="' + OR_F + '" stroke-width="9" stroke-linejoin="round"/></g>';
    o += '<g data-f="17" clip-path="url(#clip-terre)"><path d="' + K.royaumes.francs481 + '" fill="none" stroke="#fbf3dd" stroke-width="7" stroke-dasharray="3 12" stroke-linecap="round"/></g>';
    // la côte, par-dessus les couleurs
    o += '<path d="' + K.terre + '" fill="none" stroke="' + TERRE_B + '" stroke-width="1.6" stroke-linejoin="round" mask="url(#masque-mer)"/>';
    // les fleuves (la Loire peut être mise en avant)
    o += '<g fill="none" stroke-linecap="round" stroke-linejoin="round">';
    o += '<g data-f="12"><path class="pulse" d="' + K.fleuves.loire + '" stroke="' + OR + '" stroke-width="16"/></g>';
    ['loire', 'seine', 'rhin', 'rhone', 'garonne', 'saone'].forEach(function (k) {
      var ep = k === 'saone' ? 2.4 : 3.6;
      o += '<path d="' + K.fleuves[k] + '" stroke="' + EAU_C + '" stroke-width="' + (ep + 4) + '" opacity=".8"/><path d="' + K.fleuves[k] + '" stroke="' + EAU + '" stroke-width="' + ep + '"/>';
    });
    o += '</g>';
    // les flèches de conquête
    Object.keys(FLECHES).forEach(function (k) {
      var F = FLECHES[k], a = pt(F.de), c = pt(F.a), b = [c[0] + F.fin[0], c[1] + F.fin[1]];
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
      a = [a[0] + dx / L * 20, a[1] + dy / L * 20];     // la flèche part à côté du point de départ, pas dessus
      var cx = (a[0] + b[0]) / 2 - dy / L * 90 * F.cote, cy = (a[1] + b[1]) / 2 + dx / L * 90 * F.cote;
      o += '<g class="fleche fleche--' + k + '"><path class="coule" d="M' + r1(a[0]) + ' ' + r1(a[1]) + ' Q' + r1(cx) + ' ' + r1(cy) + ' ' + r1(b[0]) + ' ' + r1(b[1]) + '" fill="none" stroke="' + ROUGE + '" stroke-width="7" stroke-linecap="round" marker-end="url(#pointe)"/></g>';
    });
    // les batailles
    // les batailles : les épées juste sous le lieu, pour que son étiquette (au-dessus) ne les cache pas
    BATAILLES.forEach(function (k) { var p = pt(k); o += '<g class="bataille marque bataille--' + k + '">' + epees(r1(p[0]), r1(p[1] + 40)) + '</g>'; });
    // les villes (la capitale : un rond cerclé)
    VILLES.forEach(function (k) {
      var p = pt(k);
      o += '<g class="ville marque ville--' + k + '"><circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="11" fill="#fbf3dd" stroke="' + ENCRE + '" stroke-width="3"/><circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="5" fill="' + ENCRE + '"/></g>';
    });
    var css = STYLE_COMMUN +
      '.reg{opacity:0;transition:fill 1.4s ease,opacity .8s ease,stroke-opacity 1s ease}' +
      '.reg.vu{opacity:1}.reg.fondu{stroke-opacity:0}' +
      '.romaine{opacity:0;transition:opacity .8s ease}.dessin--carte[data-date="romain"] .romaine{opacity:1}' +
      '.focus,.fleche,.bataille,.ville{opacity:0;transition:opacity .7s ease}.focus.on,.fleche.on,.bataille.on,.ville.on{opacity:1}' +
      '.dessin--carte .focus:not(.on){animation:none}';
    return svg('carte', o, css);
  }
  function etatCarte(s, f) {
    var E = ETATS[f] || ETATS[9];
    s.setAttribute('data-date', E.date);
    var tenu = TENU[E.date] || {};
    REGIONS.forEach(function (k) {
      var p = s.querySelector('.reg--' + k);
      var peuple = tenu[k], vu = !!peuple && (E.tout || (E.montre || []).indexOf(k) > -1);
      p.classList.toggle('vu', vu);
      if (peuple) p.setAttribute('fill', COUL[peuple]);
      // dans le royaume de Clovis, les anciennes frontières s'effacent
      p.classList.toggle('fondu', peuple === 'francs' && E.date !== 481);
      s.querySelector('.focus--' + k).classList.toggle('on', E.focus === k);
    });
    s.querySelectorAll('.ville').forEach(function (g) { g.classList.toggle('on', (E.villes || []).some(function (v) { return g.classList.contains('ville--' + v); })); });
    s.querySelectorAll('.fleche').forEach(function (g) { g.classList.toggle('on', (E.fleches || []).some(function (v) { return g.classList.contains('fleche--' + v); })); });
    s.querySelectorAll('.bataille').forEach(function (g) { g.classList.toggle('on', (E.batailles || []).some(function (v) { return g.classList.contains('bataille--' + v); })); });
  }

  /* ====================================================================
     LA FRISE : de l'Empire romain à aujourd'hui. Une année = une position exacte.
     f = 1 la flèche et aujourd'hui ; 2 le Moyen Âge (476-1492) ; 3 Clovis (482-511), vue rapprochée ;
         4 les châteaux forts (XIe-XIIIe siècles), environ cinq cents ans plus tard ;
         5 l'Empire romain, avant ; 6 les Mérovingiens après Clovis, jusqu'en 751 (vue rapprochée) ;
         7 les Vikings (premier raid sur les côtes franques en 799, Normandie en 911), environ trois cents ans après Clovis
     ==================================================================== */
  var AY = 420, VIKINGS = '#4f5f6e';
  var X = function (an) { return 80 + (an - 300) / 1750 * 1440; };
  function frise(C) {
    var E = C.etiquettes.frise, o = '';
    var annee = Math.max(new Date().getFullYear(), 2026), xAuj = r1(X(annee));
    o += '<defs><linearGradient id="fondu-gauche" x1="0" x2="1"><stop offset="0" stop-color="' + COUL.romain + '" stop-opacity="0"/><stop offset=".35" stop-color="' + COUL.romain + '"/></linearGradient></defs>';
    // la flèche et ses traits, un par siècle
    o += '<line x1="50" y1="' + AY + '" x2="1545" y2="' + AY + '" stroke="' + ENCRE + '" stroke-width="7" stroke-linecap="round"/>';
    o += '<path d="M1540 ' + (AY - 20) + ' L1578 ' + AY + ' L1540 ' + (AY + 20) + ' Z" fill="' + ENCRE + '"/>';
    for (var a = 400; a <= 2000; a += 100) o += '<line x1="' + r1(X(a)) + '" y1="' + (AY - 13) + '" x2="' + r1(X(a)) + '" y2="' + (AY + 13) + '" stroke="' + ENCRE + '" stroke-width="2.5"/>';
    // 5 : l'Empire romain, avant 476
    o += '<g data-f="5"><rect x="40" y="' + (AY - 30) + '" width="' + r1(X(476) - 40) + '" height="60" fill="url(#fondu-gauche)"/>' +
      '<text x="' + r1(X(330)) + '" y="' + (AY - 52) + '" font-size="34" font-style="italic">' + echap(E.empire) + '</text></g>';
    // 2 : le Moyen Âge
    o += '<g data-f="2-7"><rect x="' + r1(X(476)) + '" y="' + (AY - 30) + '" width="' + r1(X(1492) - X(476)) + '" height="60" rx="4" fill="' + OR + '"/>' +
      '<line x1="' + r1(X(476)) + '" y1="' + (AY - 44) + '" x2="' + r1(X(476)) + '" y2="' + (AY + 46) + '" stroke="' + ENCRE + '" stroke-width="4"/>' +
      '<line x1="' + r1(X(1492)) + '" y1="' + (AY - 44) + '" x2="' + r1(X(1492)) + '" y2="' + (AY + 46) + '" stroke="' + ENCRE + '" stroke-width="4"/>' +
      '<text x="' + r1(X(1492)) + '" y="' + (AY + 88) + '" text-anchor="middle" font-size="40" font-weight="700">1492</text></g>';
    // le titre du Moyen Âge (pas en 4 : les châteaux forts prennent sa place)
    o += '<g data-f="2,5"><text class="t-titre" x="' + r1((X(476) + X(1492)) / 2) + '" y="' + (AY - 62) + '" text-anchor="middle" font-size="62">' + echap(E.ma) + '</text></g>';
    o += '<g data-f="2,4,5,7"><text x="' + r1(X(476)) + '" y="' + (AY + 88) + '" text-anchor="middle" font-size="40" font-weight="700">476</text></g>';
    // 3 : Clovis, 482-511 (un petit trait rouge tout au début du Moyen Âge)
    var xc0 = r1(X(482)), xc1 = r1(X(511));
    o += '<g data-f="3-7"><rect x="' + xc0 + '" y="' + (AY - 38) + '" width="' + r1(xc1 - xc0) + '" height="76" fill="' + ROUGE + '"/></g>';
    // vue rapprochée (3 et 6) : 476 sous la flèche, 482 et 511 de part et d'autre de la barre rouge, « Clovis » au-dessus
    o += '<g data-f="3,6"><text x="' + r1(X(476)) + '" y="' + (AY + 58) + '" text-anchor="middle" font-size="14" font-weight="700">476</text>' +
      '<text x="' + r1(xc0 - 1) + '" y="' + (AY - 48) + '" text-anchor="end" font-size="14" font-weight="700" style="fill:' + ROUGE + '">482</text>' +
      '<text x="' + r1(xc1 + 1) + '" y="' + (AY - 48) + '" text-anchor="start" font-size="14" font-weight="700" style="fill:' + ROUGE + '">511</text>' +
      '<text x="' + r1((X(482) + X(511)) / 2) + '" y="' + (AY - 72) + '" text-anchor="middle" font-size="17" font-weight="700" style="fill:' + ROUGE + '">' + echap(E.clovis) + '</text></g>';
    o += '<g data-f="4-5,7"><text x="' + r1(X(482) - 8) + '" y="' + (AY - 52) + '" text-anchor="end" font-size="30" font-weight="700" style="fill:' + ROUGE + '">' + echap(E.clovis) + '</text></g>';
    // 6 : après Clovis, ses descendants mérovingiens, jusqu'en 751
    var xm1 = r1(X(751));
    o += '<g data-f="6"><rect x="' + xc1 + '" y="' + (AY - 30) + '" width="' + r1(xm1 - xc1) + '" height="60" fill="' + COUL.francs + '" opacity=".85"/>' +
      '<line x1="' + xm1 + '" y1="' + (AY - 40) + '" x2="' + xm1 + '" y2="' + (AY + 40) + '" stroke="' + ENCRE + '" stroke-width="2"/>' +
      '<text x="' + xm1 + '" y="' + (AY + 58) + '" text-anchor="middle" font-size="14" font-weight="700">751</text>' +
      '<text x="' + r1((X(530) + X(751)) / 2) + '" y="' + (AY - 48) + '" text-anchor="middle" font-size="15" font-weight="700" style="fill:' + COUL.francs + '">' + echap(E.merovingiens) + '</text></g>';
    // 4 : les châteaux forts, environ cinq cents ans après Clovis
    o += '<g data-f="4"><rect x="' + r1(X(1000)) + '" y="' + (AY - 30) + '" width="' + r1(X(1300) - X(1000)) + '" height="60" fill="#b3895a"/>';
    [1040, 1150, 1250].forEach(function (an) {
      o += '<g transform="translate(' + r1(X(an) - 12) + ' ' + (AY - 92) + ') scale(1.6)"><path d="M0 26 V6 h4 v4 h4 V0 h3 v4 h2 V0 h3 v10 h4 V6 h4 v20 Z" fill="#d9c58a" stroke="' + ENCRE + '" stroke-width="1"/><path d="M10 26 v-8 a2.5 2.5 0 0 1 5 0 v8 Z" fill="' + ENCRE + '"/></g>';
    });
    o += '<text x="' + r1((X(1000) + X(1300)) / 2) + '" y="' + (AY + 88) + '" text-anchor="middle" font-size="30" font-weight="700">' + echap(E.chateaux) + '</text>';
    o += '<path d="M' + r1(X(511)) + ' ' + (AY - 46) + ' Q ' + r1((X(511) + X(1000)) / 2) + ' ' + (AY - 300) + ' ' + r1(X(1000)) + ' ' + (AY - 46) + '" fill="none" stroke="' + ENCRE + '" stroke-width="3.5" stroke-dasharray="4 11" stroke-linecap="round"/>' +
      '<text x="' + r1((X(511) + X(1000)) / 2) + '" y="' + (AY - 186) + '" text-anchor="middle" font-size="32" font-weight="700">' + echap(E.cinqCents) + '</text></g>';
    // 7 : les Vikings, de 799 (premier raid sur les côtes franques) à 911 (la Normandie), environ trois cents ans après Clovis
    var xv0 = r1(X(799)), xv1 = r1(X(911)), xvm = r1((X(799) + X(911)) / 2);
    o += '<g data-f="7"><rect x="' + xv0 + '" y="' + (AY - 30) + '" width="' + r1(xv1 - xv0) + '" height="60" fill="' + VIKINGS + '"/>' +
      // un bateau à voile carrée et à proue relevée, sans casque à cornes ni « drakkar » (mot du XIXe siècle)
      '<g transform="translate(' + xvm + ' ' + (AY - 38) + ') scale(.8)">' +
        '<path d="M-58 -6 Q-62 -30 -48 -40 Q-44 -26 -36 -14 H36 Q44 -26 48 -40 Q62 -30 58 -6 Q30 12 0 12 Q-30 12 -58 -6 Z" fill="#7a5532" stroke="' + ENCRE + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<line x1="0" y1="-14" x2="0" y2="-92" stroke="' + ENCRE + '" stroke-width="4"/>' +
        '<path d="M-30 -86 H30 L26 -24 H-26 Z" fill="#f1e6cc" stroke="' + ENCRE + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M-14 -86 L-12 -24 M14 -86 L12 -24" stroke="' + ROUGE + '" stroke-width="7" opacity=".85"/>' +
        [-40, -20, 0, 20, 40].map(function (x) { return '<circle cx="' + x + '" cy="-4" r="5" fill="#d9c58a" stroke="' + ENCRE + '" stroke-width="2"/>'; }).join('') +
      '</g>' +
      '<text x="' + xvm + '" y="' + (AY + 88) + '" text-anchor="middle" font-size="30" font-weight="700" style="fill:' + VIKINGS + '">' + echap(E.vikings) + '</text>' +
      '<path d="M' + xc1 + ' ' + (AY - 46) + ' Q ' + r1((X(511) + X(799)) / 2) + ' ' + (AY - 230) + ' ' + r1(X(799) - 14) + ' ' + (AY - 40) + '" fill="none" stroke="' + ENCRE + '" stroke-width="3.5" stroke-dasharray="4 11" stroke-linecap="round"/>' +
      '<text x="' + r1((X(511) + X(799)) / 2) + '" y="' + (AY - 152) + '" text-anchor="middle" font-size="30" font-weight="700">' + echap(E.troisCents) + '</text></g>';
    // 1 : aujourd'hui, et l'année de naissance de l'enfant si on la connaît
    var nee = window.Outils && window.Outils.Enfant && window.Outils.Enfant.annee();
    o += '<g data-f="1-2,4-5,7"><line x1="' + xAuj + '" y1="' + AY + '" x2="' + xAuj + '" y2="' + (AY - 112) + '" stroke="' + ENCRE + '" stroke-width="4"/>' +
      '<path d="M' + xAuj + ' ' + (AY - 112) + ' l-54 16 l54 16 Z" fill="' + ROUGE + '"/>' +
      '<text x="1535" y="' + (AY - 128) + '" text-anchor="end" font-size="30" font-weight="700">' + echap(E.auj) + '</text>';
    if (nee) {
      o += '<circle cx="' + r1(X(nee)) + '" cy="' + AY + '" r="9" fill="' + ROUGE + '" stroke="#f8efdb" stroke-width="3"/>' +
        '<text x="1535" y="' + (AY + 70) + '" text-anchor="end" font-size="27" font-weight="700" style="fill:' + ROUGE + '">' + echap(window.Outils.perso(E.naissance)) + '</text>';
    }
    o += '</g>';
    return svg('frise', o);
  }

  /* ====================================================================
     LES OBJETS : la francisque (f >= 1) et le casque franc (f >= 2)
     Dessinés d'après les objets de musée : une hache à tête courbée vers le haut,
     au manche court ; un casque à bandes de fer rivetées, avec un bandeau et deux couvre-joues.
     ==================================================================== */
  function objets() {
    var o = '';
    var ombre = function (cx, cy, w) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + w + '" ry="16" fill="#b9a273" opacity=".5"/>'; };
    // la francisque (réduite et remontée : son étiquette, sous le pied du manche, reste au-dessus de la légende à 1024 et 1366 px)
    o += '<g data-f="1-9" transform="translate(200 -5) scale(.8) translate(100 -40)">' + ombre(470, 760, 250) +
      '<g transform="rotate(-38 470 470)">' +
      // le manche, un peu courbé
      '<path d="M455 820 C452 700 450 520 452 300 L478 300 C480 520 482 700 485 820 Q470 832 455 820 Z" fill="' + BOIS_C + '" stroke="' + ENCRE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M462 800 C460 680 459 520 460 320" stroke="' + BOIS + '" stroke-width="3" fill="none" opacity=".7"/>' +
      // la tête de fer : la douille autour du manche, puis la lame qui monte
      '<path d="M446 270 L490 262 L496 330 L446 338 Z" fill="' + FER + '" stroke="' + ENCRE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M490 272 C540 262 590 232 640 176 C668 214 684 262 690 318 C640 318 568 326 494 326 Z" fill="' + FER_C + '" stroke="' + ENCRE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M640 176 C668 214 684 262 690 318" fill="none" stroke="#e8eef2" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M500 300 C560 296 610 290 660 300" fill="none" stroke="' + FER_F + '" stroke-width="3" opacity=".5"/>' +
      '<path d="M446 270 C430 286 430 320 446 338" fill="' + FER_F + '" stroke="' + ENCRE + '" stroke-width="3"/>' +
      '</g></g>';
    // le casque franc (casque à bandes)
    o += '<g data-f="2-9">' + ombre(1130, 720, 230) +
      // les couvre-joues
      '<path d="M960 470 C950 560 970 640 1010 680 C1040 690 1060 670 1058 640 L1040 480 Z" fill="' + FER + '" stroke="' + ENCRE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M1300 470 C1310 560 1290 640 1250 680 C1220 690 1200 670 1202 640 L1220 480 Z" fill="' + FER + '" stroke="' + ENCRE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="1000" cy="560" r="6" fill="' + FER_F + '"/><circle cx="1260" cy="560" r="6" fill="' + FER_F + '"/>' +
      // la calotte en quatre plaques
      '<path d="M945 480 C945 330 1030 210 1130 200 C1230 210 1315 330 1315 480 Z" fill="' + FER_C + '" stroke="' + ENCRE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M1000 470 C1000 360 1050 260 1130 205 C1080 280 1060 370 1062 470 Z" fill="#c9d2d9" opacity=".7"/>' +
      // les bandes de fer rivetées
      '<path d="M1130 200 C1100 260 1088 370 1092 482 L1168 482 C1172 370 1160 260 1130 200 Z" fill="' + FER + '" stroke="' + ENCRE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M1130 200 C1040 240 985 340 975 482 L1010 482 C1020 350 1070 260 1130 200 Z" fill="' + FER + '" stroke="' + ENCRE + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M1130 200 C1220 240 1275 340 1285 482 L1250 482 C1240 350 1190 260 1130 200 Z" fill="' + FER + '" stroke="' + ENCRE + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      [[1130, 250], [1128, 310], [1127, 370], [1127, 430], [1030, 330], [1004, 410], [1230, 330], [1256, 410]].map(function (r) {
        return '<circle cx="' + r[0] + '" cy="' + r[1] + '" r="7" fill="' + FER_F + '" stroke="' + ENCRE + '" stroke-width="1.5"/>';
      }).join('') +
      // le bandeau autour du front
      '<path d="M940 470 C1000 500 1260 500 1320 470 L1322 512 C1260 540 1000 540 938 512 Z" fill="' + FER + '" stroke="' + ENCRE + '" stroke-width="4" stroke-linejoin="round"/>' +
      [980, 1040, 1100, 1160, 1220, 1280].map(function (x) { return '<circle cx="' + x + '" cy="' + (x < 1130 ? 506 - (x - 980) * 0.04 : 500 + (x - 1130) * 0.04) + '" r="6" fill="' + FER_F + '"/>'; }).join('') +
      // la petite pointe en haut
      '<path d="M1118 206 L1130 176 L1142 206 Z" fill="' + FER + '" stroke="' + ENCRE + '" stroke-width="3" stroke-linejoin="round"/>' +
      '</g>';
    return svg('objets', o);
  }


  /* ====================================================================
     LA FAMILLE DE CLOVIS : f = 1 Childéric, son père, puis Clovis ;
     2 + Mérovée, le grand-père (on ne sait presque rien de lui : contour en pointillés) ;
     3 + les quatre fils de Clovis et le cadre doré : toute la famille, les Mérovingiens.
     ==================================================================== */
  function famille() {
    var o = '', Y = 330, R = 112;
    var tete = function (cx, cy, r, couronne, flou) {
      var k = r / 112;
      var g = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + k + ')"' + (flou ? ' opacity=".55"' : '') + '>';
      g += '<circle r="112" fill="#f6ecd2" stroke="' + (flou ? '#8a7457' : ENCRE) + '" stroke-width="5"' + (flou ? ' stroke-dasharray="10 12"' : '') + '/>';
      g += '<circle r="96" fill="none" stroke="' + OR + '" stroke-width="5"' + (flou ? ' stroke-dasharray="6 10"' : '') + '/>';
      // un buste : épaules, cou, tête, cheveux longs
      g += '<path d="M-62 92 C-58 40 -30 26 0 26 C30 26 58 40 62 92 Z" fill="' + COUL.francs + '" opacity=".9"/>';
      g += '<path d="M-38 -30 C-40 -70 -20 -88 0 -88 C20 -88 40 -70 38 -30 C40 0 44 30 40 46 C20 30 -20 30 -40 46 C-44 30 -40 0 -38 -30 Z" fill="' + BOIS + '"/>';
      g += '<ellipse cx="0" cy="-30" rx="26" ry="34" fill="#e8c8a0"/>';
      if (couronne) g += '<path d="M-30 -66 L-30 -84 L-15 -74 L0 -92 L15 -74 L30 -84 L30 -66 Z" fill="' + OR + '" stroke="' + OR_F + '" stroke-width="2.5" stroke-linejoin="round"/>';
      return g + '</g>';
    };
    var fleche = function (x1, x2) {
      return '<path d="M' + x1 + ' ' + Y + ' H' + (x2 - 14) + '" stroke="' + ENCRE + '" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M' + (x2 - 26) + ' ' + (Y - 16) + ' L' + x2 + ' ' + Y + ' L' + (x2 - 26) + ' ' + (Y + 16) + ' Z" fill="' + ENCRE + '"/>';
    };
    // 4 : le cadre doré de toute la famille
    o += '<g data-f="3-9"><rect x="250" y="150" width="1290" height="660" rx="40" fill="' + OR + '" fill-opacity=".12" stroke="' + OR_F + '" stroke-width="5" stroke-dasharray="16 12"/></g>';
    o += '<g data-f="2-9">' + tete(420, Y, R, true, true) + fleche(420 + R + 14, 820 - R - 16) + '</g>';
    o += '<g data-f="1-9">' + tete(820, Y, R, true, false) + fleche(820 + R + 14, 1220 - R - 16) + tete(1220, Y, R, true, false) + '</g>';
    // les quatre fils, sous Clovis
    var fils = [980, 1140, 1300, 1460].map(function (x) { return x - 40; });
    o += '<g data-f="3-9"><path d="M1220 ' + (Y + R) + ' V560 M' + fils[0] + ' 560 H' + fils[3] + '" fill="none" stroke="' + ENCRE + '" stroke-width="4" stroke-linecap="round"/>';
    fils.forEach(function (x) { o += '<path d="M' + x + ' 560 V600" stroke="' + ENCRE + '" stroke-width="4"/>' + tete(x, 660, 58, true, false); });
    o += '</g>';
    return svg('famille', o);
  }

  /* ====================================================================
     ÉTATS
     ==================================================================== */
  function visible(regle, f) {
    return String(regle).split(',').some(function (bout) {
      var b = bout.split('-'), min = +b[0], max = b.length > 1 ? +b[1] : +b[0];
      return f >= min && f <= max;
    });
  }
  function etat(nom, racine, f) {
    var s = racine.querySelector('svg'); if (!s) return;
    if (typeof f === 'number') {
      s.querySelectorAll('[data-f]').forEach(function (g) { g.classList.toggle('on', visible(g.getAttribute('data-f'), f)); });
      if (nom === 'carte') etatCarte(s, f);
    }
  }
  function vivre(nom, racine, actif) {
    var s = racine.querySelector('svg'); if (!s) return;
    s.style.setProperty('--jeu', actif ? 'running' : 'paused');
  }

  window.Dessins = { carte: carte, frise: frise, objets: objets, famille: famille, etat: etat, vivre: vivre, COULEURS: COUL };
})();
