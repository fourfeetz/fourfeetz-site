import Link from "next/link";
import { Heart, Building2, ShoppingBag } from "lucide-react";
import type { StoreLanguage } from "@/lib/store";

export default function HomeCustomerPaths({ language }: { language: StoreLanguage }) {
  const ko = language === "ko";
  const paths = [
    { icon: Heart, href: ko ? "/ko/services/personal-pet-video" : "/services/personal-pet-video", title: ko ? "반려동물 맞춤 영상" : "Custom pet films", description: ko ? "맞춤 제작 99,000원부터" : "Custom films from $75" },
    { icon: Building2, href: ko ? "/ko/services/pet-video" : "/services#pet-business-portfolio", title: ko ? "반려동물 업체 홍보영상" : "Pet business videos", description: ko ? "업종별 사례·제작 상담" : "Portfolio and project quotes" },
    { icon: ShoppingBag, href: ko ? "/ko/store" : "/store", title: ko ? "디지털 스토어" : "Digital store", description: ko ? "돌봄·운영 서식 무료 미리보기" : "Free previews of care and business kits" },
  ];
  return <nav aria-label={ko ? "FourFeetz 서비스 바로가기" : "Explore FourFeetz services"} className="border-b border-[#eadfce] bg-[#fffaf4] px-4 py-3 md:px-6"><div className="mx-auto grid max-w-7xl grid-cols-3 gap-2 md:gap-4">
    {paths.map(({icon:Icon,href,title,description}) => <Link key={href} href={href} className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl border border-[#eadfce] bg-white px-2 py-3 text-center text-[#2b2119] transition hover:border-[#a67c52] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37] md:flex-row md:gap-3 md:text-left"><Icon aria-hidden="true" className="size-5 shrink-0 text-[#a67c52] md:size-6"/><div className="min-w-0"><p className="break-keep text-xs font-black leading-snug md:text-base">{title} <span aria-hidden="true">→</span></p><p className="mt-1 text-[11px] leading-snug text-[#76685d] sm:text-xs">{description}</p></div></Link>)}
  </div></nav>;
}
