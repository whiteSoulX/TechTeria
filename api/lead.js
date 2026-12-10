// Vercel Function → shared handler in server/lead.mjs
import { handleLead } from '../server/lead.mjs';

export function POST(req) { return handleLead(req); }
export function GET(req) { return handleLead(req); }
