# Noah Yahney — cinematic redesign

Implemented locally on `testing-redesign-astra-2`. This direction supersedes the prior ivory/editorial concept. No deployment has been performed.

## Design

A dark, portrait-led opening with an oversized Oswald wordmark, warm ivory, champagne gold and a concise promise: **Impossible. Up close.** Real event photography and varied image proportions establish the atmosphere. An ivory review section provides contrast before the personal introduction, gallery feature and practical FAQs.

The homepage supports a balanced mix of corporate events, private celebrations, weddings and Bar/Bat Mitzvahs, with close-up and strolling magic as the offering. Cocktail hours and holiday parties are contexts within those occasions.

Fonts are locally hosted: Oswald variable, Manrope regular/semibold and Instrument Serif. Licenses live beside the font files. There is no font CDN dependency.

## Development placeholders

Expandable numbered Design notes identify the hero portrait, future atmospheric footage, signature reel, event photo contexts, client/venue recognition and first-person copy. See [ASSET-CHECKLIST.md](ASSET-CHECKLIST.md) for orientations, crop requirements and release decisions. Placeholders remain visible in preview builds intentionally. Resolve or remove them before public release.

The opening remains static until footage is supplied. The current image treatment is CSS-only; original media has not been altered.

## Continuity and behavior

- The original three routes, original media URLs, 22 optimized gallery photographs, two video IDs, three testimonials, review destination, contact details and Formspree field names remain.
- Video players are created after interaction and unmounted on close. Native dialogs support Escape, keyboard focus and scroll locking; gallery navigation supports arrow keys and swipe.
- Mobile navigation closes on selection and Escape. The contact form is placed before supporting contact details on phones.
- Form submission retains the native POST fallback, pending state, duplicate-request guard, 20-second timeout and retryable errors. Successful submission focuses the acknowledgment after the DOM commits.
- No new backend, analytics service or runtime package dependency was added. Temporary QA dependencies and scripts are outside the repository.
- Page metadata, canonical URLs, sitemap, robots, Person/Service structured data and FAQ structured data remain.

## Verification

- Production build and TypeScript passed.
- Seven mocked form scenarios passed: field contract, pending/duplicate protection, success focus, another inquiry, HTTP failure, network/abort failure and timeout. No live inquiries were sent.
- Three reduced-motion scenarios passed: initial reduced-motion visibility, normal offscreen observation and changing the preference while mounted.
- Browser review at 390 px, 768 px and 1440 px covered all three pages. Mobile navigation, Escape/focus restoration, gallery arrow navigation, review controls and exclusive FAQ expansion were checked.
- Production HTTP checks passed for three routes and 30 media/font assets. Canonicals, structured data, one h1 per page, four occasions, six FAQs and 22 gallery entries were checked. Initial HTML contains no video iframe.
- Sample 640 px image sizes: portrait 52.1 KB, adult reaction 35.9 KB, reel poster 36.3 KB.
- Warm local homepage HTTP response median: 2.7 ms across five requests. This measures the local production server only; it is not Lighthouse or a real-user Core Web Vitals result.
- The direct YouTube reel page resolved with its title and 1:11 duration, but the privacy-enhanced embed returned unavailable in the in-app localhost preview. Recheck embedded playback on the final host. A direct-watch fallback remains available.

