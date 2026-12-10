import { $, h, t, onLang, track } from '../lib/core.js';
import { team, countries, samplesAllowed } from '../catalog.js';
import { flag, placeholderPortrait, svgUse } from '../lib/people.js';

/**
 * "Meet Our Global Team". Real people always show. Sample profiles show
 * only where samplesAllowed('team') says so, and always carry a visible
 * "Sample profile" stamp, an illustrated portrait and no links.
 * The section stays hidden while the founder (already shown above) would
 * be the only person in it.
 */
const L = {
  title: { en: 'Meet Our Global Team', bn: 'আমাদের গ্লোবাল টিমের সাথে পরিচিত হোন' },
  titleLocal: { en: 'Meet the team', bn: 'আমাদের টিম' },
  lede: {
    en: (list) => `The developers, designers and engineers behind every TechTeria project, working from ${list}.`,
    bn: (list) => `TechTeria-র প্রতিটা প্রজেক্টের পেছনের ডেভেলপার, ডিজাইনার আর ইঞ্জিনিয়াররা, কাজ করছেন ${list} থেকে।`,
  },
  all: { en: 'All countries', bn: 'সব দেশ' },
  note: {
    en: 'Sample profiles show how this section will look. They are fictional and are not TechTeria employees; real team members will replace them.',
    bn: 'নমুনা প্রোফাইলগুলো দেখায় এই অংশটা কেমন দেখাবে। এগুলো কাল্পনিক, TechTeria-র কর্মী নন; আসল টিম মেম্বাররা এদের জায়গা নেবেন।',
  },
  sample: { en: 'Sample profile', bn: 'নমুনা প্রোফাইল' },
  linkedinMissing: { en: 'LinkedIn URL', bn: 'LinkedIn URL' },
  githubMissing: { en: 'GitHub URL', bn: 'GitHub URL' },
  and: { en: 'and', bn: 'ও' },
};

function joinList(items) {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} ${t(L.and)} ${items[items.length - 1]}`;
}

function socialLink(label, url, sample) {
  if (url) {
    return h('a', { class: 'social', href: url, target: '_blank', rel: 'noopener', 'aria-label': label }, svgUse('i-link', 'i'), label);
  }
  // Samples show where the link will go; real profiles just leave it out.
  return sample ? h('span', { class: 'social is-empty', title: 'Add the URL in src/catalog.js' }, label) : null;
}

function card(m) {
  const where = [t(m.location), t(countries[m.country])].filter(Boolean).join(', ');
  return h('article', { class: `pcard${m.sample ? ' is-sample' : ''}` },
    h('div', { class: 'pcard-portrait' },
      m.photo && !m.sample
        ? h('img', { src: m.photo, alt: `${m.name}, ${t(m.title)}`, width: 400, height: 500, loading: 'lazy' })
        : placeholderPortrait(m.country),
      m.sample ? h('span', { class: 'pcard-stamp' }, t(L.sample)) : null),
    h('div', { class: 'pcard-body' },
      h('h4', {}, m.name),
      h('p', { class: 'pcard-title' }, t(m.title)),
      h('p', { class: 'pcard-where' }, flag(m.country), where),
      h('div', { class: 'pcard-social' },
        socialLink('LinkedIn', m.linkedin, m.sample),
        socialLink('GitHub', m.github, m.sample))));
}

export function initTeam() {
  const section = $('#team');
  if (!section) return;
  const tabs = $('#team-tabs');
  const grid = $('#team-cards');
  const note = $('#team-note');
  let filter = 'all';

  const people = team.filter((m) => !m.sample || samplesAllowed('team'));
  const realOthers = team.filter((m) => !m.sample && m.name !== 'Prisom Halder');
  const showSection = realOthers.length > 0 || people.some((m) => m.sample);
  section.hidden = !showSection;
  if (!showSection) return;

  const order = Object.keys(countries).filter((c) => people.some((m) => m.country === c));
  const realCountries = new Set(team.filter((m) => !m.sample).map((m) => m.country));
  const shownSamples = people.some((m) => m.sample);

  function render() {
    // Heading: "global" only when people really are in more than one country
    // (or while the labelled samples are on show).
    const global = shownSamples || realCountries.size > 1;
    $('#team-title').textContent = t(global ? L.title : L.titleLocal);
    $('#team-lede').textContent = t(L.lede, joinList(order.map((c) => t(countries[c].inText || countries[c]))));
    note.hidden = !shownSamples;
    note.textContent = t(L.note);

    tabs.hidden = order.length < 2;
    tabs.replaceChildren(
      ...[['all', t(L.all), people.length], ...order.map((c) => [c, t(countries[c]), people.filter((m) => m.country === c).length])]
        .map(([id, label, n]) => h('button', {
          type: 'button', role: 'tab', 'aria-selected': String(filter === id), class: 'ctab',
          onclick: () => { filter = id; render(); track('team_filter', { country: id }); },
        }, id !== 'all' ? flag(id) : null, label, h('span', { class: 'ctab-n' }, String(n)))));

    const groups = (filter === 'all' ? order : [filter]).map((c) => [c, people.filter((m) => m.country === c)]);
    grid.replaceChildren(...groups.map(([c, list]) =>
      h('div', { class: 'tgroup' },
        h('h3', { class: 'tgroup-h' }, flag(c), t(countries[c])),
        h('div', { class: 'tgrid' }, ...list.map(card)))));
  }

  onLang(render);
  render();
}
