import { $, $$, h, t, getLang, onLang, copyText, track, dhakaNow } from '../lib/core.js';
import { submitLead, cleanPhone, onContext, getContext, useDraft, describeContext } from '../lib/lead.js';
import { S } from '../i18n.js';
import { config, waLink } from '../config.js';
import { getIndustry } from './industry.js';

/** All WhatsApp buttons: real wa.me link with a ready-typed message. */
export function initWaLinks() {
  $$('[data-wa]').forEach((a) => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $$('a[href^="https://m.me/"]').forEach((a) => (a.href = config.messenger));
  $$('a[href^="https://ig.me/"]').forEach((a) => (a.href = config.instagramDm));
}

export function dhakaDays(count) {
  const out = [];
  const fmtKey = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit' });
  const fmtDow = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', weekday: 'short' });
  const dows = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  for (let i = 0; out.length < count && i < 14; i++) {
    const d = new Date(Date.now() + i * 864e5);
    const dow = dows[fmtDow.format(d)];
    if (!config.callDays.includes(dow)) continue;
    out.push({ key: fmtKey.format(d), date: d, offset: i });
  }
  return out;
}

export function initContact() {
  const form = $('#lead-form');
  if (!form) return;
  const status = $('#lead-status');
  const prefill = $('#prefill');
  const picker = $('#call-picker');
  let day = null;
  let dayLabel = '';
  let slot = null;

  // Copy "BOT"
  $('#copy-bot')?.addEventListener('click', () => copyText('BOT'));

  // Attach drafts when a CTA asks for it
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-prefill]');
    if (el) useDraft(el.dataset.prefill);
  });

  // ?plan= in the link preselects the plan
  const qp = new URLSearchParams(location.search).get('plan');
  if (qp && $(`#f-plan option[value="${qp}"]`)) $('#f-plan').value = qp;

  function renderPrefill(ctx = getContext()) {
    const kinds = Object.keys(ctx).filter((k) => ctx[k]?.text);
    prefill.hidden = !kinds.length;
    prefill.replaceChildren(...kinds.map((k) => h('span', {}, h('b', {}, t(S.prefillFrom[k])), ' ', ctx[k].text)));
    const plan = ctx.package?.plan || ctx.audit?.plan;
    if (plan && $(`#f-plan option[value="${plan}"]`)) $('#f-plan').value = plan;
  }
  onContext(renderPrefill);

  // Industry → business field hint
  document.addEventListener('tt:industry', () => {
    const biz = $('#f-business');
    const ind = getIndustry();
    if (biz && !biz.value && ind) biz.value = t(S.types[ind]);
  });

  // Call booking
  function renderPicker() {
    const days = dhakaDays(5);
    const fmt = new Intl.DateTimeFormat(getLang() === 'bn' ? 'bn-BD' : 'en-GB', { timeZone: 'Asia/Dhaka', weekday: 'short', day: 'numeric', month: 'short' });
    const todayKey = days.find((d) => d.offset === 0)?.key;
    const nowH = dhakaNow().hour;
    const label = (d) => (d.offset === 0 ? t(S.today) : d.offset === 1 ? t(S.tomorrow) : fmt.format(d.date));
    $('#call-days').replaceChildren(...days.map((d) =>
      h('label', { class: 'pill' },
        h('input', { type: 'radio', name: 'call-day', value: d.key, checked: d.key === day, onchange: () => { day = d.key; dayLabel = fmt.format(d.date); renderPicker(); } }),
        h('span', {}, label(d)))));
    $('#call-slots').replaceChildren(...config.callSlots.map((s) => {
      const [hh, mm] = s.split(':').map(Number);
      const past = day === todayKey && hh <= nowH; // needs at least an hour's notice
      if (past && slot === s) slot = null;
      const txt = new Intl.DateTimeFormat(getLang() === 'bn' ? 'bn-BD' : 'en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(Date.UTC(2020, 0, 1, hh, mm));
      return h('label', { class: 'pill' },
        h('input', { type: 'radio', name: 'call-slot', value: s, disabled: past, checked: s === slot && !past, onchange: () => { slot = s; } }),
        h('span', {}, txt));
    }));
  }
  form.addEventListener('change', (e) => {
    if (e.target.name === 'reach') {
      picker.hidden = e.target.value !== 'call';
      if (!picker.hidden) renderPicker();
    }
  });
  onLang(() => { if (!picker.hidden) renderPicker(); renderPrefill(); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (fd.get('company')) return; // bot trap
    const name = String(fd.get('name') || '').trim();
    const phone = cleanPhone(fd.get('phone'));
    const business = String(fd.get('business') || '').trim();
    const reach = fd.get('reach');
    const fail = (msg, field) => { status.textContent = msg; status.classList.add('is-error'); form.elements.namedItem(field)?.focus(); };
    status.classList.remove('is-error');
    if (!name) return fail(t(S.formNeedName), 'name');
    if (!phone) return fail(t(S.formNeedPhone), 'phone');
    if (!business) return fail(t(S.formNeedBiz), 'business');
    if (reach === 'call' && (!day || !slot)) { status.textContent = t(S.formNeedSlot); status.classList.add('is-error'); return; }

    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    status.textContent = t(S.formSending);
    const callSlot = reach === 'call' ? `${day} ${slot} (Dhaka)` : '';
    $('#f-context').value = describeContext(getContext());
    const ok = await submitLead({
      name, phone, business,
      link: String(fd.get('link') || '').trim(),
      plan: fd.get('plan'),
      reach, callSlot,
      email: String(fd.get('email') || '').trim(),
      note: String(fd.get('note') || '').trim(),
      source: 'contact-form',
      industry: getIndustry() || '',
    });
    btn.disabled = false;
    if (ok) {
      status.textContent = reach === 'call' ? t(S.formOkCall, `${dayLabel}, ${slot}`) : t(S.formOk);
      form.reset();
      picker.hidden = true;
      day = null; slot = null; dayLabel = '';
      track(reach === 'call' ? 'call_booked' : 'lead_submit', { plan: fd.get('plan') });
    } else {
      status.textContent = t(S.formFail);
    }
  });

  renderPrefill();
}
