/**
 * A small rule-based assistant used by the demo builder (and as the
 * offline fallback for Teria). It answers from the facts the visitor typed,
 * in the style they write: Bangla script, Banglish, or English. It never
 * invents a price: unknown questions are handed to "the owner".
 */
import { h } from './core.js';

const BN_RE = /[ঀ-৿]/;
const BANGLISH_RE = /\b(koto|dam|daam|ache|achhe|ase|nai|nei|nibo|kinbo|korbo|korte|korben|chai|chacchi|lagbe|kothay|kothai|kokhon|khola|apnara|apnar|apni|amra|ami|amar|vai|bhai|apu|kivabe|kemne|kemon|hobe|deliveri|taka|tk|dhonnobad|ki|na|ji|hae|hya|din|den|diben|dibo|bolen|bolben|ekta|koyta|plz|pls|thikana)\b/i;

export function styleOf(text) {
  if (BN_RE.test(text)) return 'bn';
  if (BANGLISH_RE.test(text)) return 'bl';
  return 'en';
}

const INTENTS = [
  ['thanks', /(thanks|thank you|thx|dhonnobad|ধন্যবাদ)/i],
  ['greet', /^(hi|hello|hey|salam|assalam|aslm|hlw|হাই|হ্যালো|সালাম|আসসালাম)/i],
  ['order', /(order|kinbo|nibo|nite chai|buy|book|confirm|seat|appointment|reserve|reservation|অর্ডার|নিব|কিনব|নিতে চাই|বুক|সিট)/i],
  ['delivery', /(deliver|courier|shipping|charge|ডেলিভারি|কুরিয়ার|চার্জ)/i],
  ['price', /(price|prise|dam|daam|koto|rate|cost|how much|fee|fees|menu|list|দাম|কত|প্রাইস|ফি|মেনু)/i],
  ['size', /(size|\bxl\b|xxl|stock|available|ache\??$|সাইজ|স্টক|আছে)/i],
  ['hours', /(open|close|timing|time|khola|kokhon|hours|সময়|খোলা|কখন)/i],
  ['where', /(where|address|location|kothay|kothai|branch|ঠিকানা|কোথায়)/i],
  ['pay', /(bkash|nagad|payment|pay|cod|cash|বিকাশ|নগদ|পেমেন্ট)/i],
];

const BOOKING_TYPES = new Set(['clinic', 'coaching', 'gym', 'salon', 'dental', 'lawyer', 'cafe', 'buffet']);

const T = {
  hello: {
    en: (b) => `Hi! Welcome to ${b.name}. Ask me about prices${b.delivery ? ', delivery' : ''} or ${b.booking ? 'booking' : 'ordering'}.`,
    bl: (b) => `Assalamu alaikum! ${b.name}-e shagotom. Dam${b.delivery ? ', delivery' : ''} ba ${b.booking ? 'booking' : 'order'} niye jiggesh korun.`,
    bn: (b) => `আসসালামু আলাইকুম! ${b.name}-এ স্বাগতম। দাম${b.delivery ? ', ডেলিভারি' : ''} বা ${b.booking ? 'বুকিং' : 'অর্ডার'} নিয়ে জিজ্ঞেস করুন।`,
  },
  priceList: {
    en: (b, list) => `Here are our prices: ${list}. ${b.booking ? 'Want to book?' : 'Want to order?'} Just say “${b.booking ? 'book' : 'order'}”.`,
    bl: (b, list) => `Amader dam: ${list}. ${b.booking ? 'Booking' : 'Order'} korte chaile “${b.booking ? 'book' : 'order'}” likhun 🙂`,
    bn: (b, list) => `আমাদের দাম: ${list}। ${b.booking ? 'বুক' : 'অর্ডার'} করতে চাইলে “${b.booking ? 'বুক' : 'অর্ডার'}” লিখুন 🙂`,
  },
  priceOne: {
    en: (b, it) => `${it.name} is ${it.price}. ${b.booking ? 'Shall I book it for you?' : 'Shall I take your order?'}`,
    bl: (b, it) => `${it.name} ${it.price}. ${b.booking ? 'Book kore dibo?' : 'Order nibo?'}`,
    bn: (b, it) => `${it.name} ${it.price}। ${b.booking ? 'বুক করে দেব?' : 'অর্ডার নেব?'}`,
  },
  noPrices: {
    en: () => `The owner will send you the latest prices shortly. Can I have your name and phone so they can reach you?`,
    bl: () => `Owner shiggiri latest dam pathiye dibe. Apnar naam ar phone ta diben?`,
    bn: () => `মালিক শিগগিরই সর্বশেষ দাম পাঠিয়ে দেবেন। আপনার নাম আর ফোন নম্বরটা দেবেন?`,
  },
  delivery: {
    en: (b) => (b.delivery ? `Delivery charge is ৳${b.delivery}. Send your address with the order and we'll confirm the time.` : `We'll confirm the delivery charge for your area. What's your address?`),
    bl: (b) => (b.delivery ? `Delivery charge ৳${b.delivery}. Order er shathe address din, shomoy confirm kore dibo.` : `Apnar area-r delivery charge confirm kore janabo. Address ta din?`),
    bn: (b) => (b.delivery ? `ডেলিভারি চার্জ ৳${b.delivery}। অর্ডারের সাথে ঠিকানা দিন, সময় নিশ্চিত করে জানাব।` : `আপনার এলাকার ডেলিভারি চার্জ নিশ্চিত করে জানাব। ঠিকানাটা দেবেন?`),
  },
  size: {
    en: (b) => `Tell me the ${b.type === 'clothing' ? 'item and size' : 'item'} you want and I'll add it to your order.`,
    bl: (b) => `Kon ${b.type === 'clothing' ? 'item ar size' : 'item'} lagbe bolun, order e add kore dicchi.`,
    bn: (b) => `কোন ${b.type === 'clothing' ? 'পণ্য আর সাইজ' : 'পণ্য'} লাগবে বলুন, অর্ডারে যোগ করে দিচ্ছি।`,
  },
  hours: {
    en: (b) => (b.hours ? `We're open ${b.hours}.` : `The owner will confirm our hours shortly.`),
    bl: (b) => (b.hours ? `Amra khola ${b.hours}.` : `Owner shiggiri shomoy janiye dibe.`),
    bn: (b) => (b.hours ? `আমরা খোলা থাকি ${b.hours}।` : `মালিক শিগগিরই সময় জানিয়ে দেবেন।`),
  },
  where: {
    en: (b) => (b.where ? `We're at ${b.where}.` : `The owner will share the address shortly.`),
    bl: (b) => (b.where ? `Amader thikana: ${b.where}.` : `Owner shiggiri thikana pathiye dibe.`),
    bn: (b) => (b.where ? `আমাদের ঠিকানা: ${b.where}।` : `মালিক শিগগিরই ঠিকানা পাঠিয়ে দেবেন।`),
  },
  pay: {
    en: () => `We'll share the payment options when we confirm your order.`,
    bl: () => `Order confirm korar shomoy payment er option janiye dibo.`,
    bn: () => `অর্ডার নিশ্চিত করার সময় পেমেন্টের উপায় জানিয়ে দেব।`,
  },
  askName: {
    en: (b) => `Great! ${b.booking ? 'To book' : 'To order'}, what's your name?`,
    bl: (b) => `Darun! ${b.booking ? 'Booking' : 'Order'} er jonno apnar naam ta bolben?`,
    bn: (b) => `দারুণ! ${b.booking ? 'বুকিংয়ের' : 'অর্ডারের'} জন্য আপনার নামটা বলবেন?`,
  },
  askPhone: {
    en: (_, n) => `Thanks, ${n}. Your phone number?`,
    bl: (_, n) => `Dhonnobad, ${n}. Phone number ta din?`,
    bn: (_, n) => `ধন্যবাদ, ${n}। ফোন নম্বরটা দিন?`,
  },
  badPhone: {
    en: () => `That number looks short. Please send an 11-digit mobile number, like 01712345678.`,
    bl: () => `Number ta choto mone hocche. 11 digit er mobile number din, jemon 01712345678.`,
    bn: () => `নম্বরটা ছোট মনে হচ্ছে। ১১ সংখ্যার মোবাইল নম্বর দিন, যেমন 01712345678।`,
  },
  askAddr: {
    en: (b) => (b.booking ? `What day and time suits you?` : `And your full delivery address?`),
    bl: (b) => (b.booking ? `Kon din ar kokhon ashte chan?` : `Ar delivery address ta?`),
    bn: (b) => (b.booking ? `কোন দিন আর কখন আসতে চান?` : `আর ডেলিভারির পুরো ঠিকানা?`),
  },
  done: {
    en: (b, n) => `${b.booking ? 'Booking' : 'Order'} noted, ${n}! The owner will confirm with you soon. 🙏`,
    bl: (b, n) => `${b.booking ? 'Booking' : 'Order'} note kore nilam, ${n}! Owner shiggiri confirm korbe. 🙏`,
    bn: (b, n) => `${b.booking ? 'বুকিং' : 'অর্ডার'} নোট করে নিলাম, ${n}! মালিক শিগগিরই নিশ্চিত করবেন। 🙏`,
  },
  thanks: {
    en: () => `You're welcome! Anything else?`,
    bl: () => `Apnake o dhonnobad! Ar kichu lagbe?`,
    bn: () => `আপনাকেও ধন্যবাদ! আর কিছু লাগবে?`,
  },
  unknown: {
    en: () => `Good question. I'll pass it to the owner, who will reply soon. Meanwhile, want the price list?`,
    bl: () => `Bhalo proshno. Owner ke janacchi, shiggiri uttor dibe. Totokkhon dam er list dekhben?`,
    bn: () => `ভালো প্রশ্ন। মালিককে জানাচ্ছি, শিগগিরই উত্তর দেবেন। ততক্ষণ দামের তালিকা দেখবেন?`,
  },
};

const money = (p) => {
  const n = Number(String(p).replace(/[^\d.]/g, ''));
  return n ? `৳${n.toLocaleString('en-IN')}` : String(p);
};

export function createBot(getProfile) {
  let flow = null; // { step, data }
  let style = 'bl';

  function profile() {
    const p = getProfile();
    return {
      ...p,
      name: p.name || 'our page',
      booking: BOOKING_TYPES.has(p.type),
      items: (p.items || []).filter((i) => i.name && i.price).map((i) => ({ name: i.name.trim(), price: money(i.price) })),
    };
  }
  const say = (key, ...args) => T[key][style](profile(), ...args);

  function reply(text) {
    const msg = String(text || '').trim();
    if (!msg) return { text: '' };
    const s = styleOf(msg);
    if (!flow || s === 'bn') style = s;
    const b = profile();

    if (flow) {
      if (flow.step === 'name') {
        flow.data.name = msg.replace(/^(ami|my name is|amar nam|আমি|আমার নাম)\s*/i, '').slice(0, 30);
        flow.step = 'phone';
        return { text: say('askPhone', flow.data.name) };
      }
      if (flow.step === 'phone') {
        const digits = msg.replace(/[^\d]/g, '').replace(/^880/, '0');
        if (digits.length < 10) return { text: say('badPhone') };
        flow.data.phone = digits.slice(0, 11);
        flow.step = 'addr';
        return { text: say('askAddr') };
      }
      if (flow.step === 'addr') {
        flow.data.addr = msg.slice(0, 60);
        const data = { ...flow.data, item: flow.data.item, booking: b.booking };
        flow = null;
        return { text: say('done', data.name), slip: data };
      }
    }

    const intent = (INTENTS.find(([, re]) => re.test(msg)) || ['unknown'])[0];
    const mentioned = b.items.find((i) => msg.toLowerCase().includes(i.name.toLowerCase().split(' ')[0]));

    switch (intent) {
      case 'greet':
        return { text: say('hello') };
      case 'thanks':
        return { text: say('thanks') };
      case 'order':
        flow = { step: 'name', data: { item: mentioned ? `${mentioned.name} · ${mentioned.price}` : '' } };
        return { text: say('askName') };
      case 'price':
        if (mentioned) return { text: say('priceOne', mentioned) };
        if (!b.items.length) return { text: say('noPrices') };
        return { text: say('priceList', b.items.map((i) => `${i.name} ${i.price}`).join(', ')) };
      case 'delivery':
        return { text: say('delivery') };
      case 'size':
        if (mentioned) return { text: say('priceOne', mentioned) };
        return { text: say('size') };
      case 'hours':
        return { text: say('hours') };
      case 'where':
        return { text: say('where') };
      case 'pay':
        return { text: say('pay') };
      default:
        if (mentioned) return { text: say('priceOne', mentioned) };
        return { text: say('unknown') };
    }
  }

  return { reply, reset: () => { flow = null; } };
}

/** Paper order slip — the same object the hero shows. */
export function renderSlip(d, labels) {
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const no = String(Math.floor(1000 + Math.random() * 8999));
  const rows = [
    [labels.time, time],
    [labels.name, d.name],
    [labels.phone, d.phone ? d.phone.replace(/(\d{5})\d+/, '$1xxxxxx') : ''],
    [d.booking ? labels.when : labels.addr, d.addr],
    d.item && [labels.item, d.item],
  ].filter(Boolean);
  return h('div', { class: 'slip slip-inline is-in' },
    h('div', { class: 'slip-paper' },
      h('div', { class: 'slip-head' }, h('span', {}, d.booking ? labels.bookingSlip : labels.orderSlip), h('span', {}, `#${no}`)),
      h('dl', {}, rows.flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
      h('span', { class: 'stamp' }, d.booking ? labels.stampBooking : labels.stamp)));
}
