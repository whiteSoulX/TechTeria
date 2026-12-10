/**
 * Site content shared by the pages and the page generator
 * (scripts/gen-pages.mjs). Everything here is shown as fact, so keep it
 * true. Timelines are typical ranges, not promises; confirm them.
 */

export const serviceGroups = {
  ai: { name: { en: 'AI for your business', bn: 'আপনার ব্যবসার জন্য এআই' }, icon: 'i-chat', cls: 'is-ai-c' },
  sw: { name: { en: 'Build software', bn: 'সফটওয়্যার বানাই' }, icon: 'i-code', cls: 'is-sw-c' },
  eng: { name: { en: 'Engineering', bn: 'ইঞ্জিনিয়ারিং' }, icon: 'i-chip', cls: 'is-eng-c' },
};

export const services = [
  {
    id: 'chatbot', group: 'ai', icon: 'i-chat', est: 'chatbot', plan: 'unsure', link: '/ai-assistant/',
    name: { en: 'AI chat assistant', bn: 'এআই চ্যাট অ্যাসিস্ট্যান্ট' },
    line: { en: 'Answers Messenger, WhatsApp, Instagram and website chats in seconds, and saves every order.', bn: 'মেসেঞ্জার, হোয়াটসঅ্যাপ, ইনস্টাগ্রাম আর ওয়েবসাইটের চ্যাটে কয়েক সেকেন্ডে উত্তর দেয়, প্রতিটা অর্ডার রেখে দেয়।' },
    about: { en: 'Your assistant learns your prices, menu and common questions, replies in Bangla, English or Banglish, and hands the chat to a person when it should.', bn: 'আপনার অ্যাসিস্ট্যান্ট আপনার দাম, মেনু আর সাধারণ প্রশ্নগুলো শেখে, বাংলা, ইংরেজি বা বাংলিশে উত্তর দেয়, আর দরকার হলে চ্যাটটা একজন মানুষের হাতে দেয়।' },
    includes: {
      en: ['Facebook Page and Messenger auto-reply', 'Chat box for your website', 'Orders and bookings sent to your inbox or Google Sheet', 'Handover to you on WhatsApp'],
      bn: ['ফেসবুক পেজ ও মেসেঞ্জারে অটো-রিপ্লাই', 'আপনার ওয়েবসাইটের চ্যাট বক্স', 'অর্ডার ও বুকিং আপনার ইনবক্স বা গুগল শিটে', 'হোয়াটসঅ্যাপে আপনার কাছে হস্তান্তর'],
    },
    tech: ['Claude', 'OpenAI', 'Gemini', 'Messenger Platform', 'WhatsApp', 'Google Sheets'],
    time: { en: 'Live in 24 hours to 3 days', bn: '২৪ ঘণ্টা থেকে ৩ দিনে চালু' },
    proof: [{ name: 'BrightSmile', url: '/work/brightsmile/' }, { name: 'After Noon', url: '/work/after-noon/' }],
  },
  {
    id: 'voice', group: 'ai', icon: 'i-phone', est: 'voice', plan: 'voice',
    name: { en: 'AI voice agent', bn: 'এআই ভয়েস এজেন্ট' },
    line: { en: 'Picks up phone calls over VoIP, answers questions and takes bookings, then passes the call to a person when needed.', bn: 'ভিওআইপিতে ফোন কল ধরে, প্রশ্নের উত্তর দেয় আর বুকিং নেয়, দরকার হলে কলটা একজন মানুষের কাছে দেয়।' },
    about: { en: 'For businesses whose customers call more than they text. The agent speaks Bangla and English, never puts anyone on hold, and sends you a summary of every call.', bn: 'যাদের কাস্টমাররা মেসেজের চেয়ে বেশি ফোন করেন, তাদের জন্য। এজেন্ট বাংলা ও ইংরেজিতে কথা বলে, কাউকে অপেক্ষায় রাখে না, আর প্রতিটা কলের সারাংশ আপনাকে পাঠায়।' },
    includes: {
      en: ['Answers calls in Bangla and English', 'Books appointments into your calendar or sheet', 'A summary of every call, sent to you', 'Transfers to your team when asked'],
      bn: ['বাংলা ও ইংরেজিতে কল ধরে', 'আপনার ক্যালেন্ডার বা শিটে অ্যাপয়েন্টমেন্ট বুক করে', 'প্রতিটা কলের সারাংশ আপনার কাছে', 'চাইলে আপনার টিমের কাছে কল ট্রান্সফার'],
    },
    tech: ['SIP / VoIP', 'Speech-to-text', 'Text-to-speech', 'Claude', 'OpenAI'],
    time: { en: 'Usually 2–4 weeks', bn: 'সাধারণত ২–৪ সপ্তাহ' },
  },
  {
    id: 'automation', group: 'ai', icon: 'i-bolt', est: 'automation', plan: 'automation',
    name: { en: 'Workflow automation', bn: 'ওয়ার্কফ্লো অটোমেশন' },
    line: { en: 'Connects the tools you already use, so orders, leads and reminders move on their own.', bn: 'আপনি যে টুলগুলো ব্যবহার করেন সেগুলো জুড়ে দেয়, যাতে অর্ডার, লিড আর রিমাইন্ডার নিজে থেকেই চলে।' },
    about: { en: 'If someone on your team copies details from one app to another every day, that work can usually run by itself.', bn: 'আপনার টিমের কেউ যদি প্রতিদিন এক অ্যাপ থেকে আরেক অ্যাপে তথ্য কপি করেন, সেই কাজটা সাধারণত নিজে নিজেই চালানো যায়।' },
    includes: {
      en: ['New order goes to your Google Sheet and gets a WhatsApp confirmation', 'Lead alerts on Telegram or email', 'Daily or weekly reports', 'Follow-up reminders'],
      bn: ['নতুন অর্ডার গুগল শিটে যায়, হোয়াটসঅ্যাপে কনফার্মেশন যায়', 'টেলিগ্রাম বা ইমেইলে লিড অ্যালার্ট', 'দৈনিক বা সাপ্তাহিক রিপোর্ট', 'ফলো-আপ রিমাইন্ডার'],
    },
    tech: ['Google Apps Script', 'Webhooks & REST APIs', 'Telegram', 'WhatsApp', 'n8n or Make'],
    time: { en: 'Usually 3–10 days', bn: 'সাধারণত ৩–১০ দিন' },
  },
  {
    id: 'website', group: 'sw', icon: 'i-globe', est: 'website', plan: 'website',
    name: { en: 'Websites & landing pages', bn: 'ওয়েবসাইট ও ল্যান্ডিং পেজ' },
    line: { en: 'Fast, mobile-first sites in Bangla and English that turn visitors into calls, bookings and orders.', bn: 'দ্রুত, মোবাইল-উপযোগী বাংলা ও ইংরেজি সাইট, যা ভিজিটরকে কল, বুকিং আর অর্ডারে বদলায়।' },
    about: { en: 'From a one-page launch site to a full company site with a blog, built to load fast on phones and show up in search.', bn: 'এক পেজের লঞ্চ সাইট থেকে ব্লগসহ পূর্ণ কোম্পানি সাইট, ফোনে দ্রুত লোড হয় আর সার্চে খুঁজে পাওয়া যায়।' },
    includes: {
      en: ['Bangla and English', 'Booking, contact and WhatsApp buttons', 'Fast loading and search-friendly', 'Text and photos you can update'],
      bn: ['বাংলা ও ইংরেজি', 'বুকিং, যোগাযোগ ও হোয়াটসঅ্যাপ বাটন', 'দ্রুত লোড, সার্চে খুঁজে পাওয়া যায়', 'লেখা ও ছবি নিজে বদলানো যায়'],
    },
    tech: ['React', 'Next.js', 'Vite', 'WordPress', 'Shopify', 'WooCommerce'],
    time: { en: 'Usually 1–2 weeks', bn: 'সাধারণত ১–২ সপ্তাহ' },
    proof: [{ name: 'Forge GYM', url: '/work/forge-gym/' }, { name: 'Redline Auto', url: '/work/redline-auto/' }],
  },
  {
    id: 'webapp', group: 'sw', icon: 'i-layers', est: 'webapp', plan: 'webapp',
    name: { en: 'Web apps & SaaS', bn: 'ওয়েব অ্যাপ ও SaaS' },
    line: { en: 'Dashboards, booking systems and member portals with logins, payments and an admin panel.', bn: 'লগইন, পেমেন্ট আর অ্যাডমিন প্যানেলসহ ড্যাশবোর্ড, বুকিং সিস্টেম ও মেম্বার পোর্টাল।' },
    about: { en: 'Software your customers or staff sign in to and use every day, built with a clean API so a mobile app can come later.', bn: 'যে সফটওয়্যারে কাস্টমার বা কর্মীরা লগইন করে প্রতিদিন ব্যবহার করেন, পরিষ্কার API সহ, যাতে পরে মোবাইল অ্যাপ যোগ করা যায়।' },
    includes: {
      en: ['Secure sign-in and user roles', 'Admin dashboard', 'Online payments', 'REST API, installable on phones (PWA)'],
      bn: ['নিরাপদ লগইন ও ইউজার রোল', 'অ্যাডমিন ড্যাশবোর্ড', 'অনলাইন পেমেন্ট', 'REST API, ফোনে ইনস্টল করা যায় (PWA)'],
    },
    tech: ['React', 'Next.js', 'Node.js', 'Django REST', 'PostgreSQL'],
    time: { en: 'Usually 4–10 weeks', bn: 'সাধারণত ৪–১০ সপ্তাহ' },
    proof: [{ name: 'TaskFlow', url: '/work/taskflow/' }, { name: 'LuxeBook', url: '/work/luxebook/' }],
  },
  {
    id: 'mobile', group: 'sw', icon: 'i-mobile', est: 'mobile', plan: 'mobile',
    name: { en: 'Mobile apps', bn: 'মোবাইল অ্যাপ' },
    line: { en: 'Android and iOS apps from one codebase, with maps, notifications and sign-in.', bn: 'একটা কোডবেস থেকে অ্যান্ড্রয়েড ও আইওএস অ্যাপ, ম্যাপ, নোটিফিকেশন আর লগইনসহ।' },
    about: { en: 'One codebase for both stores keeps the cost down. The app talks to the same backend as your website or dashboard.', bn: 'দুই স্টোরের জন্য একটাই কোডবেস, তাই খরচ কম। অ্যাপটা আপনার ওয়েবসাইট বা ড্যাশবোর্ডের একই ব্যাকএন্ডের সাথে কাজ করে।' },
    includes: {
      en: ['Android and iOS from one codebase', 'Maps, push notifications and camera', 'Works with your web dashboard', 'Play Store and App Store publishing'],
      bn: ['একটা কোডবেস থেকে অ্যান্ড্রয়েড ও আইওএস', 'ম্যাপ, পুশ নোটিফিকেশন ও ক্যামেরা', 'আপনার ওয়েব ড্যাশবোর্ডের সাথে কাজ করে', 'প্লে স্টোর ও অ্যাপ স্টোরে প্রকাশ'],
    },
    tech: ['React Native', 'Expo', 'REST APIs'],
    time: { en: 'Usually 6–12 weeks', bn: 'সাধারণত ৬–১২ সপ্তাহ' },
    proof: [{ name: 'DhakaFlatFinder', url: '/work/dhakaflatfinder/' }],
  },
  {
    id: 'software', group: 'sw', icon: 'i-box', est: 'software', plan: 'software',
    name: { en: 'Custom software', bn: 'কাস্টম সফটওয়্যার' },
    line: { en: 'Inventory, POS, CRM and booking tools built around how your business already works.', bn: 'আপনার ব্যবসা যেভাবে চলে, সেভাবেই বানানো ইনভেন্টরি, POS, CRM আর বুকিং টুল।' },
    about: { en: 'When off-the-shelf software makes your team change how they work, we build the tool that fits instead, and move your existing data into it.', bn: 'রেডিমেড সফটওয়্যার যদি আপনার টিমকে কাজের ধরন বদলাতে বাধ্য করে, তাহলে আমরা মানানসই টুল বানাই, আর আপনার পুরনো ডেটা তাতে নিয়ে আসি।' },
    includes: {
      en: ['Inventory and point of sale', 'Customer records and follow-ups', 'Reports you can export', 'Training for your staff'],
      bn: ['ইনভেন্টরি ও পয়েন্ট অব সেল', 'কাস্টমার রেকর্ড ও ফলো-আপ', 'এক্সপোর্ট করা যায় এমন রিপোর্ট', 'কর্মীদের ট্রেনিং'],
    },
    tech: ['Python', 'Node.js', 'Java', 'PostgreSQL', 'MySQL'],
    time: { en: 'Usually 4–12 weeks', bn: 'সাধারণত ৪–১২ সপ্তাহ' },
  },
  {
    id: 'design', group: 'eng', icon: 'i-pen', est: 'design', plan: 'design',
    name: { en: 'UI/UX design', bn: 'ইউআই/ইউএক্স ডিজাইন' },
    line: { en: 'Screens your customers find easy, designed and clicked through before any code is written.', bn: 'কাস্টমারদের কাছে সহজ স্ক্রিন, কোড লেখার আগেই ডিজাইন করে ক্লিক করে দেখা।' },
    about: { en: 'A clickable prototype lets you test the idea with real customers, and gives the developers a clear plan.', bn: 'ক্লিক করা যায় এমন প্রোটোটাইপ দিয়ে আসল কাস্টমারদের সাথে আইডিয়া যাচাই করা যায়, আর ডেভেলপাররা পরিষ্কার পরিকল্পনা পান।' },
    includes: {
      en: ['User flows and wireframes', 'Clickable prototype', 'Colors, type and components', 'Mobile-first layouts'],
      bn: ['ইউজার ফ্লো ও ওয়্যারফ্রেম', 'ক্লিক করা যায় এমন প্রোটোটাইপ', 'রং, ফন্ট ও কম্পোনেন্ট', 'মোবাইল-ফার্স্ট লেআউট'],
    },
    tech: ['Figma', 'Prototyping', 'Design systems'],
    time: { en: 'Usually 1–3 weeks', bn: 'সাধারণত ১–৩ সপ্তাহ' },
  },
  {
    id: 'ai-ml', group: 'eng', icon: 'i-brain', est: 'aiml', plan: 'aiml',
    name: { en: 'AI & machine learning', bn: 'এআই ও মেশিন লার্নিং' },
    line: { en: 'AI features that work on your own data: chat over your documents, predictions and reading forms.', bn: 'আপনার নিজের ডেটায় চলা এআই ফিচার: ডকুমেন্টের ওপর চ্যাট, প্রেডিকশন আর ফর্ম পড়া।' },
    about: { en: 'We start small, measure whether the AI answers correctly on your real examples, and only then put it in front of customers.', bn: 'আমরা ছোট করে শুরু করি, আপনার আসল উদাহরণে এআই ঠিক উত্তর দিচ্ছে কি না মাপি, তারপরই কাস্টমারের সামনে আনি।' },
    includes: {
      en: ['Chat over your documents and policies', 'Recommendations and predictions', 'Reading invoices and forms', 'Testing AI answers before launch'],
      bn: ['আপনার ডকুমেন্ট ও নীতিমালার ওপর চ্যাট', 'রেকমেন্ডেশন ও প্রেডিকশন', 'ইনভয়েস ও ফর্ম পড়া', 'লঞ্চের আগে এআই-এর উত্তর পরীক্ষা'],
    },
    tech: ['Python', 'Claude API', 'OpenAI API', 'scikit-learn', 'Vector search'],
    time: { en: 'Usually 3–8 weeks', bn: 'সাধারণত ৩–৮ সপ্তাহ' },
  },
  {
    id: 'devops', group: 'eng', icon: 'i-cloud', est: 'devops', plan: 'devops',
    name: { en: 'Cloud & DevOps', bn: 'ক্লাউড ও ডেভঅপস' },
    line: { en: 'Hosting, automatic deploys, backups and uptime alerts, so your app stays up.', bn: 'হোস্টিং, অটোমেটিক ডিপ্লয়, ব্যাকআপ আর আপটাইম অ্যালার্ট, যাতে আপনার অ্যাপ চালু থাকে।' },
    about: { en: 'For apps that already exist and need a reliable home, or new apps that should ship safely from day one.', bn: 'যে অ্যাপ আগে থেকেই আছে আর ভরসাযোগ্য হোস্টিং দরকার, অথবা নতুন অ্যাপ যা প্রথম দিন থেকেই নিরাপদে চালু হওয়া উচিত।' },
    includes: {
      en: ['Set-up on Vercel, Render or a Linux server', 'Automatic deploys from GitHub', 'Docker containers', 'Backups and uptime alerts'],
      bn: ['Vercel, Render বা লিনাক্স সার্ভারে সেটআপ', 'গিটহাব থেকে অটোমেটিক ডিপ্লয়', 'ডকার কন্টেইনার', 'ব্যাকআপ ও আপটাইম অ্যালার্ট'],
    },
    tech: ['Docker', 'GitHub Actions', 'Vercel', 'Render', 'Linux'],
    time: { en: 'Usually 3–10 days', bn: 'সাধারণত ৩–১০ দিন' },
  },
  {
    id: 'blockchain', group: 'eng', icon: 'i-chain', est: 'blockchain', plan: 'blockchain',
    name: { en: 'Blockchain', bn: 'ব্লকচেইন' },
    line: { en: 'Smart contracts and tamper-proof records for payments, certificates, supply chains and trading.', bn: 'পেমেন্ট, সার্টিফিকেট, সাপ্লাই চেইন আর ট্রেডিংয়ের জন্য স্মার্ট কন্ট্র্যাক্ট ও পরিবর্তন-অযোগ্য রেকর্ড।' },
    about: { en: 'Useful when several parties must trust the same record without trusting each other. We will also tell you when a normal database does the job better.', bn: 'যখন কয়েকটা পক্ষকে একে অপরকে বিশ্বাস না করেও একই রেকর্ডে ভরসা করতে হয়, তখন কাজের। সাধারণ ডেটাবেস দিয়েই কাজ হলে সেটাও বলে দেব।' },
    includes: {
      en: ['Solidity smart contracts with tests', 'Records anyone can verify', 'Wallet sign-in and token payments', 'Security checks before launch'],
      bn: ['টেস্টসহ Solidity স্মার্ট কন্ট্র্যাক্ট', 'যে কেউ যাচাই করতে পারে এমন রেকর্ড', 'ওয়ালেট লগইন ও টোকেন পেমেন্ট', 'লঞ্চের আগে নিরাপত্তা যাচাই'],
    },
    tech: ['Solidity', 'Hardhat', 'Ethereum testnets', 'FastAPI'],
    time: { en: 'Usually 4–12 weeks', bn: 'সাধারণত ৪–১২ সপ্তাহ' },
    proof: [{ name: 'BlockExDSE', url: '/work/blockexdse/' }],
  },
  {
    id: 'iot', group: 'eng', icon: 'i-chip', est: 'iot', plan: 'iot',
    name: { en: 'IoT', bn: 'আইওটি' },
    line: { en: 'Sensors, smart switches and live dashboards for homes, offices, farms and shops, with phone alerts.', bn: 'বাসা, অফিস, খামার আর দোকানের জন্য সেন্সর, স্মার্ট সুইচ আর লাইভ ড্যাশবোর্ড, ফোনে অ্যালার্টসহ।' },
    about: { en: 'We build the hardware and the app together, so the sensor, the dashboard and the alerts work as one system.', bn: 'হার্ডওয়্যার আর অ্যাপ একসাথে বানাই, যাতে সেন্সর, ড্যাশবোর্ড আর অ্যালার্ট একটাই সিস্টেম হিসেবে কাজ করে।' },
    includes: {
      en: ['ESP32 and Arduino hardware', 'Control from your phone', 'Live dashboards', 'Alerts when something changes'],
      bn: ['ESP32 ও Arduino হার্ডওয়্যার', 'ফোন থেকে নিয়ন্ত্রণ', 'লাইভ ড্যাশবোর্ড', 'কিছু বদলালেই অ্যালার্ট'],
    },
    tech: ['ESP32', 'Arduino', 'MQTT'],
    time: { en: 'Usually 2–6 weeks', bn: 'সাধারণত ২–৬ সপ্তাহ' },
    proof: [{ name: 'IoT mini projects', url: 'https://github.com/whiteSoulX/IOT-Mini-Projects' }],
  },
];

/** Ways to work with us. */
export const models = [
  {
    id: 'fixed', pick: true,
    name: { en: 'Fixed-price project', bn: 'ফিক্সড-প্রাইস প্রজেক্ট' },
    line: { en: 'You tell us what you need. We quote one price and a delivery date, in writing.', bn: 'কী দরকার বলুন। আমরা লিখিতভাবে একটা দাম আর ডেলিভারির তারিখ দিই।' },
    rows: [
      [{ en: 'Best for', bn: 'যার জন্য ভালো' }, { en: 'A clear job: a website, an app, a chatbot', bn: 'পরিষ্কার কাজ: ওয়েবসাইট, অ্যাপ, চ্যাটবট' }],
      [{ en: 'You pay', bn: 'পেমেন্ট' }, { en: 'In milestones agreed in the quote', bn: 'কোটেশনে ঠিক করা ধাপে ধাপে' }],
      [{ en: 'You manage', bn: 'আপনার কাজ' }, { en: 'A short review of each weekly demo', bn: 'প্রতি সপ্তাহের ডেমো একবার দেখে নেওয়া' }],
    ],
    cta: { en: 'Get a fixed quote', bn: 'ফিক্সড কোটেশন নিন' }, href: '/estimate/',
  },
  {
    id: 'mvp',
    name: { en: 'MVP sprint', bn: 'এমভিপি স্প্রিন্ট' },
    line: { en: 'A first working version of your idea, small enough to build fast and real enough to show users.', bn: 'আপনার আইডিয়ার প্রথম কাজের ভার্সন, দ্রুত বানানোর মতো ছোট, ব্যবহারকারীদের দেখানোর মতো আসল।' },
    rows: [
      [{ en: 'Best for', bn: 'যার জন্য ভালো' }, { en: 'Founders testing an idea', bn: 'যারা আইডিয়া যাচাই করছেন' }],
      [{ en: 'You pay', bn: 'পেমেন্ট' }, { en: 'One price for the sprint', bn: 'পুরো স্প্রিন্টের এক দাম' }],
      [{ en: 'You manage', bn: 'আপনার কাজ' }, { en: 'Deciding what goes in, then what goes next', bn: 'কী থাকবে, তারপর কী আসবে, ঠিক করা' }],
    ],
    cta: { en: 'Plan my MVP', bn: 'আমার এমভিপি প্ল্যান করুন' }, href: '/contact/?plan=mvp',
  },
  {
    id: 'dedicated',
    name: { en: 'Dedicated developers', bn: 'ডেডিকেটেড ডেভেলপার' },
    line: { en: 'One of our developers, or a small team, works on your product full-time or part-time.', bn: 'আমাদের একজন ডেভেলপার, বা ছোট একটা টিম, ফুল-টাইম বা পার্ট-টাইম আপনার প্রোডাক্টে কাজ করে।' },
    rows: [
      [{ en: 'Best for', bn: 'যার জন্য ভালো' }, { en: 'Companies with ongoing work', bn: 'যাদের নিয়মিত কাজ আছে' }],
      [{ en: 'You pay', bn: 'পেমেন্ট' }, { en: 'Monthly, per developer', bn: 'মাসিক, প্রতি ডেভেলপার' }],
      [{ en: 'You manage', bn: 'আপনার কাজ' }, { en: 'Priorities; they join your chat and stand-ups', bn: 'অগ্রাধিকার ঠিক করা; তারা আপনার চ্যাট ও মিটিংয়ে থাকেন' }],
    ],
    cta: { en: 'Hire developers', bn: 'ডেভেলপার নিন' }, href: '/services/#hire',
  },
  {
    id: 'care',
    name: { en: 'Care plan', bn: 'কেয়ার প্ল্যান' },
    line: { en: 'After launch we keep things updated, fixed and backed up, for a small monthly fee.', bn: 'লঞ্চের পর অল্প মাসিক ফিতে আমরা আপডেট, ঠিকঠাক আর ব্যাকআপ রাখি।' },
    rows: [
      [{ en: 'Best for', bn: 'যার জন্য ভালো' }, { en: 'Anything already live', bn: 'যা ইতিমধ্যে চালু' }],
      [{ en: 'You pay', bn: 'পেমেন্ট' }, { en: 'Monthly, cancel any time', bn: 'মাসিক, যখন খুশি বন্ধ' }],
      [{ en: 'You manage', bn: 'আপনার কাজ' }, { en: 'Sending the changes you want', bn: 'যে পরিবর্তন চান তা পাঠানো' }],
    ],
    cta: { en: 'Ask about care', bn: 'কেয়ার সম্পর্কে জানুন' }, href: '/contact/?plan=care',
  },
];

/** Projects we have built. `slug` makes /work/<slug>/. */
export const projects = [
  {
    slug: 'brightsmile', name: 'BrightSmile', img: '/work/brightsmile.webp', url: 'https://brightsmile-taupe.vercel.app/', code: '',
    kind: { en: 'Website + AI booking', bn: 'ওয়েবসাইট + এআই বুকিং' }, industry: { en: 'Dental clinic', bn: 'ডেন্টাল ক্লিনিক' }, filter: ['web', 'ai'],
    tags: ['Next.js', 'AI', 'Healthcare'],
    line: { en: 'AI-assisted dental studio: book in under a minute, then a person confirms.', bn: 'এআই-সহায়তায় ডেন্টাল স্টুডিও: এক মিনিটে বুকিং, তারপর একজন মানুষ নিশ্চিত করেন।' },
    problem: { en: 'Patients want to book without phoning during clinic hours, but a clinic still needs a person to approve each appointment.', bn: 'রোগীরা ক্লিনিকের সময়ে ফোন না করেই বুক করতে চান, কিন্তু প্রতিটা অ্যাপয়েন্টমেন্ট অনুমোদনের জন্য ক্লিনিকের একজন মানুষ দরকার।' },
    built: { en: 'A clinic website where an AI assistant helps the patient pick a treatment and a time in under a minute. The request then goes to the clinic, and a real person confirms it.', bn: 'একটা ক্লিনিক ওয়েবসাইট, যেখানে এআই অ্যাসিস্ট্যান্ট এক মিনিটের মধ্যে রোগীকে ট্রিটমেন্ট আর সময় বাছতে সাহায্য করে। তারপর অনুরোধটা ক্লিনিকে যায়, আর একজন মানুষ নিশ্চিত করেন।' },
    features: {
      en: ['Treatment pages patients can read on their phones', 'Booking in under a minute with AI help', 'Every booking confirmed by a person', 'Mobile-first design'],
      bn: ['ফোনে পড়ার মতো ট্রিটমেন্ট পেজ', 'এআই সহায়তায় এক মিনিটে বুকিং', 'প্রতিটা বুকিং একজন মানুষ নিশ্চিত করেন', 'মোবাইল-ফার্স্ট ডিজাইন'],
    },
    tech: ['Next.js', 'React', 'AI assistant'],
  },
  {
    slug: 'after-noon', name: 'After Noon', img: '/work/afternoon.webp', url: 'https://after-noon-ivory.vercel.app/', code: '',
    kind: { en: 'Ordering website', bn: 'অর্ডারিং ওয়েবসাইট' }, industry: { en: 'Restaurant', bn: 'রেস্টুরেন্ট' }, filter: ['web'],
    tags: ['Next.js', 'Ordering', 'Booking'],
    line: { en: 'Dhaka home-style restaurant with online ordering, live tracking and table booking.', bn: 'অনলাইন অর্ডার, লাইভ ট্র্যাকিং আর টেবিল বুকিংসহ ঢাকার ঘরোয়া রেস্টুরেন্ট।' },
    problem: { en: 'Orders by phone and Messenger get lost at rush hour, and customers keep asking where their food is.', bn: 'ভিড়ের সময় ফোন আর মেসেঞ্জারের অর্ডার হারিয়ে যায়, আর কাস্টমাররা বারবার জানতে চান খাবার কোথায়।' },
    built: { en: 'A restaurant site where customers order from the menu, follow their order live, and reserve a table, all from the phone.', bn: 'একটা রেস্টুরেন্ট সাইট, যেখানে কাস্টমাররা ফোন থেকেই মেনু দেখে অর্ডার দেন, লাইভ অর্ডার ট্র্যাক করেন আর টেবিল রিজার্ভ করেন।' },
    features: {
      en: ['Menu with online ordering', 'Live order tracking', 'Table reservations', 'Bangladeshi home-style menu and look'],
      bn: ['অনলাইন অর্ডারসহ মেনু', 'লাইভ অর্ডার ট্র্যাকিং', 'টেবিল রিজার্ভেশন', 'বাংলাদেশি ঘরোয়া মেনু ও লুক'],
    },
    tech: ['Next.js', 'React'],
  },
  {
    slug: 'luxebook', name: 'LuxeBook', img: '/work/luxebook.webp', url: 'https://luxebook-five.vercel.app/', code: '',
    kind: { en: 'Installable web app', bn: 'ইনস্টল করা যায় এমন ওয়েব অ্যাপ' }, industry: { en: 'Salon & spa', bn: 'সেলুন ও স্পা' }, filter: ['web', 'app'],
    tags: ['Next.js', 'PWA', 'Booking'],
    line: { en: 'Installable salon and spa app: pick a treatment and therapist, book in a few taps.', bn: 'ইনস্টল করা যায় এমন সেলুন ও স্পা অ্যাপ: ট্রিটমেন্ট আর থেরাপিস্ট বেছে কয়েক ট্যাপে বুকিং।' },
    problem: { en: 'Salon clients want to choose their therapist and time themselves, without an app-store download.', bn: 'সেলুনের ক্লায়েন্টরা অ্যাপ স্টোর থেকে ডাউনলোড না করেই নিজে থেরাপিস্ট আর সময় বাছতে চান।' },
    built: { en: 'A progressive web app that installs to the home screen straight from the browser. Clients browse treatments, pick a therapist and book in a few unhurried taps.', bn: 'একটা প্রগ্রেসিভ ওয়েব অ্যাপ, যা ব্রাউজার থেকেই হোম স্ক্রিনে ইনস্টল হয়। ক্লায়েন্টরা ট্রিটমেন্ট দেখেন, থেরাপিস্ট বাছেন আর ধীরেসুস্থে কয়েক ট্যাপে বুক করেন।' },
    features: {
      en: ['Installs from the browser (PWA)', 'Treatment catalog', 'Choose your therapist', 'Booking in a few taps'],
      bn: ['ব্রাউজার থেকে ইনস্টল (PWA)', 'ট্রিটমেন্টের তালিকা', 'থেরাপিস্ট বেছে নেওয়া', 'কয়েক ট্যাপে বুকিং'],
    },
    tech: ['Next.js', 'PWA'],
  },
  {
    slug: 'dhakaflatfinder', name: 'DhakaFlatFinder', img: '/work/dhakaflatfinder.webp', url: 'https://dhakaflatfinder-web.vercel.app/', code: '',
    kind: { en: 'Mobile app', bn: 'মোবাইল অ্যাপ' }, industry: { en: 'Rentals', bn: 'বাসা ভাড়া' }, filter: ['app'],
    tags: ['React Native', 'Expo', 'Maps'],
    line: { en: 'Rental app for Dhaka: flats, rooms and mess seats by area or map distance.', bn: 'ঢাকার ভাড়ার অ্যাপ: এলাকা বা ম্যাপের দূরত্ব ধরে ফ্ল্যাট, রুম আর মেস সিট।' },
    problem: { en: 'Bachelors and students in Dhaka hunt for flats, single rooms and mess seats through scattered Facebook posts and brokers.', bn: 'ঢাকার ব্যাচেলর আর শিক্ষার্থীরা ছড়ানো-ছিটানো ফেসবুক পোস্ট আর দালালের মাধ্যমে ফ্ল্যাট, সিঙ্গেল রুম আর মেস সিট খোঁজেন।' },
    built: { en: 'A rental-listing app where people search by area or by distance on a map, and deal with owners directly.', bn: 'একটা ভাড়ার লিস্টিং অ্যাপ, যেখানে এলাকা বা ম্যাপে দূরত্ব ধরে খোঁজা যায়, আর মালিকের সাথে সরাসরি কথা বলা যায়।' },
    features: {
      en: ['Flats, single rooms and mess seats', 'Search by area or map distance', 'Direct contact with owners', 'Android, iOS and web from one codebase'],
      bn: ['ফ্ল্যাট, সিঙ্গেল রুম ও মেস সিট', 'এলাকা বা ম্যাপের দূরত্ব ধরে খোঁজা', 'মালিকের সাথে সরাসরি যোগাযোগ', 'একটা কোডবেস থেকে অ্যান্ড্রয়েড, আইওএস ও ওয়েব'],
    },
    tech: ['React Native', 'Expo'],
  },
  {
    slug: 'taskflow', name: 'TaskFlow', img: '/work/taskflow.webp', url: 'https://taskflow-eosin-six.vercel.app/', code: 'https://github.com/whiteSoulX/taskflow',
    kind: { en: 'Full-stack web app', bn: 'ফুল-স্ট্যাক ওয়েব অ্যাপ' }, industry: { en: 'Productivity', bn: 'প্রোডাক্টিভিটি' }, filter: ['web'],
    tags: ['Next.js', 'Django REST', 'JWT'],
    line: { en: 'Task manager with Kanban and grid views, secure login and a REST API.', bn: 'কানবান ও গ্রিড ভিউ, নিরাপদ লগইন আর REST API সহ টাস্ক ম্যানেজার।' },
    problem: { en: 'Teams need one place to see what is due, what is overdue and who is doing what.', bn: 'টিমের এক জায়গায় দেখা দরকার কী জমা দিতে হবে, কী দেরি হয়ে গেছে আর কে কী করছে।' },
    built: { en: 'A full-stack task manager: a Next.js front end on a Django REST API, with sign-in, a drag-and-drop Kanban board and deadline alerts.', bn: 'একটা ফুল-স্ট্যাক টাস্ক ম্যানেজার: Django REST API-র ওপর Next.js ফ্রন্টএন্ড, লগইন, ড্র্যাগ-অ্যান্ড-ড্রপ কানবান বোর্ড আর ডেডলাইন অ্যালার্টসহ।' },
    features: {
      en: ['Drag-and-drop Kanban board and grid view', 'Alerts for overdue and due-soon tasks', 'Search, filters and sorting', 'Sign-in with automatic token refresh'],
      bn: ['ড্র্যাগ-অ্যান্ড-ড্রপ কানবান বোর্ড ও গ্রিড ভিউ', 'দেরি হওয়া ও শিগগির জমার কাজের অ্যালার্ট', 'সার্চ, ফিল্টার ও সাজানো', 'অটোমেটিক টোকেন রিফ্রেশসহ লগইন'],
    },
    tech: ['Next.js 14', 'Tailwind CSS', 'Django 5', 'Django REST Framework', 'JWT', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'forge-gym', name: 'Forge GYM', img: '/work/forgegym.webp', url: 'https://forge-gym-phi.vercel.app/', code: 'https://github.com/whiteSoulX/Forge-GYM',
    kind: { en: 'Website', bn: 'ওয়েবসাইট' }, industry: { en: 'Gym & fitness', bn: 'জিম ও ফিটনেস' }, filter: ['web'],
    tags: ['Website', 'Memberships', 'Schedules'],
    line: { en: 'Gym site with branches, membership plans and weekly class schedules.', bn: 'শাখা, মেম্বারশিপ প্ল্যান আর সাপ্তাহিক ক্লাসের সময়সূচিসহ জিমের সাইট।' },
    problem: { en: 'A gym with several branches needs members to find the right branch, plan and class without calling the front desk.', bn: 'কয়েকটা শাখার জিমে মেম্বাররা যেন ফ্রন্ট ডেস্কে ফোন না করেই সঠিক শাখা, প্ল্যান আর ক্লাস খুঁজে পান।' },
    built: { en: 'A multi-page gym website with branch pages, membership plans, weekly class schedules, a sign-in page and checkout.', bn: 'শাখার পেজ, মেম্বারশিপ প্ল্যান, সাপ্তাহিক ক্লাসের সময়সূচি, লগইন পেজ আর চেকআউটসহ একাধিক পেজের জিম ওয়েবসাইট।' },
    features: {
      en: ['Branch pages', 'Membership plans and checkout', 'Weekly class schedules', 'Member sign-in page'],
      bn: ['শাখার পেজ', 'মেম্বারশিপ প্ল্যান ও চেকআউট', 'সাপ্তাহিক ক্লাসের সময়সূচি', 'মেম্বার লগইন পেজ'],
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    slug: 'redline-auto', name: 'Redline Auto', img: '/work/redline.webp', url: 'https://redline-auto-react.vercel.app/', code: 'https://github.com/whiteSoulX/redline-auto-react',
    kind: { en: 'Website', bn: 'ওয়েবসাইট' }, industry: { en: 'Auto repair', bn: 'গাড়ি মেরামত' }, filter: ['web'],
    tags: ['React', 'Booking', 'Multi-language'],
    line: { en: 'Auto-repair shop with appointment booking, service catalog and language switch.', bn: 'অ্যাপয়েন্টমেন্ট বুকিং, সার্ভিস তালিকা আর ভাষা বদলের সুবিধাসহ গাড়ি মেরামতের দোকান।' },
    problem: { en: 'A repair shop loses customers who can’t see the services and prices or book a time online.', bn: 'সার্ভিস আর দাম দেখতে না পেলে বা অনলাইনে সময় বুক করতে না পারলে মেরামতের দোকান কাস্টমার হারায়।' },
    built: { en: 'A one-page React site with a service catalog, a three-step “how it works”, reviews and a booking form, in more than one language.', bn: 'সার্ভিস তালিকা, তিন ধাপের “কীভাবে কাজ করে”, রিভিউ আর বুকিং ফর্মসহ এক পেজের React সাইট, একাধিক ভাষায়।' },
    features: {
      en: ['Service catalog', 'Appointment booking form', 'Language switch', 'Animated gauge in the hero'],
      bn: ['সার্ভিসের তালিকা', 'অ্যাপয়েন্টমেন্ট বুকিং ফর্ম', 'ভাষা বদলের সুবিধা', 'হিরোতে অ্যানিমেটেড গেজ'],
    },
    tech: ['React 18', 'Vite', 'CSS'],
  },
  {
    slug: 'syncflow-ai', name: 'SyncFlow AI', img: '/work/syncflow.webp', url: 'https://syncflow-ai.vercel.app/', code: 'https://github.com/whiteSoulX/syncflow-ai',
    kind: { en: 'Product website', bn: 'প্রোডাক্ট ওয়েবসাইট' }, industry: { en: 'SaaS & developer tools', bn: 'SaaS ও ডেভেলপার টুল' }, filter: ['web', 'ai'],
    tags: ['TypeScript', 'SaaS', 'AI agents'],
    line: { en: 'Site for an AI platform that turns multi-step tasks into plain-language commands.', bn: 'একটি এআই প্ল্যাটফর্মের সাইট, যা অনেক ধাপের কাজকে সাধারণ ভাষার কমান্ডে বদলায়।' },
    problem: { en: 'A technical AI product has to explain itself to developers and founders in a few seconds, and collect early sign-ups.', bn: 'একটা টেকনিক্যাল এআই প্রোডাক্টকে কয়েক সেকেন্ডে ডেভেলপার আর ফাউন্ডারদের কাছে নিজেকে বোঝাতে হয়, আর আগাম সাইন-আপ নিতে হয়।' },
    built: { en: 'A marketing site with features, how it works, three pricing tiers, an FAQ and a waitlist sign-up.', bn: 'ফিচার, কীভাবে কাজ করে, তিন ধাপের প্রাইসিং, প্রশ্নোত্তর আর ওয়েটলিস্ট সাইন-আপসহ একটা মার্কেটিং সাইট।' },
    features: {
      en: ['Feature and how-it-works sections', 'Three pricing tiers', 'FAQ', 'Waitlist sign-up'],
      bn: ['ফিচার ও কীভাবে কাজ করে', 'তিন ধাপের প্রাইসিং', 'প্রশ্নোত্তর', 'ওয়েটলিস্ট সাইন-আপ'],
    },
    tech: ['TypeScript', 'React'],
  },
  {
    slug: 'blockexdse', name: 'BlockExDSE', img: '/work/blockexdse.webp', url: 'https://blockexdse.onrender.com', code: 'https://github.com/whiteSoulX/BlockExDSE-',
    kind: { en: 'Research prototype (ULAB capstone)', bn: 'গবেষণা প্রোটোটাইপ (ULAB ক্যাপস্টোন)' }, industry: { en: 'Fintech & stock trading', bn: 'ফিনটেক ও শেয়ার ট্রেডিং' }, filter: ['chain'],
    tags: ['Solidity', 'Edge computing', 'FastAPI'],
    line: { en: 'Blockchain stock-exchange settlement where four edge validators check every order before it reaches the chain.', bn: 'ব্লকচেইনে শেয়ার লেনদেনের নিষ্পত্তি, যেখানে প্রতিটা অর্ডার চেইনে যাওয়ার আগে চারটা এজ ভ্যালিডেটর যাচাই করে।' },
    problem: { en: 'Putting stock trades on a blockchain is slow and lets rule-breaking orders through unless something checks them first, and checking every order with every validator wastes computing power.', bn: 'শেয়ার লেনদেন ব্লকচেইনে রাখা ধীর, আর আগে কেউ যাচাই না করলে নিয়মভঙ্গকারী অর্ডারও ঢুকে পড়ে; আবার প্রতিটা অর্ডার সব ভ্যালিডেটর দিয়ে যাচাই করলে কম্পিউটিং শক্তি নষ্ট হয়।' },
    built: { en: 'Each order is signed on the investor’s phone, checked by edge validators, and verified again by the settlement contract. The contract scores each order’s risk and asks for three signatures on routine orders and all four on risky ones.', bn: 'প্রতিটা অর্ডার বিনিয়োগকারীর ফোনে সাইন হয়, এজ ভ্যালিডেটররা যাচাই করে, তারপর সেটেলমেন্ট কন্ট্র্যাক্ট আবার যাচাই করে। কন্ট্র্যাক্ট প্রতিটা অর্ডারের ঝুঁকি মাপে, সাধারণ অর্ডারে তিনটা আর ঝুঁকিপূর্ণ অর্ডারে চারটা সই চায়।' },
    features: {
      en: ['Orders signed on the investor’s phone', 'Four edge validators that apply exchange rules', 'Risk-adaptive number of signatures', 'Trade records anchored on-chain, with an audit tool'],
      bn: ['বিনিয়োগকারীর ফোনে অর্ডার সাইন', 'এক্সচেঞ্জের নিয়ম মানা চারটা এজ ভ্যালিডেটর', 'ঝুঁকি অনুযায়ী সইয়ের সংখ্যা', 'চেইনে ট্রেড রেকর্ড, অডিট টুলসহ'],
    },
    results: [
      { value: '0', label: { en: 'rule-breaking orders reached the ledger with edge checks on (10.3 per 100 without)', bn: 'এজ চেক থাকায় একটাও নিয়মভঙ্গকারী অর্ডার লেজারে যায়নি (না থাকলে ১০০-তে ১০.৩)' } },
      { value: '28%', label: { en: 'less validator CPU than always asking all four validators', bn: 'সবসময় চারটা ভ্যালিডেটর চাওয়ার চেয়ে ২৮% কম সিপিইউ' } },
      { value: '82%', label: { en: 'of valid orders still flowed with one validator faulty', bn: 'একটা ভ্যালিডেটর নষ্ট থাকলেও ৮২% বৈধ অর্ডার চলেছে' } },
    ],
    resultsNote: { en: 'From the project’s reference benchmark: 100 orders per run, 3 runs.', bn: 'প্রজেক্টের রেফারেন্স বেঞ্চমার্ক থেকে: প্রতি রানে ১০০টা অর্ডার, ৩টা রান।' },
    tech: ['Solidity 0.8', 'Hardhat', 'Python', 'FastAPI', 'Node.js', 'Docker'],
  },
];

export const projectFilters = [
  ['all', { en: 'All', bn: 'সব' }],
  ['web', { en: 'Websites & web apps', bn: 'ওয়েবসাইট ও ওয়েব অ্যাপ' }],
  ['app', { en: 'Mobile & installable apps', bn: 'মোবাইল ও ইনস্টলযোগ্য অ্যাপ' }],
  ['ai', { en: 'AI', bn: 'এআই' }],
  ['chain', { en: 'Blockchain', bn: 'ব্লকচেইন' }],
];

/** Businesses we have built demos, sites or apps for, with where to see it. */
export const industries = [
  { icon: 'i-box', name: { en: 'Restaurants & cafés', bn: 'রেস্টুরেন্ট ও ক্যাফে' }, href: '/work/after-noon/' },
  { icon: 'i-cal', name: { en: 'Clinics & dental', bn: 'ক্লিনিক ও ডেন্টাল' }, href: '/work/brightsmile/' },
  { icon: 'i-layers', name: { en: 'Law chambers', bn: 'ল চেম্বার' }, href: '/ai-assistant/?for=lawyer#build' },
  { icon: 'i-chat', name: { en: 'Online shops & F-commerce', bn: 'অনলাইন শপ ও এফ-কমার্স' }, href: '/ai-assistant/?for=clothing#build' },
  { icon: 'i-star', name: { en: 'Salons & spas', bn: 'সেলুন ও স্পা' }, href: '/work/luxebook/' },
  { icon: 'i-users', name: { en: 'Gyms & fitness', bn: 'জিম ও ফিটনেস' }, href: '/work/forge-gym/' },
  { icon: 'i-pin', name: { en: 'Real estate & rentals', bn: 'রিয়েল এস্টেট ও ভাড়া' }, href: '/work/dhakaflatfinder/' },
  { icon: 'i-cal', name: { en: 'Auto repair', bn: 'গাড়ি মেরামত' }, href: '/work/redline-auto/' },
  { icon: 'i-read', name: { en: 'Coaching & education', bn: 'কোচিং ও শিক্ষা' }, href: '/ai-assistant/?for=coaching#build' },
  { icon: 'i-chain', name: { en: 'Fintech & trading', bn: 'ফিনটেক ও ট্রেডিং' }, href: '/work/blockexdse/' },
  { icon: 'i-code', name: { en: 'SaaS & startups', bn: 'SaaS ও স্টার্টআপ' }, href: '/work/syncflow-ai/' },
  { icon: 'i-chip', name: { en: 'Smart homes & IoT', bn: 'স্মার্ট হোম ও আইওটি' }, href: '/services/#iot' },
];

/** Tools we work with, grouped. */
export const stack = [
  [{ en: 'Frontend', bn: 'ফ্রন্টএন্ড' }, ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'TypeScript']],
  [{ en: 'Backend & data', bn: 'ব্যাকএন্ড ও ডেটা' }, ['Node.js', 'Python', 'Django REST', 'FastAPI', 'PostgreSQL']],
  [{ en: 'Mobile', bn: 'মোবাইল' }, ['React Native', 'Expo', 'PWA']],
  [{ en: 'AI', bn: 'এআই' }, ['Claude API', 'OpenAI API', 'Gemini API', 'scikit-learn']],
  [{ en: 'Blockchain', bn: 'ব্লকচেইন' }, ['Solidity', 'Hardhat', 'Ethereum testnets']],
  [{ en: 'Cloud & DevOps', bn: 'ক্লাউড ও ডেভঅপস' }, ['Docker', 'GitHub Actions', 'Vercel', 'Render', 'Linux']],
  [{ en: 'IoT', bn: 'আইওটি' }, ['ESP32', 'Arduino', 'MQTT']],
  [{ en: 'Sites & stores', bn: 'সাইট ও স্টোর' }, ['WordPress', 'Shopify', 'WooCommerce']],
];
