import test from "node:test";
import assert from "node:assert/strict";
import { nextStepPath, petToolNextSteps } from "../../lib/pet-tools/nextSteps.ts";

test("Korean retailer comparison is opt-in and never offered in English tools", () => {
  for (const kind of ["pad", "budget", "food"] as const) {
    assert.ok(!petToolNextSteps(kind,"ko").includes("pad-comparison"));
    assert.ok(!petToolNextSteps(kind,"en",true).includes("pad-comparison"));
  }
  assert.ok(petToolNextSteps("pad","ko",true).includes("pad-comparison"));
  assert.ok(petToolNextSteps("budget","ko",true).includes("pad-comparison"));
  assert.ok(!petToolNextSteps("food","ko",true).includes("pad-comparison"));
});
test("all tools offer a localized free sample and clearly separate paid kit", () => {
  for (const kind of ["pad","budget","food"] as const) {
    for (const language of ["ko","en"] as const) {
      const steps=petToolNextSteps(kind, language);
      assert.ok(steps.includes("care-preview"));
      assert.ok(steps.includes("care-kit"));
    }
  }
  assert.equal(nextStepPath("care-preview","ko"),"/downloads/store/pet-care-record-kit-preview-ko.pdf");
  assert.equal(nextStepPath("care-preview","en"),"/downloads/store/pet-care-record-kit-preview-en.pdf");
  assert.equal(nextStepPath("care-kit","ko"),"/ko/store/pet-care-record-kit");
  assert.equal(nextStepPath("care-kit","en"),"/store/pet-care-record-kit");
  assert.equal(nextStepPath("pad-comparison","ko"),"/ko/store/pet-picks#coupang");
});
