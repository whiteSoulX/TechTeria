// Vercel Function → shared handler in server/reviews.mjs
import { handleReviews } from '../server/reviews.mjs';

export function GET(req) { return handleReviews(req); }
