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

/* ───────────────────────────── Team & testimonials ─────────────────────────────

  HOW SAMPLE CONTENT WORKS
  - Entries with `sample: true` are fictional placeholders for the layout.
    They are never shown as real: every sample card carries a visible
    "Sample" label, has no portrait photo, no rating and no links.
  - By default samples appear ONLY in preview links:
        /?preview=team      /?preview=reviews     (or /?preview=all)
  - The live site shows real entries only. To show the labelled samples on
    the live site too, set showSamplesOnLiveSite to true.
  - To add a real person or review: copy a sample, fill in the real details,
    delete `sample: true`. Add people only with their consent and their own
    photo; add testimonials only with a link to the original or written OK.
*/
export const showSamplesOnLiveSite = false;

/** Countries the team section groups by, in this order. */
export const countries = {
  BD: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
  IN: { en: 'India', bn: 'ভারত' },
  US: { en: 'United States', bn: 'যুক্তরাষ্ট্র', inText: { en: 'the United States', bn: 'যুক্তরাষ্ট্র' } },
  AU: { en: 'Australia', bn: 'অস্ট্রেলিয়া' },
};

/** How the team section groups people when they are all in one country. */
export const teamGroups = {
  dev: { en: 'Developers', bn: 'ডেভেলপার' },
  chain: { en: 'Blockchain team', bn: 'ব্লকচেইন টিম' },
  ops: { en: 'Business & operations', bn: 'ব্যবসা ও অপারেশনস' },
};

/*
  Team cards. `bio` = what this person does for a client, in plain words.
  `skills` = short tags. `topic` = what a visitor wants to talk about when
  they tap "Ask" (goes into the WhatsApp message). Photos: put a square
  photo (at least 400×400) in public/team/ and set `photo`.
  Bios below were drafted from each person's role; edit them freely.
*/
export const team = [
  // ── Real ──
  {
    name: 'Prisom Halder',
    group: 'dev', icon: 'i-globe',
    title: { en: 'Founder · Full-stack Developer (frontend & backend)', bn: 'প্রতিষ্ঠাতা · ফুল-স্ট্যাক ডেভেলপার (ফ্রন্টএন্ড ও ব্যাকএন্ড)' },
    bio: {
      en: 'Plans your project with you, then builds it end to end: the website, the admin dashboard and the server behind your assistant. Your one contact from demo to launch.',
      bn: 'আপনার সাথে বসে প্রজেক্ট প্ল্যান করেন, তারপর পুরোটা বানান: ওয়েবসাইট, অ্যাডমিন ড্যাশবোর্ড আর অ্যাসিস্ট্যান্টের পেছনের সার্ভার। ডেমো থেকে লঞ্চ পর্যন্ত আপনার একমাত্র যোগাযোগ।',
    },
    skills: ['React', 'Node.js', 'Python', 'Solidity', 'Claude & OpenAI APIs'],
    topic: { en: 'a website, web app or chatbot', bn: 'ওয়েবসাইট, ওয়েব অ্যাপ বা চ্যাটবট' },
    country: 'BD',
    location: { en: 'Dhaka', bn: 'ঢাকা' },
    photo: '/team/prisom.webp',
    linkedin: 'https://www.linkedin.com/in/prisom',
    github: 'https://github.com/whiteSoulX',
  },
  {
    name: 'Rifat Akanda',
    group: 'dev', icon: 'i-chip',
    title: { en: 'AI/ML & DevOps Engineer · Full-stack', bn: 'এআই/এমএল ও ডেভঅপস ইঞ্জিনিয়ার · ফুল-স্ট্যাক' },
    bio: {
      en: 'Teaches the AI behind your assistant your own prices and policies, and keeps your servers, deployments and backups running smoothly.',
      bn: 'আপনার অ্যাসিস্ট্যান্টের পেছনের এআই-কে আপনার নিজের দাম ও নিয়ম শেখান, আর সার্ভার, ডিপ্লয়মেন্ট ও ব্যাকআপ ঠিকঠাক চালু রাখেন।',
    },
    skills: ['Machine learning', 'DevOps', 'Cloud hosting', 'Full-stack'],
    topic: { en: 'AI and hosting', bn: 'এআই ও হোস্টিং' },
    country: 'BD', location: { en: '', bn: '' },
    photo: '', // add /team/rifat.webp
    linkedin: '', github: '',
  },
  {
    name: 'Rifa Mahmud',
    group: 'dev', icon: 'i-phone',
    title: { en: 'AI/ML & Cross-platform Developer', bn: 'এআই/এমএল ও ক্রস-প্ল্যাটফর্ম ডেভেলপার' },
    bio: {
      en: 'Builds the Android and iOS app your customers install, from one codebase, with smart AI features inside.',
      bn: 'একটা কোডবেস থেকে আপনার কাস্টমারদের জন্য অ্যান্ড্রয়েড ও আইওএস অ্যাপ বানান, ভেতরে স্মার্ট এআই ফিচারসহ।',
    },
    skills: ['Machine learning', 'Cross-platform apps', 'Android', 'iOS'],
    topic: { en: 'a mobile app', bn: 'মোবাইল অ্যাপ' },
    country: 'BD', location: { en: '', bn: '' },
    photo: '', // add /team/rifa.webp
    linkedin: '', github: '',
  },
  {
    name: 'Rudra Halder',
    group: 'dev', icon: 'i-layers',
    title: { en: 'Frontend Developer · UI/UX', bn: 'ফ্রন্টএন্ড ডেভেলপার · ইউআই/ইউএক্স' },
    bio: {
      en: 'Designs the screens your customers see and turns them into fast, mobile-friendly pages that make ordering easy.',
      bn: 'আপনার কাস্টমাররা যে স্ক্রিন দেখেন তা ডিজাইন করেন, আর সেটাকে দ্রুত, মোবাইল-ফ্রেন্ডলি পেজে রূপ দেন যাতে অর্ডার করা সহজ হয়।',
    },
    skills: ['UI/UX design', 'Frontend', 'Responsive web'],
    topic: { en: 'design and frontend', bn: 'ডিজাইন ও ফ্রন্টএন্ড' },
    country: 'BD', location: { en: '', bn: '' },
    photo: '', // add /team/rudra.webp
    linkedin: '', github: '',
  },
  {
    name: 'Tithi',
    group: 'chain', icon: 'i-chain',
    title: { en: 'Blockchain Developer', bn: 'ব্লকচেইন ডেভেলপার' },
    bio: {
      en: 'Writes smart contracts and tests them before launch, so payments and records in your app work exactly as agreed.',
      bn: 'স্মার্ট কন্ট্র্যাক্ট লেখেন ও লঞ্চের আগে পরীক্ষা করেন, যাতে আপনার অ্যাপের পেমেন্ট আর রেকর্ড ঠিক চুক্তিমতো কাজ করে।',
    },
    skills: ['Solidity', 'Smart contracts', 'Testing'],
    topic: { en: 'smart contracts', bn: 'স্মার্ট কন্ট্র্যাক্ট' },
    country: 'BD', location: { en: '', bn: '' },
    photo: '', linkedin: '', github: '',
  },
  {
    name: 'Muskan',
    group: 'chain', icon: 'i-chain',
    title: { en: 'Blockchain Developer', bn: 'ব্লকচেইন ডেভেলপার' },
    bio: {
      en: 'Puts records your customers need to trust, such as certificates, ownership or supply logs, on the blockchain so anyone can verify them.',
      bn: 'সার্টিফিকেট, মালিকানা বা সাপ্লাই লগের মতো যেসব রেকর্ডে কাস্টমারের আস্থা দরকার, সেগুলো ব্লকচেইনে রাখেন যাতে যে কেউ যাচাই করতে পারে।',
    },
    skills: ['Blockchain records', 'Verification', 'Web3'],
    topic: { en: 'blockchain records', bn: 'ব্লকচেইন রেকর্ড' },
    country: 'BD', location: { en: '', bn: '' },
    photo: '', linkedin: '', github: '',
  },
  {
    name: 'Minhaz Hossain',
    group: 'chain', icon: 'i-chain',
    title: { en: 'Blockchain Developer', bn: 'ব্লকচেইন ডেভেলপার' },
    bio: {
      en: 'Connects crypto wallets and token payments to your website or app, and keeps the contract code secure.',
      bn: 'আপনার ওয়েবসাইট বা অ্যাপে ক্রিপ্টো ওয়ালেট ও টোকেন পেমেন্ট যুক্ত করেন, আর কন্ট্র্যাক্ট কোড সুরক্ষিত রাখেন।',
    },
    skills: ['Wallet integration', 'Token payments', 'Security'],
    topic: { en: 'wallets and token payments', bn: 'ওয়ালেট ও টোকেন পেমেন্ট' },
    country: 'BD', location: { en: '', bn: '' },
    photo: '', linkedin: '', github: '',
  },

  // ── Demo profiles (fictional, for layout only; shown only with ?preview=team) ──
  { sample: true, group: 'ops', icon: 'i-star', name: 'Farzana Akter', title: { en: 'Marketing Lead', bn: 'মার্কেটিং লিড' }, country: 'BD', location: { en: 'Dhaka', bn: 'ঢাকা' }, photo: '', linkedin: '', github: '',
    bio: { en: 'Sample text: plans the campaigns and posts that bring new customers to your page.', bn: 'নমুনা লেখা: আপনার পেজে নতুন কাস্টমার আনার ক্যাম্পেইন ও পোস্ট পরিকল্পনা করেন।' }, skills: ['Campaigns', 'Content'] },
  { sample: true, group: 'ops', icon: 'i-chat', name: 'Sabbir Hossain', title: { en: 'Sales Executive', bn: 'সেলস এক্সিকিউটিভ' }, country: 'BD', location: { en: 'Dhaka', bn: 'ঢাকা' }, photo: '', linkedin: '', github: '',
    bio: { en: 'Sample text: walks you through packages and prices and sets up your free demo.', bn: 'নমুনা লেখা: প্যাকেজ ও দাম বুঝিয়ে দেন আর আপনার ফ্রি ডেমো ঠিক করেন।' }, skills: ['Demos', 'Quotes'] },
  { sample: true, group: 'ops', icon: 'i-cal', name: 'Tanvir Rahman', title: { en: 'Team Lead · Project Manager', bn: 'টিম লিড · প্রজেক্ট ম্যানেজার' }, country: 'BD', location: { en: 'Dhaka', bn: 'ঢাকা' }, photo: '', linkedin: '', github: '',
    bio: { en: 'Sample text: keeps your project on schedule and sends you an update every week.', bn: 'নমুনা লেখা: আপনার প্রজেক্ট সময়মতো রাখেন আর প্রতি সপ্তাহে আপডেট পাঠান।' }, skills: ['Planning', 'Updates'] },
  { sample: true, group: 'ops', icon: 'i-shield', name: 'Mehnaz Chowdhury', title: { en: 'HR Manager', bn: 'এইচআর ম্যানেজার' }, country: 'BD', location: { en: 'Dhaka', bn: 'ঢাকা' }, photo: '', linkedin: '', github: '',
    bio: { en: 'Sample text: hires and onboards the people who build and support your system.', bn: 'নমুনা লেখা: যারা আপনার সিস্টেম বানায় ও সাপোর্ট দেয়, তাদের নিয়োগ ও প্রশিক্ষণ দেন।' }, skills: ['Hiring', 'Onboarding'] },
  { sample: true, group: 'ops', icon: 'i-wa', name: 'Imran Kabir', title: { en: 'Customer Support', bn: 'কাস্টমার সাপোর্ট' }, country: 'BD', location: { en: 'Dhaka', bn: 'ঢাকা' }, photo: '', linkedin: '', github: '',
    bio: { en: 'Sample text: answers your questions after launch and passes changes to the developers.', bn: 'নমুনা লেখা: লঞ্চের পর আপনার প্রশ্নের উত্তর দেন আর পরিবর্তনগুলো ডেভেলপারদের কাছে পাঠান।' }, skills: ['Support', 'Updates'] },
];

/**
 * Workflows built for clients. Shown in "What Our Clients Say" as what we
 * delivered (no quotes, no stars). When a client writes a review, add it to
 * `testimonials` with verified: true and a link to the original.
 * `demo` = business type the live demo plays when someone taps "Watch it work".
 */
export const clientWorkflows = [
  {
    demo: 'dental', icon: 'i-cal',
    industry: { en: 'Dental clinic', bn: 'ডেন্টাল ক্লিনিক' },
    title: { en: 'Appointment scheduling', bn: 'অ্যাপয়েন্টমেন্ট শিডিউলিং' },
    steps: {
      en: ['Patient asks about a treatment or fee', 'Assistant answers and offers open time slots', 'Patient picks a slot; name and phone are saved', 'Clinic gets the confirmed appointment'],
      bn: ['রোগী ট্রিটমেন্ট বা ফি জানতে চান', 'অ্যাসিস্ট্যান্ট উত্তর দিয়ে খালি সময় জানায়', 'রোগী সময় বাছেন; নাম ও ফোন সেভ হয়', 'ক্লিনিক নিশ্চিত অ্যাপয়েন্টমেন্ট পায়'],
    },
  },
  {
    demo: 'restaurant', icon: 'i-box',
    industry: { en: 'Restaurant', bn: 'রেস্টুরেন্ট' },
    title: { en: 'Order taking & home delivery', bn: 'অর্ডার নেওয়া ও হোম ডেলিভারি' },
    steps: {
      en: ['Customer orders in chat', 'Assistant confirms items, total and delivery charge', 'Order and address go straight to the owner', 'Owner prepares the food and delivers'],
      bn: ['কাস্টমার চ্যাটে অর্ডার দেন', 'অ্যাসিস্ট্যান্ট আইটেম, মোট দাম ও ডেলিভারি চার্জ নিশ্চিত করে', 'অর্ডার ও ঠিকানা সরাসরি মালিকের কাছে যায়', 'মালিক খাবার তৈরি করে ডেলিভারি দেন'],
    },
  },
  {
    demo: 'lawyer', icon: 'i-layers',
    industry: { en: 'Advocate’s chamber', bn: 'আইনজীবীর চেম্বার' },
    title: { en: 'Client intake & appointments', bn: 'ক্লায়েন্ট তথ্য সংগ্রহ ও অ্যাপয়েন্টমেন্ট' },
    steps: {
      en: ['Client describes their case', 'Assistant collects the details and contact info', 'Books a consultation time', 'Advocate gets a case summary before the meeting'],
      bn: ['ক্লায়েন্ট তার মামলার কথা বলেন', 'অ্যাসিস্ট্যান্ট বিস্তারিত ও যোগাযোগের তথ্য নেয়', 'কনসালটেশনের সময় বুক করে', 'মিটিংয়ের আগেই আইনজীবী মামলার সারাংশ পান'],
    },
  },
  {
    demo: 'cafe', icon: 'i-chat',
    industry: { en: 'Café', bn: 'ক্যাফে' },
    title: { en: 'Seat reservations', bn: 'সিট রিজার্ভেশন' },
    steps: {
      en: ['Guest asks for a table', 'Assistant checks date, time and party size', 'Seat is reserved on the spot', 'Café sees every reservation in one list'],
      bn: ['অতিথি টেবিল চান', 'অ্যাসিস্ট্যান্ট তারিখ, সময় ও কতজন তা দেখে', 'সাথে সাথে সিট রিজার্ভ হয়', 'ক্যাফে সব রিজার্ভেশন এক তালিকায় দেখে'],
    },
  },
  {
    demo: 'buffet', icon: 'i-table',
    industry: { en: 'Buffet restaurant', bn: 'বুফে রেস্টুরেন্ট' },
    title: { en: 'Package booking', bn: 'প্যাকেজ বুকিং' },
    steps: {
      en: ['Customer asks about buffet packages', 'Assistant shows packages and prices', 'Books a package for a date, time and headcount', 'Owner gets the booking ready to serve'],
      bn: ['কাস্টমার বুফে প্যাকেজ জানতে চান', 'অ্যাসিস্ট্যান্ট প্যাকেজ ও দাম দেখায়', 'তারিখ, সময় ও কতজন অনুযায়ী প্যাকেজ বুক করে', 'মালিক পরিবেশনের জন্য বুকিং পান'],
    },
  },
];

/**
 * Client testimonials you collected yourself (Google reviews load on their
 * own; see docs/SETUP.md). For a real one set verified: true and add `link`
 * to the original review, or keep the client's written permission on file.
 * `rating` (1–5) only if the client actually gave one, otherwise null.
 */
export const testimonials = [
  // ── Samples (fictional, for layout only) ──
  { sample: true, name: 'Client name', company: 'Sample company: clothing page', country: 'BD', category: { en: 'AI chatbot', bn: 'এআই চ্যাটবট' }, photo: '', rating: null, verified: false, link: '',
    text: { en: 'Sample testimonial. A real client would describe here what changed after launch, for example how quickly night-time messages now get answered.', bn: 'নমুনা টেস্টিমোনিয়াল। একজন আসল ক্লায়েন্ট এখানে লিখবেন চালুর পর কী বদলেছে, যেমন রাতের মেসেজ এখন কত দ্রুত উত্তর পায়।' } },
  { sample: true, name: 'Client name', company: 'Sample company: dental clinic', country: 'US', category: { en: 'Website & booking', bn: 'ওয়েবসাইট ও বুকিং' }, photo: '', rating: null, verified: false, link: '',
    text: { en: 'Sample testimonial. Replace with a verified review about the website and online booking project, in the client’s own words.', bn: 'নমুনা টেস্টিমোনিয়াল। ওয়েবসাইট ও অনলাইন বুকিং প্রজেক্ট নিয়ে ক্লায়েন্টের নিজের ভাষায় যাচাই করা রিভিউ দিয়ে বদলান।' } },
  { sample: true, name: 'Client name', company: 'Sample company: logistics', country: 'IN', category: { en: 'IoT & automation', bn: 'আইওটি ও অটোমেশন' }, photo: '', rating: null, verified: false, link: '',
    text: { en: 'Sample testimonial. Replace with a verified review about an IoT or automation project.', bn: 'নমুনা টেস্টিমোনিয়াল। আইওটি বা অটোমেশন প্রজেক্ট নিয়ে যাচাই করা রিভিউ দিয়ে বদলান।' } },
  { sample: true, name: 'Client name', company: 'Sample company: fintech startup', country: 'AU', category: { en: 'Blockchain', bn: 'ব্লকচেইন' }, photo: '', rating: null, verified: false, link: '',
    text: { en: 'Sample testimonial. Replace with a verified review about a blockchain or web application project.', bn: 'নমুনা টেস্টিমোনিয়াল। ব্লকচেইন বা ওয়েব অ্যাপ্লিকেশন প্রজেক্ট নিয়ে যাচাই করা রিভিউ দিয়ে বদলান।' } },
];

/** Which samples may render on this page view. */
export function samplesAllowed(kind) {
  const p = new URLSearchParams(location.search).get('preview');
  return showSamplesOnLiveSite || p === kind || p === 'all';
}
