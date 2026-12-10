import { $, $$, h, t, onLang, track } from '../lib/core.js';
import { team, countries, teamGroups, samplesAllowed } from '../catalog.js';
import { waLink } from '../config.js';
import { flag, placeholderPortrait, svgUse, initials } from '../lib/people.js';

/**
 * Team section. Real people always show. Demo profiles (`sample: true`) and
 * unconfirmed entries (`pending: true`) show only where samplesAllowed('team')
 * says so, each with a visible stamp. People are grouped by country when they
 * are in more than one, otherwise by team (developers, business & operations).
 */
const L = {
  title: { en: 'Meet Our Global Team', bn: 'আমাদের গ্লোবাল টিমের সাথে পরিচিত হোন' },
  titleLocal: { en: 'Meet the team', bn: 'আমাদের টিমের সাথে পরিচিত হোন' },
  lede: {
    en: (list) => `The developers behind every TechTeria project, working from ${list}. You talk to the people who build your system.`,
    bn: (list) => `TechTeria-র প্রতিটা প্রজেক্টের পেছনের ডেভেলপাররা, কাজ করছেন ${list} থেকে। যারা আপনার সিস্টেম বানায়, তাদের সাথেই কথা বলবেন।`,
  },
  all: { en: 'All', bn: 'সবাই' },
  note: {
    en: 'Profiles stamped “Demo profile” show how this section will look. They are fictional and are not TechTeria staff.',
    bn: '“ডেমো প্রোফাইল” ছাপ দেওয়া প্রোফাইলগুলো শুধু দেখায় এই অংশ কেমন দেখাবে। এগুলো কাল্পনিক, TechTeria-র কর্মী নন।',
  },
  sample: { en: 'Demo profile', bn: 'ডেমো প্রোফাইল' },
  pending: { en: 'Name to confirm', bn: 'নাম নিশ্চিত করতে হবে' },
  and: { en: 'and', bn: 'ও' },
  forYou: { en: 'What I can do for you', bn: 'আপনার জন্য যা করতে পারি' },
  ask: { en: (n) => `Ask ${n}`, bn: (n) => `${n}-কে জিজ্ঞেস করুন` },
  askMsg: {
    en: (name, topic) => `Hi TechTeria, I'd like to talk to ${name} about ${topic}.`,
    bn: (name, topic) => `হাই TechTeria, ${name}-এর সাথে ${topic} নিয়ে কথা বলতে চাই।`,
  },
};

// A stable hue per name, so photo-less cards don't all look the same
const hueOf = (name) => [...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);

function joinList(items) {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} ${t(L.and)} ${items[items.length - 1]}`;
}

const isPreviewOnly = (m) => m.sample || m.pending;

function socialLink(label, url, showEmpty) {
  if (url) return h('a', { class: 'social', href: url, target: '_blank', rel: 'noopener', 'aria-label': `${label}` }, svgUse('i-link', 'i'), label);
  return showEmpty ? h('span', { class: 'social is-empty', title: 'Add the URL in src/catalog.js' }, label) : null;
}

function portrait(m) {
  if (m.photo && !m.sample) return h('img', { src: m.photo, alt: `${m.name}, ${t(m.title)}`, width: 400, height: 500, loading: 'lazy' });
  if (m.sample) return placeholderPortrait(m.country);
  // Real person, photo still to come: initials over their role mark
  return h('div', { class: 'portrait-initials', 'aria-hidden': 'true', 'data-group': m.group, style: `--hue:${200 + (hueOf(m.name) % 60)}` },
    m.icon ? svgUse(m.icon, 'portrait-glyph') : null,
    h('span', {}, initials(m.name)));
}

export function card(m) {
  const where = [t(m.location), t(countries[m.country])].filter(Boolean).join(', ');
  const stamp = m.sample ? t(L.sample) : m.pending ? t(L.pending) : '';
  const first = m.name.split(' ')[0];
  const ask = !isPreviewOnly(m) && m.topic
    ? h('a', {
      class: 'pcard-ask', href: waLink(t(L.askMsg, m.name, t(m.topic))), target: '_blank', rel: 'noopener',
      onclick: () => track('whatsapp_click', { where: 'team', person: m.name }),
    }, svgUse('i-wa', 'i'), t(L.ask, first))
    : null;
  return h('article', { class: `pcard${isPreviewOnly(m) ? ' is-sample' : ''}` },
    h('div', { class: 'pcard-portrait' }, portrait(m), stamp ? h('span', { class: 'pcard-stamp' }, stamp) : null),
    h('div', { class: 'pcard-body' },
      h('h4', {}, m.name),
      h('p', { class: 'pcard-title' }, t(m.title)),
      h('p', { class: 'pcard-where' }, flag(m.country), where),
      m.bio ? h('p', { class: 'pcard-bio', 'data-label': t(L.forYou) }, t(m.bio)) : null,
      m.skills?.length ? h('ul', { class: 'pcard-skills', 'aria-label': 'Skills' }, ...m.skills.map((s) => h('li', {}, s))) : null,
      h('div', { class: 'pcard-actions' },
        ask,
        socialLink('LinkedIn', m.linkedin, isPreviewOnly(m)),
        socialLink('GitHub', m.github, isPreviewOnly(m)))));
}

export function initTeam() {
  const section = $('#team');
  if (!section) return;
  const tabs = $('#team-tabs');
  const grid = $('#team-cards');
  const note = $('#team-note');
  let filter = 'all';

  const preview = samplesAllowed('team');
  const people = team.filter((m) => !isPreviewOnly(m) || preview);
  const realOthers = team.filter((m) => !isPreviewOnly(m) && m.name !== 'Prisom Halder');
  section.hidden = !(realOthers.length || people.some(isPreviewOnly));
  if (section.hidden) {
    // Point "Team" links at the founder block instead
    $$('a[href="#team"]').forEach((a) => a.setAttribute('href', '#about'));
    return;
  }

  const countryOrder = Object.keys(countries).filter((c) => people.some((m) => m.country === c));
  const byCountry = countryOrder.length > 1;
  const keyOf = (m) => (byCountry ? m.country : m.group || 'dev');
  const order = byCountry ? countryOrder : Object.keys(teamGroups).filter((g) => people.some((m) => (m.group || 'dev') === g));
  const labelOf = (k) => (byCountry ? t(countries[k]) : t(teamGroups[k]));
  const realCountries = new Set(team.filter((m) => !isPreviewOnly(m)).map((m) => m.country));

  function render() {
    $('#team-title').textContent = t(realCountries.size > 1 ? L.title : L.titleLocal);
    $('#team-lede').textContent = t(L.lede, joinList([...realCountries].map((c) => t(countries[c].inText || countries[c]))));
    note.hidden = !people.some((m) => m.sample);
    note.textContent = t(L.note);

    tabs.hidden = order.length < 2;
    tabs.replaceChildren(
      ...[['all', t(L.all), people.length], ...order.map((k) => [k, labelOf(k), people.filter((m) => keyOf(m) === k).length])]
        .map(([id, label, n]) => h('button', {
          type: 'button', role: 'tab', 'aria-selected': String(filter === id), class: 'ctab',
          onclick: () => { filter = id; render(); track('team_filter', { group: id }); },
        }, byCountry && id !== 'all' ? flag(id) : null, label, h('span', { class: 'ctab-n' }, String(n)))));

    const groups = (filter === 'all' ? order : [filter]).map((k) => [k, people.filter((m) => keyOf(m) === k)]);
    grid.replaceChildren(...groups.map(([k, list]) =>
      h('div', { class: 'tgroup' },
        h('h3', { class: 'tgroup-h' }, byCountry ? flag(k) : null, labelOf(k)),
        h('div', { class: 'tgrid' }, ...list.map(card)))));
  }

  onLang(render);
  render();
}

/** A few real people, e.g. the developers on the home page. */
export function renderTeamPreview(sel, { group = 'dev', limit = 4 } = {}) {
  const el = $(sel);
  if (!el) return;
  const list = team.filter((m) => !isPreviewOnly(m) && (!group || m.group === group)).slice(0, limit);
  const draw = () => el.replaceChildren(...list.map(card));
  onLang(draw);
  draw();
}
