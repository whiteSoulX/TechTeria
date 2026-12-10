import { $, h, t, num, onLang, getLang } from '../lib/core.js';
import { S } from '../i18n.js';
import { config, foundingActive } from '../config.js';
import { testimonials, countries, samplesAllowed, clientWorkflows } from '../catalog.js';
import { setIndustry } from './industry.js';
import { flag, avatar, svgUse } from '../lib/people.js';

/**
 * "What Our Clients Say". Sources, all merged into one card style:
 *   1. /api/reviews  live Google reviews (Places API)        → verified, rated
 *   2. /reviews.json  real reviews pasted in by hand           → verified by source link
 *   3. src/catalog.js testimonials with verified: true         → verified client
 *   4. src/catalog.js samples, only where samplesAllowed('reviews')
 * Stars appear only for a genuine rating. With no real reviews the section
 * says so plainly and invites the founding clients.
 */
const L = {
  verifiedGoogle: { en: 'Verified Google review', bn: 'যাচাই করা গুগল রিভিউ' },
  verifiedFacebook: { en: 'Verified Facebook review', bn: 'যাচাই করা ফেসবুক রিভিউ' },
  verifiedClient: { en: 'Verified client', bn: 'যাচাই করা ক্লায়েন্ট' },
  sample: { en: 'Sample testimonial · not a real review', bn: 'নমুনা টেস্টিমোনিয়াল · আসল রিভিউ নয়' },
  sampleNote: {
    en: 'The cards marked “Sample” only show the layout. They are not real reviews and will be replaced by verified client feedback.',
    bn: '“নমুনা” লেখা কার্ডগুলো শুধু লেআউট দেখায়। এগুলো আসল রিভিউ নয়, যাচাই করা ক্লায়েন্ট রিভিউ দিয়ে বদলানো হবে।',
  },
  original: { en: 'See original', bn: 'মূল রিভিউ দেখুন' },
  wfHead: { en: 'Workflows we’ve built for our clients', bn: 'আমাদের ক্লায়েন্টদের জন্য যে ওয়ার্কফ্লো বানিয়েছি' },
  wfSub: { en: 'What each assistant does, step by step. Tap one to watch it handle a customer live.', bn: 'প্রতিটা অ্যাসিস্ট্যান্ট ধাপে ধাপে কী করে। একটায় ট্যাপ করে লাইভ দেখুন কীভাবে কাস্টমার সামলায়।' },
  wfWatch: { en: 'Watch it work', bn: 'লাইভ দেখুন' },
  wfReviews: {
    en: 'Written reviews from these clients will show here as they post them on Google or Facebook.',
    bn: 'এই ক্লায়েন্টরা গুগল বা ফেসবুকে রিভিউ দিলে সেগুলো এখানে দেখা যাবে।',
  },
  prev: { en: 'Previous testimonials', bn: 'আগের টেস্টিমোনিয়াল' },
  next: { en: 'Next testimonials', bn: 'পরের টেস্টিমোনিয়াল' },
};

async function getJson(url) {
  try {
    const r = await fetch(url, { headers: { Accept: 'application/json' } });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

function fromReview(r, fallbackSource) {
  const source = r.source || fallbackSource;
  return {
    name: r.author || r.name || '',
    company: r.company || '',
    country: r.country || '',
    category: r.category || '',
    text: r.text || '',
    photo: r.avatar || r.photo || '',
    rating: Number(r.rating) || null,
    date: r.date || '',
    relative: r.relative || '',
    link: r.link || r.authorUrl || '',
    verified: source === 'facebook' ? 'facebook' : 'google',
  };
}

async function load() {
  const [google, manual] = await Promise.all([getJson('/api/reviews'), getJson('/reviews.json')]);
  const items = [];
  if (google?.reviews?.length) items.push(...google.reviews.map((r) => fromReview(r, 'google')));
  if (manual?.reviews?.length) items.push(...manual.reviews.filter((r) => r.link).map((r) => fromReview(r, r.source || 'google')));
  testimonials.filter((x) => !x.sample && x.verified).forEach((x) => items.push({ ...x, verified: 'client' }));
  const samples = samplesAllowed('reviews') ? testimonials.filter((x) => x.sample).map((x) => ({ ...x, verified: 'sample' })) : [];
  return { items, samples, google: google?.reviews?.length ? google : null };
}

function stars(rating, size = 'sm') {
  const full = Math.round(Number(rating) || 0);
  return h('span', { class: `stars stars-${size}`, role: 'img', 'aria-label': `${rating} / 5` },
    ...[1, 2, 3, 4, 5].map((i) => svgUse('i-star', i <= full ? 'on' : '')));
}

function when(r) {
  if (r.relative && getLang() === 'en') return r.relative;
  if (!r.date) return r.relative || '';
  try {
    return new Intl.DateTimeFormat(getLang() === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(r.date));
  } catch { return ''; }
}

function badge(r) {
  if (r.verified === 'sample') return h('span', { class: 'tbadge is-sample' }, t(L.sample));
  const label = r.verified === 'facebook' ? L.verifiedFacebook : r.verified === 'client' ? L.verifiedClient : L.verifiedGoogle;
  return h('span', { class: 'tbadge is-verified' }, svgUse('i-check', 'i'), t(label));
}

function card(r) {
  const body = t(r.text) || '';
  const text = h('p', { class: 'tcard-text' }, body);
  const more = body.length > 280
    ? h('button', { type: 'button', class: 'link tcard-more', onclick: () => { text.classList.add('is-open'); more.remove(); } }, t(S.revMore))
    : null;
  const place = r.country ? t(countries[r.country]) || r.country : '';
  const sample = r.verified === 'sample';
  return h('article', { class: `tcard${sample ? ' is-sample' : ''}` },
    h('div', { class: 'tcard-top' },
      r.rating && !sample ? stars(r.rating) : h('span', { class: 'tcard-quote', 'aria-hidden': 'true' }, '“'),
      badge(r)),
    text,
    more,
    h('footer', { class: 'tcard-foot' },
      avatar(r.name, sample ? '' : r.photo),
      h('div', { class: 'tcard-who' },
        h('strong', {}, r.name),
        r.company ? h('span', {}, r.company) : null,
        h('span', { class: 'tcard-meta' }, r.country ? flag(r.country) : null, [place, when(r)].filter(Boolean).join(' · ')))),
    h('div', { class: 'tcard-end' },
      r.category ? h('span', { class: 'tcard-cat' }, t(r.category)) : h('span'),
      r.link && !sample ? h('a', { class: 'tcard-link', href: r.link, target: '_blank', rel: 'noopener' }, t(L.original)) : null));
}

function svgIcon(id) { return svgUse(id, 'i'); }

function workflows() {
  return h('div', { class: 'wf' },
    h('h3', { class: 'wf-h' }, t(L.wfHead)),
    h('p', { class: 'wf-sub' }, t(L.wfSub)),
    h('div', { class: 'wf-grid' }, ...clientWorkflows.map((w) =>
      h('article', { class: 'wf-card' },
        h('div', { class: 'wf-top' }, h('span', { class: 'wf-icon' }, svgIcon(w.icon)), h('span', { class: 'wf-ind' }, t(w.industry))),
        h('h4', {}, t(w.title)),
        h('ol', { class: 'wf-steps' }, ...t(w.steps).map((st) => h('li', {}, st))),
        h('button', {
          type: 'button', class: 'wf-watch',
          onclick: () => {
            setIndustry(w.demo);
            const target = matchMedia('(max-width: 1000px)').matches ? document.querySelector('#b-chat') : document.querySelector('#build');
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => document.dispatchEvent(new CustomEvent('tt:play', { detail: { type: w.demo } })), 700);
          },
          'data-track': 'workflow_watch', 'data-where': w.demo,
        }, svgIcon('i-play'), t(L.wfWatch))))));
}

export function initReviews() {
  const root = $('#reviews-root');
  if (!root) return;
  let data = null;

  function writeLinks() {
    return h('div', { class: 'review-write' },
      config.googleReviewUrl ? h('a', { class: 'btn btn-ink btn-sm', href: config.googleReviewUrl, target: '_blank', rel: 'noopener' }, t(S.revWrite)) : null,
      config.facebookReviewUrl ? h('a', { class: 'btn btn-line btn-sm', href: config.facebookReviewUrl, target: '_blank', rel: 'noopener' }, t(S.revWriteFb)) : null);
  }

  function emptyState() {
    return h('div', { class: 'review-empty' },
      h('div', { class: 'review-ghosts', 'aria-hidden': 'true' }, h('span'), h('span'), h('span')),
      h('div', {},
        h('h3', {}, t(S.revEmptyH)),
        h('p', {}, t(S.revEmptyP, num(config.founding.discountPercent), num(config.founding.total))),
        h('p', { class: 'muted' }, t(S.revEmptyAlt)),
        h('div', { class: 'review-empty-ctas' },
          foundingActive() ? h('a', { class: 'btn btn-ink', href: '#pricing' }, t(S.revEmptyCta)) : null,
          h('a', { class: 'link', href: '#build' }, t({ en: 'Try the demo bot', bn: 'ডেমো বট চালান' }))),
        writeLinks()));
  }

  function summary() {
    const rated = data.items.filter((r) => r.rating);
    if (!rated.length) return h('div', { class: 'review-summary' }, writeLinks());
    const g = data.google;
    const avg = g?.rating ?? rated.reduce((s, r) => s + r.rating, 0) / rated.length;
    const total = g?.total ?? rated.length;
    return h('div', { class: 'review-summary' },
      h('strong', { class: 'review-avg' }, new Intl.NumberFormat(getLang() === 'bn' ? 'bn-BD' : 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(avg)),
      h('div', {}, stars(avg, 'lg'), g?.url
        ? h('a', { href: g.url, target: '_blank', rel: 'noopener' }, t(S.revCount, num(total)))
        : h('span', {}, t(S.revCount, num(total)))),
      writeLinks());
  }

  function carousel(list) {
    const track = h('div', { class: 'tcar-track', tabindex: '0', role: 'region', 'aria-label': t({ en: 'Client testimonials', bn: 'ক্লায়েন্ট টেস্টিমোনিয়াল' }) }, ...list.map(card));
    const step = (dir) => track.scrollBy({ left: dir * track.clientWidth * 0.9, behavior: 'smooth' });
    const nav = list.length > 3
      ? h('div', { class: 'tcar-nav' },
        h('button', { type: 'button', class: 'tcar-btn', 'aria-label': t(L.prev), onclick: () => step(-1) }, '‹'),
        h('button', { type: 'button', class: 'tcar-btn', 'aria-label': t(L.next), onclick: () => step(1) }, '›'))
      : null;
    return h('div', { class: `tcar${nav ? ' has-nav' : ''}` }, nav, track); // h() skips null
  }

  function compactNote() {
    return h('div', { class: 'wf-note' },
      h('p', {}, t(L.wfReviews), ' ', foundingActive() ? t(S.revEmptyP, num(config.founding.discountPercent), num(config.founding.total)) : ''),
      writeLinks());
  }

  function render() {
    if (!data) return;
    const { items, samples } = data;
    const hasWorkflows = clientWorkflows.length > 0;
    root.replaceChildren(...[
      items.length ? summary() : null,
      hasWorkflows ? workflows() : null,
      samples.length ? h('p', { class: 'sample-note' }, t(L.sampleNote)) : null,
      items.length || samples.length ? carousel([...items, ...samples]) : null,
      !items.length ? (hasWorkflows ? compactNote() : emptyState()) : null,
    ].filter(Boolean));
  }

  load().then((d) => { data = d; render(); });
  onLang(render);
}
