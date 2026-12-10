/**
 * Everything Teria says out loud, in English and Bangla.
 * Shared by the browser (captions, built-in voices) and /api/tts (natural
 * voices), which only ever speaks these exact lines.
 * In Bangla lines the brand is written “টেকটেরিয়া” so it is pronounced right.
 */
export const VOICE_TYPES = {
  clothing: { en: 'clothing page', bn: 'পোশাকের পেজ' },
  restaurant: { en: 'restaurant', bn: 'রেস্টুরেন্ট' },
  clinic: { en: 'clinic', bn: 'ক্লিনিক' },
  coaching: { en: 'coaching center', bn: 'কোচিং সেন্টার' },
  gym: { en: 'gym', bn: 'জিম' },
  salon: { en: 'salon', bn: 'পার্লার' },
  dental: { en: 'dental practice', bn: 'ডেন্টাল ক্লিনিক' },
  store: { en: 'online store', bn: 'অনলাইন শপ' },
};

const base = {
  en: {
    hello_morning: 'Good morning!',
    hello_afternoon: 'Good afternoon!',
    hello_evening: 'Good evening!',
    hello_night: "Hello, night owl! Your customers are awake too.",
    intro: "I'm Teria, TechTeria's AI assistant. I reply to your customers in seconds, day or night, in Bangla and English, and I save every order for you.",
    ask: "Tell me what you sell, and I'll show you, live, right on this page.",
    notheard: "Sorry, I didn't catch that. Just tap your business below.",
    done: "That's it. Price answered, order taken, details saved, while you sleep. Want me on your page? Tap the green button. The demo is free.",
  },
  bn: {
    hello_morning: 'শুভ সকাল!',
    hello_afternoon: 'শুভ দুপুর!',
    hello_evening: 'শুভ সন্ধ্যা!',
    hello_night: 'এত রাতেও জেগে আছেন! আপনার কাস্টমাররাও জেগে আছে।',
    intro: 'আমি টেরিয়া, টেকটেরিয়ার এআই অ্যাসিস্ট্যান্ট। দিন হোক বা রাত, কয়েক সেকেন্ডে আপনার কাস্টমারদের উত্তর দিই, বাংলা আর ইংরেজিতে, আর প্রতিটা অর্ডার আপনার জন্য রেখে দিই।',
    ask: 'আপনি কী বিক্রি করেন বলুন, আমি এই পেজেই এখনই করে দেখাচ্ছি।',
    notheard: 'দুঃখিত, ঠিক বুঝতে পারিনি। নিচে আপনার ব্যবসাটা বেছে নিন।',
    done: 'এই তো! দাম জানানো, অর্ডার নেওয়া, তথ্য সেভ করা, আপনি ঘুমিয়ে থাকলেও। আপনার পেজে আমাকে চান? সবুজ বাটনে চাপুন, ডেমো একদম ফ্রি।',
  },
};

for (const [k, v] of Object.entries(VOICE_TYPES)) {
  base.en[`watch_${k}`] = `Perfect. Imagine it's 2 AM, and a customer messages your ${v.en}. Watch how I handle it.`;
  base.bn[`watch_${k}`] = `দারুণ! ধরুন রাত ২টা, আপনার ${v.bn}-এ একজন কাস্টমার মেসেজ দিল। দেখুন আমি কীভাবে সামলাই।`;
}

export const LINES = base;
export const LINE_VERSION = '1';

/** Words a visitor might say for each business, in English, Banglish and Bangla. */
export const TYPE_WORDS = {
  clothing: /(cloth|fashion|dress|kurti|saree|sari|shari|three.?piece|panjabi|boutique|garment|jama|kapor|পোশাক|জামা|কাপড়|শাড়ি|থ্রি.?পিস|পাঞ্জাবি|বুটিক|ফ্যাশন|ড্রেস)/i,
  restaurant: /(restaurant|restora|food|cafe|café|kitchen|biryani|kacchi|burger|pizza|cake|bakery|khabar|খাবার|রেস্টুরেন্ট|রেস্তোরাঁ|ক্যাফে|বিরিয়ানি|কাচ্চি|কিচেন|বেকারি|কেক)/i,
  clinic: /(clinic|diagnostic|hospital|doctor|medical|pharmacy|test|ক্লিনিক|ডায়াগনস্টিক|হাসপাতাল|ডাক্তার|মেডিকেল|ফার্মেসি)/i,
  coaching: /(coaching|tuition|tutor|school|academy|batch|class|course|কোচিং|টিউশন|স্কুল|একাডেমি|ব্যাচ|কোর্স|পড়াই)/i,
  gym: /(gym|fitness|workout|yoga|জিম|ফিটনেস|ইয়োগা)/i,
  salon: /(salon|parlou?r|beauty|makeup|spa|hair|পার্লার|সেলুন|বিউটি|মেকআপ|স্পা)/i,
  dental: /(dental|dentist|teeth|tooth|ডেন্টাল|দাঁত)/i,
  store: /(store|shop|e-?commerce|online|gadget|electronic|phone|cosmetic|grocery|দোকান|শপ|অনলাইন|গ্যাজেট|ইলেকট্রনিক|কসমেটিক|মুদি)/i,
};

export function typeFromSpeech(text = '') {
  const order = ['dental', 'clinic', 'restaurant', 'clothing', 'coaching', 'gym', 'salon', 'store'];
  return order.find((k) => TYPE_WORDS[k].test(text)) || null;
}
