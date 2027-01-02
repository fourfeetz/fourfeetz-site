import assert from "node:assert/strict";
import test from "node:test";
import { vetListings } from "../../lib/pet-life/emergencyVets.ts";
import { isRegionalVetSlug, regionalVetGuides, regionalVetPath, regionalVetPaths, regionalVetRecords, regionalVetSlugs } from "../../lib/pet-life/regionalVets.ts";

test("regional pages are a finite curated set, not a page for each region or unverified area", () => {
  assert.deepEqual(regionalVetSlugs, ["busan", "seoul", "gyeonggi"]);
  for (const value of ["gimhae", "gyeongnam", "toString", "__proto__", "unknown"]) assert.equal(isRegionalVetSlug(value), false);
  assert.equal(new Set(regionalVetPaths).size, 3);
  for (const slug of regionalVetSlugs) {
    assert.equal(regionalVetPath(slug), "/pet-life/emergency-vets/" + slug);
    assert.equal(regionalVetPath(slug, "ko"), "/ko" + regionalVetPath(slug));
  }
});

test("every regional page contains real source-backed emergency listings and separates non-emergency records", () => {
  for (const slug of regionalVetSlugs) {
    const records = regionalVetRecords(slug);
    assert.deepEqual(records.map((v) => v.id), vetListings.filter((v) => v.region === slug && v.kind !== "confirm" && v.kind !== "regular" && Boolean(v.source)).map((v) => v.id));
    assert.ok(records.filter(v => v.kind === "emergency" || v.kind === "round").length >= 3);
    assert.ok(records.every(v => /^https:\/\//.test(v.source) && Boolean(v.phone) && Boolean(v.hours) && Boolean(v.hoursEn)));
  }
  assert.equal(regionalVetRecords("busan").length, 6);
  assert.equal(regionalVetRecords("seoul").filter(v => v.kind === "weekend").length, 1);
  assert.equal(regionalVetRecords("gyeonggi").length, 6);
});

test("metadata and local selection guidance differ by region and language", () => {
  for (const language of ["ko", "en"] as const) {
    for (const field of ["title", "description", "choice", "introduction", "question", "answer"] as const) {
      assert.equal(new Set(regionalVetSlugs.map((slug) => regionalVetGuides[slug][field][language])).size, regionalVetSlugs.length);
    }
  }
});
