import { $, t, num, onLang } from '../lib/core.js';
import { S } from '../i18n.js';
import { config, foundingActive } from '../config.js';

/** Founding-offer bar and notes. All driven by config.founding.slotsLeft. */
export function initOffer() {
  const bar = $('#offerbar');
  const note = $('#founding-note');
  const render = () => {
    const on = foundingActive();
    bar.hidden = !on;
    if (note) note.hidden = !on;
    if (on) $('#offer-left').textContent = t(S.offerLeft, num(config.founding.slotsLeft), num(config.founding.total));
  };
  render();
  onLang(render);
}
