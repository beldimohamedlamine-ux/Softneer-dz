import { getLanguage } from './i18n/engine.js';

const ICONS = {
  dashboard: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1"></rect><rect x="14" y="3" width="7" height="5" rx="1"></rect><rect x="14" y="12" width="7" height="9" rx="1"></rect><rect x="3" y="16" width="7" height="5" rx="1"></rect></svg>',
  workforce: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
  operations: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>',
  payroll: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>',
  studio: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
  admin: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>'
};

const MINI_ICONS = {
  dashboard: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
  workforce: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"></circle><path d="M6 20v-2a4 4 0 0 1 8 0v2"></path></svg>',
  operations: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>',
  payroll: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
  studio: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M9 12l2 2 4-4"></path></svg>',
  admin: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>'
};

const MODULES = [
  {
    id: 'dashboard',
    code: '01',
    slot: 'top',
    badge: 'ACTIF',
    tone: 'emerald',
    pathD: 'M 460 198 C 460 165, 460 155, 460 132',
    dur: '2.4s',
    fr: {
      short: 'Dashboard & Analytique',
      title: 'Tableau de Bord & Analytique RH',
      desc: 'KPIs effectifs/congés temps réel, alertes CNAS 10j et périodes d’essai (15j), exports Excel et PowerPoint (.pptx) 16:9.',
      specs: [
        { k: 'Analytique', v: 'KPIs Temps Réel' },
        { k: 'Alertes', v: 'CNAS 10j · Essai 15j' },
        { k: 'Exports', v: '.xlsx & .pptx 16:9' }
      ]
    },
    en: {
      short: 'Dashboard & Analytics',
      title: 'HR Dashboard & Analytics',
      desc: 'Real-time headcount/leave KPIs, 10-day CNAS & 15-day probation alerts, Excel and 16:9 PowerPoint (.pptx) exports.',
      specs: [
        { k: 'Analytics', v: 'Real-Time KPIs' },
        { k: 'Alerts', v: '10d CNAS · 15d Trial' },
        { k: 'Exports', v: '.xlsx & 16:9 .pptx' }
      ]
    },
    ar: {
      short: 'لوحة القيادة',
      title: 'لوحة القيادة والتحليلات',
      desc: 'مؤشرات التعداد والإجازات الفورية، تنبيهات CNAS (10 أيام) وفترة التجربة (15 يوماً)، وتصدير Excel وPowerPoint.',
      specs: [
        { k: 'التحليلات', v: 'مؤشرات فورية' },
        { k: 'التنبيهات', v: 'CNAS · فترة التجربة' },
        { k: 'التصدير', v: '.xlsx و .pptx 16:9' }
      ]
    }
  },
  {
    id: 'payroll',
    code: '04',
    slot: 'left-top',
    badge: 'LF 2022',
    tone: 'cyan',
    pathD: 'M 402 246 C 325 246, 305 158, 226 158',
    dur: '2.8s',
    fr: {
      short: 'Paie LF 2022 & CNAS',
      title: 'Paie LF 2022 & Déclarations Légales',
      desc: 'Calcul PC Paie DLG / IRG progressif, prêts jusqu’à 60 mensualités, rotations 3x8, DAC/DAS, G50/G29 et virements bancaires/CCP.',
      specs: [
        { k: 'Moteur', v: 'IRG LF 2022 · PC Paie' },
        { k: 'Cotisations', v: 'CNAS 9 % / 26 %' },
        { k: 'Déclarations', v: 'DAC/DAS · G50/G29' }
      ]
    },
    en: {
      short: 'LF 2022 Payroll',
      title: 'LF 2022 Payroll & Legal Filings',
      desc: 'PC Paie DLG / progressive IRG engine, up to 60-month loans, 3x8 shifts, DAC/DAS, G50/G29, and bank/CCP transfers.',
      specs: [
        { k: 'Engine', v: 'LF 2022 IRG · DLG' },
        { k: 'Social', v: 'CNAS 9% / 26%' },
        { k: 'Filings', v: 'DAC/DAS · G50/G29' }
      ]
    },
    ar: {
      short: 'الأجور والتصريحات',
      title: 'الأجور (ق.م 2022) والتصريحات القانونية',
      desc: 'حساب الأجور والضريبة على الدخل، القروض حتى 60 شهراً، التناوب 3x8، وتصريحات DAC/DAS وG50/G29.',
      specs: [
        { k: 'المحرك', v: 'IRG قانون المالية 2022' },
        { k: 'الاشتراكات', v: 'CNAS 9% / 26%' },
        { k: 'التصريحات', v: 'DAC/DAS · G50/G29' }
      ]
    }
  },
  {
    id: 'operations',
    code: '03',
    slot: 'left-bot',
    badge: '-85%',
    tone: 'emerald',
    pathD: 'M 402 276 C 325 276, 305 362, 226 362',
    dur: '2.5s',
    fr: {
      short: 'Demandes & Congés',
      title: 'Hub Demandes, Présences & Intérim',
      desc: 'Validation multi-niveaux jusqu’à 85 % plus rapide, délégation intérimaire bornée, notes RH avec accusés de lecture et plafonds 8h/sem.',
      specs: [
        { k: 'Workflow', v: 'N+1 -> RH (-85 % délai)' },
        { k: 'Continuité', v: 'Intérim Borné' },
        { k: 'Conformité', v: 'Plafond 8h/sem · 35h' }
      ]
    },
    en: {
      short: 'Requests & Leave',
      title: 'Requests Hub, Attendance & Acting',
      desc: 'Multi-level approvals up to 85% faster, bounded acting delegation, HR memos with read receipts, and 8h/wk caps.',
      specs: [
        { k: 'Workflow', v: 'N+1 -> HR (-85% time)' },
        { k: 'Continuity', v: 'Bounded Acting' },
        { k: 'Compliance', v: '8h/wk · 35h/mo Cap' }
      ]
    },
    ar: {
      short: 'الطلبات والإجازات',
      title: 'مركز الطلبات، الحضور والنيابة',
      desc: 'مصادقة متعددة المستويات أسرع بنسبة 85%، تفويض مؤقت محدد، مذكرات إدارية مع إشعار القراءة.',
      specs: [
        { k: 'سير العمل', v: 'أسرع بنسبة 85%' },
        { k: 'الاستمرارية', v: 'تفويض مؤقت محدد' },
        { k: 'المطابقة', v: 'سقف 8 سا/أسبوع' }
      ]
    }
  },
  {
    id: 'studio',
    code: '05',
    slot: 'bottom',
    badge: 'LOI 15-04',
    tone: 'navy',
    pathD: 'M 460 322 C 460 355, 460 365, 460 388',
    dur: '2.9s',
    fr: {
      short: 'Documents & Loi 15-04',
      title: 'Documents .docx & Signature Loi 15-04',
      desc: 'Import de modèles Word (.docx) auto-remplis, signature et cachet électroniques certifiés avec horodatage UTC, SHA-256 et QR Code.',
      specs: [
        { k: 'Modèles', v: 'Word (.docx) Auto-fill' },
        { k: 'Signature', v: 'Cachet Loi 15-04' },
        { k: 'Preuve', v: 'UTC · SHA-256 · QR' }
      ]
    },
    en: {
      short: 'Docs & Law 15-04',
      title: 'Word (.docx) Studio & Law 15-04 e-Sign',
      desc: 'Auto-filled Word (.docx) templates, certified electronic signature & stamp with UTC timestamp, SHA-256, and QR Code.',
      specs: [
        { k: 'Templates', v: 'Word (.docx) Auto-fill' },
        { k: 'Signature', v: 'Law 15-04 Certified' },
        { k: 'Proof', v: 'UTC · SHA-256 · QR' }
      ]
    },
    ar: {
      short: 'الوثائق والتوقيع',
      title: 'استوديو الوثائق والتوقيع الإلكتروني',
      desc: 'استيراد قوالب Word (.docx) وتعبئتها تلقائياً مع التوقيع والختم الإلكتروني (قانون 15-04) وختم الوقت UTC.',
      specs: [
        { k: 'القوالب', v: 'Word (.docx) تلقائي' },
        { k: 'التوقيع', v: 'معتمد قانون 15-04' },
        { k: 'الإثبات', v: 'UTC · SHA-256 · QR' }
      ]
    }
  },
  {
    id: 'workforce',
    code: '02',
    slot: 'right-bot',
    badge: 'SCELLÉ',
    tone: 'cyan',
    pathD: 'M 518 276 C 595 276, 615 362, 694 362',
    dur: '2.6s',
    fr: {
      short: 'Effectifs & Registres',
      title: 'Effectifs, Organigramme & Registres',
      desc: 'Dossiers CDI/CDD (NSS, NIN, RIB/CCP), organigramme interactif N+1/N-1 et registres légaux PDF scellés SHA-256 + QR Code.',
      specs: [
        { k: 'Dossiers', v: 'CDI / CDD · NSS / NIN' },
        { k: 'Structure', v: 'Organigramme N+1/N-1' },
        { k: 'Intégrité', v: 'Registre SHA-256 + QR' }
      ]
    },
    en: {
      short: 'Workforce & Registers',
      title: 'Workforce, Org Chart & Registers',
      desc: 'Employee records (NSS, NIN, RIB/CCP), interactive N+1/N-1 org chart, and SHA-256 + QR sealed legal PDF registers.',
      specs: [
        { k: 'Records', v: 'CDI / CDD · NSS / NIN' },
        { k: 'Hierarchy', v: 'N+1/N-1 Org Chart' },
        { k: 'Integrity', v: 'SHA-256 + QR PDF' }
      ]
    },
    ar: {
      short: 'التعداد والسجلات',
      title: 'التعداد، الهيكل التنظيمي والسجلات',
      desc: 'ملفات الموظفين، الهيكل التنظيمي التفاعلي N+1/N-1 والسجلات القانونية PDF المختومة بـ SHA-256 ورمز QR.',
      specs: [
        { k: 'الملفات', v: 'CDI / CDD · NSS' },
        { k: 'الهيكل', v: 'تفاعلي N+1/N-1' },
        { k: 'المصداقية', v: 'ختم SHA-256 + QR' }
      ]
    }
  },
  {
    id: 'admin',
    code: '06',
    slot: 'right-top',
    badge: 'SYNC ZK',
    tone: 'emerald',
    pathD: 'M 518 246 C 595 246, 615 158, 694 158',
    dur: '2.3s',
    fr: {
      short: 'Biométrie ZKTeco',
      title: 'Biométrie ZKTeco, RBAC & Sécurité',
      desc: 'Collecte directe ZK Devices/Logs, permissions granulaires RBAC, recherche FR/EN, 10 thèmes et souveraineté PostgreSQL en Algérie.',
      specs: [
        { k: 'Biométrie', v: 'ZKTeco Direct Sync' },
        { k: 'Accès', v: 'RBAC Granulaire' },
        { k: 'Socle', v: 'PostgreSQL · Algérie' }
      ]
    },
    en: {
      short: 'ZKTeco Biometrics',
      title: 'ZKTeco Biometrics, RBAC & Security',
      desc: 'Direct ZK Devices/Logs sync, granular RBAC permissions, FR/EN search, 10 themes, and Algerian PostgreSQL sovereignty.',
      specs: [
        { k: 'Biometrics', v: 'ZKTeco Direct Sync' },
        { k: 'Access', v: 'Granular RBAC' },
        { k: 'Core', v: 'PostgreSQL · Algeria' }
      ]
    },
    ar: {
      short: 'البصمة ZKTeco',
      title: 'البيومترية ZKTeco والصلاحيات والأمان',
      desc: 'ربط مباشر مع أجهزة ZKTeco، صلاحيات RBAC دقيقة، بحث ثنائي اللغة، واستضافة سيادية PostgreSQL بالجزائر.',
      specs: [
        { k: 'البيومترية', v: 'ربط ZKTeco مباشر' },
        { k: 'الصلاحيات', v: 'RBAC دقيق' },
        { k: 'النواة', v: 'PostgreSQL · الجزائر' }
      ]
    }
  }
];

const UI_COPY = {
  fr: {
    syncBtn: 'Sync Globale',
    tourPlay: 'Tour auto',
    tourPause: 'Pause'
  },
  en: {
    syncBtn: 'Global Sync',
    tourPlay: 'Auto tour',
    tourPause: 'Pause'
  },
  ar: {
    syncBtn: 'مزامنة شاملة',
    tourPlay: 'جولة تلقائية',
    tourPause: 'إيقاف'
  }
};

export function initHrmLiveSimulator() {
  const host = document.querySelector('[data-hrm-live-sim]');
  if (!host || host.dataset.hubInit === 'true') return;
  host.dataset.hubInit = 'true';

  const rootPrefix = document.body?.dataset?.rootPrefix || '.';
  const logoSrc = rootPrefix === '.' ? './public/assets/brand/logo-mark.png' : `${rootPrefix}/public/assets/brand/logo-mark.png`;

  const state = {
    activeId: 'payroll',
    hoveredId: null,
    tourPlaying: false,
    tourTimer: null,
    pulsing: false
  };

  function stopTour() {
    if (state.tourTimer) {
      window.clearInterval(state.tourTimer);
      state.tourTimer = null;
    }
    state.tourPlaying = false;
  }

  function startTour() {
    stopTour();
    state.tourPlaying = true;
    state.tourTimer = window.setInterval(() => {
      const idx = MODULES.findIndex((m) => m.id === state.activeId);
      state.activeId = MODULES[(idx + 1) % MODULES.length].id;
      render();
    }, 3200);
  }

  function triggerPulse() {
    state.pulsing = true;
    render();
    window.setTimeout(() => {
      state.pulsing = false;
      render();
    }, 900);
  }

  function render() {
    const lang = getLanguage();
    const ui = UI_COPY[lang] || UI_COPY.fr;
    const focusId = state.hoveredId || state.activeId;
    const activeMod = MODULES.find((m) => m.id === state.activeId) || MODULES[0];
    const loc = activeMod[lang] || activeMod.fr;

    host.innerHTML = `
      <div class="hrm-hub-shell">
        <div class="hrm-hub-stage${state.pulsing ? ' is-pulsing' : ''}">
          <div class="hrm-hub-actions">
            <button type="button" class="hrm-hub-act-btn" data-hub-sync>${ui.syncBtn}</button>
            <button type="button" class="hrm-hub-act-btn${state.tourPlaying ? ' is-active' : ''}" data-hub-tour>
              ${state.tourPlaying ? ui.tourPause : ui.tourPlay}
            </button>
          </div>

          <svg class="hrm-hub-svg" viewBox="0 0 920 520" preserveAspectRatio="none" aria-hidden="true">
            ${MODULES.map((m) => {
              const isLit = m.id === focusId || state.pulsing;
              return `
                <g class="hrm-hub-wire${isLit ? ' is-lit' : ''}">
                  <path id="wire-${m.id}" d="${m.pathD}" />
                  <circle r="${isLit ? '4.5' : '3.2'}">
                    <animateMotion dur="${isLit ? '1.35s' : m.dur}" repeatCount="indefinite" path="${m.pathD}" />
                  </circle>
                </g>
              `;
            }).join('')}
          </svg>

          <button type="button" class="hrm-hub-center" data-hub-sync aria-label="HRM+ Core — ${ui.syncBtn}">
            <span class="hrm-hub-ripple" aria-hidden="true"></span>
            <img src="${logoSrc}" alt="HRM+ Softneer" width="38" height="38">
            <strong>HRM+</strong>
          </button>

          <div class="hrm-hub-cards">
            ${MODULES.map((m) => {
              const mLoc = m[lang] || m.fr;
              const isActive = m.id === state.activeId;
              return `
                <button
                  type="button"
                  class="hrm-hub-card hrm-hub-slot--${m.slot}${isActive ? ' is-active' : ''}"
                  data-hub-card="${m.id}"
                  aria-pressed="${isActive ? 'true' : 'false'}"
                >
                  <span class="hrm-hub-mini" aria-hidden="true">${MINI_ICONS[m.id]}</span>
                  <span class="hrm-hub-icon">${ICONS[m.id]}</span>
                  <span class="hrm-hub-label">${mLoc.short}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="hrm-hub-inspector">
          <div class="hrm-hub-detail">
            <div class="hrm-hub-detail-head">
              <span class="hrm-hub-detail-code">${activeMod.code} · ${loc.short}</span>
              <span class="hrm-hub-pill is-${activeMod.tone}">${activeMod.badge}</span>
            </div>
            <h3 class="hrm-hub-detail-title">${loc.title}</h3>
            <p class="hrm-hub-detail-desc">${loc.desc}</p>
          </div>

          <div class="hrm-hub-meta">
            <div class="hrm-hub-specs">
              ${loc.specs.map((s) => `
                <div class="hrm-hub-spec">
                  <span>${s.k}</span>
                  <strong>${s.v}</strong>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-hub-card]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopTour();
        state.activeId = btn.dataset.hubCard;
        render();
      });
      btn.addEventListener('mouseenter', () => {
        state.hoveredId = btn.dataset.hubCard;
        host.querySelectorAll('.hrm-hub-wire').forEach((w, idx) => {
          w.classList.toggle('is-lit', MODULES[idx].id === state.hoveredId || MODULES[idx].id === state.activeId);
        });
      });
      btn.addEventListener('mouseleave', () => {
        state.hoveredId = null;
        host.querySelectorAll('.hrm-hub-wire').forEach((w, idx) => {
          w.classList.toggle('is-lit', MODULES[idx].id === state.activeId);
        });
      });
    });

    host.querySelectorAll('[data-hub-sync]').forEach((btn) => {
      btn.addEventListener('click', triggerPulse);
    });

    host.querySelector('[data-hub-tour]')?.addEventListener('click', () => {
      if (state.tourPlaying) stopTour();
      else startTour();
      render();
    });
  }

  window.addEventListener('softneer:langchange', render);
  render();
}
