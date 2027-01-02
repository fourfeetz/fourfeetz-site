"use client";
import { useCallback, useState } from "react";
import { useGuideTransfer } from "@/components/pet-life/useGuideTransfer";
import { transferMapArea, type GuideTransfer } from "@/lib/pet-life/guideTransfer";
import {googleMap,naverMap,kakaoMap} from "@/lib/pet-life/emergencyVets";
type Lang="ko"|"en";
type Category="all"|"vet"|"funeral"|"facility";
const queries=[
 {id:"emergency",group:"vet",ko:"24시 응급 동물병원",en:"24 hour emergency veterinarian"},
 {id:"weekend",group:"vet",ko:"주말 일요일 동물병원",en:"weekend veterinarian"},
 {id:"cremation",group:"funeral",ko:"반려동물 장례식장 개별화장",en:"pet cremation service"},
 {id:"funeral",group:"funeral",ko:"반려동물 장례식장 운구",en:"pet funeral services pickup"},
 {id:"boarding",group:"facility",ko:"반려동물 호텔 펫호텔",en:"pet boarding kennel"},
 {id:"daycare",group:"facility",ko:"애견유치원 반려동물 돌봄",en:"dog daycare"},
 {id:"cafe",group:"facility",ko:"애견카페 반려동물 동반 카페",en:"dog friendly cafe"},
 {id:"training",group:"facility",ko:"반려견 훈련소",en:"dog training center"},
 {id:"play",group:"facility",ko:"반려견 운동장 놀이터",en:"dog park"},
 {id:"stay",group:"facility",ko:"반려동물 동반 숙소",en:"pet friendly hotel"}
] as const;
export default function NearbyMapSearch({language,category="all"}:{language:Lang;category?:Category}){
 const ko=language==="ko";
 const choices=queries.filter(q=>category==="all"||q.group===category);
 const [choice,setChoice]=useState<string>(choices[0].id);
 const [area,setArea]=useState("");
 const [scope,setScope]=useState<"korea"|"world">(ko?"korea":"world");
 const applyGuide=useCallback((data:GuideTransfer)=>{setScope(data.country==="kr"?"korea":"world");setArea(transferMapArea(data));},[setScope,setArea]);
 useGuideTransfer(category==="vet"?"emergency":category==="facility"?"facilities":category==="funeral"?"funerals":null,applyGuide);
 const item=choices.find(q=>q.id===choice)??choices[0];
 const place=area.trim();
 const googleQuery=item.en+(place?" in "+place:" near me");
 const krQuery=[place,item.ko].filter(Boolean).join(" ");
 return <section aria-labelledby="nearby-map-title" className="border-b border-[#d4e0d5] bg-[#edf4ed] px-5 py-7 sm:px-8 sm:py-10">
   <div className="mx-auto max-w-7xl">
     <p className="text-xs font-black tracking-[.19em] text-[#42654b]">FOURFEETZ · MAP SEARCH</p>
     <h2 id="nearby-map-title" className="mt-2 text-2xl font-black tracking-tight text-[#294733] sm:text-3xl">{ko?"내 주변 반려동물 시설을 지도에서 찾기":"Find pet services near you, worldwide"}</h2>
     <p className="mt-3 max-w-3xl text-sm leading-7 text-[#435b48]">{ko?"한국의 지도 검색은 네이버·카카오, 다른 나라나 여행지는 Google Maps로 찾아보세요. 도시·시군구를 입력하거나 지도에서 현재 위치 권한을 허용하여 주변 결과를 찾을 수 있습니다.":"Search for vets, pet funeral services, boarding, cafes, training and more in your city or country. Enter a city/postcode, or leave it blank to search near your current location in Google Maps."}</p>
     <div className="mt-5 flex flex-wrap gap-2" aria-label={ko?"검색 지역 선택":"Choose coverage"}>
       <button aria-pressed={scope==="korea"} onClick={()=>{setScope("korea");setArea("");}} type="button" className={"rounded-full px-4 py-2 text-sm font-bold "+(scope==="korea"?"bg-[#325b46] text-white":"bg-white text-[#325b46]")}>{ko?"대한민국":"South Korea"}</button>
       <button aria-pressed={scope==="world"} onClick={()=>{setScope("world");setArea("");}} type="button" className={"rounded-full px-4 py-2 text-sm font-bold "+(scope==="world"?"bg-[#325b46] text-white":"bg-white text-[#325b46]")}>{ko?"전 세계 · 해외":"Worldwide"}</button>
     </div>
     <div className="mt-4 grid gap-3 sm:grid-cols-2">
       <label className="text-sm font-bold text-[#345640]">{ko?"찾는 시설":"Find a service"}<select value={choice} onChange={e=>setChoice(e.target.value)} className="mt-1 block w-full rounded-xl border border-[#a9c1ad] bg-white px-3 py-3 text-base text-[#263d2c]">{choices.map(q=><option value={q.id} key={q.id}>{ko?q.ko:q.en}</option>)}</select></label>
       <label className="text-sm font-bold text-[#345640]">{scope==="korea"?(ko?"시·군·구 (선택)":"City or district (optional)"):(ko?"도시·우편번호·국가 (선택)":"City, postcode, country (optional)")}<input value={area} onChange={e=>setArea(e.target.value)} maxLength={100} type="search" placeholder={scope==="korea"?(ko?"예: 김해시 장유":"e.g. 김해시 or Seoul"):(ko?"예: Sydney Australia":"e.g. London UK, 10001 USA")} className="mt-1 block w-full rounded-xl border border-[#a9c1ad] bg-white px-3 py-3 text-base text-[#263d2c]"/></label>
     </div>
     <div className="mt-4 flex flex-wrap gap-2">
       {scope==="korea"?<><a href={naverMap(krQuery)} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#176b43] px-5 py-3 text-sm font-black text-white">{ko?"네이버 지도에서 검색 ↗":"Search Naver Map ↗"}</a><a href={kakaoMap(krQuery)} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#c6b45f] bg-[#fff0ad] px-5 py-3 text-sm font-black text-[#534b20]">{ko?"카카오맵에서 검색 ↗":"Search Kakao Map ↗"}</a><a href={googleMap(item.en+(place?" in "+place+" South Korea":" near me"))} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#c8d3c9] bg-white px-5 py-3 text-sm font-black text-[#35553d]">Google Maps ↗</a></>:<a href={googleMap(googleQuery)} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#325b46] px-5 py-3 text-sm font-black text-white">{place?(ko?"입력한 지역 Google 지도 검색 ↗":"Search this area in Google Maps ↗"):(ko?"Google 지도 내 주변 검색 ↗":"Search near me in Google Maps ↗")}</a>}
     </div>
     <p className="mt-3 text-xs leading-6 text-[#4e6554]">{ko?"지도는 외부 서비스로 열립니다. 포피츠는 GPS 위치를 요청·저장하지 않습니다. 검색어는 지도 링크를 눌렀을 때만 전송됩니다. 지도 앱 위치 권한·지역 설정에 따라 결과가 달라지며 실제 접수·운영시간 및 반려동물 수용 조건은 직접 확인하세요.":"Results open on the selected map service. FourFeetz does not request or store GPS location. Your typed location is sent to the map provider only when you click. Map results and location permissions vary; always confirm actual hours, acceptance and availability directly."}</p>
   </div>
 </section>;
}
