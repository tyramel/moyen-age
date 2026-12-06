/* ==========================================================================
   MISE EN SCÈNE : ce que la caméra montre à chaque pas.
   Aucun texte ici (il est dans contenu.js). Les positions sont en pourcentage
   de l'image : [x, y]. Une caméra s'écrit [x, y, zoom] : le point visé et le
   grossissement (1 = toute la largeur de l'image). Deux valeurs de plus,
   facultatives, donnent l'ancre à l'écran : [x, y, zoom, ancreX, ancreY].
   Règles des étiquettes : un point entre 12 % et 85 % de la largeur ;
   une étiquette ne cache jamais ce qu'elle nomme, une autre étiquette, une zone
   à toucher ni la légende (contrôle automatique aux trois tailles d'écran).
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Les décors ---------- */
  window.SCENES = {
    guerriers: { type: 'image', src: 'medias/guerriers.webp',
      points: { francs: [57, 29], ville: [19, 27] } },
    ville: { type: 'image', src: 'medias/ville.webp',
      points: { remparts: [61, 40], eveque: [37, 51], eglise: [75, 18], barbares: [55, 59] } },
    vase: { type: 'image', src: 'medias/vase.webp',
      points: { vase: [41, 38], clovis: [28, 31], soldat: [53, 32] } },
    clotilde: { type: 'image', src: 'medias/clotilde.webp',
      points: { clotilde: [37.5, 15], clovis: [68, 21] } },
    bataille: { type: 'image', src: 'medias/bataille.webp',
      points: { clovis: [23, 27], combat: [66, 50] } },
    bapteme: { type: 'image', src: 'medias/bapteme.webp',
      points: { remi: [67, 18], soldats: [85, 38] } },
    paris: { type: 'image', src: 'medias/paris.webp',
      points: { ile: [41, 38], seine: [21, 58], eglise: [79, 48] } },
    frise: { type: 'planche', dessin: 'frise', points: {} },
    famille: { type: 'planche', dessin: 'famille',
      points: { merovee: [26.3, 25], childeric: [51.3, 50, 'bas'], clovis: [76.3, 50, 'bas'], fils: [73.75, 81, 'bas'], tous: [50, 16.7] } },
    objets: { type: 'planche', dessin: 'objets',
      points: { francisque: [52, 64.2, 'bas'], casque: [70.6, 78, 'bas'] } },
    // la carte : les étiquettes des royaumes servent aussi de zones à toucher pendant le défi
    carte: { type: 'planche', dessin: 'carte',
      points: {
        gaule: [56, 52], francs: [70, 13], syagrius: [60, 30, 'bas'], alamans: [83, 31], burgondes: [70.5, 52], wisigoths: [56, 63],
        bretons: [40, 33], italie: [84, 64], ostrogoths: [74.5, 74], wisigoths511: [60, 85], royaume: [57, 44],
        tournai: [63.1, 13.7, 'bas'], soissons: [62.9, 24.8], toulouse: [56.3, 77.5], paris: [59.5, 29.7], vouille: [51.8, 49.8], loire: [53.6, 43]
      },
      // les boutons du défi, un peu écartés des étiquettes : l'étiquette révélée ne cache jamais une autre zone
      cibles: { francs: [70, 16], syagrius: [57, 25], alamans: [83, 31], burgondes: [70.5, 52], wisigoths: [56, 63] } }
  };

  /* ---------- Les pas ---------- */
  var FIT = { fit: true, bas: 0.34 };        // image entière, au-dessus du panneau de défi
  var GAULE = [57, 46, 1.12, 0.6, 0.45];      // toute la Gaule, à droite de la légende
  var NORD = [64, 24, 1.7, 0.6, 0.42];        // le nord : Tournai, Soissons
  var FRISE = [50, 45, 1], FRISE_PRES = [15, 47, 3];
  window.MISE_EN_SCENE = {
    /* Ouverture */
    'ouverture-titre': { s: 'guerriers', cam: [50, 50, 1] },
    'ouv-1': { s: 'guerriers', cam: [55, 40, 1.3], et: ['francs'] },
    'ouv-2': { s: 'frise', cam: FRISE, f: 1 },
    'ouv-3': { s: 'frise', cam: FRISE, f: 2 },
    'ouv-4': { s: 'frise', cam: FRISE_PRES, f: 3 },
    'ouv-vik-1': { s: 'frise', cam: FRISE, f: 7 },
    'ouv-vik-2': { s: 'frise', cam: FRISE, f: 7 },
    'ouv-5': { s: 'frise', cam: FRISE, f: 4 },

    /* 1. La Gaule partagée */
    'gaule-titre': { s: 'carte', cam: GAULE, f: 0 },
    'gau-1': { s: 'carte', cam: GAULE, f: 1, et: ['gaule'] },
    'gau-2': { s: 'ville', cam: [58, 42, 1.2], et: ['remparts'] },
    'gau-3': { s: 'ville', cam: [42, 45, 1.5], et: ['eveque'] },
    'gau-4': { s: 'ville', cam: [56, 52, 1.4], et: ['barbares'] },
    'gau-5': { s: 'guerriers', cam: [52, 42, 1.15] },
    'gau-6': { s: 'ville', cam: [50, 45, 1.05] },
    'gau-7': { s: 'carte', cam: GAULE, f: 2, note: 'approx' },
    'gau-8': { s: 'carte', cam: NORD, f: 3, et: ['francs', 'tournai'] },
    'gau-9': { s: 'carte', cam: GAULE, f: 4, et: ['burgondes'] },
    'gau-10': { s: 'carte', cam: GAULE, f: 5, et: ['alamans'] },
    'gau-11': { s: 'carte', cam: GAULE, f: 6, et: ['wisigoths', 'toulouse'] },
    'gau-12': { s: 'carte', cam: NORD, f: 7, et: ['syagrius', 'soissons'] },
    'gau-13': { s: 'carte', cam: GAULE, f: 8, et: ['bretons'] },
    'gau-14': { s: 'carte', cam: GAULE, f: 9, et: ['italie'] },
    'gau-defi': { s: 'carte', cam: FIT, f: 9 },

    /* 2. Clovis, roi des Francs */
    'roi-titre': { s: 'guerriers', cam: [50, 50, 1] },
    'roi-1': { s: 'carte', cam: NORD, f: 10, et: ['tournai'], note: 'annee' },
    'roi-2': { s: 'famille', cam: [50, 50, 1], f: 1, et: ['childeric', 'clovis'] },
    'roi-3': { s: 'famille', cam: [50, 50, 1], f: 3, et: ['merovee', 'tous', 'fils'] },
    'roi-5': { s: 'guerriers', cam: [55, 45, 1.2], et: ['francs'] },
    'roi-6': { s: 'objets', cam: [50, 50, 1], f: 1, et: ['francisque'] },
    'roi-7': { s: 'objets', cam: [50, 50, 1], f: 2, et: ['francisque', 'casque'] },
    'roi-8': { s: 'carte', cam: NORD, f: 11, et: ['soissons'] },
    'roi-9': { s: 'carte', cam: GAULE, f: 12, et: ['loire'] },
    'roi-10': { s: 'vase', cam: [45, 50, 1.25], et: ['vase'] },
    'roi-11': { s: 'vase', cam: [50, 40, 1.45], et: ['soldat'] },
    'roi-12': { s: 'vase', cam: [38, 45, 1.3], et: ['clovis'] },
    'roi-13': { s: 'vase', cam: [50, 50, 1] },
    'roi-14': { s: 'guerriers', cam: [62, 45, 1.1] },
    'roi-defi': { s: 'guerriers', cam: [50, 36, 1.05] },

    /* 3. Clovis, roi chrétien */
    'chretien-titre': { s: 'clotilde', cam: [50, 50, 1] },
    'chr-1': { s: 'clotilde', cam: [55, 38, 1.15], et: ['clotilde', 'clovis'] },
    'chr-3': { s: 'bataille', cam: [62, 62, 1.5], et: ['combat'] },
    'chr-4': { s: 'bataille', cam: [22, 45, 1.8], et: ['clovis'], note: 'bataille' },
    'chr-5': { s: 'ville', cam: [42, 45, 1.4], et: ['eveque'] },
    'chr-7': { s: 'bapteme', cam: [55, 45, 1.1] },
    'chr-8': { s: 'bapteme', cam: [55, 35, 1.3], et: ['remi'] },
    'chr-9': { s: 'bapteme', cam: [70, 40, 1.3], et: ['soldats'], note: 'date496' },
    'chr-10': { s: 'carte', cam: GAULE, f: 14, et: ['vouille'] },
    'chr-11': { s: 'carte', cam: GAULE, f: 15, et: ['wisigoths511'] },
    'chr-12': { s: 'carte', cam: GAULE, f: 16, et: ['ostrogoths'] },
    'chr-13': { s: 'carte', cam: GAULE, f: 17, et: ['royaume'], note: 'approx' },
    'chr-14': { s: 'paris', cam: [45, 45, 1.15], et: ['ile', 'seine'] },
    'chr-15': { s: 'paris', cam: [70, 50, 1.35], et: ['eglise'] },
    'chr-16': { s: 'frise', cam: FRISE_PRES, f: 6 },
    'chr-17': { s: 'carte', cam: GAULE, f: 18, et: ['paris'] },
    'chr-defi': { s: 'bapteme', cam: [55, 30, 1.05] }
  };
})();
