import { test } from "node:test";
import assert from "node:assert/strict";
import { getStoreProduct, formatStorePrice, formatProductPrice, storeProducts, storeCategories } from "../../lib/store.ts";

test("introductory starter price and revised creator price come from the shared catalog", () => {
  const starter = getStoreProduct("pet-video-starter-pack")!;
  const creator = getStoreProduct("pet-creator-pack")!;
  assert.equal(starter.priceKrw, 9900);
  assert.equal(Math.round(starter.priceUsd * 100), 699);
  assert.equal(formatStorePrice(starter.priceKrw, "ko"), "₩9,900");
  assert.equal(formatStorePrice(starter.priceKrw, "en", starter.priceUsd), "$6.99");
  assert.equal(creator.priceKrw, 29000);
  assert.equal(creator.priceUsd, 19.99);
  assert.equal(getStoreProduct("free-pet-video-prompt")!.priceKrw, 0);
});

test("catalog categories and product types are stable and distinct",()=>{
 assert.equal(new Set(storeProducts.map(p=>p.id)).size,storeProducts.length);
 assert.equal(new Set(storeProducts.map(p=>p.slug)).size,storeProducts.length);
 assert.equal(storeCategories.length,4);
 for(const [slug,category,price] of [["pet-business-content-kit","business",39000],["pet-care-record-kit","care",9900],["custom-pet-photo-album","custom",49000]] as const){
  const p=getStoreProduct(slug)!;assert.equal(p.category,category);assert.equal(p.priceKrw,price);assert.equal(p.koreanOnly,true);
  assert.equal(formatProductPrice(p,"en"),formatProductPrice(p,"ko"));
 }
 assert.equal(getStoreProduct("custom-pet-photo-album")!.kind,"custom-service");
});
