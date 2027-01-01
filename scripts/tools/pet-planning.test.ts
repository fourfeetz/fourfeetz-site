import test from "node:test";
import assert from "node:assert/strict";
import { planMonthlyCare, compareFoodPack } from "../../lib/pet-tools/planning.ts";
test("monthly costs and budget",()=>{
  assert.deepEqual(planMonthlyCare({food:50000,treats:10000,supplies:10000,grooming:20000,routineCare:15000,reserve:20000,other:5000},150000),{monthly:130000,yearly:1560000,remaining:20000});
});
test("food unit price, consumption and whole bags",()=>{
  assert.deepEqual(compareFoodPack(30000,3,100),{unitPrice:10000,days:30,monthly:30000,packs:1,purchase:30000});
  assert.deepEqual(compareFoodPack(20000,2,100),{unitPrice:10000,days:20,monthly:30000,packs:2,purchase:40000});
});
test("invalid costs, weights and usage rejected",()=>{
  assert.throws(()=>compareFoodPack(100,0,100));
  assert.throws(()=>compareFoodPack(100,2,0));
  assert.throws(()=>compareFoodPack(-1,2,100));
  assert.throws(()=>planMonthlyCare({food:NaN,treats:0,supplies:0,grooming:0,routineCare:0,reserve:0,other:0},0));
});
