/**
 * Application Principale Combat Atlas — Version Didactique (ES Modules)
 * Parcours Feuille de Route (Méthode Grapplearts) • Quiz Dojo • Fight Timer
 */

import { RoadmapManager } from './roadmap.js';
import { VirtualDojo } from './dojo.js';
import { FightTimer } from './timer.js';

class CombatAtlasApp {
  constructor() {
    this.currentTab = 'roadmap';
    this.sections = ['roadmap', 'dojo', 'timer'];

    this.initAudioUnlock();
    this.initFullscreen();
    this.initNavigation();

    // Initialisation des modules essentiels et didactiques
    this.roadmap = new RoadmapManager();
    this.dojo = new VirtualDojo('dojoCard', 'dojoXpBadge');
    this.timer = new FightTimer();

    this.bindTimerUI();
  }

  initNavigation() {
    this.sections.forEach(s => {
      const btn = document.getElementById('nav-' + s);
      if (btn) {
        btn.addEventListener('click', () => this.switchTab(s));
      }
      const mobBtn = document.getElementById('mob-' + s);
      if (mobBtn) {
        mobBtn.addEventListener('click', () => this.switchTab(s));
      }
    });
  }

  switchTab(tabId) {
    this.currentTab = tabId;
    this.sections.forEach(s => {
      const el = document.getElementById('section-' + s);
      const btnDesktop = document.getElementById('nav-' + s);
      const btnMobile = document.getElementById('mob-' + s);

      if (s === tabId) {
        if (el) el.classList.remove('hidden');
        if (btnDesktop) {
          btnDesktop.classList.add('tab-btn-active');
          btnDesktop.classList.remove('text-slate-400');
        }
        if (btnMobile) {
          btnMobile.classList.add('mob-tab-active');
          btnMobile.classList.remove('text-slate-400');
        }
      } else {
        if (el) el.classList.add('hidden');
        if (btnDesktop) {
          btnDesktop.classList.remove('tab-btn-active');
          btnDesktop.classList.add('text-slate-400');
        }
        if (btnMobile) {
          btnMobile.classList.remove('mob-tab-active');
          btnMobile.classList.add('text-slate-400');
        }
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  initAudioUnlock() {
    let unlocked = false;
    const unlock = () => {
      if (unlocked) return;
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        unlocked = true;
      } catch (e) {}
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('click', unlock);
    };
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('click', unlock, { passive: true });
  }

  initFullscreen() {
    const fsBtn = document.getElementById('fullscreenBtn');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
          const icon = document.getElementById('fullscreenIcon');
          if (icon) icon.innerText = '⤓';
        } else {
          if (document.exitFullscreen) {
            document.exitFullscreen();
            const icon = document.getElementById('fullscreenIcon');
            if (icon) icon.innerText = '⛶';
          }
        }
      });
    }
  }

  bindTimerUI() {
    document.getElementById('timerToggleBtn')?.addEventListener('click', () => this.timer.toggle());
    document.getElementById('resetTimerBtn')?.addEventListener('click', () => this.timer.reset());

    document.getElementById('preset-boxe')?.addEventListener('click', () => this.timer.setPreset('boxe'));
    document.getElementById('preset-muay')?.addEventListener('click', () => this.timer.setPreset('muay'));
    document.getElementById('preset-tabata')?.addEventListener('click', () => this.timer.setPreset('tabata'));

    document.getElementById('voiceCoachToggle')?.addEventListener('change', (e) => {
      this.timer.voiceCoachEnabled = e.target.checked;
      if (!e.target.checked && 'speechSynthesis' in window) window.speechSynthesis.cancel();
      else if (this.timer.running) this.timer.startVoiceLoop();
    });

    document.getElementById('voiceModeCombos')?.addEventListener('click', () => this.timer.setVoiceMode('combos'));
    document.getElementById('voiceModeCallout')?.addEventListener('click', () => this.timer.setVoiceMode('callout'));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__combatAtlas = new CombatAtlasApp();
});
