export const countries = {
 kr:{ko:"대한민국",en:"South Korea",currency:"KRW"},
 us:{ko:"미국",en:"United States",currency:"USD"},
 gb:{ko:"영국",en:"United Kingdom",currency:"GBP"},
 ca:{ko:"캐나다",en:"Canada",currency:"CAD"},
 au:{ko:"호주",en:"Australia",currency:"AUD"},
 jp:{ko:"일본",en:"Japan",currency:"JPY"},
 other:{ko:"기타 국가",en:"Other country",currency:""},
} as const;
export const goals = ["daily","facilities","budget","benefits","emergency","funeral"] as const;
export type GuideInput = {
 country:keyof typeof countries;area:string;species:"dog"|"cat"|"other";stage:"adoption"|"adult"|"senior";
 goal:typeof goals[number];budget:string;weight:string;
};
export type GuideLink = "emergency"|"facilities"|"prices"|"budget"|"food"|"pads"|"picks"|"benefits"|"care-kit"|"funerals"|"checklist-adoption"|"checklist-adult"|"checklist-senior"|"checklist-farewell";
export function annualBudget(value:string):number|null {
 const amount=Number(value);
 return value.trim() && Number.isFinite(amount)&&amount>=0&&amount<=1000000000 ? amount*12 : null;
}
export function guideLinks(input:GuideInput):GuideLink[] {
 const checklist:GuideLink=input.stage==="adoption"?"checklist-adoption":input.stage==="senior"?"checklist-senior":"checklist-adult";
 const kr=input.country==="kr", dog=input.species==="dog", common=input.species!=="other";
 // Urgent care is deliberately isolated from any store links.
 if(input.goal==="emergency")return ["emergency"];
 if(input.goal==="funeral")return ["funerals","checklist-farewell"];
 if(input.goal==="benefits")return ["benefits",checklist,"budget"];
 if(input.goal==="facilities")return ["facilities",...(kr?["prices" as const]:[]),checklist,...(common?["care-kit" as const]:[])];
 if(input.goal==="budget")return ["budget","food",...(dog?["pads" as const]:[]),...(dog&&kr?["picks" as const]:[]),"benefits"];
 return [checklist,...(common?["care-kit" as const]:[]),"budget",...(dog&&kr?["picks" as const]:[])];
}
export type GuideMapLink={provider:"naver"|"kakao"|"google";href:string};
export function guideMapSearch(input:GuideInput):GuideMapLink[] {
 const area=input.area.trim().slice(0,100);
 const pet=input.species==="cat"?"cat":input.species==="dog"?"dog":"pet";
 const kpet=input.species==="cat"?"고양이":input.species==="dog"?"강아지":"반려동물";
 const query=input.goal==="emergency"?["24시 응급 동물병원","24 hour emergency veterinarian"]:
 input.goal==="facilities"?[kpet+" 호텔 위탁 돌봄",pet+" boarding pet care"]:
 input.goal==="funeral"?["반려동물 장례식장","pet cremation service"]:null;
 if(!query)return [];
 if(input.country==="kr"){
   const q=encodeURIComponent([area,query[0]].filter(Boolean).join(" "));
   return [{provider:"naver",href:"https://map.naver.com/p/search/"+q},{provider:"kakao",href:"https://map.kakao.com/?q="+q}];
 }
 const location=[area,input.country==="other"?"":countries[input.country].en].filter(Boolean).join(" ");
 const q=encodeURIComponent(query[1]+(location?" in "+location:" near me"));
 return [{provider:"google",href:"https://www.google.com/maps/search/?api=1&query="+q}];
}
