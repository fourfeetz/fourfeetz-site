import { test } from "node:test";
import assert from "node:assert/strict";
import { getStoreProduct, formatStorePrice, formatProductPrice, productImage, productPreview, storeProducts, storeCategories } from "../../lib/store.ts";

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
 for(const [slug,category,price,usd] of [["pet-business-content-kit","business",39000,26.99],["pet-care-record-kit","care",9900,6.99],["custom-pet-photo-album","custom",49000,34.99]] as const){
  const p=getStoreProduct(slug)!;assert.equal(p.category,category);assert.equal(p.priceKrw,price);assert.notEqual(p.koreanOnly,true);
  assert.equal(p.priceUsd,usd);
  assert.equal(formatProductPrice(p,"en"),"$"+usd.toFixed(2));
  assert.equal(formatProductPrice(p,"ko"),"₩"+price.toLocaleString("en-US"));
  assert.match(productImage(p,"ko"),/-ko\.(png|jpg)$/);
  assert.match(productImage(p,"en"),/-en\.(png|jpg)$/);
  assert.match(productPreview(p,"ko")!.downloadHref!,/-ko\.pdf$/);
  assert.match(productPreview(p,"en")!.downloadHref!,/-en\.pdf$/);
 }
 assert.equal(getStoreProduct("custom-pet-photo-album")!.kind,"custom-service");
});
