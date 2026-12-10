// Vercel Function → shared handler in server/chat.mjs
import { handleChat } from '../server/chat.mjs';

const ip = (req) => (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'anon';
export function POST(req) { return handleChat(req, ip(req)); }
export function GET(req) { return handleChat(req); }
