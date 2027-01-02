import test from "node:test";
import assert from "node:assert/strict";
import { guideLinks, guideMapSearch, annualBudget, type GuideInput } from "../../lib/pet-life/navigator.ts";

const base: GuideInput={country:"kr",area:"김해시",species:"dog",stage:"adult",goal:"daily",budget:"150000",weight:"8"};
test("emergency bypasses all promotional links and uses a direct search",()=>{
 const input={...base,goal:"emergency" as const};
 assert.deepEqual(guideLinks(input),["emergency"]);
 assert.deepEqual(guideMapSearch(input).map(x=>x.provider),["naver","kakao"]);
 assert.match(decodeURIComponent(guideMapSearch(input)[0].href),/김해시.*응급 동물병원/);
});
test("local facility matching and life stage are reflected, overseas does not recommend Korean shopping",()=>{
 const kr={...base,goal:"facilities" as const};
 assert.deepEqual(guideLinks(kr).slice(0,2),["facilities","prices"]);
 const cat={...base,country:"gb" as const,species:"cat" as const,stage:"senior" as const,goal:"facilities" as const,area:"London"};
 assert.deepEqual(guideLinks(cat).slice(0,2),["facilities","checklist-senior"]);
 assert.match(decodeURIComponent(guideMapSearch(cat)[0].href),/cat boarding.*London.*United Kingdom/);
 assert.ok(!guideLinks(cat).includes("picks"));
});
test("adoption and daily guidance offer the relevant stage and noncommercial tools first",()=>{
 assert.equal(guideLinks({...base,stage:"adoption",goal:"daily"})[0],"checklist-adoption");
 assert.equal(guideLinks({...base,goal:"budget"})[0],"budget");
 assert.ok(guideLinks({...base,goal:"budget"}).includes("picks"));
 assert.ok(!guideLinks({...base,species:"cat",goal:"budget"}).includes("picks"));
 assert.equal(guideLinks({...base,goal:"funeral"})[0],"funerals");
 assert.ok(!guideLinks({...base,goal:"funeral"}).includes("picks"));
});
test("support coverage and budget are accurately scoped",()=>{
 assert.equal(guideLinks({...base,goal:"benefits",country:"other"})[0],"benefits");
 assert.equal(annualBudget("150000"),1800000);
 assert.equal(annualBudget(""),null);
 assert.equal(annualBudget("-2"),null);
 assert.equal(annualBudget("Infinity"),null);
});
