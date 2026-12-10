/**
 * Catalogue complet de photographies réelles de combattants (technique par technique)
 * + moteur de schémas humains anatomiques à 2 adversaires (HumanDiagramRenderer).
 */

import { HumanDiagramRenderer } from './human_diagrams.js';

export class TechniqueVisualEngine {
  /**
   * Détecte la grande famille : Frappes Fondamentales / Clinch & Projections / Défenses & Blocages
   */
  static detectFamily(categoryKey, tech) {
    const k = (categoryKey || '').toLowerCase();
    const name = ((tech?.nom || '') + ' ' + (tech?.trad || '')).toLowerCase();

    if (
      k.includes('clinch') || k.includes('projection') || k.includes('waza') ||
      k.includes('takedown') || k.includes('sol') || k.includes('soumission') ||
      k.includes('etranglement') || k.includes('cle') || k.includes('fauchage') ||
      k.includes('amenees') || k.includes('positions') || k.includes('cage') ||
      name.includes('nage') || name.includes('gari') || name.includes('takedown') ||
      name.includes('clinch') || name.includes('armbar') || name.includes('guillotine') ||
      name.includes('triangle') || name.includes('mata') || name.includes('suplex') ||
      name.includes('kolena') || name.includes('akhilla') || name.includes('ikronozhnoy') ||
      name.includes('uzel') || name.includes('calf slicer') || name.includes('fauchage') ||
      name.includes('rasteira') || name.includes('kimura') || name.includes('gatame') ||
      name.includes('omoplata') || name.includes('americana') || name.includes('kneebar') ||
      name.includes('heel hook') || name.includes('ikkyo') || name.includes('nikyo') ||
      name.includes('sankyo') || name.includes('kote-gaeshi') || (name.includes('barai') && !name.includes('gedan'))
    ) {
      return 'clinch_projection';
    }

    if (
      k.includes('defense') || k.includes('blocage') || k.includes('esquive') ||
      k.includes('deplacement') || k.includes('uke') || k.includes('garde') ||
      name.includes('slip') || name.includes('weave') || name.includes('block') ||
      name.includes('blocage') || name.includes('parade') || name.includes('parry') ||
      name.includes('shell') || name.includes('roll') || name.includes('esquive') ||
      name.includes('sprawl') || name.includes('pak sao') || name.includes('bong sao') ||
      name.includes('tan sao') || name.includes('bang') || name.includes('check') ||
      name.includes('cocorinha') || name.includes('esquiva') || name.includes('gedan-barai')
    ) {
      return 'defense_blocage';
    }

    return 'frappe_fondamentale';
  }

  /**
   * Retourne la VRAIE photographie de combattants correspondant exactement à la technique
   */
  static getRealWebImage(categoryKey, tech, disciplineId = '') {
    const disc = (disciplineId || '').toLowerCase();
    const text = ((tech?.nom || '') + ' ' + (tech?.trad || '') + ' ' + (tech?.desc || '')).toLowerCase();

    // 1. BOXE ANGLAISE
    if (disc === 'boxe-anglaise') {
      if (text.includes('overhand')) return { path: './images/web/tech/overhand_punch.jpg', title: 'Overhand (Coup Plongeant Boxe)', source: 'Boxe Professionnelle / Bing Images' };
      if (text.includes('body shot') || text.includes('liver') || text.includes('shovel')) return { path: './images/web/tech/liver_shot.jpg', title: 'Body Shot / Crochet au Foie (Liver Shot)', source: 'Boxe Anglaise / Bing Images' };
      if (text.includes('shoulder roll') || text.includes('philly')) return { path: './images/web/tech/philly_shell.jpg', title: 'Shoulder Roll / Philly Shell (Enroulement d’épaule)', source: 'Boxe Anglaise / Bing Images' };
      if (text.includes('jab')) return { path: './images/web/jab_delmas.jpg', title: 'Direct du Bras Avant (Jab)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('cross') || text.includes('straight')) return { path: './images/web/cross_delmas.jpg', title: 'Direct du Bras Arrière (Cross)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('uppercut')) return { path: './images/web/uppercut_delmas.jpg', title: 'Uppercut (Coup Remontant)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('hook') || text.includes('crochet')) return { path: './images/web/crochet_delmas.jpg', title: 'Crochet Circulaire (Hook)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('slip') || text.includes('pull-back')) return { path: './images/web/slip_esquive.jpg', title: 'Esquive Latérale (Slipping)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('bob') || text.includes('weave') || text.includes('peek-a-boo')) return { path: './images/web/esquive_buste.jpg', title: 'Esquive Rotative sous le Coup (Bob & Weave)', source: 'Alain Delmas / Wikimedia Commons' };
      return { path: './images/web/blocage_boxe.jpg', title: 'Garde Haute, Parade & Protection (Boxe Anglaise)', source: 'Alain Delmas / Wikimedia Commons' };
    }

    // 2. MUAY-THAÏ
    if (disc === 'muay-thai') {
      if (text.includes('khao loy') || text.includes('sauté')) return { path: './images/web/tech/muay_flying_knee.jpg', title: 'Khao Loy (Coup de Genou Sauté Muay-Thaï)', source: 'Muay-Thaï / Bing Images' };
      if (text.includes('khao') || text.includes('genou')) return { path: './images/web/muay_thai_knee.jpg', title: 'Coup de Genou Muay-Thaï (Khao)', source: 'Muay-Thaï / Wikimedia Commons' };
      if (text.includes('sok') || text.includes('coude')) return { path: './images/web/coude_circulaire.jpg', title: 'Coup de Coude Muay-Thaï (Sok)', source: 'Arts Martiaux Sud-Est Asiatique / Wikimedia Commons' };
      if (text.includes('chap ko') || text.includes('plum') || text.includes('clinch') || text.includes('bik') || text.includes('pak look')) return { path: './images/web/muay_thai_clinch.jpg', title: 'Clinch Muay-Thaï (Chap Ko / Double Collar Tie)', source: 'Muay-Thaï / Wikimedia Commons' };
      if (text.includes('bang') || text.includes('check')) return { path: './images/web/blocage_low_kick.jpg', title: 'Blocage Tibial Muay-Thaï (Bang / Check)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('karn kor') || text.includes('high kick')) return { path: './images/web/muay_high_kick.jpg', title: 'High Kick Muay-Thaï (Tei Karn Kor)', source: 'Muay-Thaï / Wikimedia Commons' };
      if (text.includes('teep')) return { path: './images/web/tech/muay_teep.jpg', title: 'Teep (Coup de Pied Frontal Muay-Thaï)', source: 'Muay-Thaï / Bing Images' };
      return { path: './images/web/muay_low_kick.jpg', title: 'Coup de Pied Circulaire Muay-Thaï (Tei Khaa / Low Kick)', source: 'Muay-Thaï / Wikimedia Commons' };
    }

    // 3. SAVATE BOXE FRANÇAISE
    if (disc === 'savate-boxe-francaise') {
      if (text.includes('fouett')) return { path: './images/web/tech/savate_fouette.jpg', title: 'Fouetté (Savate Boxe Française)', source: 'Savate Boxe Française / Bing Images' };
      if (text.includes('chass')) return { path: './images/web/tech/savate_chasse.jpg', title: 'Chassé Latéral / Frontal (Savate Boxe Française)', source: 'Savate Boxe Française / Bing Images' };
      if (text.includes('direct avant')) return { path: './images/web/jab_delmas.jpg', title: 'Direct Avant (Savate Boxe Française)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('direct arri')) return { path: './images/web/cross_delmas.jpg', title: 'Direct Arrière (Savate Boxe Française)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('crochet')) return { path: './images/web/crochet_delmas.jpg', title: 'Crochet (Savate Boxe Française)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('uppercut')) return { path: './images/web/uppercut_delmas.jpg', title: 'Uppercut (Savate Boxe Française)', source: 'Alain Delmas / Wikimedia Commons' };
      if (text.includes('revers')) return { path: './images/web/savate_seminaire.jpg', title: 'Revers en Savate Boxe Française', source: 'Séminaire International de Savate / Wikimedia Commons' };
      return { path: './images/web/savate_combat.jpg', title: 'Assaut & Déplacements (Savate Boxe Française)', source: 'Savate Boxe Française / Wikimedia Commons' };
    }

    // 4. KARATÉ
    if (disc === 'karate') {
      if (text.includes('age-uke')) return { path: './images/web/tech/karate_ageuke.jpg', title: 'Age-Uke (Blocage Remontant Karaté)', source: 'Karaté / Bing Images' };
      if (text.includes('shuto') || text.includes('uraken')) return { path: './images/web/tech/karate_shuto.jpg', title: 'Shuto-Uchi / Tranchant de Main (Karaté)', source: 'Karaté / Bing Images' };
      if (text.includes('ushiro-geri')) return { path: './images/web/tech/karate_ushiro.jpg', title: 'Ushiro-Geri (Coup de Pied Retourné Arrière)', source: 'Karaté / Bing Images' };
      if (text.includes('kakato') || text.includes('axe kick')) return { path: './images/web/tech/karate_kakato.jpg', title: 'Kakato-Geri (Coup de Pied Retombant / Axe Kick)', source: 'Karaté / Bing Images' };
      if (text.includes('mae-geri')) return { path: './images/web/karate_maegeri.jpg', title: 'Mae-Geri (Coup de Pied Frontal Karaté)', source: 'Kumite Karaté / Wikimedia Commons' };
      if (text.includes('mawashi')) return { path: './images/web/karate_mawashi.jpg', title: 'Mawashi-Geri (Coup de Pied Circulaire Karaté)', source: 'José Manuel Egea — Karaté / Wikimedia Commons' };
      if (text.includes('yoko')) return { path: './images/web/karate_yoko.jpg', title: 'Yoko-Geri (Coup de Pied Latéral Karaté)', source: 'Karate WM 2014 / Wikimedia Commons' };
      if (text.includes('uke') || text.includes('gedan')) return { path: './images/web/karate_block.jpg', title: 'Blocage Karaté (Gedan-Barai / Uchi-Uke / Soto-Uke)', source: 'Karaté Traditionnel / Wikimedia Commons' };
      return { path: './images/web/karate_zuki.jpg', title: 'Frappe de Poing Karaté (Oi-Zuki / Gyaku-Zuki)', source: 'Kumite Karaté / Wikimedia Commons' };
    }

    // 5. TAEKWONDO
    if (disc === 'taekwondo') {
      if (text.includes('dwi chagi')) return { path: './images/web/tech/tkd_dwi_chagi.jpg', title: 'Dwi Chagi (Coup de Pied Retourné Arrière Taekwondo)', source: 'Taekwondo / Bing Images' };
      if (text.includes('naeryeo')) return { path: './images/web/tech/karate_kakato.jpg', title: 'Naeryeo Chagi (Coup de Pied Marteau / Axe Kick)', source: 'Taekwondo / Bing Images' };
      if (text.includes('yeop')) return { path: './images/web/tkd_sidekick.jpg', title: 'Yeop Chagi (Coup de Pied Latéral Taekwondo)', source: 'Taekwondo / Wikimedia Commons' };
      if (text.includes('twimyo') || text.includes('bandae')) return { path: './images/web/tkd_jumpkick.jpg', title: 'Twimyo Chagi / Coup de Pied Sauté (Taekwondo)', source: 'Démonstration Taekwondo / Wikimedia Commons' };
      return { path: './images/web/tkd_match.jpg', title: 'Dollyo Chagi & Ap Chagi en Combat Taekwondo', source: 'Tournoi Taekwondo / Wikimedia Commons' };
    }

    // 6. WING CHUN KUNG FU
    if (disc === 'wing-chun') {
      if (text.includes('lien wan') || text.includes('chaîne') || text.includes('biue jee')) return { path: './images/web/tech/wingchun_punch.jpg', title: 'Lien Wan Kuen (Coups de Poing en Chaîne Wing Chun)', source: 'Wing Chun / Bing Images' };
      if (text.includes('muk yan') || text.includes('mannequin')) return { path: './images/web/wingchun_dummy.jpg', title: 'Muk Yan Jong (Mannequin de Bois Wing Chun)', source: 'Wing Chun Kung Fu / Wikimedia Commons' };
      if (text.includes('chi sao')) return { path: './images/web/wingchun_chisao.jpg', title: 'Chi Sao (Mains Collantes Wing Chun)', source: 'Wing Chun Chi Sao / Wikimedia Commons' };
      return { path: './images/web/wingchun_guard.jpg', title: 'Pak Sao, Tan Sao, Bong Sao & Garde Centrale (Wing Chun)', source: 'Wing Chun Kung Fu / Wikimedia Commons' };
    }

    // 7. LETHWEI (BOXE BIRMANE)
    if (disc === 'lethwei') {
      if (text.includes('goung') || text.includes('tête')) return { path: './images/web/tech/lethwei_headbutt.jpg', title: 'Goung Tite (Coup de Tête Légal Lethwei)', source: 'Lethwei Myanmar / Bing Images' };
      if (text.includes('genou')) return { path: './images/web/tech/muay_flying_knee.jpg', title: 'Coup de Genou Sauté (Lethwei)', source: 'Boxe Birmane / Bing Images' };
      return { path: './images/web/lethwei_elbow.jpg', title: 'Combat de Lethwei (Boxe Birmane Poings Nus)', source: 'Lethwei Myanmar / Wikimedia Commons' };
    }

    // 8. JIU-JITSU BRÉSILIEN (JJB)
    if (disc === 'jiu-jitsu-bresilien') {
      if (text.includes('garde ferm')) return { path: './images/roadmap/closed_guard.jpg', title: 'Garde Fermée (Closed Guard — Grapplearts)', source: 'Stephan Kesting / Grapplearts.com' };
      if (text.includes('garde ouverte') || text.includes('de la riva') || text.includes('spider')) return { path: './images/roadmap/open_guard.jpg', title: 'Garde Ouverte (Open Guard — Grapplearts)', source: 'Stephan Kesting / Grapplearts.com' };
      if (text.includes('latéral') || text.includes('side control') || text.includes('100 kg')) return { path: './images/roadmap/side_mount.jpg', title: 'Contrôle Latéral / 100 Kilos (Side Mount — Grapplearts)', source: 'Stephan Kesting / Grapplearts.com' };
      if (text.includes('montée') || text.includes('mount')) return { path: './images/roadmap/full_mount.jpg', title: 'La Montée (Full Mount — Grapplearts)', source: 'Stephan Kesting / Grapplearts.com' };
      if (text.includes('prise de dos') || text.includes('back mount')) return { path: './images/roadmap/rear_mount.jpg', title: 'Prise de Dos (Rear Mount — Grapplearts)', source: 'Stephan Kesting / Grapplearts.com' };
      if (text.includes('armbar') || text.includes('juji')) return { path: './images/web/armbar_mcmap.jpg', title: 'Armbar (Juji-Gatame / Clé de Bras)', source: 'MCMAP / Wikimedia Commons' };
      if (text.includes('americana')) return { path: './images/web/tech/americana_lock.jpg', title: 'Americana / Keylock (Ude-Garami)', source: 'JJB / Bing Images' };
      if (text.includes('kimura')) return { path: './images/web/bjj_kimura.jpg', title: 'Kimura (Ude-Garami Inversée)', source: 'Neil Melanson Grappling / Wikimedia Commons' };
      if (text.includes('omoplata')) return { path: './images/web/bjj_omoplata.jpg', title: 'Omoplata (Clé d’Épaule avec les Jambes)', source: 'Ailson Brites JJB / Wikimedia Commons' };
      if (text.includes('heel hook')) return { path: './images/web/tech/heel_hook.jpg', title: 'Heel Hook (Clé de Talon en Torsion)', source: 'Dean Lister Grappling / Bing Images' };
      if (text.includes('kneebar')) return { path: './images/web/sambo_kneebar.jpg', title: 'Kneebar (Clé de Genou en Hyperextension)', source: 'Grappling / Wikimedia Commons' };
      if (text.includes('ezekiel')) return { path: './images/web/tech/ezekiel_choke.jpg', title: 'Ezekiel Choke (Sode-Guruma-Jime)', source: 'André Galvão JJB / Bing Images' };
      if (text.includes('arce') || text.includes('anaconda')) return { path: './images/web/tech/darce_choke.jpg', title: 'D’Arce Choke & Anaconda Choke', source: 'JJB / Bing Images' };
      if (text.includes('triangle') || text.includes('sankaku')) return { path: './images/web/bjj_triangle.jpg', title: 'Triangle Choke (Sankaku-Jime)', source: 'JJB / Wikimedia Commons' };
      if (text.includes('rear naked') || text.includes('mata leao')) return { path: './images/web/bjj_rnc.jpg', title: 'Rear Naked Choke (Mata Leão)', source: 'Combatives Grappling / Wikimedia Commons' };
      return { path: './images/web/guillotine_choke.jpg', title: 'Guillotine Choke (Étranglement Avant)', source: 'JJB / Wikimedia Commons' };
    }

    // 9. JUDO KODOKAN
    if (disc === 'judo') {
      if (text.includes('kata-guruma')) return { path: './images/web/tech/fireman_carry.jpg', title: 'Kata-Guruma (Roue autour des Épaules)', source: 'Judo Encyclopedia / Bing Images' };
      if (text.includes('ippon seoi')) return { path: './images/web/judo_ippon_seoi.jpg', title: 'Ippon Seoi-Nage (Judo Kodokan)', source: 'Judo Kodokan / Wikimedia Commons' };
      if (text.includes('morote seoi')) return { path: './images/web/seoi_nage.jpg', title: 'Morote Seoi-Nage (Projection d’Épaule Judo)', source: 'Michael Hultström / Wikimedia Commons' };
      if (text.includes('tai-otoshi')) return { path: './images/web/judo_tai_otoshi.jpg', title: 'Tai-Otoshi (Renversement du Corps Judo)', source: 'Judo Kodokan / Wikimedia Commons' };
      if (text.includes('o-goshi')) return { path: './images/web/judo_ogoshi.jpg', title: 'O-Goshi (Grande Projection de Hanche)', source: 'Judo Kodokan / Wikimedia Commons' };
      if (text.includes('harai-goshi')) return { path: './images/web/judo_haraigoshi.jpg', title: 'Harai-Goshi (Hanche Fauchée)', source: 'Judo Kodokan / Wikimedia Commons' };
      if (text.includes('uchi-mata')) return { path: './images/web/judo_uchimata.jpg', title: 'Uchi-Mata (Fauchage Intérieur de Cuisse)', source: 'Judo Kodokan / Wikimedia Commons' };
      if (text.includes('o-soto-gari') || text.includes('ko-uchi')) return { path: './images/web/osoto_gari.jpg', title: 'O-Soto-Gari (Grand Fauchage Extérieur)', source: 'Judo Kodokan / Wikimedia Commons' };
      if (text.includes('de-ashi')) return { path: './images/web/judo_deashi.jpg', title: 'De-Ashi-Barai (Balayage du Pied Avancé)', source: 'Judo Kodokan / Wikimedia Commons' };
      if (text.includes('kesa-gatame')) return { path: './images/web/judo_kesa.jpg', title: 'Kesa-Gatame (Immobilisation Latérale Judo)', source: 'Judo Ne-Waza / Wikimedia Commons' };
      if (text.includes('juji-gatame')) return { path: './images/web/armbar_mcmap.jpg', title: 'Ude-Hishigi-Juji-Gatame (Clé de Bras)', source: 'Grappling / Wikimedia Commons' };
      return { path: './images/web/bjj_triangle.jpg', title: 'Sankaku-Jime (Étranglement Triangle Judo)', source: 'Judo Ne-Waza / Wikimedia Commons' };
    }

    // 10. LUTTE OLYMPIQUE
    if (disc === 'lutte') {
      if (text.includes('double leg')) return { path: './images/web/tech/double_leg.jpg', title: 'Double Leg Takedown (Ramassement des 2 Jambes)', source: 'Lutte Libre / Bing Images' };
      if (text.includes('ankle pick')) return { path: './images/web/tech/ankle_pick.jpg', title: 'Ankle Pick (Saisie de Cheville Lutte)', source: 'School of Wrestling / Bing Images' };
      if (text.includes('karelin')) return { path: './images/web/tech/karelin_lift.jpg', title: 'Karelin Lift (Soulevé Gréco-Romain Légendaire)', source: 'Aleksandr Karelin / Bing Images' };
      if (text.includes('arm drag')) return { path: './images/web/tech/arm_drag.jpg', title: 'Arm Drag (Tirage de Bras vers le Dos)', source: 'Lutte Libre / Bing Images' };
      if (text.includes('suplex')) return { path: './images/web/wrestling_suplex.jpg', title: 'Suplex / Souplesse Arrière (Lutte Olympique)', source: 'Lutte / Wikimedia Commons' };
      if (text.includes('sprawl')) return { path: './images/web/sprawl_usmc.jpg', title: 'Sprawl Défensif (Défense contre Takedown)', source: 'Lutte Tactique USMC / Wikimedia Commons' };
      if (text.includes('underhook') || text.includes('duck')) return { path: './images/web/wrestling_greco.jpg', title: 'Underhook & Lutte Gréco-Romaine (JO 2016)', source: 'Jeux Olympiques 2016 / Wikimedia Commons' };
      return { path: './images/web/takedown_single_leg.jpg', title: 'Single Leg Takedown & High Crotch (Lutte Libre)', source: 'Lutte Universitaire / Wikimedia Commons' };
    }

    // 11. SAMBO
    if (disc === 'sambo') {
      if (text.includes('ikronozhnoy') || text.includes('mollet') || text.includes('calf slicer')) return { path: './images/web/tech/calf_slicer.jpg', title: 'Écrasement du Mollet (Calf Slicer / Uschemleniye Ikronozhnoy Myshtsy)', source: 'Grappling & Sambo / Bing Images' };
      if (text.includes('akhilla') || text.includes('achille')) return { path: './images/web/tech/achilles_lock.jpg', title: 'Clé du Tendon d’Achille (Uschemleniye Akhilla / Straight Ankle Lock)', source: 'Sambo & JJB / Bing Images' };
      if (text.includes('kolena') || text.includes('kneebar')) return { path: './images/web/sambo_kneebar.jpg', title: 'Clé de Genou Sambo (Rytchag Kolena / Kneebar)', source: 'Sambo / Wikimedia Commons' };
      if (text.includes('uzel nogi')) return { path: './images/web/tech/heel_hook.jpg', title: 'Uzel Nogi (Clé de Cheville / Pied en Torsion)', source: 'Sambo & Grappling / Bing Images' };
      if (text.includes('melnitsa') || text.includes('fireman')) return { path: './images/web/tech/fireman_carry.jpg', title: 'Melnitsa (Fireman’s Carry / Moulin Sambo)', source: 'Sambo & Judo / Bing Images' };
      return { path: './images/web/sambo_kurtka.jpg', title: 'Podkhvat & Projections Sambo en Veste Kurtka', source: 'Jeux Européens 2015 — Sambo / Wikimedia Commons' };
    }

    // 12. MMA
    if (disc === 'mma') {
      if (text.includes('superman')) return { path: './images/web/tech/superman_punch.jpg', title: 'Superman Punch (Frappe Sautée MMA)', source: 'MMA / Bing Images' };
      if (text.includes('spinning')) return { path: './images/web/tech/spinning_backfist.jpg', title: 'Spinning Back Fist (Coup de Poing Retourné MMA)', source: 'UFC MMA / Bing Images' };
      if (text.includes('calf kick')) return { path: './images/web/tech/calf_kick.jpg', title: 'Calf Kick (Low Kick au Mollet MMA)', source: 'UFC MMA / Bing Images' };
      if (text.includes('level change')) return { path: './images/web/tech/double_leg.jpg', title: 'Level Change → Amenée au Sol (MMA)', source: 'MMA / Bing Images' };
      if (text.includes('ground and pound') || text.includes('submission')) return { path: './images/web/mma_gnp.jpg', title: 'Ground and Pound & Combat au Sol MMA', source: 'MMA / Wikimedia Commons' };
      return { path: './images/web/mma_cage.jpg', title: 'Combat contre la Cage (Wall Walking & Pummeling MMA)', source: 'Cage Fighting Championships / Wikimedia Commons' };
    }

    // 13. KRAV MAGA
    if (disc === 'krav-maga') {
      if (text.includes('pistolet') || text.includes('désarmement')) return { path: './images/web/tech/krav_gun.jpg', title: 'Désarmement de Pistolet (Krav Maga)', source: 'Krav Maga / Bing Images' };
      if (text.includes('étranglement') || text.includes('etranglement')) return { path: './images/web/tech/krav_choke.jpg', title: 'Défense sur Étranglement (Krav Maga)', source: 'Krav Maga / Bing Images' };
      if (text.includes('360')) return { path: './images/web/tech/krav_360.jpg', title: 'Défense 360° contre Attaques Circulaires (Krav Maga)', source: 'Krav Maga / Bing Images' };
      return { path: './images/web/kravmaga_training.jpg', title: 'Frappes Réflexes aux Points Vitaux (Krav Maga)', source: 'Solid Training Krav Maga / Wikimedia Commons' };
    }

    // 14. JEET KUNE DO
    if (disc === 'jeet-kune-do') {
      if (text.includes('oblique') || text.includes('side kick')) return { path: './images/web/tech/jkd_oblique_kick.jpg', title: 'Lead Side Kick / Oblique Kick (Jeet Kune Do)', source: 'Jeet Kune Do / Bing Images' };
      if (text.includes('pak sao') || text.includes('lop sao')) return { path: './images/web/jkd_group.jpg', title: 'Pak Sao / Lop Sao Da (Trapping Jeet Kune Do)', source: 'Jeet Kune Do / Wikimedia Commons' };
      return { path: './images/web/jkd_technique.jpg', title: 'Stop Hit & Straight Lead (Jeet Kune Do)', source: 'Tao of Jeet Kune Do / Wikimedia Commons' };
    }

    // 15. CAPOEIRA
    if (disc === 'capoeira') {
      if (text.includes('armada') || text.includes('queixada') || text.includes('martelo')) return { path: './images/web/tech/capoeira_armada.jpg', title: 'Armada, Queixada & Coups de Pied Capoeira', source: 'Capoeira / Bing Images' };
      if (text.includes('cocorinha') || text.includes('esquiva')) return { path: './images/web/tech/capoeira_cocorinha.jpg', title: 'Cocorinha & Esquiva Baixa (Capoeira)', source: 'Capoeira / Bing Images' };
      if (text.includes('ginga')) return { path: './images/web/capoeira_ginga.jpg', title: 'Ginga (Mouvement Fondamental Capoeira)', source: 'Abadá-Capoeira / Wikimedia Commons' };
      if (text.includes('rasteira')) return { path: './images/web/capoeira_rasteira.jpg', title: 'Rasteira (Balayage Capoeira)', source: 'Capoeira / Wikimedia Commons' };
      if (text.includes('aú') || text.includes('au')) return { path: './images/web/capoeira_au.jpg', title: 'Aú Batido (Roue Acrobatique Capoeira)', source: 'Capoeira / Wikimedia Commons' };
      return { path: './images/web/capoeira_meialua.jpg', title: 'Meia-Lua de Compasso (Capoeira)', source: 'Capoeira / Wikimedia Commons' };
    }

    // 16. AÏKIDO
    if (disc === 'aikido') {
      if (text.includes('irimi')) return { path: './images/web/tech/aikido_irimi.jpg', title: 'Irimi-Nage (Projection par Entrée Aïkido)', source: 'Aïkido Aikikai / Bing Images' };
      if (text.includes('nikyo')) return { path: './images/web/tech/aikido_nikyo.jpg', title: 'Nikyo (Deuxième Principe — Clé de Poignet Aïkido)', source: 'Aïkido / Bing Images' };
      if (text.includes('sankyo')) return { path: './images/web/tech/aikido_sankyo.jpg', title: 'Sankyo (Troisième Principe — Torsion Spirale Aïkido)', source: 'Aïkido / Bing Images' };
      if (text.includes('kote-gaeshi')) return { path: './images/web/aikido_kotegaeshi.jpg', title: 'Kote-Gaeshi (Retournement du Poignet Aïkido)', source: 'Morito Suganuma — Aïkido / Wikimedia Commons' };
      return { path: './images/web/aikido_shihonage.jpg', title: 'Shiho-Nage & Ikkyo (Aïkido)', source: 'Aïkido / Wikimedia Commons' };
    }

    const family = this.detectFamily(categoryKey, tech);
    if (family === 'clinch_projection') return { path: './images/web/seoi_nage.jpg', title: 'Projection & Contrôle', source: 'Wikimedia Commons' };
    if (family === 'defense_blocage') return { path: './images/web/blocage_boxe.jpg', title: 'Défense & Blocage', source: 'Wikimedia Commons' };
    return { path: './images/web/cross_delmas.jpg', title: 'Frappe Fondamentale', source: 'Wikimedia Commons' };
  }

  /**
   * Rend le Schéma Humain Anatomique HD à 2 Adversaires
   */
  static renderSVG(family, tech) {
    return HumanDiagramRenderer.render(family, tech);
  }
}
