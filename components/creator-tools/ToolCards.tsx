import Link from "next/link";
import { ArrowUpRight, Calculator, Frame, HardDrive } from "lucide-react";
import { creatorTools, type ToolLanguage } from "@/lib/creator-tools/content";

export default function ToolCards({ language, compact = false }: { language: ToolLanguage; compact?: boolean }) {
  const ko = language === "ko";
  const icons = { "ai-video-cost-calculator": Calculator, "aspect-ratio-calculator": Frame, "video-file-size-calculator": HardDrive };
  return <section aria-labelledby={`creator-tools-${language}`} className={`border-y border-[#eadfce] bg-[#fffdf8] px-6 ${compact ? "py-12" : "py-16 md:py-20"}`}>
    <div className="mx-auto max-w-7xl"><p className="text-sm font-bold tracking-[.18em] text-[#a67c52]">FREE CREATOR & PET TOOLS</p><h2 id={`creator-tools-${language}`} className="mt-3 text-3xl font-black tracking-tight text-[#2b2119] md:text-4xl">{ko ? "영상 제작과 반려생활, 무료로 계산하세요." : "Free creator and pet care tools."}</h2><p className="mt-4 max-w-2xl text-base leading-7 text-[#76685d]">{ko ? "화면비·AI 생성 예산부터 반려동물 용품 사용 비용까지. 로그인이나 파일 업로드 없이 브라우저에서 바로 확인하세요." : "Check video dimensions, creation budgets and everyday pet supply costs. No signup, payment or file upload required."}</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{creatorTools.map(tool => { const Icon = icons[tool.slug]; const copy = tool[language]; return <Link key={tool.slug} href={`${ko ? "/ko" : ""}/tools/${tool.slug}`} className="group rounded-3xl border border-[#e4d6c5] bg-white p-6 text-[#2b2119] transition hover:-translate-y-1 hover:border-[#a67c52] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52]">
        <div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-2xl bg-[#f2e8dc] text-[#6f4e37]"><Icon size={24} aria-hidden="true" /></span><span className="text-sm font-bold text-[#a67c52]">{tool.number} / FREE</span></div><h3 className="mt-6 text-xl font-black leading-snug">{copy.title}</h3><p className="mt-3 text-base leading-7 text-[#76685d]">{copy.description}</p><span className="mt-6 inline-flex items-center gap-2 font-bold text-[#6f4e37]">{ko ? "무료로 사용하기" : "Use free tool"}<ArrowUpRight size={18} aria-hidden="true" /></span>
      </Link>; })}
      <Link href={`${ko?"/ko":""}/tools/pet-pad-cost-calculator`} className="group rounded-3xl border border-[#c8dfcf] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
        <div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-2xl bg-[#e3f0e5] text-[#286142]"><Calculator size={24} aria-hidden="true" /></span><span className="text-sm font-bold text-[#286142]">04 / FREE</span></div>
        <h3 className="mt-6 text-xl font-black">{ko?"배변패드 비용 비교 계산기":"Pet training pad cost calculator"}</h3><p className="mt-3 leading-7 text-[#76685d]">{ko?"장당 가격과 사용 기간에 필요한 실제 구매 비용을 배송비·할인까지 포함해 비교하세요.":"Compare price per pad and actual pack purchases with shipping and discounts."}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-bold text-[#286142]">{ko?"무료로 사용하기":"Use free tool"}<ArrowUpRight size={18} aria-hidden="true"/></span>
      </Link>
      {[
        {slug:"pet-monthly-budget-calculator",number:"05",ko:"반려동물 월간 양육비 계산기",en:"Monthly Pet Care Budget Calculator",koDesc:"사료·용품·미용·진료·비상 예비금과 목표 예산을 입력해 월·연간 예상 지출을 계산하세요.",enDesc:"Plan monthly and annual expenses across food, supplies, grooming, vet care and emergency reserves."},
        {slug:"pet-food-price-calculator",number:"06",ko:"반려동물 사료 단가·구매주기 계산기",en:"Pet Food Price & Pack Duration Calculator",koDesc:"두 사료의 용량과 가격을 비교하고 현재 급여량으로 kg당 가격, 사용 기간, 30일 구입액을 계산하세요.",enDesc:"Compare two food packs by price per kg, pack duration, and 30-day purchase cost using your current daily amount."}
      ].map(tool=><Link key={tool.slug} href={`${ko?"/ko":""}/tools/${tool.slug}`} className="group rounded-3xl border border-[#c8dfcf] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#286142]">
        <div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-2xl bg-[#e3f0e5] text-[#286142]"><Calculator size={24} aria-hidden="true" /></span><span className="text-sm font-bold text-[#286142]">{tool.number} / FREE</span></div>
        <h3 className="mt-6 text-xl font-black">{ko?tool.ko:tool.en}</h3><p className="mt-3 leading-7 text-[#76685d]">{ko?tool.koDesc:tool.enDesc}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-bold text-[#286142]">{ko?"무료로 사용하기":"Use free tool"}<ArrowUpRight size={18} aria-hidden="true"/></span>
      </Link>)}
      </div>
    </div>
  </section>;
}
