import { $, $$, t, onLang, track } from '../lib/core.js';

/**
 * Mobile menu (the three-bar button on phones and tablets) and the
 * "you are here" highlight for both the header links and the menu links.
 */
const L = {
  open: { en: 'Open menu', bn: 'মেনু খুলুন' },
  close: { en: 'Close menu', bn: 'মেনু বন্ধ করুন' },
};

export function initMenu() {
  const btn = $('#menu-btn');
  const menu = $('#menu');
  if (!btn || !menu) return;
  const panel = $('.menu-panel', menu);
  let lastFocus = null;

  const focusables = () => $$('a[href], button:not([disabled])', panel).filter((el) => el.offsetParent !== null);

  function open() {
    lastFocus = document.activeElement;
    menu.hidden = false;
    document.body.classList.add('menu-open');
    btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      menu.classList.add('is-open');
      (panel.querySelector('.menu-links a[aria-current="true"]') || panel.querySelector('.menu-links a'))?.focus({ preventScroll: true });
    });
    track('menu_open');
  }

  function close({ restoreFocus = true } = {}) {
    if (menu.hidden) return;
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    btn.setAttribute('aria-expanded', 'false');
    setTimeout(() => (menu.hidden = true), 260);
    if (restoreFocus) lastFocus?.focus?.({ preventScroll: true });
  }

  btn.addEventListener('click', () => (menu.hidden ? open() : close()));
  $$('[data-menu-close]', menu).forEach((el) => el.addEventListener('click', () => close()));
  menu.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"], [data-open], a[data-wa]');
    if (!link) return;
    if (link.matches('.menu-links a')) track('menu_link', { to: link.getAttribute('href') });
    close({ restoreFocus: false });
  });
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // Rotating a tablet to a wide screen hides the button, so close the menu too
  matchMedia('(min-width: 1101px)').addEventListener?.('change', (m) => m.matches && close({ restoreFocus: false }));

  const label = () => btn.setAttribute('aria-label', t(btn.getAttribute('aria-expanded') === 'true' ? L.close : L.open));
  new MutationObserver(label).observe(btn, { attributes: true, attributeFilter: ['aria-expanded'] });
  onLang(() => {
    label();
    $('.menu-x', menu)?.setAttribute('aria-label', t(L.close));
  });
  label();

  initScrollSpy();
}

/** Marks the link of the section on screen with aria-current. */
function initScrollSpy() {
  const links = $$('.nav a[href^="#"], .menu-links a[href^="#"]');
  const ids = [...new Set(links.map((a) => a.getAttribute('href').slice(1)))];
  const target = (id) => (id === 'top' ? $('#hero') : document.getElementById(id));
  const sections = ids.map((id) => [id, target(id)]).filter(([, el]) => el);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const visible = new Map();
  const mark = () => {
    // The topmost section that crosses the reading line wins
    let best = null;
    for (const [id, el] of sections) {
      if (!visible.get(id) || el.hidden) continue;
      if (!best || el.getBoundingClientRect().top < best[1].getBoundingClientRect().top) best = [id, el];
    }
    links.forEach((a) => {
      const on = best && a.getAttribute('href') === `#${best[0]}`;
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => visible.set(sections.find(([, el]) => el === e.target)[0], e.isIntersecting));
    mark();
  }, { rootMargin: '-35% 0px -60% 0px' });
  sections.forEach(([, el]) => io.observe(el));
}
