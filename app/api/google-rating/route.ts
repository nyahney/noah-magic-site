// The public endpoint only serves Noah's listing. Never cache Places content.
export async function GET(request: Request) {
  const headers = { "Cache-Control": "private, no-store" };
  const unavailable = () => new Response(null, { status: 204, headers });
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return unavailable();
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return unavailable();

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount",
        },
        signal: AbortSignal.timeout(3500),
        cache: "no-store",
      },
    );
    if (!response.ok) return unavailable();
    const { rating, userRatingCount } = await response.json();
    if (!Number.isFinite(rating) || rating < 1 || rating > 5 ||
        !Number.isSafeInteger(userRatingCount) || userRatingCount < 1) return unavailable();

    return Response.json({ rating, userRatingCount }, { headers });
  } catch {
    return unavailable();
  }
}
