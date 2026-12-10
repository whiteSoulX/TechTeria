import { $, $$, h, t, num, onLang, track, getLang } from '../lib/core.js';
import { setContext } from '../lib/lead.js';
import { svgUse } from '../lib/people.js';
import { estimator, estimate } from '../data/estimate.js';

const L = {
  from: { en: 'Estimated price', bn: 'আনুমানিক দাম' },
  weeks: { en: (a, b) => `About ${a}–${b} weeks`, bn: (a, b) => `প্রায় ${a}–${b} সপ্তাহ` },
  days: { en: (a, b) => `About ${a}–${b} days`, bn: (a, b) => `প্রায় ${a}–${b} দিন` },
  hw: { en: 'Hardware is priced separately.', bn: 'হার্ডওয়্যারের দাম আলাদা।' },
  added: { en: 'Estimate added to the form below.', bn: 'হিসাবটা নিচের ফর্মে যোগ হয়েছে।' },
};

export const fmtMoney = (n, cur) => (cur === 'usd' ? `$${num(n)}` : `৳${num(n)}`);

export function initEstimator() {
  const form = $('#est-form');
  if (!form) return;
  const q = new URLSearchParams(location.search);
  let type = estimator.types.some((x) => x.id === q.get('type')) ? q.get('type') : 'webapp';
  const inBD = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Dhaka'; } catch { return true; } })();
  let cur = q.get('cur') === 'usd' || q.get('cur') === 'bdt' ? q.get('cur') : (inBD || getLang() === 'bn' ? 'bdt' : 'usd');
  let feats = new Set();

  function drawTypes() {
    $('#est-types').replaceChildren(...estimator.types.map((ty) =>
      h('label', { class: 'est-opt' },
        h('input', { type: 'radio', name: 'type', value: ty.id, checked: ty.id === type, onchange: () => { type = ty.id; feats = new Set(); drawFeats(); update(); track('estimate_type', { type }); } }),
        h('span', {}, svgUse(ty.icon, 'i'), h('strong', {}, t(ty.name)), h('small', {}, t(ty.hint))))));
  }
  function drawFeats() {
    const ty = estimator.types.find((x) => x.id === type);
    $('#est-feats').replaceChildren(...ty.features.map(([id, name, bdt, usd]) =>
      h('label', { class: 'est-check' },
        h('input', { type: 'checkbox', value: id, checked: feats.has(id), onchange: (e) => { e.target.checked ? feats.add(id) : feats.delete(id); update(); } }),
        h('span', {}, h('strong', {}, t(name)), h('small', {}, `+${fmtMoney(cur === 'usd' ? usd : bdt, cur)}`)))));
  }
  let last;
  function update() {
    const fd = new FormData(form);
    last = estimate({ type, features: [...feats], design: fd.get('design'), speed: fd.get('speed'), cur });
    $('#est-what').textContent = `${t(L.from)} · ${t(last.type.name)}`;
    $('#est-price').textContent = `${fmtMoney(last.low, cur)} – ${fmtMoney(last.high, cur)}`;
    $('#est-time').textContent = t(last.unit === 'days' ? L.days : L.weeks, num(last.time[0]), num(last.time[1])) + (type === 'iot' ? ` · ${t(L.hw)}` : '');
    $('#est-mini-price').textContent = $('#est-price').textContent;
    $('#est-mini-time').textContent = $('#est-time').textContent;
    $('#est-lines').replaceChildren(...last.lines.map(([name, v]) => h('li', {}, h('span', {}, t(name)), h('b', {}, fmtMoney(v, cur)))));
    $$('[data-cur]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cur === cur)));
  }
  form.addEventListener('change', (e) => { if (e.target.name === 'design' || e.target.name === 'speed') update(); });
  $$('[data-cur]').forEach((b) => b.addEventListener('click', () => { cur = b.dataset.cur; drawFeats(); update(); }));
  $('#est-send').addEventListener('click', () => {
    const text = `${last.type.name.en}: ${last.lines.slice(1).map(([n]) => n.en).join(', ') || 'base'}; ${fmtMoney(last.low, cur)}–${fmtMoney(last.high, cur)}; ${last.time[0]}–${last.time[1]} ${last.unit}`;
    setContext('estimate', { text });
    const plan = { website: 'website', webapp: 'webapp', mobile: 'mobile', chatbot: 'unsure', voice: 'voice', automation: 'automation', software: 'software', aiml: 'aiml', blockchain: 'blockchain', iot: 'iot' }[type];
    const sel = $('#f-plan');
    if (sel && plan && sel.querySelector(`option[value="${plan}"]`)) sel.value = plan;
    track('estimate_send', { type, low: last.low, cur });
    $('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => $('#lead-form [name=name]')?.focus({ preventScroll: true }), 700);
  });
  onLang(() => { drawTypes(); drawFeats(); update(); });
  drawTypes(); drawFeats(); update();
}
