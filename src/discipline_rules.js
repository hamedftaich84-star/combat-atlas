/**
 * Moteur Réglementaire et Pédagogique des 16 Disciplines Martiales
 * Garantit que chaque technique affiche des phases, des cibles anatomiques
 * et des points de vigilance STRICTEMENT conformes aux règles officielles de sa discipline
 * et à la mécanique exacte du coup ou de la prise.
 */

export const DISCIPLINE_RULES = {
  'boxe-anglaise': {
    armes_autorisees: 'Poings uniquement (avec gants réglementaires).',
    armes_interdites: 'Pieds, genoux, coudes, tête, saisies, projections et combat au sol.',
    zones_autorisees: 'Visage (face et côtés) et buste uniquement AU-DESSUS de la ceinture (menton, mâchoire, tempe, plexus, côtes, foie).',
    zones_interdites: 'Tout coup sous la ceinture (cuisses, jambes, bas-ventre), nuque, arrière de la tête et dos (reins).'
  },
  'muay-thai': {
    armes_autorisees: 'Les 8 membres : poings, pieds, tibias, genoux et coudes + clinch debout et balayages réglementaires.',
    armes_interdites: 'Coups de tête, combat au sol, soumissions articulaires, clés et projections de hanche type judo.',
    zones_autorisees: 'Tête, buste, côtes, foie, cuisses et mollets (low kicks, middle kicks, high kicks, genoux, coudes).',
    zones_interdites: 'Parties génitales, colonne vertébrale, gorge et coups sur un adversaire au sol.'
  },
  'savate-boxe-francaise': {
    armes_autorisees: 'Poings (gants) et pieds uniquement avec la chaussure (pointe, dessus, talon, tranche).',
    armes_interdites: 'Frappes avec le tibia, coups de genou, coups de coude, saisies, clinch et projections.',
    zones_autorisees: 'Visage, buste, jambes (cuisses et bas de jambe en fouetté bas ou coup de pied bas).',
    zones_interdites: 'Parties génitales, nuque, dos, coups portés avec le tibia ou le genou, et toute saisie.'
  },
  'karate': {
    armes_autorisees: 'Poings, tranchant de main, coudes (selon style) et pieds (coups frontaux, circulaires, latéraux, retournés).',
    armes_interdites: 'En Karaté sportif WKF : frappes sous la ceinture (cuisses interdites), coups de tête et combat au sol prolongé. En Kyokushin : coups de poing au visage interdits.',
    zones_autorisees: 'Tête/visage (Jodan) et buste/abdomen (Chudan) ; jambes (Gedan) uniquement en Kyokushin plein contact.',
    zones_interdites: 'Parties génitales, articulations en torsion, gorge, nuque et colonne vertébrale.'
  },
  'taekwondo': {
    armes_autorisees: 'Coups de pied (majoritaires, toutes hauteurs au-dessus de la ceinture) et coup de poing direct au plastron uniquement.',
    armes_interdites: 'Coups de poing au visage (en WT olympique), coups de pied sous la ceinture (cuisses/jambes interdites), genoux, coudes et projections.',
    zones_autorisees: 'Plastron (torse/abdomen protégé) aux poings et pieds ; tête/casque aux pieds uniquement.',
    zones_interdites: 'Tout coup sous la ceinture (jambes, cuisses, bas-ventre), dos et frappes de poing au visage (WT).'
  },
  'wing-chun': {
    armes_autorisees: 'Frappes courtes de poing en chaîne, paumes, doigts, coudes, blocages simultanés (trapping) et coups de pied bas.',
    armes_interdites: 'Art de self-défense non compétitif (pas de règles sportives strictes, entraînement sécurisé sur mannequin et en Chi Sao).',
    zones_autorisees: 'Ligne centrale : visage, gorge, sternum, côtes, bas-ventre et genoux/tibias sur coups de pied bas.',
    zones_interdites: 'En pratique de club/Chi Sao : contrôle strict pour ne pas blesser les yeux, la gorge ou les genoux.'
  },
  'lethwei': {
    armes_autorisees: 'Les 9 membres : poings (bandés sans gants), pieds, tibias, genoux, coudes ET coups de tête + projections debout.',
    armes_interdites: 'Combat prolongé au sol et soumissions articulaires.',
    zones_autorisees: 'Ensemble du corps debout : tête, buste, jambes (cuisses/mollets).',
    zones_interdites: 'Parties génitales, morsures, doigts dans les yeux et frappes sur adversaire tombé au sol.'
  },
  'jiu-jitsu-bresilien': {
    armes_autorisees: 'Projections/amenées au sol, contrôles positionnels, renversements (sweeps), étranglements et clés articulaires.',
    armes_interdites: 'TOUTE frappe (poings, pieds, coudes, genoux, tête) est strictement interdite en JJB sportif.',
    zones_autorisees: 'Contrôle du corps (hanches, épaules, dos), cou (étranglements sanguins) et articulations (coude, épaule, poignet, genou, cheville selon ceinture).',
    zones_interdites: 'Toute percussion, slams (projeter pour casser une soumission), torsion cervicale (neck crank) et clés de talon en kimono (IBJJF).'
  },
  'judo': {
    armes_autorisees: 'Projections debout (Nage-waza), immobilisations au sol (Osae-komi), étranglements (Shime-waza) et clés de COUDE uniquement (Kansetsu-waza).',
    armes_interdites: 'Toute frappe, saisies directes des jambes debout (règles FIJ actuelles), clés de jambes/genoux/chevilles/épaules et torsions cervicales.',
    zones_autorisees: 'Saisie du judogi (revers, manches), déséquilibre du centre de gravité, cou (étranglements) et articulation du coude uniquement.',
    zones_interdites: 'Frappes, saisie directe du pantalon en attaque debout, clés sur les genoux, chevilles, doigts ou colonne vertébrale.'
  },
  'lutte': {
    armes_autorisees: 'Amenées au sol, projections, souplesses, contrôles et retournements pour amener les deux épaules adverses au tapis (tombé).',
    armes_interdites: 'TOUTE frappe et TOUTE soumission (étranglements et clés articulaires strictement interdits). En Gréco-Romaine : toute saisie sous la ceinture est interdite.',
    zones_autorisees: 'Lutte Libre : tout le corps (buste, bras, hanches, jambes/chevilles). Lutte Gréco-Romaine : haut du corps au-dessus de la ceinture uniquement.',
    zones_interdites: 'Frappes, étranglements, clés articulaires, et saisies de jambes en Lutte Gréco-Romaine.'
  },
  'sambo': {
    armes_autorisees: 'Sambo Sportif : projections (saisie de kurtka et jambes autorisées), immobilisations, clés de bras ET clés de jambes (genou, tendon d’Achille, mollet). Combat Sambo : ajoute frappes + étranglements.',
    armes_interdites: 'En Sambo Sportif : frappes, étranglements et clés de talon en torsion (Heel Hook) sont interdits.',
    zones_autorisees: 'Saisie de la veste (kurtka), ceinture et jambes ; clés sur bras, épaules, genoux, tendons d’Achille et mollets.',
    zones_interdites: 'En Sambo Sportif : étranglements, frappes, torsions de la colonne vertébrale et Heel Hooks.'
  },
  'mma': {
    armes_autorisees: 'Combinaison complète debout et au sol : poings (mitaines 4 oz), pieds, tibias, genoux, coudes, lutte, projections et soumissions.',
    armes_interdites: 'Coups de tête, frappes à la nuque/colonne vertébrale, parties génitales, doigts dans les yeux et coups de pied/genou à la tête d’un adversaire au sol (règles unifiées).',
    zones_autorisees: 'Tête, buste, jambes (cuisses et mollets) en percussion ; tout le corps en lutte et soumissions.',
    zones_interdites: 'Arrière du crâne, colonne vertébrale, gorge, parties génitales, petites articulations (doigts/orteils) et saisie du grillage de la cage.'
  },
  'krav-maga': {
    armes_autorisees: 'Système de self-défense sans règles sportives : paumes, poings, coudes, genoux, pieds, défenses contre saisies et désarmements.',
    armes_interdites: 'Aucune restriction en situation de légitime défense réelle ; en entraînement, port de protections et contrôle strict des zones vitales.',
    zones_autorisees: 'Points vitaux immédiats : parties génitales, yeux, gorge, menton, genoux, tibias et mains armées.',
    zones_interdites: 'En entraînement de club : frappes non contrôlées sur les yeux, la trachée ou les articulations.'
  },
  'jeet-kune-do': {
    armes_autorisees: 'Frappes directes d’interception (poings, doigts/paumes), coups de pied bas/obliques, piégeage des mains (trapping) et transitions courtes.',
    armes_interdites: 'Philosophie martiale de combat libre/self-défense (non conçue pour la compétition à points).',
    zones_autorisees: 'Cibles les plus proches : yeux/visage, gorge, sternum, côtes, genou avant (oblique kick) et tibia.',
    zones_interdites: 'Contrôle impératif à l’entraînement sur les frappes au genou et aux yeux.'
  },
  'capoeira': {
    armes_autorisees: 'Coups de pied circulaires, retournés et acrobatiques, balayages (Rasteira), esquives au sol et déplacements fluides (Ginga).',
    armes_interdites: 'Dans la Roda traditionnelle : pas de combat au sol prolongé, pas de soumissions, ni de frappes brutales de boxe anglaise.',
    zones_autorisees: 'Jeu debout à distance : esquives et coups de pied dirigés vers le buste, la tête ou les appuis au sol (balayages).',
    zones_interdites: 'Saisies prolongées, clés articulaires, coups de coude/genou violents dans la roda conviviale.'
  },
  'aikido': {
    armes_autorisees: 'Contrôles articulaires (poignets, coudes, épaules), déséquilibres circulaires et projections (Nage-waza) sans compétition.',
    armes_interdites: 'Art martial non compétitif : aucune percussion violente destinée au KO, aucune clé de jambe.',
    zones_autorisees: 'Poignets, coudes, épaules, axe de gravité et nuque/tête en guidage circulaire (Irimi-Nage).',
    zones_interdites: 'Coups de pied bas, frappes de KO, étranglements de compétition et opposition en force brute.'
  }
};

export class DisciplineRulesEngine {
  static getRules(disciplineId) {
    return DISCIPLINE_RULES[disciplineId] || null;
  }

  /**
   * Produit une analyse 100 % exacte de la technique (3 phases, cibles exactes, vigilance réglementaire)
   * en fonction de la discipline ET du geste précis.
   */
  static analyzeTechnique(disciplineId, categoryKey, tech) {
    const disc = (disciplineId || '').toLowerCase();
    const nom = (tech?.nom || '').toLowerCase();
    const trad = (tech?.trad || '').toLowerCase();
    const desc = (tech?.desc || '').toLowerCase();
    const text = `${nom} ${trad} ${desc}`;

    // =========================================================================
    // 1. BOXE ANGLAISE (Poings uniquement, strictement AU-DESSUS de la ceinture)
    // =========================================================================
    if (disc === 'boxe-anglaise') {
      if (text.includes('jab')) {
        return {
          p1: 'Garde haute hermétique, menton rentré, léger transfert du poids vers l’appui avant sans télégraphier le mouvement.',
          p2: 'Projection linéaire rapide du poing avant avec pronation de l’avant-bras ; l’épaule avant remonte pour couvrir la mâchoire.',
          p3: 'Impact sec des deux premières phalanges puis rappel immédiat du gant à la pommette.',
          targets: 'Visage uniquement : nez, menton, arcades ou garde adverse (au-dessus de la ceinture).',
          vigilance: 'Règle Boxe Anglaise : frappes exclusivement aux poings et strictement au-dessus de la ceinture. Garder la main arrière collée à la mâchoire.'
        };
      }
      if (text.includes('cross') || text.includes('straight')) {
        return {
          p1: 'Appui solide sur l’avant-pied arrière, genoux légèrement fléchis, garde haute en place.',
          p2: 'Pivot du pied arrière et rotation des hanches/épaules propulsant le poing arrière en ligne droite.',
          p3: 'Extension complète dans l’axe poignet-coude-épaule avec épaule protégeant le menton.',
          targets: 'Menton, mâchoire ou plexus solaire (strictement au-dessus de la ceinture).',
          vigilance: 'Ne pas se pencher au-delà du pied avant et ne jamais frapper sous la ceinture ni derrière la tête.'
        };
      }
      if (text.includes('body shot') || text.includes('liver') || text.includes('shovel')) {
        return {
          p1: 'Changement de niveau par flexion des jambes (pas en cassant le dos) et décalage léger sur l’extérieur.',
          p2: 'Rotation courte et sèche du buste avec coude plié à 90° en angle légèrement ascendant (45°).',
          p3: 'Pénétration courte sur l’hypochondre droit (foie) ou les côtes flottantes, puis remontée immédiate en garde.',
          targets: 'Foie (hypochondre droit), plexus solaire et côtes flottantes (toujours au-dessus de la ceinture).',
          vigilance: 'Veiller à frapper strictement au-dessus de la ligne de ceinture (coup bas interdit) et protéger le menton avec la main opposée.'
        };
      }
      if (text.includes('uppercut')) {
        return {
          p1: 'Courte distance, flexion des jambes pour charger l’impulsion vers le haut sans descendre la main trop bas.',
          p2: 'Extension explosive des jambes et rotation de la hanche faisant remonter le poing verticalement, paume vers soi.',
          p3: 'Impact remontant entre les gants adverses vers le menton ou le plexus, puis retour rapide en garde.',
          targets: 'Menton (dessous de la mâchoire) ou plexus solaire (strictement au-dessus de la ceinture).',
          vigilance: 'Ne pas armer l’uppercut en baissant la main sous la taille, ce qui exposerait votre visage à un crochet.'
        };
      }
      if (text.includes('hook') || text.includes('crochet') || text.includes('overhand')) {
        return {
          p1: 'Transfert de poids sur la jambe concernée, coude levé à hauteur d’épaule (90°) pour un crochet compact.',
          p2: 'Rotation simultanée du pied, de la hanche et du tronc en arc horizontal court (ou plongeant pour l’Overhand).',
          p3: 'Impact sur la mâchoire ou la tempe puis freinage contrôlé sans croiser les appuis.',
          targets: 'Mâchoire latérale, tempe ou menton (visage et buste au-dessus de la ceinture uniquement).',
          vigilance: 'Éviter le crochet trop large (« coup de poing téléphoné ») et garder l’autre main verrouillée à la tempe.'
        };
      }
      // Défenses & déplacements Boxe Anglaise
      return {
        p1: 'Lecture des épaules adverses à distance de boxe, genoux souples et menton protégé.',
        p2: 'Décalage latéral de la tête (Slip), flexion en U sous les crochets (Bob & Weave), retrait de buste ou enroulement d’épaule (Philly Shell).',
        p3: 'Sortie hors de l’axe d’attaque avec charge immédiate du poids pour déclencher un contre au poing.',
        targets: 'Défense contre les directs, crochets et uppercuts adverses visant la tête et le buste.',
        vigilance: 'Ne jamais esquiver en reculant tout droit ni en baissant la tête sous la ceinture adverse (interdit en boxe).'
      };
    }

    // =========================================================================
    // 2. MUAY-THAÏ (8 membres : poings, pieds, tibias, genoux, coudes + clinch)
    // =========================================================================
    if (disc === 'muay-thai') {
      if (text.includes('teep')) {
        return {
          p1: 'Montée haute et rapide du genou vers la poitrine en gardant les mains hautes.',
          p2: 'Extension de la hanche vers l’avant pour projeter la plante du pied ou le bol du pied en piston.',
          p3: 'Poussée sèche stoppant l’avancée adverse puis repos équilibré en garde thaïlandaise.',
          targets: 'Abdomen, plexus solaire, hanche ou cuisse haute (pour casser le rythme).',
          vigilance: 'Ne pas se pencher trop en arrière et ramener la jambe vite pour éviter la saisie de pied.'
        };
      }
      if (text.includes('khaa') || text.includes('low kick')) {
        return {
          p1: 'Pas d’ouverture léger à 45° sur la jambe d’appui pour libérer la rotation des hanches.',
          p2: 'Pivot du pied d’appui et balancier du bras opposé propulsant le tibia en trajectoire descendante/horizontale.',
          p3: 'Percussion lourde avec la partie basse du tibia dans la cuisse adverse puis retour en garde.',
          targets: 'Cuisse extérieure (quadriceps / vaste externe) ou intérieur de cuisse.',
          vigilance: 'Frapper avec le tibia (pas le dessus du pied) et garder la main opposée haute contre un contre en direct.'
        };
      }
      if (text.includes('karn kor') || text.includes('high kick') || text.includes('chiang')) {
        return {
          p1: 'Ouverture du pied d’appui, hanche souple et bras de garde levé.',
          p2: 'Rotation complète du bassin et fouetté de la jambe en trajectoire diagonale montante.',
          p3: 'Impact du tibia sur les côtes (Tei Chiang) ou le cou/tempe (Tei Karn Kor) puis retour rapide en appui.',
          targets: text.includes('karn kor') || text.includes('high') ? 'Cou (carotide), mâchoire ou tempe.' : 'Côtes flottantes, foie ou bras de garde (zone médiane).',
          vigilance: 'Maintenir le menton couvert par l’épaule et anticiper un éventuel blocage tibial (Bang) ou une saisie.'
        };
      }
      if (text.includes('sok') || text.includes('coude')) {
        return {
          p1: 'Fermeture de la distance au corps-à-corps ou en entrée de clinch, main relâchée près de la poitrine.',
          p2: 'Rotation explosive des hanches et des épaules propulsant la pointe du coude (horizontale, descendante, remontante ou retournée).',
          p3: 'Impact tranchant de l’olécrâne à très courte distance, immédiatement suivi d’un contrôle de garde ou de clinch.',
          targets: 'Arcades sourcilières, tempe, mâchoire ou menton (courte distance).',
          vigilance: 'Protéger son propre visage avec la main opposée : à distance de coude, l’adversaire peut riposter au même instant.'
        };
      }
      if (text.includes('khao') || text.includes('genou')) {
        return {
          p1: 'Ancrage en clinch (ou prise d’élan pour Khao Loy sauté), montée sur la pointe du pied d’appui.',
          p2: 'Projection des hanches vers l’avant en tirant simultanément la tête ou les épaules adverses vers le genou.',
          p3: 'Impact perforant de la pointe du genou dans le buste/côtes puis repos rapide en équilibre.',
          targets: 'Plexus solaire, foie, côtes flottantes ou tête (sur Khao Loy sauté).',
          vigilance: 'Pointer les orteils vers le bas pour durcir le genou et ne jamais exposer le menton en reculant le buste.'
        };
      }
      if (text.includes('chap ko') || text.includes('plum') || text.includes('bik') || text.includes('pak look')) {
        return {
          p1: 'Entrée en corps-à-corps avec avant-bras à l’intérieur des bras adverses (contrôle intérieur).',
          p2: 'Verrouillage des mains derrière la couronne du crâne (pas seulement la nuque) et coudes serrés sur les clavicules.',
          p3: 'Cassure de la posture vers le bas et déséquilibre latéral pour ouvrir les genoux ou projeter.',
          targets: 'Contrôle cervical/occipital et déséquilibre du centre de gravité (projections de hanche type judo interdites en Muay-Thaï).',
          vigilance: 'Ne pas croiser les doigts (risque de blessure) et garder les hanches proches pour bloquer les genoux adverses.'
        };
      }
      return {
        p1: 'Lecture du départ de hanche adverse en posture droite équilibrée (poids légèrement sur la jambe arrière).',
        p2: 'Montée rapide du tibia à 45° (Bang / Check) coude connecté au genou, ou retrait d’appui fluide.',
        p3: 'Blocage net de la frappe adverse et remise immédiate au sol pour contre-attaquer.',
        targets: 'Défense contre les coups de pied bas (Low Kicks), médians (Middle Kicks) et frappes directes.',
        vigilance: 'Garder les orteils relevés ou tendus selon l’angle et ne jamais baisser les mains en levant la jambe.'
      };
    }

    // =========================================================================
    // 3. SAVATE BOXE FRANÇAISE (Règles FFSBF & DA — Fiches vérifiées une par une)
    // =========================================================================
    if (disc === 'savate-boxe-francaise') {
      if (nom.includes('direct avant')) {
        return {
          p1: 'Garde SBF : pieds décalés largeur d’épaules, coudes rentrés près des côtes, menton protégé, gants au visage.',
          p2: 'Mouvement de piston linéaire partant directement du menton (sans armer vers l’arrière), avec légère pronation de l’avant-bras.',
          p3: 'Touche précise avec le devant du poing (2 premières phalanges) puis retour instantané au menton sur la même ligne.',
          targets: 'Visage (face, hors sommet du crâne et nuque) ou tronc (poitrine/flancs) — poings strictement AU-DESSUS de la ceinture.',
          vigilance: 'Règle FFSBF : en Assaut, puissance strictement interdite (touche contrôlée) ; coup balancé ou main ouverte sanctionné.'
        };
      }
      if (nom.includes('direct arri')) {
        return {
          p1: 'Appui solide sur l’avant-pied arrière, buste équilibré, bras avant verrouillé en garde devant le menton.',
          p2: 'Pivot du pied arrière et rotation des hanches/épaules propulsant le poing arrière en ligne droite (pronation finale).',
          p3: 'Impact du devant du poing sans s’affaisser vers l’avant, puis rappel rapide en garde.',
          targets: 'Visage (face) ou tronc/plexus (strictement au-dessus de la ceinture ; jambes interdites aux poings).',
          vigilance: 'Ne pas rompre l’équilibre vers l’avant ; en Assaut, contrôle total de la puissance obligatoire.'
        };
      }
      if (nom.includes('crochet')) {
        return {
          p1: 'Garde haute, coude monté à 90° à hauteur d’épaule, transfert d’appui équilibré.',
          p2: 'Rotation courte et compacte du tronc et des épaules décrivant un arc horizontal serré.',
          p3: 'Impact du devant du poing (jamais le plat du gant) puis retour immédiat en garde.',
          targets: 'Côtés du visage (mâchoire/tempe) ou flancs/côtes (strictement au-dessus de la ceinture).',
          vigilance: 'Éviter le coup large (« balancé ») sanctionné par l’arbitre FFSBF et garder l’autre gant collé à la mâchoire.'
        };
      }
      if (nom.includes('uppercut')) {
        return {
          p1: 'Courte distance, légère flexion des jambes pour préparer la poussée verticale sans descendre la garde trop bas.',
          p2: 'Extension des jambes et rotation de hanche propulsant le poing verticalement (paume vers soi) entre les gants adverses.',
          p3: 'Touche contrôlée du devant du poing vers le menton ou le plexus, suivie d’un retour immédiat en garde.',
          targets: 'Dessous du menton ou plexus solaire / abdomen (au-dessus de la ceinture uniquement).',
          vigilance: 'En Savate, pas de saisie ni de corps-à-corps prolongé ; enchaîner rapidement ou sortir par un décalage.'
        };
      }
      if (nom.includes('revers')) {
        return {
          p1: 'Mise en tension du bassin et passage du genou en diagonale devant le corps (armé groupé ou balancé).',
          p2: 'Trajectoire circulaire en arc de cercle de l’INTÉRIEUR vers l’EXTÉRIEUR (fléau inversé), hanches finissant de profil.',
          p3: 'Touche avec la semelle / avant-plante ou le bord externe de la chaussure contournant la garde adverse.',
          targets: 'Parties latérales du corps : côtes, flancs ou côtés de la tête (figure) par-dessus la garde.',
          vigilance: 'Contrôler la rotation des hanches pour ne pas tourner le dos à l’adversaire après la touche.'
        };
      }
      if (nom.includes('fouett')) {
        return {
          p1: 'Armé groupé-fouetté : montée haute du genou, talon ramené près de la fesse, pied d’appui ouvert.',
          p2: 'Pivot complet des hanches de profil et détente explosive de la jambe en mouvement de fléau circulaire.',
          p3: 'Impact exclusif avec le dessus ou la pointe de la chaussure (JAMAIS le tibia), suivi du réarmement.',
          targets: 'Ligne basse (cuisse int./ext.), ligne médiane (côtes/flancs) ou ligne haute (visage/tête).',
          vigilance: 'Règle FFSBF : seul le contact avec la chaussure est valable (frapper au tibia est une faute). Armé et réarmement obligatoires.'
        };
      }
      if (nom.includes('chassé frontal')) {
        return {
          p1: 'Corps de face ou trois-quarts, montée verticale et axiale du genou vers la poitrine, garde haute.',
          p2: 'Extension linéaire en « piston » de la cuisse et de la jambe dans un plan vertical face à l’adversaire.',
          p3: 'Poussée d’arrêt avec la semelle (dessous de chaussure) ou la pointe, puis repos équilibré.',
          targets: 'Ligne basse (haut de cuisse/bas-ventre), médiane (sternum/plexus/estomac) ou haute (menton/visage).',
          vigilance: 'Bien pousser dans l’axe sans se pencher excessivement en arrière ; genou et tibia interdits.'
        };
      }
      if (nom.includes('chassé latéral') || nom.includes('chassé tournant')) {
        return {
          p1: 'Montée du genou en pivotant les hanches de PROFIL (ou rotation à 180° pour le Chassé Tournant, regard sur la cible).',
          p2: 'Bascule du pied à l’horizontale et détente rectiligne latérale en piston puissant.',
          p3: 'Impact avec le talon ou l’ensemble de la semelle de la chaussure, puis retour rapide en garde.',
          targets: 'Ligne basse (cuisse), ligne médiane (côtes/flanc/ventre) ou ligne haute (côté de la tête).',
          vigilance: 'Maintenir le pied à l’horizontale à l’impact ; aucune saisie de jambe autorisée en Savate.'
        };
      }
      if (nom.includes('déséquilibre') || nom.includes('coup de pied bas')) {
        return {
          p1: 'Depuis un décalage ou face à l’appui avant adverse, armement bas et fluide de la jambe, garde haute.',
          p2: 'Extension rasante vers la jambe d’appui adverse en orientant le bord interne de la chaussure.',
          p3: 'Touche précise avec le bord interne de la chaussure sous le genou pour casser l’équilibre adverse.',
          targets: 'Bas de jambe / cheville / mollet d’appui (sous le genou) pour perturber la mobilité.',
          vigilance: 'Règle Savate : ce n’est pas un low kick au tibia mais une touche précise du bord interne de la chaussure.'
        };
      }
      // Décalage & Débordement
      return {
        p1: 'Garde haute active, genoux souples et appuis légers sur l’avant-pied face à l’adversaire.',
        p2: nom.includes('débordement')
          ? 'Déplacement complet des DEUX pieds en pas glissés autour de l’adversaire pour passer sur son flanc.'
          : 'Déplacement latéral d’un pas de côté (1 pied) pour sortir immédiatement de la ligne d’attaque adverse.',
        p3: 'Ouverture d’un angle de tir latéral hors de portée de la riposte adverse pour enchaîner en pieds-poings.',
        targets: 'Déplacement tactique (sortie d’axe) préparant une riposte vers les flancs, la cuisse ou le visage.',
        vigilance: 'Ne jamais croiser les jambes ni baisser les gants pendant le déplacement latéral.'
      };
    }

    // =========================================================================
    // 4. KARATÉ (Shotokan / Kyokushin / Wado-Ryu)
    // =========================================================================
    if (disc === 'karate') {
      if (text.includes('uke') || text.includes('gedan-barai')) {
        return {
          p1: 'Armement du bras de blocage près de l’épaule ou de la hanche opposée, posture ancrée (Zenkutsu-dachi).',
          p2: 'Rotation de l’avant-bras (Kime) et retrait simultané du bras opposé à la hanche (Hikite).',
          p3: 'Déviation ferme de l’attaque adverse (haute pour Age-Uke, moyenne pour Uchi/Soto-Uke, basse pour Gedan-Barai) préparant la riposte.',
          targets: 'Interception de l’avant-bras ou de la jambe attaquante adverse selon le niveau (Jodan, Chudan ou Gedan).',
          vigilance: 'Ne pas bloquer de façon statique : accompagner la rotation des hanches pour enchaîner immédiatement un Gyaku-Zuki.'
        };
      }
      if (text.includes('geri') || text.includes('axe kick')) {
        const isHigh = text.includes('ura-mawashi') || text.includes('kakato') || text.includes('axe');
        return {
          p1: 'Montée haute et rapide du genou (Hiki-ashi) tout en pivotant le pied d’appui.',
          p2: 'Déploiement sec de la jambe (frontal Mae-Geri, circulaire Mawashi-Geri, latéral Yoko-Geri ou arrière Ushiro-Geri).',
          p3: 'Impact précis (bol du pied Koshi, tranchant Sokuto ou talon Kakato) suivi d’un réarmement net avant de reposer.',
          targets: isHigh ? 'Tête / visage / clavicule (niveau Jodan).' : 'Buste / abdomen (Chudan) ou tête (Jodan) ; cuisse (Gedan) uniquement en Kyokushin.',
          vigilance: 'En Karaté sportif WKF, les frappes sous la ceinture sont interdites et le contrôle de l’impact (Kime) est obligatoire.'
        };
      }
      return {
        p1: 'Posture stable et mobile, hanche armée et bras opposé prêt au retrait (Hikite).',
        p2: 'Impulsion de la jambe arrière et rotation explosive des hanches propulsant le poing (Zuki), le revers (Uraken), le tranchant (Shuto) ou le coude (Empi).',
        p3: 'Verrouillage bref à l’impact (Kime) puis retour immédiat en garde.',
        targets: 'Buste / plexus (Chudan) ou visage (Jodan en Shotokan/WKF ; coups de poing au visage interdits en Kyokushin).',
        vigilance: 'Garder les épaules basses et synchroniser le Hikite avec la frappe pour maximiser vitesse et précision.'
      };
    }

    // =========================================================================
    // 5. TAEKWONDO (Plastron & Tête aux pieds ; Poing au plastron uniquement ; PAS de frappe sous la ceinture)
    // =========================================================================
    if (disc === 'taekwondo') {
      return {
        p1: 'Posture légère sur l’avant-pied en sautillement dynamique, montée rapide du genou vers la cible.',
        p2: 'Pivot complet du pied d’appui et fouetté ultra-rapide de la jambe (frontal Ap, circulaire Dollyo, latéral Yeop, retourné Dwi ou sauté Twimyo).',
        p3: 'Touche nette au-dessus de la ceinture (dessus du pied ou talon) suivie d’un replacement immédiat.',
        targets: 'Plastron (torse/côtes) ou tête/casque uniquement — strictement AU-DESSUS de la ceinture.',
        vigilance: 'Règle Taekwondo olympique (WT) : frappes sous la ceinture (cuisses/jambes) et coups de poing au visage strictement interdits.'
      };
    }

    // =========================================================================
    // 6. WING CHUN KUNG FU (Ligne centrale, Trapping, Coups en chaîne, Mannequin)
    // =========================================================================
    if (disc === 'wing-chun') {
      if (text.includes('chi sao') || text.includes('muk yan') || text.includes('yee jee')) {
        return {
          p1: 'Position de base en adduction (Yee Jee Kim Yeung Ma), coudes rentrés vers la ligne centrale.',
          p2: 'Contact sensible des avant-bras (Chi Sao) ou travail des angles et de la structure sur le mannequin de bois (Muk Yan Jong).',
          p3: 'Redirection instantanée de la force adverse sans opposition musculaire brute.',
          targets: 'Développement de la structure, des réflexes tactiles et du contrôle de la ligne centrale.',
          vigilance: 'Relâcher les épaules et conserver les coudes bas devant le tronc pour protéger vos côtes.'
        };
      }
      if (text.includes('sao')) {
        return {
          p1: 'Garde centrée (Wu Sao / Man Sao) couvrant l’axe vertical nez-plexus.',
          p2: 'Déviation courte de l’avant-bras adverse (Pak Sao, Tan Sao, Bong Sao ou Jum Sao) vers l’extérieur de votre ligne centrale.',
          p3: 'Défense et contre-attaque simultanées : la main libre frappe aussitôt dans l’ouverture créée.',
          targets: 'Avant-bras / poignet attaquant adverse (pour dégager la ligne centrale et contre-attaquer au buste/visage).',
          vigilance: 'Ne jamais chasser le bras adverse trop loin sur le côté, ce qui ouvrirait votre propre ligne centrale.'
        };
      }
      return {
        p1: 'Ancrage court à mi-distance, coude dans l’axe central devant le sternum.',
        p2: 'Succession rapide de directs poing vertical (Lien Wan Kuen) ou frappes des doigts (Biu Jee) le long de la ligne centrale.',
        p3: 'Pression continue vers l’avant brisant l’équilibre et le rythme défensif adverse.',
        targets: 'Ligne centrale : nez, menton, gorge et sternum.',
        vigilance: 'Ne pas tendre le bras en hyperextension et maintenir la structure des coudes rentrés.'
      };
    }

    // =========================================================================
    // 7. LETHWEI (9 membres : poings nus, pieds, tibias, genoux, coudes + coups de tête)
    // =========================================================================
    if (disc === 'lethwei') {
      if (text.includes('goung') || text.includes('tête')) {
        return {
          p1: 'Saisie ferme en clinch rapproché pour fixer la tête ou les épaules adverses.',
          p2: 'Impulsion courte des jambes et du cou projetant la partie haute et dure du front (pas le nez) vers la cible.',
          p3: 'Impact sec au corps-à-corps suivi immédiatement de coudes ou de genoux.',
          targets: 'Nez, arcades sourcilières ou menton de l’adversaire au corps-à-corps.',
          vigilance: 'Règle Lethwei : coup de tête autorisé debout, mais toujours impacter avec le haut du front (zone osseuse solide) et jamais sur un adversaire au sol.'
        };
      }
      return {
        p1: 'Garde compacte (mains bandées sans gants rembourrés) et pression constante vers l’avant.',
        p2: 'Déclenchement de frappes poings nus, coudes, genoux sautés ou projections debout en enchaînement.',
        p3: 'Impact précis des deux premières phalanges (pour protéger les métacarpes) ou du genou, puis maintien de la garde.',
        targets: 'Visage, buste et jambes (combat debout uniquement ; pas de combat prolongé au sol).',
        vigilance: 'Sans gants de boxe, la protection de la tête repose sur les avant-bras, les esquives et un alignement parfait du poignet.'
      };
    }

    // =========================================================================
    // 8. JIU-JITSU BRÉSILIEN (JJB — ZÉRO FRAPPE : Contrôles, Clés & Étranglements)
    // =========================================================================
    if (disc === 'jiu-jitsu-bresilien') {
      if (text.includes('garde') || text.includes('contrôle latéral') || text.includes('montée') || text.includes('prise de dos')) {
        return {
          p1: 'Prise de grips solides et placement précis des hanches et des crochets selon la position.',
          p2: 'Répartition du poids corporel (dessus) ou contrôle des hanches et de la posture (en Garde dessous).',
          p3: 'Stabilisation complète pendant au moins 3 secondes (Position avant Soumission) avant de lancer une attaque.',
          targets: 'Contrôle positionnel : hanches, épaules, torse ou dos (aucune frappe autorisée en JJB).',
          vigilance: 'Règle JJB : toute frappe est interdite. Stabilisez toujours votre position avant de tenter une soumission.'
        };
      }
      if (text.includes('choke') || text.includes('triangle') || text.includes('mata leao') || text.includes('guillotine') || text.includes('ezekiel') || text.includes('arce')) {
        return {
          p1: 'Création d’un angle favorable et isolation du cou (avec ou sans un bras pris à l’intérieur).',
          p2: 'Fermeture progressive de l’étau autour des deux côtés du cou (artères carotides) grâce aux avant-bras, au revers ou aux jambes.',
          p3: 'Compression contrôlée jusqu’à l’abandon (Tap) sans à-coup brutal sur les cervicales.',
          targets: 'Artères carotides (étranglement sanguin des deux côtés du cou) — aucune percussion.',
          vigilance: 'Relâcher immédiatement au tap du partenaire. Éviter de comprimer la nuque en torsion cervicale pure.'
        };
      }
      if (text.includes('kneebar') || text.includes('heel hook')) {
        return {
          p1: 'Contrôle strict de la hanche et du genou adverses entre vos jambes (ex. Ashi-Garami) pour empêcher sa rotation.',
          p2: 'Isolation du talon (Heel Hook) ou alignement du genou sur votre bassin (Kneebar).',
          p3: 'Application très lente et progressive du levier ou de la torsion jusqu’au tap.',
          targets: text.includes('heel') ? 'Ligaments du genou et cheville par torsion du talon.' : 'Articulation du genou en hyperextension.',
          vigilance: 'Règle IBJJF : les Heel Hooks sont interdits en kimono (autorisés en No-Gi ceinture marron/noire). Extrême prudence à l’entraînement !'
        };
      }
      return {
        p1: 'Isolation complète du bras adverse contre votre poitrine et contrôle de sa posture/épaule.',
        p2: 'Création d’un point d’appui (fulcrum au bassin pour Armbar, verrouillage figure-4 pour Kimura/Americana, jambes pour Omoplata).',
        p3: 'Extension ou rotation progressive et contrôlée jusqu’à l’abandon (Tap).',
        targets: text.includes('armbar') ? 'Articulation du coude en hyperextension.' : 'Articulation de l’épaule (rotation externe/interne).',
        vigilance: 'Règle JJB : aucune frappe autorisée. Contrôler le poignet et serrer les genoux avant d’appliquer la pression finale.'
      };
    }

    // =========================================================================
    // 9. JUDO KODOKAN (Projections, Immobilisations, Étranglements, Clés de COUDE uniquement)
    // =========================================================================
    if (disc === 'judo') {
      if (text.includes('juji-gatame')) {
        return {
          p1: 'Isolation du bras adverse au sol et passage de la jambe devant sa tête en serrant les genoux.',
          p2: 'Contrôle du poignet (pouce vers le haut) plaqué contre votre poitrine, hanches collées à son épaule.',
          p3: 'Élévation douce du bassin appliquant l’hyperextension sur l’articulation du coude.',
          targets: 'Articulation du coude uniquement (Kansetsu-waza).',
          vigilance: 'Règle Judo FIJ : seules les clés sur le coude sont autorisées (clés de jambes, poignets et épaules interdites).'
        };
      }
      if (text.includes('sankaku')) {
        return {
          p1: 'Contrôle de la tête et d’un bras de l’adversaire entre vos jambes au sol (Ne-waza).',
          p2: 'Verrouillage du triangle (cheville derrière votre propre genou) et mise en angle perpendiculaire.',
          p3: 'Serrage des cuisses et pression sur les carotides jusqu’à l’abandon (Maitta).',
          targets: 'Artères carotides (Shime-waza : étranglement sanguin réglementaire).',
          vigilance: 'Ne pas tirer sur la nuque sans étranglement effectif (torsion cervicale sanctionnée par Hansoku-make).'
        };
      }
      if (text.includes('kesa-gatame')) {
        return {
          p1: 'Contrôle du bras proche sous votre aisselle et de la nuque/épaule adverse au sol.',
          p2: 'Hanches basses posées au tapis, jambes écartées en base large pour résister aux pontages.',
          p3: 'Maintien de l’immobilisation (Osae-komi) pendant 20 secondes pour obtenir Ippon.',
          targets: 'Immobilisation du buste et des omoplates au tatami (aucune frappe ni torsion cervicale).',
          vigilance: 'Ne pas mettre la tête trop haute pour éviter d’être retourné ou pris dans le dos.'
        };
      }
      return {
        p1: 'Kuzushi (déséquilibre) : casser la posture de l’adversaire en tirant sur le judogi (revers et manche).',
        p2: 'Tsukuri (placement) : placer son centre de gravité sous celui d’Uke (hanche, épaule ou jambe de fauchage).',
        p3: 'Kake (projection) : exécuter la bascule ou le fauchage complet pour faire chuter Uke sur le dos (Ippon).',
        targets: 'Centre de gravité, appuis au sol et déséquilibre global via la saisie du judogi (aucune frappe).',
        vigilance: 'Règle Judo FIJ : saisies directes des jambes debout interdites en attaque ; contrôler la manche jusqu’au sol.'
      };
    }

    // =========================================================================
    // 10. LUTTE OLYMPIQUE (ZÉRO FRAPPE, ZÉRO SOUMISSION ; Gréco-Romaine = au-dessus ceinture)
    // =========================================================================
    if (disc === 'lutte') {
      if (text.includes('sprawl')) {
        return {
          p1: 'Posture basse de lutte, mains en avant prêtes à intercepter la tête et les épaules adverses.',
          p2: 'Rejet explosif des deux jambes loin en arrière et hanches plaquées vers le tapis.',
          p3: 'Poids du torse écrasant les épaules de l’attaquant pour casser sa prise et contourner dans son dos.',
          targets: 'Défense contre les saisies aux jambes (Double Leg / Single Leg) en Lutte Libre.',
          vigilance: 'Ne jamais s’asseoir en arrière sur une attaque aux jambes : projeter les hanches vers le sol.'
        };
      }
      if (text.includes('suplex') || text.includes('karelin') || text.includes('underhook') || text.includes('arm drag') || text.includes('duck')) {
        return {
          p1: 'Prise de contrôle du haut du corps (Underhooks, ceinture arrière ou tirage de bras Arm Drag).',
          p2: 'Engagement des hanches sous celles de l’adversaire pour le décoller du tapis (ou contourner son dos).',
          p3: 'Bascule en arc de cercle (souplesse / Karelin Lift) ou prise de contrôle arrière pour marquer les points.',
          targets: 'Haut du corps, bras, taille et centre de gravité (valable en Lutte Libre ET Gréco-Romaine).',
          vigilance: 'Règle Lutte : aucune frappe ni soumission (étranglement/clé) autorisée ; en Gréco-Romaine, ne jamais saisir sous la ceinture.'
        };
      }
      return {
        p1: 'Changement de niveau (baisser les hanches, dos droit) et pas de pénétration entre les pieds adverses.',
        p2: 'Saisie ferme des deux genoux (Double Leg), d’une jambe (Single Leg) ou de la cheville (Ankle Pick) avec tête collée au flanc.',
        p3: 'Poussée d’épaule et finition en angle pour amener l’adversaire au tapis sous contrôle.',
        targets: 'Jambes, genoux, chevilles et hanches (autorisé uniquement en Lutte Libre, interdit en Gréco-Romaine).',
        vigilance: 'Garder le dos droit et la tête haute (jamais baissée) ; aucune soumission ni frappe autorisée en Lutte.'
      };
    }

    // =========================================================================
    // 11. SAMBO (Sportif : Projections + Clés bras/jambes, PAS d'étranglements ni frappes)
    // =========================================================================
    if (disc === 'sambo') {
      if (text.includes('ikronozhnoy') || text.includes('mollet') || text.includes('calf slicer')) {
        return {
          p1: 'Placement de votre tibia ou avant-bras profondément dans le creux poplité (derrière le genou) de l’adversaire.',
          p2: 'Verrouillage de sa jambe en flexion forcée autour de votre point d’appui.',
          p3: 'Traction progressive du tibia/cheville vers sa cuisse provoquant une compression intense du mollet et de l’articulation.',
          targets: 'Muscle du mollet (triceps sural) et articulation du genou en compression (creux poplité).',
          vigilance: 'Règle Sambo Sportif : autorisé et très efficace, mais appliquer avec contrôle progressif car la douleur et la tension ligamentaire montent vite.'
        };
      }
      if (text.includes('akhilla') || text.includes('achille') || text.includes('kolena') || text.includes('uzel')) {
        return {
          p1: 'Contrôle ferme de la jambe adverse entre vos cuisses (hanches collées à son genou) pour bloquer toute fuite.',
          p2: 'Placement du tranchant radial de l’avant-bras sur le tendon d’Achille (Akhilla) ou alignement du genou sur votre bassin (Rytchag Kolena).',
          p3: 'Extension progressive des hanches et cambrure contrôlée jusqu’à l’abandon.',
          targets: text.includes('kolena') ? 'Articulation du genou en hyperextension.' : 'Tendon d’Achille et articulation de la cheville.',
          vigilance: 'Règle Sambo Sportif : clés de genou et d’Achille autorisées, mais Heel Hook (torsion du talon) et étranglements interdits en Sambo Sportif.'
        };
      }
      return {
        p1: 'Saisie puissante de la veste (kurtka) et/ou de la ceinture, posture basse et dynamique.',
        p2: 'Déséquilibre rapide suivi d’une entrée en fauchage (Podkhvat), projection d’épaule (Brosok) ou Fireman’s Carry (Melnitsa).',
        p3: 'Projection nette sur le dos (victoire totale si vous restez debout) ou enchaînement immédiat au sol.',
        targets: 'Centre de gravité, saisie de la veste kurtka et jambes (saisies de jambes autorisées en Sambo).',
        vigilance: 'En Sambo Sportif : pas de frappes ni d’étranglements (réservés au Combat Sambo).'
      };
    }

    // =========================================================================
    // 12. MMA (Complet debout + cage + sol, règles unifiées)
    // =========================================================================
    if (disc === 'mma') {
      if (text.includes('calf kick')) {
        return {
          p1: 'Pas court d’ouverture face à la jambe avant adverse, mains hautes en mitaines 4 oz.',
          p2: 'Fouetté rapide et bas du tibia ciblant directement sous le genou (zone du nerf fibulaire).',
          p3: 'Impact sec dans le mollet extérieur puis retrait rapide avant un contre en direct.',
          targets: 'Mollet extérieur (juste sous le genou, nerf fibulaire commun).',
          vigilance: 'Attention au blocage tibial (Check) qui peut blesser votre propre tibia si la frappe est télégraphiée.'
        };
      }
      if (text.includes('superman') || text.includes('spinning')) {
        return {
          p1: 'Feinte de coup de pied (Superman) ou pivot rapide du pied avant (Spinning Back Fist) à mi-distance.',
          p2: 'Propulsion explosive vers l’avant (jambe lancée en arrière pour le Superman) ou rotation complète à 360°.',
          p3: 'Impact du poing ou du dos du poing sur la mâchoire puis retour immédiat en garde.',
          targets: 'Mâchoire, menton ou tempe (jamais l’arrière du crâne, strictement interdit en MMA).',
          vigilance: 'Ne pas exposer son dos trop longtemps sur un coup retourné : risque immédiat de prise de dos en lutte.'
        };
      }
      if (text.includes('cage') || text.includes('pummeling') || text.includes('level change')) {
        return {
          p1: 'Gestion de la distance entre frappes et lutte, dos calé contre le grillage ou changement de niveau explosif.',
          p2: 'Bataille d’underhooks (Pummeling) ou remontée progressive le long de la cage (Wall Walking) en protégeant sa tête.',
          p3: 'Sortie vers le centre de l’octogone ou amenée au sol sous contrôle.',
          targets: 'Contrôle des hanches, des épaules et des jambes contre la cage.',
          vigilance: 'Règle MMA : il est strictement interdit d’agripper le grillage de la cage avec les doigts ou les orteils.'
        };
      }
      return {
        p1: 'Stabilisation d’une position dominante au sol (Montée, Demi-Garde ou Dos) avant de frapper.',
        p2: 'Création de posture pour frapper en Ground and Pound (poings/coudes) ou enchaîner les soumissions dès que l’adversaire se protège.',
        p3: 'Alternance frappes ↔ contrôle de position pour ne jamais se faire renverser.',
        targets: 'Visage et buste au sol (coups à la nuque/colonne vertébrale et coups de pied à la tête au sol interdits).',
        vigilance: 'Toujours garder une base solide pour éviter les clés de bras et triangles depuis la garde adverse.'
      };
    }

    // =========================================================================
    // 13. KRAV MAGA (Self-défense réaliste : points vitaux & neutralisation d'armes)
    // =========================================================================
    if (disc === 'krav-maga') {
      if (text.includes('pistolet') || text.includes('360') || text.includes('étranglement') || text.includes('etranglement')) {
        return {
          p1: 'Réaction réflexe immédiate : sortir de la ligne de feu (pistolet), bloquer l’axe d’attaque (360°) ou libérer les voies respiratoires (étranglement).',
          p2: 'Contrôle ferme du poignet/arme tout en déclenchant une contre-attaque simultanée vers une zone vitale.',
          p3: 'Désarmement ou dégagement complet, scan de l’environnement (autres agresseurs) et mise en sécurité.',
          targets: 'Main/poignet armé, avant-bras attaquant + contre-frappe immédiate aux parties génitales ou au visage.',
          vigilance: 'En entraînement, toujours utiliser des armes factices inertes et contrôler la puissance sur le partenaire.'
        };
      }
      return {
        p1: 'Posture naturelle mains ouvertes devant soi (garde passive non provocatrice) à distance d’agression.',
        p2: 'Déclenchement explosif sans appel d’un coup direct vers la cible vitale la plus proche et la plus exposée.',
        p3: 'Enchaînement continu jusqu’à neutralisation de la menace puis fuite immédiate vers un lieu sûr.',
        targets: 'Points vitaux immédiats : parties génitales, yeux, gorge, menton ou genou (Stomp Kick).',
        vigilance: 'Système de légitime défense : à l’entraînement, porter coquille et protections et ne jamais impacter réellement yeux ou gorge.'
      };
    }

    // =========================================================================
    // 14. JEET KUNE DO (Interception, ligne directe, trapping)
    // =========================================================================
    if (disc === 'jeet-kune-do') {
      if (text.includes('oblique') || text.includes('side kick')) {
        return {
          p1: 'Garde Bai Jong (côté fort devant), poids léger et prêt à intercepter dès le premier mouvement adverse.',
          p2: 'Projection directe du pied avant en ligne droite sans armement visible.',
          p3: 'Impact d’arrêt sur la jambe avant adverse cassant son avancée instantanément.',
          targets: 'Genou avant, tibia ou cuisse basse de l’adversaire (cible la plus proche).',
          vigilance: 'Coup potentiellement très traumatisant pour le genou : toujours retenir l’impact à l’entraînement.'
        };
      }
      return {
        p1: 'Garde Bai Jong main forte en avant, aucune tension parasite (zéro télégraphie).',
        p2: 'Interception dans le temps d’attaque adverse (Stop Hit) ou piégeage rapide des bras (Pak Sao / Lop Sao).',
        p3: 'Frappe directe au poing avant (Straight Lead) suivie d’une sortie hors d’axe.',
        targets: 'Cibles hautes les plus directes : visage (menton, nez) et ligne centrale.',
        vigilance: 'Privilégier l’économie de mouvement : la main part avant le corps sans reculer le poing.'
      };
    }

    // =========================================================================
    // 15. CAPOEIRA (Ginga, coups de pied circulaires/acrobatiques, balayages, esquives)
    // =========================================================================
    if (disc === 'capoeira') {
      if (text.includes('ginga') || text.includes('cocorinha') || text.includes('esquiva') || text.includes('aú')) {
        return {
          p1: 'Mouvement rythmique continu (Ginga) au rythme du berimbau, regard toujours fixé sur le partenaire.',
          p2: 'Abaissement fluide du centre de gravité (Cocorinha / Esquiva Baixa) ou déplacement acrobatique en roue (Aú).',
          p3: 'Protection du visage avec le bras libre et transition immédiate vers une riposte circulaire.',
          targets: 'Esquive des coups de pied circulaires adverses et repositionnement tactique dans la Roda.',
          vigilance: 'Ne jamais quitter le partenaire des yeux pendant une esquive ou un Aú.'
        };
      }
      if (text.includes('rasteira')) {
        return {
          p1: 'Lecture du moment où le partenaire est en équilibre sur un seul pied lors d’un coup de pied.',
          p2: 'Abaissement bas au sol (mains en appui) et crochetage de sa cheville d’appui avec votre pied.',
          p3: 'Traction sèche du pied d’appui provoquant sa chute contrôlée sans saisie de mains.',
          targets: 'Cheville et pied d’appui du partenaire.',
          vigilance: 'Garder un bras devant le visage pour se protéger pendant la descente au sol.'
        };
      }
      return {
        p1: 'Depuis la Ginga, pivot du corps et placement des mains au sol (Meia-Lua de Compasso) ou rotation debout (Armada / Queixada / Martelo).',
        p2: 'Fouetté ample et fluide de la jambe en arc de cercle en gardant l’œil sur le partenaire.',
        p3: 'Passage au niveau du visage ou du buste puis retour fluide dans le rythme de la Ginga.',
        targets: 'Tête / visage ou buste (jeu contrôlé dans la Roda, sans saisie prolongée).',
        vigilance: 'Contrôler son équilibre au retour au sol pour anticiper une Rasteira (balayage).'
      };
    }

    // =========================================================================
    // 16. AÏKIDO (Non compétitif : contrôles articulaires & projections circulaires)
    // =========================================================================
    if (disc === 'aikido') {
      if (text.includes('ikkyo') || text.includes('nikyo') || text.includes('sankyo') || text.includes('kote-gaeshi')) {
        return {
          p1: 'Entrée fluide hors de la ligne d’attaque (Irimi / Tenkan) pour absorber l’élan d’Uke sans choc frontal.',
          p2: 'Prise de contrôle sur le poignet et le coude (Ikkyo, Nikyo, Sankyo ou retournement Kote-Gaeshi) en utilisant le mouvement des hanches.',
          p3: 'Guidage au sol en immobilisation (Osae) ou projection en chute (Ukemi) sans force brute.',
          targets: 'Articulations du poignet, du coude et de l’épaule (contrôle articulaire sans percussion violente).',
          vigilance: 'Respecter l’intégrité articulaire du partenaire : la puissance vient du déplacement du centre (Hara), pas de la force des bras.'
        };
      }
      return {
        p1: 'Absorption de l’attaque par déplacement circulaire (Tenkan) ou entrée directe (Irimi).',
        p2: 'Déséquilibre complet du centre de gravité d’Uke (Shiho-Nage par pivot sous le bras, Irimi-Nage par guidage de la tête/nuque).',
        p3: 'Projection fluide et accompagnée au tatami en conservant la vigilance (Zanshin).',
        targets: 'Déséquilibre global du centre de gravité, bras/épaule (Shiho-Nage) ou axe tête/nuque (Irimi-Nage).',
        vigilance: 'Ne jamais s’opposer en force contre la ligne d’attaque ; guider l’énergie dans le prolongement du mouvement.'
      };
    }

    // Repli générique (ne devrait jamais être atteint pour les 16 disciplines)
    return {
      p1: 'Placement équilibré des appuis et préparation de la garde.',
      p2: 'Exécution coordonnée du mouvement en mobilisant les hanches.',
      p3: 'Finalisation contrôlée et retour immédiat en posture de sécurité.',
      targets: 'Zone réglementaire propre à la discipline.',
      vigilance: 'Respecter strictement les règles de sécurité et les zones autorisées de la discipline.'
    };
  }
}
