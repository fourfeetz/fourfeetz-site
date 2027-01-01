import { test } from "node:test";
import assert from "node:assert/strict";
import { petPicks, resolvePetPickLink, validCoupangAffiliateLink, verifiedCoupangLinks, validCoupangProductImage } from "../../lib/petPicks.ts";

test("four distinct, bilingual picks have direct official product URLs and no fabricated affiliate links", () => {
  assert.equal(petPicks.length, 4);
  assert.equal(new Set(petPicks.map(p => p.slug)).size, 4);
  for (const p of petPicks) {
    assert.ok(p.name.ko && p.name.en && p.check.ko && p.check.en);
    assert.match(p.directUrl, /^https:\/\/www\.coupang\.com\/vp\/products\/\d+\?itemId=\d+&vendorItemId=\d+$/);
    assert.equal(resolvePetPickLink(p, undefined).href, p.directUrl);
    assert.equal(resolvePetPickLink(p, undefined).affiliate, false);
  }
});
test("only explicit Coupang Partners links enable affiliate mode", () => {
  const p = petPicks[0];
  const valid = "https://link.coupang.com/a/abc123";
  assert.equal(validCoupangAffiliateLink(valid), true);
  assert.deepEqual(resolvePetPickLink(p, valid), {href:valid,affiliate:true});
  for (const url of ["https://www.coupang.com/vp/products/123", "http://link.coupang.com/a/abc", "https://link.coupang.com.evil.test/a/abc", "https://link.coupang.com@evil.test/a/abc", "https://link.coupang.com/re/AFYOUTUBE?a=b", "javascript:alert(1)", "https://link.coupang.com/a/", "https://link.coupang.com/a/abc?redirect=https://evil.test"]) {
    assert.equal(validCoupangAffiliateLink(url), false);
    assert.equal(resolvePetPickLink(p,url).affiliate,false);
  }
});

test("five owner-provided affiliate links are distinct and use only the approved Coupang shortlink host", () => {
  assert.equal(verifiedCoupangLinks.length, 5);
  assert.equal(new Set(verifiedCoupangLinks.map(p => p.href)).size, 5);
  assert.deepEqual(verifiedCoupangLinks.map(p => p.href), [
    "https://link.coupang.com/a/jWQEjU7wbc",
    "https://link.coupang.com/a/jWQQNY1Gsm",
    "https://link.coupang.com/a/jWQTPBSE6m",
    "https://link.coupang.com/a/jWQV3gHuE0",
    "https://link.coupang.com/a/jWQXadGzYq",
  ]);
  assert.ok(verifiedCoupangLinks.every(p => validCoupangAffiliateLink(p.href)));
});

test("owner screenshot titles and options are displayed in the supplied link order", () => {
  assert.deepEqual(verifiedCoupangLinks.map(p => p.name.ko), [
    "하웃 강아지 두꺼운 배변패드 71g",
    "탐사 실속형 배변패드",
    "독스랩 강아지 패딩 하네스 산책 조끼",
    "리카리카 강아지 커들리 히트 패딩",
    "티파스펫 VPetBr 강아지 디자이너 하네스 패딩 롱코트",
  ]);
  assert.ok(verifiedCoupangLinks.every(p => p.option.ko && p.option.en && p.name.en));
});

test("official merchant thumbnail is tied to the product banner's exact product ID", () => {
  const coat = verifiedCoupangLinks.find(p => p.slug === "coupang-9267624246");
  assert.ok(coat && validCoupangProductImage(coat.image));
  assert.equal(validCoupangProductImage("https://example.com/product.jpg"), false);
  assert.equal(validCoupangProductImage("https://thumbnail11.coupangcdn.com.evil.test/thumbnails/remote/212x212ex/image/product.jpg"), false);
  assert.equal(validCoupangProductImage("http://thumbnail11.coupangcdn.com/thumbnails/remote/212x212ex/image/product.jpg"), false);
});

test("four product images from verified official banners match their product IDs", () => {
  assert.deepEqual(verifiedCoupangLinks.filter(p => validCoupangProductImage(p.image)).map(p => p.slug), [
    "coupang-8321608024", "coupang-7299719601", "coupang-8482755750", "coupang-9267624246",
  ]);
  assert.equal(verifiedCoupangLinks.find(p => p.slug === "coupang-8423144896")?.image, undefined);
});
