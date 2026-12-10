import { $, h, t, onLang, track } from '../lib/core.js';
import { posts } from '../blog.js';
import { svgUse } from '../lib/people.js';

/** Blog cards, plus a reader that opens each guide on this page (#post-<id>). */
const L = {
  read: { en: 'Read the guide', bn: 'গাইডটা পড়ুন' },
  min: { en: (n) => `${n} min read`, bn: (n) => `${n} মিনিটে পড়া` },
  by: { en: 'By the TechTeria team', bn: 'TechTeria টিমের লেখা' },
  close: { en: 'Close guide', bn: 'গাইড বন্ধ করুন' },
  demo: { en: 'Get a free demo', bn: 'ফ্রি ডেমো নিন' },
  ask: { en: 'Ask Teria', bn: 'টেরিয়াকে জিজ্ঞেস করুন' },
};

/** Text may hold simple links written by us in src/blog.js. */
function rich(tag, html) {
  const el = h(tag);
  el.innerHTML = html;
  return el;
}

function block(b) {
  if (b.p) return rich('p', b.p);
  if (b.h) return h('h3', {}, b.h);
  if (b.ol) return h('ol', {}, ...b.ol.map((x) => rich('li', x)));
  if (b.ul) return h('ul', {}, ...b.ul.map((x) => rich('li', x)));
  if (b.qa) return h('ol', {}, ...b.qa.map(([q, why]) => h('li', {}, h('strong', {}, q), h('span', {}, why))));
  return null;
}

export function initBlog() {
  const root = $('#posts');
  const dialog = $('#reader');
  const body = $('#reader-body');
  if (!root || !dialog) return;
  let current = null;

  function renderCards() {
    root.replaceChildren(...posts.map((p) =>
      h('button', { type: 'button', class: 'guide', onclick: () => open(p.id, true) },
        h('span', { class: 'guide-tag' }, t(p.tag)),
        h('h3', {}, t(p.title)),
        h('p', {}, t(p.summary)),
        h('span', { class: 'guide-foot' },
          h('span', {}, t(L.min, p.minutes)),
          h('strong', {}, svgUse('i-read', 'i'), t(L.read))))));
  }

  function renderPost(p) {
    body.replaceChildren(
      h('span', { class: 'guide-tag' }, t(p.tag)),
      h('h2', { id: 'reader-title' }, t(p.title)),
      h('p', { class: 'reader-meta' }, `${t(L.by)} · ${t(L.min, p.minutes)}`),
      ...t(p.body).map(block),
      h('div', { class: 'reader-cta' },
        h('a', { class: 'btn btn-ink', href: '#contact', 'data-close-reader': '' }, t(L.demo)),
        h('button', { type: 'button', class: 'btn btn-ghost', 'data-open': 'voice', 'data-close-reader': '' }, t(L.ask))));
    $('#reader-x').setAttribute('aria-label', t(L.close));
  }

  function open(id, push) {
    const p = posts.find((x) => x.id === id);
    if (!p) return;
    current = p;
    renderPost(p);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    if (push) history.replaceState(null, '', `#post-${p.id}`);
    track('blog_open', { post: p.id });
  }

  function close() {
    if (dialog.open) dialog.close();
  }
  dialog.addEventListener('close', () => {
    current = null;
    if (location.hash.startsWith('#post-')) history.replaceState(null, '', '#blog');
  });
  $('#reader-x').addEventListener('click', close);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) { close(); return; } // backdrop
    const a = e.target.closest('a[href^="#"], [data-close-reader]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('#post-')) { e.preventDefault(); open(href.slice(6), true); return; }
    close();
  });

  // Links like <a href="#post-which"> anywhere on the page open the reader
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#post-"]');
    if (!a || dialog.contains(a)) return;
    e.preventDefault();
    open(a.getAttribute('href').slice(6), true);
  });
  const fromHash = () => {
    if (location.hash.startsWith('#post-')) {
      $('#blog')?.scrollIntoView({ block: 'start' });
      open(location.hash.slice(6), false);
    }
  };
  addEventListener('hashchange', fromHash);

  onLang(() => {
    renderCards();
    if (current) renderPost(current);
  });
  renderCards();
  fromHash();
}
