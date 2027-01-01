import { test } from "node:test";
import assert from "node:assert/strict";
import { customServiceSlugs, customStoreServices, getCustomStoreService, customServiceJsonLd, servicePrice, servicePath } from "../../lib/customStoreServices.ts";
import { getStoreProduct, storeProductSlugs } from "../../lib/store.ts";

test("three services match the approved package prices, scope and time", ()=>{
  const expected={
    "video-localization": [[12000,2],[22000,3],[39000,4]],
    "english-catalog-design":[[19000,2],[49000,3],[89000,5]],
    "fillable-pdf-excel":[[9000,2],[19000,3],[39000,5]]
  };
  assert.deepEqual(customServiceSlugs,Object.keys(expected));
  for(const service of customStoreServices){
    assert.deepEqual(service.packages.map(p=>[p.priceKrw,p.days]),expected[service.slug as keyof typeof expected]);
    assert.deepEqual(service.packages.map(p=>p.id),["standard","deluxe","premium"]);
    assert.equal(getStoreProduct(service.slug),undefined, "Consultations must not enter the paid-download checkout catalog");
    assert.equal(storeProductSlugs.includes(service.slug),false);
    assert.ok(service.cover.ko.endsWith("-ko.jpg"));
    assert.ok(service.cover.en.endsWith("-en.jpg"));
    for (const language of ["ko","en"] as const){
      const schema=customServiceJsonLd(service,language);
      assert.equal(schema["@type"],"Service");
      assert.equal(schema.url,"https://fourfeetz.com"+servicePath(service.slug,language));
      assert.deepEqual(schema.offers.map(o=>[o.priceCurrency,o.price]),service.packages.map(p=>["KRW",p.priceKrw]));
      assert.ok(service.name[language]);
      assert.ok(service.preparation.every(item=>item[language]));
      assert.ok(service.packages.every(p=>p.deliverables.every(d=>d[language])));
    }
  }
  assert.equal(getCustomStoreService("nonexistent"),undefined);
  assert.equal(servicePrice(12000,"ko"),"12,000원");
  assert.equal(servicePrice(12000,"en"),"KRW 12,000");
});
