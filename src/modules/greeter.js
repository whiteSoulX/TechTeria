import { $, $$, h, t, getLang, onLang, track, dhakaNow, sleep } from '../lib/core.js';
import { LINES, LINE_VERSION, VOICE_TYPES, typeFromSpeech } from '../voice-lines.js';
import { S } from '../i18n.js';
import { config, waLink } from '../config.js';
import { submitLead, cleanPhone } from '../lib/lead.js';
import { setIndustry, getIndustry } from './industry.js';
import { dhakaDays } from './contact.js';

/**
 * Teria, out loud.
 *
 * She appears on her own and starts talking straight away: a greeting for
 * the time of day in Dhaka, then "What are you looking for today?" with three
 * choices: chat, a live demo for your business, or a free consultation she
 * books herself.
 *
 * Browsers decide whether a page may play sound before the visitor has
 * touched it. Where sound is allowed she is heard at once. Where it is
 * blocked she still talks visually (captions word by word, pulsing orb) with
 * a "tap to hear me" cue, and switches to her voice on the first tap.
 */

const MUTE_KEY = 'tt-voice-mute';

const UI = {
  sub: { en: 'AI assistant · speaks English & বাংলা', bn: 'এআই অ্যাসিস্ট্যান্ট · বাংলা ও English বলে' },
  tapToHear: { en: 'Tap anywhere to hear me', bn: 'আমার কথা শুনতে যেকোনো জায়গায় ট্যাপ করুন' },
  skip: { en: 'Skip', bn: 'বাদ দিন' },
  chat: { en: 'Chat with me', bn: 'আমার সাথে চ্যাট করুন' },
  demo: { en: 'Live demo for my business', bn: 'আমার ব্যবসার লাইভ ডেমো' },
  book: { en: 'Book a free consultation', bn: 'ফ্রি কনসালটেশন বুক করুন' },
  speak: { en: 'Or just tell me', bn: 'অথবা মুখে বলুন' },
  mic: { en: 'Tap and say what you sell', bn: 'ট্যাপ করে বলুন কী বিক্রি করেন' },
  or: { en: 'or pick one', bn: 'অথবা একটা বেছে নিন' },
  type: { en: 'Or type it: “I sell cakes”', bn: 'অথবা লিখুন: “আমি কেক বিক্রি করি”' },
  listening: { en: 'Listening… try “I run a restaurant”', bn: 'শুনছি… বলুন “আমার একটা রেস্টুরেন্ট আছে”' },
  listeningOpen: { en: 'Listening… try “book a consultation”', bn: 'শুনছি… বলুন “কনসালটেশন বুক করতে চাই”' },
  stop: { en: 'Stop', bn: 'থামুন' },
  back: { en: 'Back', bn: 'পেছনে' },
  live: { en: 'Live demo running on the page', bn: 'পেজে লাইভ ডেমো চলছে' },
  wa: { en: 'Get this on my page, free demo', bn: 'আমার পেজে চাই, ফ্রি ডেমো' },
  again: { en: 'Try another business', bn: 'অন্য ব্যবসা দেখুন' },
  ask: { en: 'Ask Teria anything', bn: 'টেরিয়াকে কিছু জিজ্ঞেস করুন' },
  day: { en: 'Day', bn: 'দিন' },
  time: { en: 'Time (Dhaka)', bn: 'সময় (ঢাকা)' },
  name: { en: 'Your name', bn: 'আপনার নাম' },
  phone: { en: 'WhatsApp number', bn: 'হোয়াটসঅ্যাপ নম্বর' },
  bookBtn: { en: 'Book my free consultation', bn: 'আমার ফ্রি কনসালটেশন বুক করুন' },
  needAll: { en: 'Pick a day and time, and add your name and WhatsApp number.', bn: 'দিন ও সময় বেছে নিন, আর নাম ও হোয়াটসঅ্যাপ নম্বর দিন।' },
  sending: { en: 'Booking…', bn: 'বুক করছি…' },
  bookedAt: { en: (s) => `Booked for ${s} (Dhaka time).`, bn: (s) => `${s} (ঢাকা সময়) বুক হয়েছে।` },
  noBn: { en: 'This browser has no Bangla voice, so I’m showing the words. Choose EN to hear me.', bn: 'এই ব্রাউজারে বাংলা ভয়েস নেই, তাই লেখা দেখাচ্ছি। শুনতে চাইলে EN বেছে নিন।' },
  noVoice: { en: 'Voice isn’t available on this browser, so I’m showing the words.', bn: 'এই ব্রাউজারে ভয়েস নেই, তাই লেখা দেখাচ্ছি।' },
  mute: { en: 'Mute voice', bn: 'ভয়েস বন্ধ' },
  unmute: { en: 'Turn voice on', bn: 'ভয়েস চালু' },
  close: { en: 'Close Teria', bn: 'টেরিয়া বন্ধ করুন' },
};

const BOOK_WORDS = /(consult|appointment|meeting|book|schedule|call me|কনসালট|অ্যাপয়েন্টমেন্ট|মিটিং|বুক|কল)/i;

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};

export function initGreeter() {
  const box = $('#greeter');
  if (!box) return;
  const caption = $('#g-caption');
  const stageEl = $('#g-stage');
  const note = $('#g-note');
  const orb = $('#g-orb');
  const muteBtn = $('#g-mute');
  const soundCue = $('#g-sound');

  let vlang = getLang();
  let muted = store.get(MUTE_KEY) === '1';
  let token = 0;
  let state = 'idle';
  let activated = false; // the visitor has tapped or pressed a key
  let blocked = false;   // the browser refused sound before that
  let lastType = null;

  /* ── Voice engine ─────────────────────────────── */
  let server = null;
  const probe = fetch('/api/tts?probe=1', { cache: 'no-store' })
    .then((r) => (server = r.ok))
    .catch(() => (server = false));
  const audioCache = new Map();
  const lineUrl = (lang, id) => {
    const k = `${lang}:${id}`;
    if (!audioCache.has(k)) {
      audioCache.set(k, fetch(`/api/tts?line=${encodeURIComponent(id)}&lang=${lang}&v=${LINE_VERSION}`)
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
        .then((b) => URL.createObjectURL(b)));
      audioCache.get(k).catch(() => audioCache.delete(k));
    }
    return audioCache.get(k);
  };
  const prefetch = (ids) => probe.then(() => server && ids.forEach((id) => lineUrl(vlang, id).catch(() => {})));

  const audio = new Audio();
  audio.preload = 'auto';
  let actx, analyser, raf, sim;
  function unlockAudio() {
    // Only inside a tap/key press: a context made earlier would start suspended
    // and silence the element routed through it.
    try {
      if (!actx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        actx = new AC();
        const src = actx.createMediaElementSource(audio);
        analyser = actx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        analyser.connect(actx.destination);
      }
      actx.resume();
    } catch { /* orb falls back to a simulated pulse */ }
    try { speechSynthesis.getVoices(); } catch {}
  }

  function level(on) {
    cancelAnimationFrame(raf);
    clearInterval(sim);
    box.classList.toggle('is-speaking', on);
    if (!on) { orb.style.setProperty('--level', 0); return; }
    if (analyser && actx?.state === 'running' && !audio.paused) {
      const buf = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteTimeDomainData(buf);
        let sum = 0;
        for (const v of buf) sum += (v - 128) ** 2;
        orb.style.setProperty('--level', Math.min(1, Math.sqrt(sum / buf.length) / 30).toFixed(3));
        raf = requestAnimationFrame(tick);
      };
      tick();
    } else {
      // Device voice or silent captions: a lively simulated level
      sim = setInterval(() => orb.style.setProperty('--level', (0.25 + Math.random() * 0.6).toFixed(2)), 110);
    }
  }

  async function voices() {
    let v = [];
    try { v = speechSynthesis.getVoices(); } catch { return []; }
    if (v.length) return v;
    await Promise.race([new Promise((r) => speechSynthesis.addEventListener('voiceschanged', r, { once: true })), sleep(1000)]);
    try { return speechSynthesis.getVoices(); } catch { return []; }
  }
  async function pickVoice(lang) {
    const want = lang === 'bn' ? /^bn/i : /^en/i;
    const score = (v) =>
      (/natural|neural|online|premium|enhanced|wavenet/i.test(v.name) ? 4 : 0) +
      (/google/i.test(v.name) ? 2 : 0) +
      (lang === 'bn' && /BD/i.test(v.lang) ? 1 : 0) +
      (lang === 'en' && /en[-_](GB|US|IN)/i.test(v.lang) ? 1 : 0) +
      (/female|zira|aria|jenny|samantha|nabanita|libby|sonia|tanishaa|swara/i.test(v.name) ? 1 : 0);
    return (await voices()).filter((v) => want.test(v.lang)).sort((a, b) => score(b) - score(a))[0] || null;
  }

  function renderCaption(text) {
    const words = text.split(/\s+/);
    caption.replaceChildren(...words.map((w, i) => h('span', { 'data-i': i }, `${w} `)));
    return words;
  }
  function mark(i) { $$('span', caption).forEach((s, j) => s.classList.toggle('on', j <= i)); }
  const readTime = (text) => Math.min(9000, 1100 + text.length * 52);

  function stopVoice() {
    try { speechSynthesis.cancel(); } catch {}
    audio.pause();
    audio.onended = null;
    level(false);
  }

  function showCue(on) { soundCue.hidden = !on; }

  /** Captions that "speak" without sound: word by word, orb pulsing. */
  async function silentSay(text, words, my) {
    level(true);
    const per = readTime(text) / words.length;
    for (let i = 0; i < words.length; i++) {
      if (my !== token) return;
      mark(i);
      await sleep(per);
    }
    level(false);
  }

  function playServer(url, words) {
    return new Promise((resolve) => {
      audio.src = url;
      audio.ontimeupdate = () => audio.duration && mark(Math.floor((audio.currentTime / audio.duration) * words.length));
      audio.onended = () => { level(false); mark(words.length); resolve('done'); };
      audio.onerror = () => resolve('error');
      audio.play().then(() => level(true), (e) => resolve(e?.name === 'NotAllowedError' ? 'blocked' : 'error'));
    });
  }

  function playDevice(text, voice, lang, words) {
    return new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = lang === 'bn' ? 0.95 : 1;
      u.pitch = 1.05;
      let started = false;
      let offset = 0;
      const starts = words.map((w) => { const s = offset; offset += w.length + 1; return s; });
      u.onboundary = (e) => { if (e.charIndex != null) mark(starts.findLastIndex((s) => s <= e.charIndex)); };
      u.onstart = () => { started = true; level(true); };
      u.onend = () => { level(false); mark(words.length); resolve('done'); };
      u.onerror = (e) => { level(false); resolve(!started && /not-allowed/.test(e.error) ? 'blocked' : 'done'); };
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      // Not started quickly and no tap yet: the browser is holding the sound back
      setTimeout(() => { if (!started && !activated) { speechSynthesis.cancel(); resolve('blocked'); } }, 1200);
      setTimeout(() => resolve('done'), readTime(text) + 8000); // engines that never fire onend
    });
  }

  async function say(id) {
    const my = token;
    const lang = vlang;
    const text = LINES[lang][id];
    if (!text) return;
    const words = renderCaption(text);
    note.hidden = true;
    if (muted) { mark(words.length); await sleep(readTime(text) * 0.6); return; }
    if (blocked && !activated) { showCue(true); await silentSay(text, words, my); return; }

    await Promise.race([probe, sleep(1500)]);
    if (my !== token) return;
    let result = 'error';
    if (server) {
      try {
        const url = await lineUrl(lang, id);
        if (my !== token) return;
        result = await playServer(url, words);
      } catch { result = 'error'; }
    }
    if (my !== token) return;
    if (result === 'error') {
      const voice = 'speechSynthesis' in window ? await pickVoice(lang) : null;
      if (my !== token) return;
      if (voice) result = await playDevice(text, voice, lang, words);
      else {
        note.textContent = t(lang === 'bn' && (await pickVoice('en')) ? UI.noBn : UI.noVoice);
        note.hidden = false;
        await silentSay(text, words, my);
        return;
      }
    }
    if (result === 'blocked') {
      blocked = true;
      showCue(true);
      await silentSay(text, words, my);
    }
  }

  /* ── UI helpers ─────────────────────────────── */
  const icon = (id) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'i');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#${id}`);
    svg.append(use);
    return svg;
  };
  const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition;

  function chips() {
    return h('div', { class: 'g-chips' }, ...Object.keys(VOICE_TYPES).map((k) =>
      h('button', { type: 'button', class: `chip${getIndustry() === k ? ' is-hint' : ''}`, onclick: () => choose(k, 'tap') }, t(S.types[k]))));
  }

  let bookDay = null;
  let bookDayLabel = '';
  let bookSlot = null;
  let bookSlotLabel = '';

  function stage(next) {
    state = next;
    box.dataset.state = next;
    if (next === 'talk') {
      stageEl.replaceChildren(h('button', { type: 'button', class: 'link g-skip', onclick: () => { token++; stopVoice(); menu(false); } }, t(UI.skip)));
    } else if (next === 'menu') {
      stageEl.replaceChildren(...[
        h('div', { class: 'g-menu' },
          h('button', { type: 'button', class: 'g-opt', onclick: () => openChat() }, icon('i-chat'), t(UI.chat)),
          h('button', { type: 'button', class: 'g-opt', onclick: () => ask() }, icon('i-play'), t(UI.demo)),
          h('button', { type: 'button', class: 'g-opt is-primary', onclick: () => book() }, icon('i-cal'), t(UI.book))),
        SR() ? h('button', { type: 'button', class: 'link g-speak', onclick: () => listen('open') }, icon('i-mic'), t(UI.speak)) : null,
      ].filter(Boolean));
    } else if (next === 'ask') {
      const input = h('input', { class: 'g-type', placeholder: t(UI.type), maxlength: 60, 'aria-label': t(UI.type) });
      const form = h('form', { onsubmit: (e) => { e.preventDefault(); const v = input.value.trim(); if (v) choose(typeFromSpeech(v) || 'store', 'typed'); } }, input);
      stageEl.replaceChildren(...[
        SR() ? h('button', { type: 'button', class: 'btn btn-green full g-mic', onclick: () => listen('business') }, icon('i-mic'), t(UI.mic)) : null,
        SR() ? h('p', { class: 'g-hint' }, t(UI.or)) : null,
        chips(),
        form,
        h('button', { type: 'button', class: 'link g-skip', onclick: () => menu(false) }, t(UI.back)),
      ].filter(Boolean));
    } else if (next === 'listening' || next === 'listening-open') {
      stageEl.replaceChildren(
        h('div', { class: 'g-listening' }, h('span', { class: 'g-dot' }), h('span', { id: 'g-heard' }, t(next === 'listening' ? UI.listening : UI.listeningOpen))),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => { rec?.abort(); if (next === 'listening') ask(false); else menu(false); } }, t(UI.stop)));
    } else if (next === 'demo') {
      stageEl.replaceChildren(h('p', { class: 'g-live' }, h('span', { class: 'g-dot' }), t(UI.live)));
    } else if (next === 'done') {
      const type = lastType || 'store';
      stageEl.replaceChildren(
        h('a', { class: 'btn btn-green full', href: waLink(`BOT — ${VOICE_TYPES[type].en} (from Teria voice demo)`), target: '_blank', rel: 'noopener', 'data-track': 'whatsapp_click', 'data-where': 'voice' }, icon('i-wa'), t(UI.wa)),
        h('div', { class: 'g-row' },
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => book() }, t(UI.book)),
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => ask() }, t(UI.again)),
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => openChat() }, t(UI.ask))));
    } else if (next === 'book') {
      renderBooking();
    } else if (next === 'booked') {
      stageEl.replaceChildren(
        h('p', { class: 'g-booked' }, icon('i-check'), t(UI.bookedAt, bookDayLabel ? `${bookDayLabel}, ${bookSlotLabel || bookSlot}` : '')),
        h('div', { class: 'g-row' },
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => ask() }, t(UI.demo)),
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => openChat() }, t(UI.chat))));
    }
  }

  function renderBooking() {
    const days = dhakaDays(3);
    const fmt = new Intl.DateTimeFormat(vlang === 'bn' ? 'bn-BD' : 'en-GB', { timeZone: 'Asia/Dhaka', weekday: 'short', day: 'numeric', month: 'short' });
    const todayKey = days.find((d) => d.offset === 0)?.key;
    const nowH = dhakaNow().hour;
    const label = (d) => (d.offset === 0 ? t(S.today) : d.offset === 1 ? t(S.tomorrow) : fmt.format(d.date));
    const status = h('p', { class: 'g-status', role: 'status' });
    const prev = stageEl.querySelector('.g-book');
    const name = h('input', { name: 'name', placeholder: t(UI.name), autocomplete: 'name', maxlength: 60, 'aria-label': t(UI.name) });
    const phone = h('input', { name: 'phone', type: 'tel', inputmode: 'tel', placeholder: t(UI.phone), autocomplete: 'tel', maxlength: 20, 'aria-label': t(UI.phone) });
    if (prev) { name.value = prev.querySelector('[name=name]').value; phone.value = prev.querySelector('[name=phone]').value; }
    const trap = h('input', { name: 'company', class: 'hp', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true' });
    const pills = (items, group, current, onPick, disabledFn = () => false) =>
      h('div', { class: 'g-pills', role: 'radiogroup', 'aria-label': group },
        ...items.map(([value, text]) => h('label', { class: 'pill pill-dark' },
          h('input', { type: 'radio', name: `g-${group}`, value, checked: value === current, disabled: disabledFn(value), onchange: () => onPick(value) }),
          h('span', {}, text))));
    const slotLabel = (s) => {
      const [hh, mm] = s.split(':').map(Number);
      return new Intl.DateTimeFormat(vlang === 'bn' ? 'bn-BD' : 'en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(Date.UTC(2020, 0, 1, hh, mm));
    };
    const past = (s) => bookDay === todayKey && Number(s.split(':')[0]) <= nowH;
    if (bookSlot && past(bookSlot)) bookSlot = null;

    const form = h('form', {
      class: 'g-book', novalidate: true,
      onsubmit: async (e) => {
        e.preventDefault();
        if (trap.value) return;
        const p = cleanPhone(phone.value);
        if (!bookDay || !bookSlot || !name.value.trim() || !p) { status.textContent = t(UI.needAll); status.classList.add('is-error'); return; }
        status.classList.remove('is-error');
        status.textContent = t(UI.sending);
        const ind = getIndustry();
        const ok = await submitLead({
          name: name.value.trim(), phone: p,
          business: ind ? `${S.types[ind].en} (via Teria)` : 'Consultation via Teria',
          plan: 'unsure', reach: 'call', callSlot: `${bookDay} ${bookSlot} (Dhaka)`, source: 'teria-consultation', industry: ind || '',
        });
        if (!ok) { status.textContent = t(S.formFail); return; }
        track('call_booked', { where: 'teria' });
        ++token;
        stage('booked');
        await say('booked');
      },
    },
      h('p', { class: 'g-label' }, t(UI.day)),
      pills(days.map((d) => [d.key, label(d)]), 'day', bookDay, (v) => { bookDay = v; bookDayLabel = fmt.format(days.find((d) => d.key === v).date); renderBooking(); }),
      h('p', { class: 'g-label' }, t(UI.time)),
      pills(config.callSlots.map((s) => [s, slotLabel(s)]), 'slot', bookSlot, (v) => { bookSlot = v; bookSlotLabel = slotLabel(v); }, past),
      h('div', { class: 'g-fields' }, name, phone),
      trap,
      h('button', { type: 'submit', class: 'btn btn-green full' }, icon('i-cal'), t(UI.bookBtn)),
      status,
      h('button', { type: 'button', class: 'link g-skip', onclick: () => menu(false) }, t(UI.back)));
    stageEl.replaceChildren(form);
  }

  /* ── Flow ─────────────────────────────────── */
  function dayPart() {
    const { hour } = dhakaNow();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 22) return 'evening';
    return 'night';
  }

  async function run() {
    const my = ++token;
    stopVoice();
    track('voice_start', { lang: vlang, audible: !blocked || activated });
    stage('talk');
    await say(`hello_${dayPart()}`);
    if (my !== token) return;
    await say('open');
    if (my !== token) return;
    menu(false);
  }

  async function menu(speak = true) {
    const my = ++token;
    stopVoice();
    stage('menu');
    if (speak) { await say('open'); return; }
    if (my !== token) return;
    renderCaption(LINES[vlang].open);
    mark(1e9);
  }

  async function ask(speak = true) {
    ++token;
    stopVoice();
    stage('ask');
    if (speak) await say('ask');
  }

  async function book() {
    ++token;
    stopVoice();
    track('voice_book_open');
    stage('book');
    await say('book');
  }

  function openChat(text = '') {
    token++;
    stopVoice();
    track('voice_to_chat');
    document.dispatchEvent(new CustomEvent('tt:chat-ask', { detail: { text } }));
    hide(false);
  }

  let rec = null;
  function listen(mode) {
    const R = SR();
    if (!R) return;
    token++;
    stopVoice();
    rec = new R();
    rec.lang = vlang === 'bn' ? 'bn-BD' : 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    let heard = '';
    let chosen = false;
    stage(mode === 'open' ? 'listening-open' : 'listening');
    const decide = (all, final) => {
      if (mode === 'open' && BOOK_WORDS.test(all)) { chosen = true; rec.stop(); book(); return; }
      const type = typeFromSpeech(all);
      if (type) { chosen = true; rec.stop(); choose(type, 'voice'); return; }
      if (final && mode === 'open' && heard.trim()) { chosen = true; rec.stop(); openChat(heard.trim()); }
    };
    rec.onresult = (e) => {
      const all = [...e.results].flatMap((r) => [...r].map((a) => a.transcript)).join(' ');
      heard = [...e.results].map((r) => r[0].transcript).join(' ');
      const el = $('#g-heard');
      if (el) el.textContent = `“${heard}”`;
      if (!chosen) decide(all, e.results[e.results.length - 1].isFinal);
    };
    rec.onerror = () => {};
    rec.onend = () => {
      if (chosen) return;
      if (heard.trim()) { chosen = true; if (mode === 'open') openChat(heard.trim()); else choose('store', 'voice'); return; }
      if (mode === 'open') menu(false);
      else { stage('ask'); say('notheard'); }
    };
    try { rec.start(); } catch { if (mode === 'open') menu(false); else stage('ask'); }
  }

  function waitFor(evt, ms) {
    return new Promise((resolve) => {
      const done = () => { document.removeEventListener(evt, done); resolve(); };
      document.addEventListener(evt, done);
      setTimeout(done, ms);
    });
  }

  async function choose(type, via) {
    // The live demo lives on the AI assistant page (and the home page)
    if (!$('#build')) {
      track('voice_choice', { type, via });
      location.href = `/ai-assistant/?for=${encodeURIComponent(type)}&play=1#build`;
      return;
    }
    lastType = type;
    const my = ++token;
    stopVoice();
    track('voice_choice', { type, via });
    setIndustry(type);
    stage('demo');
    box.classList.add('is-docked');
    const narration = say(`watch_${type}`);
    await sleep(700);
    if (my !== token) return;
    if (matchMedia('(max-width: 1000px)').matches) {
      const chat = $('#b-chat');
      if (chat) window.scrollTo({ top: chat.getBoundingClientRect().top + scrollY - (box.offsetHeight + 24), behavior: 'smooth' });
    } else {
      $('#build')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    await sleep(900);
    if (my !== token) return;
    const played = waitFor('tt:played', 25000);
    document.dispatchEvent(new CustomEvent('tt:play', { detail: { type } }));
    await Promise.all([narration, played]);
    if (my !== token) return;
    stage('done');
    box.classList.remove('is-docked');
    track('voice_done', { type });
    await say('done');
  }

  /* ── Show / hide / controls ─────────────────── */
  function show() {
    box.hidden = false;
    document.body.classList.add('greeter-open');
    requestAnimationFrame(() => box.classList.add('is-in'));
  }
  function hide() {
    token++;
    stopVoice();
    try { rec?.abort(); } catch {}
    showCue(false);
    box.classList.remove('is-in', 'is-docked');
    document.body.classList.remove('greeter-open');
    setTimeout(() => (box.hidden = true), 250);
  }

  function setMute(m) {
    muted = m;
    store.set(MUTE_KEY, m ? '1' : '0');
    muteBtn.setAttribute('aria-pressed', String(m));
    muteBtn.setAttribute('aria-label', t(m ? UI.unmute : UI.mute));
    muteBtn.replaceChildren(icon(m ? 'i-mute' : 'i-vol'));
    if (m) { stopVoice(); showCue(false); }
  }

  function setVlang(l) {
    vlang = l;
    $$('[data-vlang]', box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.vlang === l)));
  }

  function replayCurrent(force = false) {
    if (state === 'talk' || state === 'idle') run();
    else if (state === 'menu') menu(true);
    else if (state === 'ask' && force) ask();
    else if (state === 'book' && force) book();
    else if (state === 'done' && force) say('done');
  }

  $('#g-close').addEventListener('click', (e) => { e.stopPropagation(); hide(); track('voice_close', { state }); });
  muteBtn.addEventListener('click', (e) => { e.stopPropagation(); setMute(!muted); });
  soundCue.addEventListener('click', (e) => { e.stopPropagation(); activate(); if (muted) setMute(false); replayCurrent(); });
  $$('[data-vlang]', box).forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    if (b.dataset.vlang === vlang) return;
    setVlang(b.dataset.vlang);
    replayCurrent(true);
  }));

  // Open from anywhere: [data-open="voice"] talks, [data-open="book"]
  // goes straight to booking a free consultation call.
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open="voice"], [data-open="book"]');
    if (!trigger) return;
    e.preventDefault();
    activate();
    show();
    if (trigger.dataset.open === 'book') { token++; stopVoice(); book(); track('consult_open', { where: trigger.dataset.track || 'link' }); }
    else run();
  });

  // The first tap or key press unlocks sound. If she was talking silently,
  // she says it again out loud.
  function activate() {
    if (activated) return;
    activated = true;
    unlockAudio();
    showCue(false);
  }
  const firstTouch = (e) => {
    if (activated) return;
    if (e.type === 'keydown' && (e.key === 'Escape' || e.key === 'Tab')) return;
    // Only count input the browser itself treats as permission for sound
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    const wasBlocked = blocked;
    activate();
    if (box.hidden || muted) return;
    // Taps on her own buttons start their own (now audible) step
    if (e.target.closest?.('#greeter')) return;
    if (wasBlocked) replayCurrent();
  };
  // Not pointerdown: hiding the cue mid-tap would shift her buttons under the finger
  ['pointerup', 'touchend', 'keydown', 'click'].forEach((ev) => document.addEventListener(ev, firstTouch, { capture: true }));
  box.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });

  onLang((l) => {
    $('#g-sub').textContent = t(UI.sub);
    $('#g-close').setAttribute('aria-label', t(UI.close));
    soundCue.querySelector('span').textContent = t(UI.tapToHear);
    if (l !== vlang) { setVlang(l); if (state !== 'idle') replayCurrent(true); }
  });

  // Start: appear and talk straight away
  setVlang(vlang);
  setMute(muted);
  $('#g-sub').textContent = t(UI.sub);
  soundCue.querySelector('span').textContent = t(UI.tapToHear);
  // She opens on every visit. ?quiet keeps her closed (for screenshots).
  const qs = new URLSearchParams(location.search);
  if (!qs.has('quiet') && !qs.has('play')) {
    prefetch([`hello_${dayPart()}`, 'open']);
    setTimeout(() => { if (box.hidden) { show(); run(); } }, matchMedia('(max-width: 640px)').matches ? 1200 : 800);
  }
}
