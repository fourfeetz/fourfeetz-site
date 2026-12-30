import test from "node:test";
import assert from "node:assert/strict";
import {validateInquiry} from "../../lib/inquiries/validation.ts";
const input={kind:"quote",locale:"en",contact:"owner@example.com",name:"Test",message:"Request sample project details.",consent:true};
test("private inquiry validates localized contact and consent",()=>{
 assert.deepEqual(validateInquiry(input),{kind:"quote",locale:"en",contact:"owner@example.com",name:"Test",message:"Request sample project details."});
 assert.equal(validateInquiry({...input,locale:"ko",kind:"memorial",contact:"010-1234-5678"}).contact,"010-1234-5678");
});
test("private inquiry rejects missing permission, invalid locale/contact/length/control bytes",()=>{
 for(const change of [{consent:false},{kind:"public-comment"},{locale:"fr"},{contact:"not contact"},{contact:"a@example.com\r\nInjected"},{message:"x".repeat(4001)},{name:"x".repeat(81)}]){
  assert.throws(()=>validateInquiry({...input,...change}),/INVALID_INPUT/);
 }
});
