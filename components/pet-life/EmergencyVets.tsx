"use client";
import { useState } from "react";
import NearbyMapSearch from "@/components/pet-life/NearbyMapSearch";
import {vetRegions,vetListings,vetChecked,filterVets,dial,naverMap,kakaoMap,googleMap,type VetRegion,type VetFilter} from "@/lib/pet-life/emergencyVets";
type Lang="ko"|"en";
const kinds={round:["24시간 응급 안내","24-hour emergency listed"],emergency:["응급센터 · 야간/휴일","Emergency center / after-hours"],weekend:["주말 주간 진료","Weekend daytime care"],confirm:["등록 연락처 · 시간 미확인","Registry contact / hours unverified"]} as const;
const modes={all:["전체 자료","All listings"],night:["야간·24시 응급","Night / 24h emergency"],weekend:["토·일 진료 안내","Weekend care"],holiday:["공휴일 진료 안내","Public holiday care"],confirm:["시간 미확인 연락처","Hours unverified"]} as const;
const gov="https://www.animal.go.kr/front/awtis/shop/hospitalList.do?menuNo=5000000026";
export default function EmergencyVets({language}:{language:Lang}){
 const ko=language==="ko", l=ko?0:1;
 const [region,setRegion]=useState<VetRegion|"all">("all");
 const [mode,setMode]=useState<VetFilter>("all");
 const [query,setQuery]=useState("");
 const list=filterVets(region,mode,query);
 const searchArea=[region==="all"?"":vetRegions[region][0],query.trim()].filter(Boolean).join(" ");
 const searchTerm=[searchArea,mode==="weekend"?"주말 동물병원":mode==="holiday"?"공휴일 동물병원":"24시 응급 동물병원"].filter(Boolean).join(" ");
 const directCount=vetListings.filter(v=>v.kind!=="confirm").length;
 const regionCount=new Set(vetListings.map(v=>v.region)).size;
 return <main className="bg-[#fffdf8] text-[#2e2a24]">
  <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
   <p className="text-xs font-black uppercase tracking-[.22em] text-[#a24b41]">FOURFEETZ · EMERGENCY VET FINDER</p>
   <h1 className="mt-3 text-4xl font-black tracking-tight leading-tight sm:text-5xl">{ko?"응급·야간·주말 동물병원 찾기":"Find emergency and weekend vets"}</h1>
   <p className="mt-4 max-w-3xl leading-8 text-[#665b51]">{ko?"한국의 지역별 응급 동물병원, 24시간·주말 진료 안내와 전화번호를 확인하세요. 병원이 공개한 영업시간을 참고자료로 표시하며 실시간 접수 여부는 확인할 수 없습니다.":"Find Korean veterinary emergency centers, night/weekend hours, contact numbers and public sources. Listed schedules are not live availability."}</p>
   <div className="mt-6 rounded-2xl border-2 border-[#e5b1a5] bg-[#fff1ec] p-5 text-[#693b35]">
    <h2 className="text-xl font-black">{ko?"지금 응급상황이라면":"If your pet needs emergency care now"}</h2>
    <p className="mt-2 text-sm leading-7 sm:text-base">{ko?"호흡이 힘들거나 의식이 없거나 심한 출혈·발작 등 위급한 증상이 있다면 검색에 시간을 보내지 말고 즉시 가까운 동물응급병원에 연락하여 이동하세요. 가능하면 이동 전 동물 종류, 증상, 발생 시각과 도착 예정시간을 알리세요.":"For severe breathing difficulty, unconsciousness, major bleeding or seizures, do not delay seeking emergency veterinary care to browse listings. Contact a nearby emergency vet and arrange immediate transport; if possible tell them the species, symptoms, onset and expected arrival."}</p>
    <a className="mt-2 inline-block text-sm font-bold underline" href="https://vmth.snu.ac.kr/subject/emergencyMedicine.do" target="_blank" rel="noopener noreferrer">{ko?"서울대학교 동물병원 응급의료 안내 ↗":"SNU veterinary emergency guidance ↗"}</a>
   </div>
   <div className="mt-7 overflow-hidden rounded-3xl"><NearbyMapSearch language={language} category="vet"/></div>
   <section aria-labelledby="vet-search-title" className="mt-8 rounded-3xl border border-[#e6dacd] bg-white p-5 sm:p-7">
    <h2 id="vet-search-title" className="text-2xl font-black">{ko?"국내 지역별 찾기":"Korean regional directory"}</h2>
    <p className="mt-2 text-sm text-[#6a6158]">{ko?`공개 자료 ${vetListings.length}곳 · 시간 안내 확인 ${directCount}곳 · ${regionCount}개 지역 · 확인일 ${vetChecked}`:`${vetListings.length} listings · ${directCount} schedule sources · ${regionCount} regions · sources checked ${vetChecked}`}</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-3">
     <label className="text-sm font-bold">{ko?"시·도":"Region"}<select className="mt-1 block w-full rounded-xl border border-[#c9bdae] bg-white px-3 py-3 text-base" value={region} onChange={e=>setRegion(e.target.value as VetRegion|"all")}><option value="all">{ko?"모든 지역":"All regions"}</option>{Object.entries(vetRegions).map(([k,v])=><option key={k} value={k}>{v[l]}</option>)}</select></label>
     <label className="text-sm font-bold">{ko?"진료 구분":"Service hours"}<select className="mt-1 block w-full rounded-xl border border-[#c9bdae] bg-white px-3 py-3 text-base" value={mode} onChange={e=>setMode(e.target.value as VetFilter)}>{Object.entries(modes).map(([k,v])=><option key={k} value={k}>{v[l]}</option>)}</select></label>
     <label className="text-sm font-bold">{ko?"시·군·구 또는 병원명":"City, district or clinic"}<input type="search" className="mt-1 block w-full rounded-xl border border-[#c9bdae] px-3 py-3 text-base" placeholder={ko?"예: 김해, 분당":"e.g. Busan, Gimhae"} value={query} onChange={e=>setQuery(e.target.value)} maxLength={80}/></label>
    </div>
    <div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={()=>{setRegion("all");setMode("all");setQuery("")}} className="rounded-xl border border-[#d6c9bb] px-4 py-3 text-sm font-bold">{ko?"검색 초기화":"Clear filters"}</button><a href={gov} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#f2eadd] px-4 py-3 text-sm font-bold">{ko?"전국 공식 동물병원 조회 ↗":"National official hospital directory ↗"}</a><a href={naverMap(searchTerm)} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#176a48] px-4 py-3 text-sm font-bold text-white">{ko?"네이버 지도에서 더 찾기 ↗":"Search Naver Map ↗"}</a><a href={kakaoMap(searchTerm)} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#c8b866] bg-[#fff5cf] px-4 py-3 text-sm font-bold">{ko?"카카오맵에서 찾기 ↗":"Search Kakao Map ↗"}</a></div>
    <p className="mt-3 text-xs leading-6 text-[#6a6158]">{ko?"포피츠 목록은 일부 병원의 공개 자료 모음입니다. 지도에는 더 많은 병원이 표시될 수 있지만 실제 진료 및 응급 접수 가능 여부는 직접 확인하세요.":"Our directory covers selected public listings. Maps may offer more results, but call to confirm the actual emergency and appointment availability."}</p>
   </section>
   <section className="mt-8" aria-labelledby="vet-results"><div className="flex flex-wrap items-baseline justify-between gap-3"><h2 id="vet-results" className="text-2xl font-black">{ko?"검색 결과":"Search results"}</h2><p aria-live="polite" className="text-sm font-bold text-[#6d5a4d]">{ko?`${list.length}개 병원 정보`:`${list.length} listings`}</p></div>
    <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
    {list.map(v=><article key={v.id} className="flex flex-col rounded-3xl border border-[#e4d6c7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center gap-2"><span className={"rounded-full px-3 py-1 text-xs font-extrabold "+(v.kind==="confirm"?"bg-[#f5e5cb] text-[#715021]":v.kind==="weekend"?"bg-[#e7efe9] text-[#325b46]":"bg-[#fae3dd] text-[#963b30]")}>{kinds[v.kind][l]}</span><span className="text-xs font-bold text-[#827362]">{vetRegions[v.region][l]}</span></div>
      <h3 className="mt-3 text-xl font-black leading-snug">{ko?v.name:v.nameEn}</h3>{!ko&&<p lang="ko" className="mt-1 text-xs text-[#756557]">{v.name}</p>}
      <p className="mt-2 text-sm leading-6" lang="ko">{v.address}</p>
      <p className="mt-3 rounded-xl bg-[#f7f2eb] p-3 text-sm font-semibold leading-6">{ko?v.hours:v.hoursEn}</p>
      <p className="mt-3 grow text-xs leading-6 text-[#6e6255]">{ko?v.note:v.noteEn}</p>
      <a className="mt-5 block rounded-xl bg-[#913f35] px-4 py-4 text-center text-base font-black text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#913f35]" href={dial(v.phone)}>{ko?"전화 확인":"Call to confirm"} · {v.phone}</a>
      <div className="mt-2 grid grid-cols-2 gap-2">{ko?<><a className="rounded-lg border border-[#d9cdbf] px-2 py-3 text-center text-xs font-bold" href={naverMap(v.name+" "+vetRegions[v.region][0])} target="_blank" rel="noopener noreferrer">네이버 지도 ↗</a><a className="rounded-lg border border-[#d9cdbf] px-2 py-3 text-center text-xs font-bold" href={kakaoMap(v.name+" "+vetRegions[v.region][0])} target="_blank" rel="noopener noreferrer">카카오맵 ↗</a></>:<a className="col-span-2 rounded-lg border border-[#d9cdbf] px-2 py-3 text-center text-xs font-bold" href={googleMap(v.name+" "+v.address)} target="_blank" rel="noopener noreferrer">Google Maps ↗</a>}</div>
      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs leading-6 text-[#795a43]"><a href={v.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{v.kind==="confirm"?(ko?"공식 인허가 조회":"Official registry"):(ko?"병원 공식 진료 안내":"Clinic's schedule source")} ↗</a>{v.extraSource&&v.kind!=="confirm"&&<a href={v.extraSource} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko?"추가 안내":"More information"} ↗</a>}</div>
    </article>)}</div>
    {!list.length&&<div className="mt-5 rounded-2xl border border-dashed border-[#d8c9b7] p-6"><p className="font-black">{ko?"이 조건으로 수록된 병원이 없습니다.":"No curated results match these filters."}</p><p className="mt-2 text-sm leading-7">{ko?"병원이 없다는 의미는 아닙니다. 위 전국 공식 병원 조회 또는 지도 검색을 이용하고 전화로 운영 여부를 확인하세요.":"This does not mean there are no hospitals. Use the national directory or a map search above and call to confirm."}</p></div>}
   </section>
   <section className="mt-12 rounded-3xl bg-[#f4f0e8] p-6 sm:p-8"><h2 className="text-2xl font-black">{ko?"전화 연결 시 확인할 내용":"What to ask when you call"}</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#665b51]">{(ko?["지금 응급 환자 접수가 가능한가요? (입원·야간·일반 진료는 서로 다릅니다.)","반려동물의 종·나이·대략적인 체중, 증상, 발생 시간과 현재 상태를 알립니다.","특수동물 진료 여부, 필요한 의뢰·이전 진료 기록, 예상 도착 시간, 정확한 출입구를 확인합니다.","안정적인 상황에서 야간·휴일 추가 진료비와 보호자 참관 가능 여부를 확인합니다."]:["Can you accept an emergency patient now? Boarding, night intake and routine schedules may differ.","Share species, age, approximate weight, symptoms, onset and current condition.","Confirm exotic-pet capability, any needed referral/records, expected arrival and exact entrance.","If the situation is stable, ask about after-hours fees and guardian access."]).map(x=><li key={x}>{x}</li>)}</ol><p className="mt-5 text-xs leading-6 text-[#665b51]">{ko?"이 검색은 병원의 진료 수준 추천이나 실시간 응급상황 판단 도구가 아닙니다. 광고·순위·제휴 없이 공개 자료를 정리하며, 변경·오류는 하단 등록·수정 요청을 통해 알려주세요.":"This directory is not a rating, live emergency triage or guarantee of admission. No paid ranking or referral is included. Report updates using the listing request below."}</p></section>
  </div>
 </main>
}
