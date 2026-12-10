// Netlify Function → shared handler in server/tts.mjs
import { handleTts } from '../../server/tts.mjs';

export default (req, context) => handleTts(req, context?.ip || req.headers.get('x-nf-client-connection-ip') || 'anon');
