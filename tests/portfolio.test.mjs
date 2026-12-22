import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { gallery, halloween, preview, reel } from "../app/media.ts";
import { GET } from "../app/api/google-rating/route.ts";

test("gallery has unique photos, six previews and only the two approved embedded videos", () => {
  const films = gallery.filter(item => "file" in item);
  assert.deepEqual(films.map(item => item.file), ["sizzle-reel", "halloween"]);
  assert.deepEqual(films, [reel, halloween]);
  assert.equal(new Set(gallery.map(item => item.src)).size, gallery.length);
  assert.equal(new Set(preview).size, 6);
  assert.ok(preview.every(item => gallery.includes(item) && !("file" in item)));
  for (const item of gallery) {
    assert.ok(item.alt.length > 0);
    assert.ok(existsSync("public" + item.src), item.src);
  }
  const files = readdirSync("public", { recursive: true });
  assert.deepEqual(files.filter(name => /\.(mp4|webm|mov|m4v)$/i.test(name))
    .map(name => name.replaceAll("\\", "/")).sort(), ["portfolio/halloween.mp4", "portfolio/sizzle-reel.mp4"]);
  assert.equal(reel.src, "/portfolio/reel-ending.png");
  assert.ok(existsSync("public" + halloween.portraitPoster));
  for (const film of films) assert.ok(existsSync(`public/portfolio/${film.file}.vtt`));
});

test("rating endpoint only uses one fixed location, returns fresh totals and fails silently", async (t) => {
  const get = (site = "same-origin") => GET(new Request("https://example.org/api/google-rating?placeId=other", {
    headers: { "sec-fetch-site": site },
  }));
  const original = { ...process.env };
  t.after(() => {
    for (const key of ["GOOGLE_PLACES_API_KEY", "GOOGLE_PLACE_ID"]) {
      if (original[key] === undefined) delete process.env[key];
      else process.env[key] = original[key];
    }
  });
  delete process.env.GOOGLE_PLACES_API_KEY;
  const api = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  assert.equal((await get()).status, 204);
  process.env.GOOGLE_PLACES_API_KEY = "fixture";
  process.env.GOOGLE_PLACE_ID = "business";
  assert.equal((await get("cross-site")).status, 204);
  assert.equal(api.mock.callCount(), 0);
  for (const userRatingCount of [20, 21]) {
    api.mock.mockImplementation(async () => Response.json({ rating: 4.9, userRatingCount, reviews: [] }));
    const response = await get();
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.deepEqual(await response.json(), { rating: 4.9, userRatingCount });
    const [url, options] = api.mock.calls.at(-1).arguments;
    assert.equal(url, "https://places.googleapis.com/v1/places/business");
    assert.equal(options.headers["X-Goog-FieldMask"], "rating,userRatingCount");
    assert.equal(options.cache, "no-store");
  }
  for (const fallback of [
    () => new Response(null, { status: 429 }),
    () => new Response("invalid JSON"),
    () => Response.json({ rating: 8, userRatingCount: 42 }),
    () => Response.json({ rating: 5, userRatingCount: -1 }),
    () => { throw new Error("offline"); },
  ]) {
    api.mock.mockImplementation(fallback);
    assert.equal((await get()).status, 204);
  }
});
