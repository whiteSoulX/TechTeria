/**
 * GET /api/tts?line=<id>&lang=en|bn — Teria's natural voice as MP3.
 *
 * Only speaks the fixed lines in src/voice-lines.js (no free text), and
 * each one is cached by the CDN for a year, so a line is made only once.
 * Uses the first key it finds (Netlify or Vercel environment variables):
 *   GOOGLE_TTS_API_KEY   Google Cloud Text-to-Speech (natural Bangla, cheapest)
 *   OPENAI_API_KEY       OpenAI speech
 *   GEMINI_API_KEY       Gemini speech (the key the old site already had)
 * With none set: 501, and the browser uses the device's own voice.
 * GET /api/tts?probe=1 answers 200 when a provider is set.
 */
import { Mp3Encoder } from '@breezystack/lamejs';
import { LINES } from '../src/voice-lines.js';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const b64 = (s) => Buffer.from(s, 'base64');

function provider() {
  const e = process.env;
  if (e.GOOGLE_TTS_API_KEY) return 'google';
  if (e.OPENAI_API_KEY) return 'openai';
  if (e.GEMINI_API_KEY) return 'gemini';
  return null;
}

async function google(text, lang) {
  const voice = lang === 'bn'
    ? { languageCode: 'bn-IN', name: process.env.GOOGLE_TTS_VOICE_BN || 'bn-IN-Wavenet-A' }
    : { languageCode: 'en-US', name: process.env.GOOGLE_TTS_VOICE_EN || 'en-US-Neural2-F' };
  const r = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${process.env.GOOGLE_TTS_API_KEY}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ input: { text }, voice, audioConfig: { audioEncoding: 'MP3', speakingRate: lang === 'bn' ? 0.97 : 1.02 } }),
  });
  if (!r.ok) throw new Error(`google tts ${r.status}`);
  return b64((await r.json()).audioContent);
}

async function openai(text, lang) {
  const r = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: process.env.OPENAI_TTS_MODEL || 'gpt-4o-mini-tts',
      voice: process.env.OPENAI_TTS_VOICE || 'nova',
      input: text,
      instructions: lang === 'bn' ? 'Speak natural Bangladeshi Bangla, warm and friendly.' : 'Warm, friendly and upbeat, like a helpful shop assistant.',
      response_format: 'mp3',
    }),
  });
  if (!r.ok) throw new Error(`openai tts ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
}

function pcmToMp3(pcm, rate) {
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.byteLength / 2));
  const enc = new Mp3Encoder(1, rate, 64);
  const out = [];
  for (let i = 0; i < samples.length; i += 1152) {
    const chunk = enc.encodeBuffer(samples.subarray(i, i + 1152));
    if (chunk.length) out.push(Buffer.from(chunk));
  }
  const end = enc.flush();
  if (end.length) out.push(Buffer.from(end));
  return Buffer.concat(out);
}

async function gemini(text, lang) {
  const model = process.env.GEMINI_TTS_MODEL || 'gemini-2.5-flash-preview-tts';
  const style = lang === 'bn'
    ? 'Read this aloud in natural Bangladeshi Bangla, warm, friendly and clear, at a relaxed pace:'
    : 'Read this aloud in a warm, friendly, upbeat voice, like a helpful shop assistant:';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${style}\n${text}` }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: process.env.GEMINI_TTS_VOICE || 'Aoede' } } },
      },
    }),
  });
  if (!r.ok) throw new Error(`gemini tts ${r.status}`);
  const d = await r.json();
  const part = d.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part) throw new Error('gemini tts: no audio');
  const rate = Number(/rate=(\d+)/.exec(part.inlineData.mimeType || '')?.[1] || 24000);
  return pcmToMp3(b64(part.inlineData.data), rate);
}

export async function handleTts(req) {
  if (req.method !== 'GET') return json(405, { error: 'method' });
  const p = provider();
  const q = new URL(req.url).searchParams;
  if (q.has('probe')) return p ? json(200, { provider: p }) : json(501, { error: 'not_configured' });
  if (!p) return json(501, { error: 'not_configured' });

  const lang = q.get('lang') === 'bn' ? 'bn' : 'en';
  const text = LINES[lang][q.get('line') || ''];
  if (!text) return json(404, { error: 'unknown_line' });

  try {
    const mp3 = p === 'google' ? await google(text, lang) : p === 'openai' ? await openai(text, lang) : await gemini(text, lang);
    return new Response(mp3, {
      status: 200,
      headers: {
        'content-type': 'audio/mpeg',
        'cache-control': 'public, max-age=604800, s-maxage=31536000, immutable',
      },
    });
  } catch (e) {
    console.error('tts error', e.message);
    return json(502, { error: 'upstream' });
  }
}
