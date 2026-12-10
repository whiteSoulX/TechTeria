import { $, h, t, num, onLang, getLang } from '../lib/core.js';
import { S } from '../i18n.js';
import { config, foundingActive } from '../config.js';

/**
 * Real reviews only. Sources, in order:
 *   1. /api/reviews — live from Google (Places API), set up on Netlify
 *   2. /reviews.json — reviews you paste in by hand (Google or Facebook)
 * With none, the section says so plainly and invites the first clients.
 */
async function load() {
  for (const url of ['/api/reviews', '/reviews.json']) {
    try {
      const r = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!r.ok) continue;
      const data = await r.json();
      if (Array.isArray(data?.reviews) && data.reviews.length) return data;
    } catch {}
  }
  return null;
}

const COLORS = ['#5b4bd1', '#0f8a5f', '#c2410c', '#1d4ed8', '#9d174d', '#0e7490'];
const colorFor = (name = '') => COLORS[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % COLORS.length];

const SVG = 'http://www.w3.org/2000/svg';
function star(on) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  if (on) svg.setAttribute('class', 'on');
  const use = document.createElementNS(SVG, 'use');
  use.setAttribute('href', '#i-star');
  svg.append(use);
  return svg;
}
function stars(rating, size = 'sm') {
  const full = Math.round(Number(rating) || 0);
  return h('span', { class: `stars stars-${size}`, role: 'img', 'aria-label': `${rating} / 5` }, ...[1, 2, 3, 4, 5].map((i) => star(i <= full)));
}
function relDate(r) {
  if (r.relative && getLang() === 'en') return r.relative;
  if (!r.date) return r.relative || '';
  try {
    return new Intl.DateTimeFormat(getLang() === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(r.date));
  } catch { return r.relative || ''; }
}

function card(r) {
  const src = r.source === 'facebook' ? t(S.facebook) : t(S.google);
  const text = h('p', { class: 'review-text' }, r.text || '');
  const more = h('button', { type: 'button', class: 'link review-more', onclick: () => { text.classList.add('is-open'); more.remove(); } }, t(S.revMore));
  const avatar = r.avatar
    ? h('img', { class: 'review-avatar', src: r.avatar, alt: '', width: 40, height: 40, loading: 'lazy', referrerpolicy: 'no-referrer' })
    : h('span', { class: 'review-avatar', style: `background:${colorFor(r.author)}` }, (r.author || '?').trim().charAt(0).toUpperCase());
  const name = r.authorUrl ? h('a', { href: r.authorUrl, target: '_blank', rel: 'noopener' }, r.author) : h('strong', {}, r.author);
  return h('article', { class: 'review' },
    h('header', {}, avatar, h('div', {}, name, h('small', {}, relDate(r)))),
    stars(r.rating),
    text,
    (r.text || '').length > 260 ? more : null,
    h('footer', {}, r.link ? h('a', { href: r.link, target: '_blank', rel: 'noopener' }, t(S.revFrom, src)) : h('span', {}, t(S.revFrom, src))));
}

export function initReviews() {
  const root = $('#reviews-root');
  if (!root) return;
  let data = null;
  let loaded = false;

  function render() {
    if (!loaded) return;
    if (!data) return renderEmpty();
    const avg = data.rating ?? data.reviews.reduce((s, r) => s + Number(r.rating || 0), 0) / data.reviews.length;
    const total = data.total ?? data.reviews.length;
    root.replaceChildren(
      h('div', { class: 'review-summary' },
        h('strong', { class: 'review-avg' }, new Intl.NumberFormat(getLang() === 'bn' ? 'bn-BD' : 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(avg)),
        h('div', {}, stars(avg, 'lg'), data.url
          ? h('a', { href: data.url, target: '_blank', rel: 'noopener' }, t(S.revCount, num(total)))
          : h('span', {}, t(S.revCount, num(total)))),
        writeLinks()),
      h('div', { class: 'review-grid' }, ...data.reviews.slice(0, 9).map(card)),
      data.attribution ? h('p', { class: 'small-note' }, data.attribution) : null);
  }

  function writeLinks() {
    return h('div', { class: 'review-write' },
      config.googleReviewUrl ? h('a', { class: 'btn btn-ink btn-sm', href: config.googleReviewUrl, target: '_blank', rel: 'noopener' }, t(S.revWrite)) : null,
      config.facebookReviewUrl ? h('a', { class: 'btn btn-line btn-sm', href: config.facebookReviewUrl, target: '_blank', rel: 'noopener' }, t(S.revWriteFb)) : null);
  }

  function renderEmpty() {
    root.replaceChildren(
      h('div', { class: 'review-empty' },
        h('div', { class: 'review-ghosts', 'aria-hidden': 'true' }, h('span'), h('span'), h('span')),
        h('div', {},
          h('h3', {}, t(S.revEmptyH)),
          h('p', {}, t(S.revEmptyP, num(config.founding.discountPercent), num(config.founding.total))),
          h('p', { class: 'muted' }, t(S.revEmptyAlt)),
          h('div', { class: 'review-empty-ctas' },
            foundingActive() ? h('a', { class: 'btn btn-ink', href: '#pricing' }, t(S.revEmptyCta)) : null,
            h('a', { class: 'link', href: '#build' }, t({ en: 'Try the demo bot', bn: 'ডেমো বট চালান' }))),
          writeLinks())));
  }

  load().then((d) => { data = d; loaded = true; render(); });
  onLang(render);
}
