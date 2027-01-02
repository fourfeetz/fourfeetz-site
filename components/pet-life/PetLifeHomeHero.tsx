import Link from "next/link";
import { ArrowRight, ClipboardCheck, MapPin, PawPrint } from "lucide-react";

// Supplement the existing homepage's Pet Life section, without replacing the studio hero.
export default function PetLifeHomeHero({language}:{language:"ko"|"en"}){
 const ko=language==="ko", prefix=ko?"/ko":"";
 return <div className="mt-6 grid gap-5 rounded-3xl border border-[#c8dbcb] bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
  <div>
   <p className="text-xs font-black uppercase tracking-[.18em] text-[#42654b]">{ko?"NEW · 무료 맞춤 안내":"NEW · FREE PERSONALIZED GUIDE"}</p>
   <h3 className="mt-2 break-keep text-2xl font-black leading-tight tracking-tight text-[#223b2a] sm:text-3xl">{ko?"우리 아이에게 맞는 반려생활 정보, 1분이면 충분해요.":"Find the right information for your pet in one minute."}</h3>
   <p className="mt-3 max-w-xl text-sm leading-7 text-[#536656]">{ko?"지역과 반려동물의 종류·생애 단계·필요한 도움을 선택해 시설, 혜택, 비용 계산 도구와 돌봄 체크리스트를 만나보세요.":"Choose your location, pet type, life stage and needs to discover facilities, benefits, budget tools and care checklists."}</p>
   <Link className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#286142] px-6 py-3 font-black text-white shadow-sm hover:bg-[#1c4932] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#286142]" href={prefix+"/pet-life/guide"}>{ko?"1분 맞춤 안내 시작":"Start your 1-minute guide"} <ArrowRight className="size-5" aria-hidden="true"/></Link>
   <p className="mt-3 text-xs font-semibold text-[#536656]">{ko?"무료 · 로그인 불필요 · 입력값 저장 없음":"Free · no sign-in · profile inputs not saved"}</p>
  </div>
  <ol className="grid gap-2 rounded-2xl bg-[#f1f6ee] p-4 sm:grid-cols-3 lg:grid-cols-1">
   {[
    {icon:MapPin,title:ko?"01 · 사는 지역":"01 · Your location",text:ko?"국가·도시 선택":"Choose country and city"},
    {icon:PawPrint,title:ko?"02 · 우리 아이 정보":"02 · Your pet",text:ko?"종류·생애 단계·예산":"Type, life stage, budget"},
    {icon:ClipboardCheck,title:ko?"03 · 맞춤 정보 확인":"03 · Explore next steps",text:ko?"무료 도구와 필요한 자료":"Free tools and relevant resources"}
   ].map(({icon:Icon,title,text})=><li key={title} className="flex items-center gap-3 rounded-xl border border-[#dce6d9] bg-white p-3 text-[#294733]"><Icon aria-hidden="true" className="size-5 shrink-0"/><div><p className="text-sm font-black">{title}</p><p className="mt-1 text-xs leading-5 text-[#536656]">{text}</p></div></li>)}
  </ol>
 </div>;
}
