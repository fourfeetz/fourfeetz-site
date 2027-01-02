"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { annualBudget, countries, goals, guideLinks, guideMapSearch, type GuideInput, type GuideLink } from "@/lib/pet-life/navigator";
import { trackAction } from "@/lib/commerceEvents";
import { rememberGuideTransfer } from "@/components/pet-life/useGuideTransfer";

type Language = "ko" | "en";
type Resource = {path:string;ko:string;en:string;detailKo:string;detailEn:string;paid?:boolean;affiliate?:boolean};
const resources: Record<GuideLink, Resource> = {
 emergency:{path:"/pet-life/emergency-vets",ko:"응급·야간·주말 동물병원",en:"Emergency and weekend vets",detailKo:"공개 진료시간·전화번호·위치를 확인하고 전화로 접수 가능 여부를 확인하세요.",detailEn:"Check published hours, contact details and location, then call to confirm emergency intake."},
 facilities:{path:"/pet-life/facilities",ko:"호텔·카페·훈련소 비교",en:"Compare boarding and pet facilities",detailKo:"이용 조건·공개 요금·돌봄 방식과 직접 확인한 견적을 비교하세요.",detailEn:"Compare published admission conditions, fees, care arrangements and confirmed quotes."},
 prices:{path:"/pet-life/local-prices",ko:"우리 동네 서비스 물가지도",en:"Korean local service prices",detailKo:"미용·호텔·유치원 요금과 추가 비용을 확인하세요.",detailEn:"Compare listed grooming, boarding and daycare fees and extras in Korea."},
 budget:{path:"/tools/pet-monthly-budget-calculator",ko:"월간 양육비 계산기",en:"Monthly pet budget calculator",detailKo:"실제 지출을 입력해 월·연간 예상 비용을 비교하세요.",detailEn:"Enter your actual spending and compare estimated monthly and annual costs."},
 food:{path:"/tools/pet-food-price-calculator",ko:"사료 단가·구매주기 계산기",en:"Food cost and refill calculator",detailKo:"이미 정한 급여량과 상품 가격을 입력해 소모 비용을 비교하세요.",detailEn:"Use your existing feeding amount and pack prices to compare consumption costs."},
 pads:{path:"/tools/pet-pad-cost-calculator",ko:"배변패드 비용 계산기",en:"Dog pad cost calculator",detailKo:"장당 가격과 월간 구매 비용을 확인하세요.",detailEn:"Compare cost per pad and expected pack purchases."},
 picks:{path:"/store/pet-picks",ko:"반려견 추천 용품",en:"Dog supply picks in Korea",detailKo:"쿠팡·네이버로 연결되는 상품 규격을 확인하고 필요한 것만 구매하세요.",detailEn:"Check specifications of products available through Korean shopping links.",affiliate:true},
 benefits:{path:"/pet-life/benefits",ko:"지역별 혜택·지원사업",en:"Pet benefits and public support",detailKo:"선별된 6개국의 공식 공고와 대상·기간·서류를 확인하세요.",detailEn:"Check selected official programs, eligibility, dates and documents across six countries."},
 "care-kit":{path:"/store/pet-care-record-kit",ko:"돌봄 기록 키트",en:"Pet care record kit",detailKo:"식사·일상·인계 기록 서식의 무료 미리보기를 확인하세요.",detailEn:"Try the free preview of printable care and handoff forms.",paid:true},
 funerals:{path:"/pet-life/funerals",ko:"장례식장·장례서비스 비교",en:"Pet funeral and cremation services",detailKo:"인허가, 공개 요금과 기본·선택 항목을 직접 확인하세요.",detailEn:"Check licensing, published fees, inclusions and optional services."},
 "checklist-adoption":{path:"/pet-life/life-checklist#adoption",ko:"입양과 첫 한 달 체크리스트",en:"Adoption and first-month checklist",detailKo:"안전한 공간, 돌봄 담당과 등록 준비를 확인하세요.",detailEn:"Prepare a safe space, household routines and registration checks."},
 "checklist-adult":{path:"/pet-life/life-checklist#adult",ko:"일상 돌봄 체크리스트",en:"Everyday care checklist",detailKo:"일과·돌봄 인계·비상 연락망을 정리하세요.",detailEn:"Organize routines, caregiver handoffs and emergency contacts."},
 "checklist-senior":{path:"/pet-life/life-checklist#senior",ko:"노령기 생활 체크리스트",en:"Senior pet care checklist",detailKo:"평소 상태 변화와 생활환경을 정리하고 진료 계획을 수의사와 상의하세요.",detailEn:"Record changes from your pet's baseline and discuss the care plan with your vet."},
 "checklist-farewell":{path:"/pet-life/life-checklist#farewell",ko:"이별 준비 체크리스트",en:"Farewell preparation checklist",detailKo:"필요한 확인 사항만 원하는 속도로 정리하세요.",detailEn:"Review only the steps that are helpful to you, at your own pace."},
};

const goalLabels:Record<GuideInput["goal"],[string,string]> = {
 daily:["일상 돌봄과 생애별 준비","Everyday care and life-stage planning"],
 facilities:["호텔·카페·돌봄시설 찾기","Find boarding and pet facilities"],
 budget:["양육비와 소모품 절약","Plan costs and supplies"],
 benefits:["지원금·혜택 확인","Find benefits and support"],
 emergency:["응급·야간·주말 병원","Emergency / after-hours veterinary care"],
 funeral:["장례·이별 준비","Funeral and farewell preparation"],
};
const speciesLabels={dog:["강아지","Dog"],cat:["고양이","Cat"],other:["기타 반려동물","Other pet"]} as const;
const stageLabels={adoption:["입양 전·첫 한 달","Adoption / first month"],adult:["성장기·성체·일상","Growing / adult / everyday care"],senior:["노령기","Senior care"]} as const;
const field="mt-2 block min-h-12 w-full rounded-xl border border-[#b8cabc] bg-white px-3 py-3 text-base text-[#263d2c] focus-visible:outline-2 focus-visible:outline-[#286142]";
const defaultInput=(language:Language):GuideInput=>({country:language==="ko"?"kr":"us",area:"",species:"dog",stage:"adult",goal:"daily",weight:"",budget:""});
const mapNames={naver:["네이버 지도","Naver Map"],kakao:["카카오맵","Kakao Map"],google:["Google 지도","Google Maps"]} as const;

export default function PetLifeNavigator({language}:{language:Language}){
 const ko=language==="ko", idx=ko?0:1, prefix=ko?"/ko":"";
 const [input,setInput]=useState<GuideInput>(()=>defaultInput(language));
 const [result,setResult]=useState<GuideInput|null>(null);
 const outputRef=useRef<HTMLHeadingElement>(null);
 function change<K extends keyof GuideInput>(key:K,value:GuideInput[K]){
   setInput(previous=>({...previous,[key]:value,...(key==="country"?{budget:"",area:""}:{})}));
   setResult(null);
 }
 const emergency=input.goal==="emergency";
 const active=result;
 const resultLinks=active?guideLinks(active):[];
 const map=guideMapSearch(active??input);
 const goal=input.goal;
 const mapLinks=map.map(m=><a key={m.provider} href={m.href} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#a6bdac] bg-white px-4 py-3 text-sm font-black text-[#285340] hover:bg-[#edf4ed]" onClick={()=>trackAction("pet_life_guide_map_click",{language,provider:m.provider})}>{mapNames[m.provider][idx]} ↗</a>);
 const amt=active?annualBudget(active.budget):null;
 const currency=active?countries[active.country].currency:"";
 const money=(n:number)=>new Intl.NumberFormat(ko?"ko-KR":"en-US",currency?{style:"currency",currency,maximumFractionDigits:2}:{maximumFractionDigits:2}).format(n);
 return <main className="bg-[#fffdf8] text-[#223b2a]">
   <section className="border-b border-[#d8e3d6] bg-[#edf4ed] px-5 py-8 sm:px-8 sm:py-14"><div className="mx-auto max-w-6xl">
     <p className="text-xs font-black tracking-[.2em] text-[#50745a]">FOURFEETZ · PET LIFE GUIDE</p>
     <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{ko?"우리 아이를 위한 1분 맞춤 안내":"Your one-minute pet life guide"}</h1>
     <p className="mt-4 max-w-3xl leading-7 text-[#536656]">{ko?"지역과 반려생활 상황을 고르면 지금 필요한 시설, 무료 도구, 준비 체크리스트를 안내합니다. 결과는 정보 탐색용이며 시설의 실제 예약·수용 가능 여부나 혜택 자격을 보장하지 않습니다.":"Choose your location and needs to discover relevant facilities, free tools and checklists. This is a planning guide, not a confirmed booking or determination of eligibility."}</p>
     <Link href={prefix+"/pet-life/emergency-vets"} className="mt-5 inline-flex min-h-12 items-center rounded-xl border border-[#b77a70] bg-white px-4 py-3 font-black text-[#923b31]">{ko?"응급 상황인가요? 바로 동물병원 찾기":"Urgent situation? Find emergency vets now"} →</Link>
   </div></section>
   <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
     <form onSubmit={e=>{e.preventDefault();setResult({...input});trackAction("pet_life_guide_complete",{language});requestAnimationFrame(()=>outputRef.current?.focus());}} className="rounded-3xl border border-[#d2dfd3] bg-white p-5 shadow-sm sm:p-8">
       <h2 className="text-2xl font-black">{ko?"현재 어떤 도움이 필요하세요?":"What do you need today?"}</h2><p className="mt-2 text-sm text-[#52655a]">{ko?"회원가입·AI 크레딧 없이 무료. 입력값은 이 화면에서만 처리됩니다.":"Free, no sign-up or AI credits. Your inputs are processed in this page only."}</p>
       <label className="mt-5 block text-sm font-bold">{ko?"도움이 필요한 분야":"Choose a goal"}<select className={field} value={goal} onChange={e=>change("goal",e.target.value as GuideInput["goal"])}>{goals.map(g=><option value={g} key={g}>{goalLabels[g][idx]}</option>)}</select></label>
       <div className="mt-5 grid gap-4 sm:grid-cols-2">
         <label className="block text-sm font-bold">{ko?"국가":"Country"}<select className={field} value={input.country} onChange={e=>change("country",e.target.value as GuideInput["country"])}>{Object.entries(countries).map(([k,c])=><option key={k} value={k}>{c[language]}</option>)}</select></label>
         <label className="block text-sm font-bold">{ko?"도시·시군구 (선택)":"City or district (optional)"}<input className={field} type="text" maxLength={100} value={input.area} onChange={e=>change("area",e.target.value)} placeholder={ko?"예: 김해시 또는 Sydney":"e.g. London or 김해시"}/></label>
         {!emergency&&<>
           <label className="block text-sm font-bold">{ko?"반려동물 종류":"Pet type"}<select className={field} value={input.species} onChange={e=>change("species",e.target.value as GuideInput["species"])}>{Object.entries(speciesLabels).map(([k,s])=><option key={k} value={k}>{s[idx]}</option>)}</select></label>
           <label className="block text-sm font-bold">{ko?"생애 단계":"Life stage"}<select className={field} value={input.stage} onChange={e=>change("stage",e.target.value as GuideInput["stage"])}>{Object.entries(stageLabels).map(([k,s])=><option key={k} value={k}>{s[idx]}</option>)}</select></label>
           <label className="block text-sm font-bold">{ko?"체중 kg (선택)":"Weight in kg (optional)"}<input className={field} type="number" min="0.01" max="1000" step="any" inputMode="decimal" value={input.weight} onChange={e=>change("weight",e.target.value)} placeholder="8"/></label>
           {goal!=="funeral"&&<label className="block text-sm font-bold">{ko?"월 목표 예산 (선택)":"Monthly target budget (optional)"}{countries[input.country].currency?" · "+countries[input.country].currency:""}<input className={field} type="number" min="0" max="1000000000" step="any" inputMode="decimal" value={input.budget} onChange={e=>change("budget",e.target.value)} placeholder={input.country==="kr"?"150000":"150"}/></label>}
         </>}
       </div>
       {emergency?<div className="mt-5 rounded-xl border border-[#e3c1b8] bg-[#fff7f2] p-4"><p className="font-black text-[#923b31]">{ko?"지금 도움이 필요하다면 진단을 기다리지 마세요. 가까운 병원에 전화하세요.":"If your pet needs urgent care, don't wait for a guide. Call a nearby vet now."}</p><div className="mt-3 flex flex-wrap gap-2">{mapLinks}</div></div>:null}
       <div className="mt-6 flex flex-wrap gap-3"><button type="submit" className="min-h-12 rounded-full bg-[#286142] px-6 py-3 font-black text-white hover:bg-[#1c4932]">{ko?"맞춤 안내 보기":"Show my guide"} →</button><button type="button" onClick={()=>{setInput(defaultInput(language));setResult(null);}} className="min-h-12 rounded-full border border-[#b8cabc] px-5 py-3 font-bold">{ko?"초기화":"Reset"}</button></div>
       <p className="mt-4 text-xs leading-6 text-[#52655a]">{ko?"체중·예산은 저장하지 않습니다. 상세 검색을 누르면 국가·지역만 이 탭에 2분간 임시 전달되며 서버나 통계로 보내지 않습니다. 지도 버튼을 누르면 입력 지역이 지도 서비스에 전달됩니다. 사이트 이용 통계는 기존 개인정보 처리방침에 따릅니다.":"Weight and budget are not saved. Opening a directory carries only country and area within this tab for up to two minutes, never to our server or analytics. Clicking a map sends the area to that provider. Site usage statistics follow our privacy policy."}</p>
     </form>
     {active&&<section className="mt-7 rounded-3xl border border-[#cfded1] bg-[#f4f8f3] p-5 sm:p-8" aria-labelledby="guide-result" aria-live="polite">
       <h2 ref={outputRef} id="guide-result" tabIndex={-1} className="text-3xl font-black outline-offset-4">{ko?"지금 필요한 맞춤 안내":"Your recommended next steps"}</h2>
       <p className="mt-2 text-sm leading-6 text-[#52655a]">{countries[active.country][language]}{active.area.trim()?" · "+active.area.trim():""} · {goalLabels[active.goal][idx]}{active.goal!=="emergency"?" · "+speciesLabels[active.species][idx]+" · "+stageLabels[active.stage][idx]:""}</p>
       {active.goal==="facilities"||active.goal==="funeral"?<p className="mt-3 text-sm leading-7">{ko?"체중별 수용 조건과 최종 요금은 시설에 직접 확인하세요.":"Confirm weight-based acceptance and final prices directly with the provider."}{active.weight.trim()&&Number(active.weight)>0?" "+(ko?"입력한 체중: ":"Your entered weight: ")+active.weight+" kg.":""}</p>:null}
       {active.goal==="benefits"&&<p className="mt-3 text-sm leading-7">{active.country==="other"?(ko?"현재 선별 지원사업 자료는 6개국 중심입니다. 거주 지역의 관할 기관에서 추가 혜택을 확인하세요.":"Our selected benefit listings focus on six countries; check your local authority for other programs."):(ko?"국가·지역과 신청 기한을 공식 공고에서 확인하세요. 이 안내는 자격 판정이 아닙니다.":"Check country, locality and deadlines in the official notice; this is not an eligibility check.")}</p>}
       {active.species==="other"&&active.goal!=="emergency"&&<p className="mt-3 text-sm leading-7">{ko?"강아지·고양이 중심 자료가 포함될 수 있으므로 다른 동물의 수용·적합 여부를 시설이나 수의사에게 확인하세요.":"Some resources focus on dogs and cats. Confirm species-specific acceptance or suitability with the provider or veterinarian."}</p>}
       {amt!==null&&active.goal!=="emergency"&&active.goal!=="funeral"&&<div className="mt-4 rounded-2xl border border-[#cbdccd] bg-white p-4"><p className="text-sm font-bold text-[#536656]">{ko?"입력한 월 예산 기준 연간 목표":"Annual target from your entered monthly budget"}</p><p className="mt-1 text-2xl font-black">{money(amt)}</p><p className="mt-1 text-xs">{ko?"실제 비용 예측이 아닌 월 예산 × 12입니다. 계산기 통화 표시는 선택 언어에 따라 다릅니다.":"This is your monthly budget × 12, not an actual cost estimate. Calculator currency labels depend on the selected language."}</p></div>}
       {map.length>0&&!emergency&&<div className="mt-5 flex flex-wrap gap-2">{mapLinks}</div>}
       <ol className="mt-6 grid gap-3 sm:grid-cols-2">{resultLinks.map((id,i)=>{const r=resources[id];return <li key={id} className="rounded-2xl border border-[#d5e1d6] bg-white p-5">
        <p className="text-xs font-black uppercase tracking-widest text-[#427454]">{String(i+1).padStart(2,"0")} · {r.affiliate?(ko?"제휴 상품":"Affiliate shopping"):r.paid?(ko?"유료 상품 · 무료 미리보기":"Paid product · free preview"):(ko?"무료 안내":"Free resource")}</p>
        <h3 className="mt-2 text-xl font-black">{r[language]}</h3><p className="mt-2 text-sm leading-7 text-[#52655a]">{ko?r.detailKo:r.detailEn}</p>
        <Link className="mt-4 inline-flex min-h-11 items-center font-bold text-[#286142] underline underline-offset-4" href={prefix+r.path} onClick={event=>{if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey) rememberGuideTransfer(id,active);trackAction("pet_life_guide_resource_click",{language,resource:id});}}>{ko?"자세히 보기":"Open resource"} →</Link>
       </li>})}</ol>
       <p className="mt-5 text-xs leading-6 text-[#52655a]">{ko?"건강 진단이나 예약을 대신하지 않습니다. 제휴 링크로 구매 시 포피츠가 수수료를 받을 수 있으며 추천 순위와 응급 정보에는 영향을 주지 않습니다.":"This is not a medical diagnosis or booking. FourFeetz may earn a commission on eligible affiliate purchases; commissions do not determine guidance order or emergency information."}</p>
     </section>}
     <section className="mt-8 rounded-3xl border border-[#e2dfd6] bg-white p-5 sm:p-7" aria-labelledby="examples-title">
      <h2 id="examples-title" className="text-2xl font-black">{ko?"이렇게 활용할 수 있어요":"Examples of how to use your guide"}</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
       {[
        {title:ko?"김해에서 반려견 호텔 예약 준비":"Planning boarding in Korea",desc:ko?"호텔·시설 찾기를 선택하고 김해시와 강아지 체중을 입력하세요. 지도에서 실제 시설을 찾은 뒤 포피츠의 공개 비용 비교표에서 추가 요금과 수용 조건을 확인할 수 있습니다.":"Choose facilities, enter your city and your dog's weight. Find local providers on the map, then use the comparison pages to check conditions and fees."},
        {title:ko?"노령묘의 일상 준비":"Planning senior cat care",desc:ko?"일상 돌봄, 고양이, 노령기를 선택하면 노령기 체크리스트와 돌봄 기록 양식으로 이어집니다. 관찰한 변화와 상담 질문을 정리하고 진료 계획은 수의사에게 확인하세요.":"Select everyday care, cat and senior to reach the senior checklist and handoff forms. Record changes and questions; consult a veterinarian for a care plan."},
        {title:ko?"월간 지출 관리":"Managing monthly costs",desc:ko?"양육비 절약을 선택하고 목표 금액을 입력하면 연간 목표와 사료·소모품 비용 계산기를 안내합니다. 실제 구매 가격으로 비교하세요.":"Choose costs and supplies and enter your target budget. Review your annual target and find food and supply cost tools using actual prices."}
       ].map(x=><div key={x.title} className="rounded-xl bg-[#f4f8f3] p-4"><h3 className="font-black">{x.title}</h3><p className="mt-2 text-sm leading-7 text-[#52655a]">{x.desc}</p></div>)}
      </div>
     </section>
     <div className="mt-8 rounded-2xl border border-[#e2dfd6] bg-white p-5"><h2 className="font-black">{ko?"언제든지 다른 도움도 확인하세요.":"Explore the rest of Pet Life anytime."}</h2><Link className="mt-2 inline-block font-bold text-[#286142] underline" href={prefix+"/pet-life"}>{ko?"반려생활 정보센터 전체 보기":"Open the Pet Life Center"} →</Link></div>
   </section>
 </main>;
}
