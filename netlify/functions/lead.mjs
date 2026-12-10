// Netlify Function → shared handler in server/lead.mjs
import { handleLead } from '../../server/lead.mjs';

export default (req, context) => handleLead(req, context?.ip || req.headers.get('x-nf-client-connection-ip') || 'anon');
