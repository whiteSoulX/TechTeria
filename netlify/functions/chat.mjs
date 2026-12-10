// Netlify Function → shared handler in server/chat.mjs
import { handleChat } from '../../server/chat.mjs';

export default (req, context) => handleChat(req, context?.ip || req.headers.get('x-nf-client-connection-ip') || 'anon');
