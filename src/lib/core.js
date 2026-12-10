import { bn, S } from '../i18n.js';
import { config } from '../config.js';

/* ── Language ─────────────────────────────────────────────── */
const listeners = new Set();
let lang = 'en';

function detectLang() {
  try {
    const saved = localStorage.getItem('tt-lang');
    if (saved === 'en' || saved === 'bn') return saved;
  } catch {}
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'bn' || q === 'en') return q;
  return (navigator.languages || [navigator.language || 'en']).some((l) => /^bn/i.test(l)) ? 'bn' : 'en';
}

export const getLang = () => lang;
export const onLang = (fn) => listeners.add(fn);

/** Pick the current-language value from {en, bn}. Functions get args. */
export function t(entry, ...args) {
  if (entry == null) return '';
  const v = typeof entry === 'object' && !Array.isArray(entry) ? (entry[lang] ?? entry.en) : entry;
  return typeof v === 'function' ? v(...args) : v;
}

export function setLang(next, { save = true } = {}) {
  lang = next === 'bn' ? 'bn' : 'en';
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle('is-bn', lang === 'bn');
  // Bangla comes from data-bn on the element itself, or from the bn dictionary by data-i18n key
  document.querySelectorAll('[data-i18n], [data-bn]').forEach((el) => {
    if (el.dataset.en == null) el.dataset.en = el.innerHTML;
    const tr = el.dataset.bn ?? bn[el.dataset.i18n];
    el.innerHTML = lang === 'bn' && tr ? tr : el.dataset.en;
  });
  document.querySelectorAll('[data-bn-label]').forEach((el) => {
    if (el.dataset.enLabel == null) el.dataset.enLabel = el.getAttribute('aria-label') || '';
    el.setAttribute('aria-label', lang === 'bn' ? el.dataset.bnLabel : el.dataset.enLabel);
  });
  document.querySelectorAll('[data-bn-ph]').forEach((el) => {
    if (el.dataset.enPh == null) el.dataset.enPh = el.placeholder;
    el.placeholder = lang === 'bn' ? el.dataset.bnPh : el.dataset.enPh;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    if (el.dataset.enPh == null) el.dataset.enPh = el.placeholder;
    const key = el.dataset.i18nPh;
    el.placeholder = lang === 'bn' && bn[key] ? bn[key] : el.dataset.enPh;
  });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  if (save) try { localStorage.setItem('tt-lang', lang); } catch {}
  listeners.forEach((fn) => fn(lang));
}

export function initLang() {
  document.querySelectorAll('[data-lang]').forEach((b) =>
    b.addEventListener('click', () => {
      setLang(b.dataset.lang);
      track('language_change', { language: b.dataset.lang });
    }),
  );
  setLang(detectLang(), { save: false });
}

/* ── Numbers and money ────────────────────────────────────── */
export function num(n) {
  return new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-IN', { maximumFractionDigits: 0 }).format(n);
}
export function money(n, currency = 'BDT') {
  if (currency === 'USD') return `$${num(n)}`;
  return `৳${num(n)}`;
}

/* ── DOM helpers ──────────────────────────────────────────── */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
  return el;
}
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const sleep = (ms) => new Promise((r) => setTimeout(r, reducedMotion() ? 0 : ms));

let toastTimer;
export function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), 2400);
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = h('textarea', { style: 'position:fixed;opacity:0' });
    ta.value = text;
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  toast(t(S.copied));
}

/* ── Dhaka time ───────────────────────────────────────────── */
export function dhakaNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', hour: 'numeric', hour12: false, weekday: 'short' }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === 'hour').value) % 24;
  return { hour };
}
export const humanOnline = () => {
  const { hour } = dhakaNow();
  return hour >= config.humanHours.start && hour < config.humanHours.end;
};

/* ── Attribution (UTM / ref) ──────────────────────────────── */
export function captureAttribution() {
  const q = new URLSearchParams(location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'fbclid', 'gclid', 'ref'];
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem('tt-attr') || '{}'); } catch {}
  keys.forEach((k) => { if (q.get(k)) saved[k] = q.get(k).slice(0, 80); });
  if (!saved.landing) saved.landing = location.pathname + location.search;
  if (!saved.referrer && document.referrer && !document.referrer.includes(location.host)) saved.referrer = document.referrer.slice(0, 200);
  try { sessionStorage.setItem('tt-attr', JSON.stringify(saved)); } catch {}
  return saved;
}
export function attribution() {
  try { return JSON.parse(sessionStorage.getItem('tt-attr') || '{}'); } catch { return {}; }
}

/* ── Analytics: GA4 + Meta Pixel, only when IDs are set ──── */
export function initTracking() {
  if (config.ga4Id) {
    const s = h('script', { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${config.ga4Id}` });
    document.head.append(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', config.ga4Id);
  }
  if (config.metaPixelId) {
    /* Standard Meta Pixel bootstrap */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', config.metaPixelId);
    window.fbq('track', 'PageView');
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (el) track(el.dataset.track, { where: el.dataset.where || '' });
  });
}

const PIXEL_MAP = {
  lead_submit: 'Lead',
  call_booked: 'Schedule',
  whatsapp_click: 'Contact',
  messenger_click: 'Contact',
  instagram_click: 'Contact',
  demo_bot_claim: 'Lead',
  pricing_view: 'ViewContent',
  package_built: 'CustomizeProduct',
  audit_complete: 'CompleteRegistration',
};

export function track(event, params = {}) {
  try {
    window.gtag?.('event', event, params);
    const px = PIXEL_MAP[event];
    if (px) window.fbq?.('track', px, params);
    else window.fbq?.('trackCustom', event, params);
  } catch {}
}
