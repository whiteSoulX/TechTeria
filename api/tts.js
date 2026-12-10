// Vercel Function → shared handler in server/tts.mjs
import { handleTts } from '../server/tts.mjs';

export function GET(req) { return handleTts(req); }
