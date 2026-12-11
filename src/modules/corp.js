import { $, $$, h, t, num, onLang, track } from '../lib/core.js';
import { svgUse } from '../lib/people.js';
import { services, serviceGroups, models, projects, projectFilters, industries, stack } from '../data/site.js';
import { team } from '../catalog.js';

/** Renderers for the corporate pages. Each takes a root element (or selector). */
const root = (r) => (typeof r === 'string' ? $(r) : r);
const L = {
  open: { en: 'Open live', bn: 'লাইভ খুলুন' },
  study: { en: 'Read the project', bn: 'প্রজেক্টটা পড়ুন' },
  code: { en: 'Code', bn: 'কোড' },
};

export function renderServiceGroups(r) {
  const el = root(r);
  if (!el) return;
  const draw = () => el.replaceChildren(...Object.entries(serviceGroups).map(([gid, g]) =>
    h('div', { class: `svc-group ${g.cls}` },
      h('h3', {}, svgUse(g.icon, 'i'), t(g.name)),
      h('ul', { class: 'svc-list' }, ...services.filter((s) => s.group === gid).map((s) =>
        h('li', {}, h('a', { href: s.link || `/services/#${s.id}` },
          h('span', { class: 'svc-ico' }, svgUse(s.icon, 'i')),
          h('span', {}, h('strong', {}, t(s.name)), h('small', {}, t(s.line))),
          svgUse('i-arrow', 'go'))))))));
  onLang(draw);
  draw();
}

export function renderModels(r) {
  const el = root(r);
  if (!el) return;
  const pickLabel = { en: 'Most chosen', bn: 'সবচেয়ে বেশি বেছে নেওয়া' };
  const draw = () => el.replaceChildren(...models.map((m) =>
    h('article', { class: `model${m.pick ? ' is-pick' : ''}`, id: `model-${m.id}` },
      h('div', {}, m.pick ? h('span', { class: 'model-badge' }, t(pickLabel)) : null, h('h3', { style: m.pick ? 'margin-top:.5rem' : null }, t(m.name))),
      h('p', {}, t(m.line)),
      h('dl', {}, ...m.rows.flatMap(([k, v]) => [h('dt', {}, t(k)), h('dd', {}, t(v))])),
      h('a', { class: 'arrow-link', href: m.href, 'data-track': 'model_cta', 'data-where': m.id }, h('span', {}, t(m.cta)), svgUse('i-arrow', 'i')))));
  onLang(draw);
  draw();
}

function projectLinks(p) {
  return h('div', { class: 'proj-links' },
    h('a', { class: 'arrow-link', href: `/work/${p.slug}/` }, h('span', {}, t(L.study)), svgUse('i-arrow', 'i')),
    h('a', { class: 'arrow-link', href: p.url, target: '_blank', rel: 'noopener', 'data-track': 'project_open', 'data-where': p.slug }, h('span', {}, t(L.open)), svgUse('i-ext', 'i')));
}

export function renderProjectRows(r, slugs) {
  const el = root(r);
  if (!el) return;
  const list = slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
  const draw = () => el.replaceChildren(...list.map((p) =>
    h('article', { class: 'proj-row' },
      h('a', { class: 'proj-shot', href: `/work/${p.slug}/`, 'aria-label': p.name },
        h('img', { src: p.img, alt: `${p.name}: ${t(p.line)}`, width: 720, height: 450, loading: 'lazy' })),
      h('div', { class: 'proj-copy' },
        h('div', { class: 'proj-tags' }, h('span', { class: 'tag' }, t(p.industry)), h('span', { class: 'tag' }, t(p.kind))),
        h('h3', {}, p.name),
        h('p', {}, t(p.line)),
        h('p', {}, t(p.built)),
        projectLinks(p)))));
  onLang(draw);
  draw();
}

export function renderProjectGrid(r, filterRoot) {
  const el = root(r);
  if (!el) return;
  const fr = root(filterRoot);
  let filter = 'all';
  const draw = () => {
    el.replaceChildren(...projects.filter((p) => filter === 'all' || p.filter.includes(filter)).map((p) =>
      h('a', { class: 'proj-card', href: `/work/${p.slug}/` },
        h('img', { src: p.img, alt: '', width: 720, height: 450, loading: 'lazy' }),
        h('div', { class: 'proj-card-body' },
          h('div', { class: 'proj-tags' }, h('span', { class: 'tag' }, t(p.industry))),
          h('h3', {}, p.name),
          h('p', {}, t(p.line)),
          h('span', { class: 'arrow-link' }, h('span', {}, t(L.study)), svgUse('i-arrow', 'i'))))));
  };
  const drawFilters = (filters) => fr?.replaceChildren(...filters.map(([id, label]) =>
    h('button', { type: 'button', class: 'ftab', 'aria-pressed': String(filter === id), onclick: () => { filter = id; drawFilters(filters); draw(); track('work_filter', { filter: id }); } }, t(label))));
  onLang(() => { drawFilters(projectFilters); draw(); });
  drawFilters(projectFilters);
  draw();
}

export function renderIndustries(r) {
  const el = root(r);
  if (!el) return;
  const draw = () => el.replaceChildren(...industries.map((i) =>
    h('a', { href: i.href }, svgUse(i.icon, 'i'), t(i.name))));
  onLang(draw);
  draw();
}

export function renderStack(r) {
  const el = root(r);
  if (!el) return;
  const draw = () => el.replaceChildren(...stack.map(([name, tools]) =>
    h('div', {}, h('h3', {}, t(name)), h('ul', {}, ...tools.map((x) => h('li', {}, x))))));
  onLang(draw);
  draw();
}

/** [data-count] numbers come from the data, so they never drift. */
export function fillCounts() {
  const n = {
    team: team.filter((m) => !m.sample && !m.pending).length,
    projects: projects.length,
    services: services.length,
  };
  const draw = () => $$('[data-count], [data-num]').forEach((el) => {
    const v = el.dataset.count ? n[el.dataset.count] : Number(el.dataset.num);
    if (v != null && !Number.isNaN(v)) el.textContent = num(v);
  });
  onLang(draw);
  draw();
}

/* ── Homepage v3 ─────────────────────────────────────────── */

/** Three live projects as a bento: one large, two small. */
export function renderBento(r, slugs) {
  const el = root(r);
  if (!el) return;
  const list = slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
  const draw = () => el.replaceChildren(...list.map((p, i) =>
    h('a', { class: 'bento-tile', href: `/work/${p.slug}/`, 'data-track': 'bento_open', 'data-where': p.slug },
      h('img', { src: p.img, alt: `${p.name}: ${t(p.line)}`, width: 720, height: 450, loading: i ? 'lazy' : 'eager' }),
      h('span', { class: 'bento-cap' },
        h('span', {}, h('b', {}, p.name), h('small', {}, t(p.kind))),
        svgUse('i-arrow', 'i')))));
  onLang(draw);
  draw();
}

/** Software and engineering services as a compact list (the AI ones have the demo above). */
export function renderSoftwareList(r) {
  const el = root(r);
  if (!el) return;
  const draw = () => el.replaceChildren(...services.filter((s) => s.group !== 'ai').map((s) =>
    h('li', { class: serviceGroups[s.group]?.cls || '' },
      h('a', { href: s.link || `/services/#${s.id}` },
        h('span', { class: 'svc-ico' }, svgUse(s.icon, 'i')),
        h('span', {}, h('strong', {}, t(s.name)), h('small', {}, t(s.line)))))));
  onLang(draw);
  draw();
}

/** Ways to work, one line each, linking to the full comparison. */
export function renderWays(r) {
  const el = root(r);
  if (!el) return;
  const draw = () => el.replaceChildren(...models.map((m) =>
    h('a', { class: 'way', href: m.href, 'data-track': 'model_cta', 'data-where': m.id },
      h('b', {}, t(m.name)),
      h('span', {}, t(m.rows[0][1])),
      h('em', {}, t(m.cta), svgUse('i-arrow', 'i')))));
  onLang(draw);
  draw();
}
