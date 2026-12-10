import { $, $$, reducedMotion, sleep } from '../lib/core.js';

/** The one orchestrated moment: a 2 AM message, the reply, the order slip. */
export function initHero() {
  const thread = $('#hero-thread');
  const slip = $('#hero-slip');
  if (!thread || !slip) return;
  const msgs = $$('.msg', thread);
  const typing = $('.typing', thread);

  if (reducedMotion()) {
    msgs.forEach((m) => m.classList.add('is-in'));
    slip.classList.add('is-in');
    return;
  }

  let played = false;
  const play = async () => {
    if (played) return;
    played = true;
    const show = (el) => el.classList.add('is-in');
    const type = async (ms) => {
      thread.append(typing);
      typing.classList.add('is-in');
      await sleep(ms);
      typing.classList.remove('is-in');
    };
    await sleep(350);
    show(msgs[0]);
    await type(1100);
    show(msgs[1]);
    await sleep(1200);
    show(msgs[2]);
    await type(900);
    show(msgs[3]);
    await sleep(500);
    show(slip);
  };

  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { play(); io.disconnect(); }
  }, { threshold: 0.3 });
  io.observe(thread);
}
