/**
 * GET /api/reviews — your real Google reviews, live.
 *
 * Set (Netlify or Vercel environment variables):
 *   GOOGLE_PLACES_API_KEY  (Google Cloud → enable "Places API (New)", restrict the key to it)
 *   GOOGLE_PLACE_ID        (find it with Google's Place ID Finder)
 * Google returns up to 5 reviews. Without the keys this returns 404 and the
 * site reads public/reviews.json instead.
 */
const json = (status, body, cache = 'no-store') =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': cache } });

export async function handleReviews() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  if (!key || !id) return json(404, { error: 'not_configured' });

  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri',
      },
    });
    if (!r.ok) throw new Error(`places ${r.status}`);
    const p = await r.json();
    const reviews = (p.reviews || []).map((rv) => ({
      author: rv.authorAttribution?.displayName || 'Google user',
      authorUrl: rv.authorAttribution?.uri || '',
      avatar: rv.authorAttribution?.photoUri || '',
      rating: rv.rating,
      text: rv.originalText?.text || rv.text?.text || '',
      date: rv.publishTime || '',
      relative: rv.relativePublishTimeDescription || '',
      source: 'google',
      link: rv.googleMapsUri || p.googleMapsUri || '',
    }));
    return json(
      200,
      { rating: p.rating, total: p.userRatingCount, url: p.googleMapsUri, reviews, attribution: 'Reviews from Google' },
      'public, max-age=3600, s-maxage=21600',
    );
  } catch (e) {
    console.error('reviews error', e.message);
    return json(502, { error: 'upstream' });
  }
}
