import { $, h, t, onLang, track } from '../lib/core.js';
import { setContext } from '../lib/lead.js';
import { services, work } from '../catalog.js';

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
};

export function initCatalog() {
  const svcRoot = $('#services-root');
  const workRoot = $('#work-root');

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

  const all = () => { renderServices(); renderWork(); };
  onLang(all);
  all();
}
