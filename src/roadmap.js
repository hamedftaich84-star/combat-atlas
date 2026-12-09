/**
 * Parcours Didactique "Feuille de Route" (Roadmap for BJJ)
 * Basé fidèlement sur le livre officiel de Stephan Kesting (www.grapplearts.com)
 * Avec les photographies officielles extraites de "A Roadmap for Brazilian Jiu-jitsu"
 */

const STORAGE_KEY = 'combat_atlas_roadmap_progress_v2';

export const GRAPPLEARTS_POSITIONS = [
  {
    id: 'back-control',
    rang: 1,
    nom: 'Contrôle du Dos',
    nom_en: 'Rear Mount (Back Control)',
    badge: 'Rang #1 • Position Ultime',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    image: './images/roadmap/rear_mount.jpg',
    variantes: [
      { img: './images/roadmap/rear_mount_var1.jpg', legende: 'Insertion des crochets sur un adversaire en Tortue pour prendre le dos.' },
      { img: './images/roadmap/rear_mount_var2.jpg', legende: 'Aplatissement complet de l’adversaire face au tapis en poussant les hanches.' },
      { img: './images/roadmap/rear_mount_var3.jpg', legende: 'Verrouillage en triangle de corps (Body Triangle) autour du torse.' }
    ],
    resume: 'Considérée comme la position ultime en JJB : vous êtes dans le dos de l’adversaire avec vos deux crochets en place (chevilles NON croisées). Il ne peut pas voir vos attaques et son cou est totalement exposé.',
    objectif_haut: 'Maintenir la prise ceinture de sécurité (seatbelt) et les deux crochets actifs pour finaliser rapidement par étranglement arrière (RNC) ou au col.',
    objectif_bas: 'Priorité n°1 : protéger le cou (combattre les mains). Ensuite, si vous êtes à plat ventre, tournez pour remettre le dos au tapis puis glissez vos hanches vers la demi-garde ou la garde.',
    controles: [
      'Crochets actifs à l’intérieur des cuisses — ne JAMAIS croiser les chevilles devant son corps',
      'Contrôle du haut du corps en ceinture de sécurité (un bras par-dessus l’épaule, l’autre sous l’aisselle)',
      'Aplatir l’adversaire ou verrouiller un triangle de corps (Body Triangle) pour empêcher toute rotation'
    ],
    sorties: [
      {
        nom: 'Défense du cou & Retour dos au tapis',
        etapes: '1. Protéger la gorge à deux mains contre le bras étrangleur. 2. Tourner le buste pour mettre le dos au sol. 3. Dégager le crochet inférieur et revenir en Garde.'
      },
      {
        nom: 'Glissement latéral vers la Demi-Garde',
        etapes: '1. Bloquer son bras étrangleur. 2. Glisser les épaules et les hanches latéralement vers le côté opposé au crochet. 3. Capturer une jambe en Demi-Garde.'
      }
    ],
    attaques: [
      {
        nom: 'Étranglement Arrière (Rear Naked Choke / RNC)',
        etapes: 'Glisser l’avant-bras sous le menton, saisir son propre biceps et placer la seconde main derrière la tête avant de serrer.'
      },
      {
        nom: 'Étranglement au Col Glissé / Clé de Bras',
        etapes: 'Saisir le revers profond en kimono (Sliding Collar Choke) ou basculer sur le côté pour une clé de bras directe.'
      }
    ],
    erreur_debutant: 'Croiser ses propres chevilles devant les hanches de l’adversaire : il peut croiser ses pieds par-dessus les vôtres et vous soumettre instantanément par clé de cheville !',
    checklist: [
      { id: 'back_1', label: 'Maintenir le Contrôle du Dos avec les crochets sans croiser les chevilles' },
      { id: 'back_2', label: 'Finaliser par Étranglement Arrière (RNC) ou au col' },
      { id: 'back_3', label: 'Défendre le cou et ramener son dos au tapis' },
      { id: 'back_4', label: 'Glisser latéralement pour récupérer la Demi-Garde' }
    ]
  },
  {
    id: 'full-mount',
    rang: 2,
    nom: 'La Montée',
    nom_en: 'The Mount (Full Mount)',
    badge: 'Rang #2 • Domination Classique',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    image: './images/roadmap/full_mount.jpg',
    variantes: [
      { img: './images/roadmap/full_mount_var1.jpg', legende: 'Montée Basse (Low Mount) : crochets sous les cuisses pour étouffer le pontage.' },
      { img: './images/roadmap/full_mount_var2.jpg', legende: 'Montée Technique (Technical Mount) quand l’adversaire se tourne sur le côté.' },
      { img: './images/roadmap/full_mount_var3.jpg', legende: 'S-Mount : forte pression sur le diaphragme préparant la Clé de Bras.' }
    ],
    resume: 'La position classique de domination : votre poids repose sur le ventre et le diaphragme adverse, les pieds rentrés le long de ses cuisses et les genoux serrés pour limiter sa mobilité.',
    objectif_haut: 'Maintenir l’équilibre face aux pontages, puis avancer vers les soumissions (Armbar, étranglement croisé, Americana) ou prendre le dos s’il se tourne.',
    objectif_bas: 'Ne jamais pousser avec les bras tendus (cadeau pour une clé de bras). Combiner systématiquement les deux sorties fondamentales : l’Upa et la sortie Coude-Genou.',
    controles: [
      'Poids relâché sur le ventre/diaphragme, genoux qui pincent les flancs adverses',
      'En Montée Basse : crocheter ses jambes avec vos pieds pour neutraliser son pontage',
      'Passer en Technical Mount ou S-Mount dès qu’il se tourne sur le côté'
    ],
    sorties: [
      {
        nom: 'Sortie Upa (Piéger Bras + Jambe & Ponter)',
        etapes: '1. Bloquer le bras et le pied adverses du MÊME côté. 2. Ponter explosivement les hanches vers le haut. 3. Rouler vers le côté bloqué pour finir dans sa Garde.'
      },
      {
        nom: 'Sortie Coude-Genou (Elbow-Knee Escape)',
        etapes: '1. Se tourner sur le côté et placer coude + main contre son genou. 2. Faire une crevette (shrimping) pour glisser sa jambe dessous vers la Demi-Garde. 3. Répéter pour la Garde Fermée.'
      }
    ],
    attaques: [
      {
        nom: 'Clé de Bras depuis la Montée (Armbar)',
        etapes: 'Isoler un bras (souvent quand l’adversaire pousse votre torse), passer en S-Mount puis passer la jambe par-dessus sa tête.'
      },
      {
        nom: 'Étranglement Croisé / Americana',
        etapes: 'Appliquer un Cross-Collar Choke (en kimono) ou verrouiller le poignet au sol en V (Americana).'
      }
    ],
    erreur_debutant: 'En-dessous : pousser le torse de l’adversaire comme au développé couché avec les bras tendus. C’est l’ouverture directe vers la Clé de Bras.',
    checklist: [
      { id: 'mount_1', label: 'Maintenir la Montée (y compris Montée Basse) contre un partenaire actif' },
      { id: 'mount_2', label: 'Réussir la sortie Upa (Trap & Roll) des deux côtés' },
      { id: 'mount_3', label: 'Réussir la sortie Coude-Genou jusqu’à la Garde Fermée' },
      { id: 'mount_4', label: 'Enchaîner S-Mount → Clé de Bras (Armbar)' }
    ]
  },
  {
    id: 'knee-on-belly',
    rang: 3,
    nom: 'Genou sur le Ventre',
    nom_en: 'Knee Mount (Knee on Belly)',
    badge: 'Rang #3 • Pression & Mobilité',
    badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    image: './images/roadmap/knee_mount.jpg',
    variantes: [
      { img: './images/roadmap/knee_mount_var1.jpg', legende: 'Saisie classique col et pantalon au genou pour accentuer la pression.' },
      { img: './images/roadmap/knee_mount_var2.jpg', legende: 'Variante sans kimono (No-Gi) avec contrôle de la tête et du bras.' },
      { img: './images/roadmap/knee_mount_var3.jpg', legende: 'Genou sur le Ventre inversé (Reverse Knee Mount) pour contrer les sorties.' }
    ],
    resume: 'Une position redoutable où tout votre poids repose sur le ventre ou le plexus de l’adversaire via votre genou, rendant sa respiration difficile et le forçant à exposer ses bras.',
    objectif_haut: 'Faire supporter votre poids à l’adversaire (pas à vos pieds) tout en gardant la jambe extérieure mobile. Exploiter sa réaction pour prendre la Montée ou un Armbar.',
    objectif_bas: 'Ne jamais pousser lentement le genou avec les bras tendus. Tourner face à l’adversaire pour faire glisser son genou au sol ou repousser sa jambe en Demi-Garde.',
    controles: [
      'Genou ou tibia placé sur l’abdomen/plexus solaire avec tirage simultané vers soi',
      'Pied extérieur libre et mobile (flottant) pour suivre chaque mouvement adverse',
      'Si l’équilibre faiblit, redescendre calmement en Contrôle Latéral (Side Mount)'
    ],
    sorties: [
      {
        nom: 'Fuite des hanches vers Contrôle Latéral ou Garde',
        etapes: '1. Tourner les hanches face à l’adversaire. 2. Faire glisser son genou hors du ventre vers le tapis. 3. Reprendre la Garde ou enchaîner sur sa jambe.'
      },
      {
        nom: 'Poussée rapide vers la Demi-Garde',
        etapes: '1. Pousser vivement le genou vers ses propres jambes (coudes protégés). 2. Capturer son tibia entre vos jambes pour revenir en Demi-Garde.'
      }
    ],
    attaques: [
      {
        nom: 'Clé de Bras Pivotée (Far-Side Spin Armbar)',
        etapes: 'Dès que l’adversaire pousse sur votre genou avec son bras éloigné, saisir ce bras et pivoter autour de sa tête.'
      },
      {
        nom: 'Glissement vers la Montée / Kimura',
        etapes: 'Glisser le genou de l’autre côté du torse pour passer en Montée, ou attaquer une Kimura / étranglement au col.'
      }
    ],
    erreur_debutant: 'En-dessous : tendre les bras lentement pour repousser le genou. Cela sépare vos coudes du corps et offre immédiatement un Armbar ou une Kimura.',
    checklist: [
      { id: 'kob_1', label: 'Appliquer une pression réelle en Genou sur le Ventre avec pied extérieur mobile' },
      { id: 'kob_2', label: 'Passer fluidement de Genou sur le Ventre à la Montée' },
      { id: 'kob_3', label: 'Sortir de dessous vers la Demi-Garde sans exposer les bras' },
      { id: 'kob_4', label: 'Placer un Spin Armbar ou une Kimura sur poussée du genou' }
    ]
  },
  {
    id: 'side-control',
    rang: 4,
    nom: 'Contrôle Latéral (100 Kilos)',
    nom_en: 'Side Mount (Side Control)',
    badge: 'Rang #4 • Immobilisation Clé',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    image: './images/roadmap/side_mount.jpg',
    variantes: [
      { img: './images/roadmap/side_mount_var1.jpg', legende: 'Variante avec les deux bras du même côté du buste adverse.' },
      { img: './images/roadmap/side_mount_var2.jpg', legende: 'Rotation vers la tête menant à la position Nord-Sud (North-South).' },
      { img: './images/roadmap/side_mount_var3.jpg', legende: 'Changement de hanches en Kesa-Gatame modifié (Modified Scarf Hold).' }
    ],
    resume: 'Aussi appelée "100 Kilos", c’est la position d’immobilisation la plus fréquente après un passage de garde. Elle offre un contrôle très sûr et une immense variété de soumissions.',
    objectif_haut: 'Contrôler le haut du corps avec votre poids et bloquer sa hanche proche (main ou genou) pour l’empêcher de reprendre la garde, puis passer en Genou sur le Ventre ou Montée.',
    objectif_bas: 'Créer de l’espace en déplaçant vos hanches latéralement (crevette) pour réinsérer vos jambes en Garde, ou tourner sur les genoux vers la Tortue.',
    controles: [
      'Contrôle ferme du haut du corps par le poids et les grips (épaule/crossface)',
      'Main ou genou collé à la hanche proche pour empêcher l’insertion du genou adverse',
      'Adapter les bras ou pivoter en Nord-Sud / Modified Scarf Hold selon ses tentatives de sortie'
    ],
    sorties: [
      {
        nom: 'Crevette (Shrimping) & Récupération de Garde',
        etapes: '1. Installer vos avant-bras en cadres (frames) au cou et à la hanche. 2. Reculer les hanches latéralement. 3. Glisser le genou inférieur entre vous deux pour reprendre la Garde.'
      },
      {
        nom: 'Underhook & Passage en Tortue / Single Leg',
        etapes: '1. Glisser le bras proche sous son aisselle (underhook). 2. Tourner sur les genoux en Tortue. 3. Remonter sur une jambe (Single Leg) ou revenir en Garde.'
      }
    ],
    attaques: [
      {
        nom: 'Americana & Kimura (Clés d’Épaule)',
        etapes: 'Isoler le bras adverse en verrouillage figure-4 (V-armlock ou Kimura) depuis le contrôle latéral.'
      },
      {
        nom: 'Progression vers Genou sur le Ventre ou Montée',
        etapes: 'Passer la jambe par-dessus son ventre (Montée) ou monter en Genou sur le Ventre pour ouvrir sa défense.'
      }
    ],
    erreur_debutant: 'Essayer une seule sortie isolée en forçant. Comme l’explique Grapplearts, il faut enchaîner ses sorties (Crevette ↔ Underhook) pour créer une ouverture.',
    checklist: [
      { id: 'side_1', label: 'Maintenir un Contrôle Latéral lourd en bloquant la hanche proche' },
      { id: 'side_2', label: 'Récupérer la Garde depuis 100 Kilos grâce aux cadres et à la crevette' },
      { id: 'side_3', label: 'Passer de Contrôle Latéral vers Genou sur le Ventre ou Montée' },
      { id: 'side_4', label: 'Appliquer une Americana ou une Kimura depuis 100 Kilos' }
    ]
  },
  {
    id: 'turtle',
    rang: 5,
    nom: 'La Tortue',
    nom_en: 'The Turtle',
    badge: 'Rang #5 • Transition Défensive',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    image: './images/roadmap/turtle.jpg',
    variantes: [
      { img: './images/roadmap/turtle_var1.jpg', legende: 'Contrôle latéral du buste avec un genou au sol et pied extérieur en appui.' },
      { img: './images/roadmap/turtle_var2.jpg', legende: 'Ouverture de l’espace avec le pied pour insérer les crochets (prise de dos).' },
      { img: './images/roadmap/turtle_var3.jpg', legende: 'Position tête-à-tête (Front Headlock) avec jambes en sprawl pour écraser.' }
    ],
    resume: 'Vous ne voulez généralement PAS rester en Tortue (sauf au-dessus). C’est une position transitoire utile pour éviter d’être immobilisé sur le dos, mais il faut en sortir dynamiquement.',
    objectif_haut: 'Rester connecté pour lui faire porter votre poids, puis insérer vos crochets pour passer en Contrôle du Dos (#1) ou le retourner en Contrôle Latéral.',
    objectif_bas: 'Ne jamais laisser l’adversaire stabiliser son poids. Garder la situation dynamique pour revenir immédiatement en Garde (Sit-out / Granby Roll) ou se relever debout.',
    controles: [
      'Dessus : rester collé poitrine sur son dos/épaules pour l’épuiser et ouvrir l’espace aux crochets',
      'Dessous : coudes rentrés contre les genoux et menton protégé contre le Clock Choke',
      'Toujours considérer la Tortue comme un pont rapide vers la Garde, jamais comme un refuge'
    ],
    sorties: [
      {
        nom: 'Retour en Garde (Turn-in / Granby Roll)',
        etapes: '1. Bloquer le bras autour de la taille. 2. Pivoter vers lui ou effectuer une roulade d’épaule (Granby Roll). 3. Placer vos jambes face à lui en Garde.'
      },
      {
        nom: 'Sit-out / Prise de jambe ou Remontée debout',
        etapes: '1. Saisir sa jambe proche ou piéger son bras s’il s’engage trop. 2. Le renverser ou se relever explosivement sur les pieds.'
      }
    ],
    attaques: [
      {
        nom: 'Insertion des Crochets → Contrôle du Dos',
        etapes: 'Verrouiller la ceinture de sécurité, ouvrir l’espace entre son coude et son genou et glisser les deux crochets.'
      },
      {
        nom: 'Étranglement Horloge (Clock Choke) / Anaconda',
        etapes: 'En kimono, saisir le col profond et marcher autour de sa tête ; sans kimono, attaquer l’Anaconda ou le bras.'
      }
    ],
    erreur_debutant: 'Rester figé en boule en attendant que l’adversaire agisse : vous lui laissez tout le temps d’insérer ses crochets ou de verrouiller un étranglement.',
    checklist: [
      { id: 'turtle_1', label: 'Fermer l’espace coudes-genoux pour bloquer l’insertion des crochets' },
      { id: 'turtle_2', label: 'Revenir en Garde depuis la Tortue (Turn-in ou Granby Roll)' },
      { id: 'turtle_3', label: 'Insérer ses crochets sur un adversaire en Tortue pour prendre le Dos' },
      { id: 'turtle_4', label: 'Placer un Clock Choke ou retourner l’adversaire en Side Mount' }
    ]
  },
  {
    id: 'closed-guard',
    rang: 6,
    nom: 'La Garde Fermée',
    nom_en: '1a. Closed Guard',
    badge: 'Rang #6a • Neutre (Départ JJB)',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    image: './images/roadmap/closed_guard.jpg',
    variantes: [
      { img: './images/roadmap/closed_guard_var1.jpg', legende: 'Contrôle du bras droit par Overhook et saisie du poignet gauche.' },
      { img: './images/roadmap/closed_guard_var2.jpg', legende: 'Leghook Guard : le bras passe sous sa propre jambe pour casser la posture.' },
      { img: './images/roadmap/closed_guard_var3.jpg', legende: 'Maintien de la Garde Fermée en compétition même contre un adversaire debout.' }
    ],
    resume: 'Point de départ de la majorité des pratiquants : vos jambes sont verrouillées autour du torse adverse pour le contrôler d’avant en arrière et latéralement tout en utilisant vos mains.',
    objectif_haut: '1) Établir une posture droite solide. 2) Ouvrir ses jambes et contrôler ses hanches. 3) Passer la garde (genou ou debout) vers le Contrôle Latéral (#4).',
    objectif_bas: 'Casser sa posture avec vos jambes et vos grips pour lancer un renversement (Sweep) et passer dessus, ou attaquer une soumission à haut pourcentage.',
    controles: [
      'Dessus : dos droit, tête haute, mains sur les hanches/biceps — jamais penché en avant',
      'Dessous : tirer les genoux vers la poitrine pour briser sa posture et contrôler au moins un bras',
      'En MMA / Self-défense : garder l’adversaire très collé ou très loin (éviter la distance moyenne)'
    ],
    sorties: [
      {
        nom: 'Renversement Ciseau (Scissor Sweep)',
        etapes: '1. Casser sa posture (col + manche). 2. Sortir les hanches, placer le tibia en travers du ventre. 3. Faucher son genou tout en tirant le haut du corps.'
      },
      {
        nom: 'Renversement Bascule de Hanche (Hip Bump Sweep)',
        etapes: '1. Quand il redresse sa posture, se relever sur la main arrière. 2. Coller sa hanche à sa poitrine et bloquer son bras. 3. Basculer pour finir en Montée.'
      }
    ],
    attaques: [
      {
        nom: 'Clé de Bras (Armbar) & Étranglement Triangle',
        etapes: 'Deux soumissions majeures à haut pourcentage dès que la posture adverse est brisée ou qu’un bras est isolé.'
      },
      {
        nom: 'Kimura, Guillotine, Omoplata & Étranglement Croisé',
        etapes: 'Enchaîner Hip Bump → Kimura ou Guillotine si l’adversaire pose la main au sol pour se défendre.'
      }
    ],
    erreur_debutant: 'Dessus : tenter une soumission AVANT d’avoir passé la garde (sauf rares clés de jambes). Dessous : rester à plat dos sans casser la posture adverse.',
    checklist: [
      { id: 'cguard_1', label: 'Maintenir une bonne posture, ouvrir et passer une Garde Fermée' },
      { id: 'cguard_2', label: 'Réussir le Scissor Sweep et le Hip Bump Sweep depuis dessous' },
      { id: 'cguard_3', label: 'Appliquer l’Armbar en 5 étapes depuis la Garde Fermée' },
      { id: 'cguard_4', label: 'Appliquer le Triangle ou la Kimura depuis la Garde Fermée' }
    ]
  },
  {
    id: 'open-guard',
    rang: 7,
    nom: 'La Garde Ouverte',
    nom_en: '1b. Open Guard',
    badge: 'Rang #6b • Dynamique & Crochets',
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    image: './images/roadmap/open_guard.jpg',
    variantes: [
      { img: './images/roadmap/open_guard_var1.jpg', legende: 'Garde Papillon (Butterfly Guard) : pieds entre les jambes adverses pour déséquilibrer.' },
      { img: './images/roadmap/open_guard_var2.jpg', legende: 'Garde Araignée (Spider Guard) : pied sur le biceps avec contrôle des manches.' },
      { img: './images/roadmap/open_guard_var3.jpg', legende: 'Bataille de contrôle des poignets et placement actif des jambes en No-Gi.' }
    ],
    resume: 'Vos jambes ne sont plus fermées autour du torse : vous contrôlez l’adversaire en poussant, tirant et crochetant ses hanches ou ses biceps avec vos pieds. Jeu rapide et très riche en sweeps.',
    objectif_haut: 'Maintenir la posture, retirer ses crochets et ses grips, puis contrôler ses jambes/hanches pour passer rapidement (ou en pression) vers le Contrôle Latéral ou Genou sur le Ventre.',
    objectif_bas: 'Garder des points de contact actifs (pieds sur hanches/biceps + contrôle des poignets) pour casser sa posture et le renverser selon qu’il est à genoux, accroupi ou debout.',
    controles: [
      'Pieds actifs sur les hanches (ou crochets Butterfly / Spider) + contrôle d’au moins un bras',
      'Ajuster constamment la mobilité des hanches (ne jamais laisser l’adversaire fixer vos deux jambes)',
      'Savoir adapter ses sweeps aux 3 postures adverses : à genoux, accroupi ou debout'
    ],
    sorties: [
      {
        nom: 'Renversement Trépied (Tripod Sweep)',
        etapes: '1. Contre un adversaire debout, saisir sa cheville. 2. Placer un pied sur sa hanche et l’autre derrière son genou opposé. 3. Pousser la hanche et tirer la cheville.'
      },
      {
        nom: 'Butterfly Sweep / Remise debout technique',
        etapes: '1. Placer les crochets Butterfly avec contrôle d’un bras. 2. Basculer sur le côté en soulevant avec la jambe. Ou repousser pour revenir debout.'
      }
    ],
    attaques: [
      {
        nom: 'Triangle & Clé de Bras depuis Garde Ouverte',
        etapes: 'Profiter des angles rapides de la garde ouverte pour lancer directement un Triangle ou un Armbar.'
      },
      {
        nom: 'Clés de Cheville & Genou (Footlocks / Kneebars)',
        etapes: 'Très fréquentes des deux côtés (dessus et dessous) lorsque l’adversaire se relève debout.'
      }
    ],
    erreur_debutant: 'Laisser ses pieds flotter dans le vide sans contact avec l’adversaire : il contourne vos jambes en une seconde (Leg Toss / Toreando Pass).',
    checklist: [
      { id: 'oguard_1', label: 'Contrôler un partenaire avec pieds aux hanches + saisie des bras' },
      { id: 'oguard_2', label: 'Réussir le Tripod Sweep contre un adversaire debout' },
      { id: 'oguard_3', label: 'Réussir un Butterfly Sweep depuis la Garde Papillon' },
      { id: 'oguard_4', label: 'Retirer les crochets et passer la Garde Ouverte vers Genou sur le Ventre' }
    ]
  },
  {
    id: 'half-guard',
    rang: 8,
    nom: 'La Demi-Garde',
    nom_en: '1c. Half Guard',
    badge: 'Rang #6c • Contrôle d’une Jambe',
    badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    image: './images/roadmap/half_guard.jpg',
    variantes: [
      { img: './images/roadmap/half_guard_var1.jpg', legende: 'Half Butterfly Guard : combine le contrôle de jambe et le crochet Papillon.' },
      { img: './images/roadmap/half_guard_var2.jpg', legende: 'Deep Half Guard : plongée profonde sous les hanches adverses (niveau avancé).' },
      { img: './images/roadmap/half_guard_var3.jpg', legende: 'X-Guard : hybride redoutable entre Garde Ouverte et Demi-Garde.' }
    ],
    resume: 'L’adversaire a passé la moitié de votre garde mais vous piégez UNE de ses jambes avec les vôtres. Autrefois vue comme précaire, la Demi-Garde moderne est une arme redoutable de renversement.',
    objectif_haut: 'Aplatir l’adversaire sur le dos, annuler son underhook, contrôler sa tête et son bras éloigné pour libérer la jambe piégée et passer en Montée ou Side Mount.',
    objectif_bas: 'Rester SUR LE CÔTÉ (jamais à plat dos), obtenir l’underhook avec le bras supérieur et protéger sa tête pour : 1) reprendre la Garde, 2) renverser, ou 3) prendre le dos.',
    controles: [
      'Dessous : corps sur le côté + crochet intérieur actif + underhook avec le bras supérieur',
      'Dessous : protéger impérativement sa tête contre le crossface adverse',
      'Dessus (Half Mount) : contrôler la tête et l’épaule pour l’aplatir avant de dégager le genou'
    ],
    sorties: [
      {
        nom: 'Récupération de Garde (Reguard)',
        etapes: '1. Créer de l’espace avec le bras/cadre sur son épaule. 2. Faire une crevette pour dégager le genou inférieur. 3. Refermer la Garde Fermée ou insérer un crochet Butterfly.'
      },
      {
        nom: 'Underhook → Prise de Dos ou Sweep (Old School)',
        etapes: '1. Gagner l’underhook profond et se relever sur le coude. 2. Saisir son pied/genou opposé (Old School Sweep) ou contourner dans son dos.'
      }
    ],
    attaques: [
      {
        nom: 'Kimura & Clé de Genou (Kneebar)',
        etapes: 'Les deux soumissions les plus fréquentes depuis la Demi-Garde dessous, combinées aux menaces de sweep.'
      },
      {
        nom: 'Passage en Montée ou Side Mount (Dessus)',
        etapes: 'Contrôler le haut du corps, dégager la jambe avec le cou-de-pied (vers la Montée) ou sprawler pour passer en Side Mount.'
      }
    ],
    erreur_debutant: 'Se laisser aplatir dos au tapis en Demi-Garde dessous : sans être sur le côté ni avoir l’underhook, le passage de garde est presque inévitable.',
    checklist: [
      { id: 'hguard_1', label: 'Rester sur le côté en Demi-Garde dessous et sécuriser l’underhook' },
      { id: 'hguard_2', label: 'Revenir de la Demi-Garde vers la Garde Fermée (Reguard)' },
      { id: 'hguard_3', label: 'Aplatir le partenaire dessus et passer la Demi-Garde vers la Montée' },
      { id: 'hguard_4', label: 'Placer un Sweep ou une Kimura depuis la Demi-Garde' }
    ]
  }
];

export class RoadmapManager {
  constructor() {
    this.progress = this.loadProgress();
    this.selectedId = GRAPPLEARTS_POSITIONS[0].id;
    this.perspective = 'top'; // 'top' (Au-dessus) ou 'bottom' (En-dessous)

    this.hierarchyEl = document.getElementById('roadmapHierarchyList');
    this.detailEl = document.getElementById('roadmapDetailCard');
    this.progressTextEl = document.getElementById('roadmapProgressText');
    this.progressBarEl = document.getElementById('roadmapProgressBar');
    this.resetProgressBtn = document.getElementById('resetRoadmapProgressBtn');

    if (this.resetProgressBtn) {
      this.resetProgressBtn.addEventListener('click', () => {
        if (confirm('Réinitialiser votre progression didactique ?')) {
          this.progress = {};
          this.saveProgress();
          this.renderAll();
        }
      });
    }

    this.renderAll();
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
            <div class="font-bold font-hud text-sm text-white truncate">${pos.nom}</div>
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

  renderDetail() {
    if (!this.detailEl) return;
    const pos = GRAPPLEARTS_POSITIONS.find(p => p.id === this.selectedId) || GRAPPLEARTS_POSITIONS[0];

    this.detailEl.innerHTML = `
      <div class="space-y-5">
        <!-- En-tête + Photo Principale Officielle Grapplearts -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b border-slate-800 pb-5">
          <div class="md:col-span-7 space-y-2">
            <span class="inline-block text-[10px] sm:text-xs font-mono px-2.5 py-0.5 rounded-full border font-bold ${pos.badgeColor}">
              ${pos.badge}
            </span>
            <h3 class="text-xl sm:text-2xl font-bold font-hud text-white">${pos.nom}</h3>
            <p class="text-xs font-mono text-cyan-300/90 italic">${pos.nom_en}</p>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">${pos.resume}</p>
            <div class="text-[10px] font-mono text-slate-500">
              📷 Photo officielle — A Roadmap for BJJ (Stephan Kesting / Grapplearts.com)
            </div>
          </div>
          <div class="md:col-span-5">
            <div class="rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-xl">
              <img src="${pos.image}" alt="${pos.nom} - Grapplearts" class="w-full h-56 sm:h-60 object-cover">
            </div>
          </div>
        </div>

        <!-- Galerie des 3 Variantes Officielles du PDF -->
        <div class="space-y-2">
          <h4 class="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
            📸 Variantes Officielles de la Position (Grapplearts)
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

        <!-- Sélecteur de Rôle Didactique : Au-dessus vs En-dessous -->
        <div class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider">Votre objectif selon votre rôle :</span>
            <div class="flex items-center gap-1.5">
              <button type="button" id="roleTopBtn" class="px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition ${
                this.perspective === 'top'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }">
                ⬆️ Je suis Au-Dessus
              </button>
              <button type="button" id="roleBottomBtn" class="px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition ${
                this.perspective === 'bottom'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }">
                ⬇️ Je suis En-Dessous
              </button>
            </div>
          </div>
          <p class="text-xs sm:text-sm text-slate-200 leading-relaxed p-3 rounded-xl ${
            this.perspective === 'top'
              ? 'bg-cyan-950/30 border border-cyan-500/30'
              : 'bg-amber-950/30 border border-amber-500/30'
          }">
            ${this.perspective === 'top' ? pos.objectif_haut : pos.objectif_bas}
          </p>
        </div>

        <!-- La Règle des 3 (Grapplearts) -->
        <div class="space-y-3">
          <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <h4 class="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">1. Éléments de Contrôle Essentiels</h4>
            <ul class="space-y-1.5 text-xs text-slate-300">
              ${pos.controles.map(c => `<li class="flex items-start gap-2"><span class="text-cyan-400 font-bold">•</span><span>${c}</span></li>`).join('')}
            </ul>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-4 rounded-2xl bg-emerald-950/15 border border-emerald-500/30 space-y-2.5">
              <h4 class="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">2. Deux Sorties / Renversements Clés</h4>
              ${pos.sorties.map(s => `
                <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div class="font-bold text-xs text-white font-hud">${s.nom}</div>
                  <p class="text-[11px] text-slate-300 leading-snug">${s.etapes}</p>
                </div>
              `).join('')}
            </div>

            <div class="p-4 rounded-2xl bg-orange-950/15 border border-orange-500/30 space-y-2.5">
              <h4 class="text-xs font-mono font-bold text-orange-400 uppercase tracking-wider">3. Deux Soumissions / Transitions Clés</h4>
              ${pos.attaques.map(a => `
                <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <div class="font-bold text-xs text-white font-hud">${a.nom}</div>
                  <p class="text-[11px] text-slate-300 leading-snug">${a.etapes}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Erreur Classique du Débutant -->
        <div class="p-3.5 rounded-2xl bg-rose-950/25 border border-rose-500/40 flex items-start gap-3">
          <span class="text-lg shrink-0">⚠️</span>
          <div class="space-y-0.5">
            <div class="text-[11px] font-mono font-bold text-rose-400 uppercase">Erreur classique du débutant à éviter</div>
            <p class="text-xs text-rose-100/90 leading-relaxed">${pos.erreur_debutant}</p>
          </div>
        </div>

        <!-- Checklist de Maîtrise Didactique -->
        <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-mono font-bold text-yellow-400 uppercase tracking-wider">✅ Ma Checklist d'Apprentissage (Sauvegardée)</h4>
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

    this.detailEl.querySelector('#roleTopBtn')?.addEventListener('click', () => {
      this.perspective = 'top';
      this.renderDetail();
    });
    this.detailEl.querySelector('#roleBottomBtn')?.addEventListener('click', () => {
      this.perspective = 'bottom';
      this.renderDetail();
    });

    this.detailEl.querySelectorAll('.roadmap-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const id = e.currentTarget.getAttribute('data-check');
        this.toggleCheck(id);
      });
    });
  }
}
