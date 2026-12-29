const ALLOWED_ORIGINS = new Set([
  'https://softneer-dz.com',
  'https://www.softneer-dz.com'
]);

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Cache-Control': 'no-store'
};

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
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

function jsonResponse(data, status, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...SECURITY_HEADERS,
      ...extraHeaders
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function verifyTurnstile(token, clientIp, env) {
  const secret = String(env.TURNSTILE_SECRET || '').trim();
  const expectedHostnames = new Set(
    String(env.TURNSTILE_HOSTNAMES || '')
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean)
  );

  if (
    typeof token !== 'string' ||
    token.length === 0 ||
    token.length > 2048 ||
    !secret ||
    expectedHostnames.size === 0
  ) {
    console.warn(JSON.stringify({
      event: 'turnstile_rejected',
      reason: 'missing_precondition',
      hasToken: typeof token === 'string' && token.length > 0,
      hasSecret: Boolean(secret),
      hostnamesCount: expectedHostnames.size
    }));
    return false;
  }

  try {
    const payload = { secret, response: token };
    if (clientIp) payload.remoteip = clientIp;

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const errBody = (await res.text().catch(() => '')).slice(0, 300);
      console.warn(JSON.stringify({
        event: 'turnstile_rejected',
        reason: 'siteverify_http_error',
        status: res.status,
        body: errBody
      }));
      return false;
    }
    const result = await res.json();
    const ok = Boolean(
      result?.success === true &&
      result?.action === 'contact' &&
      expectedHostnames.has(result?.hostname)
    );
    if (!ok) {
      console.warn(JSON.stringify({
        event: 'turnstile_rejected',
        reason: 'verification_failed',
        success: Boolean(result?.success),
        action: result?.action || null,
        hostname: result?.hostname || null,
        errorCodes: Array.isArray(result?.['error-codes']) ? result['error-codes'] : []
      }));
    }
    return ok;
  } catch (err) {
    console.warn(JSON.stringify({
      event: 'turnstile_rejected',
      reason: 'siteverify_exception',
      message: err?.message || String(err)
    }));
    return false;
  }
}

async function handleLeadsPost(request, env) {
  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse({ ok: false, error: 'Origin not allowed' }, 403);
  }

  const clientIp = request.headers.get('CF-Connecting-IP') || '';
  if (isRateLimited(clientIp)) {
    return jsonResponse(
      { ok: false, error: 'Trop de requêtes. Réessayez dans une minute.' },
      429,
      { 'Retry-After': '60' }
    );
  }

  const contentType = request.headers.get('Content-Type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ ok: false, error: 'Unsupported Media Type' }, 415);
  }

  const MAX_BODY_BYTES = 16 * 1024;
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Payload too large' }, 413);
  }

  let body;
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Payload too large' }, 413);
    }
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Format JSON invalide.' }, 400);
  }

  // Honeypot anti-spam check
  if (typeof body?.website_url === 'string' && body.website_url.trim().length > 0) {
    return jsonResponse({ ok: true, id: 'accepted' }, 200);
  }

  // Canonical Turnstile Siteverify
  const turnstileOk = await verifyTurnstile(body?.turnstileToken, clientIp, env);
  if (!turnstileOk) {
    return jsonResponse(
      { ok: false, error: 'Vérification anti-bot échouée. Veuillez réessayer.' },
      403
    );
  }

  const name = String(body?.name || '').trim().slice(0, 120);
  const company = String(body?.company || '').trim().slice(0, 160);
  const email = String(body?.email || '').trim().slice(0, 160);
  const phone = String(body?.phone || '').trim().slice(0, 40);
  const description = String(body?.description || '').trim().slice(0, 4000);

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.replace(/\D/g, '').length < 8 ||
    description.length < 5
  ) {
    return jsonResponse(
      { ok: false, error: 'Champs obligatoires incomplets ou invalides.' },
      422
    );
  }

  if (!env.EMAIL) {
    return jsonResponse(
      { ok: false, error: 'Service email non configuré.' },
      503
    );
  }

  const id = `lead_${crypto.randomUUID().slice(0, 8)}`;
  const createdAt = new Date().toISOString();

  const text = [
    `Nouveau message depuis softneer-dz.com (${id})`,
    `Date : ${createdAt}`,
    `Nom : ${name}`,
    company ? `Entreprise : ${company}` : null,
    `Email : ${email}`,
    `Téléphone / WhatsApp : ${phone}`,
    '',
    'Message :',
    description
  ]
    .filter((line) => line !== null)
    .join('\n');

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;color:#111827;line-height:1.5;">
      <h2 style="margin:0 0 12px;color:#011B3C;">Nouveau message — Softneer</h2>
      <p style="margin:0 0 16px;color:#525866;font-size:13px;">Référence : <strong>${escapeHtml(id)}</strong> · ${escapeHtml(createdAt)}</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr><td style="padding:6px 0;color:#525866;width:140px;">Nom</td><td style="padding:6px 0;"><strong>${escapeHtml(name)}</strong></td></tr>
        ${company ? `<tr><td style="padding:6px 0;color:#525866;">Entreprise</td><td style="padding:6px 0;">${escapeHtml(company)}</td></tr>` : ''}
        <tr><td style="padding:6px 0;color:#525866;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#525866;">Téléphone</td><td style="padding:6px 0;">${escapeHtml(phone)}</td></tr>
      </table>
      <div style="padding:12px 14px;background:#F8F9FB;border:1px solid #E5E7EB;border-radius:8px;white-space:pre-wrap;">${escapeHtml(description)}</div>
    </div>
  `.trim();

  try {
    await env.EMAIL.send({
      from: {
        email: env.LEAD_FROM_EMAIL || 'contact@softneer-dz.com',
        name: 'Softneer Contact'
      },
      to: env.LEAD_TO_EMAIL || 'info@softneer-dz.com',
      replyTo: email,
      subject: `[Softneer] Nouveau message de ${name}`,
      text,
      html
    });
  } catch (err) {
    console.error(JSON.stringify({
      event: 'email_send_failed',
      message: err?.message || String(err)
    }));
    return jsonResponse(
      { ok: false, error: 'Erreur lors de l’envoi de l’email.' },
      502
    );
  }

  return jsonResponse({ ok: true, id }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/leads') {
      if (request.method === 'POST') {
        return handleLeadsPost(request, env);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, {
        Allow: 'POST'
      });
    }
    return env.ASSETS.fetch(request);
  }
};
