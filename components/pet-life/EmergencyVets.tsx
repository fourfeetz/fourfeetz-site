"use client";
import { useCallback, useState } from "react";
import { useGuideTransfer } from "@/components/pet-life/useGuideTransfer";
import type { GuideTransfer } from "@/lib/pet-life/guideTransfer";
import DecisionWorksheet from "@/components/pet-life/DecisionWorksheet";
import InternationalVets from "@/components/pet-life/InternationalVets";
import NearbyMapSearch from "@/components/pet-life/NearbyMapSearch";
import {vetRegions,vetListings,vetChecked,filterVets,dial,naverMap,kakaoMap,googleMap,type VetRegion,type VetFilter} from "@/lib/pet-life/emergencyVets";
type Lang="ko"|"en";
const kinds={round:["24시간 응급 안내","24-hour emergency listed"],emergency:["응급센터 · 야간/휴일","Emergency center / after-hours"],weekend:["주말 주간 진료","Weekend daytime care"],regular:["평일 일반 진료 · 응급 아님","Routine weekday care · not emergency"],confirm:["등록 연락처 · 시간 미확인","Registry contact / hours unverified"]} as const;
const modes={all:["전체 자료","All listings"],night:["야간·24시 응급","Night / 24h emergency"],weekend:["주말 진료 안내","Weekend care"],regular:["평일 일반 진료 참고","Routine weekday reference"],holiday:["공휴일 진료 안내","Public holiday care"],confirm:["시간 미확인 연락처","Hours unverified"]} as const;
const gov="https://www.animal.go.kr/front/awtis/shop/hospitalList.do?menuNo=5000000026";
const specialties:Record<string,{tags:string[];ko:string;en:string;source:string}>={
 "gyeonggi-paul":{tags:["exotic"],ko:"개·고양이 응급 24시간, 토끼·햄스터 등은 10–17시 예약제(야간 불가)",en:"24h dog/cat emergency; rabbits, hamsters and other small exotics by daytime appointment 10–17 only",source:"https://paulah.co.kr/emergency/"},
 "seoul-snu":{tags:["exotic"],ko:"조류·파충류·토끼 등 특수동물과 운영. 야간 종별 접수 조건 확인",en:"Avian, reptile and small mammal department; confirm species-specific hours and admission",source:"https://vmth.snu.ac.kr/subject/wildlife.do"},
 "jeonbuk-jbnu":{tags:["exotic","surgery","imaging"],ko:"특수동물과, 정형·신경외과, CT·MRI 등 안내. 예방접종 미시행",en:"Exotic-pet department, orthopedic/neurosurgery, CT/MRI listed; no vaccination",source:"https://jamc.jbnu.ac.kr/"},
 "busan-un":{tags:["cat","surgery","imaging"],ko:"고양이친화센터·외과수술·영상진단센터 안내",en:"Cat-friendly center, surgery and diagnostic imaging centers listed",source:"https://unamc24.com/"},
 "busan-neuro":{tags:["cat","surgery"],ko:"신경외과·정형외과 진료, 고양이친화병원 인증 소식 공개",en:"Neurosurgery and orthopedic services; published cat-friendly clinic accreditation news",source:"https://neuroamc.com/"},

  "chungbuk-cbu": {
    "tags": [
      "surgery",
      "imaging"
    ],
    "ko": "정형·신경외과, 종양외과, 영상의학과",
    "en": "Orthopedic/neurosurgery, oncologic surgery, diagnostic imaging",
    "source": "https://www.cbuanimal.co.kr/?pg_idx=128"
  },
  "chungbuk-naeum": {
    "tags": [
      "surgery",
      "imaging"
    ],
    "ko": "정형외과·내시경·영상진단 안내",
    "en": "Orthopedic surgery, endoscopy and imaging listed",
    "source": "https://naeumamc.co.kr/medical/"
  },
  "gyeonggi-bon": {
    "tags": [
      "surgery"
    ],
    "ko": "노령·난치질환, 치과, 외과 진료",
    "en": "Senior and complex cases, dental and surgical care",
    "source": "https://bonamc.co.kr/"
  },
  "busan-hue": {
    "tags": [
      "surgery",
      "imaging"
    ],
    "ko": "정형외과·MRI·CT·ICU 운영 안내",
    "en": "Orthopedic surgery, MRI/CT and ICU listed",
    "source": "https://thehueamc.com/"
  },
  "seoul-vip-cheongdam": {
    "tags": [
      "cat",
      "surgery"
    ],
    "ko": "고양이 분리 진료 공간·외과·치과·안과·중환자케어",
    "en": "Separate cat care, surgery, dental/eye and intensive care",
    "source": "https://www.vipah.co.kr/kr/medical/branches/cheongdam"
  },
  "seoul-yeeun": {
    "tags": [
      "cat",
      "surgery",
      "imaging"
    ],
    "ko": "응급·고양이친화·외과·영상센터",
    "en": "Emergency, cat-friendly, surgery and imaging centers",
    "source": "https://www.yeamc.com/?idx=c67e2090322f4b/c67e2098922f8a"
  },
  "daegu-jukjeon": {
    "tags": [
      "cat",
      "surgery",
      "imaging"
    ],
    "ko": "고양이친화·외과·CT/MRI·영상센터",
    "en": "Cat-friendly care, surgery, CT/MRI and imaging",
    "source": "https://jukjeonamc.com/"
  },
  "gyeonggi-care-guri": {
    "tags": [
      "cat",
      "surgery",
      "imaging"
    ],
    "ko": "고양이·외과·CT/MRI·ICU 진료 안내",
    "en": "Cat care, surgery, CT/MRI and ICU listed",
    "source": "https://www.thecare24.com/"
  },
  "gwangju-sky": {
    "tags": [
      "imaging"
    ],
    "ko": "CT·MRI·영상검사 안내",
    "en": "CT/MRI and diagnostic imaging listed",
    "source": "https://kj.skyamg.com/"
  },
  "incheon-yeonsu": {
    "tags": [
      "cat",
      "surgery",
      "imaging"
    ],
    "ko": "고양이 전용 접수·처치실, 정형외과, CT·영상",
    "en": "Separate cat reception/treatment, orthopedics and CT/imaging",
    "source": "https://ysamc.co.kr/"
  },
  "jeonbuk-inno": {
    "tags": [
      "cat",
      "exotic",
      "surgery"
    ],
    "ko": "치과·고양이친화 대기공간, 외과·특수동물 예약",
    "en": "Dental care, separate cat waiting area, surgery and exotic appointments",
    "source": "https://innoah.co.kr/"
  },
  "jeonnam-onnury": {
    "tags": [
      "cat",
      "surgery"
    ],
    "ko": "내과·외과·심장·치과·고양이 특화 진료 안내",
    "en": "Medicine, surgery, cardiology, dentistry and cat-focused care",
    "source": "https://www.onnuryamc.co.kr/contact"
  },
  "sejong-cbu": {
    "tags": [
      "surgery",
      "imaging"
    ],
    "ko": "정형·신경외과, 재활·종양외과·영상의학과",
    "en": "Orthopedic/neurosurgery, rehabilitation, oncologic surgery and imaging",
    "source": "https://www.sjcbuanimal.kr/"
  },
  "gyeonggi-yes": {
    "tags": [
      "cat",
      "surgery",
      "imaging"
    ],
    "ko": "응급수술·중환자치료·고양이 클리닉·CT 안내",
    "en": "Emergency surgery, critical care, cat clinic and CT listed",
    "source": "https://www.seoulyes24.com/"
  },
  "chungbuk-daom": {
    "tags": [
      "surgery",
      "imaging"
    ],
    "ko": "복강경·정형·신경외과 수술과 CT 안내",
    "en": "Laparoscopy, orthopedic/neurosurgery and CT listed",
    "source": "https://www.24daomamc.com/"
  },
  "incheon-yeonhui": {
    "tags": [
      "cat",
      "surgery",
      "imaging"
    ],
    "ko": "고양이친화 진료, 외과·정형외과, 영상의학센터",
    "en": "Cat-friendly care, orthopedic surgery and imaging center",
    "source": "https://24yhamc.co.kr/"
  }

};
const fees:Record<string,{initial:string;cbc:string;detail:string;source:string}>={
 "busan-un":{initial:"₩9,000",cbc:"₩35,000",detail:"₩50,000–130,000",source:"https://unamc24.com/"},
 "daegu-gold":{initial:"₩10,000–70,000",cbc:"₩40,000",detail:"₩60,000–100,000 (＜30 kg)",source:"https://24goldamc.com/25"},

  "busan-hue": {
    "initial": "₩10,000+",
    "cbc": "₩30,000–50,000",
    "detail": "₩40,000–50,000 (dogs <30 kg)",
    "source": "https://thehueamc.com/"
  },
  "chungbuk-naeum": {
    "initial": "₩7,000–15,000",
    "cbc": "₩35,000–55,000",
    "detail": "₩40,000–90,000 (by weight/species)",
    "source": "https://naeumamc.co.kr/fee/"
  },
  "gyeonggi-care-guri": {
    "initial": "₩10,000 (dog) / ₩20,000 (cat) / ₩30,000 (director)",
    "cbc": "₩60,000",
    "detail": "₩30,000–60,000 (basic; ICU separate)",
    "source": "https://www.thecare24.com/fees"
  },
  "jeonnam-onnury": {
    "initial": "₩9,900–20,000",
    "cbc": "₩40,000",
    "detail": "₩55,000–90,000",
    "source": "https://www.onnuryamc.co.kr/expense"
  }

};
export default function EmergencyVets({language}:{language:Lang}){
 const ko=language==="ko", l=ko?0:1;
 const [region,setRegion]=useState<VetRegion|"all">("all");
 const [mode,setMode]=useState<VetFilter>("all");
 const [query,setQuery]=useState("");
 const [specialty,setSpecialty]=useState("all");
 const [selected,setSelected]=useState<string[]>([]);
 const applyGuide=useCallback((data:GuideTransfer)=>{if(data.country==="kr"){setQuery(data.area);setMode("night");}},[]);
 useGuideTransfer("emergency",applyGuide);
 const list=filterVets(region,mode,query).filter(v=>specialty==="all"||specialties[v.id]?.tags.includes(specialty));
 const compare=vetListings.filter(v=>selected.includes(v.id));
 const unknown=ko?"공개 자료 미확인 · 전화 확인":"Not documented; call to confirm";
 const info=(id:string)=>specialties[id] ? (ko?specialties[id].ko:specialties[id].en) : unknown;
 const toggle=(id:string)=>setSelected(prev=>prev.includes(id)?prev.filter(x=>x!==id):prev.length<3?[...prev,id]:prev);
 const searchArea=[region==="all"?"":vetRegions[region][0],query.trim()].filter(Boolean).join(" ");
 const searchTerm=[searchArea,mode==="weekend"?"주말 동물병원":mode==="holiday"?"공휴일 동물병원":mode==="regular"||mode==="confirm"?"동물병원":"24시 응급 동물병원"].filter(Boolean).join(" ");
 const directCount=vetListings.filter(v=>v.kind!=="confirm").length;
 const regionCount=new Set(vetListings.map(v=>v.region)).size;
 return <main className="bg-[#fffdf8] text-[#2e2a24]">
  <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
   <p className="text-xs font-black uppercase tracking-[.22em] text-[#a24b41]">FOURFEETZ · EMERGENCY VET FINDER</p>
   <h1 className="mt-3 text-4xl font-black tracking-tight leading-tight sm:text-5xl">{ko?"응급·야간·주말 동물병원 찾기":"Find emergency and weekend vets"}</h1>
   <p className="mt-4 max-w-3xl leading-8 text-[#665b51]">{ko?"한국의 지역별 응급 동물병원, 24시간·주말 진료와 일반 진료 참고 연락처를 확인하세요. 해외 5개국도 별도 수록했습니다. 병원이 공개한 영업시간을 참고자료로 표시하며 실시간 접수 여부는 확인할 수 없습니다.":"Find Korean veterinary emergency centers, night/weekend hours, routine-care contacts and public sources. Selected overseas clinics are also listed. Listed schedules are not live availability."}</p>
   <div className="mt-6 rounded-2xl border-2 border-[#e5b1a5] bg-[#fff1ec] p-5 text-[#693b35]">
    <h2 className="text-xl font-black">{ko?"지금 응급상황이라면":"If your pet needs emergency care now"}</h2>
    <p className="mt-2 text-sm leading-7 sm:text-base">{ko?"호흡이 힘들거나 의식이 없거나 심한 출혈·발작 등 위급한 증상이 있다면 검색에 시간을 보내지 말고 즉시 가까운 동물응급병원에 연락하여 이동하세요. 가능하면 이동 전 동물 종류, 증상, 발생 시각과 도착 예정시간을 알리세요.":"For severe breathing difficulty, unconsciousness, major bleeding or seizures, do not delay seeking emergency veterinary care to browse listings. Contact a nearby emergency vet and arrange immediate transport; if possible tell them the species, symptoms, onset and expected arrival."}</p>
    <a className="mt-2 inline-block text-sm font-bold underline" href="https://vmth.snu.ac.kr/subject/emergencyMedicine.do" target="_blank" rel="noopener noreferrer">{ko?"서울대학교 동물병원 응급의료 안내 ↗":"SNU veterinary emergency guidance ↗"}</a>
   </div>
   <div className="mt-7 overflow-hidden rounded-3xl"><NearbyMapSearch language={language} category="vet"/></div><p className="mt-4 flex flex-wrap gap-4 text-sm font-bold"><a className="underline" href="#vet-search-title">{ko?"국내 병원 찾기":"Korean hospital directory"} ↓</a><a className="underline" href="#international-emergency-vets">{ko?"해외 5개국 병원 찾기":"Explore international hospitals"} ↓</a></p>{!ko&&<InternationalVets language={language}/> }
   <section aria-labelledby="vet-search-title" className="mt-8 rounded-3xl border border-[#e6dacd] bg-white p-5 sm:p-7">
    <h2 id="vet-search-title" className="text-2xl font-black">{ko?"국내 지역별 찾기":"Korean regional directory"}</h2>
    <p className="mt-2 text-sm text-[#6a6158]">{ko?`공개 자료 ${vetListings.length}곳 · 시간 안내 확인 ${directCount}곳 · ${regionCount}개 지역 · 확인일 ${vetChecked}`:`${vetListings.length} listings · ${directCount} schedule sources · ${regionCount} regions · sources checked ${vetChecked}`}</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-3">
     <label className="text-sm font-bold">{ko?"시·도":"Region"}<select className="mt-1 block w-full rounded-xl border border-[#c9bdae] bg-white px-3 py-3 text-base" value={region} onChange={e=>setRegion(e.target.value as VetRegion|"all")}><option value="all">{ko?"모든 지역":"All regions"}</option>{Object.entries(vetRegions).map(([k,v])=><option key={k} value={k}>{v[l]}</option>)}</select></label>
     <label className="text-sm font-bold">{ko?"진료 구분":"Service hours"}<select className="mt-1 block w-full rounded-xl border border-[#c9bdae] bg-white px-3 py-3 text-base" value={mode} onChange={e=>setMode(e.target.value as VetFilter)}>{Object.entries(modes).map(([k,v])=><option key={k} value={k}>{v[l]}</option>)}</select></label>
     <label className="text-sm font-bold">{ko?"시·군·구 또는 병원명":"City, district or clinic"}<input type="search" className="mt-1 block w-full rounded-xl border border-[#c9bdae] px-3 py-3 text-base" placeholder={ko?"예: 김해, 분당":"e.g. Busan, Gimhae"} value={query} onChange={e=>setQuery(e.target.value)} maxLength={80}/></label>
    </div>
    <label className="mt-4 block max-w-lg text-sm font-bold">{ko?"필요한 진료 분야 (공식 안내 확인된 곳만)":"Required care (documented providers only)"}<select className="mt-1 block w-full rounded-xl border border-[#c9bdae] bg-white px-3 py-3" value={specialty} onChange={e=>setSpecialty(e.target.value)}><option value="all">{ko?"전체 · 미확인 포함":"All, including unverified"}</option><option value="exotic">{ko?"특수동물 진료":"Exotic animal care"}</option><option value="cat">{ko?"고양이친화 진료 안내":"Cat-friendly care listed"}</option><option value="surgery">{ko?"외과 수술 안내":"Surgery listed"}</option><option value="imaging">{ko?"영상진단센터 안내":"Imaging listed"}</option></select></label><p className="mt-2 text-xs text-[#6a6158]">{ko?"진료과 운영과 야간 접수 가능 여부는 별개입니다. 미수록은 진료 불가를 의미하지 않습니다.":"Department listings do not guarantee emergency acceptance. Omitted clinics may offer these services."}</p>
    <div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={()=>{setRegion("all");setMode("all");setQuery("");setSpecialty("all")}} className="rounded-xl border border-[#d6c9bb] px-4 py-3 text-sm font-bold">{ko?"검색 초기화":"Clear filters"}</button><a href={gov} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#f2eadd] px-4 py-3 text-sm font-bold">{ko?"전국 공식 동물병원 조회 ↗":"National official hospital directory ↗"}</a><a href={naverMap(searchTerm)} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#176a48] px-4 py-3 text-sm font-bold text-white">{ko?"네이버 지도에서 더 찾기 ↗":"Search Naver Map ↗"}</a><a href={kakaoMap(searchTerm)} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#c8b866] bg-[#fff5cf] px-4 py-3 text-sm font-bold">{ko?"카카오맵에서 찾기 ↗":"Search Kakao Map ↗"}</a></div>
    <p className="mt-3 text-xs leading-6 text-[#6a6158]">{ko?"포피츠 목록은 일부 병원의 공개 자료 모음입니다. 지도에는 더 많은 병원이 표시될 수 있지만 실제 진료 및 응급 접수 가능 여부는 직접 확인하세요.":"Our directory covers selected public listings. Maps may offer more results, but call to confirm the actual emergency and appointment availability."}</p>
   </section>
   <section className="mt-8" aria-labelledby="vet-results"><div className="flex flex-wrap items-baseline justify-between gap-3"><h2 id="vet-results" className="text-2xl font-black">{ko?"검색 결과":"Search results"}</h2><a href="#vet-compare" className="text-sm font-bold underline">{ko?"선택 병원 비교":"Compare selected"} ({selected.length}/3)</a><p aria-live="polite" className="text-sm font-bold text-[#6d5a4d]">{ko?`${list.length}개 병원 정보`:`${list.length} listings`}</p></div>
    <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
    {list.map(v=><article key={v.id} className="flex flex-col rounded-3xl border border-[#e4d6c7] bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center gap-2"><span className={"rounded-full px-3 py-1 text-xs font-extrabold "+(v.kind==="confirm"?"bg-[#f5e5cb] text-[#715021]":(v.kind==="weekend"||v.kind==="regular")?"bg-[#e7efe9] text-[#325b46]":"bg-[#fae3dd] text-[#963b30]")}>{kinds[v.kind][l]}</span><span className="text-xs font-bold text-[#827362]">{vetRegions[v.region][l]}</span></div>
      <h3 className="mt-3 text-xl font-black leading-snug">{ko?v.name:v.nameEn}</h3>{!ko&&<p lang="ko" className="mt-1 text-xs text-[#756557]">{v.name}</p>}
      <p className="mt-2 text-sm leading-6" lang="ko">{v.address}</p>
      <p className="mt-3 rounded-xl bg-[#f7f2eb] p-3 text-sm font-semibold leading-6">{ko?v.hours:v.hoursEn}</p>
      <div className="mt-3 rounded-xl bg-[#f7f2eb] p-3 text-xs leading-6"><b>{ko?"진료 분야":"Care specialties"}</b><p>{info(v.id)}</p>{specialties[v.id]&&<a className="underline" target="_blank" rel="noopener noreferrer" href={specialties[v.id].source}>{ko?"분야 출처":"Specialty source"} ↗</a>}<p className="mt-2"><b>{ko?"공개 초진 비용":"Published initial consultation"}: </b>{fees[v.id]?.initial??unknown}</p>{fees[v.id]&&<a className="underline" href={fees[v.id].source} target="_blank" rel="noopener noreferrer">{ko?"진료비 출처":"Fee source"} ↗</a>}</div><p className="mt-3 grow text-xs leading-6 text-[#6e6255]">{ko?v.note:v.noteEn}</p>
      <a className="mt-5 block rounded-xl bg-[#913f35] px-4 py-4 text-center text-base font-black text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#913f35]" href={dial(v.phone)}>{ko?"전화 확인":"Call to confirm"} · {v.phone}</a>
      <div className="mt-2 grid grid-cols-2 gap-2">{ko?<><a className="rounded-lg border border-[#d9cdbf] px-2 py-3 text-center text-xs font-bold" href={naverMap(v.name+" "+vetRegions[v.region][0])} target="_blank" rel="noopener noreferrer">네이버 지도 ↗</a><a className="rounded-lg border border-[#d9cdbf] px-2 py-3 text-center text-xs font-bold" href={kakaoMap(v.name+" "+vetRegions[v.region][0])} target="_blank" rel="noopener noreferrer">카카오맵 ↗</a></>:<a className="col-span-2 rounded-lg border border-[#d9cdbf] px-2 py-3 text-center text-xs font-bold" href={googleMap(v.name+" "+v.address)} target="_blank" rel="noopener noreferrer">Google Maps ↗</a>}</div>
      <label className="mt-4 flex items-center gap-2 rounded-lg bg-[#f7f2eb] p-3 text-sm font-bold"><input type="checkbox" checked={selected.includes(v.id)} disabled={selected.length===3&&!selected.includes(v.id)} onChange={()=>toggle(v.id)}/>{ko?"병원 비교에 추가":"Add to comparison"}</label><div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs leading-6 text-[#795a43]"><a href={v.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{v.kind==="confirm"?(ko?"공개 연락처·기관 출처":"Public directory/contact source"):(ko?"병원 공식 진료 안내":"Clinic's schedule source")} ↗</a>{v.extraSource&&<a href={v.extraSource} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko?"추가 안내":"More information"} ↗</a>}</div>
    </article>)}</div>
    {!list.length&&<div className="mt-5 rounded-2xl border border-dashed border-[#d8c9b7] p-6"><p className="font-black">{ko?"이 조건으로 수록된 병원이 없습니다.":"No curated results match these filters."}</p><p className="mt-2 text-sm leading-7">{ko?"병원이 없다는 의미는 아닙니다. 위 전국 공식 병원 조회 또는 지도 검색을 이용하고 전화로 운영 여부를 확인하세요.":"This does not mean there are no hospitals. Use the national directory or a map search above and call to confirm."}</p></div>}
   </section>
   <section id="vet-compare" className="mt-8 rounded-3xl border border-[#e6dacd] bg-white p-5 sm:p-7"><h2 className="text-2xl font-black">{ko?"병원 진료조건 비교":"Compare clinic conditions"} ({selected.length}/3)</h2><p className="mt-2 text-sm">{ko?"위 목록에서 최대 3곳을 선택하세요. 공개 비용은 실제 응급 견적이 아니며 입원비에 처치·약제 비용은 별도일 수 있습니다.":"Select up to three above. Published prices are not emergency quotes; admission fees may exclude treatment and medicine."}</p><div className="mt-4 grid gap-3 lg:grid-cols-3">{compare.map(v=><article key={v.id} className="rounded-xl border border-[#e6dacd] p-4 text-sm leading-6"><h3 className="font-black">{ko?v.name:v.nameEn}</h3><button type="button" className="mt-1 underline" onClick={()=>toggle(v.id)}>{ko?"제거":"Remove"}</button><p className="mt-2 font-bold">{kinds[v.kind][l]}</p><p>{ko?v.hours:v.hoursEn}</p><p className="mt-2">{info(v.id)}</p><p className="mt-2">{ko?v.note:v.noteEn}</p><p className="mt-2"><b>{ko?"초진":"Initial"}: </b>{fees[v.id]?.initial??unknown}</p><p><b>CBC: </b>{fees[v.id]?.cbc??unknown}</p><p><b>{ko?"1일 입원":"Daily admission"}: </b>{fees[v.id]?.detail??unknown}</p>{fees[v.id]&&<a className="block underline" href={fees[v.id].source} target="_blank" rel="noopener noreferrer">{ko?"공개 요금 출처":"Fee source"} ↗</a>}<a className="mt-2 block underline" href={v.source} target="_blank" rel="noopener noreferrer">{ko?"진료시간 출처":"Schedule source"} · {vetChecked}</a><a className="mt-2 block font-bold text-[#913f35]" href={dial(v.phone)}>{ko?"전화 확인":"Call to confirm"} · {v.phone}</a></article>)}</div>
 <div className="mt-5 rounded-xl bg-[#f7f2eb] p-4"><h3 className="font-black">{ko?"전국 공개 진료비 기준 (2025년 조사 평균)":"National cost reference (2025 survey means)"}</h3><dl className="mt-2 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">{([["초진","Initial visit",10520],["개 종합백신","Dog combination vaccine",26337],["고양이 종합백신","Cat combination vaccine",39478],["전혈구검사","CBC",35973],["혈액화학검사","Blood chemistry",86502],["개 입원비","Dog admission",65040]] as const).map(row=><div key={row[0]}><dt>{row[l]}</dt><dd className="font-bold">₩{row[2].toLocaleString("ko-KR")}</dd></div>)}</dl><p className="mt-3 text-xs leading-6">{ko?"전국 통계이며 개별 병원 확정 가격이나 응급·수술 총액이 아닙니다.":"National statistics, not individual hospital quotes or emergency/surgery totals."}</p><a className="mt-2 inline-block text-sm font-bold underline" href="https://animalclinicfee.or.kr/info/payInfo.do" target="_blank" rel="noopener noreferrer">{ko?"공식 지역별 진료비 조회":"Official regional veterinary fee search"} ↗</a> · <a className="text-sm underline" href="https://www.mafra.go.kr/bbs/home/792/592824/download.do#page=3" target="_blank" rel="noopener noreferrer">{ko?"조사 원문":"Survey source"} ↗</a></div></section>
 {ko&&<InternationalVets language={language}/>}<DecisionWorksheet language={language} category="vet"/>
 <section className="mt-12 rounded-3xl bg-[#f4f0e8] p-6 sm:p-8"><h2 className="text-2xl font-black">{ko?"전화 연결 시 확인할 내용":"What to ask when you call"}</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-[#665b51]">{(ko?["지금 응급 환자 접수가 가능한가요? (입원·야간·일반 진료는 서로 다릅니다.)","반려동물의 종·나이·대략적인 체중, 증상, 발생 시간과 현재 상태를 알립니다.","특수동물 진료 여부, 필요한 의뢰·이전 진료 기록, 예상 도착 시간, 정확한 출입구를 확인합니다.","안정적인 상황에서 야간·휴일 추가 진료비와 보호자 참관 가능 여부를 확인합니다."]:["Can you accept an emergency patient now? Boarding, night intake and routine schedules may differ.","Share species, age, approximate weight, symptoms, onset and current condition.","Confirm exotic-pet capability, any needed referral/records, expected arrival and exact entrance.","If the situation is stable, ask about after-hours fees and guardian access."]).map(x=><li key={x}>{x}</li>)}</ol><p className="mt-5 text-xs leading-6 text-[#665b51]">{ko?"이 검색은 병원의 진료 수준 추천이나 실시간 응급상황 판단 도구가 아닙니다. 광고·순위·제휴 없이 공개 자료를 정리하며, 변경·오류는 하단 등록·수정 요청을 통해 알려주세요.":"This directory is not a rating, live emergency triage or guarantee of admission. No paid ranking or referral is included. Report updates using the listing request below."}</p></section>
  </div>
 </main>
}
