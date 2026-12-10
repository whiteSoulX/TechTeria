import { $, $$, t, onLang, track } from '../lib/core.js';

/**
 * Header behaviour: the Services mega menu (desktop), the three-bar menu
 * (phones and tablets), marking the current page, and the "you are here"
 * highlight for in-page tabs (.page-nav).
 */
const L = {
  open: { en: 'Open menu', bn: 'মেনু খুলুন' },
  close: { en: 'Close menu', bn: 'মেনু বন্ধ করুন' },
};

export function initMenu() {
  initDrawer();
  initMega();
  markCurrentPage();
  initScrollSpy();
}

function initDrawer() {
  const btn = $('#menu-btn');
  const menu = $('#menu');
  if (!btn || !menu) return;
  const panel = $('.menu-panel', menu);
  let lastFocus = null;

  const focusables = () => $$('a[href], button:not([disabled]), summary', panel).filter((el) => el.offsetParent !== null);

  function open() {
    lastFocus = document.activeElement;
    menu.hidden = false;
    document.body.classList.add('menu-open');
    btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      menu.classList.add('is-open');
      (panel.querySelector('.menu-links a[aria-current="page"]') || panel.querySelector('.menu-links a'))?.focus({ preventScroll: true });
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
    const link = e.target.closest('a[href], [data-open]');
    if (!link) return;
    if (link.closest('.menu-links')) track('menu_link', { to: link.getAttribute('href') });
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
  matchMedia('(min-width: 1181px)').addEventListener?.('change', (m) => m.matches && close({ restoreFocus: false }));

  const label = () => btn.setAttribute('aria-label', t(btn.getAttribute('aria-expanded') === 'true' ? L.close : L.open));
  new MutationObserver(label).observe(btn, { attributes: true, attributeFilter: ['aria-expanded'] });
  onLang(() => {
    label();
    $('.menu-x', menu)?.setAttribute('aria-label', t(L.close));
  });
  label();
}

function initMega() {
  const btn = $('#mega-btn');
  const panel = $('#mega');
  if (!btn || !panel) return;
  const item = btn.closest('.nav-item');
  let timer;
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  const set = (on) => {
    clearTimeout(timer);
    btn.setAttribute('aria-expanded', String(on));
    panel.hidden = !on;
    document.body.classList.toggle('mega-open', on);
    if (on) track('mega_open');
  };
  const canHover = matchMedia('(hover: hover) and (pointer: fine)');

  btn.addEventListener('click', () => set(!isOpen()));
  item.addEventListener('mouseenter', () => { if (canHover.matches) { clearTimeout(timer); timer = setTimeout(() => set(true), 80); } });
  item.addEventListener('mouseleave', () => { if (canHover.matches) { clearTimeout(timer); timer = setTimeout(() => set(false), 220); } });
  item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (isOpen() && !item.contains(e.target)) set(false);
  });
  panel.addEventListener('click', (e) => { if (e.target.closest('a, [data-open]')) set(false); });
}

/** aria-current="page" on header and menu links that point at this page. */
function markCurrentPage() {
  const norm = (p) => (p.endsWith('/') ? p : p.replace(/\/index\.html$/, '/'));
  const here = norm(location.pathname);
  const section = '/' + (here.split('/')[1] || '');
  $$('.nav > a, .menu-links > li > a').forEach((a) => {
    const u = new URL(a.href, location.href);
    if (u.hash) return;
    const path = norm(u.pathname);
    const on = path === here || (path !== '/' && section !== '/' && path === `${section}/`);
    if (on) a.setAttribute('aria-current', 'page');
  });
  if (here.startsWith('/services/')) $('#mega-btn')?.classList.add('is-current');
}

/** Highlights the in-page tab of the section on screen. */
function initScrollSpy() {
  const links = $$('.page-nav a[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;
  const sections = links.map((a) => [a, document.getElementById(a.getAttribute('href').slice(1))]).filter(([, el]) => el);
  const visible = new Map();
  const mark = () => {
    let best = null;
    for (const [a, el] of sections) {
      if (!visible.get(el) || el.hidden) continue;
      if (!best || el.getBoundingClientRect().top < best[1].getBoundingClientRect().top) best = [a, el];
    }
    links.forEach((a) => (best && a === best[0] ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    // Keep the active tab in view inside a horizontally scrolling tab bar
    const bar = best?.[0].closest('.page-nav-inner');
    if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: best[0].offsetLeft - 24, behavior: 'smooth' });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => visible.set(e.target, e.isIntersecting));
    mark();
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(([, el]) => io.observe(el));
}
