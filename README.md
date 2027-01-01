# Noah Yahney

The Next.js App Router serves Home at `/`, Gallery at `/gallery`, Contact at `/contact` and Privacy & Terms at `/policies`. Set the public origin in `app/origin.ts`.

## Local development

Run `npm ci`, then `npm run dev` to open [localhost:3000](http://localhost:3000). Use Node 24 for the built-in TypeScript test runner. Check changes with `node --test tests/portfolio.test.mjs`, `npm run lint`, `npm run build` and `npm start`.

## Portfolio

- Use only Noah's own photos. Curate the gallery and six homepage selections in `app/media.ts` for flattering expressions, guest reactions and clear participation. There is no photo quota. Keep descriptive alt text and check faces at mobile and desktop widths. The homepage opens with the reception laughter photo, followed by the cocktail table mind reading and the guest holding a playing card. Keep the three responsive reception AVIF sizes in sync with the opening image. The events section uses Tyler BM (142) from the October 24, 2026 party.
- Only two approved performances are served. The web copies in `public/portfolio` are `sizzle-reel.mp4` from `Noah-Yahney-Sizzle-Reel-V19-Updated-Logo.mp4` (the V19 cut with the current logo on both title cards) and `halloween.mp4` from `MagicOfNoah Halloween 2023 (v1).mp4`. Both retain the complete original timeline and audio. The sizzle poster shows the closing logo at 92.08 seconds. The portrait poster is a frame from Halloween Magic at 39.5 seconds. Preserve the matching English WebVTT tracks. Use native playback with no links out to a video service. Keep draft films out of `public`.
- Set `SIZZLE_REEL_UPLOAD_DATE` at build time only if the actual publication date is known in ISO 8601 format. Otherwise the video metadata is omitted.
- Use the approved ivory and gold artwork in the header, footer, homepage divider, icons and share images. Keep the two gaps below the arch and the gap between the N and the base. The legacy public PNG paths also serve this artwork. Page-specific share images use `public/portfolio/<page>-share.jpg` at 1200 × 630.

## Google rating

The nine selected review excerpts in `app/testimonials.tsx` come from the original site and Google Business Profile review notifications. Keep excerpts verbatim. The five stars beneath each quote refer to the verified individual rating. The Google rating and count are separate and never hard-coded.

1. In the Google Cloud project for the business, enable billing and Places API (New). Confirm the Place ID for **Noah Yahney Magic & Mentalism** using the [Place ID finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
2. Restrict a server API key to Places API (New) and the server’s outbound IPs where fixed IPs are available. Set [quota limits and billing alerts](https://developers.google.com/maps/billing-and-pricing/manage-costs) before activation. The Place Details Enterprise tier applies. A budget alert alone does not cap charges.
3. Configure `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` as private environment variables in Vercel. For local testing use `.env.local` and restart the server. Never prefix either variable with `NEXT_PUBLIC_`. Redeploy only when ready.
4. Scroll to the testimonials. Verify the result against the correct Google listing, including Google Maps attribution. The site requests only `rating,userRatingCount` once when the Google reviews link enters view. The fixed-location endpoint `GET /api/google-rating` returns these two fields without caching or responds with HTTP 204 if disabled or unavailable. The original Google reviews link and handpicked quotes always remain available.

## Release checks

- Confirm permission for photographs, recognizable guests and testimonials before publication. Test both embedded players and keyboard, touch, reduced motion and focus restoration in the gallery.
- The inquiry form uses the live Formspree endpoint even during local previews. Intercept the request during automated tests.
- Vercel metrics are enabled only when `NEXT_PUBLIC_VERCEL_ENV` is `production`. Video events measure how often visitors open a player. Keep personal data out of event properties.
- Monitor mobile Core Web Vitals at the 75th percentile. Target LCP at or below 2.5 seconds, INP at or below 200 milliseconds and CLS at or below 0.1.
