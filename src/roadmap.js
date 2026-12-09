/**
 * Parcours Didactique "Feuille de Route" (Roadmap)
 * Inspiré de la méthode pédagogique de Stephan Kesting (www.grapplearts.com)
 * 6 Positions Majeures • Règle des 3 • Suivi de progression élève (localStorage)
 */

const STORAGE_KEY = 'combat_atlas_roadmap_progress_v1';

export const GRAPPLEARTS_POSITIONS = [
  {
    id: 'back-control',
    rang: 1,
    nom: 'Contrôle du Dos',
    nom_en: 'Rear Mount / Back Control',
    badge: 'Rang 1 • Sommet de la Hiérarchie',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    image: './images/web/guillotine_choke.jpg',
    resume: 'La position la plus dominante au sol : vous contrôlez l’adversaire par derrière sans qu’il puisse vous attaquer efficacement.',
    objectif_haut: 'Maintenir la prise ceinture de sécurité (seatbelt) et les deux crochets aux hanches pour finaliser par étranglement.',
    objectif_bas: 'Protéger immédiatement le cou (menton rentré, 2 mains sur 1), glisser le dos au tapis et retirer les crochets.',
    controles: [
      'Prise "Ceinture de sécurité" (un bras par-dessus l’épaule, l’autre sous l’aisselle)',
      'Crochets actifs avec les talons collés à l’intérieur des cuisses (ne jamais croiser les chevilles)',
      'Poitrine collée contre les omoplates adverses pour supprimer tout espace'
    ],
    sorties: [
      {
        nom: 'Défense 2-sur-1 & Dos au Tapis',
        etapes: '1. Rentrer le menton et saisir le bras étrangleur à deux mains. 2. Rouler vers le côté du bras sous l’aisselle. 3. Coller ses omoplates au sol pour neutraliser les crochets.'
      },
      {
        nom: 'Retrait du Crochet Inférieur',
        etapes: '1. Pousser le genou/talon inférieur adverse avec la main libre. 2. Faire passer sa hanche par-dessus sa jambe. 3. Se retourner face à lui en garde ou demi-garde.'
      }
    ],
    attaques: [
      {
        nom: 'Étranglement Arrière (Mata Leão / RNC)',
        etapes: 'Glisser l’avant-bras sous le menton, verrouiller la main sur le biceps opposé et serrer en rapprochant les coudes.'
      },
      {
        nom: 'Étranglement Col Croisé (Bow & Arrow)',
        etapes: 'Saisir le revers profond du kimono, attraper le pantalon au genou et tirer en arc de cercle.'
      }
    ],
    erreur_debutant: 'Croiser ses propres chevilles devant les hanches de l’adversaire : il peut vous soumettre instantanément avec une clé de cheville !',
    checklist: [
      { id: 'back_1', label: 'Maintenir la prise Ceinture de Sécurité (Seatbelt) 30 secondes' },
      { id: 'back_2', label: 'Exécuter l’Étranglement Arrière (RNC) proprement sans forcer' },
      { id: 'back_3', label: 'Défendre le cou à 2 mains contre 1 et ramener son dos au tapis' },
      { id: 'back_4', label: 'Retirer un crochet et revenir face à l’adversaire' }
    ]
  },
  {
    id: 'full-mount',
    rang: 2,
    nom: 'La Montée',
    nom_en: 'Full Mount',
    badge: 'Rang 2 • Domination Frontale',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    image: './images/web/armbar_mcmap.jpg',
    resume: 'Vous êtes assis à califourchon sur le torse de l’adversaire. La gravité travaille entièrement pour vous.',
    objectif_haut: 'Garder une base large, hanches lourdes, puis monter les genoux sous les aisselles pour isoler un bras ou le cou.',
    objectif_bas: 'Ne jamais paniquer ni tendre les bras vers le haut. Garder les coudes collés aux côtes et préparer un pontage (Upa) ou une sortie coude-genou.',
    controles: [
      'Hanches lourdes et relâchées sur le ventre/thorax adverse',
      'Mains prêtes à se poser au sol (base) dès que l’adversaire tente un pontage',
      'Montée haute (High Mount) sous les aisselles pour préparer les soumissions'
    ],
    sorties: [
      {
        nom: 'Pontage & Renversement (Upa / Trap & Roll)',
        etapes: '1. Bloquer un bras et le pied du même côté. 2. Ponter explosivement les hanches vers le plafond. 3. Rouler sur l’épaule du côté bloqué pour finir en garde fermée dessus.'
      },
      {
        nom: 'Sortie Coude-Genou (Elbow-Knee Escape)',
        etapes: '1. Se tourner sur le côté, hanches à plat. 2. Pousser le genou adverse avec le coude et la main. 3. Glisser sa jambe dessous pour récupérer la demi-garde puis la garde.'
      }
    ],
    attaques: [
      {
        nom: 'Clé de Bras depuis la Montée (Armbar)',
        etapes: 'Isoler un bras, monter en S-Mount, passer la jambe par-dessus la tête et serrer les genoux avant de ponter doucement.'
      },
      {
        nom: 'Étranglement Croisé / Americana',
        etapes: 'Fixer le poignet adverse au tapis en formant un angle droit (Americana) ou glisser deux mains profondes dans le col (Cross-Collar Choke).'
      }
    ],
    erreur_debutant: 'En-dessous : pousser le torse de l’adversaire avec les bras tendus. C’est le cadeau idéal pour se prendre une clé de bras (Armbar) immédiate.',
    checklist: [
      { id: 'mount_1', label: 'Garder son équilibre en Montée pendant que le partenaire tente de ponter' },
      { id: 'mount_2', label: 'Réussir la sortie Upa (Trap & Roll) des deux côtés' },
      { id: 'mount_3', label: 'Réussir la sortie Coude-Genou vers la demi-garde' },
      { id: 'mount_4', label: 'Enchaîner Montée Haute → Clé de Bras (Armbar)' }
    ]
  },
  {
    id: 'knee-on-belly',
    rang: 3,
    nom: 'Genou sur le Ventre',
    nom_en: 'Knee on Belly (Knee Mount)',
    badge: 'Rang 3 • Pression & Mobilité',
    badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    image: './images/web/takedown_single_leg.jpg',
    resume: 'Position dynamique où un genou applique une pression ciblée sur le sternum/ventre tandis que l’autre jambe sert de stabilisateur mobile.',
    objectif_haut: 'Forcer l’adversaire à pousser sur votre genou avec ses mains pour exposer son bras (Armbar) ou passer en Montée.',
    objectif_bas: 'Ne pas rester à plat dos : repousser le genou tout en effectuant une crevette (shrimping) pour recréer de l’espace.',
    controles: [
      'Tibia en diagonale sur le plexus/ventre, poids centré sur le genou',
      'Jambe extérieure tendue loin sur le côté en trépied de stabilité',
      'Tirage simultané sur le col et la manche (ou l’épaule et la hanche en No-Gi)'
    ],
    sorties: [
      {
        nom: 'Poussée du Genou + Crevette (Shrimp)',
        etapes: '1. Poser les mains sur le genou (coudes près du corps). 2. Reculer les hanches d’un coup sec (crevette). 3. Insérer son genou intérieur pour revenir en garde.'
      },
      {
        nom: 'Sortie vers la Tortue / Single Leg',
        etapes: '1. Se tourner rapidement vers l’adversaire. 2. Enserrer sa jambe d’appui extérieure. 3. Remonter sur les genoux en lutte.'
      }
    ],
    attaques: [
      {
        nom: 'Clé de Bras Rapide (Spinning Armbar)',
        etapes: 'Dès que l’adversaire pousse votre genou avec son bras éloigné, saisir ce bras et pivoter autour de sa tête.'
      },
      {
        nom: 'Transition vers la Montée ou le Dos',
        etapes: 'Glisser le genou par-dessus le ventre vers le sol opposé (Montée) ou suivre l’adversaire s’il tourne le dos.'
      }
    ],
    erreur_debutant: 'Placer son genou à plat sans tirer sur le haut du corps : l’adversaire vous repousse facilement sans ressentir de pression.',
    checklist: [
      { id: 'kob_1', label: 'Maintenir une base solide en Genou sur le Ventre sans poser le genou au sol' },
      { id: 'kob_2', label: 'Enchaîner Genou sur le Ventre → Montée fluide' },
      { id: 'kob_3', label: 'Sortir de dessous grâce à la crevette + insertion du genou' },
      { id: 'kob_4', label: 'Exploiter la poussée adverse pour placer une Clé de Bras' }
    ]
  },
  {
    id: 'side-control',
    rang: 4,
    nom: 'Contrôle Latéral (100 Kilos)',
    nom_en: 'Side Control / Side Mount',
    badge: 'Rang 4 • Immobilisation Clé',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    image: './images/web/osoto_gari.jpg',
    resume: 'Vous êtes perpendiculaire à l’adversaire, poitrine contre poitrine, une fois sa garde passée. C’est le carrefour central du combat au sol.',
    objectif_haut: 'Couper l’alignement de l’adversaire (contrôle de la tête et des hanches), neutraliser ses cadres et progresser vers la Montée ou une soumission.',
    objectif_bas: 'Ne jamais laisser l’adversaire aplatir vos épaules. Installer immédiatement des cadres (avant-bras au cou et à la hanche) pour faire une crevette et reprendre la garde.',
    controles: [
      'Crossface (épaule lourde dans la mâchoire) pour l’empêcher de tourner vers vous',
      'Contrôle de la hanche proche avec le coude ou le genou pour bloquer la crevette',
      'Poids concentré sur les orteils (genoux légèrement décollés) pour peser de tout son corps'
    ],
    sorties: [
      {
        nom: 'Cadres (Frames) & Récupération de Garde',
        etapes: '1. Placer un avant-bras devant sa gorge et l’autre contre sa hanche. 2. Ponter puis reculer les hanches (crevette). 3. Glisser le genou inférieur entre vous deux.'
      },
      {
        nom: 'Prise d’Underhook & Passage en Tortue',
        etapes: '1. Glisser le bras proche sous son aisselle (underhook). 2. Se tourner vers lui sur les genoux. 3. Remonter ou attaquer sa jambe.'
      }
    ],
    attaques: [
      {
        nom: 'Kimura / Americana (Clés d’Épaule)',
        etapes: 'Isoler le bras proche ou éloigné, saisir le poignet avec un verrouillage en figure-4 et appliquer la rotation progressivement.'
      },
      {
        nom: 'Transition vers la Montée ou Genou sur le Ventre',
        etapes: 'Contrôler le bras éloigné et glisser le genou sur le ventre pour progresser dans la hiérarchie.'
      }
    ],
    erreur_debutant: 'En-dessous : pousser à bout de bras vers le plafond. Il faut utiliser l’ossature de vos avant-bras en "cadres" (frames) et bouger VOS hanches, pas l’adversaire.',
    checklist: [
      { id: 'side_1', label: 'Appliquer un Crossface propre et bloquer la hanche adverse' },
      { id: 'side_2', label: 'Installer les deux cadres (cou + hanche) dès l’arrivée dessous' },
      { id: 'side_3', label: 'Récupérer la garde fermée par la crevette (Shrimping)' },
      { id: 'side_4', label: 'Exécuter une Kimura ou une Americana depuis 100 Kilos' }
    ]
  },
  {
    id: 'turtle',
    rang: 5,
    nom: 'La Tortue',
    nom_en: 'Turtle Position',
    badge: 'Rang 5 • Transition Défensive',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    image: './images/web/sprawl_usmc.jpg',
    resume: 'Position en boule sur les genoux et coudes. Selon Grapplearts, la Tortue est un "moindre mal" pour éviter d’être immobilisé, mais jamais un endroit où rester.',
    objectif_haut: 'Casser la structure en insérant un crochet ou une ceinture de sécurité pour prendre le dos (Rang 1), ou attaquer le cou (Clock Choke).',
    objectif_bas: 'Protéger le cou et l’intérieur des hanches, puis sortir IMMÉDIATEMENT par un retournement en garde (Sit-out / Granby) ou une remise debout.',
    controles: [
      'Coudes serrés devant les genoux pour empêcher l’insertion des crochets adverses',
      'Menton rentré et mains proches du col pour bloquer tout étranglement',
      'Poids dynamique prêt à exploser (ne jamais rester passif en boule)'
    ],
    sorties: [
      {
        nom: 'Retour en Garde (Sit-through / Roulade)',
        etapes: '1. Bloquer le bras adverse qui passe autour de la taille. 2. Glisser les fesses vers l’avant et pivoter sur l’épaule. 3. Faire face à l’adversaire en garde.'
      },
      {
        nom: 'Remontée Debout (Stand-up de Lutte)',
        etapes: '1. Contrôler les mains adverses. 2. Poser le pied extérieur au sol. 3. Se relever explosivement en gardant le dos droit.'
      }
    ],
    attaques: [
      {
        nom: 'Prise de Dos depuis la Tortue (Dessus)',
        etapes: 'Verrouiller la ceinture de sécurité, placer le premier crochet et basculer l’adversaire sur le côté.'
      },
      {
        nom: 'Étranglement Horloge (Clock Choke)',
        etapes: 'Saisir profondément le col, bloquer le bras opposé et marcher autour de la tête comme les aiguilles d’une montre.'
      }
    ],
    erreur_debutant: 'Rester immobile en boule en attendant que ça passe : vous offrez littéralement votre dos et votre cou à l’adversaire.',
    checklist: [
      { id: 'turtle_1', label: 'Fermer l’espace coudes-genoux pour empêcher les crochets' },
      { id: 'turtle_2', label: 'Sortir de la Tortue vers la garde en moins de 3 secondes' },
      { id: 'turtle_3', label: 'Prendre le dos d’un partenaire en Tortue sans perdre l’équilibre' },
      { id: 'turtle_4', label: 'Exécuter une remontée debout propre depuis la Tortue' }
    ]
  },
  {
    id: 'guard',
    rang: 6,
    nom: 'La Garde (Fermée, Ouverte & Demi-Garde)',
    nom_en: 'The Guard (Closed, Open & Half)',
    badge: 'Rang 6 • Arme depuis le Dos',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    image: './images/web/muay_thai_clinch.jpg',
    resume: 'La signature du Jiu-Jitsu : vous êtes sur le dos mais vos jambes servent de bouclier et de leviers pour renverser (sweep) ou soumettre l’adversaire.',
    objectif_haut: 'Garder une posture droite, contrôler les hanches, ouvrir les jambes adverses et passer la garde pour atteindre le Contrôle Latéral (Rang 4).',
    objectif_bas: 'Casser la posture de l’adversaire avec vos jambes et vos mains, créer des angles et lancer un renversement (pour passer dessus) ou une soumission.',
    controles: [
      'Garde Fermée : chevilles verrouillées derrière le dos, genoux tirés vers la poitrine pour casser sa posture',
      'Demi-Garde : rester sur le côté (jamais à plat dos) avec un bras sous son aisselle (underhook)',
      'Garde Ouverte : toujours maintenir au moins 3 points de contact (pieds sur hanches/biceps + mains)'
    ],
    sorties: [
      {
        nom: 'Renversement Ciseau (Scissor Sweep)',
        etapes: '1. Casser la posture avec prise col/manche. 2. Sortir les hanches sur le côté et placer le tibia en travers du ventre. 3. Faucher le genou inférieur tout en tirant le haut.'
      },
      {
        nom: 'Renversement Bascule de Hanche (Hip Bump Sweep)',
        etapes: '1. Quand l’adversaire redresse sa posture, se relever sur la main arrière. 2. Coller sa hanche à son torse et contrôler son bras. 3. Basculer explosivement pour finir en Montée.'
      }
    ],
    attaques: [
      {
        nom: 'Étranglement Triangle (Sankaku-Jime)',
        etapes: 'Isoler un bras dedans / un bras dehors, lever les hanches pour passer la jambe sur la nuque, verrouiller derrière le genou et couper l’angle.'
      },
      {
        nom: 'Clé de Bras depuis la Garde (Armbar)',
        etapes: 'Contrôler le bras en diagonale, poser le pied sur sa hanche, pivoter à 90° et passer la jambe sur son visage.'
      }
    ],
    erreur_debutant: 'En-dessous : rester passivement à plat sur le dos sans casser la posture adverse. En-dessus : baisser la tête ou mettre les mains au tapis (danger immédiat de Triangle ou Kimura).',
    checklist: [
      { id: 'guard_1', label: 'Casser la posture de l’adversaire en Garde Fermée avec les jambes' },
      { id: 'guard_2', label: 'Réussir le Renversement Ciseau (Scissor Sweep) pour passer dessus' },
      { id: 'guard_3', label: 'Ouvrir et passer une Garde Fermée en gardant le dos droit' },
      { id: 'guard_4', label: 'Enchaîner Triangle ou Clé de Bras depuis la Garde Fermée' }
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
    } catch {
      // Ignorer si le stockage local est bloqué
    }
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
      btn.className = `w-full text-left p-3 sm:p-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
        isSelected
          ? 'bg-cyan-950/50 border-cyan-400 shadow-lg shadow-cyan-500/10'
          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
      }`;

      btn.innerHTML = `
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-8 h-8 rounded-xl flex items-center justify-center font-hud font-bold text-sm shrink-0 ${
            isSelected ? 'bg-cyan-400 text-slate-950' : 'bg-slate-900 text-slate-300 border border-slate-700'
          }">
            #${pos.rang}
          </div>
          <div class="min-w-0">
            <div class="font-bold font-hud text-sm text-white truncate">${pos.nom}</div>
            <div class="text-[11px] font-mono text-slate-400 truncate">${pos.nom_en}</div>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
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
        <!-- En-tête de la Position -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div class="space-y-1">
            <span class="inline-block text-[10px] sm:text-xs font-mono px-2.5 py-0.5 rounded-full border font-bold ${pos.badgeColor}">
              ${pos.badge}
            </span>
            <h3 class="text-xl sm:text-2xl font-bold font-hud text-white">${pos.nom}</h3>
            <p class="text-xs font-mono text-slate-400 italic">${pos.nom_en}</p>
          </div>
          <div class="w-full sm:w-36 h-24 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shrink-0">
            <img src="${pos.image}" alt="${pos.nom}" class="w-full h-full object-cover" loading="lazy">
          </div>
        </div>

        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${pos.resume}</p>

        <!-- Sélecteur de Rôle Didactique : Au-dessus vs En-dessous -->
        <div class="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-wider">Votre objectif selon votre rôle :</span>
            <div class="flex items-center gap-1.5">
              <button type="button" id="roleTopBtn" class="px-3 py-1 rounded-lg text-xs font-bold font-mono transition ${
                this.perspective === 'top'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }">
                ⬆️ Je suis Au-Dessus
              </button>
              <button type="button" id="roleBottomBtn" class="px-3 py-1 rounded-lg text-xs font-bold font-mono transition ${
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

        <!-- La Règle des 3 (Grapplearts) : Contrôles, 2 Sorties, 2 Attaques -->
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
            <span class="text-[10px] font-mono text-slate-400">Cochez au fur et à mesure de vos progrès</span>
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

    // Écouteurs des boutons de rôle
    this.detailEl.querySelector('#roleTopBtn')?.addEventListener('click', () => {
      this.perspective = 'top';
      this.renderDetail();
    });
    this.detailEl.querySelector('#roleBottomBtn')?.addEventListener('click', () => {
      this.perspective = 'bottom';
      this.renderDetail();
    });

    // Écouteurs de la checklist
    this.detailEl.querySelectorAll('.roadmap-checkbox').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const id = e.currentTarget.getAttribute('data-check');
        this.toggleCheck(id);
      });
    });
  }
}
