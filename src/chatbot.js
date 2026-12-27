import { getLanguage } from './i18n/engine.js';

/**
 * URL du proxy Cloudflare Worker (ex: 'https://softneer-chat.<compte>.workers.dev/chat').
 * IMPORTANT : Ne jamais placer de clé API IA ici. La clé GEMINI_API_KEY reste uniquement
 * dans les secrets chiffrés Cloudflare (`npx wrangler secret put GEMINI_API_KEY`).
 */
export const CHAT_API_URL = 'https://softneer-chat.softneer-dz.workers.dev/chat';

const STORAGE_KEY = 'softneer_chat_v1';
const MAX_HISTORY = 20;

const ROBOT_SVG = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="2" x2="12" y2="5"></line><circle cx="12" cy="2" r="1" fill="currentColor"></circle><rect x="4" y="6" width="16" height="12" rx="4"></rect><line x1="2" y1="11" x2="4" y2="11"></line><line x1="20" y1="11" x2="22" y2="11"></line><circle cx="9.5" cy="11.5" r="1" fill="currentColor"></circle><circle cx="14.5" cy="11.5" r="1" fill="currentColor"></circle><path d="M9 15h6"></path></svg>`;
const RESET_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>`;
const CLOSE_SVG = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
const SEND_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`;

const UI_TEXT = {
  fr: {
    title: 'Assistant Softneer',
    subtitle: 'En ligne · Réponses rapides',
    openLabel: 'Ouvrir l’assistant Softneer',
    resetLabel: 'Nouvelle conversation',
    closeLabel: 'Fermer l’assistant',
    sendLabel: 'Envoyer',
    placeholder: 'Posez votre question sur HRM+, Nexére, Sites Web…',
    welcome: 'Bonjour ! Je suis l’assistant Softneer. Posez-moi vos questions sur **HRM+**, **Nexére ERP**, nos **Sites Web** ou le **déploiement**.',
    sourcesLabel: 'Sources :',
    chips: [
      { label: 'HRM+ & Paie', query: 'Parle-moi de HRM+, la paie algérienne et la biométrie ZKTeco.' },
      { label: 'Nexére ERP', query: 'C’est quoi Nexére ERP et la passerelle avec HRM+ ?' },
      { label: 'Sites Web', query: 'Quels types de sites web créez-vous chez Softneer ?' },
      { label: 'Tarifs & Contact', query: 'Comment demander un devis ou contacter Softneer ?' }
    ]
  },
  en: {
    title: 'Softneer Assistant',
    subtitle: 'Online · Fast answers',
    openLabel: 'Open Softneer assistant',
    resetLabel: 'New conversation',
    closeLabel: 'Close assistant',
    sendLabel: 'Send',
    placeholder: 'Ask about HRM+, Nexére ERP, Websites…',
    welcome: 'Hello! I am the Softneer assistant. Ask me anything about **HRM+**, **Nexére ERP**, **Custom Websites**, or **deployment**.',
    sourcesLabel: 'Sources:',
    chips: [
      { label: 'HRM+ & Payroll', query: 'Tell me about HRM+, Algerian payroll, and ZKTeco biometrics.' },
      { label: 'Nexére ERP', query: 'What is Nexére ERP and how does it connect with HRM+?' },
      { label: 'Websites', query: 'What types of websites does Softneer build?' },
      { label: 'Pricing & Contact', query: 'How can I request a quote or contact Softneer?' }
    ]
  },
  ar: {
    title: 'مساعد Softneer',
    subtitle: 'متصل · إجابات سريعة',
    openLabel: 'فتح مساعد Softneer',
    resetLabel: 'محادثة جديدة',
    closeLabel: 'إغلاق المساعد',
    sendLabel: 'إرسال',
    placeholder: 'اطرح سؤالك حول HRM+، Nexére، المواقع الإلكترونية…',
    welcome: 'مرحباً! أنا مساعد Softneer. يمكنك سؤالي حول **HRM+**، **Nexére ERP**، **المواقع الإلكترونية** أو **النشر والاستضافة**.',
    sourcesLabel: 'المصادر:',
    chips: [
      { label: 'HRM+ والأجور', query: 'حدثني عن HRM+ والأجور الجزائرية وربط ZKTeco.' },
      { label: 'Nexére ERP', query: 'ما هو Nexére ERP وكيف يرتبط مع HRM+؟' },
      { label: 'المواقع الإلكترونية', query: 'ما هي أنواع المواقع التي تطورها Softneer؟' },
      { label: 'الأسعار والتواصل', query: 'كيف أطلب عرض سعر أو أتواصل مع Softneer؟' }
    ]
  }
};

function resolveRel(relPath) {
  const prefix = document.body?.dataset?.rootPrefix || '.';
  return prefix === '.' ? `./${relPath}` : `${prefix}/${relPath}`;
}

function localKnowledgeReply(query, lang) {
  const q = query.toLowerCase();

  if (/(hrm|paie|payroll|zkteco|biométrie|biometric|cnas|irg|loi 15-04|docx|بصمة|أجور|موارد)/i.test(q)) {
    const replies = {
      fr: '**HRM+** est notre plateforme RH, paie algérienne et biométrie prête pour l’exploitation (Python Flask & PostgreSQL).\n\n- **6 modules** : Dashboard, Effectifs & registres SHA-256, Hub Demandes (jusqu’à 85 % plus rapide), Paie LF 2022 / PC Paie DLG (CNAS 9%/26%, IRG, DAC/DAS, G50/G29), Studio Word (.docx) + signature Loi 15-04, et Biométrie ZKTeco.',
      en: '**HRM+** is our production-ready Algerian HR, payroll, and ZKTeco biometric platform (Python Flask & PostgreSQL).\n\n- **6 modules**: Analytics Dashboard, Workforce & SHA-256 registers, Requests Hub (up to 85% faster), LF 2022 Payroll (CNAS, IRG, DAC/DAS, G50/G29), Word (.docx) Studio + Law 15-04 e-Sign, and ZKTeco Biometrics.',
      ar: '**HRM+** هي منصتنا الجاهزة للموارد البشرية والأجور الجزائرية والبيومترية (Python Flask و PostgreSQL).\n\n- **6 وحدات**: لوحة القيادة، التعداد والسجلات المختومة بـ SHA-256، مركز الطلبات (أسرع بنسبة 85%)، الأجور (قانون المالية 2022، CNAS، IRG، DAC/DAS، G50/G29)، استوديو Word (.docx) مع التوقيع الإلكتروني (قانون 15-04) وربط ZKTeco.'
    };
    return {
      reply: replies[lang] || replies.fr,
      sources: [{ title: 'HRM+ — RH, Paie & Biométrie', path: 'produits/web-apps/hrm-plus.html' }]
    };
  }

  if (/(nexere|nexére|erp|gmao|dzd|coming soon|qms)/i.test(q)) {
    const replies = {
      fr: '**Nexére ERP** (actuellement en développement · Coming Soon) est notre suite ERP modulaire unifiée pour PME et industrie en dinar algérien (DZD).\n\nIl regroupe **7 pôles natifs** (Finance DZD, Stocks, Ventes/Achats, Qualité, GMAO, Rapports et **HRM+ intégré nativement**) : démarrez avec HRM+ aujourd’hui et migrez vers Nexére sans perte de données.',
      en: '**Nexére ERP** (currently in development · Coming Soon) is our unified modular ERP suite for SMEs and industry in Algerian Dinar (DZD).\n\nIt connects **7 native hubs** (DZD Finance, Inventory, Sales/Purchasing, Quality, CMMS, Reports, and **natively embedded HRM+**) so you can start with HRM+ today and upgrade seamlessly.',
      ar: '**Nexére ERP** (قيد التطوير · قريباً) هو نظام ERP معياري موحد للمؤسسات والصناعة بالدينار الجزائري (DZD).\n\nيضم **7 أقطاب أصلية** (المالية DZD، المخزون، المبيعات/المشتريات، الجودة، صيانة GMAO، التقارير و**HRM+ مدمج أصلياً**)، مما يتيح لك البدء بـ HRM+ اليوم والترقية لاحقاً دون فقدان البيانات.'
    };
    return {
      reply: replies[lang] || replies.fr,
      sources: [{ title: 'Nexére ERP (Coming Soon)', path: 'produits/web-apps/nexere-erp.html' }]
    };
  }

  if (/(site|web|vitrine|landing|e-commerce|ecommerce|pmq|cabex|ahf|موقع|مواقع)/i.test(q)) {
    const replies = {
      fr: 'Softneer conçoit **4 catégories de sites web** sur mesure :\n\n- **One-Page / Landing Page** (1 à 2 sem.)\n- **Vitrine / Catalogue / Corporate** (2 à 4 sem.)\n- **E-commerce / Réservation** (4 à 8 sem.)\n- **Portail Multilingue FR/EN/AR / Simulateur Métier** (4 à 6 sem.)\n\nRéférences récentes : PMQ Services, CAB.EX Algeria et AHF Consulting.',
      en: 'Softneer builds **4 custom website categories**:\n\n- **One-Page / Landing Page** (1–2 weeks)\n- **Showcase / Catalog / Corporate** (2–4 weeks)\n- **E-commerce / Booking** (4–8 weeks)\n- **Multilingual FR/EN/AR Portal / Business Simulator** (4–6 weeks)',
      ar: 'تصمم Softneer **4 فئات من المواقع الإلكترونية** حسب الطلب:\n\n- **صفحة واحدة / صفحة هبوط** (1–2 أسبوع)\n- **موقع تعريفي / كتالوج / مؤسسي** (2–4 أسابيع)\n- **تجارة إلكترونية / حجز** (4–8 أسابيع)\n- **بوابة متعددة اللغات FR/EN/AR / محاكي مهني** (4–6 أسابيع)'
    };
    return {
      reply: replies[lang] || replies.fr,
      sources: [{ title: 'Sites Web Sur Mesure', path: 'produits/sites-web.html' }]
    };
  }

  if (/(héberg|host|on-premise|cloud|sécurit|tarif|prix|devis|délai|contact|whatsapp|email|tel|سعر|تواصل|استضافة)/i.test(q)) {
    const replies = {
      fr: 'Nos logiciels se déploient **On-Premise** (serveur local) ou sur **Cloud dédié isolé**. Les tarifs sont établis sur devis sous **24 à 48h ouvrées**.\n\n- **Téléphone / WhatsApp** : +213 777 46 19 28\n- **Email** : beldimohamedlamine@outlook.com',
      en: 'Our software deploys **On-Premise** (local server) or on an **isolated dedicated Cloud**. Quotes are delivered within **24–48 business hours**.\n\n- **Phone / WhatsApp**: +213 777 46 19 28\n- **Email**: beldimohamedlamine@outlook.com',
      ar: 'تُنشر برامجنا محلياً (**On-Premise**) أو على **سحابة مخصصة معزولة**. يتم تحديد الأسعار عبر عرض سعر خلال **24 إلى 48 ساعة عمل**.\n\n- **الهاتف / واتساب**: +213 777 46 19 28\n- **البريد الإلكتروني**: beldimohamedlamine@outlook.com'
    };
    return {
      reply: replies[lang] || replies.fr,
      sources: [
        { title: 'Contact & Qualification', path: 'contact.html' },
        { title: 'FAQ & Architecture', path: 'faq.html' }
      ]
    };
  }

  const fallback = {
    fr: 'Je peux vous renseigner sur **HRM+** (RH, paie algérienne, biométrie ZKTeco), **Nexére ERP** (Coming Soon), nos **Sites Web sur mesure** ou nos modalités de **déploiement et devis**.\n\nPour un échange direct : **+213 777 46 19 28** ou **beldimohamedlamine@outlook.com**.',
    en: 'I can help with **HRM+** (HR, Algerian payroll, ZKTeco), **Nexére ERP** (Coming Soon), **Custom Websites**, or **deployment & quotes**.\n\nDirect contact: **+213 777 46 19 28** or **beldimohamedlamine@outlook.com**.',
    ar: 'يمكنني مساعدتك بخصوص **HRM+** (الموارد البشرية والأجور وZKTeco)، **Nexére ERP** (قريباً)، **المواقع الإلكترونية** أو **النشر وعروض الأسعار**.\n\nللتواصل المباشر: **+213 777 46 19 28** أو **beldimohamedlamine@outlook.com**.'
  };
  return {
    reply: fallback[lang] || fallback.fr,
    sources: [{ title: 'Contact & Démo', path: 'contact.html' }]
  };
}

function appendFormattedText(container, text) {
  const lines = String(text || '').split('\n');
  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) container.appendChild(document.createElement('br'));
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        const strong = document.createElement('strong');
        strong.textContent = part.slice(2, -2);
        container.appendChild(strong);
      } else if (part) {
        container.appendChild(document.createTextNode(part));
      }
    }
  });
}

export function initChatbot() {
  if (document.querySelector('.softneer-chat-root')) return;

  let history = [];
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) history = parsed.slice(-MAX_HISTORY);
    }
  } catch {
    history = [];
  }

  const saveHistory = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-MAX_HISTORY)));
    } catch {
      // Ignore storage quota issues
    }
  };

  const root = document.createElement('div');
  root.className = 'softneer-chat-root';
  root.setAttribute('data-no-i18n', '');

  const launcher = document.createElement('button');
  launcher.type = 'button';
  launcher.className = 'softneer-chat-launcher';
  launcher.setAttribute('aria-expanded', 'false');
  launcher.innerHTML = ROBOT_SVG;

  const panel = document.createElement('section');
  panel.className = 'softneer-chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.hidden = true;

  const header = document.createElement('div');
  header.className = 'softneer-chat-header';

  const headerLeft = document.createElement('div');
  headerLeft.className = 'softneer-chat-brand';
  const avatar = document.createElement('img');
  avatar.src = resolveRel('public/assets/brand/logo-mark.png');
  avatar.alt = 'Softneer';
  avatar.width = 32;
  avatar.height = 32;
  const titleWrap = document.createElement('div');
  const titleEl = document.createElement('strong');
  titleEl.className = 'softneer-chat-title';
  const subEl = document.createElement('span');
  subEl.className = 'softneer-chat-sub';
  titleWrap.append(titleEl, subEl);
  headerLeft.append(avatar, titleWrap);

  const headerActions = document.createElement('div');
  headerActions.className = 'softneer-chat-header-actions';
  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'softneer-chat-icon-btn';
  resetBtn.innerHTML = RESET_SVG;
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'softneer-chat-icon-btn';
  closeBtn.innerHTML = CLOSE_SVG;
  headerActions.append(resetBtn, closeBtn);
  header.append(headerLeft, headerActions);

  const messagesEl = document.createElement('div');
  messagesEl.className = 'softneer-chat-messages';

  const chipsEl = document.createElement('div');
  chipsEl.className = 'softneer-chat-chips';

  const form = document.createElement('form');
  form.className = 'softneer-chat-form';
  const input = document.createElement('textarea');
  input.className = 'softneer-chat-input';
  input.rows = 1;
  input.maxLength = 800;
  const sendBtn = document.createElement('button');
  sendBtn.type = 'submit';
  sendBtn.className = 'softneer-chat-send';
  sendBtn.innerHTML = SEND_SVG;
  form.append(input, sendBtn);

  panel.append(header, messagesEl, chipsEl, form);
  root.append(panel, launcher);
  document.body.appendChild(root);

  const getCopy = () => UI_TEXT[getLanguage()] || UI_TEXT.fr;

  const renderMessageBubble = (msg) => {
    const row = document.createElement('div');
    row.className = `softneer-chat-msg softneer-chat-msg--${msg.role}`;
    const bubble = document.createElement('div');
    bubble.className = 'softneer-chat-bubble';
    appendFormattedText(bubble, msg.text);

    if (msg.role === 'assistant' && Array.isArray(msg.sources) && msg.sources.length) {
      const srcWrap = document.createElement('div');
      srcWrap.className = 'softneer-chat-sources';
      const lbl = document.createElement('span');
      lbl.textContent = getCopy().sourcesLabel;
      srcWrap.appendChild(lbl);
      for (const s of msg.sources) {
        if (!s?.path) continue;
        const a = document.createElement('a');
        a.href = resolveRel(s.path);
        a.textContent = s.title || s.path;
        srcWrap.appendChild(a);
      }
      bubble.appendChild(srcWrap);
    }

    row.appendChild(bubble);
    messagesEl.appendChild(row);
  };

  const renderAllMessages = () => {
    messagesEl.innerHTML = '';
    const copy = getCopy();
    renderMessageBubble({ role: 'assistant', text: copy.welcome });
    for (const msg of history) {
      renderMessageBubble(msg);
    }
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const syncLanguage = () => {
    const copy = getCopy();
    launcher.setAttribute('aria-label', copy.openLabel);
    panel.setAttribute('aria-label', copy.title);
    titleEl.textContent = copy.title;
    subEl.textContent = copy.subtitle;
    resetBtn.setAttribute('aria-label', copy.resetLabel);
    resetBtn.setAttribute('title', copy.resetLabel);
    closeBtn.setAttribute('aria-label', copy.closeLabel);
    sendBtn.setAttribute('aria-label', copy.sendLabel);
    input.placeholder = copy.placeholder;

    chipsEl.innerHTML = '';
    for (const chip of copy.chips) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'softneer-chat-chip';
      btn.textContent = chip.label;
      btn.addEventListener('click', () => sendMessage(chip.query));
      chipsEl.appendChild(btn);
    }
    renderAllMessages();
  };

  const setOpen = (open) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', open ? 'true' : 'false');
    root.classList.toggle('is-open', open);
    if (open) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
      window.setTimeout(() => input.focus(), 60);
    }
  };

  let isSending = false;

  const sendMessage = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text || isSending) return;
    isSending = true;
    sendBtn.disabled = true;

    const userMsg = { role: 'user', text };
    history.push(userMsg);
    saveHistory();
    renderMessageBubble(userMsg);
    input.value = '';
    input.style.height = 'auto';

    const typingRow = document.createElement('div');
    typingRow.className = 'softneer-chat-msg softneer-chat-msg--assistant';
    typingRow.innerHTML = '<div class="softneer-chat-bubble softneer-chat-typing"><span></span><span></span><span></span></div>';
    messagesEl.appendChild(typingRow);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    const lang = getLanguage();
    let result = null;

    if (CHAT_API_URL) {
      try {
        const res = await fetch(CHAT_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text,
            history: history.slice(-10, -1).map((m) => ({ role: m.role, text: m.text })),
            lang,
            page: window.location.href
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.reply === 'string') {
            result = { reply: data.reply, sources: Array.isArray(data.sources) ? data.sources : [] };
          }
        }
      } catch {
        result = null;
      }
    }

    if (!result) {
      result = localKnowledgeReply(text, lang);
    }

    typingRow.remove();
    const botMsg = { role: 'assistant', text: result.reply, sources: result.sources };
    history.push(botMsg);
    saveHistory();
    renderMessageBubble(botMsg);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    isSending = false;
    sendBtn.disabled = false;
  };

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  closeBtn.addEventListener('click', () => setOpen(false));
  resetBtn.addEventListener('click', () => {
    history = [];
    saveHistory();
    renderAllMessages();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(input.value);
  });

  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 96)}px`;
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input.value);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      setOpen(false);
    }
  });

  window.addEventListener('softneer:langchange', syncLanguage);
  syncLanguage();
}
