import { test } from "node:test";
import assert from "node:assert/strict";
import { getStoreProduct, formatStorePrice } from "../../lib/store.ts";

test("introductory starter price and unchanged creator price come from the shared catalog", () => {
  const starter = getStoreProduct("pet-video-starter-pack")!;
  const creator = getStoreProduct("pet-creator-pack")!;
  assert.equal(starter.priceKrw, 9900);
  assert.equal(Math.round(starter.priceUsd * 100), 699);
  assert.equal(formatStorePrice(starter.priceKrw, "ko"), "₩9,900");
  assert.equal(formatStorePrice(starter.priceKrw, "en", starter.priceUsd), "$6.99");
  assert.equal(creator.priceKrw, 49000);
  assert.equal(creator.priceUsd, 34.99);
  assert.equal(getStoreProduct("free-pet-video-prompt")!.priceKrw, 0);
});
