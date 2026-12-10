// Netlify Function → shared handler in server/reviews.mjs
import { handleReviews } from '../../server/reviews.mjs';

export default (req, context) => handleReviews(req, context?.ip || req.headers.get('x-nf-client-connection-ip') || 'anon');
