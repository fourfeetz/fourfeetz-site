import test from "node:test";
import assert from "node:assert/strict";
import { createGuideTransfer, parseGuideTransfer, directoryCountry, transferMapArea, overseasCountryLabel, GUIDE_TRANSFER_TTL } from "../../lib/pet-life/guideTransfer.ts";
import type { GuideInput } from "../../lib/pet-life/navigator.ts";
const now=5000;
const base:GuideInput={country:"gb",area:"London",species:"cat",stage:"senior",goal:"facilities",weight:"4.5",budget:"150000"};
test("only the explicitly selected directory gets country and area, never weight/budget/species",()=>{
 const transfer=createGuideTransfer("facilities",base,now)!;
 assert.deepEqual(transfer,{target:"facilities",country:"gb",area:"London",expiresAt:now+GUIDE_TRANSFER_TTL});
 assert.deepEqual(parseGuideTransfer(JSON.stringify(transfer),"facilities",now),transfer);
 assert.equal(parseGuideTransfer(JSON.stringify(transfer),"benefits",now),null);
 assert.equal(createGuideTransfer("care-kit",base,now),null);
 assert.equal(transferMapArea(transfer),"London United Kingdom");
 assert.equal(overseasCountryLabel("gb"),"United Kingdom");
 assert.equal(directoryCountry("gb"),"uk");
});
test("expired and malformed transfer rejected; Korea keeps original area and map scope",()=>{
 const transfer=createGuideTransfer("emergency",{...base,country:"kr",area:"김해시"},now)!;
 assert.equal(transferMapArea(transfer),"김해시");
 assert.equal(parseGuideTransfer(JSON.stringify(transfer),"emergency",now+GUIDE_TRANSFER_TTL),null);
 assert.equal(parseGuideTransfer(JSON.stringify({...transfer,country:"constructor"}),"emergency",now),null);
 assert.equal(parseGuideTransfer(JSON.stringify({...transfer,area:"x".repeat(101)}),"emergency",now),null);
 assert.equal(parseGuideTransfer("{}","emergency",now),null);
});
