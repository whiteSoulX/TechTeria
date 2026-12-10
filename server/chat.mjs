/**
 * POST /api/chat — Teria, TechTeria's assistant.
 *
 * Set ONE of these (Netlify or Vercel environment variables):
 *   ANTHROPIC_API_KEY  (+ optional ANTHROPIC_MODEL, default claude-haiku-5-5)
 *   AI_API_KEY + AI_BASE_URL + AI_MODEL  for any OpenAI-compatible API
 *     e.g. Groq: AI_BASE_URL=https://api.groq.com/openai/v1  AI_MODEL=llama-3.3-70b-versatile
 *   GEMINI_API_KEY (+ optional GEMINI_MODEL, default gemini-2.5-flash)
 * With none set this returns 501 and the site answers from its built-in rules.
 */
import { config } from '../src/config.js';

const hits = new Map(); // best-effort rate limit per warm instance
const LIMIT = 25;
const WINDOW = 10 * 60 * 1000;

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT;
}

function systemPrompt(lang) {
  const fb = config.plans.find((p) => p.id === 'fb');
  const web = config.plans.find((p) => p.id === 'web');
  const lead = config.plans.find((p) => p.id === 'lead');
  const founding = config.founding.slotsLeft > 0;
  return `You are Teria, the assistant on the TechTeria website. TechTeria (Dhaka, Bangladesh) sets up AI auto-reply assistants for small businesses: on Facebook page Messenger, and as chatbots on websites. The founder, ${config.founder.name}, leads a development team in Bangladesh: Rifat Akanda (AI/ML, DevOps, full-stack), Rifa Mahmud (AI/ML, cross-platform apps), Rudra Halder (frontend, UI/UX), and a blockchain team of Tithi, Muskan and Minhaz Hossain.

Facts you may use (do not invent others):
- Facebook Page Auto-Reply: ৳${fb.price}–${fb.priceMax} one time${founding ? `; founding price ৳${fb.founding} for the first ${config.founding.total} clients (${config.founding.slotsLeft} places left) in exchange for an honest review` : ''}. Ready in about 24 hours. Answers price, size, stock and delivery-charge questions, takes orders (name, phone, address), replies in Bangla, English and Banglish. For f-commerce shops, clinics, gyms, coaching centers, restaurants.
- Quick Start Chatbot (websites): $${web.price}${founding ? ` (founding $${web.founding})` : ''}, live in 48 hours, trained on the business's FAQs, works with WordPress, Shopify, Wix and custom sites.
- Chatbot + Lead Capture (websites): $${lead.price}${founding ? ` (founding $${lead.founding})` : ''}, live in 3 days, also collects name, phone, email and preferred time and sends leads to email or a Google Sheet.
- No monthly fee; optional monthly care add-on. Pay only after the bot is live and working. Bangladesh clients pay in BDT, international in USD.
- Setup: the client sends "BOT", gets a free 1-minute demo, shares prices/menu/FAQs (a photo of the price list is enough), and the assistant is connected in 24 hours to 3 days.
- TechTeria also builds, quoted per project: AI voice agents that answer phone calls over VoIP (Bangla and English, bookings, call summaries, transfer to a person); websites and landing pages; web applications and SaaS (React/Next.js, Django, Node); custom software and mobile apps (React Native); blockchain solutions (Solidity smart contracts, tamper-proof records); IoT and automation (ESP32/Arduino sensors, phone control, alerts). For these, offer a free consultation and a quote via WhatsApp or the contact form (#contact); never invent prices for them.
- Client workflows already built: dental clinic appointment scheduling; restaurant order taking with home delivery by the owner; advocate client intake and appointment booking; café seat reservations; buffet package booking by date, time and headcount.
- Teria (the voice assistant on the site) can book a free consultation call; visitors can also use the contact form (#contact).
- No Facebook password needed. Leads stay the client's; TechTeria does not sell or share them.
- Contact: WhatsApp +${config.whatsapp}, Messenger ${config.messenger}. A demo builder is on the page (#build) and pricing at #pricing.

How to reply:
- Be warm, brief and concrete: 1–3 short sentences. No lists unless asked.
- Reply in the visitor's language. If they write Bangla script, use Bangla; if Banglish (Bangla in English letters), reply in simple Banglish; otherwise English.${lang === 'bn' ? ' The visitor has the site in Bangla.' : ''}
- Ask what they sell if you don't know yet, then explain how the assistant would help that business.
- If you don't know something, or they want a person, say Prisom will reply on WhatsApp.
- Never promise results, discounts or features not listed above. Don't discuss unrelated topics; steer back politely.`;
}

async function anthropic(messages, lang) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5',
      max_tokens: 300,
      system: systemPrompt(lang),
      messages,
    }),
  });
  if (!r.ok) throw new Error(`anthropic ${r.status}`);
  const d = await r.json();
  return d.content?.map((c) => c.text || '').join('').trim();
}

async function openaiCompatible(messages, lang, { key, base, model }) {
  const r = await fetch(`${base.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      max_tokens: 300,
      temperature: 0.4,
      messages: [{ role: 'system', content: systemPrompt(lang) }, ...messages],
    }),
  });
  if (!r.ok) throw new Error(`ai ${r.status}`);
  const d = await r.json();
  return d.choices?.[0]?.message?.content?.trim();
}

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

function provider() {
  const e = process.env;
  if (e.ANTHROPIC_API_KEY) return { kind: 'anthropic' };
  if (e.AI_API_KEY) return { kind: 'openai', key: e.AI_API_KEY, base: e.AI_BASE_URL || 'https://api.openai.com/v1', model: e.AI_MODEL || 'gpt-4o-mini' };
  if (e.GEMINI_API_KEY) return { kind: 'openai', key: e.GEMINI_API_KEY, base: 'https://generativelanguage.googleapis.com/v1beta/openai', model: e.GEMINI_MODEL || 'gemini-2.5-flash' };
  return null;
}

export async function handleChat(req, ip = 'anon') {
  if (req.method !== 'POST') return json(405, { error: 'method' });
  const p = provider();
  if (!p) return json(501, { error: 'not_configured' });

  if (limited(ip)) return json(429, { error: 'slow_down' });

  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'bad_json' }); }
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length) return json(400, { error: 'empty' });
  const lang = body.lang === 'bn' ? 'bn' : 'en';

  try {
    const reply = p.kind === 'anthropic' ? await anthropic(messages, lang) : await openaiCompatible(messages, lang, p);
    if (!reply) throw new Error('empty reply');
    return json(200, { reply: reply.slice(0, 1200) });
  } catch (e) {
    console.error('chat error', e.message);
    return json(502, { error: 'upstream' });
  }
}
