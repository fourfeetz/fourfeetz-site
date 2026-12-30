import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync } from "node:fs";
import { getStoreProduct, productImage, productPreview } from "../../lib/store.ts";
import { featuredStoreProducts, getStoreProductGuide, storeProductJsonLd } from "../../lib/storeDiscovery.ts";

test("featured products have locale-specific covers, free previews and published guide paths",()=>{
  for(const item of featuredStoreProducts){
    const product=getStoreProduct(item.slug)!;
    for(const language of ["ko","en"] as const){
      const cover=productImage(product,language);
      assert.match(cover,new RegExp(`-cover-${language}\\.(png|jpg)$`));
      const preview=productPreview(product,language)!;
      assert.match(preview.downloadHref!,new RegExp(`-preview-${language}\\.pdf$`));
      const guide=getStoreProductGuide(item.slug,language)!;
      assert.equal(guide.href,`${language==="ko"?"/ko":""}/insights/${item.guide}`);
      assert.ok(existsSync(new URL(`../..${guide.href.startsWith("/ko")?"/app":"/app"}${guide.href}/page.tsx`,import.meta.url)));
    }
  }
});

test("digital schemas accurately reflect locale prices and verified live checkout; album is a service",()=>{
  const expected = {"pet-care-record-kit":[9900,6.99],"pet-business-content-kit":[39000,26.99],"custom-pet-photo-album":[49000,34.99]} as const;
  for(const {slug} of featuredStoreProducts){
    const product=getStoreProduct(slug)!;
    for(const language of ["ko","en"] as const){
      const ko=language==="ko";
      for(const live of [false,true]){
        const schema=storeProductJsonLd(product,language,productImage(product,language),live);
        const json=JSON.stringify(schema);
        const [breadcrumb,item]=schema["@graph"];
        assert.equal(breadcrumb["@type"],"BreadcrumbList");
        assert.equal(item["@type"],product.kind==="custom-service"?"Service":"Product");
        assert.ok("offers" in item && item.offers);
        assert.equal(item.offers.price,expected[slug][ko?0:1]);
        assert.equal(item.offers.priceCurrency,ko?"KRW":"USD");
        assert.equal(item.url,`https://fourfeetz.com${ko?"/ko":""}/store/${slug}`);
        if(product.kind==="custom-service"){
          assert.doesNotMatch(json,/InStock|OutOfStock/);
        }else{
          assert.ok("availability" in item.offers);
          assert.equal(item.offers.availability,`https://schema.org/${live?"InStock":"OutOfStock"}`);
        }
        assert.doesNotMatch(json,/aggregateRating|"review"/);
      }
    }
  }
});
