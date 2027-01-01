import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { petLifePromos } from "../../lib/petLifePromos.ts";

const expected = ["emergency-vets", "benefits", "facilities", "funerals", "local-prices", "life-checklist"];

test("the six approved pet-life features appear in the agreed menu order", () => {
  assert.deepEqual(petLifePromos.map((promo) => promo.slug), expected);
});

test("every promo has Korean and English information, a valid unique published YouTube ID or an empty unpublished ID, a matching feature route and poster", () => {
  const published = [];
  for (const promo of petLifePromos) {
    assert.ok(promo.title.en && promo.title.ko && promo.description.en && promo.description.ko);
    if (promo.youtubeId) {
      assert.match(promo.youtubeId, /^[A-Za-z0-9_-]{11}$/);
      published.push(promo.youtubeId);
    }
    for (const prefix of ["app", "app/ko"]) {
      assert.ok(existsSync(`${prefix}/pet-life/${promo.slug}/page.tsx`));
    }
    const poster = readFileSync(`public/images/pet-life-promos/${promo.slug}.webp`);
    assert.equal(poster.subarray(0, 4).toString(), "RIFF");
    assert.equal(poster.subarray(8, 12).toString(), "WEBP");
  }
  assert.ok(published.length >= 3);
  assert.equal(new Set(published).size, published.length);
});
