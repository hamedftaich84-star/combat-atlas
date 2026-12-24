/**
 * Module Académie MMA — Inspiré d'« Apprendre les techniques MMA » (Google Play)
 * - 4 Phases complètes du MMA : Striking, Clinch & Cage, Lutte & Takedowns, Sol & Soumissions
 * - Bascule Photo Réelle vérifiée / Schéma Humain 2 Adversaires stylisé pour chaque technique
 * - Programmes d'Entraînement à la Maison (Sans matériel, Débutant → Avancé) cochables
 * - Rappel des Règles Unifiées du MMA (autorisé vs interdit)
 */

import { HumanDiagramRenderer } from './human_diagrams.js';

const MMA_STORAGE_KEY = 'combat_atlas_mma_academy_v1';

export const MMA_PHASES = [
  { id: 'striking', label: '1. Striking MMA', icon: '🥊', color: 'cyan', desc: 'Boxe, Kickboxing et Coudes adaptés aux gants 4 oz et à la menace de takedown.' },
  { id: 'clinch', label: '2. Clinch & Cage', icon: '🤼', color: 'orange', desc: 'Contrôle de nuque, underhooks, coups de genoux et gestion du dos contre la cage.' },
  { id: 'takedowns', label: '3. Takedowns & Sprawl', icon: '⚡', color: 'amber', desc: 'Changements de niveau, amenées au sol et défenses anti-lutte explosives.' },
  { id: 'ground', label: '4. Sol & Soumissions', icon: '🥋', color: 'emerald', desc: 'Ground & Pound contrôlé, étranglements et clés articulaires issus du JJB.' }
];

export const MMA_TECHNIQUES = [
  // PHASE 1 : STRIKING MMA
  {
    id: 'mma-jab-cross',
    phase: 'striking',
    nom: 'Jab — Cross (1-2 MMA)',
    niveau: 'Débutant',
    image: './images/web/jab_delmas.jpg',
    sceneFamily: 'frappes',
    sceneTech: { nom: 'Jab Cross', trad: 'Direct avant + Direct arrière' },
    objectif: 'Cadrer la distance en gants 4 oz, masquer une entrée en lutte ou ouvrir un coup de pied.',
    etapes: [
      '1. Garde plus compacte qu’en boxe anglaise (coudes prêts à défendre un takedown, menton rentré).',
      '2. Jab rapide en piston du bras avant pour aveugler ou mesurer la distance.',
      '3. Cross explosif du bras arrière avec rotation complète de la hanche et du pied arrière.',
      '4. Retour immédiat des deux mains aux pommettes et sortie d’axe.'
    ],
    vigilance: 'En gants 4 oz, la garde passive ne suffit pas : bougez la tête et gardez les appuis prêts à sprawler.'
  },
  {
    id: 'mma-low-kick',
    phase: 'striking',
    nom: 'Low Kick / Calf Kick',
    niveau: 'Débutant',
    image: './images/web/muay_low_kick.jpg',
    sceneFamily: 'frappes',
    sceneTech: { nom: 'Low Kick', trad: 'Coup de pied circulaire bas' },
    objectif: 'Saper les appuis de l’adversaire pour réduire sa puissance de frappe et sa vitesse de takedown.',
    etapes: [
      '1. Feintez ou touchez d’abord au visage (Jab) pour faire monter les mains.',
      '2. Pas d’ouverture à 45° du pied d’appui, pivot franc de la hanche.',
      '3. Impact avec le bas du tibia sur le mollet externe (Calf Kick) ou la cuisse (Low Kick).',
      '4. Rappel rapide de la jambe pour ne pas vous faire saisir en Single Leg.'
    ],
    vigilance: 'Ne lancez jamais un Low Kick sans préparation : un lutteur adverse peut attraper la jambe et vous projeter.'
  },
  {
    id: 'mma-high-kick',
    phase: 'striking',
    nom: 'High Kick (Coup de pied circulaire haut)',
    niveau: 'Intermédiaire',
    image: './images/web/muay_high_kick.jpg',
    sceneFamily: 'frappes',
    sceneTech: { nom: 'High Kick', trad: 'Coup de pied circulaire haut' },
    objectif: 'Surprendre la ligne haute après avoir conditionné l’adversaire à défendre le bas et le corps.',
    etapes: [
      '1. Conditionnez d’abord avec 2 ou 3 Low Kicks ou frappes au corps.',
      '2. Ouvrez fortement le pied d’appui vers l’extérieur et montez le genou haut.',
      '3. Fouettez le tibia vers la tempe ou la mâchoire en contre-balançant le bras opposé.',
      '4. Reposez la jambe en équilibre sans croiser les pieds.'
    ],
    vigilance: 'Un High Kick manqué vous expose au dos ou au takedown : choisissez le bon timing.'
  },
  {
    id: 'mma-elbow',
    phase: 'striking',
    nom: 'Coup de Coude Horizontal (Elbow)',
    niveau: 'Intermédiaire',
    image: './images/web/lethwei_elbow.jpg',
    sceneFamily: 'frappes',
    sceneTech: { nom: 'Coup de coude', trad: 'Sok Ti horizontal' },
    objectif: 'Infliger un impact court et tranchant à très courte distance ou en sortie de clinch.',
    etapes: [
      '1. À distance de corps-à-corps, gardez la main opposée collée à votre mâchoire.',
      '2. Pliez le bras à 45° (main ouverte près du thorax) pour exposer la pointe du coude.',
      '3. Pivotez hanches et épaules ensemble pour trancher horizontalement vers la tempe/arcade.',
      '4. Enchaînez immédiatement par un pas de retrait ou un contrôle en clinch.'
    ],
    vigilance: 'En MMA unifié, les coudes verticaux 12-6 sont historiquement réglementés selon les commissions : privilégiez les coudes horizontaux et diagonaux.'
  },

  // PHASE 2 : CLINCH & CAGE CRAFT
  {
    id: 'mma-thai-clinch',
    phase: 'clinch',
    nom: 'Clinch Thaï (Plum) & Contrôle de Nuque',
    niveau: 'Débutant',
    image: './images/web/muay_thai_clinch.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'Clinch Thaï', trad: 'Saisie de nuque' },
    objectif: 'Briser la posture de l’adversaire pour l’empêcher de frapper et ouvrir les coups de genou.',
    etapes: [
      '1. Placez les deux mains à l’arrière du crâne (occiput), jamais juste sur le cou.',
      '2. Serrez vos avant-bras contre ses clavicules pour bloquer ses bras.',
      '3. Tirez sa tête vers le bas en reculant légèrement le bassin pour casser son axe.',
      '4. Faites-le tourner latéralement pour le déséquilibrer avant de frapper.'
    ],
    vigilance: 'Gardez vos coudes serrés à l’intérieur : si vos bras s’écartent, l’adversaire peut plonger sous vos hanches.'
  },
  {
    id: 'mma-clinch-knee',
    phase: 'clinch',
    nom: 'Coup de Genou Direct en Clinch',
    niveau: 'Débutant',
    image: './images/web/muay_thai_knee.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'Khao Trong', trad: 'Coup de genou direct' },
    objectif: 'Couper le souffle au plexus ou au foie lors du corps-à-corps ou contre la cage.',
    etapes: [
      '1. Stabilisez le contrôle de nuque ou d’épaule (underhook + contrôle de poignet).',
      '2. Montez sur la pointe du pied d’appui et projetez les hanches vers l’avant.',
      '3. Pointez les orteils vers le bas pour armer la pointe dure du genou.',
      '4. Tirez la tête adverse dans la rencontre du genou (uniquement debout !).'
    ],
    vigilance: 'Règle MMA unifiée : strictement interdit de frapper au genou la tête d’un adversaire au sol (genoux au sol).'
  },
  {
    id: 'mma-cage-control',
    phase: 'clinch',
    nom: 'Cage Craft (Underhook & Contrôle Grillage)',
    niveau: 'Intermédiaire',
    image: './images/web/mma_cage.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'Clinch Cage', trad: 'Contrôle contre la cage' },
    objectif: 'Plaquer l’adversaire dos au grillage pour neutraliser son striking et préparer une amenée au sol.',
    etapes: [
      '1. Gagnez la bataille de l’underhook (bras passé sous son aisselle, épaule haute).',
      '2. Positionnez votre tête sous son menton (position de tête gagnante).',
      '3. Maintenez une pression constante des hanches pour bloquer son dos contre la cage.',
      '4. Enchaînez vers un Single Leg, un fauchage interne ou une sortie avec coude.'
    ],
    vigilance: 'Règle MMA : il est interdit d’agripper le grillage avec les doigts ou les orteils.'
  },

  // PHASE 3 : TAKEDOWNS & SPRAWL
  {
    id: 'mma-single-double-leg',
    phase: 'takedowns',
    nom: 'Single Leg & Double Leg Takedown',
    niveau: 'Débutant',
    image: './images/web/takedown_single_leg.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'Double Leg Takedown', trad: 'Ramassement de jambes' },
    objectif: 'Amener le combat au sol en passant sous la ligne de frappe adverse.',
    etapes: [
      '1. Créez une réaction haute (Jab ou feinte) pour relever sa posture.',
      '2. Changement de niveau franc par flexion des genoux (dos droit, jamais plié en deux).',
      '3. Pénétration profonde entre ses appuis, tête collée contre ses côtes (pour éviter la Guillotine).',
      '4. Poussez latéralement avec l’épaule tout en tirant ses jambes pour le faire chuter en contrôle.'
    ],
    vigilance: 'Ne baissez jamais la tête vers le sol à l’extérieur sans contrôle : c’est l’ouverture directe pour une Guillotine.'
  },
  {
    id: 'mma-hip-throw',
    phase: 'takedowns',
    nom: 'Projection de Hanche (Hip Throw / O-Goshi)',
    niveau: 'Intermédiaire',
    image: './images/web/judo_ogoshi.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'O-Goshi', trad: 'Projection de hanche' },
    objectif: 'Projeter un adversaire qui pousse fort en clinch ou contre la cage en utilisant son propre élan.',
    etapes: [
      '1. Sécurisez un underhook profond autour de sa taille et contrôlez son bras opposé.',
      '2. Pivotez vos hanches pour placer votre bassin plus bas que son centre de gravité.',
      '3. Chargez son poids sur votre hanche en tendant les jambes.',
      '4. Basculez en rotation tout en gardant le contrôle de son bras pour tomber en Side Control.'
    ],
    vigilance: 'Ne donnez pas votre dos en tournant trop lentement : le contact poitrine-dos doit rester hermétique.'
  },
  {
    id: 'mma-sprawl',
    phase: 'takedowns',
    nom: 'Défense Sprawl (Anti-Takedown)',
    niveau: 'Débutant',
    image: './images/web/sprawl_usmc.jpg',
    sceneFamily: 'defenses',
    sceneTech: { nom: 'Sprawl', trad: 'Défense anti-takedown' },
    objectif: 'Stopper net un Double Leg ou Single Leg et punir l’adversaire par le dessus.',
    etapes: [
      '1. Dès que l’adversaire baisse son niveau, projetez vos deux jambes loin vers l’arrière.',
      '2. Écrasez votre bassin et vos hanches lourdement sur ses épaules et sa nuque.',
      '3. Bloquez sa tête vers le bas (underhook ou front headlock) pour casser son alignement.',
      '4. Prenez l’angle sur le côté pour passer dans son dos ou relevez-vous en distance.'
    ],
    vigilance: 'Restez sur les orteils (jamais les genoux mous au sol) pour maintenir un poids maximal sur ses épaules.'
  },

  // PHASE 4 : SOL, GROUND & POUND & SOUMISSIONS
  {
    id: 'mma-gnp',
    phase: 'ground',
    nom: 'Ground & Pound (Frappe au Sol Contrôlée)',
    niveau: 'Intermédiaire',
    image: './images/web/mma_gnp.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'Ground and Pound', trad: 'Frappe au sol' },
    objectif: 'Frapper depuis une position dominante (Montée, Garde, Demi-garde) sans perdre l’équilibre.',
    etapes: [
      '1. Stabilisez d’abord la position (règle d’or : position avant frappe ou soumission).',
      '2. Redressez légèrement la posture pour générer de la gravité tout en gardant une base large.',
      '3. Alternez coups courts de poings et marteaux pour forcer l’adversaire à ouvrir ses bras.',
      '4. Exploitez son réflexe de défense pour isoler un bras (Armbar) ou prendre le dos (RNC).'
    ],
    vigilance: 'Ne tendez jamais un bras trop loin sans base : l’adversaire dessous peut le piéger en Triangle ou Armbar.'
  },
  {
    id: 'mma-rnc',
    phase: 'ground',
    nom: 'Étranglement Arrière (Rear Naked Choke)',
    niveau: 'Débutant',
    image: './images/web/bjj_rnc.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'Rear Naked Choke', trad: 'Étranglement arrière' },
    objectif: 'Finaliser le combat depuis la Prise de Dos, la finition au sol la plus efficace en MMA.',
    etapes: [
      '1. Sécurisez le contrôle du dos (crochets aux hanches ou triangle de corps + seatbelt).',
      '2. Glissez l’avant-bras étrangleur sous le menton (pli du coude aligné avec la trachée).',
      '3. Saisissez votre biceps opposé et glissez l’autre main derrière l’occiput adverse.',
      '4. Gonflez la poitrine et rapprochez vos deux coudes pour comprimer les carotides.'
    ],
    vigilance: 'Ne croisez jamais vos chevilles devant ses hanches en prise de dos (risque immédiat de clé de cheville).'
  },
  {
    id: 'mma-guillotine',
    phase: 'ground',
    nom: 'Guillotine (Étranglement Frontal)',
    niveau: 'Débutant',
    image: './images/web/guillotine_choke.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'Guillotine', trad: 'Étranglement frontal' },
    objectif: 'Sanctionner instantanément un takedown mal engagé (tête à l’extérieur).',
    etapes: [
      '1. Enveloppez la nuque et le menton adverse avec votre avant-bras sous sa gorge.',
      '2. Verrouillez vos deux mains ensemble contre votre poitrine (prise poignet ou menton).',
      '3. Fermez la garde autour de ses hanches (ou maintenez-le bloqué contre la cage).',
      '4. Enroulez votre buste latéralement (crunch) en tirant le poignet vers le haut.'
    ],
    vigilance: 'Ne tirez pas en arrière à plat dos : comprimez en boule sur le flanc pour rendre l’étranglement hermétique.'
  },
  {
    id: 'mma-armbar',
    phase: 'ground',
    nom: 'Clé de Bras (Armbar / Juji-Gatame)',
    niveau: 'Intermédiaire',
    image: './images/web/armbar_mcmap.jpg',
    sceneFamily: 'clinch_projections',
    sceneTech: { nom: 'Armbar', trad: 'Clé de bras' },
    objectif: 'Isoler un bras tendu depuis la Montée ou la Garde Fermée par hyper-extension contrôlée du coude.',
    etapes: [
      '1. Isolez un bras et contrôlez fermement le poignet contre votre sternum.',
      '2. Passez une jambe devant le visage et serrez fortement les deux genoux l’un contre l’autre.',
      '3. Orientez le pouce de l’adversaire vers le plafond (coude orienté vers votre bassin).',
      '4. Pontez lentement les hanches vers le haut jusqu’à la tape (tap) immédiate.'
    ],
    vigilance: 'À l’entraînement, appliquez la pression très progressivement et relâchez dès la tape.'
  }
];

export const HOME_WORKOUTS = [
  {
    id: 'home-debutant',
    titre: 'Circuit Maison MMA — Fondamentaux (20 min)',
    niveau: 'Débutant',
    materiel: 'Aucun matériel (2 m² au sol)',
    objectif: 'Acquérir la garde MMA, les frappes de base et le réflexe Sprawl à la maison.',
    blocs: [
      { id: 'd1', titre: 'Échauffement articulaire complet (4 min)', detail: 'Rotations nuque, épaules, hanches, genoux, chevilles + 30 montées de genoux.' },
      { id: 'd2', titre: 'Shadowboxing Garde & 1-2 (5 min)', detail: '3 séquences de 15× Jab-Cross en vérifiant le retour des mains aux joues et le menton rentré.' },
      { id: 'd3', titre: 'Shadowboxing Low Kick & Équilibre (4 min)', detail: '20× Jab → Low Kick (10 jambe arrière, 10 jambe avant) avec rappel rapide sans perdre l’appui.' },
      { id: 'd4', titre: 'Atelier Sprawl Anti-Takedown (4 min)', detail: '3 séries de 8 Sprawls explosifs : flexion rapide → jambes projetées arrière → retour en garde.' },
      { id: 'd5', titre: 'Gainage & Retour au calme (3 min)', detail: '2× 45 sec de planche abdominale + étirements hanches et ischios.' }
    ]
  },
  {
    id: 'home-intermediaire',
    titre: 'Circuit Maison MMA — Transitions 4 Phases (30 min)',
    niveau: 'Intermédiaire',
    materiel: 'Aucun matériel (tapis conseillé)',
    objectif: 'Enchaîner Striking → Changement de niveau → Sprawl → Mobilité au sol (langouste).',
    blocs: [
      { id: 'i1', titre: 'Échauffement dynamique & Déplacements (5 min)', detail: 'Pas chassés en garde, sorties d’axe à 45°, changements de niveau sans poser le genou brutalement.' },
      { id: 'i2', titre: 'Enchaînements Pieds-Poings + Coude (8 min)', detail: '20× [Jab — Cross — Crochet — Low Kick] + 20× [Jab — Entrée Coude — Pas de sortie].' },
      { id: 'i3', titre: 'Transitions Lutte & Sprawl (7 min)', detail: '3 séries de 10× [Jab-Cross → Pénétration Double Leg à vide → Sprawl → Relevé technique].' },
      { id: 'i4', titre: 'Mobilité Sol JJB/MMA (6 min)', detail: '20× Langoustes (Hip Escapes) + 20× Pontages (Bridges) + 16× Relevés techniques (Technical Stand-up).' },
      { id: 'i5', titre: 'Conditionnement & Récupération (4 min)', detail: '3× 12 pompes explosives + respiration lente diaphragmatique.' }
    ]
  },
  {
    id: 'home-avance',
    titre: 'Circuit Maison MMA — Haute Intensité Complète (35 min)',
    niveau: 'Avancé',
    materiel: 'Aucun matériel (tapis conseillé)',
    objectif: 'Travailler la fluidité multi-niveaux (tête/corps/jambes/lutte) sous fatigue contrôlée.',
    blocs: [
      { id: 'a1', titre: 'Mobilité articulaire & Shadow libre (5 min)', detail: 'Déplacements fluides dans toutes les directions, feintes de niveau et esquives rotatives.' },
      { id: 'a2', titre: 'Shadowboxing Multi-Niveaux (10 min)', detail: 'Alternez attaques hautes (Jab-Cross-High Kick) et attaques basses (Calf Kick / Feinte Takedown).' },
      { id: 'a3', titre: 'Défense de Lutte & Contre-Attaque (8 min)', detail: '4 séries de 8× [Sprawl → Relevé → Genou direct → Sortie latérale].' },
      { id: 'a4', titre: 'Enchaînements Sol & Soumissions à vide (7 min)', detail: '20× Armbar depuis la garde à vide (pivot de hanches à 90°) + 20× Triangle à vide.' },
      { id: 'a5', titre: 'Gainage dynamique & Étirements (5 min)', detail: 'Planche latérale + étirement complet des fléchisseurs de hanche et du dos.' }
    ]
  }
];

export const MMA_UNIFIED_RULES = {
  autorise: [
    'Poings (boxe), pieds (kickboxing/karaté/taekwondo), genoux et coudes (Muay-Thaï) debout.',
    'Clinch debout et contre la cage, projections (Judo/Lutte) et amenées au sol (Takedowns).',
    'Ground & Pound (frappes au sol) et toutes les soumissions contrôlées (étranglements, clés articulaires).'
  ],
  interdit: [
    'Coups derrière la tête, à la nuque ou sur la colonne vertébrale.',
    'Coups de pied ou de genou à la tête d’un adversaire considéré « au sol » (règles unifiées).',
    'Doigts dans les yeux, morsures, coups aux parties génitales, tirage de cheveux ou saisie du grillage/short.',
    'Manipulation de petites articulations (doigts, orteils) et projections directement sur le sommet du crâne (spiking).'
  ]
};

export class MmaAcademyManager {
  constructor() {
    this.subView = 'phases'; // 'phases' | 'home' | 'rules'
    this.activePhase = 'striking';
    this.visualModes = {}; // techId -> 'photo' | 'schema'
    this.checkedBlocs = this.loadProgress();

    this.rootEl = document.getElementById('mmaRoot');
    if (this.rootEl) {
      this.render();
    }
  }

  loadProgress() {
    try {
      const raw = localStorage.getItem(MMA_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  saveProgress() {
    try {
      localStorage.setItem(MMA_STORAGE_KEY, JSON.stringify(this.checkedBlocs));
    } catch {}
  }

  toggleBloc(blocId) {
    this.checkedBlocs[blocId] = !this.checkedBlocs[blocId];
    this.saveProgress();
    this.render();
  }

  resetHomeProgress() {
    this.checkedBlocs = {};
    this.saveProgress();
    this.render();
  }

  render() {
    if (!this.rootEl) return;

    const totalBlocs = HOME_WORKOUTS.reduce((acc, w) => acc + w.blocs.length, 0);
    const doneBlocs = Object.values(this.checkedBlocs).filter(Boolean).length;
    const pct = totalBlocs ? Math.round((doneBlocs / totalBlocs) * 100) : 0;

    this.rootEl.innerHTML = `
      <!-- En-tête Académie MMA -->
      <div class="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[10px] sm:text-xs font-mono px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
                ACADÉMIE MMA • 4 PHASES
              </span>
              <span class="text-[10px] sm:text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">
                APPRENDRE LES TECHNIQUES MMA
              </span>
            </div>
            <h2 class="text-xl sm:text-2xl font-bold font-hud text-white">
              MAÎTRISER LES 4 PHASES DU MMA & S’ENTRAÎNER À LA MAISON
            </h2>
            <p class="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
              Parcours complet reliant <strong>Striking</strong>, <strong>Clinch & Cage</strong>, <strong>Lutte & Takedowns</strong> et <strong>Sol & Soumissions</strong> — avec photos réelles vérifiées, schémas humains 2 adversaires et séances guidées sans matériel.
            </p>
          </div>

          <!-- Progression Entraînement Maison -->
          <div class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 min-w-[235px] space-y-2 shrink-0">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="text-slate-400">Séances Maison</span>
              <span class="text-rose-400 font-bold">${doneBlocs} / ${totalBlocs} blocs (${pct}%)</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-400 transition-all duration-300" style="width: ${pct}%"></div>
            </div>
            <button id="resetMmaProgressBtn" type="button" class="text-[10px] font-mono text-slate-500 hover:text-rose-400 transition cursor-pointer">
              ↺ Réinitialiser les séances cochées
            </button>
          </div>
        </div>

        <!-- 3 Sous-Vues Académie MMA -->
        <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <button type="button" data-mmatab="phases" class="mma-tab-btn px-4 py-2 rounded-xl font-bold font-hud text-xs transition cursor-pointer ${
            this.subView === 'phases' ? 'bg-rose-500 text-white shadow' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }">
            🔥 Les 4 Phases du MMA (${MMA_TECHNIQUES.length} fiches)
          </button>
          <button type="button" data-mmatab="home" class="mma-tab-btn px-4 py-2 rounded-xl font-bold font-hud text-xs transition cursor-pointer ${
            this.subView === 'home' ? 'bg-rose-500 text-white shadow' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }">
            🏠 Entraînement Maison (Sans Matériel)
          </button>
          <button type="button" data-mmatab="rules" class="mma-tab-btn px-4 py-2 rounded-xl font-bold font-hud text-xs transition cursor-pointer ${
            this.subView === 'rules' ? 'bg-rose-500 text-white shadow' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }">
            ⚖️ Règles Unifiées & Sécurité
          </button>
        </div>
      </div>

      <!-- Contenu actif -->
      <div class="space-y-4">
        ${this.subView === 'phases' ? this.renderPhasesView() : this.subView === 'home' ? this.renderHomeWorkoutsView() : this.renderRulesView()}
      </div>
    `;

    // Écouteurs onglets principaux
    this.rootEl.querySelectorAll('.mma-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.subView = e.currentTarget.getAttribute('data-mmatab');
        this.render();
      });
    });

    // Écouteurs filtres des 4 phases
    this.rootEl.querySelectorAll('.mma-phase-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activePhase = e.currentTarget.getAttribute('data-phase');
        this.render();
      });
    });

    // Bascule Photo / Schéma Humain sur chaque fiche technique
    this.rootEl.querySelectorAll('.mma-vis-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-techid');
        const mode = e.currentTarget.getAttribute('data-mode');
        this.visualModes[id] = mode;
        this.render();
      });
    });

    // Cases à cocher des séances maison
    this.rootEl.querySelectorAll('.mma-bloc-check').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-blocid');
        this.toggleBloc(id);
      });
    });

    this.rootEl.querySelector('#resetMmaProgressBtn')?.addEventListener('click', () => {
      this.resetHomeProgress();
    });
  }

  renderPhasesView() {
    const phaseMeta = MMA_PHASES.find(p => p.id === this.activePhase) || MMA_PHASES[0];
    const items = MMA_TECHNIQUES.filter(t => t.phase === this.activePhase);

    return `
      <!-- Sélecteur des 4 Phases du MMA -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        ${MMA_PHASES.map(p => {
          const active = p.id === this.activePhase;
          return `
            <button type="button" data-phase="${p.id}" class="mma-phase-btn p-3.5 rounded-2xl text-left border transition cursor-pointer ${
              active
                ? 'bg-gradient-to-br from-rose-500/20 to-orange-500/15 border-rose-400/60 text-white shadow-lg'
                : 'bg-slate-900/75 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
            }">
              <div class="flex items-center gap-2 font-hud font-bold text-xs sm:text-sm">
                <span class="text-base">${p.icon}</span>
                <span>${p.label}</span>
              </div>
              <p class="text-[11px] text-slate-400 mt-1 line-clamp-2">${p.desc}</p>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Fiches Techniques de la Phase active -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${items.map(t => {
          const mode = this.visualModes[t.id] || 'photo';
          const lvlColor = t.niveau === 'Débutant'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
            : 'bg-amber-500/20 text-amber-300 border-amber-500/30';

          const visualHtml = mode === 'schema'
            ? `<div class="w-full aspect-[14/9] rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950">
                 ${HumanDiagramRenderer.render(t.sceneFamily, t.sceneTech, 'mma')}
               </div>`
            : `<div class="w-full aspect-[14/9] rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950 relative">
                 <img src="${t.image}" alt="${t.nom}" class="w-full h-full object-cover" loading="lazy">
                 <span class="absolute bottom-2 right-2 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950/80 text-cyan-300 border border-slate-700">Photo réelle vérifiée</span>
               </div>`;

          return `
            <article class="rounded-3xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5 space-y-3.5 shadow-xl flex flex-col justify-between">
              <div class="space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30 font-bold">${phaseMeta.label}</span>
                      <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${lvlColor}">${t.niveau}</span>
                    </div>
                    <h3 class="text-base sm:text-lg font-bold font-hud text-white">${t.nom}</h3>
                  </div>

                  <!-- Bascule Photo / Schéma -->
                  <div class="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
                    <button type="button" data-techid="${t.id}" data-mode="photo" class="mma-vis-toggle px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer ${
                      mode === 'photo' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                    }">📷 Photo</button>
                    <button type="button" data-techid="${t.id}" data-mode="schema" class="mma-vis-toggle px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition cursor-pointer ${
                      mode === 'schema' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                    }">🧍 Schéma</button>
                  </div>
                </div>

                ${visualHtml}

                <p class="text-xs text-slate-300 leading-relaxed">
                  <strong class="text-cyan-300">Objectif tactique :</strong> ${t.objectif}
                </p>

                <div class="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div class="text-[10px] font-mono font-bold text-amber-400 uppercase">Exécution Pas à Pas</div>
                  <ul class="space-y-1 text-xs text-slate-200">
                    ${t.etapes.map(e => `<li>${e}</li>`).join('')}
                  </ul>
                </div>

                <div class="p-2.5 rounded-xl bg-rose-950/20 border border-rose-500/30 text-[11px] text-rose-200">
                  <strong class="text-rose-400">⚠️ Vigilance MMA :</strong> ${t.vigilance}
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  renderHomeWorkoutsView() {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        ${HOME_WORKOUTS.map(w => {
          const doneCount = w.blocs.filter(b => this.checkedBlocs[b.id]).length;
          const lvlBadge = w.niveau === 'Débutant'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
            : w.niveau === 'Intermédiaire'
            ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
            : 'bg-rose-500/20 text-rose-300 border-rose-500/30';

          return `
            <article class="rounded-3xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5 space-y-4 shadow-xl flex flex-col justify-between">
              <div class="space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full border font-bold ${lvlBadge}">${w.niveau}</span>
                  <span class="text-[11px] font-mono text-cyan-300 font-bold">${doneCount}/${w.blocs.length} validés</span>
                </div>
                <div>
                  <h3 class="text-base sm:text-lg font-bold font-hud text-white">${w.titre}</h3>
                  <p class="text-[11px] font-mono text-slate-400 mt-0.5">🧰 ${w.materiel}</p>
                </div>
                <p class="text-xs text-slate-300 leading-relaxed">${w.objectif}</p>

                <div class="space-y-2 pt-1">
                  ${w.blocs.map(b => {
                    const checked = !!this.checkedBlocs[b.id];
                    return `
                      <button type="button" data-blocid="${b.id}" class="mma-bloc-check w-full text-left p-3 rounded-2xl border transition cursor-pointer ${
                        checked
                          ? 'bg-emerald-950/30 border-emerald-500/45 text-emerald-100'
                          : 'bg-slate-950/90 border-slate-800 hover:border-slate-600 text-slate-200'
                      }">
                        <div class="flex items-start gap-2.5">
                          <span class="mt-0.5 text-sm">${checked ? '✅' : '⬜'}</span>
                          <div class="space-y-0.5">
                            <div class="text-xs font-bold ${checked ? 'line-through text-emerald-300' : 'text-white'}">${b.titre}</div>
                            <div class="text-[11px] text-slate-400 leading-snug">${b.detail}</div>
                          </div>
                        </div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  renderRulesView() {
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-5 rounded-3xl bg-emerald-950/20 border border-emerald-500/35 space-y-3 shadow-xl">
          <h3 class="text-base font-bold font-hud text-emerald-300 flex items-center gap-2">
            <span>✅</span> TECHNIQUES & ZONES AUTORISÉES (RÈGLES UNIFIÉES)
          </h3>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-200">
            ${MMA_UNIFIED_RULES.autorise.map(r => `<li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">•</span><span>${r}</span></li>`).join('')}
          </ul>
        </div>

        <div class="p-5 rounded-3xl bg-rose-950/20 border border-rose-500/35 space-y-3 shadow-xl">
          <h3 class="text-base font-bold font-hud text-rose-300 flex items-center gap-2">
            <span>🚫</span> FAUTES & GESTES STRICTEMENT INTERDITS
          </h3>
          <ul class="space-y-2 text-xs sm:text-sm text-slate-200">
            ${MMA_UNIFIED_RULES.interdit.map(r => `<li class="flex items-start gap-2"><span class="text-rose-400 font-bold">•</span><span>${r}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }
}
