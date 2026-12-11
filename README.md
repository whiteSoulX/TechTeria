# TechTeria

Software and AI team in Dhaka: AI assistants for small businesses, plus websites, web and mobile apps, blockchain and IoT for companies.
Live site: https://techteria.vercel.app

Built with Vite and plain JavaScript, hosted on Vercel (Netlify also works) with small serverless functions.
English and Bangla, works on phones first.

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Two paths (AI assistant / build software), real numbers, services, live demo bot, ways to work, projects, industries, tools, process, team, client workflows, guides, FAQ, contact |
| AI assistant | `ai-assistant/index.html` | Everything for the chatbot offer: demo builder, examples, savings calculator, pricing and packages, workflows, promises, FAQ |
| Services | `services/index.html` | 12 services with what you get, tools and typical time; ways to work; hire dedicated developers |
| Work | `work/index.html` + `work/<slug>/` | Project grid with filters and one page per project |
| Cost estimate | `estimate/index.html` | Pick type + features → price range (BDT/USD) and timeline, sent with the request |
| About | `about/index.html` | Story, how we work, team, careers form |
| Contact | `contact/index.html` | Channels, hours, the form with call booking |
| Blog | `blog/index.html` + `blog/<id>/` | Guides in English and Bangla |

Shared header (with the Services mega menu), footer and Teria/chat live in `partials/` and are pulled in at build time (`<!--#include header.html -->`, see `vite.config.js`). Every `index.html` in the project becomes a page automatically.

**Where the content lives**
- Services, ways to work, projects, industries, tools: `src/data/site.js`
- Estimator prices and weeks (CHECK: suggested numbers): `src/data/estimate.js`
- Team, client workflows, testimonials: `src/catalog.js`
- Guides: `src/blog.js`
- Bangla for page text sits next to the English in each element's `data-bn="…"`; older text uses `src/i18n.js`.

Project and guide pages are generated from the data by `scripts/gen-pages.mjs`, which also writes `public/sitemap.xml`. It runs on every `npm run build` and `npm run dev`; run `npm run pages` after editing projects or guides.

## Design rules (v3)

The look follows a few rules taken from design skill guides (Emil Kowalski on motion, Jakub Krehel on type and surfaces, tastemaker and Meng To on avoiding template-looking pages, elayadesign on landing structure). Keep them when you add a section:

- **Homepage story:** hook (one promise, two buttons, the assistant answering), the problem in one sentence, the live demo, real projects, how it works, client workflows, the team, questions, contact. Industries and tools live on `/services/`.
- **Surfaces:** white sections separated by space only. The demo band and the footer are the only dark areas. Cards use shadows, lists use hairlines. No decorative gradients or tilted mockups.
- **Type:** tokens in `src/styles/base.css` (`--step-*`). Headings get tight tracking in English and none in Bangla. Sentence case everywhere.
- **Motion:** curves and timings are tokens (`--ease-out`, `--ease-drawer`, `--d-ui`). Only three things move by themselves: the hero entrance, the hero chat playing once (`src/modules/motion.js`), and the statement lighting up as you scroll. No fade-in on every section. Hover effects only on devices with a mouse. Everything respects reduced motion.

## The AI assistant page

**Teria, the voice greeter**: pops up on every new visit and starts talking on the visitor's first tap, in English or বাংলা. She greets them for the time of day in Dhaka, says what she does, and asks "what do you sell?". The visitor can answer by voice, tap or typing. The page then reacts: it scrolls to the demo bot, loads their business, and a customer chat plays out with an order slip while she narrates. Her orb pulses with her real voice. See docs/SETUP.md for natural voices.

**Turning visitors into leads**
- **Demo bot builder**: the visitor picks a business type, types a few prices and chats with their own bot (Bangla, English or Banglish). It takes a full order and prints an order slip. "Put this bot on my page" sends you their WhatsApp number along with the bot they built.
- **Savings calculator**: messages a day, late replies, average order → orders lost per month in ৳, and how fast the setup pays for itself.
- **1-minute inbox check**: 5 questions → a score, their biggest leak and the plan you'd set up. It's attached to their request.
- **Package builder**: plan + add-ons with a live total. The package is attached to their request.
- **Smarter lead form**: the plan is filled in for them, they can book a 10-minute call (Dhaka time, no past slots), and UTM, `?ref=` and the page they came from all travel with the lead.
- **Lead delivery that doesn't lose anyone**: Telegram alert + Google Sheet row + email (any you set up), a Netlify Forms copy, and if both fail, WhatsApp opens with the details already typed.
- **Sticky mobile bar**: WhatsApp (with “BOT” typed in), Messenger, Free demo.
- **Teria chat**: AI answers when a key is set, rule-based answers otherwise, a "talk to a person" WhatsApp handoff, and an online/offline status based on Dhaka time.

**Trust**
- **Real reviews only**: Google-style cards that load live Google reviews (Places API) or reviews you paste into `public/reviews.json`. With none, the section says honestly that you're new and invites the founding clients.
- **Founder section** with your photo, plus four trust points (pay after it's live, no password, leads stay yours, easy price updates).
- Founding-offer bar driven by a real slot count.

**Ideas taken from competitors** (Jadubot, FCommerceOS/Youthfire, ManyChat, Chatbase, Bikroy Buddy)
1. Free inbox check (their "free AI audit")
2. Package builder with add-ons (tiered add-ons, tier pre-filled into the form)
3. Comment-to-inbox showcase (ManyChat/Jadubot's flagship feature)
4. Referral program with WhatsApp/Facebook share and `?ref=` tracking
5. Book a call slot picker
6. Human handoff + live online status in chat
7. Industry links: `/ai-assistant/?for=restaurant`, `clinic`, `coaching`, `gym`, `salon`, `dental`, `store`, `clothing` tailor the hero, examples, demo bot and form. Use them in ads and posts.
8. Trust & safety block
9. Free tool page: Messenger + WhatsApp link and QR code maker (`/tools/messenger-link.html`), which brings in visitors from search
10. Bangla-first: picks Bangla automatically for Bangla browsers and remembers the choice; Bangla digits and ৳ formatting

Things deliberately **not** copied: fake "13 people viewing now" counters, a 5.0 rating shown with zero reviews, or made-up testimonials.

## Team and testimonials (`src/catalog.js`)

- **Meet Our Global Team**: profiles grouped by country (Bangladesh, India, United States, Australia), each with a portrait, name, job title, location, LinkedIn and GitHub.
- **What Our Clients Say**: live Google reviews, reviews pasted into `public/reviews.json`, and testimonials you add with `verified: true`. Each card can show a company, country, project category and an optional photo. Stars appear only for a genuine rating.
- **Sample content**: entries marked `sample: true` are fictional placeholders for the layout. They always carry a visible "Sample" label, an illustrated portrait, no rating and no links. They show only at `/?preview=team`, `/?preview=reviews` or `/?preview=all`, unless you set `showSamplesOnLiveSite = true`.
- **Adding someone real**: copy a sample, fill in the real details, remove `sample: true`, and add their photo under `public/team/`. Add people only with their consent. Add testimonials only with a link to the original review or the client's written OK.
- The team section stays hidden on the live site until at least one real teammate besides the founder is added.
- Each card shows `bio` (what the person does for a client), `skills` tags and an **Ask** button that opens WhatsApp with a message naming that person and their `topic`. Without a `photo`, the card shows their initials over their role mark; drop a square photo (400×400 or larger) in `public/team/` and set `photo` to replace it.

## Blog (`src/blog.js`)

Short guides in English and Bangla. Each opens in a reader on the page and has its own link, for example `/#post-which`. Copy a post, give it a new `id`, and write the `body` in both languages.

## Teria (`src/modules/greeter.js`, `src/voice-lines.js`)

Teria opens on every visit and asks how she can help. Browsers don't allow any site to play sound before the visitor's first tap or key press, so until then she talks with on-screen captions and a "Tap anywhere to hear me" button; after the first tap she speaks. Add `?quiet` to the address to keep her closed (handy for screenshots). Any link or button with `data-open="book"` opens her straight on the free-consultation booking.

## Before you publish: check these in `src/config.js`

| Setting | Why |
|---|---|
| `addons` prices | Suggested numbers. Set your own or remove ones you don't sell. |
| `referral.reward` | Suggested ৳500 on bKash. Change it, or set `enabled: false`. |
| `whatsapp` | Uses the number from your portfolio. |
| `founding.slotsLeft` | Lower it as clients sign. At 0 the offer disappears everywhere. |
| `googleReviewUrl` | Paste your Google Business Profile "ask for reviews" link once you have one. |
| `ga4Id`, `metaPixelId` | Add them to track leads by post/ad. Nothing loads while they're empty. |

Also check the trust points and FAQ match how you actually work (for example, "No Facebook password" and "bKash, Nagad or bank").

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # output in dist/
```

To run the API functions locally, use the Netlify CLI: `npx netlify dev`.

## Deploy

**Vercel** (live now): import the repo. `vercel.json` sets everything. Add the environment variables, then redeploy.

**Netlify**: Netlify → Add new site → Import from GitHub → pick this repo. The build settings come from `netlify.toml`.
2. Site configuration → Forms → **Enable form detection** (this keeps a copy of every lead in Netlify).
3. Add the environment variables you want (see `docs/SETUP.md`), then redeploy.
4. If you're replacing the old site, point the `techteria` site at this repo instead of creating a new one.

## Environment variables

See **[docs/SETUP.md](docs/SETUP.md)** for step-by-step instructions.

| Variable | Feature |
|---|---|
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Instant lead alert on your phone |
| `SHEETS_WEBHOOK_URL` | Every lead as a row in a Google Sheet |
| `RESEND_API_KEY`, `LEAD_EMAIL_TO`, `LEAD_EMAIL_FROM` | Lead by email |
| `ANTHROPIC_API_KEY` (+`ANTHROPIC_MODEL`), or `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`, or `GEMINI_API_KEY` | AI answers in the Teria chat |
| `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` | Live Google reviews |
| `GEMINI_API_KEY` or `GOOGLE_TTS_API_KEY` or `OPENAI_API_KEY` | Teria's natural voice (Gemini also powers the chat) |

## Files

```
index.html                    page markup (English text lives here)
tools/messenger-link.html     free link + QR tool
src/config.js                 every business fact: prices, links, slots, add-ons
src/i18n.js                   Bangla text + strings built by scripts
src/lib/                      language, tracking, lead sending, the demo bot engine
src/modules/                  one file per section
src/styles/                   base.css (tokens, parts), sections.css (layout)
server/                       chat, lead, reviews, tts (shared logic)
api/                          Vercel wrappers
netlify/functions/            Netlify wrappers
src/voice-lines.js            everything Teria says, EN + BN
public/reviews.json           paste real reviews here if not using the Google API
docs/                         setup guide and Google Sheet script
```
