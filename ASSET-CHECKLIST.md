# Cinematic redesign — asset checklist

The site is a local development concept on `testing-redesign-astra-2`. Expand the numbered Design notes in the page to see each placeholder's purpose. These notes and the recognition slots are intentionally visible in both development and preview builds until the final content is approved.

| ID | Placement and purpose | Current stand-in | Final asset / specification | Release decision |
| --- | --- | --- | --- | --- |
| 01 | Hero: immediately establish Noah as the performer | Existing smiling blue-jacket portrait | Portrait orientation, ideally at least 2400 px tall; full upper body, uncropped hands and shoulders, clean background or transparent cutout. Neutral/dark wardrobe and lighting that separates face and jacket from the background. Supply the unedited original. Desktop places Noah on the right; mobile needs a separate crop that preserves the face. | Replace, or explicitly approve the existing portrait and remove the note. |
| 02 | Hero atmosphere: add movement without competing with the name | Low-contrast event photograph | 8–12 seconds, landscape 16:9, 1920×1080 master. Two or three clear human reactions with stable framing and space for overlay text. No text baked into footage. Silent loop; use a compressed web version only after review. Keep the static poster for reduced motion, data saving and mobile constraints. | Optional enhancement; the static design is complete. No video is currently downloaded in the hero. |
| 03 | Signature film: demonstrate the full event experience | Existing YouTube reel qsaYrkshqNM | Landscape 16:9 master, ideally 1080p or higher. A focused film combining Noah's personality, comprehensible performance moments, strong reactions and event atmosphere. Supply a clean 16:9 poster still; keep the strongest faces inside the central 60% for mobile crops. | Existing video can remain if approved. Recheck embedded playback on the eventual preview/deployment domain; the in-app localhost embed returned unavailable, while the direct YouTube page resolved the reel. The direct-watch fallback is retained. |
| 04.1 | Corporate section | Outdoor reception photograph | Landscape, at least 2000 px wide. Noah clearly interacting with adult guests at a confirmed corporate reception or company celebration. Avoid inferring an affiliation from clothing or venue. | Confirm context or replace. |
| 04.2 | Private celebrations section | Evening guest-reaction photograph | A landscape or 4:5 reaction photograph from a confirmed private celebration. Preserve Noah and two or more clear guest reactions. | Confirm context; current photograph can remain if appropriate. |
| 04.3 | Weddings section | Formally dressed reception group | Confirmed wedding/cocktail-hour photograph, ideally 2000 px wide with guests reacting and Noah visible. Current image is not asserted to depict a wedding. | Replace or verify the setting. |
| 04.4 | Bar/Bat Mitzvah section | Young guests reacting around a table | Confirmed mitzvah photograph with strong teen/family reactions; wide original with room for a 6:5 mobile crop. | Confirm event and permission to use, or replace. |
| 05 | Future client / venue recognition | Explicitly labeled text slots | Confirmed names and authorized SVG or transparent PNG logos. Supply the nature of the relationship so captions do not imply an endorsement that was not given. | Optional. Remove the whole section if no substantiated material is supplied. Never publish the placeholder slots. |
| 06 | Personal introduction | Short working first-person introduction | Noah's wording for how he got started, what he loves about performing and one specific personal detail. Confirm the existing 15-year claim at launch. | Review the first-person copy and remove the note. |

## Existing material retained

- All original media and image URLs, the optimized WebP library, both original YouTube IDs, three original attributed testimonials, Google review destination, phone, email and Instagram.
- Public routes: `/`, `/gallery`, `/contact`.
- Formspree endpoint and existing field names. Name, email, event location and event type are required. Date, phone, guest count and message remain optional.

## Before public release

Resolve the required photo-context notes and personal copy. Remove resolved Design notes; either populate the recognition band with substantiated material or remove it. Verify the video embed on the target domain and manually confirm a real form delivery only when authorized. Keep the local preview unshared until these content decisions are complete. No deployment is part of this implementation.
