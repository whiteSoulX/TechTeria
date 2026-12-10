import { $, h, t, onLang, track } from '../lib/core.js';
import { setContext } from '../lib/lead.js';
import { services, work, team, departments } from '../catalog.js';

const svgIcon = (id, cls = 'i') => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', cls);
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#${id}`);
  svg.append(use);
  return svg;
};

const L = {
  quote: { en: 'Get a quote', bn: 'দাম জানতে চাই' },
  plans: { en: 'See prices', bn: 'দাম দেখুন' },
  built: { en: 'Built before:', bn: 'আগে বানিয়েছি:' },
  open: { en: 'Open live site', bn: 'লাইভ সাইট খুলুন' },
  pending: { en: 'Name to be added', bn: 'নাম যোগ হবে' },
  draft: { en: 'Not published', bn: 'প্রকাশিত নয়' },
  preview: {
    en: 'Preview: you are seeing unpublished team slots. Visitors only see people marked published: true in src/catalog.js.',
    bn: 'প্রিভিউ: অপ্রকাশিত টিম স্লটগুলো দেখছেন। ভিজিটররা শুধু src/catalog.js-এ published: true করা মানুষদের দেখবেন।',
  },
  teamH: { en: 'The people who build your assistant', bn: 'যারা আপনার অ্যাসিস্ট্যান্ট বানায়' },
  teamP: {
    en: 'Developers, designers and support in Dhaka and abroad, led by founder Prisom Halder. You get one person to talk to, and the whole team behind them.',
    bn: 'ঢাকা ও বিদেশে থাকা ডেভেলপার, ডিজাইনার আর সাপোর্ট টিম, নেতৃত্বে প্রতিষ্ঠাতা প্রিজম হালদার। কথা বলবেন একজনের সাথে, পেছনে থাকবে পুরো টিম।',
  },
};

function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '·';
}

export function initCatalog() {
  const svcRoot = $('#services-root');
  const workRoot = $('#work-root');
  const teamRoot = $('#team-root');
  const preview = new URLSearchParams(location.search).get('preview') === 'team';

  function renderServices() {
    if (!svcRoot) return;
    const other = h('article', { class: 'service is-other' },
      h('h3', {}, t({ en: 'Something else in mind?', bn: 'অন্য কিছু ভাবছেন?' })),
      h('p', {}, t({ en: 'Tell us the problem in a line or two. We reply with what we would build, how long it takes and what it costs. Free.', bn: 'সমস্যাটা এক-দুই লাইনে বলুন। কী বানাব, কত সময় লাগবে আর খরচ কত, জানিয়ে দেব। ফ্রি।' })),
      h('a', { class: 'btn btn-green btn-sm', href: '#contact', 'data-track': 'service_quote', 'data-where': 'other' }, t({ en: 'Tell us what you need', bn: 'কী দরকার বলুন' })));
    svcRoot.replaceChildren(...services.map((s) =>
      h('article', { class: `service${s.id === 'chatbot' ? ' is-core' : ''}`, id: `svc-${s.id}` },
        h('div', { class: 'service-icon' }, svgIcon(s.icon)),
        h('h3', {}, t(s.name)),
        h('p', {}, t(s.line)),
        h('ul', { class: 'ticks' }, ...t(s.points).map((p) => h('li', {}, p))),
        s.proof ? h('p', { class: 'service-proof' }, h('span', {}, t(L.built)), ' ',
          ...s.proof.flatMap((p, i) => [i ? ', ' : '', h('a', { href: p.url, target: '_blank', rel: 'noopener' }, p.name)])) : null,
        s.cta
          ? h('a', { class: 'btn btn-green btn-sm', href: s.cta }, t(L.plans))
          : h('a', {
            class: 'btn btn-ghost btn-sm', href: '#contact',
            onclick: () => {
              setContext('service', { text: s.name.en });
              const sel = $('#f-plan');
              if (sel && sel.querySelector(`option[value="${s.id}"]`)) sel.value = s.id;
              track('service_quote', { service: s.id });
            },
          }, t(L.quote)))), other);
  }

  function renderWork() {
    if (!workRoot) return;
    workRoot.replaceChildren(...work.map((w) =>
      h('a', { class: 'work', href: w.url, target: '_blank', rel: 'noopener', 'data-track': 'work_open', 'data-where': w.name },
        h('img', { src: w.img, alt: `${w.name}: ${w.line.en}`, width: 720, height: 450, loading: 'lazy' }),
        h('div', { class: 'work-body' },
          h('div', { class: 'work-tags' }, ...w.tags.map((tg) => h('span', {}, tg))),
          h('h3', {}, w.name),
          h('p', {}, t(w.line)),
          h('span', { class: 'work-open' }, t(L.open))))));
  }

  function memberCard(m) {
    const photo = m.photo
      ? h('img', { src: m.photo, alt: m.name ? `${m.name}` : '', width: 96, height: 96, loading: 'lazy' })
      : h('span', { class: 'member-initials', 'aria-hidden': 'true' }, m.name ? initials(m.name) : '');
    return h('article', { class: `member${m.published ? '' : ' is-draft'}` },
      h('div', { class: 'member-photo' }, photo),
      h('h4', {}, m.name || t(L.pending)),
      h('p', { class: 'member-role' }, t(m.role)),
      m.place ? h('p', { class: 'member-place' }, t(m.place)) : null,
      m.links ? h('p', { class: 'member-links' }, ...Object.entries(m.links).flatMap(([k, u], i) => [i ? ' · ' : '', h('a', { href: u, target: '_blank', rel: 'noopener' }, k)])) : null,
      m.published ? null : h('span', { class: 'member-flag' }, t(L.draft)));
  }

  function renderTeam() {
    if (!teamRoot) return;
    const shown = team.filter((m) => (preview || m.published) && m !== team[0]);
    const others = team.filter((m) => m.published && m !== team[0]);
    teamRoot.hidden = !shown.length;

    // Founder copy switches to team copy once real teammates are published
    const h2 = $('#about h2');
    const p = $('#about .founder-copy > p');
    if (others.length || preview) {
      h2.removeAttribute('data-i18n'); p.removeAttribute('data-i18n');
      h2.textContent = t(L.teamH); p.textContent = t(L.teamP);
    }
    if (!shown.length) return;

    const groups = Object.keys(departments)
      .map((d) => [d, shown.filter((m) => m.dept === d)])
      .filter(([, list]) => list.length);
    teamRoot.replaceChildren(
      preview ? h('p', { class: 'team-preview' }, t(L.preview)) : null,
      ...groups.map(([d, list]) => h('div', { class: 'team-group' },
        h('h3', {}, t(departments[d])),
        h('div', { class: 'team-grid' }, ...list.map(memberCard)))));
  }

  const all = () => { renderServices(); renderWork(); renderTeam(); };
  onLang(all);
  all();
}
