import { $, $$, h, t, getLang, onLang, track, dhakaNow, sleep } from '../lib/core.js';
import { LINES, LINE_VERSION, VOICE_TYPES, typeFromSpeech } from '../voice-lines.js';
import { S } from '../i18n.js';
import { waLink } from '../config.js';
import { setIndustry, getIndustry } from './industry.js';

/**
 * Teria, out loud. Pops up on her own, introduces herself in English or
 * Bangla, asks what the visitor sells (voice or tap), then runs a live
 * demo for that business right on the page while she narrates.
 *
 * Browsers only allow sound after the visitor's first tap or key press, so
 * she appears straight away and starts talking on that first interaction.
 * Voices: natural ones from /api/tts when a key is set on the server,
 * otherwise the best voice the device has.
 */

const OFF_KEY = 'tt-greeter-off';
const MUTE_KEY = 'tt-voice-mute';
const QUIET_DAYS = 3;

const UI = {
  sub: { en: 'AI assistant · speaks English & বাংলা', bn: 'এআই অ্যাসিস্ট্যান্ট · বাংলা ও English বলে' },
  start: { en: 'Hear what I can do for you', bn: 'আমি কী করতে পারি শুনুন' },
  anywhere: { en: 'or tap anywhere on the page · 30 seconds', bn: 'অথবা পেজের যেকোনো জায়গায় ট্যাপ করুন · ৩০ সেকেন্ড' },
  skip: { en: 'Skip', bn: 'বাদ দিন' },
  mic: { en: 'Tap and say what you sell', bn: 'ট্যাপ করে বলুন কী বিক্রি করেন' },
  or: { en: 'or pick one', bn: 'অথবা একটা বেছে নিন' },
  type: { en: 'Or type it: “I sell cakes”', bn: 'অথবা লিখুন: “আমি কেক বিক্রি করি”' },
  listening: { en: 'Listening… try “I run a restaurant”', bn: 'শুনছি… বলুন “আমার একটা রেস্টুরেন্ট আছে”' },
  stop: { en: 'Stop', bn: 'থামুন' },
  live: { en: 'Live demo running on the page', bn: 'পেজে লাইভ ডেমো চলছে' },
  wa: { en: 'Get this on my page, free demo', bn: 'আমার পেজে চাই, ফ্রি ডেমো' },
  again: { en: 'Try another business', bn: 'অন্য ব্যবসা দেখুন' },
  ask: { en: 'Ask Teria anything', bn: 'টেরিয়াকে কিছু জিজ্ঞেস করুন' },
  noBn: { en: 'This browser has no Bangla voice, so I’m showing the words. Choose EN to hear me.', bn: 'এই ব্রাউজারে বাংলা ভয়েস নেই, তাই লেখা দেখাচ্ছি। শুনতে চাইলে EN বেছে নিন।' },
  noVoice: { en: 'Voice isn’t available on this browser, so I’m showing the words.', bn: 'এই ব্রাউজারে ভয়েস নেই, তাই লেখা দেখাচ্ছি।' },
  mute: { en: 'Mute voice', bn: 'ভয়েস বন্ধ' },
  unmute: { en: 'Turn voice on', bn: 'ভয়েস চালু' },
  close: { en: 'Close Teria', bn: 'টেরিয়া বন্ধ করুন' },
};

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

  let vlang = getLang();
  let muted = store.get(MUTE_KEY) === '1';
  let token = 0;
  let state = 'intro';
  let started = false;
  let lastType = null;

  /* ── Voice engine ─────────────────────────────── */
  let server = null; // null = unknown, true/false after probe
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

  let audio, actx, analyser, raf;
  function unlockAudio() {
    if (!audio) { audio = new Audio(); audio.preload = 'auto'; }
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
    } catch { /* no analyser: orb uses its CSS pulse */ }
    try { speechSynthesis.getVoices(); } catch {}
  }

  function level(on) {
    cancelAnimationFrame(raf);
    box.classList.toggle('is-speaking', on);
    if (!on || !analyser) { orb.style.setProperty('--level', on ? 0.5 : 0); return; }
    const buf = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      analyser.getByteTimeDomainData(buf);
      let sum = 0;
      for (const v of buf) sum += (v - 128) ** 2;
      orb.style.setProperty('--level', Math.min(1, Math.sqrt(sum / buf.length) / 30).toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    tick();
  }

  function voices() { try { return speechSynthesis.getVoices(); } catch { return []; } }
  function pickVoice(lang) {
    const want = lang === 'bn' ? /^bn/i : /^en/i;
    const score = (v) =>
      (/natural|neural|online|premium|enhanced|wavenet/i.test(v.name) ? 4 : 0) +
      (/google/i.test(v.name) ? 2 : 0) +
      (lang === 'bn' && /BD/i.test(v.lang) ? 1 : 0) +
      (lang === 'en' && /en[-_](GB|US|IN)/i.test(v.lang) ? 1 : 0) +
      (/female|zira|aria|jenny|samantha|nabanita|libby|sonia|tanishaa|swara/i.test(v.name) ? 1 : 0);
    return voices().filter((v) => want.test(v.lang)).sort((a, b) => score(b) - score(a))[0] || null;
  }

  function renderCaption(text) {
    const words = text.split(/\s+/);
    caption.replaceChildren(...words.map((w, i) => h('span', { 'data-i': i }, `${w} `)));
    return words;
  }
  function mark(i) {
    $$('span', caption).forEach((s, j) => s.classList.toggle('on', j <= i));
  }
  const readTime = (text) => Math.min(7000, 1100 + text.length * 55);

  function stopVoice() {
    try { speechSynthesis.cancel(); } catch {}
    if (audio) { audio.pause(); audio.onended = null; }
    level(false);
  }

  async function say(id) {
    const my = token;
    const lang = vlang;
    const text = LINES[lang][id];
    if (!text) return;
    const words = renderCaption(text);
    note.hidden = true;
    if (muted) { mark(words.length); await sleep(readTime(text)); return; }

    await Promise.race([probe, sleep(1500)]);
    if (my !== token) return;
    if (server) {
      try {
        const url = await lineUrl(lang, id);
        if (my !== token) return;
        await new Promise((resolve, reject) => {
          audio.src = url;
          audio.ontimeupdate = () => audio.duration && mark(Math.floor((audio.currentTime / audio.duration) * words.length));
          audio.onended = () => { level(false); mark(words.length); resolve(); };
          audio.onerror = reject;
          audio.play().then(() => level(true), reject);
        });
        return;
      } catch { /* fall back to the device voice */ }
    }
    if (my !== token) return;
    const voice = 'speechSynthesis' in window ? pickVoice(lang) : null;
    if (!voice) {
      note.textContent = t(lang === 'bn' && pickVoice('en') ? UI.noBn : UI.noVoice);
      note.hidden = false;
      mark(words.length);
      await sleep(readTime(text));
      return;
    }
    await new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = lang === 'bn' ? 0.95 : 1;
      u.pitch = 1.05;
      let offset = 0;
      const starts = words.map((w) => { const s = offset; offset += w.length + 1; return s; });
      u.onboundary = (e) => { if (e.name === 'word' || e.charIndex != null) mark(starts.findLastIndex((s) => s <= e.charIndex)); };
      u.onstart = () => level(true);
      u.onend = u.onerror = () => { level(false); mark(words.length); resolve(); };
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      // Some mobile engines never fire onend: don't hang
      setTimeout(resolve, readTime(text) + 6000);
    });
  }

  /* ── Stages ─────────────────────────────────── */
  const icon = (id) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'i');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#${id}`);
    svg.append(use);
    return svg;
  };

  function chips() {
    return h('div', { class: 'g-chips' }, ...Object.keys(VOICE_TYPES).map((k) =>
      h('button', { type: 'button', class: `chip${getIndustry() === k ? ' is-hint' : ''}`, onclick: () => choose(k, 'tap') }, t(S.types[k]))));
  }

  function stage(next) {
    state = next;
    box.dataset.state = next;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (next === 'intro') {
      stageEl.replaceChildren(
        h('button', { type: 'button', class: 'btn btn-green full g-start', onclick: () => run() }, icon('i-play'), t(UI.start)),
        h('p', { class: 'g-hint' }, t(UI.anywhere)));
      caption.replaceChildren(h('span', { class: 'on' }, t({ en: "Hi! I'm Teria 👋 I can show you, out loud, how I'd answer your customers.", bn: 'হাই! আমি টেরিয়া 👋 আপনার কাস্টমারদের কীভাবে উত্তর দেব, মুখে বলে দেখাতে পারি।' })));
    } else if (next === 'talk') {
      stageEl.replaceChildren(h('button', { type: 'button', class: 'link g-skip', onclick: () => { token++; stopVoice(); ask(); } }, t(UI.skip)));
    } else if (next === 'ask') {
      const input = h('input', { class: 'g-type', placeholder: t(UI.type), maxlength: 60, 'aria-label': t(UI.type) });
      const form = h('form', { onsubmit: (e) => { e.preventDefault(); const v = input.value.trim(); if (v) choose(typeFromSpeech(v) || 'store', 'typed'); } }, input);
      stageEl.replaceChildren(
        SR ? h('button', { type: 'button', class: 'btn btn-green full g-mic', onclick: listen }, icon('i-mic'), t(UI.mic)) : null,
        SR ? h('p', { class: 'g-hint' }, t(UI.or)) : null,
        chips(),
        form);
    } else if (next === 'listening') {
      stageEl.replaceChildren(
        h('div', { class: 'g-listening' }, h('span', { class: 'g-dot' }), h('span', { id: 'g-heard' }, t(UI.listening))),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => { rec?.abort(); ask(false); } }, t(UI.stop)));
    } else if (next === 'demo') {
      stageEl.replaceChildren(h('p', { class: 'g-live' }, h('span', { class: 'g-dot' }), t(UI.live)));
    } else if (next === 'done') {
      const type = lastType || 'store';
      stageEl.replaceChildren(
        h('a', { class: 'btn btn-green full', href: waLink(`BOT — ${VOICE_TYPES[type].en} (from Teria voice demo)`), target: '_blank', rel: 'noopener', 'data-track': 'whatsapp_click', 'data-where': 'voice' }, icon('i-wa'), t(UI.wa)),
        h('div', { class: 'g-row' },
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => ask() }, t(UI.again)),
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'data-open': 'chat', onclick: () => { hide(false); } }, t(UI.ask))));
    }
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
    unlockAudio();
    started = true;
    const my = ++token;
    stopVoice();
    track('voice_start', { lang: vlang });
    stage('talk');
    await say(`hello_${dayPart()}`);
    if (my !== token) return;
    await say('intro');
    if (my !== token) return;
    ask();
  }

  async function ask(speak = true) {
    const my = ++token;
    stopVoice();
    stage('ask');
    if (speak) await say('ask');
    if (my !== token) return;
  }

  let rec = null;
  function listen() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    token++;
    stopVoice();
    unlockAudio();
    rec = new SR();
    rec.lang = vlang === 'bn' ? 'bn-BD' : 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    let heard = '';
    let chosen = false;
    stage('listening');
    rec.onresult = (e) => {
      const all = [...e.results].flatMap((r) => [...r].map((a) => a.transcript)).join(' ');
      heard = [...e.results].map((r) => r[0].transcript).join(' ');
      const el = $('#g-heard');
      if (el) el.textContent = `“${heard}”`;
      const type = typeFromSpeech(all);
      if (type && !chosen) { chosen = true; rec.stop(); choose(type, 'voice'); }
    };
    rec.onerror = () => {};
    rec.onend = () => {
      if (chosen) return;
      if (heard.trim()) { chosen = true; choose('store', 'voice'); return; }
      stage('ask');
      say('notheard');
    };
    try { rec.start(); } catch { stage('ask'); }
  }

  function waitFor(evt, ms) {
    return new Promise((resolve) => {
      const done = () => { document.removeEventListener(evt, done); resolve(); };
      document.addEventListener(evt, done);
      setTimeout(done, ms);
    });
  }

  async function choose(type, via) {
    unlockAudio();
    started = true;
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
      // Phones: bring the chat itself into view, below the docked Teria card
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
    prefetch([`hello_${dayPart()}`, 'intro', 'ask']);
  }
  function hide(remember = true) {
    token++;
    stopVoice();
    try { rec?.abort(); } catch {}
    box.classList.remove('is-in', 'is-docked');
    document.body.classList.remove('greeter-open');
    setTimeout(() => (box.hidden = true), 250);
    if (remember) store.set(OFF_KEY, String(Date.now()));
  }

  function setMute(m) {
    muted = m;
    store.set(MUTE_KEY, m ? '1' : '0');
    muteBtn.setAttribute('aria-pressed', String(m));
    muteBtn.setAttribute('aria-label', t(m ? UI.unmute : UI.mute));
    muteBtn.replaceChildren(icon(m ? 'i-mute' : 'i-vol'));
    if (m) stopVoice();
  }

  function setVlang(l) {
    vlang = l;
    $$('[data-vlang]', box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.vlang === l)));
  }

  $('#g-close').addEventListener('click', (e) => { e.stopPropagation(); hide(true); track('voice_close', { state }); });
  muteBtn.addEventListener('click', (e) => { e.stopPropagation(); setMute(!muted); });
  $$('[data-vlang]', box).forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    if (b.dataset.vlang === vlang && started) return;
    setVlang(b.dataset.vlang);
    if (state === 'intro' || state === 'talk') run();
    else if (state === 'ask') ask();
    else if (state === 'done') say('done');
  }));

  // Re-open from anywhere: [data-open="voice"]
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-open="voice"]')) return;
    e.preventDefault();
    show();
    run();
  });

  // First tap or key press anywhere starts her talking (browsers need it).
  const firstTouch = (e) => {
    if (box.hidden || started || state !== 'intro') return;
    if (e.target.closest?.('#g-close, #g-mute, [data-vlang], #chat-panel, #chat-fab, input, select, textarea')) return;
    if (e.type === 'keydown' && (e.key === 'Escape' || e.key === 'Tab')) return;
    run();
  };
  ['pointerup', 'keydown'].forEach((ev) => document.addEventListener(ev, firstTouch, { capture: true }));
  box.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(true); });

  onLang((l) => { if (!started) { setVlang(l); stage(state); } $('#g-sub').textContent = t(UI.sub); $('#g-close').setAttribute('aria-label', t(UI.close)); });

  // Start
  setVlang(vlang);
  setMute(muted);
  $('#g-sub').textContent = t(UI.sub);
  stage('intro');
  const off = Number(store.get(OFF_KEY) || 0);
  const quiet = Date.now() - off < QUIET_DAYS * 864e5;
  const forced = new URLSearchParams(location.search).has('teria');
  if (!quiet || forced) setTimeout(show, matchMedia('(max-width: 640px)').matches ? 2200 : 1400);
}
