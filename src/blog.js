/**
 * Guides shown in the Blog section. Each post opens in a reader on this page
 * and has its own link: techteria.vercel.app/#post-<id>
 *
 * Body blocks: { p }, { h }, { ol: [...] }, { ul: [...] } and
 * { qa: [[question, why it matters], ...] }. Text can hold simple <a> links.
 * To add a post, copy one below and give it a new id.
 */
export const posts = [
  {
    id: 'which',
    tag: { en: 'Guide', bn: 'গাইড' },
    minutes: 3,
    title: {
      en: 'Chatbot, voice agent or automation: which does your business need?',
      bn: 'চ্যাটবট, ভয়েস এজেন্ট না অটোমেশন: আপনার ব্যবসার কোনটা দরকার?',
    },
    summary: {
      en: 'All three save you time, but they do different jobs. A simple way to pick where to start.',
      bn: 'তিনটাই সময় বাঁচায়, কিন্তু কাজ আলাদা। কোনটা দিয়ে শুরু করবেন, সহজে বোঝার উপায়।',
    },
    body: {
      en: [
        { p: 'All three save you time, but they do different jobs. Here is a quick way to tell them apart.' },
        { h: 'Chatbot: answers messages' },
        { p: 'It replies on your Facebook page, WhatsApp or website in seconds, in Bangla or English. It answers prices and delivery charges, takes orders and saves each customer’s name, phone and address. Pick this if most customers message you.' },
        { h: 'Voice agent: answers phone calls' },
        { p: 'It picks up calls, answers common questions out loud and books appointments, even when your line is busy or it’s after hours. Pick this if customers call more than they text, as they often do with clinics, law chambers and restaurants.' },
        { h: 'Automation: connects your tools' },
        { p: 'It moves information between apps so nobody has to copy it by hand: a new order goes to your Google Sheet, a confirmation goes out on WhatsApp, and your team gets a reminder. It works in the background and pairs well with either of the above.' },
        { h: 'Still not sure?' },
        { p: 'Look at where last week’s customer questions came from. If most were messages, start with a chatbot. If most were calls, start with a voice agent. Add automation when copying details by hand starts eating your evenings.' },
      ],
      bn: [
        { p: 'তিনটাই আপনার সময় বাঁচায়, কিন্তু কাজ আলাদা। সহজে পার্থক্যটা বুঝে নিন।' },
        { h: 'চ্যাটবট: মেসেজের উত্তর দেয়' },
        { p: 'আপনার ফেসবুক পেজ, হোয়াটসঅ্যাপ বা ওয়েবসাইটে কয়েক সেকেন্ডে বাংলা বা ইংরেজিতে উত্তর দেয়। দাম, ডেলিভারি চার্জ জানায়, অর্ডার নেয়, আর প্রত্যেক কাস্টমারের নাম, ফোন ও ঠিকানা সেভ করে। বেশিরভাগ কাস্টমার মেসেজ করলে এটা বেছে নিন।' },
        { h: 'ভয়েস এজেন্ট: ফোন কল ধরে' },
        { p: 'কল ধরে, সাধারণ প্রশ্নের উত্তর মুখে দেয় আর অ্যাপয়েন্টমেন্ট বুক করে, লাইন ব্যস্ত থাকলে বা অফিস বন্ধ থাকলেও। কাস্টমাররা মেসেজের চেয়ে বেশি ফোন করলে এটা বেছে নিন, যেমন ক্লিনিক, ল চেম্বার আর রেস্টুরেন্টে প্রায়ই হয়।' },
        { h: 'অটোমেশন: আপনার টুলগুলো জুড়ে দেয়' },
        { p: 'এক অ্যাপ থেকে আরেক অ্যাপে তথ্য পাঠায়, যাতে কাউকে হাতে কপি করতে না হয়: নতুন অর্ডার গুগল শিটে যায়, হোয়াটসঅ্যাপে কনফার্মেশন যায়, আর টিম রিমাইন্ডার পায়। পেছনে চুপচাপ কাজ করে, আর ওপরের যেকোনোটার সাথে ভালো মেলে।' },
        { h: 'এখনো নিশ্চিত না?' },
        { p: 'গত সপ্তাহে কাস্টমারদের প্রশ্ন কোথা থেকে এসেছে দেখুন। বেশিরভাগ মেসেজ হলে চ্যাটবট দিয়ে শুরু করুন। বেশিরভাগ কল হলে ভয়েস এজেন্ট। হাতে তথ্য কপি করতে করতে সন্ধ্যা চলে গেলে অটোমেশন যোগ করুন।' },
      ],
    },
  },
  {
    id: 'night-orders',
    tag: { en: 'How it works', bn: 'কীভাবে কাজ করে' },
    minutes: 2,
    title: {
      en: 'How a Facebook page bot takes orders while you sleep',
      bn: 'আপনি ঘুমালেও ফেসবুক পেজের বট কীভাবে অর্ডার নেয়',
    },
    summary: {
      en: 'What happens between a 2 AM “price koto?” and a confirmed order in the morning.',
      bn: 'রাত ২টার “প্রাইস কত?” থেকে সকালের কনফার্মড অর্ডার পর্যন্ত কী হয়।',
    },
    body: {
      en: [
        { p: 'Many small pages lose orders at night. A customer asks “price koto?”, nobody answers, and by morning they’ve bought somewhere else. An auto-reply assistant closes that gap. Here is what happens, step by step.' },
        { ol: [
          'A customer messages your page at 2 AM.',
          'The assistant answers the price, size and delivery charge from your own price list.',
          'If they want to order, it asks for their name, phone and address and reads the order back.',
          'The order lands in your Messenger, email or Google Sheet.',
          'In the morning you confirm it and send the parcel.',
        ] },
        { h: 'What it needs from you' },
        { p: 'Your price list (a photo is enough), delivery charges, opening hours and the questions customers ask most.' },
        { h: 'What it won’t do' },
        { p: 'It won’t invent prices or promise what you don’t sell. When it doesn’t know an answer, it tells the customer a person will reply soon and saves their details for you.' },
      ],
      bn: [
        { p: 'অনেক ছোট পেজ রাতে অর্ডার হারায়। কাস্টমার জিজ্ঞেস করে “প্রাইস কত?”, কেউ উত্তর দেয় না, আর সকালের মধ্যে সে অন্য জায়গা থেকে কিনে ফেলে। অটো-রিপ্লাই অ্যাসিস্ট্যান্ট এই ফাঁকটা বন্ধ করে। ধাপে ধাপে দেখুন কী হয়।' },
        { ol: [
          'রাত ২টায় একজন কাস্টমার আপনার পেজে মেসেজ দেন।',
          'অ্যাসিস্ট্যান্ট আপনার নিজের প্রাইস লিস্ট থেকে দাম, সাইজ আর ডেলিভারি চার্জ জানায়।',
          'অর্ডার করতে চাইলে নাম, ফোন আর ঠিকানা নেয়, তারপর অর্ডারটা মিলিয়ে শোনায়।',
          'অর্ডারটা আপনার মেসেঞ্জার, ইমেইল বা গুগল শিটে চলে যায়।',
          'সকালে আপনি কনফার্ম করে পার্সেল পাঠান।',
        ] },
        { h: 'আপনার কাছ থেকে যা লাগে' },
        { p: 'আপনার প্রাইস লিস্ট (একটা ছবিই যথেষ্ট), ডেলিভারি চার্জ, খোলার সময় আর কাস্টমাররা সবচেয়ে বেশি যা জিজ্ঞেস করেন।' },
        { h: 'যা করবে না' },
        { p: 'নিজে থেকে দাম বানাবে না, আপনি যা বিক্রি করেন না তার প্রতিশ্রুতিও দেবে না। উত্তর না জানলে কাস্টমারকে বলবে একজন মানুষ শিগগিরই উত্তর দেবেন, আর তার তথ্য আপনার জন্য রেখে দেবে।' },
      ],
    },
  },
  {
    id: 'hire-checklist',
    tag: { en: 'Checklist', bn: 'চেকলিস্ট' },
    minutes: 3,
    title: {
      en: '7 questions to ask before you hire a chatbot agency',
      bn: 'চ্যাটবট এজেন্সি নেওয়ার আগে যে ৭টা প্রশ্ন করবেন',
    },
    summary: {
      en: 'Ask any agency, including us. A good one answers all seven in writing.',
      bn: 'যেকোনো এজেন্সিকে জিজ্ঞেস করুন, আমাদেরও। ভালো এজেন্সি সাতটারই লিখিত উত্তর দেবে।',
    },
    body: {
      en: [
        { p: 'Ask these before you pay anyone, including us.' },
        { qa: [
          ['Can I see a demo for my own business before paying?', 'A demo built on your prices shows whether it really understands your customers.'],
          ['Does it understand Bangla, English and Banglish?', 'Customers write “price koto?”, not textbook Bangla.'],
          ['Who owns the customer data, and where is it kept?', 'The names and numbers it collects should be yours, in your inbox or your sheet.'],
          ['Do you need my Facebook password?', 'You shouldn’t have to share it. Page access can be given from your Meta settings and removed any time.'],
          ['What happens when the bot doesn’t know an answer?', 'It should hand over to a person, not make something up.'],
          ['How do I change prices later, and does that cost extra?', 'Prices change. Updating them should be quick and clear.'],
          ['Is there a monthly fee, and what does it cover?', 'Know the full cost for a year, not just the setup.'],
        ] },
        { p: 'Our answers to all seven are on this page, in <a href="#faq">the FAQ</a> and <a href="#about">our promises</a>.' },
      ],
      bn: [
        { p: 'কাউকে টাকা দেওয়ার আগে এগুলো জিজ্ঞেস করুন, আমাদেরও।' },
        { qa: [
          ['টাকা দেওয়ার আগে নিজের ব্যবসার জন্য ডেমো দেখতে পারব?', 'আপনার দাম দিয়ে বানানো ডেমো দেখায় এটা আসলেই আপনার কাস্টমারদের বোঝে কি না।'],
          ['বাংলা, ইংরেজি আর বাংলিশ বোঝে?', 'কাস্টমাররা “প্রাইস কত?” লেখেন, বইয়ের বাংলা না।'],
          ['কাস্টমারের তথ্যের মালিক কে, আর কোথায় থাকে?', 'যে নাম আর নম্বর এটা সংগ্রহ করে, তা আপনার হওয়া উচিত, আপনার ইনবক্স বা শিটে।'],
          ['আমার ফেসবুক পাসওয়ার্ড লাগবে?', 'দেওয়ার দরকার নেই। মেটা সেটিংস থেকে পেজ অ্যাক্সেস দেওয়া যায়, যখন খুশি সরিয়েও নেওয়া যায়।'],
          ['বট উত্তর না জানলে কী হয়?', 'মানুষের কাছে পাঠানো উচিত, বানিয়ে কিছু বলা নয়।'],
          ['পরে দাম বদলাব কীভাবে, এতে কি বাড়তি খরচ?', 'দাম বদলায়। আপডেট করা দ্রুত আর পরিষ্কার হওয়া উচিত।'],
          ['মাসিক ফি আছে? থাকলে কীসের জন্য?', 'শুধু সেটআপ না, পুরো এক বছরের খরচ জেনে নিন।'],
        ] },
        { p: 'সাতটারই আমাদের উত্তর এই পেজেই আছে, <a href="#faq">প্রশ্নোত্তর</a> আর <a href="#about">আমাদের প্রতিশ্রুতিতে</a>।' },
      ],
    },
  },
];
