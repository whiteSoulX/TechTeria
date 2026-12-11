import { $, onLang } from '../lib/core.js';

/**
 * The few moving parts of the site. Each one has a job:
 * - the header gains a shadow once the page scrolls, so it reads as floating;
 * - the hero chat plays its conversation once, to show what the assistant does;
 * - the statement lights up word by word as it is read.
 * Nothing else animates on scroll. Reduced motion shows everything at once.
 */
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initHeaderScroll() {
  const header = $('.site-header');
  if (!header) return;
  let ticking = false;
  const update = () => { header.classList.toggle('is-scrolled', scrollY > 8); ticking = false; };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/** Plays the hero conversation once, when it comes into view. */
export function initHeroChat() {
  const fig = $('.hero-chat');
  const thread = $('#hc-thread');
  if (!fig || !thread || reduced()) return;
  const items = [...thread.children];
  const order = $('#hc-order');
  fig.classList.add('chat-play');

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const show = (el) => requestAnimationFrame(() => el.classList.add('is-in'));
  const typing = () => {
    const li = document.createElement('li');
    li.className = 'a typing';
    li.setAttribute('aria-hidden', 'true');
    li.innerHTML = '<i></i><i></i><i></i>';
    return li;
  };

  async function play() {
    await wait(700);
    for (const el of items) {
      if (el.classList.contains('a')) {
        const dots = typing();
        el.before(dots);
        show(dots);
        await wait(750);
        dots.remove();
      }
      show(el);
      await wait(el.classList.contains('a') ? 900 : 650);
    }
    if (order) show(order);
  }

  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); play(); }
  }, { threshold: 0.35 });
  io.observe(fig);
}

/** Splits [data-words] into words that light up as the reader scrolls past. */
export function initWordReveal() {
  const el = $('[data-words]');
  if (!el) return;
  let words = [];
  const split = () => {
    const text = el.textContent.trim();
    // Screen readers get the sentence whole; the word spans are only for the eye.
    const spoken = document.createElement('span');
    spoken.className = 'sr-only';
    spoken.textContent = text;
    const shown = document.createElement('span');
    shown.setAttribute('aria-hidden', 'true');
    shown.append(...text.split(/\s+/).map((w, i, all) => {
      const s = document.createElement('span');
      s.className = 'w';
      s.textContent = i < all.length - 1 ? `${w} ` : w;
      return s;
    }));
    el.replaceChildren(spoken, shown);
    words = [...shown.children];
    update();
  };

  let ticking = false;
  function update() {
    ticking = false;
    if (reduced()) { words.forEach((w) => w.classList.add('on')); return; }
    const r = el.getBoundingClientRect();
    const vh = innerHeight;
    // Starts as the text enters the lower part of the screen; done by the time it reaches the upper third.
    const start = vh * 0.85;
    const end = vh * 0.35;
    const progress = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.5)));
    const lit = Math.round(progress * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));
  }

  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update, { passive: true });
  onLang(split);
  split();
}
