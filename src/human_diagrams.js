/**
 * Moteur de Schémas Humains Anatomiques HD — Édition Hologramme 3D Néon / Wireframe
 * - Routage STRICT basé sur (disciplineId, nom, trad) — JAMAIS sur des mots ambigus de la description.
 * - Rendu holographique Fresnel (contour lumineux cyan/or, maillage wireframe anatomique interne,
 *   short de combat à ceinture striée, gants à manchette, et plateforme de projection holographique au sol).
 */

export class HumanDiagramRenderer {
  /**
   * Génère un membre anatomique holographique fuselé (volume translucide + maillage wireframe + rim-light néon)
   */
  static taperedLimb(p1, p2, r1, r2, bulge, pal, isActive = false, isBack = false) {
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    const a1x = p1[0] + nx * r1, a1y = p1[1] + ny * r1;
    const b1x = p1[0] - nx * r1, b1y = p1[1] - ny * r1;
    const a2x = p2[0] + nx * r2, a2y = p2[1] + ny * r2;
    const b2x = p2[0] - nx * r2, b2y = p2[1] - ny * r2;

    const mx = p1[0] + dx * 0.36;
    const my = p1[1] + dy * 0.36;
    const midR = (r1 + r2) * 0.52 + bulge;
    const caX = mx + nx * midR, caY = my + ny * midR;
    const cbX = mx - nx * (midR * 0.88), cbY = my - ny * (midR * 0.88);

    const d = `M ${a1x.toFixed(1)} ${a1y.toFixed(1)} ` +
      `Q ${caX.toFixed(1)} ${caY.toFixed(1)} ${a2x.toFixed(1)} ${a2y.toFixed(1)} ` +
      `A ${r2} ${r2} 0 0 1 ${b2x.toFixed(1)} ${b2y.toFixed(1)} ` +
      `Q ${cbX.toFixed(1)} ${cbY.toFixed(1)} ${b1x.toFixed(1)} ${b1y.toFixed(1)} ` +
      `A ${r1} ${r1} 0 0 1 ${a1x.toFixed(1)} ${a1y.toFixed(1)} Z`;

    // Ligne anatomique interne (fibre musculaire / arête centrale holographique)
    const ix1 = p1[0] + dx * 0.16, iy1 = p1[1] + dy * 0.16;
    const ix2 = p1[0] + dx * 0.82, iy2 = p1[1] + dy * 0.82;

    const fillBase = isActive ? pal.activeFill : (isBack ? pal.backFill : pal.bodyFill);
    const meshUrl = isActive ? 'url(#holoMeshOrange)' : pal.meshUrl;
    const rim = isActive ? pal.activeRim : (isBack ? pal.backRim : pal.rim);
    const core = isActive ? '#FEF08A' : pal.rimCore;
    const glow = isActive ? 'url(#holoGlowOrange)' : pal.glowFilter;

    return `
      <g opacity="${isBack ? '0.74' : '1'}">
        <!-- Volume translucide interne -->
        <path d="${d}" fill="${fillBase}"/>
        <!-- Maillage fil de fer (wireframe) -->
        <path d="${d}" fill="${meshUrl}"/>
        <!-- Contour Fresnel néon externe -->
        <path d="${d}" fill="none" stroke="${rim}" stroke-width="${isActive ? '2.2' : '1.7'}" stroke-linejoin="round" filter="${glow}"/>
        <!-- Fin liseré brillant interne (rim-light) -->
        <path d="${d}" fill="none" stroke="${core}" stroke-width="0.7" stroke-opacity="${isActive ? '0.9' : '0.65'}"/>
        <!-- Ligne de galbe musculaire -->
        <line x1="${ix1.toFixed(1)}" y1="${iy1.toFixed(1)}" x2="${ix2.toFixed(1)}" y2="${iy2.toFixed(1)}"
              stroke="${core}" stroke-width="0.75" stroke-opacity="0.32" stroke-dasharray="3,2"/>
      </g>
    `;
  }

  /**
   * Dessine un combattant holographique 3D (facing: 1 = droite, -1 = gauche)
   */
  static drawFighter(c, palette, activeLimb = null, facing = 1) {
    const f = facing;
    const { bodyFill, meshUrl, rim, rimCore, glowFilter, activeFill, activeRim } = palette;

    // Pied anatomique holographique (pied nu / chausson profilé)
    const foot = (p, isAct, isBack) => {
      const x = p[0], y = p[1];
      const d = `M ${(x - f * 4.5).toFixed(1)} ${(y - 4).toFixed(1)} ` +
        `L ${(x + f * 4.5).toFixed(1)} ${(y - 4.5).toFixed(1)} ` +
        `Q ${(x + f * 14).toFixed(1)} ${(y - 1.5).toFixed(1)} ${(x + f * 18.5).toFixed(1)} ${(y + 3).toFixed(1)} ` +
        `Q ${(x + f * 16).toFixed(1)} ${(y + 5.8).toFixed(1)} ${(x + f * 8).toFixed(1)} ${(y + 5.2).toFixed(1)} ` +
        `L ${(x - f * 5.5).toFixed(1)} ${(y + 5).toFixed(1)} ` +
        `Q ${(x - f * 7.5).toFixed(1)} ${(y + 1).toFixed(1)} ${(x - f * 4.5).toFixed(1)} ${(y - 4).toFixed(1)} Z`;
      const strokeCol = isAct ? activeRim : rim;
      const fillCol = isAct ? activeFill : bodyFill;
      return `
        <g opacity="${isBack ? '0.75' : '1'}">
          <path d="${d}" fill="${fillCol}"/>
          <path d="${d}" fill="${isAct ? 'url(#holoMeshOrange)' : meshUrl}"/>
          <path d="${d}" fill="none" stroke="${strokeCol}" stroke-width="1.5" filter="${isAct ? 'url(#holoGlowOrange)' : glowFilter}"/>
        </g>
      `;
    };

    // Gant de combat holographique avec manchette striée (comme la photo de référence)
    const hand = (p, elbow, isAct, isBack) => {
      const dx = p[0] - elbow[0];
      const dy = p[1] - elbow[1];
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      const fillCol = isAct ? activeFill : bodyFill;
      const mUrl = isAct ? 'url(#holoMeshOrange)' : meshUrl;
      const strokeCol = isAct ? activeRim : rim;
      const coreCol = isAct ? '#FEF08A' : rimCore;
      const gFilter = isAct ? 'url(#holoGlowOrange)' : glowFilter;

      return `
        <g transform="translate(${p[0]}, ${p[1]}) rotate(${angle.toFixed(1)})" opacity="${isBack ? '0.78' : '1'}">
          <!-- Manchette poignet striée -->
          <rect x="-8" y="-5.5" width="7" height="11" rx="2" fill="${fillCol}" stroke="${strokeCol}" stroke-width="1.3"/>
          <line x1="-5.5" y1="-5" x2="-5.5" y2="5" stroke="${coreCol}" stroke-width="0.8" stroke-opacity="0.7"/>
          <line x1="-3" y1="-5" x2="-3" y2="5" stroke="${coreCol}" stroke-width="0.8" stroke-opacity="0.7"/>
          <!-- Corps arrondi du gant -->
          <path d="M -1.5 -7 C 4.5 -9.5 13 -7.5 13.5 0 C 13 8 4.5 9.5 -1.5 7 Z" fill="${fillCol}"/>
          <path d="M -1.5 -7 C 4.5 -9.5 13 -7.5 13.5 0 C 13 8 4.5 9.5 -1.5 7 Z" fill="${mUrl}"/>
          <path d="M -1.5 -7 C 4.5 -9.5 13 -7.5 13.5 0 C 13 8 4.5 9.5 -1.5 7 Z" fill="none" stroke="${strokeCol}" stroke-width="1.8" filter="${gFilter}"/>
          <!-- Pouce galbé -->
          <path d="M 1 4.5 C 4.5 9 9.5 8 9 4.5" fill="${fillCol}" stroke="${strokeCol}" stroke-width="1.4"/>
          <!-- Reflet Fresnel sur la tête du gant -->
          <ellipse cx="6" cy="-3" rx="4" ry="1.8" fill="${coreCol}" fill-opacity="0.35"/>
        </g>
      `;
    };

    // Torse athlétique holographique en V + Short de combat à ceinture striée
    const sLx = c.shoulderL[0], sLy = c.shoulderL[1];
    const sRx = c.shoulderR[0], sRy = c.shoulderR[1];
    const hx = c.hip[0], hy = c.hip[1];
    const midSx = (sLx + sRx) / 2, midSy = (sLy + sRy) / 2;

    const torsoPath =
      `M ${(sLx - 5).toFixed(1)} ${(sLy - 2).toFixed(1)} ` +
      `Q ${midSx.toFixed(1)} ${(midSy - 9).toFixed(1)} ${(sRx + 5).toFixed(1)} ${(sRy - 2).toFixed(1)} ` +
      `C ${(sRx + 7).toFixed(1)} ${((sRy + hy) * 0.45).toFixed(1)} ${(hx + 14).toFixed(1)} ${(hy - 13).toFixed(1)} ${(hx + 12).toFixed(1)} ${(hy - 2).toFixed(1)} ` +
      `L ${(hx - 12).toFixed(1)} ${(hy - 2).toFixed(1)} ` +
      `C ${(hx - 14).toFixed(1)} ${(hy - 13).toFixed(1)} ${(sLx - 7).toFixed(1)} ${((sLy + hy) * 0.45).toFixed(1)} ${(sLx - 5).toFixed(1)} ${(sLy - 2).toFixed(1)} Z`;

    // Short de combat (ceinture élastique large + bas évasé vers les cuisses)
    const shortsPath =
      `M ${(hx - 13).toFixed(1)} ${(hy - 6).toFixed(1)} ` +
      `L ${(hx + 13).toFixed(1)} ${(hy - 6).toFixed(1)} ` +
      `L ${(hx + 17).toFixed(1)} ${(hy + 17).toFixed(1)} ` +
      `Q ${(hx + 7).toFixed(1)} ${(hy + 20).toFixed(1)} ${hx.toFixed(1)} ${(hy + 14).toFixed(1)} ` +
      `Q ${(hx - 7).toFixed(1)} ${(hy + 20).toFixed(1)} ${(hx - 17).toFixed(1)} ${(hy + 17).toFixed(1)} Z`;

    // Tête holographique pure & lisse (profil anatomique sans traits caricaturaux, identique à la référence)
    const hX = c.head[0], hY = c.head[1];
    const headHolo = `
      <g transform="translate(${hX}, ${hY}) scale(${f}, 1)">
        <path d="M -11 -4 C -12 -15 -3 -18 5 -17 C 12 -15 15 -8 14 -1 C 14 2.5 15 4.5 13.5 6.5 C 12 8.5 11.5 13 6.5 14.5 C 1.5 15.5 -4.5 13.5 -8 9.5 C -10.5 6.5 -11 1.5 -11 -4 Z"
              fill="${bodyFill}"/>
        <path d="M -11 -4 C -12 -15 -3 -18 5 -17 C 12 -15 15 -8 14 -1 C 14 2.5 15 4.5 13.5 6.5 C 12 8.5 11.5 13 6.5 14.5 C 1.5 15.5 -4.5 13.5 -8 9.5 C -10.5 6.5 -11 1.5 -11 -4 Z"
              fill="${meshUrl}"/>
        <!-- Contour Fresnel lumineux -->
        <path d="M -11 -4 C -12 -15 -3 -18 5 -17 C 12 -15 15 -8 14 -1 C 14 2.5 15 4.5 13.5 6.5 C 12 8.5 11.5 13 6.5 14.5 C 1.5 15.5 -4.5 13.5 -8 9.5 C -10.5 6.5 -11 1.5 -11 -4 Z"
              fill="none" stroke="${rim}" stroke-width="1.9" filter="${glowFilter}"/>
        <!-- Liseré interne brillant crânien -->
        <path d="M -8 -12 Q 2 -16 11 -10" fill="none" stroke="${rimCore}" stroke-width="1.1" stroke-opacity="0.85" stroke-linecap="round"/>
      </g>
    `;

    // Rotule / articulation lumineuse discrète
    const jointHolo = (pt, r, isAct) =>
      `<circle cx="${pt[0]}" cy="${pt[1]}" r="${r}" fill="none" stroke="${isAct ? activeRim : rimCore}" stroke-width="1" stroke-opacity="0.55"/>`;

    return `
      <g>
        <!-- Jambe arrière (cuisse + mollet + pied) -->
        ${this.taperedLimb(c.hip, c.kneeL, 10.5, 6.4, 3.0, palette, activeLimb === 'legL', true)}
        ${this.taperedLimb(c.kneeL, c.footL, 6.4, 3.8, 2.6, palette, activeLimb === 'legL', true)}
        ${foot(c.footL, activeLimb === 'legL', true)}

        <!-- Bras arrière -->
        ${this.taperedLimb(c.shoulderL, c.elbowL, 7.2, 4.9, 1.9, palette, activeLimb === 'armL', true)}
        ${this.taperedLimb(c.elbowL, c.handL, 5.4, 3.7, 1.6, palette, activeLimb === 'armL', true)}
        ${hand(c.handL, c.elbowL, activeLimb === 'armL', true)}

        <!-- Cou holographique -->
        ${this.taperedLimb(c.neck, c.head, 5.6, 4.6, 0.5, palette, false, false)}

        <!-- Torse athlétique holographique -->
        <path d="${torsoPath}" fill="${bodyFill}"/>
        <path d="${torsoPath}" fill="${meshUrl}"/>
        <path d="${torsoPath}" fill="none" stroke="${rim}" stroke-width="1.9" stroke-linejoin="round" filter="${glowFilter}"/>
        <!-- Lignes anatomiques internes (pectoraux + ligne abdominale) -->
        <path d="M ${(midSx - 9).toFixed(1)} ${(midSy + 10).toFixed(1)} Q ${midSx.toFixed(1)} ${(midSy + 14).toFixed(1)} ${(midSx + 9).toFixed(1)} ${(midSy + 10).toFixed(1)}"
              fill="none" stroke="${rimCore}" stroke-width="0.9" stroke-opacity="0.5"/>
        <line x1="${midSx.toFixed(1)}" y1="${(midSy + 12).toFixed(1)}" x2="${hx.toFixed(1)}" y2="${(hy - 8).toFixed(1)}"
              stroke="${rimCore}" stroke-width="0.8" stroke-opacity="0.4" stroke-dasharray="3,2"/>

        <!-- Deltoïdes galbés -->
        <circle cx="${sLx}" cy="${sLy}" r="7.2" fill="${bodyFill}" stroke="${rim}" stroke-width="1.4" opacity="0.85"/>
        <circle cx="${sRx}" cy="${sRy}" r="7.8" fill="${bodyFill}" stroke="${rim}" stroke-width="1.6" filter="${glowFilter}"/>

        <!-- Tête holographique -->
        ${headHolo}

        <!-- Jambe avant / active -->
        ${this.taperedLimb(c.hip, c.kneeR, 11, 6.8, 3.2, palette, activeLimb === 'legR', false)}
        ${this.taperedLimb(c.kneeR, c.footR, 6.8, 4.0, 2.8, palette, activeLimb === 'legR', false)}
        ${jointHolo(c.kneeR, 5, activeLimb === 'legR')}
        ${foot(c.footR, activeLimb === 'legR', false)}

        <!-- Short de combat holographique à ceinture striée -->
        <path d="${shortsPath}" fill="${bodyFill}"/>
        <path d="${shortsPath}" fill="${meshUrl}"/>
        <path d="${shortsPath}" fill="none" stroke="${rim}" stroke-width="1.6" stroke-linejoin="round" filter="${glowFilter}"/>
        <!-- Ceinture élastique striée du short -->
        <rect x="${(hx - 13.5).toFixed(1)}" y="${(hy - 8).toFixed(1)}" width="27" height="7" rx="2"
              fill="${bodyFill}" stroke="${rimCore}" stroke-width="1.2"/>
        <line x1="${(hx - 12).toFixed(1)}" y1="${(hy - 5.5).toFixed(1)}" x2="${(hx + 12).toFixed(1)}" y2="${(hy - 5.5).toFixed(1)}"
              stroke="${rimCore}" stroke-width="0.7" stroke-opacity="0.7"/>
        <line x1="${(hx - 12).toFixed(1)}" y1="${(hy - 3).toFixed(1)}" x2="${(hx + 12).toFixed(1)}" y2="${(hy - 3).toFixed(1)}"
              stroke="${rimCore}" stroke-width="0.7" stroke-opacity="0.7"/>

        <!-- Bras avant / actif -->
        ${this.taperedLimb(c.shoulderR, c.elbowR, 7.6, 5.2, 2.1, palette, activeLimb === 'armR', false)}
        ${this.taperedLimb(c.elbowR, c.handR, 5.6, 3.9, 1.8, palette, activeLimb === 'armR', false)}
        ${hand(c.handR, c.elbowR, activeLimb === 'armR', false)}
      </g>
    `;
  }

  static getPalettes() {
    return {
      attacker: {
        bodyFill: 'url(#holoCyanFill)',
        backFill: 'url(#holoCyanBack)',
        meshUrl: 'url(#holoMeshCyan)',
        rim: '#38BDF8',
        backRim: '#0EA5E9',
        rimCore: '#E0F2FE',
        glowFilter: 'url(#holoGlowCyan)',
        activeFill: 'url(#holoOrangeFill)',
        activeRim: '#FB923C'
      },
      defender: {
        bodyFill: 'url(#holoSteelFill)',
        backFill: 'url(#holoSteelBack)',
        meshUrl: 'url(#holoMeshSteel)',
        rim: '#94A3B8',
        backRim: '#64748B',
        rimCore: '#E2E8F0',
        glowFilter: 'url(#holoGlowSteel)',
        activeFill: 'url(#holoRoseFill)',
        activeRim: '#FB7185'
      }
    };
  }

  static wrapSVG(title, subtitle, badgeColor, content) {
    return `
      <svg viewBox="0 0 560 360" class="w-full h-full select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- Fond Noir Obsidienne Profond (style projection holographique) -->
          <radialGradient id="holoBg" cx="50%" cy="55%" r="65%">
            <stop offset="0%" stop-color="#0A192F"/>
            <stop offset="55%" stop-color="#050B16"/>
            <stop offset="100%" stop-color="#020409"/>
          </radialGradient>

          <!-- Remplissages Translucides Fresnel (Exécutant Cyan) -->
          <radialGradient id="holoCyanFill" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#0C4A6E" stop-opacity="0.35"/>
            <stop offset="68%" stop-color="#0284C7" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="#7DD3FC" stop-opacity="0.88"/>
          </radialGradient>
          <radialGradient id="holoCyanBack" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#082F49" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#0369A1" stop-opacity="0.72"/>
          </radialGradient>

          <!-- Membre Actif (Hologramme Orange / Or Incandescent) -->
          <radialGradient id="holoOrangeFill" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#7C2D12" stop-opacity="0.4"/>
            <stop offset="65%" stop-color="#EA580C" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#FDE047" stop-opacity="0.92"/>
          </radialGradient>

          <!-- Adversaire (Hologramme Acier Glacé) -->
          <radialGradient id="holoSteelFill" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#1E293B" stop-opacity="0.32"/>
            <stop offset="70%" stop-color="#475569" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#CBD5E1" stop-opacity="0.82"/>
          </radialGradient>
          <radialGradient id="holoSteelBack" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#0F172A" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#334155" stop-opacity="0.65"/>
          </radialGradient>
          <radialGradient id="holoRoseFill" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#881337" stop-opacity="0.38"/>
            <stop offset="70%" stop-color="#E11D48" stop-opacity="0.68"/>
            <stop offset="100%" stop-color="#FDA4AF" stop-opacity="0.9"/>
          </radialGradient>

          <!-- Maillage Wireframe 3D Holographique -->
          <pattern id="holoMeshCyan" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M 6 0 L 0 0 0 6" fill="none" stroke="#7DD3FC" stroke-width="0.55" stroke-opacity="0.34"/>
            <line x1="0" y1="3" x2="6" y2="3" stroke="#BAE6FD" stroke-width="0.35" stroke-opacity="0.22"/>
          </pattern>
          <pattern id="holoMeshOrange" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M 6 0 L 0 0 0 6" fill="none" stroke="#FEF08A" stroke-width="0.6" stroke-opacity="0.38"/>
          </pattern>
          <pattern id="holoMeshSteel" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M 6 0 L 0 0 0 6" fill="none" stroke="#CBD5E1" stroke-width="0.5" stroke-opacity="0.26"/>
          </pattern>

          <!-- Filtres Néon Glow Holographique -->
          <filter id="holoGlowCyan" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="2.6" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="holoGlowOrange" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.4" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="holoGlowSteel" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.0" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <!-- Halo de Projection du Socle Holographique -->
          <radialGradient id="platformGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.72"/>
            <stop offset="48%" stop-color="#0284C7" stop-opacity="0.35"/>
            <stop offset="82%" stop-color="#0369A1" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#020409" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="upBeam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
          </linearGradient>

          <!-- Onde d'impact -->
          <radialGradient id="hitStar" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FEF08A" stop-opacity="1"/>
            <stop offset="32%" stop-color="#FF6B35" stop-opacity="0.9"/>
            <stop offset="68%" stop-color="#F43F5E" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#F43F5E" stop-opacity="0"/>
          </radialGradient>

          <marker id="arrowOrange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 L 2.5 5 z" fill="#FB923C"/>
          </marker>
          <marker id="arrowGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 L 2.5 5 z" fill="#34D399"/>
          </marker>
        </defs>

        <!-- Fond Noir Profond -->
        <rect width="560" height="360" fill="url(#holoBg)"/>

        <!-- Faisceau ascendant subtil depuis la plateforme -->
        <polygon points="85,292 475,292 430,115 130,115" fill="url(#upBeam)" opacity="0.45"/>

        <!-- PLATEFORME DE PROJECTION HOLOGRAPHIQUE AU SOL (fidèle à la référence) -->
        <g transform="translate(280, 293)">
          <!-- Halo bleu diffus -->
          <ellipse cx="0" cy="2" rx="225" ry="22" fill="url(#platformGlow)"/>
          <!-- Anneau externe lumineux -->
          <ellipse cx="0" cy="0" rx="205" ry="15" fill="none" stroke="#7DD3FC" stroke-width="2.2" filter="url(#holoGlowCyan)"/>
          <ellipse cx="0" cy="0" rx="205" ry="15" fill="none" stroke="#E0F2FE" stroke-width="0.8"/>
          <!-- Anneau intermédiaire pointillé (graduations radar) -->
          <ellipse cx="0" cy="0" rx="172" ry="11.5" fill="none" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="10,7" opacity="0.85"/>
          <!-- Anneau interne -->
          <ellipse cx="0" cy="0" rx="122" ry="7.5" fill="none" stroke="#0EA5E9" stroke-width="1" stroke-dasharray="4,4" opacity="0.7"/>
          <!-- Cœur lumineux central -->
          <ellipse cx="0" cy="0" rx="58" ry="3.8" fill="#38BDF8" fill-opacity="0.28" stroke="#BAE6FD" stroke-width="0.9"/>
        </g>

        <!-- Cartouche Titre Glassmorphisme Holographique -->
        <g transform="translate(14, 12)">
          <rect width="338" height="46" rx="10" fill="rgba(5, 11, 22, 0.86)" stroke="rgba(56,189,248,0.32)" stroke-width="1"/>
          <rect x="0" y="6" width="4" height="34" rx="2" fill="${badgeColor}"/>
          <text x="14" y="21" fill="${badgeColor}" font-size="11.5" font-family="'Chakra Petch', monospace" font-weight="700" letter-spacing="0.6">${title}</text>
          <text x="14" y="36" fill="#CBD5E1" font-size="10" font-family="'Inter', sans-serif">${subtitle}</text>
        </g>

        <!-- Légende 2 Combattants Holographiques -->
        <g transform="translate(364, 12)">
          <rect width="182" height="46" rx="10" fill="rgba(5, 11, 22, 0.86)" stroke="rgba(56,189,248,0.28)" stroke-width="1"/>
          <circle cx="15" cy="16" r="4.8" fill="#0284C7" stroke="#7DD3FC" stroke-width="1.4"/>
          <circle cx="26" cy="16" r="4.2" fill="#EA580C" stroke="#FEF08A" stroke-width="1.2"/>
          <text x="37" y="19.5" fill="#E0F2FE" font-size="10" font-family="'Inter', sans-serif" font-weight="600">Exécutant (Action)</text>
          <circle cx="15" cy="32" r="4.8" fill="#334155" stroke="#CBD5E1" stroke-width="1.2"/>
          <text x="37" y="35.5" fill="#94A3B8" font-size="10" font-family="'Inter', sans-serif">Adversaire</text>
        </g>

        <!-- Bandeau inférieur cinétique -->
        <rect x="24" y="307" width="512" height="24" rx="12" fill="rgba(5, 11, 22, 0.84)" stroke="rgba(56,189,248,0.28)" stroke-width="1"/>

        ${content}
      </svg>
    `;
  }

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
      if (n.includes('jab') || n.includes('cross')) return 'straight_punch';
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
      return 'roundhouse_kick'; // Tei Chiang, Tei Khaa, Tei Karn Kor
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
      return 'side_step'; // Décalage, Débordement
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
      return 'straight_punch'; // Oi-Zuki, Gyaku-Zuki, Kizami-Zuki
    }

    // 5. TAEKWONDO
    if (disc === 'taekwondo') {
      if (n.includes('ap chagi') || n.includes('yeop chagi')) return 'front_kick';
      if (n.includes('dwi chagi') || n.includes('naeryeo')) return 'back_kick';
      return 'roundhouse_kick'; // Dollyo, Bandae Dollyo, Twimyo
    }

    // 6. WING CHUN
    if (disc === 'wing-chun') {
      if (n.includes('pak sao') || n.includes('tan sao') || n.includes('bong sao') || n.includes('fook sao') || n.includes('jum sao') || n.includes('chi sao')) return 'high_guard';
      return 'straight_punch'; // Lien Wan Kuen, Biue Jee, Muk Yan Jong, Yee Jee Kim Yeung Ma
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
      return 'arm_submission'; // Armbar, Kimura, Americana, Omoplata, RNC, Guillotine, Triangle, Ezekiel, D'Arce
    }

    // 9. JUDO
    if (disc === 'judo') {
      if (n.includes('kesa-gatame')) return 'ground_position';
      if (n.includes('juji-gatame') || n.includes('sankaku')) return 'arm_submission';
      return 'throw'; // Seoi-Nage, Tai-Otoshi, Kata-Guruma, O-Goshi, Harai-Goshi, Uchi-Mata, O-Soto-Gari, De-Ashi-Barai, Ko-Uchi-Gari
    }

    // 10. LUTTE OLYMPIQUE
    if (disc === 'lutte') {
      if (n.includes('sprawl')) return 'sprawl';
      if (n.includes('double leg') || n.includes('single leg') || n.includes('high crotch') || n.includes('ankle pick')) return 'takedown';
      if (n.includes('underhook') || n.includes('arm drag') || n.includes('duck')) return 'clinch';
      return 'throw'; // Suplex, Karelin Lift
    }

    // 11. SAMBO
    if (disc === 'sambo') {
      if (n.includes('kolena') || n.includes('akhilla') || n.includes('ikronozhnoy') || n.includes('uzel')) return 'leg_submission';
      return 'throw'; // Podkhvat, Brosok, Melnitsa
    }

    // 12. MMA
    if (disc === 'mma') {
      if (n.includes('calf kick')) return 'roundhouse_kick';
      if (n.includes('superman')) return 'straight_punch';
      if (n.includes('spinning')) return 'hook';
      if (n.includes('level change')) return 'takedown';
      if (n.includes('cage') || n.includes('pummeling')) return 'clinch';
      if (n.includes('submission')) return 'arm_submission';
      return 'ground_position'; // Ground and Pound
    }

    // 13. KRAV MAGA
    if (disc === 'krav-maga') {
      if (n.includes('groin') || n.includes('génitale') || n.includes('stomp')) return 'front_kick';
      if (n.includes('360')) return 'high_guard';
      if (n.includes('pistolet') || n.includes('étranglement')) return 'wrist_lock';
      return 'straight_punch'; // Eye Gouge / Palm Strike, Throat Strike
    }

    // 14. JEET KUNE DO
    if (disc === 'jeet-kune-do') {
      if (n.includes('side kick') || n.includes('oblique')) return 'front_kick';
      if (n.includes('pak sao')) return 'high_guard';
      return 'straight_punch'; // Stop Hit, Straight Lead
    }

    // 15. CAPOEIRA
    if (disc === 'capoeira') {
      if (n.includes('ginga') || n.includes('cocorinha') || n.includes('esquiva') || n.includes('aú')) return 'bob_weave';
      if (n.includes('rasteira')) return 'throw';
      return 'roundhouse_kick'; // Meia-Lua, Armada, Queixada, Martelo
    }

    // 16. AÏKIDO
    if (disc === 'aikido') {
      if (n.includes('ikkyo') || n.includes('nikyo') || n.includes('sankyo') || n.includes('kote-gaeshi')) return 'wrist_lock';
      return 'throw'; // Shiho-Nage, Irimi-Nage
    }

    if (nt.includes('kick')) return 'roundhouse_kick';
    return 'straight_punch';
  }

  static render(family, tech, disciplineId = '') {
    const key = this.selectSceneKey(disciplineId, family, tech);
    const label = (tech?.nom || 'Technique').slice(0, 40).toUpperCase();

    switch (key) {
      case 'lead_straight': return this.sceneLeadStraight(label);
      case 'straight_punch': return this.sceneStraightPunch(label);
      case 'hook': return this.sceneHook(label);
      case 'uppercut': return this.sceneUppercut(label);
      case 'roundhouse_kick': return this.sceneRoundhouseKick(label);
      case 'front_kick': return this.sceneFrontKick(label);
      case 'back_kick': return this.sceneBackKick(label);
      case 'low_foot_sweep': return this.sceneLowFootSweep(label);
      case 'side_step': return this.sceneSideStep(label);
      case 'elbow': return this.sceneElbowStrike(label);
      case 'knee': return this.sceneKneeStrike(label);
      case 'clinch': return this.sceneClinch(label);
      case 'throw': return this.sceneThrow(label);
      case 'takedown': return this.sceneTakedown(label);
      case 'ground_position': return this.sceneGroundPosition(label);
      case 'arm_submission': return this.sceneArmSubmission(label);
      case 'leg_submission': return this.sceneLegSubmission(label);
      case 'wrist_lock': return this.sceneWristLockStanding(label);
      case 'shin_block': return this.sceneShinBlock(label);
      case 'bob_weave': return this.sceneBobWeave(label);
      case 'sprawl': return this.sceneSprawl(label);
      default: return this.sceneHighGuard(label);
    }
  }

  // 1a. DIRECT AVANT (BRAS AVANT EN PISTON, MAIN ARRIÈRE AU MENTON)
  static sceneLeadStraight(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [192, 120], neck: [188, 142], shoulderL: [176, 148], elbowL: [186, 178], handL: [204, 134], shoulderR: [204, 148], elbowR: [264, 134], handR: [324, 124], hip: [182, 210], kneeL: [148, 252], footL: [126, 288], kneeR: [216, 250], footR: [236, 288] };
    const B = { head: [360, 122], neck: [366, 144], shoulderL: [352, 152], elbowL: [332, 180], handL: [342, 145], shoulderR: [378, 152], elbowR: [364, 184], handR: [342, 152], hip: [376, 212], kneeL: [346, 252], footL: [334, 288], kneeR: [406, 252], footR: [422, 288] };
    return this.wrapSVG(label, 'Direct du bras avant • Piston linéaire depuis le menton', '#00CED1', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <circle cx="338" cy="124" r="22" fill="url(#hitStar)"/>
      <line x1="218" y1="106" x2="322" y2="106" stroke="#FF6B35" stroke-width="3" stroke-dasharray="6,4" marker-end="url(#arrowOrange)"/>
      <text x="218" y="98" fill="#FF6B35" font-size="10" font-family="sans-serif" font-weight="bold">Bras avant en piston (pronation)</text>
      <text x="115" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Pieds décalés • Main arrière verrouillée au menton • Retour immédiat</text>
    `);
  }

  // 1b. COUP DE PIED BAS DE DÉSÉQUILIBRE (LIGNE BASSE CHEVILLE / MOLLET D'APPUI)
  static sceneLowFootSweep(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [172, 126], neck: [178, 148], shoulderL: [166, 154], elbowL: [158, 184], handL: [184, 148], shoulderR: [194, 154], elbowR: [204, 182], handR: [206, 144], hip: [192, 210], kneeL: [180, 250], footL: [174, 288], kneeR: [252, 248], footR: [324, 276] };
    const B = { head: [358, 120], neck: [362, 142], shoulderL: [348, 150], elbowL: [330, 178], handL: [340, 144], shoulderR: [376, 150], elbowR: [362, 180], handR: [342, 152], hip: [362, 210], kneeL: [338, 250], footL: [332, 288], kneeR: [392, 250], footR: [408, 288] };
    return this.wrapSVG(label, 'Coup de pied bas • Bord interne de chaussure sous le genou', '#00CED1', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'legR', 1)}
      <circle cx="330" cy="276" r="20" fill="url(#hitStar)"/>
      <path d="M 240 278 Q 285 268 320 276" fill="none" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="120" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Touche rasante au bord interne du pied sur l’appui avant adverse</text>
    `);
  }

  // 1c. DÉCALAGE & DÉBORDEMENT (SORTIE D'AXE LATÉRALE, GARDE HAUTE)
  static sceneSideStep(label) {
    const { attacker, defender } = this.getPalettes();
    const B = { head: [182, 122], neck: [186, 144], shoulderL: [172, 150], elbowL: [182, 180], handL: [200, 148], shoulderR: [200, 150], elbowR: [258, 138], handR: [318, 132], hip: [186, 210], kneeL: [154, 250], footL: [134, 288], kneeR: [218, 250], footR: [236, 288] };
    const A = { head: [392, 122], neck: [392, 144], shoulderL: [378, 152], elbowL: [366, 180], handL: [374, 144], shoulderR: [406, 152], elbowR: [392, 182], handR: [378, 148], hip: [394, 212], kneeL: [368, 252], footL: [356, 288], kneeR: [422, 252], footR: [438, 288] };
    return this.wrapSVG(label, 'Déplacement latéral • Sortie de l’axe d’attaque garde haute', '#00E676', `
      ${this.drawFighter(B, defender, 'armR', 1)}
      ${this.drawFighter(A, attacker, null, -1)}
      <line x1="255" y1="120" x2="345" y2="120" stroke="#F43F5E" stroke-width="3" stroke-dasharray="6,4"/>
      <path d="M 332 272 Q 368 258 408 272" fill="none" stroke="#00E676" stroke-width="3.5" marker-end="url(#arrowGreen)"/>
      <text x="125" y="320" fill="#00E676" font-size="11" font-family="sans-serif">Pas latéral (Décalage) ou 2 pas (Débordement) hors de la ligne de frappe</text>
    `);
  }

  // 1. DIRECT LINÉAIRE
  static sceneStraightPunch(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [195, 118], neck: [190, 140], shoulderL: [175, 148], elbowL: [188, 178], handL: [212, 140], shoulderR: [200, 148], elbowR: [262, 138], handR: [322, 126], hip: [180, 210], kneeL: [145, 252], footL: [118, 288], kneeR: [215, 250], footR: [232, 288] };
    const B = { head: [358, 122], neck: [365, 145], shoulderL: [352, 152], elbowL: [330, 180], handL: [342, 145], shoulderR: [378, 152], elbowR: [362, 184], handR: [340, 152], hip: [375, 212], kneeL: [345, 252], footL: [332, 288], kneeR: [405, 252], footR: [422, 288] };
    return this.wrapSVG(label, 'Frappe directe linéaire • Extension complète dans l’axe', '#00CED1', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <circle cx="336" cy="125" r="24" fill="url(#hitStar)"/>
      <line x1="215" y1="108" x2="318" y2="108" stroke="#FF6B35" stroke-width="3" stroke-dasharray="6,4" marker-end="url(#arrowOrange)"/>
      <text x="140" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Poussée au sol → Pivot du bassin → Impact direct dans l’axe</text>
    `);
  }

  // 2. CROCHET / OVERHAND / FRAPPE CIRCULAIRE DE BRAS
  static sceneHook(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [215, 122], neck: [210, 144], shoulderL: [195, 150], elbowL: [208, 180], handL: [232, 142], shoulderR: [222, 150], elbowR: [272, 134], handR: [318, 130], hip: [200, 212], kneeL: [168, 252], footL: [148, 288], kneeR: [232, 252], footR: [248, 288] };
    const B = { head: [345, 124], neck: [352, 146], shoulderL: [338, 152], elbowL: [322, 182], handL: [334, 148], shoulderR: [365, 152], elbowR: [350, 184], handR: [332, 154], hip: [360, 212], kneeL: [332, 252], footL: [320, 288], kneeR: [390, 252], footR: [406, 288] };
    return this.wrapSVG(label, 'Frappe circulaire de bras • Rotation des hanches et épaules', '#FF6B35', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <circle cx="328" cy="128" r="24" fill="url(#hitStar)"/>
      <path d="M 225 110 Q 282 78 328 115" fill="none" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="145" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Coude fléchi à 90° • Arc circulaire horizontal vers la cible</text>
    `);
  }

  // 3. UPPERCUT
  static sceneUppercut(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [222, 134], neck: [216, 156], shoulderL: [202, 162], elbowL: [215, 190], handL: [235, 152], shoulderR: [230, 162], elbowR: [272, 198], handR: [314, 140], hip: [206, 222], kneeL: [175, 258], footL: [158, 288], kneeR: [238, 258], footR: [255, 288] };
    const B = { head: [335, 118], neck: [345, 142], shoulderL: [332, 150], elbowL: [315, 178], handL: [325, 145], shoulderR: [358, 150], elbowR: [345, 180], handR: [328, 152], hip: [354, 212], kneeL: [328, 252], footL: [316, 288], kneeR: [384, 252], footR: [400, 288] };
    return this.wrapSVG(label, 'Frappe verticale remontante • Sous la garde adverse', '#FF6B35', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <circle cx="322" cy="134" r="22" fill="url(#hitStar)"/>
      <path d="M 275 215 Q 305 190 315 148" fill="none" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="150" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Impulsion des jambes + remontée verticale vers le menton</text>
    `);
  }

  // 4. COUP DE PIED CIRCULAIRE (FOUETTÉ / LOW-MIDDLE-HIGH KICK / MAWASHI / DOLLYO / MEIA-LUA)
  static sceneRoundhouseKick(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [154, 128], neck: [166, 148], shoulderL: [156, 154], elbowL: [124, 184], handL: [110, 210], shoulderR: [182, 154], elbowR: [204, 175], handR: [195, 144], hip: [195, 206], kneeL: [190, 248], footL: [188, 288], kneeR: [262, 188], footR: [338, 172] };
    const B = { head: [366, 122], neck: [368, 145], shoulderL: [355, 152], elbowL: [336, 182], handL: [345, 148], shoulderR: [382, 152], elbowR: [368, 184], handR: [348, 155], hip: [368, 212], kneeL: [342, 252], footL: [330, 288], kneeR: [395, 252], footR: [410, 288] };
    return this.wrapSVG(label, 'Coup de pied circulaire • Pivot du pied d’appui & fouetté', '#00CED1', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'legR', 1)}
      <circle cx="348" cy="172" r="24" fill="url(#hitStar)"/>
      <path d="M 245 245 Q 305 228 340 184" fill="none" stroke="#FF6B35" stroke-width="3.5" stroke-dasharray="6,3" marker-end="url(#arrowOrange)"/>
      <text x="125" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">1. Pivot du pied d’appui  →  2. Rotation du bassin  →  3. Fouetté de jambe</text>
    `);
  }

  // 5. COUP DE PIED FRONTAL / LATÉRAL (TEEP / CHASSÉ / MAE-GERI / YOKO-GERI / AP CHAGI)
  static sceneFrontKick(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [158, 122], neck: [168, 144], shoulderL: [156, 152], elbowL: [145, 182], handL: [172, 155], shoulderR: [182, 152], elbowR: [198, 178], handR: [192, 142], hip: [186, 206], kneeL: [176, 248], footL: [170, 288], kneeR: [258, 192], footR: [338, 182] };
    const B = { head: [382, 126], neck: [380, 148], shoulderL: [368, 154], elbowL: [350, 184], handL: [358, 150], shoulderR: [394, 154], elbowR: [380, 186], handR: [362, 158], hip: [374, 214], kneeL: [352, 254], footL: [342, 288], kneeR: [404, 254], footR: [420, 288] };
    return this.wrapSVG(label, 'Coup de pied direct / latéral • Poussée linéaire en piston', '#00CED1', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'legR', 1)}
      <circle cx="348" cy="182" r="22" fill="url(#hitStar)"/>
      <line x1="225" y1="168" x2="338" y2="168" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="145" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Montée haute du genou puis détente en piston vers l’adversaire</text>
    `);
  }

  // 6. COUP DE PIED RETOURNÉ / RETOMBANT (USHIRO-GERI / DWI CHAGI / KAKATO-GERI)
  static sceneBackKick(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [195, 134], neck: [198, 154], shoulderL: [184, 160], elbowL: [164, 182], handL: [175, 154], shoulderR: [212, 160], elbowR: [222, 184], handR: [204, 156], hip: [216, 206], kneeL: [188, 248], footL: [180, 288], kneeR: [282, 192], footR: [346, 178] };
    const B = { head: [384, 124], neck: [382, 146], shoulderL: [368, 152], elbowL: [350, 182], handL: [358, 148], shoulderR: [396, 152], elbowR: [382, 184], handR: [362, 156], hip: [378, 212], kneeL: [356, 252], footL: [346, 288], kneeR: [406, 252], footR: [422, 288] };
    return this.wrapSVG(label, 'Coup de pied retourné / talon • Regard par-dessus l’épaule', '#00CED1', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'legR', 1)}
      <circle cx="354" cy="178" r="24" fill="url(#hitStar)"/>
      <line x1="250" y1="164" x2="345" y2="164" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="145" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Pivot 180° + poussée explosive du talon vers la cible</text>
    `);
  }

  // 7. COUP DE COUDE DÉDIÉ (SOK TAD / TI / NGAD / KLAB / EMPI)
  static sceneElbowStrike(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [222, 120], neck: [220, 142], shoulderL: [206, 148], elbowL: [218, 178], handL: [238, 142], shoulderR: [234, 148], elbowR: [304, 126], handR: [255, 144], hip: [212, 210], kneeL: [182, 252], footL: [164, 288], kneeR: [242, 252], footR: [258, 288] };
    const B = { head: [326, 122], neck: [336, 144], shoulderL: [322, 152], elbowL: [305, 180], handL: [315, 148], shoulderR: [350, 152], elbowR: [335, 182], handR: [318, 154], hip: [344, 212], kneeL: [318, 252], footL: [306, 288], kneeR: [374, 252], footR: [390, 288] };
    return this.wrapSVG(label, 'Percussion tranchante du coude • Très courte distance', '#FF6B35', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <circle cx="310" cy="126" r="22" fill="url(#hitStar)"/>
      <path d="M 240 105 Q 280 86 308 114" fill="none" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="145" y="320" fill="#FF6B35" font-size="11" font-family="sans-serif">Bras replié serré • Rotation des épaules impactant avec la pointe du coude</text>
    `);
  }

  // 8. COUP DE GENOU DÉDIÉ (KHAO TRONG / DUI / LOY)
  static sceneKneeStrike(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [214, 118], neck: [216, 140], shoulderL: [204, 148], elbowL: [246, 142], handL: [294, 134], shoulderR: [230, 148], elbowR: [260, 146], handR: [300, 138], hip: [220, 206], kneeL: [210, 248], footL: [202, 288], kneeR: [288, 198], footR: [256, 246] };
    const B = { head: [314, 140], neck: [324, 158], shoulderL: [318, 164], elbowL: [295, 192], handL: [275, 175], shoulderR: [342, 164], elbowR: [330, 196], handR: [305, 185], hip: [342, 214], kneeL: [326, 254], footL: [318, 288], kneeR: [366, 254], footR: [380, 288] };
    return this.wrapSVG(label, 'Percussion du genou • Projection des hanches vers l’avant', '#FF6B35', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'legR', 1)}
      <circle cx="298" cy="196" r="22" fill="url(#hitStar)"/>
      <line x1="252" y1="246" x2="292" y2="202" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="150" y="320" fill="#FF6B35" font-size="11" font-family="sans-serif">Traction du buste adverse + montée perforante de la pointe du genou</text>
    `);
  }

  // 9. CLINCH / CORPS-À-CORPS (CHAP KO / UNDERHOOK / PUMMELING)
  static sceneClinch(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [238, 120], neck: [236, 142], shoulderL: [224, 148], elbowL: [262, 142], handL: [306, 132], shoulderR: [248, 148], elbowR: [272, 146], handR: [312, 136], hip: [232, 210], kneeL: [204, 252], footL: [188, 288], kneeR: [256, 252], footR: [268, 288] };
    const B = { head: [314, 134], neck: [326, 152], shoulderL: [316, 158], elbowL: [288, 178], handL: [262, 162], shoulderR: [340, 158], elbowR: [312, 186], handR: [280, 172], hip: [340, 212], kneeL: [320, 252], footL: [310, 288], kneeR: [368, 252], footR: [382, 288] };
    return this.wrapSVG(label, 'Contrôle au corps-à-corps • Cassure de la posture adverse', '#FFD700', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <line x1="314" y1="150" x2="314" y2="196" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="155" y="320" fill="#FFD700" font-size="11" font-family="sans-serif">Contrôle intérieur des bras / nuque pour casser l’équilibre</text>
    `);
  }

  // 10. PROJECTION DEBOUT (SEOI-NAGE / O-GOSHI / UCHI-MATA / SUPLEX / RASTEIRA)
  static sceneThrow(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [230, 158], neck: [236, 178], shoulderL: [224, 184], elbowL: [204, 194], handL: [215, 168], shoulderR: [248, 184], elbowR: [232, 162], handR: [255, 150], hip: [250, 224], kneeL: [224, 258], footL: [215, 288], kneeR: [264, 258], footR: [275, 288] };
    const B = { head: [208, 118], neck: [228, 128], shoulderL: [225, 132], elbowL: [212, 158], handL: [215, 168], shoulderR: [248, 134], elbowR: [255, 150], handR: [245, 165], hip: [285, 152], kneeL: [328, 168], footL: [365, 190], kneeR: [338, 148], footR: [380, 162] };
    return this.wrapSVG(label, 'Projection & déséquilibre • Bascule par-dessus les hanches', '#FFD700', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <path d="M 355 135 Q 250 65 135 195" fill="none" stroke="#FF6B35" stroke-width="3.5" stroke-dasharray="6,4" marker-end="url(#arrowOrange)"/>
      <text x="135" y="320" fill="#FFD700" font-size="11" font-family="sans-serif">Déséquilibre (Kuzushi) → Placement bas → Projection complète</text>
    `);
  }

  // 11. AMENÉE AU SOL AUX JAMBES (DOUBLE LEG / SINGLE LEG / ANKLE PICK)
  static sceneTakedown(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [262, 198], neck: [248, 212], shoulderL: [244, 216], elbowL: [295, 232], handL: [338, 240], shoulderR: [262, 216], elbowR: [305, 238], handR: [345, 245], hip: [195, 240], kneeL: [228, 286], footL: [185, 288], kneeR: [155, 270], footR: [125, 288] };
    const B = { head: [350, 118], neck: [350, 140], shoulderL: [336, 148], elbowL: [315, 178], handL: [300, 195], shoulderR: [364, 148], elbowR: [380, 180], handR: [365, 200], hip: [342, 208], kneeL: [332, 250], footL: [322, 288], kneeR: [362, 250], footR: [374, 288] };
    return this.wrapSVG(label, 'Amenée au sol aux jambes • Changement de niveau', '#00CED1', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <line x1="255" y1="180" x2="345" y2="180" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="140" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Changement de niveau + poussée d’épaule + saisie des jambes</text>
    `);
  }

  // 12. CONTRÔLE POSITIONNEL AU SOL (GARDE / SIDE CONTROL / MONTÉE / DOS / KESA / GNP)
  static sceneGroundPosition(label) {
    const { attacker, defender } = this.getPalettes();
    const B = { head: [175, 276], neck: [195, 276], shoulderL: [204, 272], elbowL: [230, 260], handL: [248, 248], shoulderR: [208, 282], elbowR: [238, 274], handR: [258, 264], hip: [285, 278], kneeL: [332, 250], footL: [372, 286], kneeR: [345, 262], footR: [388, 286] };
    const A = { head: [262, 178], neck: [268, 198], shoulderL: [256, 204], elbowL: [240, 232], handL: [222, 252], shoulderR: [282, 204], elbowR: [298, 232], handR: [280, 256], hip: [282, 248], kneeL: [252, 282], footL: [225, 286], kneeR: [312, 282], footR: [340, 286] };
    return this.wrapSVG(label, 'Contrôle positionnel au sol • Poids et équilibre', '#00CED1', `
      ${this.drawFighter(B, defender, null, 1)}
      ${this.drawFighter(A, attacker, 'armR', -1)}
      <line x1="270" y1="150" x2="270" y2="195" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="145" y="320" fill="#38BDF8" font-size="11" font-family="sans-serif">Stabilisation du contrôle (Position avant Soumission)</text>
    `);
  }

  // 13. CLÉ DE BRAS / ÉTRANGLEMENT AU SOL (ARMBAR / KIMURA / TRIANGLE / RNC / GUILLOTINE)
  static sceneArmSubmission(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [132, 272], neck: [152, 270], shoulderL: [158, 265], elbowL: [205, 250], handL: [245, 232], shoulderR: [162, 276], elbowR: [208, 260], handR: [252, 236], hip: [232, 266], kneeL: [272, 222], footL: [312, 278], kneeR: [298, 218], footR: [348, 278] };
    const B = { head: [348, 272], neck: [330, 268], shoulderL: [320, 262], elbowL: [282, 245], handL: [248, 234], shoulderR: [324, 276], elbowR: [345, 255], handR: [365, 245], hip: [398, 276], kneeL: [435, 248], footL: [472, 286], kneeR: [448, 262], footR: [490, 288] };
    return this.wrapSVG(label, 'Soumission au sol • Isolation & levier contrôlé', '#F43F5E', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <circle cx="275" cy="242" r="18" fill="url(#hitStar)"/>
      <line x1="232" y1="255" x2="232" y2="205" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="140" y="320" fill="#F43F5E" font-size="11" font-family="sans-serif">Verrouillage du membre ou du cou + levier progressif jusqu’au Tap</text>
    `);
  }

  // 14. CLÉ DE JAMBE / MOLLET / CHEVILLE (KNEEBAR / CALF SLICER / HEEL HOOK / ACHILLES)
  static sceneLegSubmission(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [152, 250], neck: [170, 254], shoulderL: [176, 252], elbowL: [215, 244], handL: [255, 240], shoulderR: [182, 262], elbowR: [222, 256], handR: [262, 246], hip: [248, 272], kneeL: [292, 242], footL: [330, 278], kneeR: [305, 256], footR: [345, 284] };
    const B = { head: [435, 274], neck: [418, 274], shoulderL: [405, 268], elbowL: [388, 252], handL: [368, 246], shoulderR: [408, 280], elbowR: [392, 284], handR: [375, 278], hip: [350, 274], kneeL: [298, 250], footL: [252, 242], kneeR: [322, 282], footR: [290, 286] };
    return this.wrapSVG(label, 'Clé sur membre inférieur • Genou / Mollet / Cheville', '#F43F5E', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <circle cx="288" cy="248" r="20" fill="url(#hitStar)"/>
      <line x1="252" y1="225" x2="215" y2="212" stroke="#FF6B35" stroke-width="3.5" marker-end="url(#arrowOrange)"/>
      <text x="135" y="320" fill="#F43F5E" font-size="11" font-family="sans-serif">Contrôle de la hanche adverse + levier progressif sur jambe/mollet</text>
    `);
  }

  // 15. CONTRÔLE ARTICULAIRE DEBOUT / DÉSARMEMENT (AÏKIDO / KRAV MAGA)
  static sceneWristLockStanding(label) {
    const { attacker, defender } = this.getPalettes();
    const A = { head: [210, 120], neck: [212, 142], shoulderL: [198, 150], elbowL: [232, 168], handL: [274, 156], shoulderR: [226, 150], elbowR: [252, 174], handR: [280, 158], hip: [210, 210], kneeL: [180, 252], footL: [162, 288], kneeR: [236, 252], footR: [252, 288] };
    const B = { head: [348, 126], neck: [352, 148], shoulderL: [338, 154], elbowL: [310, 162], handL: [282, 158], shoulderR: [365, 154], elbowR: [374, 184], handR: [362, 206], hip: [362, 212], kneeL: [338, 252], footL: [326, 288], kneeR: [392, 252], footR: [408, 288] };
    return this.wrapSVG(label, 'Contrôle du poignet / bras • Sortie d’axe & torsion', '#FFD700', `
      ${this.drawFighter(B, defender, null, -1)}
      ${this.drawFighter(A, attacker, 'armR', 1)}
      <circle cx="280" cy="158" r="18" fill="url(#hitStar)"/>
      <path d="M 268 134 A 24 24 0 0 1 298 148" fill="none" stroke="#FF6B35" stroke-width="3" marker-end="url(#arrowOrange)"/>
      <text x="140" y="320" fill="#FFD700" font-size="11" font-family="sans-serif">Décalage hors d’axe + saisie à deux mains sur poignet / avant-bras</text>
    `);
  }

  // 16. BLOCAGE TIBIAL / BAS (CHECK / BANG / GEDAN-BARAI)
  static sceneShinBlock(label) {
    const { attacker, defender } = this.getPalettes();
    const B = { head: [148, 126], neck: [160, 148], shoulderL: [148, 154], elbowL: [120, 184], handL: [108, 212], shoulderR: [176, 154], elbowR: [192, 178], handR: [185, 148], hip: [188, 208], kneeL: [182, 250], footL: [178, 288], kneeR: [248, 215], footR: [312, 224] };
    const A = { head: [360, 120], neck: [360, 142], shoulderL: [346, 150], elbowL: [332, 180], handL: [342, 146], shoulderR: [374, 150], elbowR: [358, 182], handR: [346, 152], hip: [362, 208], kneeL: [372, 250], footL: [378, 288], kneeR: [322, 192], footR: [316, 245] };
    return this.wrapSVG(label, 'Blocage bas / Bouclier tibial • Interception nette', '#00E676', `
      ${this.drawFighter(B, defender, 'legR', 1)}
      ${this.drawFighter(A, attacker, 'legR', -1)}
      <circle cx="316" cy="224" r="20" fill="url(#hitStar)"/>
      <line x1="322" y1="252" x2="322" y2="202" stroke="#00E676" stroke-width="3.5" marker-end="url(#arrowGreen)"/>
      <text x="145" y="320" fill="#00E676" font-size="11" font-family="sans-serif">Montée du bouclier (tibia / avant-bras) face à la frappe entrante</text>
    `);
  }

  // 17. ESQUIVE ROTATIVE / DÉPLACEMENT (SLIP / BOB & WEAVE / GINGA / COCORINHA / DÉCALAGE)
  static sceneBobWeave(label) {
    const { attacker, defender } = this.getPalettes();
    const B = { head: [175, 122], neck: [180, 144], shoulderL: [165, 150], elbowL: [175, 180], handL: [195, 148], shoulderR: [195, 150], elbowR: [255, 138], handR: [325, 132], hip: [180, 210], kneeL: [148, 250], footL: [128, 288], kneeR: [212, 250], footR: [228, 288] };
    const A = { head: [340, 168], neck: [348, 188], shoulderL: [336, 192], elbowL: [322, 216], handL: [332, 182], shoulderR: [362, 192], elbowR: [348, 220], handR: [338, 186], hip: [362, 232], kneeL: [332, 264], footL: [322, 288], kneeR: [392, 264], footR: [408, 288] };
    return this.wrapSVG(label, 'Esquive & sortie d’axe • Laisser passer la frappe', '#00E676', `
      ${this.drawFighter(B, defender, 'armR', 1)}
      ${this.drawFighter(A, attacker, null, -1)}
      <line x1="255" y1="120" x2="365" y2="120" stroke="#F43F5E" stroke-width="3" stroke-dasharray="6,4"/>
      <path d="M 385 152 Q 350 205 315 162" fill="none" stroke="#00E676" stroke-width="3.5" marker-end="url(#arrowGreen)"/>
      <text x="150" y="320" fill="#00E676" font-size="11" font-family="sans-serif">Flexion des jambes pour passer sous la ligne d’attaque et riposter</text>
    `);
  }

  // 18. GARDE HAUTE / PARADE / BLOCAGE (HIGH GUARD / PARRY / AGE-UKE / PAK SAO / 360°)
  static sceneHighGuard(label) {
    const { attacker, defender } = this.getPalettes();
    const B = { head: [180, 122], neck: [185, 144], shoulderL: [170, 150], elbowL: [180, 180], handL: [198, 148], shoulderR: [198, 150], elbowR: [255, 138], handR: [315, 132], hip: [182, 210], kneeL: [152, 250], footL: [132, 288], kneeR: [215, 250], footR: [232, 288] };
    const A = { head: [352, 124], neck: [358, 146], shoulderL: [344, 152], elbowL: [324, 178], handL: [330, 126], shoulderR: [370, 152], elbowR: [342, 182], handR: [334, 128], hip: [362, 212], kneeL: [334, 252], footL: [322, 288], kneeR: [392, 252], footR: [408, 288] };
    return this.wrapSVG(label, 'Garde, parade ou blocage • Protection active', '#00E676', `
      ${this.drawFighter(B, defender, 'armR', 1)}
      ${this.drawFighter(A, attacker, 'armR', -1)}
      <circle cx="326" cy="130" r="20" fill="url(#hitStar)"/>
      <text x="145" y="320" fill="#00E676" font-size="11" font-family="sans-serif">Avant-bras verrouillés devant le visage ou déviation courte de l’attaque</text>
    `);
  }

  // 19. SPRAWL DÉFENSIF
  static sceneSprawl(label) {
    const { attacker, defender } = this.getPalettes();
    const B = { head: [282, 224], neck: [264, 232], shoulderL: [260, 236], elbowL: [298, 256], handL: [325, 265], shoulderR: [275, 238], elbowR: [305, 262], handR: [332, 270], hip: [210, 252], kneeL: [232, 286], footL: [188, 288], kneeR: [172, 276], footR: [142, 288] };
    const A = { head: [310, 178], neck: [322, 194], shoulderL: [314, 198], elbowL: [288, 215], handL: [275, 224], shoulderR: [335, 200], elbowR: [315, 224], handR: [295, 236], hip: [375, 238], kneeL: [432, 268], footL: [485, 288], kneeR: [445, 276], footR: [502, 288] };
    return this.wrapSVG(label, 'Sprawl défensif • Défense contre amenée au sol', '#00E676', `
      ${this.drawFighter(B, defender, null, 1)}
      ${this.drawFighter(A, attacker, 'legR', -1)}
      <line x1="370" y1="210" x2="465" y2="255" stroke="#00E676" stroke-width="3.5" marker-end="url(#arrowGreen)"/>
      <text x="145" y="320" fill="#00E676" font-size="11" font-family="sans-serif">Rejet explosif des hanches en arrière + poids sur les épaules adverses</text>
    `);
  }
}
