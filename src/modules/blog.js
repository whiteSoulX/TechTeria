import { $, h, t, onLang } from '../lib/core.js';
import { posts } from '../blog.js';
import { svgUse } from '../lib/people.js';

/** Blog cards linking to the guide pages (/blog/<id>/). */
const L = {
  read: { en: 'Read the guide', bn: 'গাইডটা পড়ুন' },
  min: { en: (n) => `${n} min read`, bn: (n) => `${n} মিনিটে পড়া` },
};

export function initBlogCards(sel = '#posts', { exclude = null, limit = 0 } = {}) {
  const root = $(sel);
  if (!root) return;
  let list = posts.filter((p) => p.id !== exclude);
  if (limit) list = list.slice(0, limit);
  const draw = () => root.replaceChildren(...list.map((p) =>
    h('a', { class: 'guide', href: `/blog/${p.id}/` },
      h('span', { class: 'guide-tag' }, t(p.tag)),
      h('h3', {}, t(p.title)),
      h('p', {}, t(p.summary)),
      h('span', { class: 'guide-foot' },
        h('span', {}, t(L.min, p.minutes)),
        h('strong', {}, svgUse('i-read', 'i'), t(L.read))))));
  onLang(draw);
  draw();
}

export const minutesLabel = L.min;
