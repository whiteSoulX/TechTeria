import { $, $$, h, t, money, onLang, track } from '../lib/core.js';
import { setDraft } from '../lib/lead.js';
import { S } from '../i18n.js';
import { config, foundingActive } from '../config.js';

let pkgPlan = 'fb';
let pkgAddons = new Set();
let renderPackage = () => {};

const planOf = (id) => config.plans.find((p) => p.id === id);
const cur = (p) => p.currency;
const addonPrice = (a, p) => (cur(p) === 'USD' ? a.usd : a.bdt);

/** Used by the inbox check and plan cards to preselect the package. */
export function selectPlan(id, addons = []) {
  if (!planOf(id)) return;
  pkgPlan = id;
  pkgAddons = new Set(addons.filter((a) => config.addons.some((x) => x.id === a)));
  renderPackage();
}

export function initPricing() {
  const plansEl = $('#plans');
  if (!plansEl) return;

  function priceBlock(p) {
    const regular = p.priceMax ? `${money(p.price, cur(p))}–${money(p.priceMax, cur(p)).replace(/^[৳$]/, '')}` : money(p.price, cur(p));
    if (foundingActive() && p.founding != null) {
      return h('div', { class: 'price' },
        h('span', { class: 'price-label' }, t(S.foundingPrice)),
        h('strong', {}, money(p.founding, cur(p))),
        h('span', { class: 'price-ready' }, t(p.ready)),
        h('s', { class: 'price-regular' }, t(S.regular, regular)));
    }
    return h('div', { class: 'price' },
      h('strong', {}, regular),
      h('span', { class: 'price-ready' }, `${t(S.oneTime)} · ${t(p.ready)}`));
  }

  function renderPlans() {
    plansEl.replaceChildren(...config.plans.map((p) => {
      const copy = S.plan[p.id];
      return h('article', { class: `plan${p.popular ? ' is-popular' : ''}` },
        p.popular ? h('p', { class: 'plan-flag' }, t(S.popular)) : null,
        h('p', { class: 'plan-tag' }, t(copy.tag)),
        h('h3', {}, t(copy.name)),
        priceBlock(p),
        h('ul', { class: 'ticks' }, ...t(copy.feats).map((f) => h('li', {}, f))),
        h('button', {
          type: 'button', class: `btn ${p.popular ? 'btn-green' : 'btn-ghost'} full`,
          onclick: () => {
            selectPlan(p.id, [...pkgAddons]);
            $('#package').scrollIntoView({ behavior: 'smooth', block: 'center' });
            track('plan_choose', { plan: p.id });
          },
        }, t(S.choose)));
    }));
  }

  renderPackage = function () {
    const plan = planOf(pkgPlan);
    $('#pkg-plans').replaceChildren(...config.plans.map((p) =>
      h('label', { class: 'seg-opt' },
        h('input', { type: 'radio', name: 'pkg-plan', value: p.id, checked: p.id === pkgPlan, onchange: () => selectPlan(p.id, [...pkgAddons]) }),
        h('span', {}, t(S.plan[p.id].name)))));

    $('#pkg-addons').replaceChildren(...config.addons.map((a) =>
      h('label', { class: 'addon' },
        h('input', {
          type: 'checkbox', value: a.id, checked: pkgAddons.has(a.id),
          onchange: (e) => { e.target.checked ? pkgAddons.add(a.id) : pkgAddons.delete(a.id); renderPackage(); },
        }),
        h('span', { class: 'addon-name' }, t(S.addon[a.id])),
        h('span', { class: 'addon-price' }, `+${money(addonPrice(a, plan), cur(plan))}${a.monthly ? t(S.perMonth) : ''}`))));

    const base = foundingActive() && plan.founding != null ? plan.founding : plan.price;
    const chosen = config.addons.filter((a) => pkgAddons.has(a.id));
    const oneTime = base + chosen.filter((a) => !a.monthly).reduce((s, a) => s + addonPrice(a, plan), 0);
    const monthly = chosen.filter((a) => a.monthly).reduce((s, a) => s + addonPrice(a, plan), 0);
    $('#pkg-total').textContent = money(oneTime, cur(plan));
    const m = $('#pkg-monthly');
    m.hidden = !monthly && !foundingActive();
    m.textContent = [monthly ? t(S.monthlyNote, money(monthly, cur(plan))) : '', foundingActive() ? t(S.foundingApplied) : ''].filter(Boolean).join(' ');

    const text = `${S.plan[plan.id].name.en}${chosen.length ? ` + ${chosen.map((a) => S.addon[a.id].en).join(', ')}` : ''} = ${money(oneTime, cur(plan))} one-time${monthly ? ` + ${money(monthly, cur(plan))}/month` : ''}`;
    setDraft('package', { text, plan: plan.id, addons: [...pkgAddons] });
  };

  $$('[data-prefill="package"]').forEach((b) => b.addEventListener('click', () => {
    const sel = $('#f-plan'); if (sel) sel.value = pkgPlan;
    track('package_built', { plan: pkgPlan, addons: [...pkgAddons].join(',') });
  }));

  // vs-table: moderator cost from config
  const vs = $('#vs-mod');
  const renderVs = () => { if (vs) vs.textContent = `${money(config.moderatorCost.min)}–${money(config.moderatorCost.max).slice(1)} ${t({ en: 'a month', bn: 'প্রতি মাসে' })}`; };

  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { track('pricing_view'); io.disconnect(); } }, { threshold: 0.25 });
  io.observe(plansEl);

  const all = () => { renderPlans(); renderPackage(); renderVs(); };
  onLang(all);
  all();
}
