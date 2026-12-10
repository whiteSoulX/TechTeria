import { $, t, num, onLang } from '../lib/core.js';
import { S } from '../i18n.js';
import { config, foundingActive } from '../config.js';

/** Founding-offer bar and notes. All driven by config.founding.slotsLeft. */
export function initOffer() {
  const bar = $('#offerbar');
  const note = $('#founding-note');
  if (!bar && !note) return;
  const render = () => {
    const on = foundingActive();
    if (bar) bar.hidden = !on;
    if (note) note.hidden = !on;
    if (on && $('#offer-left')) $('#offer-left').textContent = t(S.offerLeft, num(config.founding.slotsLeft), num(config.founding.total));
  };
  render();
  onLang(render);
}
