import { $, t, onLang } from '../lib/core.js';
import { S } from '../i18n.js';

/**
 * Industry personalisation. A link like /?for=restaurant (from an ad or a
 * post) tailors the hero line, the examples, the demo builder and the form.
 * Sections listen for the `tt:industry` event.
 */
const ALIASES = {
  clothing: 'clothing', fashion: 'clothing', fcommerce: 'clothing', shop: 'clothing',
  restaurant: 'restaurant', food: 'restaurant',
  clinic: 'clinic', diagnostic: 'clinic', hospital: 'clinic', doctor: 'clinic',
  coaching: 'coaching', school: 'coaching', tuition: 'coaching',
  gym: 'gym', fitness: 'gym',
  salon: 'salon', parlor: 'salon', parlour: 'salon', beauty: 'salon',
  dental: 'dental', dentist: 'dental',
  store: 'store', ecommerce: 'store', online: 'store',
  lawyer: 'lawyer', advocate: 'lawyer', legal: 'lawyer', law: 'lawyer',
  cafe: 'cafe', coffee: 'cafe',
  buffet: 'buffet',
};

let current = null;
export const getIndustry = () => current;

export function setIndustry(type, { fromUrl = false } = {}) {
  const key = ALIASES[type] || (S.types[type] ? type : null);
  if (!key) return;
  current = key;
  renderLine();
  if (!fromUrl) {
    const u = new URL(location.href);
    u.searchParams.set('for', key);
    history.replaceState(null, '', u);
  }
  document.dispatchEvent(new CustomEvent('tt:industry', { detail: key }));
}

function renderLine() {
  const el = $('#hero-for');
  if (!el || !current) return;
  el.textContent = t(S.forLine, t(S.types[current].plural));
  el.hidden = false;
}

export function initIndustry() {
  const q = new URLSearchParams(location.search).get('for');
  onLang(renderLine);
  if (q) queueMicrotask(() => setIndustry(q.toLowerCase(), { fromUrl: true }));
}
