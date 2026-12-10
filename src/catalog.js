/**
 * Services, past work and the team. Edit this file to change them.
 * Everything here is shown to visitors as fact, so keep it true.
 */

export const services = [
  {
    id: 'chatbot',
    icon: 'i-chat',
    name: { en: 'AI chatbots & page auto-reply', bn: 'এআই চ্যাটবট ও পেজ অটো-রিপ্লাই' },
    line: { en: 'Answers Messenger, Instagram, WhatsApp and website chats in seconds, and saves every order.', bn: 'মেসেঞ্জার, ইনস্টাগ্রাম, হোয়াটসঅ্যাপ আর ওয়েবসাইটের চ্যাটে কয়েক সেকেন্ডে উত্তর দেয়, প্রতিটা অর্ডার রেখে দেয়।' },
    points: { en: ['Bangla, English and Banglish', 'Orders and bookings captured', 'Live in 24 hours to 3 days'], bn: ['বাংলা, ইংরেজি ও বাংলিশ', 'অর্ডার ও বুকিং সংগ্রহ', '২৪ ঘণ্টা থেকে ৩ দিনে চালু'] },
    cta: '#pricing',
  },
  {
    id: 'voice',
    icon: 'i-phone',
    name: { en: 'AI voice agents for phone calls', bn: 'ফোন কলের জন্য এআই ভয়েস এজেন্ট' },
    line: { en: 'A voice assistant that picks up calls over VoIP, answers questions and takes bookings, then hands over to a person when needed.', bn: 'ভিওআইপিতে কল ধরে প্রশ্নের উত্তর দেয় আর বুকিং নেয় এমন ভয়েস অ্যাসিস্ট্যান্ট, দরকার হলে একজন মানুষের কাছে কল দেয়।' },
    points: { en: ['Speaks Bangla and English', 'Call summaries sent to you', 'Transfers to your team'], bn: ['বাংলা ও ইংরেজিতে কথা বলে', 'প্রতিটা কলের সারাংশ আপনার কাছে', 'আপনার টিমের কাছে কল ট্রান্সফার'] },
    proof: [{ name: 'VoIP project', url: 'https://github.com/whiteSoulX/VoIP' }],
  },
  {
    id: 'website',
    icon: 'i-globe',
    name: { en: 'Websites & landing pages', bn: 'ওয়েবসাইট ও ল্যান্ডিং পেজ' },
    line: { en: 'Fast, mobile-first sites in Bangla and English that turn visitors into calls, bookings and orders.', bn: 'দ্রুত, মোবাইল-উপযোগী বাংলা ও ইংরেজি সাইট, যা ভিজিটরকে কল, বুকিং আর অর্ডারে বদলায়।' },
    points: { en: ['Booking and contact forms', 'Search-friendly and fast', 'Easy to update'], bn: ['বুকিং ও যোগাযোগ ফর্ম', 'সার্চে খুঁজে পাওয়া যায়, দ্রুত লোড হয়', 'সহজে আপডেট করা যায়'] },
    proof: [{ name: 'Redline Auto', url: 'https://redline-auto-react.vercel.app/' }, { name: 'Forge GYM', url: 'https://forge-gym-phi.vercel.app/' }],
  },
  {
    id: 'webapp',
    icon: 'i-layers',
    name: { en: 'Web applications & SaaS', bn: 'ওয়েব অ্যাপ্লিকেশন ও SaaS' },
    line: { en: 'Dashboards, booking systems and member portals with logins, payments and an admin panel.', bn: 'লগইন, পেমেন্ট আর অ্যাডমিন প্যানেলসহ ড্যাশবোর্ড, বুকিং সিস্টেম ও মেম্বার পোর্টাল।' },
    points: { en: ['React / Next.js, Django or Node', 'Secure sign-in and roles', 'Installable on phones (PWA)'], bn: ['React / Next.js, Django বা Node', 'নিরাপদ লগইন ও রোল', 'ফোনে ইনস্টল করা যায় (PWA)'] },
    proof: [{ name: 'TaskFlow', url: 'https://taskflow-eosin-six.vercel.app/' }, { name: 'LuxeBook', url: 'https://luxebook-five.vercel.app/' }],
  },
  {
    id: 'software',
    icon: 'i-box',
    name: { en: 'Custom software & mobile apps', bn: 'কাস্টম সফটওয়্যার ও মোবাইল অ্যাপ' },
    line: { en: 'Inventory, POS, CRM and booking tools built around how your business already works.', bn: 'আপনার ব্যবসা যেভাবে চলে, সেভাবেই বানানো ইনভেন্টরি, POS, CRM আর বুকিং টুল।' },
    points: { en: ['Android and iOS with React Native', 'Works with your existing data', 'Training and support'], bn: ['React Native দিয়ে অ্যান্ড্রয়েড ও আইওএস', 'আপনার বর্তমান ডেটার সাথে কাজ করে', 'ট্রেনিং ও সাপোর্ট'] },
    proof: [{ name: 'DhakaFlatFinder', url: 'https://dhakaflatfinder-web.vercel.app/' }],
  },
  {
    id: 'blockchain',
    icon: 'i-chain',
    name: { en: 'Blockchain solutions', bn: 'ব্লকচেইন সমাধান' },
    line: { en: 'Smart contracts and tamper-proof records for payments, certificates, supply chains and trading.', bn: 'পেমেন্ট, সার্টিফিকেট, সাপ্লাই চেইন আর ট্রেডিংয়ের জন্য স্মার্ট কন্ট্র্যাক্ট ও পরিবর্তন-অযোগ্য রেকর্ড।' },
    points: { en: ['Solidity smart contracts', 'Private or public chains', 'Audit-ready code'], bn: ['Solidity স্মার্ট কন্ট্র্যাক্ট', 'প্রাইভেট বা পাবলিক চেইন', 'অডিটের জন্য প্রস্তুত কোড'] },
    proof: [{ name: 'BlockExDSE', url: 'https://github.com/whiteSoulX/BlockExDSE-' }],
  },
  {
    id: 'iot',
    icon: 'i-chip',
    name: { en: 'IoT & automation', bn: 'আইওটি ও অটোমেশন' },
    line: { en: 'Sensors, smart switches and live dashboards for homes, offices, farms and shops, with phone alerts.', bn: 'বাসা, অফিস, খামার আর দোকানের জন্য সেন্সর, স্মার্ট সুইচ আর লাইভ ড্যাশবোর্ড, ফোনে অ্যালার্টসহ।' },
    points: { en: ['ESP32 and Arduino hardware', 'Control from your phone', 'Alerts when something changes'], bn: ['ESP32 ও Arduino হার্ডওয়্যার', 'ফোন থেকে নিয়ন্ত্রণ', 'কিছু বদলালেই অ্যালার্ট'] },
    proof: [{ name: 'Home Automation', url: 'https://github.com/whiteSoulX/HomeAutomatation' }, { name: 'IoT projects', url: 'https://github.com/whiteSoulX/IOT-Mini-Projects' }],
  },
];

/** Live projects with screenshots (from the founder's portfolio). */
export const work = [
  { name: 'BrightSmile', img: '/work/brightsmile.webp', url: 'https://brightsmile-taupe.vercel.app/', tags: ['AI', 'Healthcare', 'Next.js'],
    line: { en: 'AI-assisted dental studio: book in under a minute, then a person confirms.', bn: 'এআই-সহায়তায় ডেন্টাল স্টুডিও: এক মিনিটে বুকিং, তারপর একজন মানুষ নিশ্চিত করেন।' } },
  { name: 'After Noon', img: '/work/afternoon.webp', url: 'https://after-noon-ivory.vercel.app/', tags: ['Restaurant', 'Ordering'],
    line: { en: 'Dhaka home-style restaurant with online ordering, live tracking and table booking.', bn: 'অনলাইন অর্ডার, লাইভ ট্র্যাকিং আর টেবিল বুকিংসহ ঢাকার ঘরোয়া রেস্টুরেন্ট।' } },
  { name: 'LuxeBook', img: '/work/luxebook.webp', url: 'https://luxebook-five.vercel.app/', tags: ['Salon', 'PWA'],
    line: { en: 'Installable salon and spa app: pick a treatment and therapist, book in a few taps.', bn: 'ইনস্টল করা যায় এমন সেলুন ও স্পা অ্যাপ: ট্রিটমেন্ট আর থেরাপিস্ট বেছে কয়েক ট্যাপে বুকিং।' } },
  { name: 'DhakaFlatFinder', img: '/work/dhakaflatfinder.webp', url: 'https://dhakaflatfinder-web.vercel.app/', tags: ['Mobile app', 'Rentals'],
    line: { en: 'Rental app for Dhaka: flats, rooms and mess seats by area or map distance.', bn: 'ঢাকার ভাড়ার অ্যাপ: এলাকা বা ম্যাপের দূরত্ব ধরে ফ্ল্যাট, রুম আর মেস সিট।' } },
  { name: 'TaskFlow', img: '/work/taskflow.webp', url: 'https://taskflow-eosin-six.vercel.app/', tags: ['Web app', 'Django'],
    line: { en: 'Task manager with Kanban and grid views, secure login and a REST API.', bn: 'কানবান ও গ্রিড ভিউ, নিরাপদ লগইন আর REST API সহ টাস্ক ম্যানেজার।' } },
  { name: 'Forge GYM', img: '/work/forgegym.webp', url: 'https://forge-gym-phi.vercel.app/', tags: ['Gym', 'Website'],
    line: { en: 'Gym site with branches, membership plans and weekly class schedules.', bn: 'শাখা, মেম্বারশিপ প্ল্যান আর সাপ্তাহিক ক্লাসের সময়সূচিসহ জিমের সাইট।' } },
  { name: 'Redline Auto', img: '/work/redline.webp', url: 'https://redline-auto-react.vercel.app/', tags: ['Booking', 'Multi-language'],
    line: { en: 'Auto-repair shop with appointment booking, service catalog and language switch.', bn: 'অ্যাপয়েন্টমেন্ট বুকিং, সার্ভিস তালিকা আর ভাষা বদলের সুবিধাসহ গাড়ি মেরামতের দোকান।' } },
  { name: 'SyncFlow AI', img: '/work/syncflow.webp', url: 'https://syncflow-ai.vercel.app/', tags: ['SaaS', 'AI agents'],
    line: { en: 'Site for an AI platform that turns multi-step tasks into plain-language commands.', bn: 'একটি এআই প্ল্যাটফর্মের সাইট, যা অনেক ধাপের কাজকে সাধারণ ভাষার কমান্ডে বদলায়।' } },
];

/**
 * The team. Only people with `published: true` appear on the live site.
 *
 * Add real teammates only, with their own photo and their OK to be shown.
 * Open /?preview=team to see every slot below, including unpublished ones,
 * laid out as it will look. Nobody but you sees that view unless you share it.
 *
 * dept: leadership | engineering | ai | chain | design | support | marketing | hr
 */
export const departments = {
  leadership: { en: 'Leadership', bn: 'নেতৃত্ব' },
  engineering: { en: 'Engineering', bn: 'ইঞ্জিনিয়ারিং' },
  ai: { en: 'AI & voice', bn: 'এআই ও ভয়েস' },
  chain: { en: 'Blockchain & IoT', bn: 'ব্লকচেইন ও আইওটি' },
  design: { en: 'Design', bn: 'ডিজাইন' },
  support: { en: 'Customer support', bn: 'কাস্টমার সাপোর্ট' },
  marketing: { en: 'Marketing', bn: 'মার্কেটিং' },
  hr: { en: 'HR & operations', bn: 'এইচআর ও অপারেশনস' },
};

export const team = [
  {
    published: true,
    name: 'Prisom Halder',
    dept: 'leadership',
    role: { en: 'Founder · full-stack & AI engineer', bn: 'প্রতিষ্ঠাতা · ফুল-স্ট্যাক ও এআই ইঞ্জিনিয়ার' },
    place: { en: 'Dhaka, Bangladesh', bn: 'ঢাকা, বাংলাদেশ' },
    photo: '/founder.webp',
    links: { Portfolio: 'https://whitesoulx.github.io/Portfolio/', GitHub: 'https://github.com/whiteSoulX' },
  },
  // ── Slots to fill with real people (unpublished until you set published: true) ──
  { published: false, dept: 'engineering', role: { en: 'Frontend developer', bn: 'ফ্রন্টএন্ড ডেভেলপার' } },
  { published: false, dept: 'engineering', role: { en: 'Web application developer', bn: 'ওয়েব অ্যাপ্লিকেশন ডেভেলপার' } },
  { published: false, dept: 'engineering', role: { en: 'Backend developer', bn: 'ব্যাকএন্ড ডেভেলপার' } },
  { published: false, dept: 'engineering', role: { en: 'Cross-platform app developer', bn: 'ক্রস-প্ল্যাটফর্ম অ্যাপ ডেভেলপার' } },
  { published: false, dept: 'engineering', role: { en: 'QA engineer', bn: 'কিউএ ইঞ্জিনিয়ার' } },
  { published: false, dept: 'ai', role: { en: 'AI & UI developer', bn: 'এআই ও ইউআই ডেভেলপার' } },
  { published: false, dept: 'ai', role: { en: 'Voice agent (VoIP) engineer', bn: 'ভয়েস এজেন্ট (ভিওআইপি) ইঞ্জিনিয়ার' } },
  { published: false, dept: 'chain', role: { en: 'Blockchain developer', bn: 'ব্লকচেইন ডেভেলপার' } },
  { published: false, dept: 'chain', role: { en: 'IoT engineer', bn: 'আইওটি ইঞ্জিনিয়ার' } },
  { published: false, dept: 'design', role: { en: 'UI/UX designer', bn: 'ইউআই/ইউএক্স ডিজাইনার' } },
  { published: false, dept: 'support', role: { en: 'Customer support (Bangla & English)', bn: 'কাস্টমার সাপোর্ট (বাংলা ও ইংরেজি)' } },
  { published: false, dept: 'marketing', role: { en: 'Marketing lead', bn: 'মার্কেটিং লিড' } },
  { published: false, dept: 'hr', role: { en: 'HR & operations', bn: 'এইচআর ও অপারেশনস' } },
];
