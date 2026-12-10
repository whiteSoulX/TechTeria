/**
 * TechTeria site settings — the one file to edit.
 *
 * Everything a visitor sees that is a business fact (prices, links, slots,
 * add-ons, referral reward) lives here, so the page never says something
 * you have not decided. Items marked CHECK are suggestions: confirm or
 * change them before you publish.
 */
export const config = {
  brand: 'TechTeria',
  assistantName: 'Teria',
  founder: {
    name: 'Prisom Halder',
    portfolio: 'https://whitesoulx.github.io/Portfolio/',
    email: 'prisomhalder2025@gmail.com',
  },

  // Contact channels. WhatsApp number in international format, digits only.
  whatsapp: '8801601031910',
  messenger: 'https://m.me/61596403485154',
  instagramDm: 'https://ig.me/m/techteria.ai',
  facebookPage: 'https://www.facebook.com/profile.php?id=61596403485154',
  instagram: 'https://www.instagram.com/techteria.ai/',
  siteUrl: 'https://techteria.netlify.app',

  // Hours you answer personally, Dhaka time (24h). Outside them Teria
  // answers and says when you will reply.
  humanHours: { start: 9, end: 23 },

  // Founding offer. Set slotsLeft to 0 when the 3 founding clients are
  // signed and the bar, badges and founding prices disappear on their own.
  founding: { total: 3, slotsLeft: 3, discountPercent: 90 },

  // Plans. `founding` is the price while founding slots are left.
  plans: [
    {
      id: 'fb',
      region: 'bd',
      currency: 'BDT',
      price: 2500,
      priceMax: 3500,
      founding: 250,
      ready: { en: 'ready in 24h', bn: '২৪ ঘণ্টায় চালু' },
      popular: true,
    },
    { id: 'web', region: 'global', currency: 'USD', price: 50, founding: 5, ready: { en: 'live in 48h', bn: '৪৮ ঘণ্টায় চালু' } },
    { id: 'lead', region: 'global', currency: 'USD', price: 100, founding: 10, ready: { en: 'live in 3 days', bn: '৩ দিনে চালু' } },
  ],

  // Add-ons for the package builder. CHECK: these are suggested prices.
  // Remove any you don't offer; set bdt/usd to your own numbers.
  addons: [
    { id: 'comments', bdt: 1000, usd: 20 },
    { id: 'instagram', bdt: 800, usd: 15 },
    { id: 'whatsapp', bdt: 1500, usd: 30 },
    { id: 'sheet', bdt: 500, usd: 10 },
    { id: 'care', bdt: 500, usd: 10, monthly: true },
  ],

  // What a person answering your page costs per month (for comparisons).
  moderatorCost: { min: 6000, max: 10000 },

  // Reviews. Fill in once your Google Business Profile exists:
  // googleReviewUrl = the "Ask for reviews" share link from your profile.
  // Live Google reviews load from /api/reviews when GOOGLE_PLACES_API_KEY
  // and GOOGLE_PLACE_ID are set on Netlify; otherwise public/reviews.json.
  googleReviewUrl: '',
  facebookReviewUrl: 'https://www.facebook.com/profile.php?id=61596403485154&sk=reviews',

  // Referral program. CHECK: set the reward you actually want to pay,
  // or set enabled:false to hide the section.
  referral: {
    enabled: true,
    reward: { en: '৳500 on bKash', bn: 'বিকাশে ৳৫০০' },
  },

  // Analytics. Leave empty to load nothing.
  ga4Id: '',
  metaPixelId: '',

  // Days you take calls (0 = Sunday … 6 = Saturday). Friday off by default.
  callDays: [0, 1, 2, 3, 4, 6],
  callSlots: ['10:00', '12:30', '15:00', '18:00', '21:00'],
};

export const waLink = (text = '') =>
  `https://wa.me/${config.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const foundingActive = () => config.founding.slotsLeft > 0;
