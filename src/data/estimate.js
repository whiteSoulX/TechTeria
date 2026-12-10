import { config } from '../config.js';

/**
 * Project cost estimator (/estimate/). CHECK: every price and week below
 * is a suggestion. Change them to what you actually charge. The page shows
 * a range from `total` to `total × spread`, and says it is not a quote.
 *
 *   base     price for a small, simple version (BDT for Bangladesh, USD abroad)
 *   weeks    [min, max] for that base version
 *   features optional extras: price added, extra weeks added
 */
export const estimator = {
  spread: 1.3,
  customDesign: 0.2, // +20% for a fully custom design
  rush: { price: 0.25, weeks: 0.75 }, // +25% price, ~25% fewer weeks
  types: [
    {
      id: 'website', icon: 'i-globe', unit: 'weeks',
      name: { en: 'Website', bn: 'ওয়েবসাইট' }, hint: { en: 'Company site, landing page, portfolio', bn: 'কোম্পানি সাইট, ল্যান্ডিং পেজ, পোর্টফোলিও' },
      base: { bdt: 15000, usd: 200 }, weeks: [1, 2],
      features: [
        ['pages', { en: '5 or more extra pages', bn: '৫ বা তার বেশি বাড়তি পেজ' }, 8000, 100, 0.5],
        ['bilingual', { en: 'Bangla and English', bn: 'বাংলা ও ইংরেজি' }, 4000, 50, 0],
        ['booking', { en: 'Booking or appointment form', bn: 'বুকিং বা অ্যাপয়েন্টমেন্ট ফর্ম' }, 4000, 50, 0],
        ['blog', { en: 'Blog you can update', bn: 'নিজে আপডেট করা যায় এমন ব্লগ' }, 6000, 80, 0.5],
        ['shop', { en: 'Online shop with cart', bn: 'কার্টসহ অনলাইন শপ' }, 20000, 250, 1],
        ['chat', { en: 'AI chat assistant', bn: 'এআই চ্যাট অ্যাসিস্ট্যান্ট' }, 2500, 50, 0],
      ],
    },
    {
      id: 'webapp', icon: 'i-layers', unit: 'weeks',
      name: { en: 'Web app / SaaS', bn: 'ওয়েব অ্যাপ / SaaS' }, hint: { en: 'Dashboard, portal, booking system', bn: 'ড্যাশবোর্ড, পোর্টাল, বুকিং সিস্টেম' },
      base: { bdt: 80000, usd: 900 }, weeks: [4, 6],
      features: [
        ['roles', { en: 'User roles and admin panel', bn: 'ইউজার রোল ও অ্যাডমিন প্যানেল' }, 15000, 180, 1],
        ['payments', { en: 'Online payments', bn: 'অনলাইন পেমেন্ট' }, 12000, 150, 0.5],
        ['reports', { en: 'Dashboards and reports', bn: 'ড্যাশবোর্ড ও রিপোর্ট' }, 12000, 150, 0.5],
        ['notify', { en: 'Email or SMS notifications', bn: 'ইমেইল বা এসএমএস নোটিফিকেশন' }, 6000, 80, 0],
        ['pwa', { en: 'Installable on phones (PWA)', bn: 'ফোনে ইনস্টল করা যায় (PWA)' }, 6000, 80, 0],
        ['ai', { en: 'An AI feature', bn: 'একটা এআই ফিচার' }, 20000, 250, 1],
      ],
    },
    {
      id: 'mobile', icon: 'i-mobile', unit: 'weeks',
      name: { en: 'Mobile app', bn: 'মোবাইল অ্যাপ' }, hint: { en: 'Android and iOS', bn: 'অ্যান্ড্রয়েড ও আইওএস' },
      base: { bdt: 100000, usd: 1200 }, weeks: [6, 8],
      features: [
        ['maps', { en: 'Maps and location', bn: 'ম্যাপ ও লোকেশন' }, 12000, 150, 0.5],
        ['push', { en: 'Push notifications', bn: 'পুশ নোটিফিকেশন' }, 8000, 100, 0],
        ['payments', { en: 'In-app payments', bn: 'অ্যাপে পেমেন্ট' }, 12000, 150, 0.5],
        ['chat', { en: 'Chat between users', bn: 'ইউজারদের মধ্যে চ্যাট' }, 18000, 220, 1],
        ['admin', { en: 'Web admin panel', bn: 'ওয়েব অ্যাডমিন প্যানেল' }, 25000, 300, 2],
        ['stores', { en: 'Play Store and App Store publishing', bn: 'প্লে স্টোর ও অ্যাপ স্টোরে প্রকাশ' }, 5000, 60, 0],
      ],
    },
    {
      id: 'chatbot', icon: 'i-chat', unit: 'days',
      name: { en: 'AI chat assistant', bn: 'এআই চ্যাট অ্যাসিস্ট্যান্ট' }, hint: { en: 'Facebook page or website', bn: 'ফেসবুক পেজ বা ওয়েবসাইট' },
      base: { bdt: config.plans.find((p) => p.id === 'fb').price, usd: config.plans.find((p) => p.id === 'web').price }, weeks: [1, 3],
      features: config.addons.filter((a) => !a.monthly).map((a) => [a.id, {
        comments: { en: 'Reply to post comments', bn: 'পোস্টের কমেন্টে উত্তর' },
        instagram: { en: 'Instagram DMs', bn: 'ইনস্টাগ্রাম ডিএম' },
        whatsapp: { en: 'WhatsApp', bn: 'হোয়াটসঅ্যাপ' },
        sheet: { en: 'Orders to Google Sheet', bn: 'অর্ডার গুগল শিটে' },
      }[a.id] || { en: a.id, bn: a.id }, a.bdt, a.usd, 0]),
    },
    {
      id: 'voice', icon: 'i-phone', unit: 'weeks',
      name: { en: 'AI voice agent', bn: 'এআই ভয়েস এজেন্ট' }, hint: { en: 'Answers phone calls', bn: 'ফোন কল ধরে' },
      base: { bdt: 40000, usd: 500 }, weeks: [2, 4],
      features: [
        ['calendar', { en: 'Books into your calendar', bn: 'আপনার ক্যালেন্ডারে বুকিং' }, 8000, 100, 0.5],
        ['summary', { en: 'Call summaries on WhatsApp', bn: 'হোয়াটসঅ্যাপে কলের সারাংশ' }, 4000, 50, 0],
        ['transfer', { en: 'Transfer to a person', bn: 'মানুষের কাছে ট্রান্সফার' }, 5000, 60, 0],
        ['outbound', { en: 'Reminder calls to customers', bn: 'কাস্টমারকে রিমাইন্ডার কল' }, 12000, 150, 1],
      ],
    },
    {
      id: 'automation', icon: 'i-bolt', unit: 'days',
      name: { en: 'Workflow automation', bn: 'ওয়ার্কফ্লো অটোমেশন' }, hint: { en: 'Connect the tools you use', bn: 'আপনার টুলগুলো জুড়ে দেওয়া' },
      base: { bdt: 8000, usd: 100 }, weeks: [3, 7],
      features: [
        ['sheet', { en: 'Google Sheet sync', bn: 'গুগল শিট সিঙ্ক' }, 3000, 40, 1],
        ['alerts', { en: 'WhatsApp or Telegram alerts', bn: 'হোয়াটসঅ্যাপ বা টেলিগ্রাম অ্যালার্ট' }, 3000, 40, 1],
        ['reports', { en: 'Scheduled reports', bn: 'নির্ধারিত সময়ে রিপোর্ট' }, 4000, 50, 1],
        ['crm', { en: 'Connect a CRM or another app', bn: 'CRM বা অন্য অ্যাপ সংযোগ' }, 8000, 100, 2],
      ],
    },
    {
      id: 'software', icon: 'i-box', unit: 'weeks',
      name: { en: 'Custom software', bn: 'কাস্টম সফটওয়্যার' }, hint: { en: 'POS, inventory, CRM', bn: 'POS, ইনভেন্টরি, CRM' },
      base: { bdt: 70000, usd: 800 }, weeks: [4, 6],
      features: [
        ['inventory', { en: 'Inventory', bn: 'ইনভেন্টরি' }, 15000, 180, 1],
        ['pos', { en: 'Point of sale', bn: 'পয়েন্ট অব সেল' }, 15000, 180, 1],
        ['crm', { en: 'Customer records (CRM)', bn: 'কাস্টমার রেকর্ড (CRM)' }, 15000, 180, 1],
        ['branches', { en: 'More than one branch', bn: 'একাধিক শাখা' }, 12000, 150, 0.5],
        ['migrate', { en: 'Move our existing data in', bn: 'আমাদের পুরনো ডেটা আনা' }, 8000, 100, 0.5],
      ],
    },
    {
      id: 'aiml', icon: 'i-brain', unit: 'weeks',
      name: { en: 'AI / machine learning', bn: 'এআই / মেশিন লার্নিং' }, hint: { en: 'On your own data', bn: 'আপনার নিজের ডেটায়' },
      base: { bdt: 50000, usd: 600 }, weeks: [3, 5],
      features: [
        ['docs', { en: 'Chat over our documents', bn: 'আমাদের ডকুমেন্টের ওপর চ্যাট' }, 15000, 180, 1],
        ['ocr', { en: 'Read invoices and forms', bn: 'ইনভয়েস ও ফর্ম পড়া' }, 15000, 180, 1],
        ['predict', { en: 'Predictions or recommendations', bn: 'প্রেডিকশন বা রেকমেন্ডেশন' }, 20000, 250, 1.5],
        ['eval', { en: 'Answer-quality testing', bn: 'উত্তরের মান পরীক্ষা' }, 8000, 100, 0.5],
      ],
    },
    {
      id: 'blockchain', icon: 'i-chain', unit: 'weeks',
      name: { en: 'Blockchain', bn: 'ব্লকচেইন' }, hint: { en: 'Smart contracts, records', bn: 'স্মার্ট কন্ট্র্যাক্ট, রেকর্ড' },
      base: { bdt: 90000, usd: 1000 }, weeks: [4, 6],
      features: [
        ['wallet', { en: 'Wallet sign-in', bn: 'ওয়ালেট লগইন' }, 10000, 120, 0.5],
        ['tokens', { en: 'Token payments', bn: 'টোকেন পেমেন্ট' }, 20000, 250, 1],
        ['explorer', { en: 'Page to verify records', bn: 'রেকর্ড যাচাইয়ের পেজ' }, 15000, 180, 1],
        ['admin', { en: 'Admin dashboard', bn: 'অ্যাডমিন ড্যাশবোর্ড' }, 20000, 250, 1],
      ],
    },
    {
      id: 'iot', icon: 'i-chip', unit: 'weeks',
      name: { en: 'IoT system', bn: 'আইওটি সিস্টেম' }, hint: { en: 'Hardware not included', bn: 'হার্ডওয়্যারের দাম আলাদা' },
      base: { bdt: 25000, usd: 300 }, weeks: [2, 3],
      features: [
        ['app', { en: 'Phone control app', bn: 'ফোনে নিয়ন্ত্রণের অ্যাপ' }, 12000, 150, 1],
        ['dash', { en: 'Live dashboard', bn: 'লাইভ ড্যাশবোর্ড' }, 10000, 120, 0.5],
        ['alerts', { en: 'Alerts on your phone', bn: 'ফোনে অ্যালার্ট' }, 5000, 60, 0],
        ['many', { en: 'More than 5 devices', bn: '৫টার বেশি ডিভাইস' }, 10000, 120, 0.5],
      ],
    },
  ],
};

/** Price range and timeline for a choice. */
export function estimate({ type, features = [], design = 'clean', speed = 'normal', cur = 'bdt' }) {
  const ty = estimator.types.find((x) => x.id === type) || estimator.types[0];
  const chosen = ty.features.filter((f) => features.includes(f[0]));
  const key = cur === 'usd' ? 3 : 2;
  let total = ty.base[cur] + chosen.reduce((s, f) => s + f[key], 0);
  const lines = [[ty.name, ty.base[cur]], ...chosen.map((f) => [f[1], f[key]])];
  if (design === 'custom') { const add = Math.round(total * estimator.customDesign); lines.push([{ en: 'Custom design', bn: 'কাস্টম ডিজাইন' }, add]); total += add; }
  if (speed === 'rush') { const add = Math.round(total * estimator.rush.price); lines.push([{ en: 'Rush delivery', bn: 'জরুরি ডেলিভারি' }, add]); total += add; }
  let [wMin, wMax] = ty.weeks;
  const extra = chosen.reduce((s, f) => s + f[4], 0);
  wMin += extra; wMax += extra;
  if (design === 'custom' && ty.unit === 'weeks') { wMin += 0.5; wMax += 1; }
  if (speed === 'rush') { wMin *= estimator.rush.weeks; wMax *= estimator.rush.weeks; }
  const round = (n) => (cur === 'usd' ? Math.round(n / 10) * 10 : Math.round(n / 1000) * 1000);
  return {
    type: ty, lines, unit: ty.unit,
    low: round(total), high: round(total * estimator.spread),
    time: [Math.max(1, Math.round(wMin)), Math.max(1, Math.ceil(wMax))],
  };
}
