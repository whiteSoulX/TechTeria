import { attribution, getLang } from './core.js';
import { waLink } from '../config.js';

/**
 * Extra context attached to the next lead (package, estimate, audit, demo
 * bot). Sections call setContext(); the contact form shows it and sends it.
 */
const ctx = {};
const subs = new Set();
export function setContext(kind, data) {
  ctx[kind] = data;
  subs.forEach((fn) => fn({ ...ctx }));
}
export const getContext = () => ({ ...ctx });

/** Drafts are kept quietly and only attached when the visitor asks. */
const drafts = {};
export const setDraft = (kind, data) => { drafts[kind] = data; };
export const useDraft = (kind) => { if (drafts[kind]) setContext(kind, drafts[kind]); };
export const onContext = (fn) => subs.add(fn);

/** Bangladesh numbers to 01XXXXXXXXX; international kept as digits with +. */
export function cleanPhone(raw = '') {
  const s = String(raw).replace(/[^\d+]/g, '');
  const bd = s.replace(/^\+?880/, '0');
  if (/^01[3-9]\d{8}$/.test(bd)) return bd;
  if (/^\+?\d{8,15}$/.test(s)) return s.startsWith('+') ? s : `+${s}`;
  return '';
}

function summary(payload) {
  const lines = [
    `New TechTeria request`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    payload.business && `Business: ${payload.business}`,
    payload.plan && `Plan: ${payload.plan}`,
    payload.callSlot && `Call: ${payload.callSlot}`,
    payload.link && `Link: ${payload.link}`,
    payload.contextText && `Details: ${payload.contextText}`,
    payload.note && `Note: ${payload.note}`,
  ];
  return lines.filter(Boolean).join('\n');
}

/**
 * Sends a lead three ways so it is never lost:
 *  1. /api/lead (Telegram alert, Google Sheet, email — whichever is set up)
 *  2. Netlify Forms (stored in the Netlify dashboard)
 *  3. If both fail, opens WhatsApp with the details typed in.
 */
export async function submitLead(payload) {
  const body = {
    ...payload,
    lang: getLang(),
    page: location.href.slice(0, 300),
    attribution: attribution(),
    context: getContext(),
    sentAt: new Date().toISOString(),
  };
  body.contextText = describeContext(body.context);

  const api = fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

  const form = new URLSearchParams({
    'form-name': 'lead',
    name: body.name || '',
    phone: body.phone || '',
    business: body.business || '',
    link: body.link || '',
    plan: body.plan || '',
    reach: body.reach || '',
    email: body.email || '',
    note: body.note || '',
    context: [body.callSlot && `Call: ${body.callSlot}`, body.contextText, body.source && `Source: ${body.source}`, body.attribution?.ref && `Ref: ${body.attribution.ref}`]
      .filter(Boolean).join(' | ').slice(0, 1500),
  });
  const nf = fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form.toString() })
    .then((r) => (r.ok ? true : Promise.reject(r.status)));

  const results = await Promise.allSettled([api, nf]);
  const ok = results.some((r) => r.status === 'fulfilled');
  if (!ok) window.open(waLink(summary(body)), '_blank', 'noopener');
  return ok;
}

export function describeContext(c = {}) {
  const parts = [];
  if (c.package) parts.push(`Package: ${c.package.text}`);
  if (c.calc) parts.push(`Estimate: ${c.calc.text}`);
  if (c.audit) parts.push(`Inbox check: ${c.audit.text}`);
  if (c.bot) parts.push(`Demo bot: ${c.bot.text}`);
  if (c.service) parts.push(`Service: ${c.service.text}`);
  if (c.estimate) parts.push(`Project estimate: ${c.estimate.text}`);
  if (c.career) parts.push(`Career: ${c.career.text}`);
  return parts.join(' · ');
}
