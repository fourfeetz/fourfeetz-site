import {test} from "node:test";
import assert from "node:assert/strict";
import {videoStudies,musicStudies,characterStudies} from "../../lib/content/mediaStudies.ts";
import {shorts} from "../../data/shorts.ts";
import {films} from "../../lib/films.ts";
import {musicTracks} from "../../lib/music.ts";
import {indexableCharacterDetails} from "../../lib/characterDetails.ts";

test("every released video, soundtrack and indexable character has a distinct editorial study",()=>{
  for(const [data,studies] of [
    [[...shorts,...films],videoStudies],
    [musicTracks,musicStudies],
    [indexableCharacterDetails,characterStudies],
  ] as const) {
    const names=new Set<string>();
    for(const item of data){
      const found=studies[item.slug];
      assert.ok(found,item.slug);
      assert.ok(!names.has(found.heading.ko),item.slug);
      names.add(found.heading.ko);
      for(const lang of ["ko","en"] as const){
        assert.ok(found.observation[lang].length>45,item.slug);
        assert.ok(found.application[lang].length>35,item.slug);
        assert.ok(found.verification[lang].length>25,item.slug);
        assert.ok(found.caption[lang].length>5,item.slug);
      }
    }
  }
});
