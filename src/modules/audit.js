import { $, $$, h, t, num, onLang, track } from '../lib/core.js';
import { setContext } from '../lib/lead.js';
import { S } from '../i18n.js';
import { selectPlan } from './pricing.js';

/** 1-minute inbox check: five questions → score, biggest leak, a plan. */
const LEAK_ORDER = ['never', 'night', 'lost', 'volume', 'repeat', 'booking'];

export function initAudit() {
  const dlg = $('#audit');
  const body = $('#audit-body');
  if (!dlg) return;
  const A = S.audit;
  let step = 0;
  let answers = [];

  function open() {
    step = 0;
    answers = [];
    render();
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    track('audit_open');
  }

  function render() {
    if (step >= A.qs.length) return result();
    const q = A.qs[step];
    body.replaceChildren(
      h('p', { class: 'audit-step' }, t(A.step, num(step + 1), num(A.qs.length))),
      h('div', { class: 'audit-bar', 'aria-hidden': 'true' }, h('span', { style: `width:${(step / A.qs.length) * 100}%` })),
      h('fieldset', { class: 'audit-q' },
        h('legend', {}, t(q.q)),
        ...q.a.map((a, i) =>
          h('label', { class: 'opt' },
            h('input', { type: 'radio', name: `q${step}`, value: i, checked: answers[step] === i, onchange: () => { answers[step] = i; setTimeout(next, 180); } }),
            h('span', {}, t(a))))),
      step > 0 ? h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => { step--; render(); } }, t(A.back)) : null,
    );
    body.querySelector('input:checked, input')?.focus();
  }
  const next = () => { step++; render(); };

  function result() {
    const picked = answers.map((ai, qi) => A.qs[qi].a[ai]);
    const raw = picked.reduce((s, a) => s + a.s, 0);
    const max = A.qs.reduce((s, q) => s + Math.max(...q.a.map((a) => a.s)), 0);
    const score = Math.round((raw / max) * 100);
    const leaks = picked.map((a) => a.leak).filter(Boolean);
    const leak = LEAK_ORDER.find((l) => leaks.includes(l)) || 'none';
    const plan = picked.find((a) => a.plan)?.plan || 'fb';
    const addons = [...new Set(picked.map((a) => a.addon).filter(Boolean))];
    const planName = t(S.plan[plan].name);
    const addonNames = addons.map((a) => t(S.addon[a]));

    setContext('audit', { text: `score ${score}/100, leak: ${leak}, plan: ${plan}${addons.length ? ` + ${addons.join(', ')}` : ''}`, plan, addons });
    track('audit_complete', { score, leak, plan });

    body.replaceChildren(
      h('div', { class: 'audit-result' },
        h('div', { class: 'gauge', style: `--v:${score}` }, h('strong', {}, num(score)), h('span', {}, t(A.score))),
        h('div', {},
          h('h3', {}, t(A.leak)),
          h('p', {}, t(A.leaks[leak])),
          h('h3', {}, t(A.plan)),
          h('p', {}, [planName, ...addonNames].join(' + ')))),
      h('div', { class: 'audit-ctas' },
        h('button', {
          type: 'button', class: 'btn btn-green', onclick: () => {
            selectPlan(plan, addons);
            const sel = $('#f-plan'); if (sel) sel.value = plan;
            dlg.close();
            $('#contact').scrollIntoView({ behavior: 'smooth' });
          },
        }, t(A.cta)),
        h('button', { type: 'button', class: 'btn btn-ghost', onclick: open }, t(A.again))),
    );
  }

  $$('[data-open="audit"]').forEach((b) => b.addEventListener('click', open));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  onLang(() => { if (dlg.open) render(); });
}
