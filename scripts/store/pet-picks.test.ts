import { test } from "node:test";
import assert from "node:assert/strict";
import { petPicks, resolvePetPickLink, validCoupangAffiliateLink, verifiedCoupangLinks } from "../../lib/petPicks.ts";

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
