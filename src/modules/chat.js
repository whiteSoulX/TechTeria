import { $, h, t, getLang, onLang, humanOnline, sleep, track } from '../lib/core.js';
import { styleOf } from '../lib/bot.js';
import { S } from '../i18n.js';
import { config, waLink, foundingActive } from '../config.js';
import { setIndustry } from './industry.js';

/**
 * Teria, TechTeria's own assistant. Uses /api/chat (an AI model, when the
 * API key is set on Netlify). If that isn't available, answers from the
 * rules below so the chat never dead-ends. A person is one tap away.
 */
const KEY = 'tt-chat';

function localReply(text) {
  const bn = styleOf(text) === 'bn' || getLang() === 'bn';
  const L = (en, b) => (bn ? b : en);
  const fb = config.plans.find((p) => p.id === 'fb');
  const web = config.plans.find((p) => p.id === 'web');
  const lead = config.plans.find((p) => p.id === 'lead');
  const founding = foundingActive();
  const m = text.toLowerCase();

  const types = {
    clothing: /(cloth|dress|kurti|saree|fashion|পোশাক|কাপড়|শাড়ি)/i,
    restaurant: /(restaurant|food|cafe|kitchen|biryani|রেস্টুরেন্ট|খাবার)/i,
    clinic: /(clinic|diagnostic|hospital|doctor|ক্লিনিক|ডায়াগনস্টিক|ডাক্তার)/i,
    coaching: /(coaching|tuition|school|batch|কোচিং)/i,
    gym: /(gym|fitness|জিম)/i,
    salon: /(salon|parlou?r|beauty|পার্লার|সেলুন)/i,
    dental: /(dental|dentist|ডেন্টাল)/i,
    store: /(store|shop|e-?commerce|online|শপ|দোকান)/i,
  };
  const found = Object.keys(types).find((k) => types[k].test(m));

  if (/(person|human|prisom|talk to|call me|speak to|মানুষ|কথা বল|প্রিজম)/i.test(m)) {
    return { text: L('Sure. Tap “Talk to a person on WhatsApp” below and Prisom will reply directly.', 'অবশ্যই। নিচের “হোয়াটসঅ্যাপে একজন মানুষের সাথে কথা বলুন” চাপুন, প্রিজম সরাসরি উত্তর দেবেন।') };
  }
  const svc = [
    ['voice', /(voice|voip|ivr|phone calls?|call cent(er|re)|answer(ing)? calls|কল ধর|কল সেন্টার|ভয়েস)/i, 'AI voice agents that pick up your phone calls over VoIP, answer in Bangla or English, take bookings and pass the call to a person when needed', 'ভিওআইপিতে আপনার ফোন কল ধরে বাংলা বা ইংরেজিতে উত্তর দেয়, বুকিং নেয় আর দরকার হলে মানুষের কাছে কল দেয় এমন এআই ভয়েস এজেন্ট'],
    ['blockchain', /(blockchain|smart contract|crypto|web3|token|ব্লকচেইন)/i, 'blockchain solutions: smart contracts and tamper-proof records for payments, certificates and supply chains', 'ব্লকচেইন সমাধান: পেমেন্ট, সার্টিফিকেট আর সাপ্লাই চেইনের জন্য স্মার্ট কন্ট্র্যাক্ট ও পরিবর্তন-অযোগ্য রেকর্ড'],
    ['iot', /(iot|sensor|automation|smart home|arduino|esp32|আইওটি|সেন্সর|অটোমেশন)/i, 'IoT and automation: sensors, smart switches and live dashboards with phone alerts', 'আইওটি ও অটোমেশন: সেন্সর, স্মার্ট সুইচ আর ফোনে অ্যালার্টসহ লাইভ ড্যাশবোর্ড'],
    ['software', /(software|\bapps?\b|mobile app|android|\bios\b|\bpos\b|inventory|\bcrm\b|সফটওয়্যার|অ্যাপ)/i, 'custom software and mobile apps: POS, inventory, CRM and booking tools', 'কাস্টম সফটওয়্যার ও মোবাইল অ্যাপ: POS, ইনভেন্টরি, CRM আর বুকিং টুল'],
    ['webapp', /(web app|saas|dashboard|portal|ড্যাশবোর্ড|পোর্টাল)/i, 'web applications and SaaS with logins, payments and an admin panel', 'লগইন, পেমেন্ট আর অ্যাডমিন প্যানেলসহ ওয়েব অ্যাপ্লিকেশন ও SaaS'],
  ].find(([, re]) => re.test(m));
  if (svc) {
    const sel = document.querySelector('#f-plan');
    if (sel) sel.value = svc[0];
    return {
      text: L(`Yes, we build ${svc[2]}. These are quoted per project, so tell us what you need and Prisom will send a plan and a price. The first consultation is free.`, `হ্যাঁ, আমরা বানাই ${svc[3]}। এগুলোর দাম প্রজেক্ট অনুযায়ী, তাই কী দরকার বলুন, প্রিজম পরিকল্পনা আর দাম পাঠাবেন। প্রথম পরামর্শ ফ্রি।`),
      action: { label: L('Get a quote', 'দাম জানতে চাই'), href: '#contact' },
    };
  }
  if (/(website|site|wordpress|shopify|wix|ওয়েবসাইট|সাইট)/i.test(m)) {
    return {
      text: L(
        `For websites there are two options: the Quick Start Chatbot (${founding ? `$${web.founding} founding, regular ` : ''}$${web.price}) answers your FAQs 24/7, and Chatbot + Lead Capture (${founding ? `$${lead.founding} founding, regular ` : ''}$${lead.price}) also collects name, phone and email and sends each lead to your email or a Google Sheet. Both work with WordPress, Shopify, Wix and custom sites.`,
        `ওয়েবসাইটের জন্য দুটো অপশন: কুইক স্টার্ট চ্যাটবট ($${web.price}) ২৪/৭ প্রশ্নের উত্তর দেয়, আর চ্যাটবট + লিড ক্যাপচার ($${lead.price}) নাম, ফোন, ইমেইল নিয়ে আপনার ইমেইল বা গুগল শিটে পাঠায়।${founding ? ' প্রথম ৩ জনের জন্য ৯০% ছাড়।' : ''}`),
    };
  }
  if (/(price|cost|how much|koto|dam|daam|fee|charge|টাকা|দাম|কত|খরচ)/i.test(m)) {
    return {
      text: L(
        `The Facebook Page Auto-Reply is ৳${fb.price.toLocaleString('en-IN')}–${fb.priceMax.toLocaleString('en-IN')} one time${founding ? `, or ৳${fb.founding} for our first ${config.founding.total} founding clients` : ''}. No monthly fee, and you pay only after it's live. Website chatbots start at $${web.price}.`,
        `ফেসবুক পেজ অটো-রিপ্লাই একবারই ৳${fb.price}–${fb.priceMax}${founding ? `, প্রথম ${config.founding.total} জন ফাউন্ডিং ক্লায়েন্টের জন্য মাত্র ৳${fb.founding}` : ''}। কোনো মাসিক ফি নেই, আর চালু হওয়ার পরই পেমেন্ট। ওয়েবসাইট চ্যাটবট $${web.price} থেকে।`),
      action: { label: L('See pricing', 'দাম দেখুন'), href: '#pricing' },
    };
  }
  if (/(demo|try|example|দেখান|ডেমো)/i.test(m)) {
    return {
      text: L('You can build one right now: pick your business, add a few prices and chat with it. Or send your page link on WhatsApp and Prisom will make a demo for your real page.', 'এখনই একটা বানাতে পারেন: ব্যবসা বেছে কয়েকটা দাম দিন, তারপর চ্যাট করে দেখুন। অথবা হোয়াটসঅ্যাপে পেজের লিংক পাঠান, প্রিজম আপনার আসল পেজের জন্য ডেমো বানিয়ে দেবেন।'),
      action: { label: L('Build a demo bot', 'ডেমো বট বানান'), href: '#build' },
    };
  }
  if (/(how|setup|set up|start|process|kivabe|kemne|কীভাবে|কিভাবে|সেটআপ|শুরু)/i.test(m)) {
    return { text: L('Three steps: 1) send “BOT” and we make a free demo for your business, 2) share your price list (a photo is fine) and we connect the assistant in 24 hours to 3 days, 3) customers get answers at any hour and their details wait for you in the morning.', 'তিন ধাপ: ১) “BOT” লিখে পাঠান, আমরা আপনার ব্যবসার জন্য ফ্রি ডেমো বানাই, ২) দামের তালিকা দিন (ছবি হলেও চলবে), ২৪ ঘণ্টা থেকে ৩ দিনে অ্যাসিস্ট্যান্ট যুক্ত করি, ৩) কাস্টমার যেকোনো সময় উত্তর পায় আর তাদের তথ্য সকালে আপনার জন্য অপেক্ষা করে।') };
  }
  if (/(pay|bkash|nagad|payment|পেমেন্ট|বিকাশ|নগদ)/i.test(m)) {
    return { text: L("You pay only after the bot is live on your page. Bangladesh clients pay in BDT, international clients in USD. We agree on the method when you approve the demo.", 'বট আপনার পেজে চালু হওয়ার পরই পেমেন্ট। বাংলাদেশের ক্লায়েন্টরা টাকায়, বিদেশিরা ডলারে দেন। ডেমো অনুমোদনের সময় পদ্ধতি ঠিক করি।') };
  }
  if (/(bangla|bengali|language|banglish|বাংলা|ভাষা)/i.test(m)) {
    return { text: L('Yes. It understands Bangla, English and Banglish like “price koto?” and replies in the customer’s language.', 'হ্যাঁ। বাংলা, ইংরেজি আর “price koto?”-এর মতো বাংলিশ বোঝে, আর কাস্টমারের ভাষাতেই উত্তর দেয়।') };
  }
  if (/(month|monthly|subscription|মাসিক|প্রতি মাসে)/i.test(m)) {
    return { text: L('No monthly fee. It’s a one-time setup. If you want us to keep answers updated every month, there’s an optional care add-on.', 'কোনো মাসিক ফি নেই, একবারের সেটআপ। প্রতি মাসে উত্তর আপডেট রাখতে চাইলে ঐচ্ছিক কেয়ার অ্যাড-অন আছে।') };
  }
  if (found) {
    setIndustry(found);
    return {
      text: L(
        `Nice. For a ${t(S.types[found]).toLowerCase()}, the assistant answers prices${found === 'clothing' || found === 'store' || found === 'restaurant' ? ', delivery charges and takes orders' : ', timings and takes bookings'} with name and phone, any time of night. I’ve loaded a ${t(S.types[found]).toLowerCase()} demo for you to try.`,
        `দারুণ। ${S.types[found].bn}-এর জন্য অ্যাসিস্ট্যান্ট দাম${found === 'clothing' || found === 'store' || found === 'restaurant' ? ', ডেলিভারি চার্জ জানায় আর অর্ডার নেয়' : ', সময় জানায় আর বুকিং নেয়'}, নাম আর ফোনসহ, রাতের যেকোনো সময়। চালিয়ে দেখার জন্য একটা ডেমো লোড করে দিয়েছি।`),
      action: { label: L('Try the demo', 'ডেমো চালান'), href: '#build' },
    };
  }
  return {
    text: L('I can tell you about prices, how setup works, or load a demo for your business. We also build voice agents, websites, apps, blockchain and IoT systems. What do you sell?', 'দাম, সেটআপ কীভাবে হয়, বা আপনার ব্যবসার জন্য একটা ডেমো লোড করে দিতে পারি। আপনি কী বিক্রি করেন?'),
  };
}

export function initChat() {
  const fab = $('#chat-fab');
  const panel = $('#chat-panel');
  if (!fab || !panel) return;
  const thread = $('#chat-thread');
  const suggest = $('#chat-suggest');
  const form = $('#chat-form');
  const input = $('#chat-input');
  const human = $('#chat-human');
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch {}
  let aiDown = false;

  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-20))); } catch {} };

  function status() {
    $('#chat-status').textContent = humanOnline() ? t(S.online) : t(S.offline);
    const lastUser = history.filter((m) => m.role === 'user').slice(-3).map((m) => m.content).join(' / ');
    human.href = waLink(lastUser ? `Hi Prisom, from the TechTeria chat: ${lastUser}` : 'Hi Prisom, I have a question about TechTeria');
  }

  function bubble(role, text, action) {
    const li = h('li', { class: `msg ${role === 'user' ? 'them' : 'me'} is-in` }, text);
    if (action) li.append(h('a', { class: 'msg-action', href: action.href, onclick: () => { if (matchMedia('(max-width: 640px)').matches) close(); } }, action.label));
    thread.append(li);
    thread.scrollTop = thread.scrollHeight;
  }

  function renderAll() {
    thread.replaceChildren();
    bubble('assistant', t(S.chatHello));
    history.forEach((m) => bubble(m.role, m.content, m.action));
    suggest.replaceChildren(...(history.length ? [] : t(S.chatSuggest).map((s) => h('button', { type: 'button', class: 'chip', onclick: () => send(s) }, s))));
    status();
  }

  async function ask(text) {
    if (!aiDown) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        const r = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lang: getLang(), messages: history.slice(-12).map(({ role, content }) => ({ role, content })) }),
          signal: ctrl.signal,
        });
        clearTimeout(timer);
        if (r.ok) {
          const d = await r.json();
          if (d.reply) return { text: d.reply };
        }
        if (r.status === 404 || r.status === 501) aiDown = true;
      } catch { /* fall through to rules */ }
    }
    return localReply(text);
  }

  async function send(text) {
    text = String(text || '').trim().slice(0, 400);
    if (!text) return;
    suggest.replaceChildren();
    history.push({ role: 'user', content: text });
    bubble('user', text);
    const dots = h('li', { class: 'typing is-in', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'));
    thread.append(dots);
    thread.scrollTop = thread.scrollHeight;
    const [r] = await Promise.all([ask(text), sleep(500)]);
    dots.remove();
    history.push({ role: 'assistant', content: r.text, action: r.action });
    bubble('assistant', r.text, r.action);
    save();
    status();
    if (history.length === 2) track('chat_started');
  }

  function open() {
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    document.body.classList.add('chat-open');
    renderAll();
    input.focus();
    track('chat_open');
  }
  function close() {
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('chat-open');
    fab.focus();
  }

  fab.addEventListener('click', () => (panel.hidden ? open() : close()));
  $('#chat-close').addEventListener('click', close);
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  form.addEventListener('submit', (e) => { e.preventDefault(); const v = input.value; input.value = ''; send(v); });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-open="chat"]')) { e.preventDefault(); open(); } });
  // Teria's voice greeter can hand a spoken question straight to the chat
  document.addEventListener('tt:chat-ask', (e) => { open(); if (e.detail?.text) send(e.detail.text); });
  onLang(() => { if (!panel.hidden) renderAll(); });
}
