/**
 * Module Didactique "Drills, Enchaînements & Étude des Styles"
 * Inspiré de la pédagogie de Chok Dee (Muay Thai Coach / Arts Martiaux) :
 * 1. Bibliothèque de Drills Illustrés progressifs (Débutant / Intermédiaire / Avancé)
 * 2. Étude des Styles & Archétypes (Fighter Study Library)
 * 3. Boucle d'Auto-Diagnostic (Correction de défauts → Drill ciblé)
 * 4. Suivi de progression & Médailles de paliers (localStorage)
 *
 * Toutes les images utilisées sont STRICTEMENT issues des photos vérifiées visuellement.
 */

const CHOKDEE_STORAGE_KEY = 'combat_atlas_chokdee_progress_v1';

export const CHOKDEE_DRILLS = [
  {
    id: 'mt-jab-cross-lowkick',
    discipline: 'Muay-Thaï',
    niveau: 'Débutant',
    titre: 'Enchaînement 1-2 → Low Kick (Tei Khaa)',
    image: './images/web/muay_low_kick.jpg',
    objectif: 'Faire monter la garde adverse avec les poings pour ouvrir la cuisse extérieure.',
    sequence: [
      '1. Jab (Direct avant) au visage pour masquer la vue',
      '2. Cross (Direct arrière) transférant le poids sur le pied avant',
      '3. Pas d’ouverture à 45° et Low Kick lourd du tibia dans la cuisse extérieure',
      '4. Retour immédiat en garde haute équilibrée'
    ],
    diagnostic_erreur: 'Si vous perdez l’équilibre en frappant le Low Kick : ouvrez davantage votre pied d’appui à 45° avant de pivoter la hanche.',
    reps: '3 séries × 10 répétitions (Shadow ou Sac)'
  },
  {
    id: 'mt-teep-fake-knee',
    discipline: 'Muay-Thaï',
    niveau: 'Intermédiaire',
    titre: 'Teep d’Arrêt → Feinte de Teep → Genou Direct (Khao Trong)',
    image: './images/web/muay/khao_trong_combat.jpg',
    objectif: 'Conditionner l’adversaire à parer le Teep puis entrer au corps-à-corps au genou.',
    sequence: [
      '1. Lancer 2 Teeps propres au ventre pour installer la menace',
      '2. Lever le genou avant en feinte de Teep (l’adversaire baisse les mains)',
      '3. Poser le pied en avant pour casser la distance',
      '4. Saisir la nuque et monter un Khao Trong perforant au plexus'
    ],
    diagnostic_erreur: 'Si l’adversaire ne réagit pas à la feinte : rendez les 2 premiers Teeps plus secs et nets au plexus.',
    reps: '3 séries × 8 répétitions'
  },
  {
    id: 'mt-check-return',
    discipline: 'Muay-Thaï',
    niveau: 'Débutant',
    titre: 'Blocage Tibial (Bang) → Riposte Circulaire (Tei Chiang)',
    image: './images/web/blocage_low_kick.jpg',
    objectif: 'Développer le réflexe fondamental thaïlandais : bloquer puis renvoyer immédiatement.',
    sequence: [
      '1. Lire le départ de hanche adverse et monter le tibia à 45° (coude connecté au genou)',
      '2. Absorber l’impact sans baisser les mains',
      '3. Reposer le pied de blocage vers l’avant en ressort',
      '4. Déclencher aussitôt un Middle Kick (Tei Chiang) aux côtes'
    ],
    diagnostic_erreur: 'Si vous êtes déséquilibré en bloquant : gardez le buste droit et ne penchez pas la tête en arrière.',
    reps: '4 séries × 10 répétitions (droite & gauche)'
  },
  {
    id: 'mt-clinch-elbow',
    discipline: 'Muay-Thaï',
    niveau: 'Avancé',
    titre: 'Entrée Clinch (Chap Ko) → Coude Circulaire (Sok Tad)',
    image: './images/web/muay/sok_tad_circulaire.jpg',
    objectif: 'Casser la posture en corps-à-corps puis sortir court sur un coude tranchant.',
    sequence: [
      '1. Entrer les avant-bras à l’intérieur et verrouiller la couronne du crâne (Chap Ko)',
      '2. Tirer vers le bas pour casser sa posture',
      '3. Libérer une main en gardant l’autre collée à sa tête',
      '4. Pivoter les épaules pour placer un Sok Tad horizontal court'
    ],
    diagnostic_erreur: 'Si votre coude manque d’espace : créez un demi-pas latéral au moment de relâcher la main.',
    reps: '3 séries × 8 répétitions (contrôlé)'
  },
  {
    id: 'boxe-jab-slip-cross',
    discipline: 'Boxe Anglaise',
    niveau: 'Débutant',
    titre: 'Jab → Esquive Latérale (Slip) → Cross & Crochet',
    image: './images/web/slip_esquive.jpg',
    objectif: 'Toucher, esquiver la riposte directe et contrer immédiatement au-dessus de la ceinture.',
    sequence: [
      '1. Jab rapide au visage (main arrière collée au menton)',
      '2. Esquive latérale extérieure (Slip) sur la riposte adverse',
      '3. Cross puissant dans l’ouverture créée',
      '4. Finition en Crochet avant compact à la mâchoire'
    ],
    diagnostic_erreur: 'Si vous penchez trop le dos sur le Slip : fléchissez les genoux et pivotez l’épaule sans casser la taille.',
    reps: '4 séries × 12 répétitions'
  },
  {
    id: 'boxe-bob-liver',
    discipline: 'Boxe Anglaise',
    niveau: 'Intermédiaire',
    titre: 'Esquive Rotative (Bob & Weave) → Crochet au Foie',
    image: './images/web/tech/liver_shot.jpg',
    objectif: 'Passer sous un crochet large adverse pour punir l’hypochondre droit (foie).',
    sequence: [
      '1. Fléchir les jambes et passer en U sous le crochet adverse',
      '2. Remonter à courte distance sur le flanc droit de l’adversaire',
      '3. Décocher un Crochet au foie (45° ascendant, au-dessus de la ceinture)',
      '4. Sortir par un pas de pivot latéral'
    ],
    diagnostic_erreur: 'Si vous baissez les yeux pendant le Bob & Weave : gardez toujours le regard fixé sur le sternum adverse.',
    reps: '3 séries × 10 répétitions'
  },
  {
    id: 'savate-decalage-fouette',
    discipline: 'Savate Boxe Française',
    niveau: 'Débutant',
    titre: 'Direct Avant → Décalage Latéral → Fouetté Médian',
    image: './images/web/savate_seminaire.jpg',
    objectif: 'Enchaîner poings-pieds selon la méthode FFSBF en sortant de l’axe.',
    sequence: [
      '1. Direct avant en piston depuis le menton (touche contrôlée)',
      '2. Décalage d’un pas latéral hors de l’axe de riposte',
      '3. Armé groupé-fouetté (genou haut, talon-fesse)',
      '4. Détente en Fouetté médian avec le dessus de la chaussure (jamais le tibia)'
    ],
    diagnostic_erreur: 'Si votre tibia touche avant la chaussure : augmentez votre distance d’un demi-pas et tendez bien le coup de pied.',
    reps: '3 séries × 10 répétitions (Assaut contrôlé)'
  },
  {
    id: 'savate-chasse-revers',
    discipline: 'Savate Boxe Française',
    niveau: 'Intermédiaire',
    titre: 'Chassé Latéral d’Arrêt → Direct Arrière → Revers',
    image: './images/web/savate_chasse_real.jpg',
    objectif: 'Casser l’avancée adverse au chassé puis contourner la garde au revers.',
    sequence: [
      '1. Pivot de profil et Chassé Latéral en piston (semelle/talon)',
      '2. Remise rapide en Direct arrière au visage',
      '3. Passage du genou en diagonale intérieure',
      '4. Revers Fouetté contournant la garde vers les côtes ou la figure'
    ],
    diagnostic_erreur: 'Si vous manquez d’équilibre au repos du Chassé : réarmez toujours le genou avant de poser le pied au sol.',
    reps: '3 séries × 8 répétitions'
  },
  {
    id: 'karate-gedan-gyaku',
    discipline: 'Karaté',
    niveau: 'Débutant',
    titre: 'Gedan-Barai → Gyaku-Zuki → Mawashi-Geri',
    image: './images/web/karate_mawashi.jpg',
    objectif: 'Transformer instantanément un blocage en contre-attaque explosive (Kime).',
    sequence: [
      '1. Blocage bas Gedan-Barai avec retrait simultané du bras opposé (Hikite)',
      '2. Rotation inverse des hanches propulsant un Gyaku-Zuki au plexus (Chudan)',
      '3. Montée rapide du genou arrière (Hiki-ashi)',
      '4. Mawashi-Geri contrôlé avec réarmement propre'
    ],
    diagnostic_erreur: 'Si le Gyaku-Zuki manque de vitesse : synchronisez la rotation de la hanche et le tirage du Hikite.',
    reps: '4 séries × 8 répétitions'
  },
  {
    id: 'mma-level-change-takedown',
    discipline: 'MMA',
    niveau: 'Avancé',
    titre: 'Feinte de Direct → Level Change → Double Leg Takedown',
    image: './images/web/tech/double_leg.jpg',
    objectif: 'Lier la menace des poings à l’amenée au sol sans se faire lire.',
    sequence: [
      '1. Jab + feinte de Cross haut pour faire lever les mains et le menton adverses',
      '2. Level Change explosif (fléchir les genoux, dos droit)',
      '3. Pénétration entre ses pieds et saisie ferme derrière les deux genoux',
      '4. Poussée d’épaule en angle pour amener au sol et passer en Contrôle Latéral'
    ],
    diagnostic_erreur: 'Si vous vous faites stopper par un Sprawl : gardez la tête collée à sa hanche (jamais baissée) et ne plongez pas de trop loin.',
    reps: '3 séries × 6 répétitions'
  }
];

export const FIGHTER_STYLES = [
  {
    id: 'muay-femur',
    nom: 'Muay Femur (Le Technicien)',
    discipline: 'Muay-Thaï',
    exemples: 'Saenchai • Samart Payakaroon • Lerdsila',
    image: './images/web/muay_high_kick.jpg',
    philosophie: 'Précision, timing, esquives millimétrées et intelligence tactique. Toucher sans se faire toucher.',
    a_etudier: [
      'L’utilisation permanente du Teep pour casser le rythme des adversaires agressifs.',
      'Les feintes de jambes et les sorties d’axe immédiates après chaque touche.',
      'Le calme sous pression : lire l’adversaire au 1er round avant d’accélérer.'
    ],
    comment_contrer: 'Couper le ring avec des pas latéraux, mettre une pression constante sans se jeter et attaquer la jambe d’appui.',
    drill_id: 'mt-teep-fake-knee'
  },
  {
    id: 'muay-mat',
    nom: 'Muay Mat (Puncheur & Low Kicks)',
    discipline: 'Muay-Thaï / Kickboxing',
    exemples: 'Rodtang • Pornsanae • Ramon Dekkers',
    image: './images/web/muay_low_kick.jpg',
    philosophie: 'Avancer constamment en combinant des séries lourdes aux poings conclues par des Low Kicks dévastateurs.',
    a_etudier: [
      'Les enchaînements poings → jambe (1-2-Low Kick) qui saturent la garde adverse.',
      'La garde haute compacte permettant d’avancer dans la poche.',
      'Le travail au corps (crochets au foie) pour faire baisser les coudes.'
    ],
    comment_contrer: 'Blocages tibiaux systématiques (Bang), Teeps d’arrêt au plexus et clinches pour casser sa distance de boxe.',
    drill_id: 'mt-jab-cross-lowkick'
  },
  {
    id: 'muay-khao',
    nom: 'Muay Khao (Spécialiste Clinch & Genoux)',
    discipline: 'Muay-Thaï',
    exemples: 'Dieselnoi • Yothin • Petchboonchu',
    image: './images/web/muay_thai_clinch.jpg',
    philosophie: 'Étouffer l’espace, verrouiller la nuque en Chap Ko et épuiser l’adversaire sous une pluie de genoux.',
    a_etudier: [
      'La bataille du contrôle intérieur des bras en corps-à-corps.',
      'Le déséquilibre latéral (Bik) qui ouvre instantanément les côtes aux genoux.',
      'L’endurance isométrique du haut du corps et la pression constante.'
    ],
    comment_contrer: 'Garder la distance avec le Jab/Teep, utiliser des coups de coude courts à l’entrée du clinch et pivoter hors des cordes.',
    drill_id: 'mt-clinch-elbow'
  },
  {
    id: 'boxe-counter',
    nom: 'Contreur & Out-Fighter (Noble Art)',
    discipline: 'Boxe Anglaise',
    exemples: 'Muhammad Ali • Floyd Mayweather • Sugar Ray Leonard',
    image: './images/web/slip_esquive.jpg',
    philosophie: 'Contrôler la distance par le Jab, provoquer la faute adverse et punir par un contre chirurgical.',
    a_etudier: [
      'Les micro-esquives de tête (Slip, Pull-back) qui gardent les pieds ancrés pour riposter.',
      'La variation de hauteur du Jab (visage ↔ plexus).',
      'Les pas de pivot pour ne jamais rester dos aux cordes.'
    ],
    comment_contrer: 'Feinter pour déclencher sa réaction trop tôt, travailler au corps et couper ses angles de fuite.',
    drill_id: 'boxe-jab-slip-cross'
  },
  {
    id: 'savate-tireur',
    nom: 'Tireur Technique (Savate Boxe Française)',
    discipline: 'Savate Boxe Française',
    exemples: 'École Française FFSBF (Assaut & Combat)',
    image: './images/web/savate_combat.jpg',
    philosophie: 'Mobilité aérienne, décalages géométriques et alternance fluide entre boxe anglaise et fouettés/chassés précis.',
    a_etudier: [
      'Les liaisons poings-pieds sans temps mort (Direct → Décalage → Fouetté).',
      'La propreté de l’armé et du réarmement qui empêche les contres.',
      'L’utilisation des 3 lignes (basse, médiane, figure) pour désorienter la garde.'
    ],
    comment_contrer: 'Réduire la distance proprement, bloquer la ligne médiane et anticiper le décalage latéral.',
    drill_id: 'savate-decalage-fouette'
  }
];

export const DIAGNOSTIC_FIXES = [
  {
    symptome: 'Je baisse ma main opposée quand je lance un coup de pied',
    cause: 'Réflexe d’équilibre mal contrôlé qui laisse votre mâchoire totalement ouverte au contre.',
    correction: 'Collez volontairement le gant opposé à votre joue/tempe pendant tout le fouetté ; seul le bras côté jambe de frappe peut balancer.',
    drill_id: 'mt-jab-cross-lowkick'
  },
  {
    symptome: 'Je me fais contrer en direct dès que j’envoie mon Jab',
    cause: 'Vous ramenez la main trop bas après l’impact ou vous restez immobile sur la ligne centrale.',
    correction: 'Remontez l’épaule avant pour couvrir le menton, ramenez le poing droit au visage et ajoutez un Slip ou un Décalage après le Jab.',
    drill_id: 'boxe-jab-slip-cross'
  },
  {
    symptome: 'Je subis les Low Kicks et je recule en déséquilibre',
    cause: 'Poids trop lourd sur la jambe avant (posture trop penchée) empêchant de lever le tibia à temps.',
    correction: 'Allégez votre pied avant, gardez le buste droit et travaillez le réflexe Blocage Tibial (Bang) → Riposte immédiate.',
    drill_id: 'mt-check-return'
  },
  {
    symptome: 'Mes coups de pied en Savate touchent avec le tibia au lieu de la chaussure',
    cause: 'Distance trop courte et manque d’armé groupé-fouetté avant l’extension.',
    correction: 'Travaillez un demi-pas plus loin, montez le genou haut talon-fesse et tendez la pointe de la chaussure à l’impact.',
    drill_id: 'savate-decalage-fouette'
  },
  {
    symptome: 'Je me fais bloquer sur mes tentatives de Takedown (Sprawl adverse)',
    cause: 'Vous plongez sans feinte préalable aux poings et en baissant la tête.',
    correction: 'Masquez toujours votre changement de niveau derrière un 1-2 au visage et gardez le dos droit, tête collée à la hanche.',
    drill_id: 'mma-level-change-takedown'
  }
];

export class ChokDeeManager {
  constructor() {
    this.stats = this.loadStats();
    this.subView = 'drills'; // 'drills' | 'styles' | 'diagnostic'
    this.filterLevel = 'ALL';
    this.filterDisc = 'ALL';

    this.rootEl = document.getElementById('chokdeeRoot');
    if (this.rootEl) {
      this.render();
    }
  }

  loadStats() {
    try {
      const raw = localStorage.getItem(CHOKDEE_STORAGE_KEY);
      return raw ? JSON.parse(raw) : { completed: {}, totalSessions: 0, weeklyGoal: 5 };
    } catch {
      return { completed: {}, totalSessions: 0, weeklyGoal: 5 };
    }
  }

  saveStats() {
    try {
      localStorage.setItem(CHOKDEE_STORAGE_KEY, JSON.stringify(this.stats));
    } catch {}
  }

  completeDrill(drillId) {
    this.stats.completed[drillId] = (this.stats.completed[drillId] || 0) + 1;
    this.stats.totalSessions = (this.stats.totalSessions || 0) + 1;
    this.saveStats();
    this.render();
  }

  getMedal(sessions) {
    if (sessions >= 20) return { icon: '🏆', label: 'Maître / Nak Muay', color: 'text-amber-300 border-amber-400/40 bg-amber-500/20' };
    if (sessions >= 10) return { icon: '🥇', label: 'Médaille d’Or', color: 'text-yellow-300 border-yellow-400/40 bg-yellow-500/20' };
    if (sessions >= 5) return { icon: '🥈', label: 'Médaille d’Argent', color: 'text-slate-200 border-slate-400/40 bg-slate-500/20' };
    if (sessions >= 1) return { icon: '🥉', label: 'Médaille de Bronze', color: 'text-orange-300 border-orange-400/40 bg-orange-500/20' };
    return { icon: '🥋', label: 'Débutant', color: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/15' };
  }

  render() {
    if (!this.rootEl) return;
    const sessions = this.stats.totalSessions || 0;
    const goal = this.stats.weeklyGoal || 5;
    const pct = Math.min(100, Math.round((sessions / goal) * 100));
    const medal = this.getMedal(sessions);

    this.rootEl.innerHTML = `
      <!-- En-tête Chok Dee & Suivi de Progression -->
      <div class="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl space-y-5">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[10px] sm:text-xs font-mono px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 font-bold">
                MÉTHODE CHOK DEE
              </span>
              <span class="text-[10px] sm:text-xs font-mono px-2.5 py-0.5 rounded-full border font-bold ${medal.color}">
                ${medal.icon} ${medal.label}
              </span>
            </div>
            <h2 class="text-xl sm:text-2xl font-bold font-hud text-white">
              DRILLS ILLUSTRÉS, ÉTUDE DES STYLES & AUTO-DIAGNOSTIC
            </h2>
            <p class="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
              Inspiré de la pédagogie <strong>Chok Dee</strong> (Google Play / App Store) : entraînez-vous par <strong>séquences illustrées étape par étape</strong>, étudiez les <strong>styles de champions</strong> et corrigez immédiatement vos défauts techniques.
            </p>
          </div>

          <!-- Objectif Hebdomadaire & Médailles -->
          <div class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 min-w-[235px] space-y-2 shrink-0">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="text-slate-400">Drills validés</span>
              <span class="text-orange-400 font-bold">${sessions} / ${goal} objectif</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-300" style="width: ${pct}%"></div>
            </div>
            <div class="text-[10px] font-mono text-slate-500">
              Paliers : 🥉 1 • 🥈 5 • 🥇 10 • 🏆 20 drills
            </div>
          </div>
        </div>

        <!-- 3 Sous-vues Chok Dee -->
        <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <button type="button" data-cdtab="drills" class="cd-tab-btn px-4 py-2 rounded-xl font-bold font-hud text-xs transition cursor-pointer ${
            this.subView === 'drills' ? 'bg-orange-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }">
            🥊 Bibliothèque de Drills (${CHOKDEE_DRILLS.length})
          </button>
          <button type="button" data-cdtab="styles" class="cd-tab-btn px-4 py-2 rounded-xl font-bold font-hud text-xs transition cursor-pointer ${
            this.subView === 'styles' ? 'bg-orange-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }">
            🏆 Étude des Styles (Fighter Study)
          </button>
          <button type="button" data-cdtab="diagnostic" class="cd-tab-btn px-4 py-2 rounded-xl font-bold font-hud text-xs transition cursor-pointer ${
            this.subView === 'diagnostic' ? 'bg-orange-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }">
            🎯 Auto-Diagnostic & Corrections
          </button>
        </div>
      </div>

      <!-- Contenu de la sous-vue active -->
      <div id="chokdeeSubContent" class="space-y-4">
        ${this.subView === 'drills' ? this.renderDrillsView() : this.subView === 'styles' ? this.renderStylesView() : this.renderDiagnosticView()}
      </div>
    `;

    // Écouteurs d'onglets
    this.rootEl.querySelectorAll('.cd-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.subView = e.currentTarget.getAttribute('data-cdtab');
        this.render();
      });
    });

    // Filtres Drills
    this.rootEl.querySelector('#cdLevelFilter')?.addEventListener('change', (e) => {
      this.filterLevel = e.target.value;
      this.render();
    });
    this.rootEl.querySelector('#cdDiscFilter')?.addEventListener('change', (e) => {
      this.filterDisc = e.target.value;
      this.render();
    });

    // Validation de drill
    this.rootEl.querySelectorAll('.complete-drill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-drill');
        this.completeDrill(id);
      });
    });

    // Lien direct vers un drill depuis Styles ou Diagnostic
    this.rootEl.querySelectorAll('.goto-drill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-drill');
        this.subView = 'drills';
        this.filterLevel = 'ALL';
        this.filterDisc = 'ALL';
        this.render();
        setTimeout(() => {
          const card = document.getElementById('drill-card-' + id);
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.add('ring-2', 'ring-orange-400');
            setTimeout(() => card.classList.remove('ring-2', 'ring-orange-400'), 2200);
          }
        }, 50);
      });
    });
  }

  renderDrillsView() {
    const filtered = CHOKDEE_DRILLS.filter(d =>
      (this.filterLevel === 'ALL' || d.niveau === this.filterLevel) &&
      (this.filterDisc === 'ALL' || d.discipline === this.filterDisc)
    );

    return `
      <!-- Barre de filtres niveau & discipline -->
      <div class="flex flex-wrap items-center gap-2.5">
        <select id="cdDiscFilter" class="bg-slate-900 border border-slate-700 text-xs text-cyan-300 rounded-xl px-3 py-2">
          <option value="ALL" ${this.filterDisc === 'ALL' ? 'selected' : ''}>Toutes les disciplines</option>
          <option value="Muay-Thaï" ${this.filterDisc === 'Muay-Thaï' ? 'selected' : ''}>Muay-Thaï</option>
          <option value="Boxe Anglaise" ${this.filterDisc === 'Boxe Anglaise' ? 'selected' : ''}>Boxe Anglaise</option>
          <option value="Savate Boxe Française" ${this.filterDisc === 'Savate Boxe Française' ? 'selected' : ''}>Savate Boxe Française</option>
          <option value="Karaté" ${this.filterDisc === 'Karaté' ? 'selected' : ''}>Karaté</option>
          <option value="MMA" ${this.filterDisc === 'MMA' ? 'selected' : ''}>MMA</option>
        </select>

        <select id="cdLevelFilter" class="bg-slate-900 border border-slate-700 text-xs text-orange-300 rounded-xl px-3 py-2">
          <option value="ALL" ${this.filterLevel === 'ALL' ? 'selected' : ''}>Tous les niveaux</option>
          <option value="Débutant" ${this.filterLevel === 'Débutant' ? 'selected' : ''}>Débutant</option>
          <option value="Intermédiaire" ${this.filterLevel === 'Intermédiaire' ? 'selected' : ''}>Intermédiaire</option>
          <option value="Avancé" ${this.filterLevel === 'Avancé' ? 'selected' : ''}>Avancé</option>
        </select>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${filtered.map(d => {
          const count = this.stats.completed[d.id] || 0;
          const lvlColor = d.niveau === 'Débutant'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
            : d.niveau === 'Intermédiaire'
            ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
            : 'bg-rose-500/20 text-rose-300 border-rose-500/30';

          return `
            <article id="drill-card-${d.id}" class="rounded-3xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5 space-y-3.5 shadow-xl flex flex-col justify-between transition">
              <div class="space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold">${d.discipline}</span>
                      <span class="text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${lvlColor}">${d.niveau}</span>
                    </div>
                    <h3 class="text-base sm:text-lg font-bold font-hud text-white">${d.titre}</h3>
                  </div>
                  <img src="${d.image}" alt="${d.titre}" class="w-20 h-16 rounded-xl object-cover border border-slate-700 shrink-0" loading="lazy">
                </div>

                <p class="text-xs text-slate-300 leading-relaxed"><strong class="text-amber-300">Objectif :</strong> ${d.objectif}</p>

                <div class="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div class="text-[10px] font-mono font-bold text-cyan-400 uppercase">Séquence Étape par Étape</div>
                  <ul class="space-y-1 text-xs text-slate-200">
                    ${d.sequence.map(s => `<li>${s}</li>`).join('')}
                  </ul>
                </div>

                <div class="p-2.5 rounded-xl bg-rose-950/20 border border-rose-500/30 text-[11px] text-rose-200">
                  <strong class="text-rose-400">🎯 Auto-Correction :</strong> ${d.diagnostic_erreur}
                </div>
              </div>

              <div class="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                <span class="text-[11px] font-mono text-slate-400">${d.reps}</span>
                <button type="button" data-drill="${d.id}" class="complete-drill-btn px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold font-hud text-xs transition active:scale-95 cursor-pointer shrink-0">
                  ✓ Valider ${count > 0 ? `(${count}×)` : ''}
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  renderStylesView() {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${FIGHTER_STYLES.map(st => `
          <article class="rounded-3xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5 space-y-3.5 shadow-xl flex flex-col justify-between">
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-3">
                <div class="space-y-1">
                  <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">${st.discipline}</span>
                  <h3 class="text-lg font-bold font-hud text-white">${st.nom}</h3>
                  <p class="text-[11px] font-mono text-cyan-300">${st.exemples}</p>
                </div>
                <img src="${st.image}" alt="${st.nom}" class="w-24 h-20 rounded-xl object-cover border border-slate-700 shrink-0" loading="lazy">
              </div>

              <p class="text-xs text-slate-300 leading-relaxed">${st.philosophie}</p>

              <div class="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                <div class="text-[10px] font-mono font-bold text-emerald-400 uppercase">Ce qu’il faut étudier de ce style</div>
                <ul class="space-y-1 text-xs text-slate-300">
                  ${st.a_etudier.map(x => `<li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">✓</span><span>${x}</span></li>`).join('')}
                </ul>
              </div>

              <div class="p-2.5 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-[11px] text-cyan-100">
                <strong class="text-cyan-400">🛡️ Comment le contrer :</strong> ${st.comment_contrer}
              </div>
            </div>

            <button type="button" data-drill="${st.drill_id}" class="goto-drill-btn w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold font-hud text-xs transition cursor-pointer">
              🥊 Pratiquer le Drill associé →
            </button>
          </article>
        `).join('')}
      </div>
    `;
  }

  renderDiagnosticView() {
    return `
      <div class="space-y-3">
        ${DIAGNOSTIC_FIXES.map(fix => `
          <div class="p-4 sm:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2.5 shadow-lg">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 class="text-sm sm:text-base font-bold font-hud text-rose-300">⚠️ « ${fix.symptome} »</h3>
              <button type="button" data-drill="${fix.drill_id}" class="goto-drill-btn px-3 py-1.5 rounded-xl bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 border border-orange-500/40 text-xs font-mono font-bold transition cursor-pointer shrink-0">
                🥊 Voir le Drill Correctif →
              </button>
            </div>
            <p class="text-xs text-slate-400"><strong class="text-slate-200">Cause :</strong> ${fix.cause}</p>
            <p class="text-xs text-emerald-200 p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/30">
              <strong class="text-emerald-400">✅ Correction immédiate :</strong> ${fix.correction}
            </p>
          </div>
        `).join('')}
      </div>
    `;
  }
}
