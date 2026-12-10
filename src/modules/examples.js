import { $, $$, h, t, onLang, reducedMotion, sleep, track } from '../lib/core.js';
import { setIndustry } from './industry.js';

/** Example conversations. Brand names are made up and labelled as such. */
const EXAMPLES = [
  {
    id: 'clothing', letter: 'N', title: 'Nakshi Threads',
    tab: { en: 'Clothing page', bn: 'পোশাকের পেজ' },
    sub: { en: 'Clothing page · Mirpur · Messenger', bn: 'পোশাকের পেজ · মিরপুর · মেসেঞ্জার' },
    thread: [
      ['them', 'price koto? XL ache?'],
      ['me', 'Ei kurti ৳1,250. S, M, L, XL sob ache. Order korte naam, phone ar address din 🙂'],
      ['them', 'Dhakar bahire delivery charge koto?'],
      ['me', 'Dhakar bhitore ৳60, bahire ৳120. 2–3 diner moddhe pouche jabe.'],
    ],
    does: { en: ['Price and size questions', 'Delivery charge inside and outside Dhaka', 'Takes the order: name, phone, address'], bn: ['দাম আর সাইজের প্রশ্ন', 'ঢাকার ভেতরে ও বাইরে ডেলিভারি চার্জ', 'অর্ডার নেয়: নাম, ফোন, ঠিকানা'] },
  },
  {
    id: 'restaurant', letter: 'D', title: 'Dhonia Kitchen',
    tab: { en: 'Restaurant', bn: 'রেস্টুরেন্ট' },
    sub: { en: 'Restaurant · Uttara · Messenger', bn: 'রেস্টুরেন্ট · উত্তরা · মেসেঞ্জার' },
    thread: [
      ['them', 'Aj ki ache? Uttara te delivery hobe?'],
      ['me', 'Aj Kacchi platter (2 jon) ৳650, Chicken biryani ৳280. Uttara-y delivery ৳50, 40 minute.'],
      ['them', '1 ta kacchi platter'],
      ['me', 'Note korlam! Naam, phone ar thikana din please.'],
    ],
    does: { en: ["Today's menu and prices", 'Home delivery area and charge', 'Order capture'], bn: ['আজকের মেনু ও দাম', 'হোম ডেলিভারির এলাকা ও চার্জ', 'অর্ডার নেওয়া'] },
  },
  {
    id: 'clinic', letter: 'C', title: 'CareLine Diagnostics',
    tab: { en: 'Diagnostic center', bn: 'ডায়াগনস্টিক সেন্টার' },
    sub: { en: 'Diagnostic center · Dhanmondi · Messenger', bn: 'ডায়াগনস্টিক সেন্টার · ধানমন্ডি · মেসেঞ্জার' },
    thread: [
      ['them', 'ECG price? Report kokhon pabo?'],
      ['me', 'ECG ৳500. Report 1 ghontar moddhe. Shokal 8ta theke rat 10ta khola.'],
      ['them', 'Kal shokale ashte chai'],
      ['me', 'Kal 9:00, 10:30 na 12:00? Ekta bechhe naam ar phone din.'],
    ],
    does: { en: ['Test prices', 'Report delivery time', 'Appointment booking'], bn: ['টেস্টের দাম', 'রিপোর্ট পাওয়ার সময়', 'অ্যাপয়েন্টমেন্ট বুকিং'] },
  },
  {
    id: 'coaching', letter: 'P', title: 'Pathshala Coaching',
    tab: { en: 'Coaching center', bn: 'কোচিং সেন্টার' },
    sub: { en: 'Coaching center · Mohammadpur · Messenger', bn: 'কোচিং সেন্টার · মোহাম্মদপুর · মেসেঞ্জার' },
    thread: [
      ['them', 'HSC batch fee?'],
      ['me', 'Admission ৳1,000, monthly ৳2,500. Evening batch 6 PM. Seat reserve korbo?'],
      ['them', 'Ji, ekta seat'],
      ['me', 'Student er naam, class ar guardian er phone number din.'],
    ],
    does: { en: ['Admission and monthly fees', 'Batch times', 'Seat booking'], bn: ['ভর্তি ও মাসিক ফি', 'ব্যাচের সময়', 'সিট বুকিং'] },
  },
  {
    id: 'dental', letter: 'M', title: 'Maple Grove Dental',
    tab: { en: 'Dental clinic (US)', bn: 'ডেন্টাল ক্লিনিক (যুক্তরাষ্ট্র)' },
    sub: { en: 'Dental clinic · USA · Website chatbot', bn: 'ডেন্টাল ক্লিনিক · যুক্তরাষ্ট্র · ওয়েবসাইট চ্যাটবট' },
    thread: [
      ['them', 'Do you take Cigna for a cleaning?'],
      ['me', "Yes, we're in-network with Cigna for cleanings. Thursday 2:00 or 4:15 PM, which works?"],
      ['them', '4:15 please'],
      ['me', 'Booked. What is your full name and the best number for a reminder text?'],
    ],
    does: { en: ['Insurance questions', 'Books appointments', 'Sends each lead to your email'], bn: ['ইনস্যুরেন্সের প্রশ্ন', 'অ্যাপয়েন্টমেন্ট বুক করে', 'প্রতিটা লিড আপনার ইমেইলে পাঠায়'] },
  },
  {
    id: 'store', letter: 'N', title: 'Northwind Goods',
    tab: { en: 'Online store (UK)', bn: 'অনলাইন স্টোর (যুক্তরাজ্য)' },
    sub: { en: 'Online store · UK · Website chatbot', bn: 'অনলাইন স্টোর · যুক্তরাজ্য · ওয়েবসাইট চ্যাটবট' },
    thread: [
      ['them', "Where's my order? #4471"],
      ['me', 'Order #4471 shipped yesterday and should arrive Friday. Want the tracking link?'],
      ['them', "Can I return it if it doesn't fit?"],
      ['me', 'Yes, free returns within 30 days. I can start the return for you now.'],
    ],
    does: { en: ['Order status', 'Returns and exchanges', 'Product questions'], bn: ['অর্ডারের অবস্থা', 'রিটার্ন ও এক্সচেঞ্জ', 'পণ্য নিয়ে প্রশ্ন'] },
  },
];

const BUILDER_TYPE = { clothing: 'clothing', restaurant: 'restaurant', clinic: 'clinic', coaching: 'coaching', dental: 'dental', store: 'store' };

export function initExamples() {
  const tabs = $('#ex-tabs');
  if (!tabs) return;
  let current = EXAMPLES[0];
  let run = 0;

  const renderTabs = () => {
    tabs.replaceChildren(...EXAMPLES.map((ex) =>
      h('button', {
        type: 'button', role: 'tab', id: `tab-${ex.id}`, 'aria-controls': 'ex-panel',
        'aria-selected': String(ex === current), tabindex: ex === current ? '0' : '-1',
        onclick: () => select(ex, true),
      }, t(ex.tab))));
  };

  async function select(ex, user = false) {
    current = ex;
    const my = ++run;
    renderTabs();
    $('#ex-panel').setAttribute('aria-labelledby', `tab-${ex.id}`);
    $('#ex-avatar').textContent = ex.letter;
    $('#ex-title').textContent = ex.title;
    $('#ex-sub').textContent = t(ex.sub);
    $('#ex-does').replaceChildren(...t(ex.does).map((d) => h('li', {}, d)));
    const thread = $('#ex-thread');
    thread.replaceChildren(...ex.thread.map(([who, text]) => h('li', { class: `msg ${who}` }, text)));
    const items = $$('.msg', thread);
    if (reducedMotion() || !user) { items.forEach((m) => m.classList.add('is-in')); return; }
    for (const m of items) {
      await sleep(m.classList.contains('me') ? 520 : 260);
      if (my !== run) return;
      m.classList.add('is-in');
    }
    track('example_view', { type: ex.id });
  }

  tabs.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const i = EXAMPLES.indexOf(current);
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? EXAMPLES.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + EXAMPLES.length) % EXAMPLES.length;
    select(EXAMPLES[n], true).then(() => {});
    $(`#tab-${EXAMPLES[n].id}`)?.focus();
  });

  $('#ex-try').addEventListener('click', () => {
    setIndustry(BUILDER_TYPE[current.id] || 'clothing');
    $('#build').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
  });

  document.addEventListener('tt:industry', (e) => {
    const ex = EXAMPLES.find((x) => x.id === e.detail);
    if (ex && ex !== current) select(ex);
  });

  onLang(() => select(current));
  select(current);
}

/** Comment-to-inbox example: plays only when the visitor presses play. */
export function initComments() {
  const btn = $('#cm-play');
  if (!btn) return;
  const replies = $$('#cm-list .reply');
  const dm = $('#cm-dm');
  const reset = () => { replies.forEach((r) => r.classList.remove('is-in')); dm.classList.remove('is-in'); };
  btn.addEventListener('click', async () => {
    reset();
    btn.disabled = true;
    await sleep(500); replies[0].classList.add('is-in');
    await sleep(700); dm.classList.add('is-in');
    await sleep(900); replies[1].classList.add('is-in');
    btn.disabled = false;
    track('comment_demo_play');
  });
}
