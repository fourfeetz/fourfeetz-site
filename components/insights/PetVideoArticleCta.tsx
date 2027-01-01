import Link from "next/link";
import type { ProductionInsight } from "@/lib/productionInsights";

export default function PetVideoArticleCta({ cta, language }: {
  cta: NonNullable<ProductionInsight["serviceCta"]>;
  language: "en" | "ko";
}) {
  const ko = language === "ko";
  if (cta.protofaceAffiliate) return <aside aria-label={ko ? "Protoface 제휴 안내" : "Protoface affiliate disclosure"} className="mx-auto max-w-6xl px-6 py-10">
    <div className="rounded-2xl border border-[#eadfce] bg-[#fffdf8] p-5 sm:p-7 text-sm leading-7 text-[#76685d]">
      <p className="text-xs font-black tracking-[.12em] text-[#805d42]">{ko ? "제휴 광고 · 선택 사항" : "OPTIONAL AFFILIATE OFFER"}</p>
      <h2 className="mt-2 text-xl font-black text-[#2b2119]">{ko ? "Protoface Studio 관련 안내" : "About Protoface Studio"}</h2>
      <p className="mt-3">{cta.description ?? (ko ? "영상 모델과 요금제는 공식 서비스에서 직접 확인할 수 있습니다." : "Review model options and plans directly on the official service.")}</p>
      <p className="mt-2">{ko ? "쿠폰 코드" : "Coupon code"}: <strong className="text-[#2b2119]">FOURFEETZ</strong>. {ko ? "Studio Unlimited 가입 시 $10 상당 추가 크레딧 혜택은 현재 공식 결제 조건을 확인하세요." : "Check current checkout eligibility for the advertised $10 in extra credits with Studio Unlimited."}</p>
      <p className="mt-2">{ko ? "이 링크를 통해 가입하면 이용자에게 추가 비용 없이 FourFeetz가 수수료를 지급받을 수 있습니다." : "If you sign up through this link, FourFeetz may receive a commission at no additional cost to you."}</p>
      <a href={cta.href} target="_blank" rel="sponsored nofollow noopener noreferrer" className="mt-4 inline-flex rounded-lg border border-[#d8c3ad] px-4 py-2 font-bold text-[#6f4e37] hover:underline">{ko ? "Protoface 공식 서비스 확인" : "View Protoface Studio (affiliate link)"} ↗</a>
    </div>
  </aside>;
  return <section className="px-6 py-16 md:py-20">
    <div className="mx-auto max-w-6xl">
      <div className="rounded-[32px] bg-[#6f4e37] p-7 text-white md:p-10">
        <h2 className="max-w-4xl text-3xl font-black leading-tight md:text-4xl">{cta.title ?? (ko ? "반려동물의 소중한 순간을 영상으로 남기고 싶으신가요?" : "Want to turn your pet's memories into a film?")}</h2>
        <p className="mt-5 leading-8 text-[#f4e8da]">{cta.description ?? (ko ? "FourFeetz Studios의 반려동물 영상 제작 서비스를 확인해보세요." : "Explore pet video production by FourFeetz Studios.")}</p>
        <Link href={cta.href} className="mt-7 inline-flex min-h-12 max-w-full items-center justify-center rounded-full bg-white px-6 py-4 text-center font-black text-[#6f4e37] transition hover:bg-[#fff7ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#6f4e37]">{cta.label ?? (ko ? "반려동물 영상 제작 알아보기" : "Explore Pet Video Production")}</Link>
      </div>
    </div>
  </section>;
}
