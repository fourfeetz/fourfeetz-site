import assert from "node:assert/strict";
import test from "node:test";
import {confirmedQuoteTotal,funeralWeightFee,visitCost} from "../../lib/pet-life/decisionCosts.ts";
test("unknown or invalid quote amounts never become free",()=>{
 assert.equal(confirmedQuoteTotal(["100","20","","0"]),null);
 assert.equal(confirmedQuoteTotal(["100","20","0","0"]),120);
 assert.equal(confirmedQuoteTotal(["1","2","3","-5"]),null);
 assert.equal(confirmedQuoteTotal(["1","2","3","NaN"]),null);
});
test("funeral weight boundaries, fractional weights, capacity and missing published tiers",()=>{
 assert.equal(funeralWeightFee("fp-gimhae",10),300000);
 assert.equal(funeralWeightFee("fp-gimhae",25),450000);
 assert.equal(funeralWeightFee("fp-busan",51),null);
 assert.equal(funeralWeightFee("fp-gimhae",10.5),null);
 assert.equal(funeralWeightFee("21-gwangju",14.9),350000);
 assert.equal(funeralWeightFee("21-gwangju",15),650000);
 assert.equal(funeralWeightFee("petloss",5),null);
 assert.equal(funeralWeightFee("pureun",5),250000);
 assert.equal(funeralWeightFee("jeju",0.9),110000);
 assert.equal(funeralWeightFee("no-data",5),null);
});
test("boarding, play and training rates honor published units and weights",()=>{
 assert.deepEqual(visitCost("mungsholic","stay",3,4,1),[120000,120000]);
 assert.deepEqual(visitCost("mungsholic","stay",3,5,1),[150000,150000]);
 assert.equal(visitCost("mungsholic","stay",3,11,1),null);
 assert.deepEqual(visitCost("eden","play",2,6,2),[30000,40000]);
 assert.deepEqual(visitCost("dogtree","play",1,10,1),[12000,17000]);
 assert.deepEqual(visitCost("mungsholic","learn",5,4,1),[22500,22500]);
 assert.deepEqual(visitCost("eden","training",3,4,1),[2100000,2100000]);
 assert.equal(visitCost("eden","training",2,4,1),null);
 assert.equal(visitCost("ats","stay",3,4,1),null);
});
