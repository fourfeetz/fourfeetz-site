import {test} from "node:test";
import assert from "node:assert/strict";
import {vetListings,filterVets,dial,googleMap,naverMap,kakaoMap} from "../../lib/pet-life/emergencyVets.ts";
test("directory IDs and official references",()=>{assert.equal(new Set(vetListings.map(v=>v.id)).size,vetListings.length);assert.ok(vetListings.every(v=>v.source.startsWith("https://")&&/^[0-9-]+$/.test(v.phone)));});
test("unverified listings are never emergency or weekend matches",()=>{
 assert.ok(filterVets("all","night","").every(v=>v.kind==="round"||v.kind==="emergency"));
 assert.ok(filterVets("all","weekend","").every(v=>v.kind!=="confirm"&&v.weekend));
 assert.ok(filterVets("all","holiday","").every(v=>v.kind!=="confirm"&&v.holiday));
 assert.equal(filterVets("gyeongnam","confirm","김해")[0]?.id,"gimhae-reuel");
 assert.equal(filterVets("seoul","night","비비").length,0);
});
test("safe phone and map links",()=>{
 assert.equal(dial("051-624-2475"),"tel:+82516242475");
 const q="Pet cremation in London UK";
 assert.equal(new URL(googleMap(q)).searchParams.get("query"),q);
 assert.equal(new URL(googleMap(q)).searchParams.get("api"),"1");
 assert.equal(new URL(naverMap("김해 동물병원")).hostname,"map.naver.com");
 assert.equal(new URL(kakaoMap("김해 동물병원")).searchParams.get("q"),"김해 동물병원");
});
