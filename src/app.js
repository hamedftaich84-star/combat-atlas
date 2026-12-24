/**
 * Application Principale Combat Atlas — Version Didactique (ES Modules)
 * Feuille de Route (Grapplearts) • Drills & Styles (Chok Dee) • Académie MMA • Quiz Dojo
 */

import { RoadmapManager } from './roadmap.js';
import { ChokDeeManager } from './chokdee_drills.js';
import { MmaAcademyManager } from './mma_academy.js';
import { VirtualDojo } from './dojo.js';

class CombatAtlasApp {
  constructor() {
    this.currentTab = 'roadmap';
    this.sections = ['roadmap', 'chokdee', 'mma', 'dojo'];

    this.initFullscreen();
    this.initNavigation();

    // Initialisation des modules didactiques
    this.roadmap = new RoadmapManager();
    this.chokdee = new ChokDeeManager();
    this.mma = new MmaAcademyManager();
    this.dojo = new VirtualDojo('dojoCard', 'dojoXpBadge');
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
}

window.addEventListener('DOMContentLoaded', () => {
  window.__combatAtlas = new CombatAtlasApp();
});
