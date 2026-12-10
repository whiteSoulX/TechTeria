/**
 * POST /api/lead — delivers a new request to you, instantly.
 *
 * Set any of these (Netlify or Vercel environment variables; each one set is used):
 *   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID   → phone alert in Telegram
 *   SHEETS_WEBHOOK_URL                      → a row in your Google Sheet (see docs/google-sheet-apps-script.js)
 *   RESEND_API_KEY + LEAD_EMAIL_TO (+ LEAD_EMAIL_FROM) → an email
 * With none set this returns 503; on Netlify the Forms copy still saves the lead,
 * and the visitor's browser falls back to opening WhatsApp with the details.
 */
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const str = (v, n = 200) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function clean(b) {
  const a = b.attribution && typeof b.attribution === 'object' ? b.attribution : {};
  return {
    name: str(b.name, 60),
    phone: str(b.phone, 20),
    business: str(b.business, 120),
    link: str(b.link, 200),
    plan: str(b.plan, 20),
    reach: str(b.reach, 20),
    callSlot: str(b.callSlot, 60),
    email: str(b.email, 80),
    note: str(b.note, 600),
    source: str(b.source, 40),
    industry: str(b.industry, 30),
    details: str(b.contextText, 1200),
    lang: str(b.lang, 4),
    page: str(b.page, 300),
    ref: str(a.ref, 80),
    utm: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map((k) => str(a[k], 60)).filter(Boolean).join(' / '),
    referrer: str(a.referrer, 200),
    at: new Date().toISOString(),
  };
}

function message(l) {
  const waNumber = l.phone.replace(/[^\d]/g, '').replace(/^0/, '880');
  const rows = [
    ['🆕 New TechTeria request', ''],
    ['Name', l.name],
    ['Phone', l.phone],
    ['Business', l.business],
    ['Plan', l.plan],
    ['Wants', l.reach === 'call' ? `a call: ${l.callSlot}` : 'demo on WhatsApp'],
    ['Link', l.link],
    ['Details', l.details],
    ['Note', l.note],
    ['Email', l.email],
    ['From', [l.source, l.industry && `for=${l.industry}`, l.ref && `ref=${l.ref}`, l.utm].filter(Boolean).join(' · ')],
  ].filter(([, v], i) => i === 0 || v);
  const text = rows.map(([k, v]) => (v ? `<b>${esc(k)}:</b> ${esc(v)}` : `<b>${esc(k)}</b>`)).join('\n');
  return { text, wa: `https://wa.me/${waNumber}` };
}

async function telegram(l) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return null;
  const m = message(l);
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      chat_id: chat, text: m.text, parse_mode: 'HTML', disable_web_page_preview: true,
      reply_markup: { inline_keyboard: [[{ text: 'Reply on WhatsApp', url: m.wa }]] },
    }),
  });
  if (!r.ok) throw new Error(`telegram ${r.status}`);
  return 'telegram';
}

async function sheet(l) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) return null;
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(l), redirect: 'follow' });
  if (!r.ok) throw new Error(`sheet ${r.status}`);
  return 'sheet';
}

async function email(l) {
  const { RESEND_API_KEY: key, LEAD_EMAIL_TO: to } = process.env;
  if (!key || !to) return null;
  const m = message(l);
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from: process.env.LEAD_EMAIL_FROM || 'TechTeria <onboarding@resend.dev>',
      to: [to],
      subject: `New request: ${l.name} — ${l.business || l.plan}`,
      html: `${m.text.replace(/\n/g, '<br>')}<p><a href="${m.wa}">Reply on WhatsApp</a></p>`,
      reply_to: l.email || undefined,
    }),
  });
  if (!r.ok) throw new Error(`email ${r.status}`);
  return 'email';
}

export async function handleLead(req) {
  if (req.method !== 'POST') return json(405, { error: 'method' });
  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'bad_json' }); }
  if (body.company) return json(200, { ok: true }); // honeypot: pretend success
  const lead = clean(body);
  if (!lead.name || lead.phone.replace(/[^\d]/g, '').length < 8) return json(422, { error: 'name_and_phone_required' });

  const results = await Promise.allSettled([telegram(lead), sheet(lead), email(lead)]);
  const delivered = results.filter((r) => r.status === 'fulfilled' && r.value).map((r) => r.value);
  const configured = results.filter((r) => r.status === 'rejected' || r.value).length;
  results.filter((r) => r.status === 'rejected').forEach((r) => console.error('lead channel failed:', r.reason?.message));

  if (!configured) return json(503, { ok: false, reason: 'no_channels' });
  if (!delivered.length) return json(502, { ok: false, reason: 'all_failed' });
  return json(200, { ok: true, delivered });
}
