import Link from "next/link";
import { ArrowRight, Heart, MapPin, Calculator, ClipboardCheck } from "lucide-react";

export default function PetLifeHomeHero({language}:{language:"ko"|"en"}){
 const ko=language==="ko", prefix=ko?"/ko":"";
 return <section className="border-b border-[#d8e3d6] bg-[#edf4ed] px-5 py-10 sm:px-8 lg:py-16">
  <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
   <div>
    <p className="text-xs font-black uppercase tracking-[.22em] text-[#42654b]">FOURFEETZ · PET LIFE</p>
    <h1 className="mt-4 max-w-3xl break-keep text-4xl font-black leading-[1.14] tracking-tight text-[#223b2a] sm:text-5xl lg:text-6xl">{ko?<>우리 아이의 반려생활,<br/>필요한 정보를 한곳에.</>:<>Life with your pet,<br/>made a little easier.</>}</h1>
    <p className="mt-5 max-w-2xl text-base leading-8 text-[#536656] sm:text-lg">{ko?"병원·호텔·지원사업부터 양육비와 돌봄 준비까지. 반려동물과 가족의 상황에 맞는 정보를 찾아 비교하고 준비하세요.":"Find, compare and plan for your pet’s everyday care, local facilities, benefits, costs and life-stage needs."}</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <Link className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#286142] px-6 py-3 font-black text-white shadow-md hover:bg-[#1c4932] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#286142]" href={prefix+"/pet-life/guide"}>{ko?"1분 맞춤 안내 시작":"Start your 1-minute guide"} <ArrowRight className="size-5" aria-hidden="true"/></Link>
      <Link className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#a6bdac] bg-white px-5 py-3 font-bold text-[#285340]" href={prefix+"/pet-life"}>{ko?"전체 정보 보기":"Explore all information"}</Link>
    </div>
    <p className="mt-4 text-sm font-semibold text-[#536656]">{ko?"무료 · 로그인 불필요 · 한국어 / English":"Free · no sign-in · Korean / English"}</p>
   </div>
   <div className="rounded-[2rem] border border-[#cadccf] bg-white p-5 shadow-lg shadow-[#294733]/5 sm:p-7">
    <p className="text-xs font-black tracking-[.16em] text-[#50745a]">{ko?"어떤 도움이 필요하세요?":"WHAT DO YOU NEED TODAY?"}</p>
    <Link href={prefix+"/pet-life/emergency-vets"} className="mt-4 flex min-h-16 items-center gap-3 rounded-2xl border border-[#e3bfb6] bg-[#fff5f0] p-4 font-black text-[#923b31] hover:bg-[#fbe8e2]"><Heart className="size-6 shrink-0" aria-hidden="true"/><span>{ko?"응급·야간·주말 병원 바로 찾기":"Find urgent or after-hours veterinary care"}</span><ArrowRight className="ml-auto size-5 shrink-0" aria-hidden="true"/></Link>
    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {[
        {icon:MapPin,path:"/pet-life/facilities",title:ko?"근처 시설 찾기":"Find pet facilities",sub:ko?"호텔·카페·훈련소":"Boarding, cafes, training"},
        {icon:Calculator,path:"/tools/pet-monthly-budget-calculator",title:ko?"양육비 계산":"Plan pet costs",sub:ko?"월간·연간 예상 지출":"Monthly and annual costs"},
        {icon:ClipboardCheck,path:"/pet-life/benefits",title:ko?"혜택·지원사업":"Find pet benefits",sub:ko?"공식 공고 확인":"Official notices"},
        {icon:ClipboardCheck,path:"/pet-life/life-checklist",title:ko?"생애별 준비":"Life-stage checklist",sub:ko?"입양부터 노령기까지":"Adoption to senior care"}
      ].map(({icon:Icon,path,title,sub})=><Link key={path} href={prefix+path} className="flex items-start gap-3 rounded-xl border border-[#dce6d9] bg-[#f8faf7] p-3 text-[#294733] hover:border-[#7b987e]"><Icon className="mt-1 size-5 shrink-0" aria-hidden="true"/><div><p className="font-black">{title}</p><p className="mt-1 text-xs leading-5 text-[#536656]">{sub}</p></div></Link>)}
    </div>
   </div>
  </div>
 </section>;
}
