import { $, t, num, money, onLang, track } from '../lib/core.js';
import { setDraft } from '../lib/lead.js';
import { S } from '../i18n.js';
import { config } from '../config.js';

export function initCalc() {
  const form = $('#calc-form');
  if (!form) return;
  const setupCost = config.plans.find((p) => p.id === 'fb')?.price ?? 2500;
  let used = false;

  function render() {
    const v = Object.fromEntries([...new FormData(form)].map(([k, x]) => [k, Number(x)]));
    $('#o-msgs').textContent = num(v.msgs);
    $('#o-late').textContent = `${num(v.late)}%`;
    $('#o-order').textContent = money(v.order);
    $('#o-buy').textContent = `${num(v.buy)}%`;

    const orders = Math.round(v.msgs * 30 * (v.late / 100) * (v.buy / 100));
    const value = orders * v.order;
    $('#calc-lost').textContent = money(value);
    $('#calc-orders').textContent = t(S.calcOrders, num(orders), money(value));
    const perDay = value / 30;
    const days = perDay > 0 ? Math.max(1, Math.ceil(setupCost / perDay)) : null;
    $('#calc-payback').textContent = days ? t(S.calcPayback, t(S.days, days).replace(/\d+/, (d) => num(Number(d))), money(setupCost)) : '';
    setDraft('calc', {
      text: `${v.msgs} msgs/day, ${v.late}% late, avg ৳${v.order}, ${v.buy}% would buy → ~${orders} orders (৳${value.toLocaleString('en-IN')}) a month`,
    });
  }

  form.addEventListener('input', () => {
    render();
    if (!used) { used = true; track('calculator_used'); }
  });
  onLang(render);
  render();
}
