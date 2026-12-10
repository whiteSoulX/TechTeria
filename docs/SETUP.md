# Setup guide

Add every value below as an environment variable, then redeploy. Each feature is optional and works on its own.

- **Vercel**: Project → Settings → Environment Variables, then Deployments → ⋯ → Redeploy.
- **Netlify**: Site configuration → Environment variables, then Deploys → Trigger deploy.

The site runs the same on both: `api/` holds the Vercel functions, `netlify/functions/` the Netlify ones, and both call the shared code in `server/`.

## 1. Lead alerts on Telegram (recommended, free, 3 minutes)

1. In Telegram, message **@BotFather** → `/newbot` → pick a name. Copy the token → `TELEGRAM_BOT_TOKEN`.
2. Send any message to your new bot.
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` in a browser and copy `"chat":{"id": …}` → `TELEGRAM_CHAT_ID`.

Each request then arrives with a "Reply on WhatsApp" button.

## 2. Every lead in a Google Sheet (free)

1. Create a Google Sheet. Extensions → Apps Script.
2. Paste the code from `docs/google-sheet-apps-script.js`, then save.
3. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone**. Copy the URL → `SHEETS_WEBHOOK_URL`.

## 3. Lead by email (optional)

Create a free account at resend.com → API key → `RESEND_API_KEY`. Set `LEAD_EMAIL_TO` to your inbox.
To send from your own domain, verify it in Resend and set `LEAD_EMAIL_FROM`, for example `TechTeria <hello@yourdomain.com>`.

## 4. Netlify Forms backup (Netlify only)

Site configuration → Forms → Enable form detection. Every lead is also stored under Forms → `lead`, even if the other channels are off. On Vercel there is no Forms backup, so set up Telegram.

## 5. AI answers in the Teria chat (optional)

Pick one:

- **Anthropic**: `ANTHROPIC_API_KEY` (optionally `ANTHROPIC_MODEL`).
- **Any OpenAI-compatible API**: `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`.
  For example, Groq: `AI_BASE_URL=https://api.groq.com/openai/v1`, `AI_MODEL=llama-3.3-70b-versatile`.

The assistant only uses the prices and facts from `src/config.js`, and each visitor is limited to 25 messages per 10 minutes. Without a key, the chat still answers common questions from built-in rules.

## 5b. Teria's natural voice (the pop-up greeter)

Teria pops up on every new visit, and on the visitor's first tap she talks: a greeting for the time of day in Dhaka, what she can do, then "what do you sell?". The visitor answers by voice (Chrome, Edge, Safari), by tapping a business or by typing it, and she runs a live demo for that business on the page while she narrates.

Without a key she uses the device's own voice. Android phones and Edge have Bangla; desktop Chrome has no Bangla voice, so Bangla visitors there see the words instead. Set **one** key for a natural voice everywhere:

- `GEMINI_API_KEY`: already used by the old site. Gemini speech, natural Bangla (optional `GEMINI_TTS_VOICE`, default `Aoede`).
- `GOOGLE_TTS_API_KEY`: enable "Cloud Text-to-Speech API" on the same Google Cloud key you use for reviews. This is the best and cheapest option for Bangla.
- `OPENAI_API_KEY`

Each line is made once and then served from the CDN cache. Visitors can mute her or close her. Once closed, she stays away for 3 days. The "Let Teria explain out loud" link under the hero brings her back, and `/?teria` always opens her (handy for demos).

## 6. Live Google reviews (once you have a Google Business Profile)

1. Create or claim your profile at business.google.com (a "service-area business" in Dhaka works without a shop address).
2. Google Cloud console → new project → enable **Places API (New)** → create an API key and restrict it to that API → `GOOGLE_PLACES_API_KEY`.
3. Find your Place ID with Google's "Place ID Finder" → `GOOGLE_PLACE_ID`.
4. In `src/config.js`, set `googleReviewUrl` to the "Ask for reviews" link from your profile.

Google returns up to 5 reviews, and the site caches them for 6 hours.
Until then, copy real reviews into `public/reviews.json` with the original link:

```json
{
  "reviews": [
    { "author": "Name as shown", "rating": 5, "text": "Exact words", "date": "2026-12-20", "source": "google", "link": "https://maps.app.goo.gl/..." }
  ]
}
```

Only paste reviews real clients wrote, word for word. Fake reviews break Google's and Facebook's rules and consumer-protection law, and one exposed fake costs more trust than ten real ones earn.

## 7. Analytics (optional)

Put your GA4 measurement ID (`G-…`) and/or Meta Pixel ID in `src/config.js`.
These events are sent: `lead_submit` (Pixel: Lead), `call_booked` (Schedule), `whatsapp_click` (Contact), `demo_bot_claim` (Lead), `audit_complete`, `package_built`, `calculator_used`, `pricing_view` (ViewContent), `chat_open`, `referral_share`, `tool_used`.

## 8. Links for ads and posts

- `https://techteria.netlify.app/?for=restaurant&utm_source=facebook&utm_campaign=dec` tailors the page to restaurants and tags the lead.
- `?plan=fb` preselects a plan in the form.
- `?lang=bn` opens in Bangla.
