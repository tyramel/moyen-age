/* ==========================================================================
   TOUT LE TEXTE DU SITE : « Clovis et les Mérovingiens » (CM1)
   --------------------------------------------------------------------------
   Ce fichier ne contient que du texte. Pour corriger une phrase, on la change
   ici et nulle part ailleurs. Le fichier script.md est fabriqué à partir de
   celui-ci (commande : node outils/generer-script.js).
   Chaque affirmation a sa source dans verification.md.

   Deux marques dans les phrases :
     [[mot]]  = mot essentiel, à savoir par cœur (affiché en rouge : les mots rouges du cahier)
     {{mot}}  = autre mot de la leçon à retenir (affiché en gras)
   Jetons personnels : {prenom}, {dePrenom}, {virgulePrenom}, {annee},
   {naissance} (voir « perso » plus bas).
   ========================================================================== */
window.CONTENU = {

  meta: {
    titre: "Clovis et les Mérovingiens",
    sousTitre: "La leçon d'histoire{dePrenom}",
    invitation: "Fais défiler pour commencer",
    // Préfixe de toutes les clés gardées dans le navigateur. Ne plus la changer une fois la leçon en ligne.
    cle: "lecon-clovis",
    imageBilan: "medias/bapteme.webp"
  },

  /* ------------------------------------------------------------------ */
  chapitres: [

    /* ============================ OUVERTURE ========================== */
    {
      id: "ouverture", numero: "", titre: "Clovis et les Mérovingiens",
      accroche: "Comment un jeune roi des Francs a pris presque toute la Gaule",
      pas: [
        { id: "ouv-1", t: "Il y a plus de mille cinq cents ans, au nord de la Gaule, un garçon d'environ quinze ans devient roi. Il s'appelle [[Clovis]]." },
        { id: "ouv-2", t: "Où placer Clovis sur la flèche du temps ? Tout au bout, c'est aujourd'hui. {naissance}" },
        { id: "ouv-3", t: "Tu as déjà voyagé au {{Moyen Âge}}. Il commence en 476 et se termine en 1492 : plus de mille ans." },
        { id: "ouv-4", t: "Clovis vit tout au début du Moyen Âge. Il devient roi en 482, quelques années seulement après 476." },
        { id: "ouv-vik-1", t: "Tu as peut-être entendu parler des Vikings. Ces guerriers venus du nord de l'Europe arrivent environ trois cents ans après Clovis." },
        { id: "ouv-vik-2", t: "Ils attaquent alors le royaume des Francs, le peuple de Clovis. Leurs bateaux remontent la Seine jusqu'à Paris. La Normandie leur doit son nom : les Normands, ce sont les « hommes du Nord »." },
        { id: "ouv-5", t: "Et les châteaux forts que tu connais ? Ils arrivent environ cinq cents ans après Clovis : de son temps, il n'y en a pas encore." }
      ]
    },

    /* ============================ 1. LA GAULE PARTAGÉE =============== */
    {
      id: "gaule", numero: "1", titre: "La Gaule partagée",
      accroche: "Qui vit en Gaule quand Clovis devient roi ?",
      pas: [
        { id: "gau-1", t: "Voici la {{Gaule}}. Elle ressemble à la France d'aujourd'hui, en un peu plus grand. Pendant plus de cinq cents ans, elle a fait partie de l'{{Empire romain}}, un immense territoire commandé par l'empereur." },
        { id: "gau-2", t: "Ses habitants sont les {{Gallo-Romains}}. Ils parlent latin, la langue des Romains. La plupart de leurs villes sont protégées par des remparts." },
        { id: "gau-3", t: "Dans chaque ville, un homme est très important : l'{{évêque}}. C'est le chef des chrétiens de la ville. Les habitants comptent sur lui pour les protéger." },
        { id: "gau-4", t: "Mais l'Empire romain s'affaiblit. Depuis longtemps, des peuples venus de l'autre côté de ses frontières s'installent en Gaule. Les Romains les appellent les « barbares »." },
        { id: "gau-5", t: "Pour les Romains, un barbare, c'est d'abord un étranger : quelqu'un qui ne parle pas leur langue. Les Romains se croient supérieurs à eux. Mais les barbares ne sont pas des sauvages." },
        { id: "gau-6", t: "Certains de ces peuples sont arrivés en faisant la guerre. D'autres ont reçu des terres : les Romains les leur ont données, en échange de leur aide pour défendre l'Empire." },
        { id: "gau-7", t: "En 476, il n'y a plus d'empereur romain dans l'ouest de l'Europe : c'est le début du Moyen Âge. La Gaule est alors partagée en [[plusieurs royaumes « barbares »]]." },
        { id: "gau-8", t: "Au nord vivent les [[Francs]]. Ils forment plusieurs petits royaumes. Celui de Clovis est autour de {{Tournai}}, dans l'actuelle Belgique." },
        { id: "gau-9", t: "À l'est, dans la vallée du Rhône, vivent les {{Burgondes}}. Retiens-les : la femme de Clovis viendra de chez eux." },
        { id: "gau-10", t: "Plus au nord-est, en Alsace et de l'autre côté du Rhin, vivent les {{Alamans}}." },
        { id: "gau-11", t: "Au sud et à l'ouest vivent les {{Wisigoths}}. Leur royaume est le plus grand : il va de la Loire jusqu'aux Pyrénées, et il continue en Espagne." },
        { id: "gau-12", t: "Et entre les Francs et la Loire ? C'est le royaume de {{Syagrius}}, autour de {{Soissons}}. Lui n'est pas un barbare : c'est un chef romain. Il n'y a plus d'empereur, mais Syagrius a gardé ses soldats." },
        { id: "gau-13", t: "À l'ouest vivent aussi des Bretons. Ils sont venus de Grande-Bretagne, la grande île d'en face." },
        { id: "gau-14", t: "Et les {{Ostrogoths}} ? En 482, ils ne sont pas en Gaule : bientôt, ils s'installent en Italie, à l'est. Œil de lynx : certaines cartes les montrent déjà en Provence quand Clovis devient roi, mais ils n'y arrivent qu'en 508. Sur une carte d'histoire, regarde toujours la date." },
        { id: "gau-defi", defi: "royaumes" }
      ]
    },

    /* ============================ 2. CLOVIS, ROI DES FRANCS ========== */
    {
      id: "roi", numero: "2", titre: "Clovis, roi des Francs",
      accroche: "Un jeune roi qui veut agrandir son royaume",
      pas: [
        { id: "roi-1", t: "En 482, [[Clovis]] succède à son père [[Childéric]] et devient [[roi des Francs]]. Succéder, c'est prendre la place de quelqu'un. Son royaume est encore petit, autour de Tournai." },
        { id: "roi-2", t: "Childéric avait été un allié des Romains : il avait combattu à leurs côtés." },
        { id: "roi-3", t: "Le grand-père de Clovis s'appelle [[Mérovée]]. On ne sait presque rien de lui, mais il donne son nom à toute la famille : Clovis, ses enfants, ses petits-enfants et tous leurs descendants sont les [[Mérovingiens]]." },
        { id: "roi-5", t: "Les Francs sont un peuple de guerriers. Rapidement, ils vont faire la guerre pour agrandir leur royaume et dominer les peuples voisins." },
        { id: "roi-6", t: "Leur arme la plus connue est une hache de guerre : la {{francisque}}. Ils peuvent aussi la lancer sur l'ennemi." },
        { id: "roi-7", t: "Les chefs portent parfois un casque de fer, comme celui-ci." },
        { id: "roi-8", t: "En 486, Clovis attaque Syagrius et le bat près de Soissons." },
        { id: "roi-9", t: "Puis, en quelques années, Clovis domine tout le territoire gallo-romain jusqu'à la {{Loire}}, le grand fleuve du milieu de la Gaule." },
        { id: "roi-10", t: "Après la victoire de Soissons, les Francs partagent le butin : tout ce qu'ils ont pris à l'ennemi. Chacun reçoit une part, tirée au sort. Clovis demande à garder en plus un beau vase, pris dans une église, pour le rendre à l'évêque qui le réclame." },
        { id: "roi-11", t: "Mais un soldat n'est pas d'accord. D'un coup de hache, il frappe le vase. Il crie que le roi n'aura que sa part, comme tout le monde." },
        { id: "roi-12", t: "Clovis ne dit rien. Un an plus tard, il fait aligner ses soldats pour regarder leurs armes. Il tue ce soldat d'un coup de hache, en disant : « C'est ainsi que tu as fait à Soissons avec le vase. »" },
        { id: "roi-13", t: "Un évêque, {{Grégoire de Tours}}, raconte cette histoire plus de soixante ans après la mort de Clovis. Il ne l'a pas vue lui-même : elle est peut-être en partie inventée." },
        { id: "roi-14", t: "Grégoire de Tours raconte aussi que Clovis fait tuer d'autres rois francs, même des membres de sa famille, pour prendre leurs terres. Aujourd'hui, on le voit comme un roi dur et cruel. Pourtant, Grégoire l'admire, parce que Clovis est devenu chrétien." },
        { id: "roi-defi", defi: "roi" }
      ]
    },

    /* ============================ 3. CLOVIS, ROI CHRÉTIEN =========== */
    {
      id: "chretien", numero: "3", titre: "Clovis, roi chrétien",
      accroche: "Pourquoi Clovis change de religion, et jusqu'où va son royaume",
      pas: [
        { id: "chr-1", t: "Vers 493, Clovis épouse {{Clotilde}}, une princesse burgonde. Elle prie le dieu des chrétiens ; Clovis, lui, croit en plusieurs dieux. Elle voudrait qu'il devienne chrétien, mais il hésite." },
        { id: "chr-3", t: "Un jour, pendant une bataille contre les Alamans, les soldats de Clovis sont en train de perdre." },
        { id: "chr-4", t: "Clovis prie alors le dieu de Clotilde : s'il gagne, il se fera baptiser pour devenir chrétien. Et il gagne ! En tout cas, c'est ce que raconte Grégoire de Tours." },
        { id: "chr-5", t: "Clovis a une deuxième raison de devenir chrétien. Depuis Soissons, son royaume est plein de Gallo-Romains, et ils écoutent leurs évêques. Pour être obéi, Clovis a besoin de l'aide des évêques." },
        { id: "chr-7", t: "Pour avoir le soutien des évêques, Clovis accepte de changer de religion : il se [[convertit au christianisme]]." },
        { id: "chr-8", t: "Son [[baptême]] est célébré à [[Reims]] par l'évêque [[Rémi]]. Le baptême, c'est la cérémonie qui fait entrer quelqu'un dans la religion chrétienne." },
        { id: "chr-9", t: "On retient que Clovis se convertit en [[496]], dix ans après sa victoire de Soissons. Ses soldats deviennent également chrétiens : Grégoire de Tours raconte que plus de trois mille soldats sont baptisés avec lui." },
        { id: "chr-10", t: "Clovis continue d'agrandir son royaume. En 507, il bat les Wisigoths à Vouillé, près de Poitiers. Leur roi est tué." },
        { id: "chr-11", t: "Les Wisigoths perdent presque toute leur part de la Gaule. Il ne leur reste qu'une bande de côte, au sud, et leur royaume d'Espagne." },
        { id: "chr-12", t: "Et les {{Ostrogoths}} ? Les voilà enfin en Gaule : en 508, venus d'Italie, ils prennent la Provence. Les Burgondes, eux, gardent leur royaume : Clovis ne le prend pas." },
        { id: "chr-13", t: "Compare. En pointillés, le pays des Francs quand Clovis devient roi : son royaume à lui n'en est qu'un morceau. En bleu, son royaume à sa mort : presque toute la Gaule, et une partie du pays des Alamans !" },
        { id: "chr-14", t: "À la fin de sa vie, Clovis choisit {{Paris}} pour {{capitale}} de son royaume : la ville d'où il le gouverne. Avec Clotilde, il y fait construire une église." },
        { id: "chr-15", t: "Il meurt à Paris en 511, et il est enterré dans cette église. Ses quatre fils se partagent son royaume." },
        { id: "chr-16", t: "Ses descendants, les [[Mérovingiens]], règnent sur les Francs jusqu'en 751. Plus de deux cents ans après sa mort ! Ensuite, une autre famille de rois prend leur place : celle de Charlemagne." },
        { id: "chr-17", t: "Et sais-tu d'où vient le nom de la France ? Des [[Francs]] ! La France, c'était le pays des Francs." },
        { id: "chr-defi", defi: "final" },
        { id: "fin-bilan", bilan: true }
      ]
    }
  ],

  /* ------------------------------------------------------------------
     ÉTIQUETTES posées sur les images et les schémas
     (les positions sont dans mise-en-scene.js, en % de l'image)
     ------------------------------------------------------------------ */
  etiquettes: {
    guerriers: { francs: "des guerriers francs", ville: "une ville gallo-romaine" },
    ville: { remparts: "les remparts", eveque: "l'évêque", eglise: "une église", barbares: "des guerriers barbares" },
    carte: {
      gaule: "la Gaule", francs: "[[les Francs]]", burgondes: "les Burgondes", alamans: "les Alamans", wisigoths: "les Wisigoths",
      syagrius: "le royaume de Syagrius", bretons: "les Bretons", italie: "vers l'Italie", ostrogoths: "les Ostrogoths",
      tournai: "Tournai", soissons: "Soissons", toulouse: "Toulouse", paris: "Paris", vouille: "Vouillé", loire: "la Loire",
      royaume: "le royaume de Clovis en 511", wisigoths511: "les Wisigoths"
    },
    famille: { merovee: "[[Mérovée]], le grand-père", childeric: "[[Childéric]], le père", clovis: "[[Clovis]]", fils: "ses quatre fils", tous: "[[les Mérovingiens]]" },
    objets: { francisque: "la francisque", casque: "un casque de chef" },
    vase: { vase: "le vase", clovis: "Clovis", soldat: "le soldat" },
    clotilde: { clotilde: "Clotilde", clovis: "Clovis" },
    bataille: { clovis: "Clovis", combat: "la bataille" },
    bapteme: { remi: "[[l'évêque Rémi]]", soldats: "des guerriers francs" },
    paris: { ile: "l'île de la Cité", seine: "la Seine", eglise: "une église en construction" },
    frise: {
      empire: "l'Empire romain", ma: "le Moyen Âge", clovis: "Clovis", merovingiens: "les Mérovingiens",
      vikings: "les Vikings", troisCents: "environ 300 ans",
      chateaux: "les châteaux forts", cinqCents: "environ 500 ans", auj: "aujourd'hui", naissance: "{annee} : ta naissance"
    }
  },

  /* ------------------------------------------------------------------
     TEXTES ALTERNATIFS des images (lus par les lecteurs d'écran)
     ------------------------------------------------------------------ */
  alts: {
    guerriers: "Des guerriers francs sur une colline, avec des boucliers ronds, des lances et des haches. Au loin, une ville au bord d'une rivière.",
    frise: "Une flèche du temps, de l'Empire romain à aujourd'hui : le Moyen Âge va de 476 à 1492, Clovis est roi de 482 à 511, tout au début. Les Vikings attaquent le royaume des Francs environ trois cents ans plus tard.",
    carte: "Une carte de la Gaule et de ses royaumes : les Francs au nord, le royaume de Syagrius autour de Soissons, les Alamans et les Burgondes à l'est, les Wisigoths au sud et à l'ouest, les Bretons à l'ouest.",
    ville: "Une ville gallo-romaine entourée de remparts, avec une grande église. Un évêque à la barbe blanche marche sur le chemin avec des habitants. Des guerriers armés approchent.",
    famille: "La famille de Clovis : Mérovée, son grand-père, puis Childéric, son père, puis Clovis et ses quatre fils. Tous sont des Mérovingiens.",
    objets: "Une francisque, hache de guerre au fer recourbé, et un casque de fer fait de plaques tenues par des bandes rivetées, avec deux couvre-joues.",
    vase: "Des guerriers francs partagent un butin posé sur des tapis. Un soldat lève sa hache au-dessus d'un grand vase. Clovis, en manteau rouge, tend la main.",
    clotilde: "Clotilde, une jeune reine voilée, tient une croix et parle à Clovis, assis sur un banc.",
    bataille: "Pendant une bataille, Clovis lève les bras vers le ciel. Plus bas, deux armées s'affrontent près d'une rivière.",
    bapteme: "Clovis est baptisé dans une cuve pleine d'eau. L'évêque Rémi verse l'eau sur sa tête. Autour, Clotilde et des guerriers tiennent des cierges.",
    paris: "Paris vers l'an 510 : une île entourée de remparts au milieu de la Seine, et une église en construction sur la rive.",
    bilan: "Le baptême de Clovis par l'évêque Rémi."
  },

  /* ------------------------------------------------------------------
     DÉFIS
     ------------------------------------------------------------------ */
  defis: {

    royaumes: {
      type: "lieux", titre: "Défi : les royaumes",
      consigne: "Voici la Gaule quand Clovis devient roi. Pour chaque question, touche le bon rond blanc sur la carte.",
      lieux: {
        francs: "Ici, ce sont les Francs.",
        syagrius: "Ici, c'est le royaume de Syagrius.",
        alamans: "Ici, ce sont les Alamans.",
        burgondes: "Ici, ce sont les Burgondes.",
        wisigoths: "Ici, ce sont les Wisigoths."
      },
      questions: [
        { q: "Où vivent les Francs, le peuple de Clovis ?", bon: "francs", ok: "Oui ! Les Francs vivent au nord.", indice: "Cherche tout en haut de la carte." },
        { q: "Où vivent les Wisigoths ?", bon: "wisigoths", ok: "Oui ! Leur grand royaume va de la Loire aux Pyrénées.", indice: "Leur royaume est au sud et à l'ouest. C'est le plus grand." },
        { q: "Où vivent les Burgondes ?", bon: "burgondes", ok: "Oui ! Les Burgondes vivent dans la vallée du Rhône.", indice: "Ils sont à l'est, le long du Rhône." },
        { q: "Où est le royaume de Syagrius, le chef romain ?", bon: "syagrius", ok: "Oui ! Il est autour de Soissons, entre les Francs et la Loire.", indice: "Cherche autour de Soissons, juste au sud des Francs." }
      ],
      bravo: "Tu sais qui se partage la Gaule."
    },

    roi: {
      type: "choix", titre: "Défi : le roi des Francs",
      consigne: "Trois questions sur Clovis et sa famille.",
      questions: [
        { q: "Le grand-père de Clovis, qui donne son nom à toute la famille, s'appelle…", choix: ["Childéric", "Mérovée", "Syagrius"], bon: 1, ok: "Oui ! De Mérovée vient le nom des Mérovingiens.", indices: ["Childéric, c'est son père. Cherche plus loin.", "Écoute le nom de la famille : les Méro-vingiens."] },
        { q: "En 486, près de Soissons, Clovis bat…", choix: ["les Wisigoths", "les Burgondes", "Syagrius"], bon: 2, ok: "Oui ! Il bat Syagrius, le dernier chef romain du nord de la Gaule.", indices: ["La bataille a lieu près de Soissons. Qui commande autour de Soissons ?", "C'est un chef romain, pas un peuple barbare."] },
        { q: "Après Soissons, Clovis domine le territoire gallo-romain jusqu'à…", choix: ["la Loire", "la Garonne", "la mer Méditerranée"], bon: 0, ok: "Oui ! Jusqu'à la Loire.", indices: ["C'est un fleuve, au milieu de la Gaule.", "C'est aussi là que commence le royaume des Wisigoths."] }
      ],
      bravo: "Tu connais le roi des Francs."
    },

    final: {
      type: "saisie", titre: "Le grand défi",
      consigne: "Six questions sur toute la leçon. Écris le mot qui manque. Prends ton temps.",
      items: [
        { q: "Le peuple de Clovis, ce sont les…", reponses: ["Francs", "les Francs"], pieges: { "Français": "Presque ! Le nom de la France vient d'eux, mais eux s'appellent autrement. C'est plus court.", "France": "Presque ! La France, c'est le pays qui prendra leur nom bien plus tard. Ici, on cherche le nom du peuple." }, leurres: ["Gaulois", "Romains"], indice: "C'est aussi le début du mot « France »." },
        { q: "Clotilde est une princesse…", reponses: ["burgonde", "burgondes"], pieges: { "burgande": "Presque ! On écrit « burgonde », avec un o : bur-gon-de." }, leurres: ["romaine", "wisigothe"], indice: "Elle vient du royaume de la vallée du Rhône." },
        { q: "Pendant la bataille contre les Alamans, Clovis promet que, s'il gagne, il se fera…", reponses: ["baptiser"], pieges: { "batiser": "Presque ! N'oublie pas le p qu'on n'entend pas : bap-ti-ser, comme « baptême »." }, leurres: ["couronner", "marier"], indice: "C'est le verbe qui va avec « baptême »." },
        { q: "Clovis est baptisé par l'évêque Rémi, dans la ville de…", reponses: ["Reims"], leurres: ["Paris", "Soissons"], indice: "C'est la ville de l'évêque Rémi. Elle commence par la même lettre que son nom." },
        { q: "On retient que Clovis se convertit au christianisme en…", nombre: true, reponses: ["496"], leurres: ["486", "507"], indice: "C'est dix ans après la bataille de Soissons (486)." },
        { q: "À la fin de sa vie, Clovis choisit Paris pour… de son royaume.", reponses: ["capitale"], pieges: { "capital": "Presque ! Il manque une lettre à la fin : on écrit « capitale », avec un e.", "capitaine": "Attention : un capitaine, c'est un chef de soldats. Ici, on cherche le mot pour la ville d'où l'on gouverne." }, leurres: ["frontière", "forteresse"], indice: "C'est la ville d'où l'on gouverne un royaume ou un pays." }
      ],
      bravo: "Tu as relevé le grand défi."
    }
  },

  /* ------------------------------------------------------------------
     BILAN FINAL
     ------------------------------------------------------------------ */
  bilan: {
    titre: "Bravo{virgulePrenom} !",
    intro: "Voici ce que tu sais maintenant.",
    points: [
      "Quand l'Empire romain disparaît à l'ouest, la Gaule est partagée en [[plusieurs royaumes « barbares »]] : les [[Francs]] au nord, les Burgondes et les Alamans à l'est, les Wisigoths au sud et à l'ouest. Les Ostrogoths, eux, s'installent en Italie, à l'est, et prennent la Provence en 508.",
      "En 482, [[Clovis]] succède à son père [[Childéric]] et devient [[roi des Francs]]. Son grand-père [[Mérovée]] donne son nom à la famille : les [[Mérovingiens]].",
      "Clovis bat Syagrius près de Soissons en 486, puis domine le territoire gallo-romain jusqu'à la Loire. En 507, il bat les Wisigoths. À sa mort, en 511, il règne sur presque toute la Gaule.",
      "Clovis épouse Clotilde, une princesse burgonde chrétienne. Pour avoir le soutien des évêques, il se [[convertit au christianisme]] : on retient la date de [[496]]. Son [[baptême]] est célébré à [[Reims]] par l'évêque [[Rémi]]."
    ],
    idee: "Et garde une dernière idée : le nom de la France vient de celui des Francs, le peuple de Clovis.",
    sceaux: "Tes sceaux",
    allerDefi: "Il manque un défi pour ce sceau : « {titre} ». Touche pour y aller.",
    allerChapitre: "Revoir le chapitre {numero} : {titre}",
    recommencer: "Tout recommencer",
    recommencerSur: "Sûr ? Appuie encore pour tout effacer",
    credits: "Textes vérifiés d'après Grégoire de Tours et les encyclopédies Larousse et Universalis. Cartes dessinées d'après Natural Earth ; les frontières sont approximatives. Images créées avec une intelligence artificielle (Krea), puis vérifiées une à une."
  },

  /* ------------------------------------------------------------------
     DIPLÔME (fond peint, texte écrit par le site dans un canevas, 1184 × 896)
     ------------------------------------------------------------------ */
  diplome: {
    fond: "medias/diplome.webp",
    section: "Ton diplôme",
    titre: "Diplôme",
    sousTitre: "de Clovis et des Mérovingiens",
    decerne: "décerné à",
    motif: ["pour avoir suivi Clovis", "de Tournai jusqu'à Paris"],
    date: "le {date}",
    enregistrer: "Enregistrer le diplôme",
    alt: "Ton diplôme, avec ton prénom et les sceaux que tu as gagnés.",
    note: "Les sceaux gagnés s'impriment en rouge. Il en manque ? Touche un sceau gris, plus haut : il t'emmène au défi qui manque.",
    horsLigne: "Les sceaux gagnés s'impriment en rouge. Pour enregistrer ton diplôme, ouvre la leçon en ligne.",
    fichier: "diplome-clovis"
  },

  /* ------------------------------------------------------------------
     ACCUEIL : le prénom et l'année de naissance (demandés une seule fois)
     ------------------------------------------------------------------ */
  accueil: {
    titre: "Avant de partir",
    prenom: "Ton prénom",
    annee: "Ton année de naissance",
    choisir: "Choisis",
    partir: "C'est parti",
    passer: "Passer",
    annuler: "Annuler",
    note: "Tes réponses restent dans ce navigateur. Elles ne sont envoyées nulle part."
  },
  perso: {
    naissance: "Le point rouge, c'est ton année de naissance : {annee}.",
    naissanceSans: "C'est là que tu vis."
  },

  /* ------------------------------------------------------------------
     MODE D'EMPLOI : la carte montrée une fois, au tout début
     (pas de voix dans cette première version : le moteur cache ce qui la concerne)
     ------------------------------------------------------------------ */
  tuto: {
    avant: "Dernière chose avant de partir",
    titre: "Comment avancer",
    souris: "Fais rouler la {{molette}} de ta souris pour avancer dans la leçon.",
    clavier: "Ou utilise les {{flèches}} du clavier : ↓ pour avancer, ↑ pour revenir.",
    doigt: "Fais glisser ton {{doigt}} vers le haut pour avancer dans la leçon.",
    fleche: "Ou touche la {{flèche}}, en bas à droite de l'écran.",
    voix: "Une {{voix}} peut te lire la leçon. Tu pourras l'allumer ou l'éteindre avec le bouton qui brille, en bas à droite.",
    ecouter: "Écouter la voix",
    lire: "Lire sans la voix",
    partir: "C'est parti",
    aide: "Comment ça marche ?",
    bulle: "Touche-moi pour entendre la voix"
  },

  /* ------------------------------------------------------------------
     RÉACTIONS DE LA VOIX dans les défis (pas de voix dans cette version)
     ------------------------------------------------------------------ */
  reactions: {
    bravo: ["Bravo !", "Bien joué !", "Exactement !"],
    presque: ["Presque !"],
    dommage: ["Dommage, essaie encore !"],
    sceau: ["Tu as gagné le sceau !"]
  },

  /* ------------------------------------------------------------------
     PETITS TEXTES DE L'INTERFACE
     ------------------------------------------------------------------ */
  ui: {
    chapitre: "Chapitre",
    defiler: "Fais défiler",
    valider: "Valider",
    suivante: "Question suivante",
    question: "Question",
    sur: "sur",
    continuer: "Défi réussi. Fais défiler pour continuer.",
    versBilan: "Tu as fini le grand défi ! Descends voir tout ce que tu as appris, et ton diplôme.",
    voirBilan: "Voir mon bilan et mon diplôme",
    passageSuivant: "Passage suivant",
    passer: "Tu peux aussi continuer à défiler et revenir plus tard.",
    reprendre: "Reprendre là où tu en étais",
    pasToi: "Tu n'es pas {prenom} ?",
    voix: "Lire à voix haute",
    voixOff: "Arrêter la lecture à voix haute",
    reviser: "Réviser uniquement les défis",
    revision: "Révision : les défis seulement",
    quitterRevision: "Quitter la révision",
    ecris: "Écris ta réponse ici",
    exact: "Exact !",
    presque: "Oui ! Et voici la bonne orthographe : « {forme} ».",
    autres: "On peut dire aussi : {formes}.",
    pasTout: "Pas tout à fait.",
    indice1: "Un indice : {indice}",
    indice2: "Le mot commence par « {debut} » et compte {n} lettres.",
    indice3: "Voici trois propositions. Laquelle est la bonne ?",
    solution: "La réponse était « {forme} ». Tu la retrouveras plus haut dans le parcours.",
    choisis: "Touche un numéro sur l'image.",
    numero: "Numéro {n} : comment s'appelle cette partie ?",
    trouves: "{n} sur {total}",
    dejaTrouve: "Déjà trouvé : {forme}.",
    essaieEncore: "Essaie encore.",
    ordreOk: "Bien ! Et ensuite ?",
    sceau: "Sceau gagné",
    menu: "Aller au chapitre",
    lexiqueRouge: "En rouge : les mots essentiels, à savoir par cœur. En gras : les autres mots à retenir.",
    sceauPremier: "Un sceau est une marque imprimée dans de la cire. Tu en gagnes un à chaque chapitre réussi.",
    autreLieu: "« {forme} », c'est un autre royaume. Essaie encore.",
    termine: "Terminer",
    trouveAussi: "Tu as gagné le sceau. Tu peux chercher les noms qui restent, ou continuer à défiler.",
    // notes sous une légende (clé « note » dans mise-en-scene.js)
    approx: "Frontières approximatives : on ne les connaît pas exactement.",
    annee: "Certains livres disent 481 : on ne connaît pas l'année exacte, à un an près.",
    bataille: "On ne sait pas exactement où ni en quelle année a eu lieu cette bataille.",
    date496: "On retient 496, mais les historiens hésitent : le baptême a peut-être eu lieu quelques années plus tard."
  }
};
