/**
 * Dojo de Sparring Virtuel (Quiz Didactique de Mise en Situation)
 * Inspiré de la méthode Grapplearts (Stephan Kesting) et des réflexes tactiques
 */

export class VirtualDojo {
  constructor(cardContainerId, xpBadgeId) {
    this.container = document.getElementById(cardContainerId);
    this.xpBadge = document.getElementById(xpBadgeId);
    this.currentIdx = 0;
    this.xp = 0;

    this.scenarios = [
      {
        category: "Feuille de Route • La Montée (Full Mount)",
        title: "Vous êtes coincé sous la Montée adverse",
        description: "L'adversaire est assis sur votre torse et commence à isoler votre bras gauche. Quel est votre premier réflexe pédagogique ?",
        options: [
          {
            text: "A. Pousser de toutes vos forces sur sa poitrine avec les bras tendus",
            correct: false,
            exp: "Erreur classique du débutant ! Tendre les bras vers le haut offre une Clé de Bras (Armbar) immédiate."
          },
          {
            text: "B. Coller les coudes aux côtes, bloquer un bras et un pied puis ponter (Upa)",
            correct: true,
            exp: "Exact ! En gardant les coudes rentrés, vous protégez vos bras et créez un déséquilibre complet par le pontage (Trap & Roll)."
          },
          {
            text: "C. Tourner le dos à plat ventre pour fuir la pression",
            correct: false,
            exp: "Donner son dos fait passer l'adversaire au Rang #1 de la hiérarchie (Contrôle du Dos), la pire situation possible."
          }
        ]
      },
      {
        category: "Feuille de Route • Contrôle Latéral (100 Kilos)",
        title: "Bloqué en-dessous en Contrôle Latéral",
        description: "Votre adversaire a passé votre garde et plaque sa poitrine sur la vôtre. Comment recréer de l'espace efficacement ?",
        options: [
          {
            text: "A. Installer des cadres (avant-bras au cou et à la hanche) puis faire une crevette",
            correct: true,
            exp: "Parfait ! Utilisez la structure osseuse de vos avant-bras (frames) et reculez VOS hanches (shrimping) pour insérer le genou et reprendre la garde."
          },
          {
            text: "B. Enserrer la tête de l'adversaire par-dessus son épaule",
            correct: false,
            exp: "C'est un faux contrôle qui ne stoppe pas la pression et vous expose au Von Flue Choke ou au passage en Montée."
          },
          {
            text: "C. Pousser vers le plafond avec la force des biceps",
            correct: false,
            exp: "Vous allez vite vous épuiser sans déplacer le poids adverse et vous exposerez vos bras à une Americana ou Kimura."
          }
        ]
      },
      {
        category: "Feuille de Route • La Tortue (Turtle)",
        title: "Vous venez de passer en Position Tortue",
        description: "Pour éviter d'être immobilisé à plat dos, vous vous êtes mis sur les genoux et les coudes. Quelle est la règle d'or de Grapplearts ?",
        options: [
          {
            text: "A. Rester bien serré en boule jusqu'à la fin du round",
            correct: false,
            exp: "La Tortue n'est jamais une position de repos ! L'adversaire va insérer ses crochets pour prendre votre dos ou placer un Clock Choke."
          },
          {
            text: "B. Fermer l'espace coudes-genoux et sortir immédiatement (Sit-out ou retour en garde)",
            correct: true,
            exp: "Bravo ! La Tortue est une position de transition : on protège le cou/hanches et on revient tout de suite face à l'adversaire."
          },
          {
            text: "C. Tendre un bras loin devant pour attraper son pied",
            correct: false,
            exp: "Ouvrir le bras laisse immédiatement un passage libre sous l'aisselle pour la ceinture de sécurité (Seatbelt)."
          }
        ]
      },
      {
        category: "Feuille de Route • La Garde Fermée",
        title: "Défense sur Clé de Bras (Armbar) depuis la Garde",
        description: "Vous êtes au-dessus dans sa garde fermée. Il pivote ses hanches et passe sa jambe devant votre visage pour verrouiller votre coude.",
        options: [
          {
            text: "A. Tirer son bras droit en arrière en ligne droite",
            correct: false,
            exp: "Tirer en ligne droite tend justement le bras et aide l'adversaire à finaliser le levier sur votre coude."
          },
          {
            text: "B. Empiler l'adversaire (Stack) en avançant votre poids et dégager le coude",
            correct: true,
            exp: "Excellent ! En mettant votre poids sur ses hanches (empilement), vous bloquez l'extension de son bassin et libérez votre bras."
          },
          {
            text: "C. Se laisser tomber sur le côté pour casser sa prise",
            correct: false,
            exp: "Tomber sur le côté accentue l'angle d'extension et accélère la soumission."
          }
        ]
      },
      {
        category: "Lutte & Défense d'Amenée au Sol",
        title: "Tentative d'Amenée au Sol en Double Leg",
        description: "Debout, l'adversaire baisse brusquement son niveau et plonge vers vos deux genoux pour vous projeter.",
        options: [
          {
            text: "A. Sprawl explosif : projeter les hanches loin en arrière et peser sur ses épaules",
            correct: true,
            exp: "Parfait ! Le Sprawl dérobe vos jambes et écrase la posture adverse vers le tapis."
          },
          {
            text: "B. Reculer tout droit en essayant de frapper au visage",
            correct: false,
            exp: "En reculant droit, vous perdez vos appuis et la poussée adverse vous renverse facilement."
          },
          {
            text: "C. Attraper son dos à deux mains en restant droit",
            correct: false,
            exp: "Sans dégager vos hanches, vos jambes restent piégées et vous serez projeté au sol."
          }
        ]
      },
      {
        category: "Pieds-Poings & Esquive",
        title: "Attaque en Overhand Plongeant Adverse",
        description: "L'adversaire déclenche un large coup plongeant du bras arrière (Overhand) en engageant tout son poids vers l'avant.",
        options: [
          {
            text: "A. Rester figé en ligne droite derrière sa garde",
            correct: false,
            exp: "Un overhand lourd peut contourner ou traverser une garde statique et vous déséquilibrer."
          },
          {
            text: "B. Esquive rotative sous le bras (Duck-under / Bob & Weave) et prise d'angle",
            correct: true,
            exp: "Très bien joué ! Passer sous la trajectoire circulaire vous place instantanément hors de danger et en position dominante de contre."
          },
          {
            text: "C. Tenter un coup de pied sauté",
            correct: false,
            exp: "Quitter le sol face à un coup lourd vous expose à une perte totale d'équilibre."
          }
        ]
      }
    ];

    this.render();
  }

  render() {
    if (!this.container) return;
    const sc = this.scenarios[this.currentIdx];

    this.container.innerHTML = `
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 font-bold">
            SCÉNARIO #${this.currentIdx + 1} / ${this.scenarios.length}
          </span>
          <span class="text-[10px] font-mono text-cyan-400">${sc.category}</span>
        </div>
        <h3 class="text-lg sm:text-xl font-bold font-hud text-white">${sc.title}</h3>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${sc.description}</p>
      </div>

      <div class="space-y-2.5 pt-2">
        ${sc.options.map((opt, i) => `
          <button data-opt="${i}" class="dojo-opt-btn w-full text-left p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 text-xs sm:text-sm text-slate-200 transition active:scale-[0.99] cursor-pointer">
            ${opt.text}
          </button>
        `).join('')}
      </div>

      <div id="dojoFeedback" class="hidden p-4 rounded-xl text-xs sm:text-sm space-y-2.5"></div>
    `;

    this.container.querySelectorAll('.dojo-opt-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const optIdx = parseInt(e.currentTarget.getAttribute('data-opt'), 10);
        this.answer(optIdx);
      });
    });
  }

  answer(optIdx) {
    const sc = this.scenarios[this.currentIdx];
    const opt = sc.options[optIdx];
    const fb = document.getElementById('dojoFeedback');
    if (!fb) return;

    fb.classList.remove('hidden');

    if (opt.correct) {
      this.xp += 100;
      if (this.xpBadge) this.xpBadge.innerText = `${this.xp} XP`;
      fb.className = 'p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 space-y-2.5';
      fb.innerHTML = `
        <div class="font-bold flex items-center gap-2">✅ BON RÉFLEXE PÉDAGOGIQUE (+100 XP)</div>
        <p class="leading-relaxed">${opt.exp}</p>
        <button id="nextDojoBtn" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs active:scale-95 transition">Scénario Suivant →</button>
      `;
      document.getElementById('nextDojoBtn')?.addEventListener('click', () => {
        this.currentIdx = (this.currentIdx + 1) % this.scenarios.length;
        this.render();
      });
    } else {
      fb.className = 'p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-200 space-y-2.5';
      fb.innerHTML = `
        <div class="font-bold flex items-center gap-2">❌ PIÈGE CLASSIQUE À ÉVITER</div>
        <p class="leading-relaxed">${opt.exp}</p>
        <button id="retryDojoBtn" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs active:scale-95 transition">Réessayer</button>
      `;
      document.getElementById('retryDojoBtn')?.addEventListener('click', () => {
        this.render();
      });
    }
  }
}
