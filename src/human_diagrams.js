/**
 * Moteur de Schémas Humains Anatomiques HD (2 Combattants en Action)
 * Remplace les anciens schémas abstraits par de vraies silhouettes humaines
 * proportionnées (tête, torse, bassin, bras, jambes, gants/pieds) face à un adversaire
 * afin que chaque geste martial soit immédiatement compréhensible.
 */

export class HumanDiagramRenderer {
  /**
   * Dessine un personnage humain articulé en SVG à partir de ses coordonnées articulaires.
   * coords: { head:[x,y], neck:[x,y], shoulderL:[x,y], elbowL:[x,y], handL:[x,y],
   *           shoulderR:[x,y], elbowR:[x,y], handR:[x,y], hip:[x,y],
   *           kneeL:[x,y], footL:[x,y], kneeR:[x,y], footR:[x,y] }
   */
  static drawFighter(c, palette, activeLimb = null) {
    const { body, limbBack, limbFront, accent, skin, stroke } = palette;
    const limb = (p1, p2, w, col) =>
      `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    const joint = (p, r, col) =>
      `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;

    const torsoPath = `
      M ${c.shoulderL[0]} ${c.shoulderL[1]}
      L ${c.shoulderR[0]} ${c.shoulderR[1]}
      L ${c.hip[0] + 10} ${c.hip[1]}
      L ${c.hip[0] - 10} ${c.hip[1]}
      Z
    `;

    const colArmR = activeLimb === 'armR' ? accent : limbFront;
    const colArmL = activeLimb === 'armL' ? accent : limbBack;
    const colLegR = activeLimb === 'legR' ? accent : limbFront;
    const colLegL = activeLimb === 'legL' ? accent : limbBack;

    return `
      <g>
        <!-- Jambe arrière -->
        ${limb(c.hip, c.kneeL, 15, colLegL)}
        ${limb(c.kneeL, c.footL, 12, colLegL)}
        ${joint(c.footL, 7, colLegL)}

        <!-- Bras arrière -->
        ${limb(c.shoulderL, c.elbowL, 12, colArmL)}
        ${limb(c.elbowL, c.handL, 11, colArmL)}
        ${joint(c.handL, 8, activeLimb === 'armL' ? accent : skin)}

        <!-- Bassin & Torse volumétrique -->
        <ellipse cx="${c.hip[0]}" cy="${c.hip[1]}" rx="13" ry="11" fill="${body}" stroke="${stroke}" stroke-width="1.5"/>
        <path d="${torsoPath}" fill="${body}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
        ${limb(c.neck, c.hip, 22, body)}

        <!-- Cou & Tête -->
        ${limb(c.neck, c.head, 9, skin)}
        <circle cx="${c.head[0]}" cy="${c.head[1]}" r="16" fill="${skin}" stroke="${stroke}" stroke-width="2"/>

        <!-- Jambe avant / active -->
        ${limb(c.hip, c.kneeR, 15, colLegR)}
        ${limb(c.kneeR, c.footR, 12, colLegR)}
        ${joint(c.footR, 7, colLegR)}

        <!-- Bras avant / actif -->
        ${limb(c.shoulderR, c.elbowR, 12, colArmR)}
        ${limb(c.elbowR, c.handR, 11, colArmR)}
        ${joint(c.handR, 8.5, activeLimb === 'armR' ? accent : skin)}
      </g>
    `;
  }

  static getPalettes() {
    return {
      attacker: {
        body: '#0284C7',      // Bleu vif (Exécutant)
        limbFront: '#38BDF8', // Cyan clair
        limbBack: '#0369A1',  // Bleu profond
        accent: '#FF6B35',    // Orange impact (membre actif)
        skin: '#BAE6FD',      // Tête/poings clairs
        stroke: '#0F172A'
      },
      defender: {
        body: '#475569',      // Gris-ardoise (Adversaire)
        limbFront: '#64748B',
        limbBack: '#334155',
        accent: '#F43F5E',
        skin: '#CBD5E1',
        stroke: '#0F172A'
      }
    };
  }

  static wrapSVG(title, subtitle, badgeColor, content) {
    return `
      <svg viewBox="0 0 560 360" class="w-full h-full select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0B1120"/>
            <stop offset="100%" stop-color="#030712"/>
          </linearGradient>
          <radialGradient id="hitStar" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FF6B35" stop-opacity="0.95"/>
            <stop offset="60%" stop-color="#F43F5E" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#F43F5E" stop-opacity="0"/>
          </radialGradient>
          <marker id="arrowOrange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#FF6B35"/>
          </marker>
          <marker id="arrowGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00E676"/>
          </marker>
          <marker id="arrowCyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8"/>
          </marker>
        </defs>

        <!-- Fond & Tatami -->
        <rect width="560" height="360" fill="url(#bgGrad)"/>
        <rect x="0" y="295" width="560" height="65" fill="#0F172A"/>
        <line x1="0" y1="295" x2="560" y2="295" stroke="#334155" stroke-width="2"/>

        <!-- Légende des 2 Combattants -->
        <g transform="translate(365, 16)">
          <rect width="180" height="44" rx="8" fill="#0F172A" stroke="#1E293B"/>
          <circle cx="14" cy="15" r="5" fill="#38BDF8"/>
          <text x="25" y="18" fill="#E2E8F0" font-size="10" font-family="sans-serif" font-weight="bold">Bleu / Orange : Exécutant</text>
          <circle cx="14" cy="31" r="5" fill="#64748B"/>
          <text x="25" y="34" fill="#94A3B8" font-size="10" font-family="sans-serif">Gris : Adversaire</text>
        </g>

        <!-- Cartouche Titre -->
        <g transform="translate(16, 16)">
          <rect width="260" height="44" rx="8" fill="#0F172A" stroke="${badgeColor}" stroke-width="1.2"/>
          <text x="12" y="20" fill="${badgeColor}" font-size="11" font-family="monospace" font-weight="bold">${title}</text>
          <text x="12" y="35" fill="#94A3B8" font-size="10" font-family="sans-serif">${subtitle}</text>
        </g>

        ${content}
      </svg>
    `;
  }

  /**
   * Choisit automatiquement la scène humaine exacte en fonction du nom et de la famille
   */
  static render(family, tech) {
    const text = ((tech?.nom || '') + ' ' + (tech?.trad || '') + ' ' + (tech?.desc || '')).toLowerCase();

    if (family === 'defense_blocage') {
      if (text.includes('sprawl') || text.includes('takedown')) return this.sceneSprawl();
      if (text.includes('tibia') || text.includes('check') || text.includes('bang') || text.includes('low') || text.includes('gedan')) return this.sceneShinBlock();
      if (text.includes('bob') || text.includes('weave') || text.includes('slip') || text.includes('esquive') || text.includes('cocorinha') || text.includes('retrait')) return this.sceneBobWeave();
      return this.sceneHighGuard();
    }

    if (family === 'clinch_projection') {
      if (text.includes('double leg') || text.includes('single leg') || text.includes('takedown') || text.includes('crotch') || text.includes('ankle pick')) return this.sceneTakedown();
      if (text.includes('armbar') || text.includes('juji') || text.includes('kimura') || text.includes('americana') || text.includes('omoplata') || text.includes('kneebar') || text.includes('kolena') || text.includes('heel') || text.includes('akhilla') || text.includes('triangle') || text.includes('guillotine') || text.includes('mata') || text.includes('choke') || text.includes('garde') || text.includes('montee') || text.includes('dos') || text.includes('kesa')) return this.sceneGroundSubmission();
      if (text.includes('clinch') || text.includes('chap ko') || text.includes('underhook') || text.includes('pummeling')) return this.sceneClinchKnee();
      return this.sceneThrow();
    }

    // Frappes Fondamentales
    if (text.includes('genou') || text.includes('khao') || text.includes('coude') || text.includes('sok') || text.includes('empi') || text.includes('goung')) return this.sceneClinchKnee();
    if (text.includes('teep') || text.includes('mae-geri') || text.includes('chasse') || text.includes('ap chagi') || text.includes('yoko') || text.includes('yeop') || text.includes('oblique') || text.includes('stomp') || text.includes('ushiro') || text.includes('dwi')) return this.sceneFrontKick();
    if (text.includes('kick') || text.includes('geri') || text.includes('chagi') || text.includes('fouett') || text.includes('revers') || text.includes('tei ') || text.includes('meia-lua') || text.includes('armada') || text.includes('queixada') || text.includes('martelo')) return this.sceneRoundhouseKick();
    if (text.includes('upper') || text.includes('remontant')) return this.sceneUppercut();
    if (text.includes('hook') || text.includes('crochet') || text.includes('overhand') || text.includes('body shot') || text.includes('spinning') || text.includes('uraken') || text.includes('shuto')) return this.sceneHook();
    return this.sceneStraightPunch();
  }

  // 1. DIRECT (JAB / CROSS / TSUKI)
  static sceneStraightPunch() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [195, 118], neck: [190, 140],
      shoulderL: [175, 148], elbowL: [188, 178], handL: [212, 140],
      shoulderR: [200, 148], elbowR: [262, 138], handR: [322, 128],
      hip: [180, 210],
      kneeL: [145, 252], footL: [118, 290],
      kneeR: [215, 250], footR: [232, 290]
    };
    const B = {
      head: [358, 122], neck: [365, 145],
      shoulderL: [352, 152], elbowL: [330, 180], handL: [342, 145],
      shoulderR: [378, 152], elbowR: [362, 184], handR: [340, 152],
      hip: [375, 212],
      kneeL: [345, 252], footL: [332, 290],
      kneeR: [405, 252], footR: [422, 290]
    };
    return this.wrapSVG('FRAPPE DIRECTE LINÉAIRE', 'Poussée au sol → Rotation hanches → Impact mâchoire', '#00CED1', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'armR')}
      <circle cx="335" cy="126" r="24" fill="url(#hitStar)"/>
      <line x1="215" y1="110" x2="318" y2="110" stroke="#FF6B35" stroke-width="3" stroke-dasharray="6,4" marker-end="url(#arrowOrange)"/>
      <text x="225" y="102" fill="#FF6B35" font-size="11" font-family="sans-serif" font-weight="bold">Trajectoire directe</text>
      <text x="90" y="318" fill="#FFD700" font-size="11" font-family="sans-serif">1. Poussée pied arrière</text>
      <text x="235" y="318" fill="#38BDF8" font-size="11" font-family="sans-serif">2. Pivot du bassin</text>
      <text x="365" y="318" fill="#FF6B35" font-size="11" font-family="sans-serif">3. Impact menton</text>
    `);
  }

  // 2. CROCHET (HOOK / OVERHAND)
  static sceneHook() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [215, 122], neck: [210, 144],
      shoulderL: [195, 150], elbowL: [208, 180], handL: [232, 142],
      shoulderR: [222, 150], elbowR: [270, 134], handR: [315, 132],
      hip: [200, 212],
      kneeL: [168, 252], footL: [148, 290],
      kneeR: [232, 252], footR: [248, 290]
    };
    const B = {
      head: [345, 124], neck: [352, 146],
      shoulderL: [338, 152], elbowL: [322, 182], handL: [334, 148],
      shoulderR: [365, 152], elbowR: [350, 184], handR: [332, 154],
      hip: [360, 212],
      kneeL: [332, 252], footL: [320, 290],
      kneeR: [390, 252], footR: [406, 290]
    };
    return this.wrapSVG('FRAPPE CIRCULAIRE (CROCHET)', 'Coude fléchi à 90° • Rotation complète des épaules', '#FF6B35', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'armR')}
      <circle cx="328" cy="128" r="24" fill="url(#hitStar)"/>
      <path d="M 225 112 Q 280 82 325 116" fill="none" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="228" y="88" fill="#FF6B35" font-size="11" font-family="sans-serif" font-weight="bold">Arc circulaire horizontal</text>
      <text x="145" y="318" fill="#38BDF8" font-size="11" font-family="sans-serif">Pivot du pied avant + rotation du buste</text>
    `);
  }

  // 3. UPPERCUT
  static sceneUppercut() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [222, 134], neck: [216, 156],
      shoulderL: [202, 162], elbowL: [215, 190], handL: [235, 152],
      shoulderR: [230, 162], elbowR: [272, 198], handR: [312, 142],
      hip: [206, 222],
      kneeL: [175, 258], footL: [158, 290],
      kneeR: [238, 258], footR: [255, 290]
    };
    const B = {
      head: [335, 118], neck: [345, 142],
      shoulderL: [332, 150], elbowL: [315, 178], handL: [325, 145],
      shoulderR: [358, 150], elbowR: [345, 180], handR: [328, 152],
      hip: [354, 212],
      kneeL: [328, 252], footL: [316, 290],
      kneeR: [384, 252], footR: [400, 290]
    };
    return this.wrapSVG('UPPERCUT (COUP REMONTANT)', 'Impulsion des jambes • Trajectoire verticale sous la garde', '#FF6B35', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'armR')}
      <circle cx="322" cy="134" r="22" fill="url(#hitStar)"/>
      <path d="M 275 215 Q 305 190 315 148" fill="none" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="275" y="232" fill="#FF6B35" font-size="11" font-family="sans-serif" font-weight="bold">Remontée verticale</text>
      <text x="150" y="318" fill="#38BDF8" font-size="11" font-family="sans-serif">Flexion des genoux puis poussée vers le haut</text>
    `);
  }

  // 4. COUP DE PIED CIRCULAIRE (LOW / MIDDLE / HIGH KICK / MAWASHI / FOUETTÉ)
  static sceneRoundhouseKick() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [152, 128], neck: [165, 148],
      shoulderL: [155, 154], elbowL: [122, 185], handL: [108, 215],
      shoulderR: [182, 154], elbowR: [204, 175], handR: [195, 145],
      hip: [195, 205],
      kneeL: [190, 248], footL: [188, 290],
      kneeR: [262, 188], footR: [338, 172]
    };
    const B = {
      head: [365, 122], neck: [368, 145],
      shoulderL: [355, 152], elbowL: [336, 182], handL: [345, 148],
      shoulderR: [382, 152], elbowR: [368, 184], handR: [348, 155],
      hip: [368, 212],
      kneeL: [342, 252], footL: [330, 290],
      kneeR: [395, 252], footR: [410, 290]
    };
    return this.wrapSVG('COUP DE PIED CIRCULAIRE', 'Pivot du pied d’appui • Fouetté des hanches & impact tibia/pied', '#00CED1', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'legR')}
      <circle cx="345" cy="172" r="26" fill="url(#hitStar)"/>
      <path d="M 245 245 Q 305 230 340 185" fill="none" stroke="#FF6B35" stroke-width="3.5" stroke-dasharray="6,3" marker-end="url(#arrowOrange)"/>
      <text x="135" y="318" fill="#FFD700" font-size="11" font-family="sans-serif">1. Pivot pied d’appui</text>
      <text x="275" y="318" fill="#FF6B35" font-size="11" font-family="sans-serif">2. Fouetté tibia / coup de pied</text>
    `);
  }

  // 5. COUP DE PIED FRONTAL / LATÉRAL (TEEP / MAE-GERI / CHASSÉ / YOKO-GERI)
  static sceneFrontKick() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [158, 122], neck: [168, 144],
      shoulderL: [156, 152], elbowL: [145, 182], handL: [172, 155],
      shoulderR: [182, 152], elbowR: [198, 178], handR: [192, 142],
      hip: [186, 206],
      kneeL: [176, 248], footL: [170, 290],
      kneeR: [258, 192], footR: [338, 182]
    };
    const B = {
      head: [382, 126], neck: [380, 148],
      shoulderL: [368, 154], elbowL: [350, 184], handL: [358, 150],
      shoulderR: [394, 154], elbowR: [380, 186], handR: [362, 158],
      hip: [374, 214],
      kneeL: [352, 254], footL: [342, 290],
      kneeR: [404, 254], footR: [420, 290]
    };
    return this.wrapSVG('COUP DE PIED DIRECT (TEEP / CHASSÉ)', 'Montée de genou → Poussée en piston dans le buste', '#00CED1', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'legR')}
      <circle cx="348" cy="182" r="22" fill="url(#hitStar)"/>
      <line x1="225" y1="168" x2="338" y2="168" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="230" y="158" fill="#FF6B35" font-size="11" font-family="sans-serif" font-weight="bold">Poussée linéaire d’arrêt</text>
      <text x="145" y="318" fill="#38BDF8" font-size="11" font-family="sans-serif">Extension de la hanche vers l’avant pour stopper l’adversaire</text>
    `);
  }

  // 6. CLINCH & GENOU / COUDE (MUAY-THAÏ / CORPS-À-CORPS)
  static sceneClinchKnee() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [215, 118], neck: [218, 140],
      shoulderL: [208, 148], elbowL: [248, 142], handL: [298, 134],
      shoulderR: [232, 148], elbowR: [262, 146], handR: [302, 138],
      hip: [222, 206],
      kneeL: [212, 248], footL: [205, 290],
      kneeR: [288, 198], footR: [258, 244]
    };
    const B = {
      head: [315, 140], neck: [326, 158],
      shoulderL: [320, 164], elbowL: [295, 192], handL: [275, 175],
      shoulderR: [344, 164], elbowR: [332, 196], handR: [305, 185],
      hip: [344, 214],
      kneeL: [328, 254], footL: [320, 290],
      kneeR: [368, 254], footR: [382, 290]
    };
    return this.wrapSVG('CORPS-À-CORPS (CLINCH, GENOU / COUDE)', 'Contrôle de la nuque • Percussion courte ascendante', '#FF6B35', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'legR')}
      <circle cx="298" cy="195" r="22" fill="url(#hitStar)"/>
      <line x1="255" y1="245" x2="292" y2="202" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="275" y="118" fill="#FFD700" font-size="11" font-family="sans-serif" font-weight="bold">Saisie nuque</text>
      <text x="155" y="318" fill="#FF6B35" font-size="11" font-family="sans-serif">Traction de la tête vers le bas + montée du genou / coude</text>
    `);
  }

  // 7. PROJECTION (SEOI-NAGE / O-GOSHI / FAUCHAGE)
  static sceneThrow() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [230, 158], neck: [236, 178],
      shoulderL: [224, 184], elbowL: [204, 194], handL: [215, 168],
      shoulderR: [248, 184], elbowR: [232, 162], handR: [255, 150],
      hip: [250, 224],
      kneeL: [224, 258], footL: [215, 290],
      kneeR: [264, 258], footR: [275, 290]
    };
    const B = {
      head: [208, 118], neck: [228, 128],
      shoulderL: [225, 132], elbowL: [212, 158], handL: [215, 168],
      shoulderR: [248, 134], elbowR: [255, 150], handR: [245, 165],
      hip: [285, 152],
      kneeL: [328, 168], footL: [365, 190],
      kneeR: [338, 148], footR: [380, 162]
    };
    return this.wrapSVG('PROJECTION PAR BASCULE (NAGE-WAZA)', 'Abaissement sous le centre de gravité • Renversement', '#FFD700', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'armR')}
      <path d="M 355 135 Q 250 65 135 195" fill="none" stroke="#FF6B35" stroke-width="3.5" stroke-dasharray="6,4" marker-end="url(#arrowOrange)"/>
      <text x="175" y="92" fill="#FF6B35" font-size="11" font-family="sans-serif" font-weight="bold">Trajectoire de projection</text>
      <text x="140" y="318" fill="#FFD700" font-size="11" font-family="sans-serif">Fléchir les jambes sous les hanches adverses puis basculer</text>
    `);
  }

  // 8. AMENÉE AU SOL (DOUBLE LEG / SINGLE LEG TAKEDOWN)
  static sceneTakedown() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [262, 198], neck: [248, 212],
      shoulderL: [244, 216], elbowL: [295, 232], handL: [338, 240],
      shoulderR: [262, 216], elbowR: [305, 238], handR: [345, 245],
      hip: [195, 240],
      kneeL: [228, 286], footL: [185, 288],
      kneeR: [155, 270], footR: [125, 290]
    };
    const B = {
      head: [350, 118], neck: [350, 140],
      shoulderL: [336, 148], elbowL: [315, 178], handL: [300, 195],
      shoulderR: [364, 148], elbowR: [380, 180], handR: [365, 200],
      hip: [342, 208],
      kneeL: [332, 250], footL: [322, 290],
      kneeR: [362, 250], footR: [374, 290]
    };
    return this.wrapSVG('AMENÉE AU SOL (DOUBLE / SINGLE LEG)', 'Changement de niveau • Épaule aux hanches & saisie jambes', '#00CED1', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'armR')}
      <line x1="255" y1="180" x2="345" y2="180" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="242" y="170" fill="#FF6B35" font-size="11" font-family="sans-serif" font-weight="bold">Poussée d’épaule</text>
      <text x="145" y="318" fill="#38BDF8" font-size="11" font-family="sans-serif">Genou avant au sol + traction des genoux adverses vers soi</text>
    `);
  }

  // 9. SOUMISSION AU SOL (ARMBAR / CLÉ ARTICULAIRE / ÉTRANGLEMENT)
  static sceneGroundSubmission() {
    const { attacker, defender } = this.getPalettes();
    const A = {
      head: [132, 272], neck: [152, 270],
      shoulderL: [158, 265], elbowL: [205, 250], handL: [245, 232],
      shoulderR: [162, 276], elbowR: [208, 260], handR: [252, 236],
      hip: [232, 266],
      kneeL: [272, 222], footL: [312, 278],
      kneeR: [298, 218], footR: [348, 278]
    };
    const B = {
      head: [348, 272], neck: [330, 268],
      shoulderL: [320, 262], elbowL: [282, 245], handL: [248, 234],
      shoulderR: [324, 276], elbowR: [345, 255], handR: [365, 245],
      hip: [398, 276],
      kneeL: [435, 248], footL: [472, 286],
      kneeR: [448, 262], footR: [490, 288]
    };
    return this.wrapSVG('SOUMISSION & CONTRÔLE AU SOL', 'Verrouillage du membre • Levier de hanches (Armbar / Clé)', '#F43F5E', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'armR')}
      <circle cx="275" cy="242" r="18" fill="url(#hitStar)"/>
      <line x1="232" y1="255" x2="232" y2="205" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="175" y="198" fill="#FF6B35" font-size="11" font-family="sans-serif" font-weight="bold">Pontage des hanches ↑</text>
      <text x="135" y="318" fill="#38BDF8" font-size="11" font-family="sans-serif">Genoux serrés + traction du poignet vers la poitrine</text>
    `);
  }

  // 10. DÉFENSE — BLOCAGE TIBIAL (CHECK)
  static sceneShinBlock() {
    const { attacker, defender } = this.getPalettes();
    const B = {
      head: [148, 126], neck: [160, 148],
      shoulderL: [148, 154], elbowL: [120, 184], handL: [108, 212],
      shoulderR: [176, 154], elbowR: [192, 178], handR: [185, 148],
      hip: [188, 208],
      kneeL: [182, 250], footL: [178, 290],
      kneeR: [248, 215], footR: [312, 224]
    };
    const A = {
      head: [360, 120], neck: [360, 142],
      shoulderL: [346, 150], elbowL: [332, 180], handL: [342, 146],
      shoulderR: [374, 150], elbowR: [358, 182], handR: [346, 152],
      hip: [362, 208],
      kneeL: [372, 250], footL: [378, 290],
      kneeR: [322, 192], footR: [316, 245]
    };
    return this.wrapSVG('BLOCAGE TIBIAL (SHIN CHECK)', 'Montée du tibia à 45° pour bloquer le Low Kick adverse', '#00E676', `
      ${this.drawFighter(B, defender, 'legR')}
      ${this.drawFighter(A, attacker, 'legR')}
      <circle cx="316" cy="224" r="20" fill="url(#hitStar)"/>
      <line x1="322" y1="252" x2="322" y2="202" stroke="#00E676" stroke-width="3.5" marker-end="url(#arrowGreen)"/>
      <text x="275" y="175" fill="#00E676" font-size="11" font-family="sans-serif" font-weight="bold">Bouclier Tibial</text>
      <text x="145" y="318" fill="#00E676" font-size="11" font-family="sans-serif">Coude connecté au genou + tibia orienté vers la frappe</text>
    `);
  }

  // 11. DÉFENSE — ESQUIVE ROTATIVE (BOB & WEAVE / SLIP)
  static sceneBobWeave() {
    const { attacker, defender } = this.getPalettes();
    const B = {
      head: [175, 122], neck: [180, 144],
      shoulderL: [165, 150], elbowL: [175, 180], handL: [195, 148],
      shoulderR: [195, 150], elbowR: [255, 138], handR: [325, 132],
      hip: [180, 210],
      kneeL: [148, 250], footL: [128, 290],
      kneeR: [212, 250], footR: [228, 290]
    };
    const A = {
      head: [340, 168], neck: [348, 188],
      shoulderL: [336, 192], elbowL: [322, 216], handL: [332, 182],
      shoulderR: [362, 192], elbowR: [348, 220], handR: [338, 186],
      hip: [362, 232],
      kneeL: [332, 264], footL: [322, 290],
      kneeR: [392, 264], footR: [408, 290]
    };
    return this.wrapSVG('ESQUIVE ROTATIVE (BOB & WEAVE)', 'Flexion des jambes pour passer SOUS la frappe adverse', '#00E676', `
      ${this.drawFighter(B, defender, 'armR')}
      ${this.drawFighter(A, attacker)}
      <line x1="255" y1="122" x2="365" y2="122" stroke="#F43F5E" stroke-width="3" stroke-dasharray="6,4"/>
      <text x="260" y="114" fill="#F43F5E" font-size="10" font-family="sans-serif">Frappe adverse dans le vide</text>
      <path d="M 385 152 Q 350 205 315 162" fill="none" stroke="#00E676" stroke-width="3.5" marker-end="url(#arrowGreen)"/>
      <text x="155" y="318" fill="#00E676" font-size="11" font-family="sans-serif">Garder les mains hautes et charger la riposte en sortie</text>
    `);
  }

  // 12. DÉFENSE — GARDE HAUTE / PARADE (HIGH GUARD / PARRY)
  static sceneHighGuard() {
    const { attacker, defender } = this.getPalettes();
    const B = {
      head: [180, 122], neck: [185, 144],
      shoulderL: [170, 150], elbowL: [180, 180], handL: [198, 148],
      shoulderR: [198, 150], elbowR: [255, 138], handR: [315, 132],
      hip: [182, 210],
      kneeL: [152, 250], footL: [132, 290],
      kneeR: [215, 250], footR: [232, 290]
    };
    const A = {
      head: [352, 124], neck: [358, 146],
      shoulderL: [344, 152], elbowL: [324, 178], handL: [330, 126],
      shoulderR: [370, 152], elbowR: [342, 182], handR: [334, 128],
      hip: [362, 212],
      kneeL: [334, 252], footL: [322, 290],
      kneeR: [392, 252], footR: [408, 290]
    };
    return this.wrapSVG('GARDE HAUTE & PARADE (SHELL)', 'Avant-bras verticaux verrouillés devant le visage', '#00E676', `
      ${this.drawFighter(B, defender, 'armR')}
      ${this.drawFighter(A, attacker, 'armR')}
      <circle cx="326" cy="130" r="20" fill="url(#hitStar)"/>
      <text x="355" y="112" fill="#00E676" font-size="11" font-family="sans-serif" font-weight="bold">Coquille étanche</text>
      <text x="150" y="318" fill="#00E676" font-size="11" font-family="sans-serif">Menton rentré, coudes serrés pour protéger côtes et visage</text>
    `);
  }

  // 13. DÉFENSE — SPRAWL (ANTI-TAKEDOWN)
  static sceneSprawl() {
    const { attacker, defender } = this.getPalettes();
    const B = {
      head: [282, 224], neck: [264, 232],
      shoulderL: [260, 236], elbowL: [298, 256], handL: [325, 265],
      shoulderR: [275, 238], elbowR: [305, 262], handR: [332, 270],
      hip: [210, 252],
      kneeL: [232, 286], footL: [188, 288],
      kneeR: [172, 276], footR: [142, 288]
    };
    const A = {
      head: [310, 178], neck: [322, 194],
      shoulderL: [314, 198], elbowL: [288, 215], handL: [275, 224],
      shoulderR: [335, 200], elbowR: [315, 224], handR: [295, 236],
      hip: [375, 238],
      kneeL: [432, 268], footL: [485, 288],
      kneeR: [445, 276], footR: [502, 288]
    };
    return this.wrapSVG('SPRAWL DÉFENSIF (ANTI-TAKEDOWN)', 'Rejet explosif des hanches en arrière + poids sur la nuque', '#00E676', `
      ${this.drawFighter(B, defender)}
      ${this.drawFighter(A, attacker, 'legR')}
      <line x1="370" y1="210" x2="465" y2="255" stroke="#00E676" stroke-width="3.5" marker-end="url(#arrowGreen)"/>
      <text x="382" y="205" fill="#00E676" font-size="11" font-family="sans-serif" font-weight="bold">Jambes rejetées loin</text>
      <text x="145" y="318" fill="#00E676" font-size="11" font-family="sans-serif">Écraser la posture de l’attaquant avec le poids du torse</text>
    `);
  }
}
