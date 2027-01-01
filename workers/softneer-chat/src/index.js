const ALLOWED_SOURCES = {
  home: { title: 'Accueil & Solutions Softneer', path: 'index.html' },
  hrm: { title: 'HRM+ — RH, Paie & Biométrie', path: 'produits/web-apps/hrm-plus.html' },
  nexere: { title: 'Nexére ERP (Coming Soon)', path: 'produits/web-apps/nexere-erp.html' },
  websites: { title: 'Sites Web Sur Mesure', path: 'produits/sites-web.html' },
  faq: { title: 'FAQ, Mentions légales & Confidentialité', path: 'faq.html' },
  contact: { title: 'Contact & Demande de démo', path: 'contact.html' }
};

const SYSTEM_PROMPT = `Tu es l'assistant officiel de Softneer — Software & Network Solutions (Algérie), fondée par BELDI Mohamed Lamine (Software Creator & Systems Architect).
Réponds toujours dans la langue du visiteur (français, anglais ou arabe), de manière claire, professionnelle, concise et factuelle. N'invente jamais de prix ni de fonctionnalités absentes.

Base de connaissances Softneer :
1. HRM+ (En production) : plateforme RH, paie algérienne et biométrie ZKTeco (Python Flask, PostgreSQL, Bootstrap 5.3). 6 modules : Dashboard & Analytique RH, Effectifs & Organigramme + registres PDF scellés SHA-256 + QR Code, Hub Demandes & Intérim (jusqu'à 85 % plus rapide), Paie LF 2022 & PC Paie DLG (IRG progressif, exonération <= 30 000 DA, Grand Sud 50 %, CNAS 9 % / 26 %, DAC/DAS, G50/G29, virements CCP/bancaires), HR Studio Word (.docx) avec signature électronique Loi 15-04 + horodatage UTC, et Administration (biométrie ZKTeco ZK Devices/Logs, RBAC, 10 thèmes, souveraineté PostgreSQL en Algérie).
2. Nexére ERP (En développement / Coming Soon) : suite ERP modulaire unifiée pour PME et industrie centrée sur l'Assurance Qualité (QMS) et le Laboratoire LIMS, 7 pôles natifs (Assurance Qualité, Laboratoire LIMS, Inventaire & Alertes, Ventes & Achats, Maintenance GMAO, HRM+ intégré nativement, Rapports Consolidés). Passerelle native : démarrer avec HRM+ aujourd'hui permet de migrer vers Nexére sans perte de données.
3. Sites Web Sur Mesure : 4 catégories (One-Page / Landing Page 1-2 sem., Vitrine / Catalogue / Corporate 2-4 sem., E-commerce / Réservation 4-8 sem., Portail Multilingue FR/EN/AR / Simulateur Métier 4-6 sem.). Références : PMQ Services, CAB.EX Algeria, AHF Consulting.
4. Déploiement & FAQ : On-Premise (serveur local entreprise) ou Cloud dédié isolé avec sauvegardes automatisées. Reprise de fichiers Excel/anciennes bases incluse. Tarifs sur devis après cadrage (réponse sous 24 à 48h ouvrées).
5. Contact direct : Email info@softneer-dz.com | Téléphone & WhatsApp +213 777 46 19 28.

Retourne STRICTEMENT un objet JSON valide avec deux clés :
- "reply": ta réponse formatée (tu peux utiliser **gras** et des sauts de ligne).
- "sourceIds": un tableau de 1 à 3 identifiants choisis uniquement parmi ["home","hrm","nexere","websites","faq","contact"].`;

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (origin === 'https://softneer-dz.com') return true;
  if (origin === 'https://www.softneer-dz.com') return true;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return true;
  return false;
}

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
  if (isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Cache-Control': 'no-store'
};

// Lightweight per-isolate rate limiter (pair with Cloudflare WAF Rate Limiting rule for global enforcement)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const rateLimitMap = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const key = ip || 'unknown';
  const entry = rateLimitMap.get(key);
  if (!entry || now - entry.windowStart >= RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(key, { windowStart: now, count: 1 });
    if (rateLimitMap.size > 500) {
      for (const [k, v] of rateLimitMap) {
        if (now - v.windowStart >= RATE_LIMIT_WINDOW_MS) rateLimitMap.delete(k);
      }
    }
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

function jsonResponse(data, status, origin, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...SECURITY_HEADERS,
      ...corsHeaders(origin),
      ...extraHeaders
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      if (!isAllowedOrigin(origin)) {
        return new Response(null, { status: 403, headers: { ...SECURITY_HEADERS, Vary: 'Origin' } });
      }
      return new Response(null, { status: 204, headers: { ...SECURITY_HEADERS, ...corsHeaders(origin) } });
    }

    const url = new URL(request.url);
    if (request.method !== 'POST' || (url.pathname !== '/' && url.pathname !== '/chat')) {
      return jsonResponse({ error: 'Not found' }, 404, origin);
    }

    if (!isAllowedOrigin(origin)) {
      return jsonResponse({ error: 'Origin not allowed' }, 403, origin);
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || '';
    if (isRateLimited(clientIp)) {
      return jsonResponse({ error: 'Too many requests' }, 429, origin, { 'Retry-After': '60' });
    }

    const contentType = request.headers.get('Content-Type') || '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return jsonResponse({ error: 'Unsupported Media Type' }, 415, origin);
    }

    const MAX_BODY_BYTES = 16 * 1024;
    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Payload too large' }, 413, origin);
    }

    if (!env.GEMINI_API_KEY) {
      return jsonResponse({ error: 'GEMINI_API_KEY not configured' }, 503, origin);
    }

    let body;
    try {
      const rawBody = await request.text();
      if (rawBody.length > MAX_BODY_BYTES) {
        return jsonResponse({ error: 'Payload too large' }, 413, origin);
      }
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: 'Invalid JSON body' }, 400, origin);
    }

    const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 800) : '';
    if (!message) {
      return jsonResponse({ error: 'Message is required' }, 400, origin);
    }

    const history = Array.isArray(body?.history)
      ? body.history
          .slice(-10)
          .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string')
          .map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.text.slice(0, 800) }]
          }))
      : [];

    const contents = [...history, { role: 'user', parts: [{ text: message }] }];

    let geminiRes;
    try {
      geminiRes = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: 500,
              responseMimeType: 'application/json'
            }
          }),
          signal: AbortSignal.timeout(15000)
        }
      );
    } catch (err) {
      if (err && err.name === 'TimeoutError') {
        return jsonResponse({ error: 'Upstream AI timeout' }, 504, origin);
      }
      return jsonResponse({ error: 'Upstream AI error' }, 502, origin);
    }

    if (!geminiRes.ok) {
      return jsonResponse({ error: 'Upstream AI error' }, 502, origin);
    }

    const geminiData = await geminiRes.json();
    const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { reply: rawText || 'Je reste à votre disposition pour toute question sur Softneer.', sourceIds: ['contact'] };
    }

    const reply = typeof parsed?.reply === 'string' && parsed.reply.trim()
      ? parsed.reply.trim()
      : 'Je reste à votre disposition pour toute question sur Softneer.';

    const sourceIds = Array.isArray(parsed?.sourceIds) ? parsed.sourceIds.slice(0, 3) : [];
    const sources = sourceIds
      .map((id) => ALLOWED_SOURCES[id])
      .filter(Boolean);

    return jsonResponse({ reply, sources }, 200, origin);
  }
};
