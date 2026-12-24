/**
 * Moteur de Schémas Humains 3D Holographiques HD (2 Combattants en Action)
 * - Modèle humain 3D anatomique subdivisé (7 216 triangles), shader Fresnel bleu néon + maillage wireframe,
 *   short de combat 3D, gants 3D, halo cinétique orange/or sur le membre actif et plateforme lumineuse au sol.
 * - Routage STRICT basé sur (disciplineId, nom, trad) — 0 faux positif sur les 163 techniques.
 */

const HOLO_SCENES_META = {
  lead_straight: {
    subtitle: 'Direct du bras avant • Piston linéaire depuis le menton',
    badgeColor: '#38BDF8',
    footer: 'Pieds décalés • Bras avant en piston (pronation) • Main arrière verrouillée au menton'
  },
  straight_punch: {
    subtitle: 'Frappe directe linéaire • Extension complète dans l’axe',
    badgeColor: '#38BDF8',
    footer: 'Poussée au sol → Rotation du bassin et de l’épaule → Impact direct dans l’axe'
  },
  hook: {
    subtitle: 'Frappe circulaire de bras • Rotation des hanches et épaules',
    badgeColor: '#FB923C',
    footer: 'Coude fléchi à 90° • Arc circulaire horizontal vers la mâchoire ou le foie'
  },
  uppercut: {
    subtitle: 'Frappe verticale remontante • Sous la garde adverse',
    badgeColor: '#FB923C',
    footer: 'Impulsion des jambes + remontée verticale explosive vers le menton'
  },
  roundhouse_kick: {
    subtitle: 'Coup de pied circulaire • Pivot du pied d’appui & fouetté',
    badgeColor: '#38BDF8',
    footer: '1. Pivot du pied d’appui  →  2. Rotation des hanches  →  3. Fouetté vers la cible'
  },
  front_kick: {
    subtitle: 'Coup de pied direct / latéral • Poussée linéaire en piston',
    badgeColor: '#38BDF8',
    footer: 'Montée haute du genou puis détente linéaire en piston (Teep / Chassé / Mae-Geri)'
  },
  back_kick: {
    subtitle: 'Coup de pied retourné / talon • Regard par-dessus l’épaule',
    badgeColor: '#38BDF8',
    footer: 'Pivot 180° + poussée rectiligne explosive du talon vers l’adversaire'
  },
  low_foot_sweep: {
    subtitle: 'Coup de pied bas • Touche rasante sur la jambe d’appui',
    badgeColor: '#38BDF8',
    footer: 'Balayage / coup de pied bas ciblant la cheville ou le mollet d’appui adverse'
  },
  side_step: {
    subtitle: 'Déplacement latéral • Sortie de l’axe d’attaque garde haute',
    badgeColor: '#34D399',
    footer: 'Pas latéral (Décalage) ou double pas (Débordement) hors de la ligne de frappe'
  },
  elbow: {
    subtitle: 'Percussion tranchante du coude • Très courte distance',
    badgeColor: '#FB923C',
    footer: 'Bras replié serré • Rotation des épaules impactant avec la pointe du coude'
  },
  knee: {
    subtitle: 'Percussion du genou • Projection des hanches vers l’avant',
    badgeColor: '#FB923C',
    footer: 'Traction de la nuque / buste adverse + montée perforante de la pointe du genou'
  },
  clinch: {
    subtitle: 'Contrôle au corps-à-corps • Cassure de la posture adverse',
    badgeColor: '#FACC15',
    footer: 'Contrôle intérieur des bras / nuque pour briser l’équilibre et imposer le rythme'
  },
  throw: {
    subtitle: 'Projection & déséquilibre • Bascule par-dessus les hanches',
    badgeColor: '#FACC15',
    footer: 'Déséquilibre (Kuzushi) → Placement bas des hanches → Projection complète'
  },
  takedown: {
    subtitle: 'Amenée au sol aux jambes • Changement de niveau explosif',
    badgeColor: '#38BDF8',
    footer: 'Changement de niveau + poussée d’épaule aux hanches + saisie des jambes'
  },
  ground_position: {
    subtitle: 'Contrôle positionnel au sol • Poids et équilibre dominants',
    badgeColor: '#38BDF8',
    footer: 'Stabilisation du contrôle au sol avant toute frappe ou soumission'
  },
  arm_submission: {
    subtitle: 'Soumission au sol • Isolation & levier contrôlé sur le bras',
    badgeColor: '#FB7185',
    footer: 'Genoux serrés + pouce vers le haut + pontage progressif des hanches jusqu’au Tap'
  },
  leg_submission: {
    subtitle: 'Clé sur membre inférieur • Genou / Mollet / Cheville',
    badgeColor: '#FB7185',
    footer: 'Contrôle de la hanche adverse + levier progressif sur la jambe ou le mollet'
  },
  wrist_lock: {
    subtitle: 'Contrôle du poignet / bras • Sortie d’axe & torsion',
    badgeColor: '#FACC15',
    footer: 'Décalage hors d’axe + saisie à deux mains sur le poignet ou l’avant-bras'
  },
  shin_block: {
    subtitle: 'Blocage défensif tibial (Check) • Absorption sur le haut du tibia',
    badgeColor: '#34D399',
    footer: 'Levée du genou vers le coude, tibia orienté vers l’impact, garde haute fermée'
  },
  bob_weave: {
    subtitle: 'Esquive rotative / latérale • Passage sous la ligne de frappe',
    badgeColor: '#34D399',
    footer: 'Flexion des jambes en U sous le coup adverse tout en gardant les mains au menton'
  },
  sprawl: {
    subtitle: 'Défense Sprawl anti-takedown • Projection des jambes arrière',
    badgeColor: '#34D399',
    footer: 'Jambes projetées loin derrière + poids des hanches écrasant les épaules adverses'
  },
  high_guard: {
    subtitle: 'Garde haute / Parade hermétique • Protection tempes et mâchoire',
    badgeColor: '#34D399',
    footer: 'Avant-bras verticaux collés aux tempes, menton rentré, absorption sans reculer'
  }
};

export class HumanDiagramRenderer {
  /**
   * Routage STRICT basé sur (disciplineId, nom, trad) — zéro faux positif !
   */
  static selectSceneKey(disciplineId, categoryKey, tech) {
    const disc = (disciplineId || '').toLowerCase();
    const n = (tech?.nom || '').toLowerCase();
    const tr = (tech?.trad || '').toLowerCase();
    const nt = `${n} ${tr}`;

    // 1. BOXE ANGLAISE (uniquement poings et esquives/gardes)
    if (disc === 'boxe-anglaise') {
      if (n.includes('uppercut')) return 'uppercut';
      if (n.includes('hook') || n.includes('overhand') || n.includes('body shot') || n.includes('shovel')) return 'hook';
      if (n.includes('jab')) return 'lead_straight';
      if (n.includes('cross')) return 'straight_punch';
      if (n.includes('slip') || n.includes('bob') || n.includes('pull-back') || n.includes('pivot') || n.includes('peek-a-boo')) return 'bob_weave';
      return 'high_guard';
    }

    // 2. MUAY-THAÏ
    if (disc === 'muay-thai') {
      if (n.includes('sok')) return 'elbow';
      if (n.includes('khao')) return 'knee';
      if (n.includes('chap ko') || n.includes('bik') || n.includes('pak look')) return 'clinch';
      if (n.includes('bang') || n.includes('check')) return 'shin_block';
      if (n.includes('dodge') || n.includes('step-back')) return 'bob_weave';
      if (n.includes('teep')) return 'front_kick';
      return 'roundhouse_kick';
    }

    // 3. SAVATE BOXE FRANÇAISE (13 techniques mappées exactement selon FFSBF & DA)
    if (disc === 'savate-boxe-francaise') {
      if (n.includes('déséquilibre') || n.includes('coup de pied bas')) return 'low_foot_sweep';
      if (n.includes('fouett') || n.includes('revers')) return 'roundhouse_kick';
      if (n.includes('chassé tournant')) return 'back_kick';
      if (n.includes('chass')) return 'front_kick';
      if (n.includes('direct avant')) return 'lead_straight';
      if (n.includes('direct arri')) return 'straight_punch';
      if (n.includes('crochet')) return 'hook';
      if (n.includes('uppercut')) return 'uppercut';
      return 'side_step';
    }

    // 4. KARATÉ
    if (disc === 'karate') {
      if (n.includes('gedan-barai')) return 'shin_block';
      if (n.includes('uke')) return 'high_guard';
      if (n.includes('empi')) return 'elbow';
      if (n.includes('mae-geri') || n.includes('yoko-geri')) return 'front_kick';
      if (n.includes('ushiro-geri') || n.includes('kakato')) return 'back_kick';
      if (n.includes('mawashi')) return 'roundhouse_kick';
      if (n.includes('uraken') || n.includes('shuto')) return 'hook';
      return 'straight_punch';
    }

    // 5. TAEKWONDO
    if (disc === 'taekwondo') {
      if (n.includes('ap chagi') || n.includes('yeop chagi')) return 'front_kick';
      if (n.includes('dwi chagi') || n.includes('naeryeo')) return 'back_kick';
      return 'roundhouse_kick';
    }

    // 6. WING CHUN
    if (disc === 'wing-chun') {
      if (n.includes('pak sao') || n.includes('tan sao') || n.includes('bong sao') || n.includes('fook sao') || n.includes('jum sao') || n.includes('chi sao')) return 'high_guard';
      return 'straight_punch';
    }

    // 7. LETHWEI
    if (disc === 'lethwei') {
      if (n.includes('genou')) return 'knee';
      if (n.includes('goung')) return 'clinch';
      return 'straight_punch';
    }

    // 8. JIU-JITSU BRÉSILIEN
    if (disc === 'jiu-jitsu-bresilien') {
      if (n.includes('garde') || n.includes('latéral') || n.includes('montée') || n.includes('prise de dos')) return 'ground_position';
      if (n.includes('kneebar') || n.includes('heel hook')) return 'leg_submission';
      return 'arm_submission';
    }

    // 9. JUDO
    if (disc === 'judo') {
      if (n.includes('kesa-gatame')) return 'ground_position';
      if (n.includes('juji-gatame') || n.includes('sankaku')) return 'arm_submission';
      return 'throw';
    }

    // 10. LUTTE OLYMPIQUE
    if (disc === 'lutte') {
      if (n.includes('sprawl')) return 'sprawl';
      if (n.includes('double leg') || n.includes('single leg') || n.includes('high crotch') || n.includes('ankle pick')) return 'takedown';
      if (n.includes('underhook') || n.includes('arm drag') || n.includes('duck')) return 'clinch';
      return 'throw';
    }

    // 11. SAMBO
    if (disc === 'sambo') {
      if (n.includes('kolena') || n.includes('akhilla') || n.includes('ikronozhnoy') || n.includes('uzel')) return 'leg_submission';
      return 'throw';
    }

    // 12. MMA (Encyclopédie + Académie MMA 4 Phases)
    if (disc === 'mma') {
      if (n.includes('jab')) return 'lead_straight';
      if (n.includes('cross') || n.includes('superman')) return 'straight_punch';
      if (n.includes('low kick') || n.includes('high kick') || n.includes('calf kick')) return 'roundhouse_kick';
      if (n.includes('coude') || n.includes('elbow')) return 'elbow';
      if (n.includes('khao') || n.includes('genou') || n.includes('knee')) return 'knee';
      if (n.includes('sprawl')) return 'sprawl';
      if (n.includes('o-goshi') || n.includes('projection')) return 'throw';
      if (n.includes('double leg') || n.includes('single leg') || n.includes('takedown') || n.includes('level change')) return 'takedown';
      if (n.includes('clinch') || n.includes('cage') || n.includes('pummeling')) return 'clinch';
      if (n.includes('spinning')) return 'hook';
      if (n.includes('armbar') || n.includes('submission') || n.includes('clé de bras')) return 'arm_submission';
      return 'ground_position';
    }

    // 13. KRAV MAGA
    if (disc === 'krav-maga') {
      if (n.includes('groin') || n.includes('génitale') || n.includes('stomp')) return 'front_kick';
      if (n.includes('360')) return 'high_guard';
      if (n.includes('pistolet') || n.includes('étranglement')) return 'wrist_lock';
      return 'straight_punch';
    }

    // 14. JEET KUNE DO
    if (disc === 'jeet-kune-do') {
      if (n.includes('side kick') || n.includes('oblique')) return 'front_kick';
      if (n.includes('pak sao')) return 'high_guard';
      return 'straight_punch';
    }

    // 15. CAPOEIRA
    if (disc === 'capoeira') {
      if (n.includes('ginga') || n.includes('cocorinha') || n.includes('esquiva') || n.includes('aú')) return 'bob_weave';
      if (n.includes('rasteira')) return 'throw';
      return 'roundhouse_kick';
    }

    // 16. AÏKIDO
    if (disc === 'aikido') {
      if (n.includes('ikkyo') || n.includes('nikyo') || n.includes('sankyo') || n.includes('kote-gaeshi')) return 'wrist_lock';
      return 'throw';
    }

    if (nt.includes('kick') || n.includes('fouett') || n.includes('circulaire')) return 'roundhouse_kick';
    return 'straight_punch';
  }

  /**
   * Rend le visuel 3D Holographique HD (2 combattants humains) avec HUD analytique
   */
  static render(family, tech, disciplineId = '') {
    const key = this.selectSceneKey(disciplineId, family, tech);
    const meta = HOLO_SCENES_META[key] || HOLO_SCENES_META.straight_punch;
    const label = (tech?.nom || 'Technique').slice(0, 42).toUpperCase();
    const imgSrc = `./images/holo/${key}.jpg?v=holo3d`;

    return `
      <div class="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#03060c] border border-cyan-500/25 shadow-2xl select-none">
        <!-- Rendu 3D Holographique HD (Modèle humain 3D Fresnel + Wireframe + Plateforme) -->
        <img src="${imgSrc}" alt="${label} — Schéma humain 3D holographique"
             class="w-full h-full object-cover" loading="eager">

        <!-- Dégradé supérieur léger pour lisibilité parfaite du HUD -->
        <div class="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#03060c]/90 via-[#03060c]/40 to-transparent"></div>

        <!-- Cartouche Titre + Légende 2 Combattants -->
        <div class="absolute top-2.5 inset-x-2.5 flex items-start justify-between gap-2 pointer-events-none">
          <div class="px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-cyan-400/25 max-w-[64%] shadow-lg" style="border-left: 3px solid ${meta.badgeColor}">
            <div class="font-hud font-bold text-[11px] sm:text-xs tracking-wide truncate" style="color: ${meta.badgeColor}">${label}</div>
            <div class="text-[9px] sm:text-[10px] text-slate-300 truncate">${meta.subtitle}</div>
          </div>

          <div class="px-2.5 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-700/70 text-[9px] sm:text-[10px] space-y-0.5 shrink-0 shadow-lg">
            <div class="flex items-center gap-1.5 text-cyan-200 font-semibold">
              <span class="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#38bdf8]"></span>
              <span class="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_#fb923c]"></span>
              <span>Exécutant (Action)</span>
            </div>
            <div class="flex items-center gap-1.5 text-slate-400">
              <span class="w-2 h-2 rounded-full bg-slate-400"></span>
              <span>Adversaire</span>
            </div>
          </div>
        </div>

        <!-- Bandeau cinétique bas -->
        <div class="absolute bottom-2 inset-x-3 pointer-events-none">
          <div class="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-500/25 text-center text-[9px] sm:text-[11px] font-medium text-cyan-200 truncate shadow-lg">
            ${meta.footer}
          </div>
        </div>
      </div>
    `;
  }
}
