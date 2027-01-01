import {test} from "node:test";
import assert from "node:assert/strict";
import {calculatePadCost} from "../../lib/pet-tools/padCost.ts";
test("illustrative example, used cost, cash and remainder",()=>{
  const a=calculatePadCost({price:12000,shipping:3000,discount:0,count:50},3,30);
  const b=calculatePadCost({price:22000,shipping:0,discount:0,count:100},3,30);
  assert.deepEqual(a,{amount:15000,needed:90,unit:300,consumption:27000,packages:2,purchase:30000,leftover:10});
  assert.deepEqual(b,{amount:22000,needed:90,unit:220,consumption:19800,packages:1,purchase:22000,leftover:10});
});
test("invalid input, discount and fractional usage",()=>{
  assert.equal(calculatePadCost({price:5,shipping:0,discount:10,count:50},3,30),null);
  assert.equal(calculatePadCost({price:5,shipping:0,discount:0,count:0},3,30),null);
  assert.equal(calculatePadCost({price:10,shipping:1,discount:1,count:20},1.1,31)?.needed,35);
  assert.equal(calculatePadCost({price:10,shipping:1,discount:1,count:20},0,31)?.purchase,0);
});
