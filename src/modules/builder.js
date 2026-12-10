import { $, h, t, getLang, onLang, sleep, track, toast } from '../lib/core.js';
import { createBot, renderSlip } from '../lib/bot.js';
import { submitLead, setContext, cleanPhone } from '../lib/lead.js';
import { S } from '../i18n.js';

export const PRESETS = {
  clothing: { name: 'Nakshi Threads', items: [['Kurti', 1250], ['Three-piece', 2400], ['Saree', 3200]], delivery: 60, where: 'Mirpur 10, Dhaka', hours: '10 AM – 11 PM, every day' },
  restaurant: { name: 'Dhonia Kitchen', items: [['Kacchi platter (2 jon)', 650], ['Chicken biryani', 280], ['Borhani', 60]], delivery: 50, where: 'Uttara Sector 7, Dhaka', hours: '12 PM – 11 PM' },
  clinic: { name: 'CareLine Diagnostics', items: [['ECG', 500], ['CBC', 400], ['Chest X-ray', 600]], delivery: '', where: 'Dhanmondi 27, Dhaka', hours: '8 AM – 10 PM' },
  coaching: { name: 'Pathshala Coaching', items: [['HSC monthly fee', 2500], ['Admission', 1000], ['Model test', 500]], delivery: '', where: 'Mohammadpur, Dhaka', hours: '3 PM – 9 PM, Sat–Thu' },
  gym: { name: 'Forge Fitness', items: [['Monthly membership', 2500], ['3 months', 6500], ['Personal training', 5000]], delivery: '', where: 'Banani 11, Dhaka', hours: '6 AM – 11 PM' },
  salon: { name: 'Glow Parlour', items: [['Haircut', 400], ['Facial', 1200], ['Bridal makeup', 15000]], delivery: '', where: 'Bashundhara R/A, Dhaka', hours: '11 AM – 9 PM' },
  dental: { name: 'Smile Dental', items: [['Scaling', 1500], ['Filling', 2000], ['Root canal', 8000]], delivery: '', where: 'Gulshan 2, Dhaka', hours: '10 AM – 8 PM' },
  store: { name: 'Northwind Goods', items: [['Wireless earbuds', 1800], ['Phone cover', 350], ['Power bank', 1500]], delivery: 80, where: 'Dhaka (online only)', hours: 'Online 24/7' },
  lawyer: { name: 'Haque Law Chamber', items: [['Consultation', 2000], ['Case review', 5000], ['Legal notice', 3000]], delivery: '', where: 'Kakrail, Dhaka', hours: '4 PM – 9 PM, Sat–Thu' },
  cafe: { name: 'Bean & Bloom Café', items: [['Cappuccino', 250], ['Club sandwich', 380], ['Cheesecake', 320]], delivery: '', where: 'Dhanmondi 7/A, Dhaka', hours: '9 AM – 11 PM' },
  buffet: { name: 'Grand Feast Buffet', items: [['Lunch buffet', 1499], ['Dinner buffet', 1799], ['Kids package', 899]], delivery: '', where: 'Gulshan 1, Dhaka', hours: 'Lunch 12–4 PM, dinner 7–11 PM' },
};

const BOOKING = new Set(['clinic', 'coaching', 'gym', 'salon', 'dental', 'lawyer', 'cafe', 'buffet']);
const SUGGEST = {
  order: ['price koto?', 'delivery charge?', 'order korbo', 'দাম কত?'],
  booking: ['fee koto?', 'kokhon khola?', 'appointment chai', 'কোথায় আপনারা?'],
  cafe: ['menu ki ache?', 'kokhon khola?', 'table book korbo', 'কোথায় আপনারা?'],
  buffet: ['buffet package koto?', 'kokhon khola?', 'package book korbo', 'কোথায় আপনারা?'],
};

export const SLIP_LABELS = {
  en: { time: 'Time', name: 'Name', phone: 'Phone', addr: 'Address', when: 'When', item: 'Item', orderSlip: 'Order slip', bookingSlip: 'Booking slip', stamp: 'New order', stampBooking: 'New booking' },
  bn: { time: 'সময়', name: 'নাম', phone: 'ফোন', addr: 'ঠিকানা', when: 'কখন', item: 'পণ্য', orderSlip: 'অর্ডার স্লিপ', bookingSlip: 'বুকিং স্লিপ', stamp: 'নতুন অর্ডার', stampBooking: 'নতুন বুকিং' },
};

export function initBuilder() {
  const form = $('#builder-form');
  if (!form) return;
  const typeSel = $('#b-type');
  const itemsBox = $('#b-items');
  const thread = $('#b-thread');
  const suggest = $('#b-suggest');
  const composer = $('#b-composer');
  const input = $('#b-input');

  const renderTypes = () => {
    const v = typeSel.value || 'clothing';
    typeSel.replaceChildren(...Object.entries(S.types).map(([k, v2]) => h('option', { value: k }, t(v2))));
    typeSel.value = v;
  };
  renderTypes();
  onLang(renderTypes);

  const itemRow = (name = '', price = '') =>
    h('div', { class: 'item-row' },
      h('input', { name: 'item', value: name, maxlength: 40, 'aria-label': 'Item' }),
      h('span', { class: 'cur', 'aria-hidden': 'true' }, '৳'),
      h('input', { name: 'price', value: price, inputmode: 'numeric', maxlength: 7, 'aria-label': 'Price in taka' }));

  const profile = () => {
    const names = [...form.querySelectorAll('[name=item]')].map((i) => i.value);
    const prices = [...form.querySelectorAll('[name=price]')].map((i) => i.value);
    return {
      type: typeSel.value,
      name: $('#b-name').value.trim(),
      items: names.map((n, i) => ({ name: n, price: prices[i] })),
      delivery: $('#b-delivery').value.replace(/[^\d]/g, ''),
      where: $('#b-where').value.trim(),
      hours: $('#b-hours').value.trim(),
    };
  };

  const bot = createBot(profile);

  const add = (who, text) => {
    const li = h('li', { class: `msg ${who} is-in` }, text);
    thread.append(li);
    thread.scrollTop = thread.scrollHeight;
    return li;
  };
  const typingDots = () => {
    const li = h('li', { class: 'typing is-in', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'));
    thread.append(li);
    thread.scrollTop = thread.scrollHeight;
    return li;
  };

  let interacted = false;
  async function ask(text) {
    if (!text.trim()) return;
    add('them', text);
    const dots = typingDots();
    await sleep(650);
    dots.remove();
    const r = bot.reply(text);
    add('me', r.text);
    if (r.slip) {
      const slip = renderSlip(r.slip, SLIP_LABELS[getLang()]);
      const li = h('li', { class: 'slip-row' }, slip);
      thread.append(li);
      thread.scrollTop = thread.scrollHeight;
    }
    if (!interacted) {
      interacted = true;
      track('demo_bot_used', { type: typeSel.value });
    }
  }

  function header() {
    const p = profile();
    $('#b-title').textContent = p.name || t(S.types[p.type]);
    $('#b-avatar').textContent = (p.name || t(S.types[p.type])).trim().charAt(0).toUpperCase();
  }

  function renderSuggest() {
    const list = SUGGEST[typeSel.value] || (BOOKING.has(typeSel.value) ? SUGGEST.booking : SUGGEST.order);
    suggest.replaceChildren(...list.map((s) => h('button', { type: 'button', class: 'chip', onclick: () => ask(s) }, s)));
  }

  function restart() {
    bot.reset();
    thread.replaceChildren();
    header();
    renderSuggest();
    add('me', bot.reply('hi').text);
  }

  function loadPreset(type) {
    const p = PRESETS[type] || PRESETS.clothing;
    typeSel.value = type;
    $('#b-name').value = p.name;
    itemsBox.replaceChildren(...p.items.map(([n, pr]) => itemRow(n, pr)));
    $('#b-delivery').value = p.delivery;
    $('#b-where').value = p.where;
    $('#b-hours').value = p.hours;
    $('#b-delivery').closest('.field').hidden = BOOKING.has(type);
    restart();
  }

  typeSel.addEventListener('change', () => loadPreset(typeSel.value));
  let debounce;
  form.addEventListener('input', (e) => {
    if (e.target === typeSel) return;
    clearTimeout(debounce);
    debounce = setTimeout(() => { header(); }, 150);
  });
  form.addEventListener('change', (e) => { if (e.target !== typeSel) restart(); });
  form.addEventListener('submit', (e) => e.preventDefault());
  composer.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value;
    input.value = '';
    ask(v);
  });

  document.addEventListener('tt:industry', (e) => loadPreset(e.detail));

  // Teria's voice demo: plays a customer conversation for this business.
  const SCRIPTS = {
    order: ['price koto?', 'delivery charge koto?', 'order korbo', 'Rina', '01712345678', 'Mirpur 10, Dhaka'],
    booking: ['fee koto?', 'kokhon khola?', 'appointment chai', 'Rafi', '01812345678', 'Kal bikal 5ta'],
    lawyer: ['consultation fee koto?', 'chamber kokhon khola?', 'appointment chai', 'Karim', '01912345678', 'Robibar bikal 5ta'],
    cafe: ['menu ki ache?', 'kokhon khola?', 'table book korbo', 'Nabila', '01712345678', 'Shukrobar rat 8ta, 4 jon'],
    buffet: ['buffet package koto?', 'kokhon khola?', 'package book korbo', 'Tanvir', '01812345678', 'Shonibar dupur 1ta, 6 jon'],
  };
  let playing = 0;
  document.addEventListener('tt:play', async (e) => {
    const type = PRESETS[e.detail?.type] ? e.detail.type : 'store';
    const my = ++playing;
    if (typeSel.value !== type) loadPreset(type);
    else restart();
    for (const m of SCRIPTS[type] || SCRIPTS[BOOKING.has(type) ? 'booking' : 'order']) {
      await sleep(900);
      if (my !== playing) return;
      await ask(m);
    }
    document.dispatchEvent(new CustomEvent('tt:played'));
  });

  loadPreset('clothing');

  // Arriving from Teria on another page: /ai-assistant/?for=cafe&play=1
  const qs = new URLSearchParams(location.search);
  if (qs.get('play')) {
    const type = qs.get('for') || 'store';
    setTimeout(() => {
      $('#build')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.dispatchEvent(new CustomEvent('tt:play', { detail: { type } }));
    }, 900);
  }

  // Claim: put this bot on my page
  const claim = $('#b-claim-form');
  const status = $('#b-claim-status');
  claim.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(claim);
    if (fd.get('company')) return;
    const name = String(fd.get('name') || '').trim();
    const phone = cleanPhone(fd.get('phone'));
    if (!name) { status.textContent = t(S.formNeedName); claim.elements.namedItem('name').focus(); return; }
    if (!phone) { status.textContent = t(S.formNeedPhone); claim.elements.namedItem('phone').focus(); return; }
    const p = profile();
    const text = `${t(S.types[p.type])}: ${p.name}; ${p.items.filter((i) => i.name).map((i) => `${i.name} ৳${i.price}`).join(', ')}${p.delivery ? `; delivery ৳${p.delivery}` : ''}${p.where ? `; ${p.where}` : ''}`;
    setContext('bot', { text, profile: p });
    status.textContent = t(S.formSending);
    const ok = await submitLead({ name, phone, business: `${t(S.types[p.type])} — ${p.name}`, plan: 'fb', reach: 'message', source: 'demo-bot' });
    status.textContent = ok ? t(S.claimOk) : t(S.formFail);
    if (ok) { claim.reset(); track('demo_bot_claim', { type: p.type }); toast('✓'); }
  });
}
