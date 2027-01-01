import Link from "next/link";
import { petLifeSections } from "@/lib/pet-life/sections";

type Lang = "ko" | "en";

function ServiceIcon({kind}:{kind:string}) {
  return <svg width="54" height="54" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="19" fill="#E6EEE4"/>
    {kind==="calendar"?<g stroke="#3A654C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><rect x="13" y="17" width="38" height="35" rx="6"/><path d="M22 12v10M42 12v10M13 28h38M24 39l5 5 11-10"/></g>:kind==="chart"?<g stroke="#3A654C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 50h37M20 50V35h8v15M34 50V26h8v24M48 50V17h4v33"/><path d="m17 27 14-9 9 4 11-12"/></g>:<g stroke="#3A654C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><rect x="15" y="12" width="36" height="40" rx="6"/><path d="m22 25 3 3 6-7m-9 16 3 3 6-7m5-9h8m-8 12h8"/></g>}
  </svg>;
}

export function PetLifeEntry({language}:{language:Lang}){
  const ko=language==="ko";const prefix=ko?"/ko":"";
  return <section aria-labelledby="pet-life-entry" className="border-y border-[#dce6d9] bg-[#f1f6ee] px-5 py-12 sm:px-8 sm:py-16">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-xs font-black tracking-[.2em] text-[#50745a]">FOURFEETZ · PET LIFE</p>
          <h2 id="pet-life-entry" className="mt-2 text-3xl font-black tracking-tight text-[#223b2a] sm:text-4xl">{ko?"반려생활에 꼭 필요한 정보":"Practical help for life with pets"}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#536656] sm:text-base">{ko?"공식 지원사업 확인부터 우리 동네 서비스 비용, 생애별 준비까지. 반려생활을 더 잘 계획하는 무료 도구와 정보를 만나보세요.":"Find official support notices, local service prices, and practical life-stage checklists in one place."}</p>
        </div>
        <Link href={prefix+"/pet-life"} className="rounded-full border border-[#97b19a] bg-white px-5 py-3 text-sm font-black text-[#264c35] hover:bg-[#e4eee1]">{ko?"반려생활 센터 전체 보기":"Open Pet Life Center"} →</Link>
      </div>
      <ServiceCards language={language}/>
    </div>
  </section>;
}

function ServiceCards({language}:{language:Lang}){
  const ko=language==="ko";const prefix=ko?"/ko":"";
  return <div className="mt-7 grid gap-4 md:grid-cols-3">
    {petLifeSections.map((s,i)=><Link key={s.slug} href={prefix+"/pet-life/"+s.slug} className="group flex h-full flex-col rounded-3xl border border-[#d8e3d6] bg-white p-6 text-[#263b2c] shadow-sm transition hover:border-[#87a68b] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#547b5d]">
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
        <p className="mt-5 max-w-3xl text-lg leading-8 text-[#536656]">{ko?"반려동물과 함께 살아가는 데 필요한 세 가지 결정을 돕습니다. 받을 수 있는 혜택을 찾고, 일상 서비스 비용을 비교하며, 시기별 준비사항을 놓치지 마세요.":"Make informed decisions throughout life with your pet: discover support programs, compare local services, and keep track of important preparations."}</p>
        <ServiceCards language={language}/>
        <p className="mt-5 text-xs leading-6 text-[#677968]">{ko?"지원사업과 서비스 요금은 국내 기준입니다. 각 페이지의 출처와 확인일을 참고하고 실제 신청·예약 전 해당 기관 또는 업체에 최종 확인하세요.":"Program and service-price information covers selected Korean regions. Check each source and verification date, and confirm current conditions with the provider before applying or booking."}</p>
      </div>
    </div>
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
      {petLifeSections.map(s=><Link key={s.slug} href={prefix+"/pet-life/"+s.slug} aria-current={s.slug===current?"page":undefined} className={s.slug===current?"rounded-full bg-[#356146] px-3 py-2 font-bold text-white":"rounded-full bg-white px-3 py-2 font-semibold text-[#3b6046] hover:underline"}>{ko?s.ko:s.en}</Link>)}
    </div>
  </nav>;
}
