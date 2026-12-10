/**
 * Application Didactique "La Feuille de Route pour le JJB" (Roadmap for BJJ)
 * Modélisée fidèlement sur l'application gratuite Grapplearts (www.grapplearts.com/the-free-roadmap-for-bjj-app/)
 * et le livre officiel "A Roadmap for Brazilian Jiu-jitsu" de Stephan Kesting.
 *
 * Architecture :
 * - Vue "Carte & Stratégies" : Hiérarchie 12 niveaux, Stratégie Offensive, Stratégie Défensive, Concepts clés
 * - Vue "Modules Positionnels" : 8 positions officielles avec les 5 onglets exacts de l'App :
 *   1. Position Dessus (Top Position)
 *   2. Position Dessous (Bottom Position)
 *   3. Transitions Dessus (Top Transitions)
 *   4. Transitions Dessous (Bottom Transitions)
 *   5. Soumissions (Submissions)
 */

const STORAGE_KEY = 'combat_atlas_roadmap_app_v3';

export const HIERARCHY_12_LEVELS = [
  { rang: 1, label: 'Contrôle du Dos sur votre adversaire (Rear Mount)', zone: 'BEST', color: 'text-emerald-300 bg-emerald-950/50 border-emerald-500/40' },
  { rang: 2, label: 'En Montée sur votre adversaire (Full Mount)', zone: 'DOMINANT', color: 'text-emerald-300 bg-emerald-950/30 border-emerald-500/30' },
  { rang: 3, label: 'Genou sur le Ventre sur votre adversaire (Knee Mount)', zone: 'DOMINANT', color: 'text-cyan-300 bg-cyan-950/30 border-cyan-500/30' },
  { rang: 4, label: 'Contrôle Latéral sur votre adversaire (Side Mount)', zone: 'DOMINANT', color: 'text-cyan-300 bg-cyan-950/20 border-cyan-500/20' },
  { rang: 5, label: 'Votre adversaire en Tortue sous vous (Top Turtle)', zone: 'AVANTAGE', color: 'text-sky-300 bg-sky-950/20 border-sky-500/20' },
  { rang: 6, label: 'Dans la Garde de votre adversaire (Top Guard)', zone: 'NEUTRE', color: 'text-amber-300 bg-amber-950/30 border-amber-500/40' },
  { rang: 7, label: 'Adversaire dans VOTRE Garde (Bottom Guard)', zone: 'NEUTRE', color: 'text-amber-300 bg-amber-950/30 border-amber-500/40' },
  { rang: 8, label: 'En Tortue sous votre adversaire (Bottom Turtle)', zone: 'DANGER', color: 'text-orange-300 bg-orange-950/20 border-orange-500/20' },
  { rang: 9, label: 'Immobilisé en Contrôle Latéral (Bottom Side Mount)', zone: 'DANGER', color: 'text-rose-300 bg-rose-950/20 border-rose-500/20' },
  { rang: 10, label: 'Sous le Genou sur le Ventre (Bottom Knee Mount)', zone: 'CRITIQUE', color: 'text-rose-300 bg-rose-950/30 border-rose-500/30' },
  { rang: 11, label: 'Coincé sous la Montée (Bottom Mount)', zone: 'CRITIQUE', color: 'text-rose-300 bg-rose-950/40 border-rose-500/40' },
  { rang: 12, label: 'Adversaire dans votre Dos (Bottom Rear Mount)', zone: 'PIRE', color: 'text-rose-200 bg-rose-950/70 border-rose-500/60 font-bold' }
];

export const GRAPPLEARTS_POSITIONS = [
  {
    id: 'closed-guard',
    code: '1a',
    nom: 'La Garde Fermée',
    nom_en: 'Closed Guard',
    badge: 'Module 1a • Base Fondamentale',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    image: './images/roadmap/closed_guard.jpg',
    resume: 'Point de départ de la majorité des pratiquants : vos jambes entourent et verrouillent le torse adverse pour contrôler son équilibre d’avant en arrière et latéralement.',
    variantes: [
      { img: './images/roadmap/closed_guard_var1.jpg', legende: 'Contrôle du bras droit en Overhook et saisie du poignet gauche.' },
      { img: './images/roadmap/closed_guard_var2.jpg', legende: 'Leghook Guard : le bras passe sous sa propre jambe pour casser la posture.' },
      { img: './images/roadmap/closed_guard_var3.jpg', legende: 'Maintien de la Garde Fermée même contre un adversaire qui se lève debout.' }
    ],
    top_position: {
      objectif: 'Établir immédiatement une posture droite (dos droit, tête haute) pour neutraliser les attaques, puis ouvrir ses jambes pour passer la garde.',
      cles: [
        'Garder la colonne vertébrale droite et les coudes près du corps (ne jamais poser les mains au tapis).',
        'Contrôler ses hanches ou ses biceps pour l’empêcher de vous tirer vers lui.',
        'Règle d’or : ne jamais tenter de soumission depuis le dessus de la Garde Fermée avant de l’avoir passée.'
      ],
      erreur: 'Se pencher en avant ou baisser la tête : vous offrez immédiatement un Triangle, un Armbar ou une Kimura.'
    },
    bottom_position: {
      objectif: 'Casser la posture de l’adversaire en tirant vos genoux vers votre poitrine et en contrôlant ses bras/col pour lancer un sweep ou une soumission.',
      cles: [
        'Utiliser vos jambes activement (tirer les genoux vers la poitrine), pas seulement les garder croisées.',
        'Contrôler au moins un bras ou le col pour empêcher l’adversaire de se redresser.',
        'En MMA / Self-défense : garder l’adversaire très collé ou très loin (jamais à mi-distance de frappe).'
      ],
      erreur: 'Rester passivement à plat sur le dos sans bouger les hanches ni casser sa posture.'
    },
    top_transitions: [
      { nom: 'Ouverture de garde & Passage genou même côté', desc: 'Guard break & same side knee slide → arrivée en Contrôle Latéral (Side Mount).' },
      { nom: 'Ouverture de garde & Passage genou croisé', desc: 'Guard break & cross knee slide → contrôle des hanches et passage fluide.' },
      { nom: 'Ouverture debout & Leg Toss', desc: 'Standing guard break & leg toss → se relever en posture, ouvrir les chevilles et passer sur le côté.' }
    ],
    bottom_transitions: [
      { nom: 'Hip Bump Sweep (Bascule de Hanche)', desc: 'Quand l’adversaire redresse sa posture : monter sur la main arrière, bloquer son bras et basculer vers la Montée.' },
      { nom: 'Scissor Sweep (Renversement Ciseau)', desc: 'Casser la posture, sortir la hanche, tibia en travers du ventre et fauchage du genou inférieur.' },
      { nom: 'Flower Sweep (Renversement Pendule)', desc: 'Contrôler la manche et l’intérieur du pantalon pour faire basculer son centre de gravité.' },
      { nom: 'Omoplata Sweep / Remontée debout', desc: 'Utiliser la menace d’Omoplata pour le forcer à rouler, ou repousser et revenir debout.' }
    ],
    submissions: [
      { nom: 'Clé de Bras en 5 étapes (5-Step Armbar)', desc: 'Contrôle du bras, pied à la hanche, pivot à 90°, jambe sur le visage et extension douce.' },
      { nom: 'Swinging Armbar', desc: 'Clé de bras rapide en bascule dynamique dès que son bras traverse votre ligne centrale.' },
      { nom: 'Étranglement Triangle (Triangle Choke)', desc: 'Isoler un bras dedans / un bras dehors, verrouiller les jambes derrière le genou et couper l’angle.' },
      { nom: 'Kimura (Clé d’épaule) & Guillotine', desc: 'Enchaînement naturel lorsque l’adversaire pose une main au tapis ou baisse la tête.' },
      { nom: 'Omoplata & Étranglement Croisé au Col', desc: 'Attaque d’épaule avec les jambes (Omoplata) ou Cross-Collar Choke en kimono.' }
    ],
    checklist: [
      { id: 'cg_1', label: 'Établir une posture droite et ouvrir une Garde Fermée proprement' },
      { id: 'cg_2', label: 'Exécuter le Scissor Sweep et le Hip Bump Sweep depuis dessous' },
      { id: 'cg_3', label: 'Réussir l’Armbar en 5 étapes et le Triangle depuis la Garde Fermée' },
      { id: 'cg_4', label: 'Passer la Garde Fermée jusqu’en Contrôle Latéral (Side Mount)' }
    ]
  },
  {
    id: 'open-guard',
    code: '1b',
    nom: 'La Garde Ouverte',
    nom_en: 'Open Guard',
    badge: 'Module 1b • Dynamique & Crochets',
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    image: './images/roadmap/open_guard.jpg',
    resume: 'Vos jambes ne sont plus fermées autour du torse : le contrôle se fait en poussant, tirant et crochetant les hanches, biceps ou jambes adverses avec vos pieds.',
    variantes: [
      { img: './images/roadmap/open_guard_var1.jpg', legende: 'Garde Papillon (Butterfly Guard) : pieds entre les jambes adverses pour déséquilibrer.' },
      { img: './images/roadmap/open_guard_var2.jpg', legende: 'Garde Araignée (Spider Guard) : pied sur le biceps avec contrôle des manches.' },
      { img: './images/roadmap/open_guard_var3.jpg', legende: 'Bataille de contrôle des poignets et placement actif des jambes en No-Gi.' }
    ],
    top_position: {
      objectif: 'Maintenir la posture, casser ses grips et retirer ses crochets (pieds sur hanches/biceps) avant de contrôler ses jambes pour passer.',
      cles: [
        'Ne jamais laisser l’adversaire garder ses pieds plantés sur vos hanches ou vos biceps.',
        'Choisir entre un passage rapide (vitesse/Leg Toss) ou un passage lourd en pression.',
        'Attention aux clés de jambes dès que vous vous levez debout dans sa Garde Ouverte.'
      ],
      erreur: 'Avancer sans neutraliser ses crochets ni ses saisies de manches : vous vous faites renverser instantanément.'
    },
    bottom_position: {
      objectif: 'Rester mobile sur les hanches avec au moins 3 points de contact actifs (pieds + mains) et adapter vos sweeps selon qu’il est à genoux, accroupi ou debout.',
      cles: [
        'Un ou deux pieds actifs sur les hanches/biceps + contrôle d’au moins un poignet ou une manche.',
        'Avoir une réponse prête pour les 3 postures adverses : à genoux, accroupi ou debout.',
        'Ne jamais rester passif : créer constamment des déséquilibres.'
      ],
      erreur: 'Laisser ses jambes passives sans contact avec l’adversaire : il contourne vos pieds en une seconde.'
    },
    top_transitions: [
      { nom: 'Leg Toss → Genou sur le Ventre', desc: 'Saisir les pantalons/chevilles, jeter les jambes sur le côté et stabiliser en Knee Mount.' },
      { nom: 'Enrouler en Tortue → Prise de Dos', desc: 'Contourner la garde ouverte, forcer l’adversaire à tourner en Tortue et insérer les crochets.' }
    ],
    bottom_transitions: [
      { nom: 'Tripod Sweep (Renversement Trépied)', desc: 'Contre adversaire debout : main à la cheville, pied sur la hanche, autre pied derrière le genou.' },
      { nom: 'Butterfly Sweep (Renversement Papillon)', desc: 'Crochets entre ses jambes, contrôle d’un bras et bascule latérale vers le dessus.' },
      { nom: 'Heel Grab / Balloon / Tomahawk Sweep', desc: 'Renversements dynamiques exploitant la poussée vers l’avant de l’adversaire.' },
      { nom: 'Repousser et Remonter Debout', desc: 'Kick away & stand up : utiliser les pieds sur les hanches pour créer de la distance et se relever.' }
    ],
    submissions: [
      { nom: 'Triangle & Armbar depuis Garde Ouverte', desc: 'Très rapides à lancer lorsque l’adversaire reste à genoux.' },
      { nom: 'Clés de Cheville (Footlocks) — Dessus & Dessous', desc: 'Ouvertes aux deux combattants dès que le joueur du dessus se relève debout.' },
      { nom: 'Clé de Genou (Kneebar) — Dessus & Dessous', desc: 'Attaque directe sur la jambe tendue en transition de garde ouverte.' }
    ],
    checklist: [
      { id: 'og_1', label: 'Maintenir 3 points de contact actifs en Garde Ouverte (pieds + mains)' },
      { id: 'og_2', label: 'Réussir le Tripod Sweep contre un adversaire debout' },
      { id: 'og_3', label: 'Réussir le Butterfly Sweep depuis la Garde Papillon' },
      { id: 'og_4', label: 'Retirer les crochets et passer en Leg Toss vers Genou sur le Ventre' }
    ]
  },
  {
    id: 'half-guard',
    code: '1c',
    nom: 'La Demi-Garde',
    nom_en: 'Half Guard',
    badge: 'Module 1c • Contrôle d’une Jambe',
    badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    image: './images/roadmap/half_guard.jpg',
    resume: 'L’adversaire a passé la moitié de votre garde mais vous contrôlez UNE de ses jambes avec les vôtres. Utilisée offensivement, elle permet de plonger sous ses hanches et de le renverser.',
    variantes: [
      { img: './images/roadmap/half_guard_var1.jpg', legende: 'Half Butterfly Guard : combine le contrôle de Demi-Garde et le crochet Papillon.' },
      { img: './images/roadmap/half_guard_var2.jpg', legende: 'Deep Half Guard : variante avancée profondément sous les hanches adverses.' },
      { img: './images/roadmap/half_guard_var3.jpg', legende: 'X-Guard : hybride puissant entre Garde Ouverte et Demi-Garde.' }
    ],
    top_position: {
      objectif: 'Aplatir l’adversaire dos au tapis (Half Mount), annuler son underhook et contrôler sa tête et son bras éloigné pour libérer la jambe piégée.',
      cles: [
        'Empêcher absolument l’adversaire de se mettre sur le côté et de prendre l’underhook.',
        'Contrôler sa tête (crossface) et son bras éloigné avant de tenter de sortir le genou.',
        'Combiner les menaces de soumission (Kimura, étranglements) avec le passage de garde.'
      ],
      erreur: 'Laisser l’adversaire glisser son bras sous votre aisselle (underhook) : il va passer dans votre dos ou vous renverser.'
    },
    bottom_position: {
      objectif: 'Rester sur le côté (jamais à plat dos), sécuriser l’underhook avec le bras supérieur et protéger sa tête pour reprendre la Garde, renverser ou prendre le dos.',
      cles: [
        'Toujours rester sur le côté, jamais les deux omoplates collées au tapis.',
        'Gagner la bataille de l’underhook avec le bras supérieur et utiliser le crochet intérieur.',
        'Pour débuter : concentrez-vous d’abord sur le retour en Garde Fermée ou Ouverte (Reguard).'
      ],
      erreur: 'Se laisser aplatir dos au sol avec le crossface adverse : votre mobilité de hanche disparaît.'
    },
    top_transitions: [
      { nom: 'Contrôle haut du corps → Passage en Montée', desc: 'Aplatir le buste, dégager la jambe avec le cou-de-pied (pry legs with instep) et glisser en Montée.' },
      { nom: 'Contrôle bas du corps → Sprawl & Side Mount', desc: 'Contrôler les hanches, reculer en sprawl pour libérer le genou et arriver en Contrôle Latéral.' }
    ],
    bottom_transitions: [
      { nom: 'Crochet jambe extérieure & Retour en Garde', desc: 'Hook with outside leg & reguard → recréer l’espace et refermer la Garde.' },
      { nom: 'Insertion Crochet Papillon & Reguard', desc: 'Insert butterfly hook, lift & reguard → soulever l’adversaire pour récupérer la Garde.' },
      { nom: 'Foot Grab Sweep / Prise de Dos', desc: 'Avec l’underhook, attraper son pied opposé (Old School) ou contourner vers son dos.' }
    ],
    submissions: [
      { nom: 'Kimura (Dessus & Dessous)', desc: 'Soumission phare de la Demi-Garde, particulièrement efficace dès que le bras adverse traîne.' },
      { nom: 'Clé de Genou / Kneebar (Dessus & Dessous)', desc: 'Attaque directe sur la jambe engagée.' },
      { nom: 'Étranglement Manche (Sleeve Choke) & Clés de pied', desc: 'Depuis le dessus de la Demi-Garde (Ezekiel / Sleeve Choke en kimono, footlocks).' }
    ],
    checklist: [
      { id: 'hg_1', label: 'Rester sur le côté en Demi-Garde dessous et prendre l’underhook' },
      { id: 'hg_2', label: 'Revenir de la Demi-Garde vers la Garde Fermée (Reguard)' },
      { id: 'hg_3', label: 'Aplatir le partenaire dessus et passer en Montée ou Side Mount' },
      { id: 'hg_4', label: 'Appliquer un Sweep ou une Kimura depuis la Demi-Garde' }
    ]
  },
  {
    id: 'side-control',
    code: '2',
    nom: 'Contrôle Latéral (100 Kilos)',
    nom_en: 'Side Mount (Side Control)',
    badge: 'Module 2 • Immobilisation Clé',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    image: './images/roadmap/side_mount.jpg',
    resume: 'Aussi appelée "100 Kilos", c’est la position d’immobilisation centrale après un passage de garde. Elle offre une stabilité maximale et le plus grand choix de soumissions.',
    variantes: [
      { img: './images/roadmap/side_mount_var1.jpg', legende: 'Variante avec les deux bras contrôlant le même côté du buste adverse.' },
      { img: './images/roadmap/side_mount_var2.jpg', legende: 'Rotation vers la tête menant à la position Nord-Sud (North-South).' },
      { img: './images/roadmap/side_mount_var3.jpg', legende: 'Changement de hanches en Kesa-Gatame modifié (Modified Scarf Hold).' }
    ],
    top_position: {
      objectif: 'Contrôler le haut du corps avec votre poids et vos grips, bloquer la hanche proche (main ou genou) puis progresser vers Genou sur le Ventre, Montée ou Soumission.',
      cles: [
        'Garder une main ou un genou collé à sa hanche proche pour l’empêcher de réinsérer son genou.',
        'Mettre le poids sur la poitrine adverse (orteils actifs, pas les genoux morts au sol).',
        'Adapter les angles (Nord-Sud, Modified Scarf Hold) selon ses tentatives de sortie.'
      ],
      erreur: 'Laisser un espace entre votre hanche/coude et la hanche de l’adversaire : il va immédiatement glisser son genou et reprendre la Garde.'
    },
    bottom_position: {
      objectif: 'Installer immédiatement vos avant-bras en cadres (frames) au cou et à la hanche, bouger VOS hanches en crevette (shrimping) pour revenir en Garde ou en Tortue.',
      cles: [
        'Ne jamais pousser avec les bras tendus vers le plafond : utilisez la structure osseuse de vos avant-bras.',
        'Enchaîner plusieurs sorties en combinaison (une tentative crée l’ouverture pour la suivante).',
        'Option offensive rare mais utile : surveiller une opportunité de Kimura sur le bras proche de votre tête.'
      ],
      erreur: 'Tenter une seule sortie en force sans bouger les hanches (shrimping).'
    },
    top_transitions: [
      { nom: 'Monter en Genou sur le Ventre (Pop up to Knee Mount)', desc: 'Transition rapide pour créer de l’inconfort et ouvrir la défense adverse.' },
      { nom: 'Passer la jambe en Montée (Swing leg over to Mount)', desc: 'Progression directe vers la Full Mount (#4).' },
      { nom: 'Changement de hanches / Rotation Nord-Sud', desc: 'Switch hips (Modified Scarf Hold) ou tourner vers la tête (North-South) pour casser ses cadres.' }
    ],
    bottom_transitions: [
      { nom: 'Crevette & Récupération de Garde (Reguard)', desc: 'Éloigner les hanches latéralement et piéger sa jambe avec le pied ou le cou-de-pied.' },
      { nom: 'Underhook, Pontage & Single Leg', desc: 'Prendre l’underhook proche, ponter et remonter sur sa jambe.' },
      { nom: 'Bloquer la hanche & Passage en Tortue', desc: 'Se tourner sur les genoux en Tortue pour ensuite reprendre la Garde ou lutter.' }
    ],
    submissions: [
      { nom: 'Americana (V-Armlock)', desc: 'Fixer le poignet adverse au sol à 90° et verrouiller en figure-4.' },
      { nom: 'Kimura (Chicken Wing / Hammerlock)', desc: 'Isoler le bras éloigné ou proche en rotation d’épaule contrôlée.' },
      { nom: 'Near-Side Armbar & Spin Armbar', desc: 'Clé de bras sur le bras proche ou pivotée autour de la tête.' },
      { nom: 'Papercutter Choke (Kimono)', desc: 'Étranglement coupe-papier redoutable en utilisant le revers adverse.' }
    ],
    checklist: [
      { id: 'sm_1', label: 'Appliquer un Contrôle Latéral lourd en bloquant la hanche proche' },
      { id: 'sm_2', label: 'Sortir de 100 Kilos par cadres + crevette pour reprendre la Garde' },
      { id: 'sm_3', label: 'Passer de Side Mount vers Knee Mount ou Full Mount' },
      { id: 'sm_4', label: 'Finaliser par Americana, Kimura ou Papercutter Choke' }
    ]
  },
  {
    id: 'knee-on-belly',
    code: '3',
    nom: 'Genou sur le Ventre',
    nom_en: 'Knee Mount (Knee on Belly)',
    badge: 'Module 3 • Pression & Mobilité',
    badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    image: './images/roadmap/knee_mount.jpg',
    resume: 'Position redoutable où tout votre poids repose sur l’abdomen ou le plexus adverse via votre genou. Idéale pour ouvrir un adversaire très défensif et enchaîner vers la Montée.',
    variantes: [
      { img: './images/roadmap/knee_mount_var1.jpg', legende: 'Saisie classique col et pantalon au genou pour amplifier la pression.' },
      { img: './images/roadmap/knee_mount_var2.jpg', legende: 'Variante sans kimono (No-Gi) avec contrôle de la tête et du bras.' },
      { img: './images/roadmap/knee_mount_var3.jpg', legende: 'Reverse Knee Mount : utilisé en transition ou pour contrer les sorties.' }
    ],
    top_position: {
      objectif: 'Faire porter tout votre poids à l’adversaire (pas à vos pieds) tout en gardant votre jambe extérieure mobile pour suivre ses mouvements.',
      cles: [
        'Placer le genou ou le tibia sur le ventre/plexus et tirer le col + pantalon vers vous.',
        'Votre centre de gravité est haut : privilégiez la mobilité et redescendez en Side Mount si vous perdez l’équilibre.',
        'Surveiller dès qu’il pousse votre genou avec ses mains : c’est le signal pour l’Armbar.'
      ],
      erreur: 'Mettre son poids sur son pied extérieur au lieu de le faire reposer sur le genou posé sur l’adversaire.'
    },
    bottom_position: {
      objectif: 'Sortir sans tendre les bras lentement sur le genou. Tourner face à l’adversaire pour faire glisser son genou au sol ou repousser sa jambe vers la Demi-Garde.',
      cles: [
        'Échapper les hanches en tournant vers lui pour faire glisser son genou hors du ventre.',
        'Toujours anticiper sa transition vers la Montée ou Side Mount et s’échapper PENDANT le mouvement.',
        'Protéger le cou contre les étranglements croisés et Baseball Choke.'
      ],
      erreur: 'Pousser lentement le genou avec les bras tendus : vous offrez immédiatement un Armbar ou une Kimura.'
    },
    top_transitions: [
      { nom: 'Glisser le genou vers la Montée (Slide knee to Mount)', desc: 'Transition la plus fréquente : faire glisser le genou de l’autre côté du torse.' },
      { nom: 'Changer de côté (Switch Knee Mount)', desc: 'Passer en Genou sur le Ventre de l’autre côté pour déborder sa défense.' },
      { nom: 'Redescendre en Contrôle Latéral (Drop to Side Mount)', desc: 'Revenir à la stabilité de 100 Kilos si l’adversaire déstabilise votre base.' }
    ],
    bottom_transitions: [
      { nom: 'Fuite des hanches → Retour en Side Mount', desc: 'Tourner face à l’adversaire pour faire glisser son genou au tapis.' },
      { nom: 'Pousser la jambe → Demi-Garde (Half Guard)', desc: 'Pousser vivement le genou vers vos jambes pour capturer son tibia.' },
      { nom: 'Transition vers Low Single Leg', desc: 'Contrôler son pied/jambe extérieure en tournant pour le renverser.' }
    ],
    submissions: [
      { nom: 'Far-Side Spin Armbar & Near-Side Armbar', desc: 'Punition immédiate dès que l’adversaire pousse votre genou avec ses bras.' },
      { nom: 'Kimura (Hammerlock)', desc: 'Verrouillage du bras éloigné exposé par la défense.' },
      { nom: 'Cross Collar Choke & Baseball Choke (Kimono)', desc: 'Étranglements puissants si ses mains restent trop longtemps sur votre genou.' }
    ],
    checklist: [
      { id: 'km_1', label: 'Maintenir une pression lourde en Genou sur le Ventre avec pied mobile' },
      { id: 'km_2', label: 'Transitionner fluidement vers la Montée ou changer de côté' },
      { id: 'km_3', label: 'Sortir de dessous vers la Demi-Garde sans exposer les bras' },
      { id: 'km_4', label: 'Appliquer le Far-Side Spin Armbar ou une Kimura' }
    ]
  },
  {
    id: 'full-mount',
    code: '4',
    nom: 'La Montée',
    nom_en: 'The Mount (Full Mount)',
    badge: 'Module 4 • Domination Classique',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    image: './images/roadmap/full_mount.jpg',
    resume: 'Position classique de domination totale : assis sur le torse de l’adversaire, la gravité travaille entièrement pour vous. Votre poids sur son diaphragme limite sa respiration et sa mobilité.',
    variantes: [
      { img: './images/roadmap/full_mount_var1.jpg', legende: 'Montée Basse (Low Mount) : pieds crochetés sous les cuisses pour étouffer son pontage.' },
      { img: './images/roadmap/full_mount_var2.jpg', legende: 'Technical Mount (Triple Attack) : quand l’adversaire se tourne sur le côté.' },
      { img: './images/roadmap/full_mount_var3.jpg', legende: 'S-Mount : forte pression sur le diaphragme ouvrant les clés de bras.' }
    ],
    top_position: {
      objectif: 'Stabiliser le poids sur son ventre, anticiper ses pontages (Upa) et enchaîner les attaques en combinaison (ou prendre le dos s’il se retourne).',
      cles: [
        'Pieds rentrés le long ou légèrement sous ses cuisses, genoux serrés vers l’intérieur.',
        'Utiliser la Montée Basse (Low Mount) pour neutraliser un adversaire qui ponte fort.',
        'S’il se tourne sur le côté, passer en Technical Mount ou S-Mount.'
      ],
      erreur: 'Rester trop haut sans base : un bon pontage Upa peut vous renverser dans sa Garde.'
    },
    bottom_position: {
      objectif: 'Garder les coudes collés aux côtes (jamais de bras tendus) et combiner systématiquement les deux sorties reines : l’Upa et la sortie Coude-Genou.',
      cles: [
        'Ne JAMAIS pousser son torse comme au développé couché (cadeau immédiat pour l’Armbar).',
        'Enchaîner Upa ↔ Sortie Coude-Genou : quand il se défend contre l’une, il ouvre l’autre.',
        'Rester calme et respirer malgré la pression sur le diaphragme.'
      ],
      erreur: 'Pousser avec les bras tendus ou tourner le dos à plat ventre (ce qui donne le Contrôle du Dos #1).'
    },
    top_transitions: [
      { nom: 'Croiser son bras & Prendre le Dos (Take the Back)', desc: 'L’amener à se tourner sur le côté puis passer en Rear Mount (#1).' },
      { nom: 'Passer en Technical Mount ou S-Mount', desc: 'Isoler le haut du corps pour préparer l’Armbar ou l’étranglement.' },
      { nom: 'Démonter vers Genou sur le Ventre (Dismount)', desc: 'Revenir en Knee Mount ou Side Mount si vous sentez l’équilibre menacé.' }
    ],
    bottom_transitions: [
      { nom: 'Sortie Upa (Trap & Roll)', desc: 'Piéger son bras ET son pied du même côté, ponter explosivement vers le haut et rouler dans sa Garde.' },
      { nom: 'Sortie Coude-Genou (Elbow-Knee Escape)', desc: 'Se mettre sur le côté, pousser son genou avec coude + main et faire une crevette vers la Demi-Garde puis la Garde Fermée.' }
    ],
    submissions: [
      { nom: 'Floating Armbar (Clé de Bras depuis la Montée)', desc: 'Surtout quand l’adversaire pose ses mains sur votre poitrine.' },
      { nom: 'Cross Collar Choke (Étranglement Croisé en Kimono)', desc: 'Deux mains profondes dans le col, coudes rentrés.' },
      { nom: 'Americana, Head-and-Arm Choke & Triangle', desc: 'Enchaîner ces attaques pour que chaque défense ouvre la soumission suivante.' }
    ],
    checklist: [
      { id: 'fm_1', label: 'Maintenir la Montée (y compris Montée Basse) face aux pontages' },
      { id: 'fm_2', label: 'Réussir la sortie Upa (Trap & Roll) des deux côtés' },
      { id: 'fm_3', label: 'Réussir la sortie Coude-Genou jusqu’à la Garde Fermée' },
      { id: 'fm_4', label: 'Enchaîner S-Mount → Clé de Bras ou Étranglement Croisé' }
    ]
  },
  {
    id: 'back-control',
    code: '5',
    nom: 'Contrôle du Dos',
    nom_en: 'Rear Mount (Back Control)',
    badge: 'Module 5 • Position Ultime (#1)',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    image: './images/roadmap/rear_mount.jpg',
    resume: 'La position ultime de la hiérarchie JJB : vous êtes derrière votre adversaire avec vos deux crochets en place (chevilles NON croisées). Il ne voit pas vos attaques et son cou est exposé.',
    variantes: [
      { img: './images/roadmap/rear_mount_var1.jpg', legende: 'Insertion des crochets sur un adversaire en Tortue pour prendre le dos.' },
      { img: './images/roadmap/rear_mount_var2.jpg', legende: 'Aplatissement complet de l’adversaire face au tapis en poussant les hanches.' },
      { img: './images/roadmap/rear_mount_var3.jpg', legende: 'Triangle de corps (Body Triangle) pour les jambes longues.' }
    ],
    top_position: {
      objectif: 'Maintenir les crochets actifs (sans croiser les chevilles), contrôler le buste en ceinture de sécurité et finaliser rapidement par étranglement.',
      cles: [
        'Règle absolue : ne JAMAIS croiser vos chevilles devant ses hanches (risque de clé de cheville immédiate).',
        'Aplatir l’adversaire face au sol ou verrouiller un Body Triangle (figure-4) pour amplifier le contrôle.',
        'Valide que vous soyez face au plafond ou face au tapis tant que vos deux crochets sont dedans.'
      ],
      erreur: 'Croiser ses propres chevilles devant l’adversaire ou relâcher le contrôle du haut du corps.'
    },
    bottom_position: {
      objectif: 'Sortie en plusieurs étapes : 1) Protéger le cou (priorité absolue). 2) Mettre le dos au tapis. 3) Glisser latéralement vers la Demi-Garde ou la Garde.',
      cles: [
        'Défendre le cou en priorité absolue en combattant ses mains (2 contre 1).',
        'Si vous êtes à plat ventre, votre premier but est de tourner pour mettre votre dos au sol.',
        'Forcer l’adversaire à passer "seulement" en Side Mount est déjà une petite victoire.'
      ],
      erreur: 'Négliger la défense du cou pour essayer de retirer ses pieds en premier.'
    },
    top_transitions: [
      { nom: 'Verrouillage en Body Triangle (Figure-4 Bodylock)', desc: 'Passer le cou-de-pied derrière son propre genou autour de la taille adverse.' },
      { nom: 'Transition vers la Montée ou Side Mount', desc: 'S’il s’échappe presque du dos, basculer immédiatement dessus en Montée pour garder la domination.' }
    ],
    bottom_transitions: [
      { nom: 'Croiser son bras & Revenir face à lui en Garde', desc: 'Cross his arm & turn to face him in his Guard.' },
      { nom: 'Glissement latéral vers la Demi-Garde', desc: 'Lateral slide to Half Guard → coller les épaules au tapis et sortir les hanches.' }
    ],
    submissions: [
      { nom: 'Étranglement Arrière (Rear Naked Choke / RNC)', desc: 'Soumission reine du dos — lien tutoriel officiel Stephan Kesting inclus ci-dessous.' },
      { nom: 'Étranglement au Col Glissé (Sliding Collar Choke)', desc: 'En kimono, saisie profonde du col et traction opposée.' },
      { nom: 'Clé de Bras depuis le Dos (Straight Armbar)', desc: 'Transition rapide vers le bras (avec risque calculé de perdre le dos).' }
    ],
    videoUrl: 'https://www.youtube.com/watch?v=176SLdBhj_A',
    videoLabel: 'Voir le tutoriel officiel RNC de Stephan Kesting (YouTube) ↗',
    checklist: [
      { id: 'rm_1', label: 'Maintenir le Contrôle du Dos avec crochets sans croiser les chevilles' },
      { id: 'rm_2', label: 'Appliquer l’Étranglement Arrière (RNC) proprement' },
      { id: 'rm_3', label: 'Défendre le cou et ramener ses omoplates au tapis' },
      { id: 'rm_4', label: 'Sortir du Contrôle du Dos vers la Demi-Garde ou la Garde' }
    ]
  },
  {
    id: 'turtle',
    code: '6',
    nom: 'La Tortue',
    nom_en: 'The Turtle',
    badge: 'Module 6 • Transition Défensive',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    image: './images/roadmap/turtle.jpg',
    resume: 'Position en boule sur les genoux et coudes. Ce n’est PAS un endroit où rester dessous : elle sert uniquement de pont transitoire rapide pour éviter d’être immobilisé et revenir en Garde.',
    variantes: [
      { img: './images/roadmap/turtle_var1.jpg', legende: 'Contrôle latéral du buste avec un genou au sol et pied extérieur en équilibre.' },
      { img: './images/roadmap/turtle_var2.jpg', legende: 'Ouverture avec le pied pour insérer les crochets et prendre le dos.' },
      { img: './images/roadmap/turtle_var3.jpg', legende: 'Position tête-à-tête (Front Headlock) avec jambes en sprawl pour peser dessus.' }
    ],
    top_position: {
      objectif: 'Rester connecté pour lui faire porter tout votre poids, le fatiguer puis insérer vos crochets pour prendre le Dos (#1) ou le retourner en Contrôle Latéral.',
      cles: [
        'Mettre le poids sur son dos/épaules pour l’épuiser et ouvrir l’espace entre coude et genou.',
        'Stabiliser d’abord le dessus avant d’insérer les crochets vers le Rear Mount.',
        'En tête-à-tête, garder les jambes en sprawl loin derrière pour empêcher toute saisie de jambe.'
      ],
      erreur: 'Se jeter trop haut sur son dos sans contrôle : il peut vous faire basculer par-dessus son épaule.'
    },
    bottom_position: {
      objectif: 'Ne JAMAIS laisser l’adversaire stabiliser son poids. Protéger cou et hanches et sortir dynamiquement vers la Garde ou debout.',
      cles: [
        'Coudes serrés devant les genoux pour empêcher l’insertion des crochets.',
        'Menton rentré et mains près du col contre le Clock Choke et l’Anaconda.',
        'Agir immédiatement : la Tortue est un passage éclair vers la Garde, jamais un refuge.'
      ],
      erreur: 'Rester immobile en boule en attendant : vous offrez votre dos (Rear Mount) ou un étranglement.'
    },
    top_transitions: [
      { nom: 'Insérer les crochets → Contrôle du Dos (Rear Mount)', desc: 'Objectif prioritaire depuis le dessus de la Tortue.' },
      { nom: 'Retourner l’adversaire → Contrôle Latéral', desc: 'Turn him over, secure Side Mount → sécuriser une immobilisation sur le dos.' }
    ],
    bottom_transitions: [
      { nom: 'Turn-in & Retour en Garde (Reguard)', desc: 'Pivoter face à l’adversaire pour placer ses jambes entre vous deux.' },
      { nom: 'Granby Roll (Roulade d’épaule vers la Garde)', desc: 'Turn out & rolling reguard → roulade sur les épaules pour rétablir la Garde.' },
      { nom: 'Sit-out & Prise de Dos / Renversement sur bras piégé', desc: 'Piéger un bras trop engagé pour le faire rouler, ou saisir ses jambes en lutte.' }
    ],
    submissions: [
      { nom: 'Clock Choke (Étranglement Horloge en Kimono)', desc: 'Saisie profonde du col et déplacement en cercle autour de la tête.' },
      { nom: 'Anaconda Choke & Clés de Bras avec les jambes', desc: 'Attaques directes sans même avoir besoin de prendre le dos.' },
      { nom: 'Rolling Kneebar & Kimura (depuis dessous)', desc: 'Contres surprises depuis le dessous de la Tortue.' }
    ],
    checklist: [
      { id: 'tu_1', label: 'Fermer l’espace coudes-genoux pour bloquer l’insertion des crochets' },
      { id: 'tu_2', label: 'Sortir de la Tortue vers la Garde (Turn-in ou Granby Roll)' },
      { id: 'tu_3', label: 'Insérer ses crochets depuis dessus pour prendre le Contrôle du Dos' },
      { id: 'tu_4', label: 'Appliquer un Clock Choke ou retourner l’adversaire en Side Mount' }
    ]
  }
];

export class RoadmapManager {
  constructor() {
    this.progress = this.loadProgress();
    this.viewMode = 'positions'; // 'map' (Carte & Stratégies) ou 'positions' (Modules Positionnels)
    this.selectedId = GRAPPLEARTS_POSITIONS[0].id;
    this.activeSubTab = 'top_position'; // 'top_position' | 'bottom_position' | 'top_transitions' | 'bottom_transitions' | 'submissions'

    this.modePositionsBtn = document.getElementById('modePositionsBtn');
    this.modeMapBtn = document.getElementById('modeMapBtn');
    this.positionsViewEl = document.getElementById('roadmapPositionsView');
    this.mapViewEl = document.getElementById('roadmapMapView');

    this.hierarchyEl = document.getElementById('roadmapHierarchyList');
    this.detailEl = document.getElementById('roadmapDetailCard');
    this.progressTextEl = document.getElementById('roadmapProgressText');
    this.progressBarEl = document.getElementById('roadmapProgressBar');
    this.resetProgressBtn = document.getElementById('resetRoadmapProgressBtn');

    this.bindModeButtons();
    this.renderMapView();
    this.renderAll();
  }

  bindModeButtons() {
    this.modePositionsBtn?.addEventListener('click', () => {
      this.viewMode = 'positions';
      this.updateViewMode();
    });
    this.modeMapBtn?.addEventListener('click', () => {
      this.viewMode = 'map';
      this.updateViewMode();
    });
    this.resetProgressBtn?.addEventListener('click', () => {
      if (confirm('Réinitialiser votre progression didactique ?')) {
        this.progress = {};
        this.saveProgress();
        this.renderAll();
      }
    });
    this.updateViewMode();
  }

  updateViewMode() {
    if (this.viewMode === 'map') {
      this.positionsViewEl?.classList.add('hidden');
      this.mapViewEl?.classList.remove('hidden');
      if (this.modeMapBtn) {
        this.modeMapBtn.className = 'px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold font-hud text-xs transition shadow';
      }
      if (this.modePositionsBtn) {
        this.modePositionsBtn.className = 'px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold font-hud text-xs transition';
      }
    } else {
      this.mapViewEl?.classList.add('hidden');
      this.positionsViewEl?.classList.remove('hidden');
      if (this.modePositionsBtn) {
        this.modePositionsBtn.className = 'px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold font-hud text-xs transition shadow';
      }
      if (this.modeMapBtn) {
        this.modeMapBtn.className = 'px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold font-hud text-xs transition';
      }
    }
  }

  loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  }

  saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch {}
  }

  toggleCheck(checkId) {
    this.progress[checkId] = !this.progress[checkId];
    this.saveProgress();
    this.renderAll();
  }

  getTotalStats() {
    let total = 0;
    let done = 0;
    GRAPPLEARTS_POSITIONS.forEach(pos => {
      pos.checklist.forEach(item => {
        total++;
        if (this.progress[item.id]) done++;
      });
    });
    return { done, total, percent: total > 0 ? Math.round((done / total) * 100) : 0 };
  }

  getPositionStats(pos) {
    const total = pos.checklist.length;
    const done = pos.checklist.filter(item => this.progress[item.id]).length;
    return { done, total };
  }

  renderAll() {
    this.renderGlobalProgress();
    this.renderHierarchy();
    this.renderDetail();
  }

  renderGlobalProgress() {
    const { done, total, percent } = this.getTotalStats();
    if (this.progressTextEl) {
      this.progressTextEl.innerText = `${done} / ${total} acquis (${percent}%)`;
    }
    if (this.progressBarEl) {
      this.progressBarEl.style.width = `${percent}%`;
    }
  }

  renderMapView() {
    if (!this.mapViewEl) return;
    this.mapViewEl.innerHTML = `
      <div class="space-y-6">
        <!-- Hiérarchie Officielle des 12 Situations (Page 6 du PDF) -->
        <div class="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 class="text-lg sm:text-xl font-bold font-hud text-white">📊 HIÉRARCHIE POSITIONNELLE DES 12 SITUATIONS</h3>
              <p class="text-xs text-slate-400">Extrait officiel de la Roadmap for BJJ : la seule position neutre en-dessous est la Garde. En-dessous dans toute autre position, vous êtes en danger.</p>
            </div>
            <span class="text-[10px] font-mono px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 self-start">Du #1 (Meilleure) au #12 (Pire)</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
            ${HIERARCHY_12_LEVELS.map(lvl => `
              <div class="p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs ${lvl.color}">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="font-mono font-bold w-6 text-center shrink-0">#${lvl.rang}</span>
                  <span class="truncate">${lvl.label}</span>
                </div>
                <span class="text-[9px] font-mono px-2 py-0.5 rounded bg-black/30 shrink-0">${lvl.zone}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Diagrammes Officiels : Stratégie Offensive & Stratégie Défensive (Pages 11-12 du PDF) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl space-y-3">
            <div class="space-y-1">
              <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">STRATÉGIE OFFENSIVE (DESSUS)</span>
              <h4 class="text-base sm:text-lg font-bold font-hud text-white">Monter dans la Hiérarchie</h4>
            </div>
            <div class="rounded-2xl overflow-hidden bg-white p-2 border border-slate-700">
              <img src="./images/roadmap/strategy_offensive.png" alt="Stratégie Offensive Grapplearts" class="w-full h-auto object-contain" loading="lazy">
            </div>
            <ol class="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Dans la <strong>Garde</strong> adverse → passez la garde vers le <strong>Side Mount</strong>.</li>
              <li>Depuis <strong>Side Mount</strong> → progressez en <strong>Knee Mount</strong> ou directement en <strong>Mount</strong>.</li>
              <li>Depuis <strong>Knee Mount</strong> → passez en <strong>Mount</strong> ou prenez directement le <strong>Rear Mount</strong>.</li>
              <li>Depuis <strong>Mount</strong> → prenez le <strong>Rear Mount</strong> (et surveillez les soumissions à chaque étape).</li>
            </ol>
          </div>

          <div class="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl space-y-3">
            <div class="space-y-1">
              <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">STRATÉGIE DÉFENSIVE (DESSOUS)</span>
              <h4 class="text-base sm:text-lg font-bold font-hud text-white">S'échapper vers la Sécurité</h4>
            </div>
            <div class="rounded-2xl overflow-hidden bg-white p-2 border border-slate-700">
              <img src="./images/roadmap/strategy_defensive.png" alt="Stratégie Défensive Grapplearts" class="w-full h-auto object-contain" loading="lazy">
            </div>
            <ol class="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Depuis <strong>toute mauvaise position</strong> (Side Mount, Knee Mount, Mount, Rear Mount) → cherchez en priorité à revenir en <strong>Garde</strong>, ou à défaut en <strong>Tortue</strong>.</li>
              <li>Utilisez la <strong>Tortue</strong> uniquement comme <strong>position de transition</strong> : revenez immédiatement en <strong>Garde</strong> (Fermée, Ouverte ou Demi-Garde).</li>
            </ol>
          </div>
        </div>

        <!-- Fondamentaux Techniques : Crochets & Mobilité des Hanches (Page 13 du PDF) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <h4 class="text-xs font-mono font-bold text-cyan-400 uppercase">🦶 L'importance des Crochets (Hooks)</h4>
            <p class="text-xs text-slate-300 leading-relaxed">
              En JJB, vos jambes et vos pieds servent de mains supplémentaires appelées <strong>crochets</strong> (en Contrôle du Dos, Garde Papillon, Garde Ouverte). Placer, maintenir et retirer les crochets est aussi vital que la bataille de grips en Judo ou en Lutte.
            </p>
          </div>
          <div class="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <h4 class="text-xs font-mono font-bold text-emerald-400 uppercase">🦐 La Mobilité des Hanches (Shrimping / Crevette)</h4>
            <p class="text-xs text-slate-300 leading-relaxed">
              <em>"Bouge tes hanches !"</em> est le conseil n°1 de tout professeur de JJB. La crevette arrière (<em>backwards shrimping</em>) est l’exercice solo le plus important pour sortir des immobilisations, créer des angles et placer vos soumissions.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  renderHierarchy() {
    if (!this.hierarchyEl) return;
    this.hierarchyEl.innerHTML = '';

    GRAPPLEARTS_POSITIONS.forEach(pos => {
      const isSelected = pos.id === this.selectedId;
      const stats = this.getPositionStats(pos);
      const isComplete = stats.done === stats.total;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `w-full text-left p-2.5 sm:p-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-2.5 cursor-pointer ${
        isSelected
          ? 'bg-cyan-950/50 border-cyan-400 shadow-lg shadow-cyan-500/10'
          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
      }`;

      btn.innerHTML = `
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="${pos.image}" alt="${pos.nom}" class="w-11 h-11 rounded-xl object-cover border ${isSelected ? 'border-cyan-400' : 'border-slate-700'} shrink-0" loading="lazy">
          <div class="min-w-0">
            <div class="font-bold font-hud text-sm text-white truncate">${pos.code}. ${pos.nom}</div>
            <div class="text-[11px] font-mono text-slate-400 truncate">${pos.nom_en}</div>
          </div>
        </div>
        <div class="shrink-0">
          <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border ${
            isComplete
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
              : 'bg-slate-900 text-slate-400 border-slate-700'
          }">
            ${isComplete ? '✓' : ''} ${stats.done}/${stats.total}
          </span>
        </div>
      `;

      btn.addEventListener('click', () => {
        this.selectedId = pos.id;
        this.renderAll();
      });

      this.hierarchyEl.appendChild(btn);
    });
  }

  renderSubTabContent(pos) {
    if (this.activeSubTab === 'top_position') {
      const d = pos.top_position;
      return `
        <div class="space-y-3">
          <div class="p-3.5 rounded-xl bg-cyan-950/25 border border-cyan-500/30">
            <div class="text-[10px] font-mono font-bold text-cyan-400 uppercase mb-1">Objectif Stratégique (Au-Dessus)</div>
            <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">${d.objectif}</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div class="text-[10px] font-mono font-bold text-slate-400 uppercase">Points Clés de Contrôle</div>
            <ul class="space-y-1.5 text-xs text-slate-300">
              ${d.cles.map(c => `<li class="flex items-start gap-2"><span class="text-cyan-400 font-bold">✓</span><span>${c}</span></li>`).join('')}
            </ul>
          </div>
          <div class="p-3 rounded-xl bg-rose-950/25 border border-rose-500/40 flex items-start gap-2.5 text-xs text-rose-100">
            <span class="shrink-0">⚠️</span>
            <div><strong class="text-rose-400">Erreur à éviter :</strong> ${d.erreur}</div>
          </div>
        </div>
      `;
    }

    if (this.activeSubTab === 'bottom_position') {
      const d = pos.bottom_position;
      return `
        <div class="space-y-3">
          <div class="p-3.5 rounded-xl bg-amber-950/25 border border-amber-500/30">
            <div class="text-[10px] font-mono font-bold text-amber-400 uppercase mb-1">Objectif Stratégique (En-Dessous)</div>
            <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">${d.objectif}</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div class="text-[10px] font-mono font-bold text-slate-400 uppercase">Principes de Survie & Défense</div>
            <ul class="space-y-1.5 text-xs text-slate-300">
              ${d.cles.map(c => `<li class="flex items-start gap-2"><span class="text-amber-400 font-bold">✓</span><span>${c}</span></li>`).join('')}
            </ul>
          </div>
          <div class="p-3 rounded-xl bg-rose-950/25 border border-rose-500/40 flex items-start gap-2.5 text-xs text-rose-100">
            <span class="shrink-0">⚠️</span>
            <div><strong class="text-rose-400">Erreur à éviter :</strong> ${d.erreur}</div>
          </div>
        </div>
      `;
    }

    if (this.activeSubTab === 'top_transitions') {
      return `
        <div class="space-y-2.5">
          <div class="text-[11px] font-mono text-cyan-400 font-bold uppercase">Passages & Progressions Positionnelles (Top Transitions)</div>
          ${pos.top_transitions.map((t, i) => `
            <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div class="font-bold text-xs sm:text-sm text-white font-hud">${i + 1}. ${t.nom}</div>
              <p class="text-xs text-slate-300 leading-relaxed">${t.desc}</p>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (this.activeSubTab === 'bottom_transitions') {
      return `
        <div class="space-y-2.5">
          <div class="text-[11px] font-mono text-emerald-400 font-bold uppercase">Renversements (Sweeps) & Sorties (Escapes)</div>
          ${pos.bottom_transitions.map((t, i) => `
            <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div class="font-bold text-xs sm:text-sm text-white font-hud">${i + 1}. ${t.nom}</div>
              <p class="text-xs text-slate-300 leading-relaxed">${t.desc}</p>
            </div>
          `).join('')}
        </div>
      `;
    }

    // submissions
    return `
      <div class="space-y-2.5">
        <div class="text-[11px] font-mono text-orange-400 font-bold uppercase">Soumissions à Haut Pourcentage (Submissions)</div>
        ${pos.submissions.map((s, i) => `
          <div class="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div class="font-bold text-xs sm:text-sm text-white font-hud">${i + 1}. ${s.nom}</div>
            <p class="text-xs text-slate-300 leading-relaxed">${s.desc}</p>
          </div>
        `).join('')}
        ${pos.videoUrl ? `
          <a href="${pos.videoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold transition">
            <span>▶</span> ${pos.videoLabel}
          </a>
        ` : ''}
      </div>
    `;
  }

  renderDetail() {
    if (!this.detailEl) return;
    const pos = GRAPPLEARTS_POSITIONS.find(p => p.id === this.selectedId) || GRAPPLEARTS_POSITIONS[0];

    const subTabs = [
      { id: 'top_position', label: '⬆️ Position Dessus' },
      { id: 'bottom_position', label: '⬇️ Position Dessous' },
      { id: 'top_transitions', label: '↗️ Transitions Dessus' },
      { id: 'bottom_transitions', label: '↙️ Sorties / Sweeps' },
      { id: 'submissions', label: '🔒 Soumissions' }
    ];

    this.detailEl.innerHTML = `
      <div class="space-y-5">
        <!-- En-tête + Photo Principale Officielle Grapplearts -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b border-slate-800 pb-5">
          <div class="md:col-span-7 space-y-2">
            <span class="inline-block text-[10px] sm:text-xs font-mono px-2.5 py-0.5 rounded-full border font-bold ${pos.badgeColor}">
              ${pos.badge}
            </span>
            <h3 class="text-xl sm:text-2xl font-bold font-hud text-white">${pos.code}. ${pos.nom}</h3>
            <p class="text-xs font-mono text-cyan-300/90 italic">${pos.nom_en}</p>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">${pos.resume}</p>
            <div class="text-[10px] font-mono text-slate-500">
              📷 Photographie officielle — Roadmap for BJJ App (Stephan Kesting / Grapplearts)
            </div>
          </div>
          <div class="md:col-span-5">
            <div class="rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-xl">
              <img src="${pos.image}" alt="${pos.nom} - Grapplearts" class="w-full h-56 sm:h-60 object-cover">
            </div>
          </div>
        </div>

        <!-- Menu 5 Onglets exact de l'Application Roadmap for BJJ -->
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5 border-b border-slate-800 pb-3">
            ${subTabs.map(t => `
              <button type="button" data-subtab="${t.id}" class="roadmap-subtab-btn px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                this.activeSubTab === t.id
                  ? 'bg-cyan-500 text-slate-950 shadow'
                  : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-cyan-500/50'
              }">
                ${t.label}
              </button>
            `).join('')}
          </div>

          <div id="roadmapSubTabPanel">
            ${this.renderSubTabContent(pos)}
          </div>
        </div>

        <!-- Galerie des 3 Variantes Officielles du PDF -->
        <div class="space-y-2 pt-2 border-t border-slate-800/80">
          <h4 class="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            📸 Variantes Officielles Illustrées (Grapplearts)
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${pos.variantes.map(v => `
              <figure class="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex flex-col">
                <img src="${v.img}" alt="${v.legende}" class="w-full h-36 object-cover bg-slate-900" loading="lazy">
                <figcaption class="p-2.5 text-[11px] text-slate-300 leading-snug flex-1">
                  ${v.legende}
                </figcaption>
              </figure>
            `).join('')}
          </div>
        </div>

        <!-- Checklist de Maîtrise Didactique -->
        <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-mono font-bold text-yellow-400 uppercase tracking-wider">✅ Ma Checklist de Maîtrise (Sauvegardée)</h4>
            <span class="text-[10px] font-mono text-slate-400">Cochez vos acquis</span>
          </div>
          <div class="space-y-2">
            ${pos.checklist.map(item => {
              const checked = !!this.progress[item.id];
              return `
                <label class="flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition ${
                  checked
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-200'
                }">
                  <input type="checkbox" data-check="${item.id}" ${checked ? 'checked' : ''} class="roadmap-checkbox w-4 h-4 accent-emerald-400 shrink-0">
                  <span class="text-xs ${checked ? 'line-through opacity-80' : ''}">${item.label}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    this.detailEl.querySelectorAll('.roadmap-subtab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeSubTab = e.currentTarget.getAttribute('data-subtab');
        this.renderDetail();
      });
    });

    this.detailEl.querySelectorAll('.roadmap-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const id = e.currentTarget.getAttribute('data-check');
        this.toggleCheck(id);
      });
    });
  }
}
