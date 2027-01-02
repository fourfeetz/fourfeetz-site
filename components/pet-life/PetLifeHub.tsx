import Link from "next/link";
import PetLifeHomeHero from "@/components/pet-life/PetLifeHomeHero";
import NearbyMapSearch from "@/components/pet-life/NearbyMapSearch";
import { petLifeSections, petLifeGuide } from "@/lib/pet-life/sections";

type Lang = "ko" | "en";

function ServiceIcon({kind}:{kind:string}) {
  return <svg width="54" height="54" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="19" fill={kind==="emergency"?"#F9E4DE":"#E6EEE4"}/>
    {kind==="emergency"?<g stroke="#973e33" strokeWidth="4" strokeLinecap="round"><rect x="13" y="13" width="38" height="38" rx="10"/><path d="M32 22v20M22 32h20"/></g>:kind==="memorial"?<g stroke="#527160" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M32 50V25M32 35c-10 0-17-7-18-17 10 0 18 7 18 17M32 28c10 0 17-6 19-15-10 0-19 6-19 15M24 51h16"/></g>:kind==="facility"?<g stroke="#3A654C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 30L32 13l20 17M18 27v24h28V27M27 51V37h10v14"/><circle cx="32" cy="28" r="4"/></g>:kind==="calendar"?<g stroke="#3A654C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><rect x="13" y="17" width="38" height="35" rx="6"/><path d="M22 12v10M42 12v10M13 28h38M24 39l5 5 11-10"/></g>:kind==="chart"?<g stroke="#3A654C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 50h37M20 50V35h8v15M34 50V26h8v24M48 50V17h4v33"/><path d="m17 27 14-9 9 4 11-12"/></g>:<g stroke="#3A654C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><rect x="15" y="12" width="36" height="40" rx="6"/><path d="m22 25 3 3 6-7m-9 16 3 3 6-7m5-9h8m-8 12h8"/></g>}
  </svg>;
}

export function PetLifeEntry({language}:{language:Lang}){
  const ko=language==="ko";const prefix=ko?"/ko":"";
  return <section aria-labelledby="pet-life-entry" className="border-y border-[#dce6d9] bg-[#f1f6ee] px-5 py-12 sm:px-8 sm:py-16">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-xs font-black tracking-[.2em] text-[#50745a]">FOURFEETZ · PET LIFE</p>
          <h2 id="pet-life-entry" className="mt-2 text-3xl font-black tracking-tight text-[#223b2a] sm:text-4xl">{ko?"반려생활에 꼭 필요한 정보":"Practical help for life with pets"}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#536656] sm:text-base">{ko?"응급동물병원, 장례시설, 호텔·카페·훈련소를 찾고 지역별 지원사업과 요금, 생애별 준비를 확인하세요.":"Find vets, pet funeral services and facilities near you, plus selected official benefits in six countries, Korean service prices and life-stage checklists."}</p>
        </div>
        <Link href={prefix+"/pet-life"} className="rounded-full border border-[#97b19a] bg-white px-5 py-3 text-sm font-black text-[#264c35] hover:bg-[#e4eee1]">{ko?"반려생활 센터 전체 보기":"Open Pet Life Center"} →</Link>
      </div>
      <PetLifeHomeHero language={language}/>
      <ServiceCards language={language}/>
    </div>
  </section>;
}

function ServiceCards({language}:{language:Lang}){
  const ko=language==="ko";const prefix=ko?"/ko":"";
  return <div className="mt-7 grid gap-4 md:grid-cols-3">
    {petLifeSections.map((s,i)=><Link key={s.slug} href={prefix+"/pet-life/"+s.slug} className={"group flex h-full flex-col rounded-3xl border bg-white p-6 text-[#263b2c] shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#547b5d] "+(s.slug==="emergency-vets"?"border-[#e5b1a5] hover:border-[#aa655a]":"border-[#d8e3d6] hover:border-[#87a68b]")}>
      <div className="flex items-center justify-between gap-3"><ServiceIcon kind={s.icon}/><span className="text-xs font-extrabold tracking-[.18em] text-[#68816a]">0{i+1}</span></div>
      <p className="mt-5 text-xs font-bold text-[#547b5d]">{ko?s.tagKo:s.tagEn}</p>
      <h3 className="mt-2 text-xl font-black leading-snug">{ko?s.ko:s.en}</h3>
      <p className="mt-3 grow text-sm leading-7 text-[#546454]">{ko?s.detailKo:s.detailEn}</p>
      <span className="mt-6 inline-flex text-sm font-black text-[#346247] group-hover:underline">{ko?"무료로 이용하기":"Explore for free"} →</span>
    </Link>)}
  </div>;
}

export default function PetLifeHub({language}:{language:Lang}){
  const ko=language==="ko";const prefix=ko?"/ko":"";
  return <main className="bg-[#fffdf8] text-[#223b2a]">
    <div className="border-b border-[#d8e3d6] bg-[#f1f6ee] px-5 py-12 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-black tracking-[.2em] text-[#50745a]">FOURFEETZ · PET LIFE CENTER</p>
        <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-6xl">{ko?"포피츠 반려생활 정보센터":"FourFeetz Pet Life Center"}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[#536656]">{ko?"반려동물과 함께 살아가는 데 필요한 시설과 정보를 한곳에서 찾으세요. 응급·장례·여가시설을 지도에서 검색하고, 우리 동네의 지원사업과 서비스 요금, 생애별 체크리스트도 비교할 수 있습니다.":"Discover local pet services worldwide through maps, compare selected Korean facility listings and service prices, find support programs and keep track of life-stage preparations."}</p>
        <div className="mt-6 rounded-2xl border border-[#d8e3d6] bg-white p-5 text-sm leading-7"><h2 className="text-xl font-black">{ko?"지도에서 찾고, 포피츠에서 결정하세요":"Find on a map. Decide with FourFeetz."}</h2><p className="mt-2">{ko?"병원은 진료 분야·공개 진료비, 장례식장은 체중별 기본 비용, 호텔·카페·훈련소는 이용 조건과 요금을 비교합니다. 국내외 117개 시설의 선별 자료를 확인하세요. 전 세계 업체도 직접 확인한 조건과 견적을 무료 선택표에 기록해 비교할 수 있습니다.":"Compare clinic specialties and published fees, funeral base prices by weight, and boarding, activity and training rates. Explore 117 selected facility listings across six countries. Use the free decision sheet to compare confirmed details of providers anywhere."}</p></div>
        <Link href={prefix+"/pet-life/guide"} className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#b7cdbb] bg-white p-5 text-[#285340] hover:border-[#547b5d]"><div><h2 className="text-xl font-black">{ko?"어디서 시작해야 할까요? 1분 맞춤 안내":"Not sure where to begin? Take the one-minute guide"}</h2><p className="mt-2 text-sm leading-6">{ko?"지역과 반려동물의 상황에 맞는 시설·도구·체크리스트를 연결합니다.":"Find relevant facilities, tools and checklists for your own circumstances."}</p></div><span className="rounded-full bg-[#286142] px-4 py-3 text-sm font-black text-white">{ko?"무료로 시작":"Start free"} →</span></Link>
        <ServiceCards language={language}/>
        <p className="mt-5 text-xs leading-6 text-[#677968]">{ko?"국내 업체와 미국·영국·캐나다·호주·일본의 선별 시설·지원사업 자료를 제공하며, 해외 업체의 공개 요금은 현지 통화로 표시합니다. 전 세계 지도 검색도 함께 제공합니다. 각 페이지의 출처와 확인일을 참고하고 실제 신청·예약 전 해당 기관 또는 업체에 최종 확인하세요.":"Selected directories and benefits cover Korea, the US, UK, Canada, Australia and Japan. Overseas published fees use local currency, and worldwide map results open on the map provider. Check each source and verification date, and confirm current conditions with the provider before applying or booking."}</p>
      </div>
    </div>
    <NearbyMapSearch language={language} />
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <h2 className="text-3xl font-black">{ko?"함께 사용하면 더 유용한 자료":"More practical resources"}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          {href:"/tools/pet-pad-cost-calculator",title:ko?"배변패드 가격·월 지출 계산기":"Pet pad cost calculator",desc:ko?"장당 비용과 실제 구매 예상액을 비교합니다.":"Compare per-pad cost and actual pack purchases."},
          {href:"/tools",title:ko?"무료 도구 모음":"Free tools",desc:ko?"영상 크기·용량·제작 비용 등 계산 도구를 이용합니다.":"Calculate video dimensions, file size and production costs."},
          {href:"/store/pet-picks",title:ko?"추천 반려동물 용품":"Pet supply picks",desc:ko?"구매 전 확인할 실제 상품 규격과 제휴 판매 링크를 살펴보세요.":"Check product specifications and affiliate shopping links."},
        ].map(item=><Link key={item.href} href={prefix+item.href} className="rounded-2xl border border-[#e1d8cb] bg-white p-5 hover:border-[#7b987e]"><h3 className="font-black text-[#2b3d30]">{item.title} →</h3><p className="mt-2 text-sm leading-7 text-[#637064]">{item.desc}</p></Link>)}
      </div>
      <div className="mt-8 rounded-2xl bg-[#f6f1e7] p-5 text-sm leading-7 text-[#695f50]"><b>{ko?"정보 확인 원칙":"Our information standard"}</b><p>{ko?"공개 출처가 있는 정보와 설명 예시를 구분합니다. 등록·지원 및 이용 조건은 변동될 수 있으며, 의료 상담이나 업체의 실제 예약을 대신하지 않습니다. 개인 기록은 별도 안내가 있는 경우를 제외하고 해당 기기에서만 사용합니다.":"We distinguish information supported by public sources from illustrative examples. Program and service conditions may change, and these tools do not replace medical advice or a confirmed booking. Personal records stay on your device unless separately stated."}</p></div>
    </section>
  </main>;
}

export function PetLifeNav({language,current}:{language:Lang;current:string}){
  const ko=language==="ko", prefix=ko?"/ko":"";
  return <nav aria-label={ko?"반려생활 센터 메뉴":"Pet Life Center navigation"} className="border-b border-[#d9e4d7] bg-[#f1f6ee] px-5 py-3 sm:px-8">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 text-sm">
      <Link href={prefix+"/pet-life"} className="rounded-full px-3 py-2 font-black text-[#375740] hover:bg-white">{ko?"← 반려생활 전체":"← Pet Life Center"}</Link>
      {[...petLifeSections,petLifeGuide].map(s=><Link key={s.slug} href={prefix+"/pet-life/"+s.slug} aria-current={s.slug===current?"page":undefined} className={s.slug===current?"rounded-full bg-[#356146] px-3 py-2 font-bold text-white":"rounded-full bg-white px-3 py-2 font-semibold text-[#3b6046] hover:underline"}>{ko?s.ko:s.en}</Link>)}
    </div>
  </nav>;
}
