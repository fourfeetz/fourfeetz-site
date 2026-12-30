"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { localizedHref } from "@/lib/localization";

import { NEWS_PUBLIC } from "@/lib/news-visibility";

const footerLinks = [
  { href: "/services/personal-pet-video", koreanHref: "/ko/services/personal-pet-video", label: "My Pet Story" },
  { href: "/services/pet-memorial-video", koreanHref: "/ko/services/pet-memorial-video", label: "Memorial Video" },
  { href: "/services", koreanHref: "/ko/services/pet-video", label: "Pet Business Content", koreanOnly: true },
  { href: "/videos", label: "Videos" },
  { href: "/characters", label: "Characters" },
  { href: "/insights", label: "Insights" },
  ...(NEWS_PUBLIC ? [{ href: "/news", koreanHref: "/ko/news", label: "News", koreanOnly: true }] : []),
  { href: "/resources", label: "Resources" },
  { href: "/store", label: "Store" },
  { href: "/services", label: "Services" },
  { href: "/tools", label: "Production Tools" },
  { href: "/music", label: "Music" },
  { href: "/directory", koreanHref: "/ko/directory", label: "Content directory" },
  { href: "/about", label: "About" },
  { href: "/editorial-policy", koreanHref: "/ko/editorial-policy", label: "Editorial Policy" },
  { href: "/privacy", koreanHref: "/ko/privacy", label: "Privacy" },
  { href: "/refund-policy", koreanHref: "/ko/refund-policy", label: "Refund Policy" },
  { href: "/terms", koreanHref: "/ko/terms", label: "Terms" },
  { href: "/contact", koreanHref: "/ko/contact", label: "Contact" },
];

export default function Footer() {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const section = pathname.split("/").filter(Boolean)[1];
  const showBusinessAddress = !section || ["store", "services", "contact", "refund-policy"].includes(section);
  const labels = lang === "ko" ? {
    Videos: "영상",
    Characters: "캐릭터",
    Insights: "인사이트",
    News: "뉴스",
    Resources: "리소스",
    Store: "스토어",
    Services: "제작 의뢰",
    "Production Tools": "무료 제작 도구",
    Music: "음악",
    "Content directory": "콘텐츠 전체 보기",
    About: "소개",
    "Editorial Policy": "편집 및 AI 원칙",
    Privacy: "개인정보 처리방침",
    "Refund Policy": "환불정책",
    Terms: "이용약관",
    Contact: "문의",
    "My Pet Story": "My Pet Story",
    "Memorial Video": "추모영상",
    "Pet Business Content": "업체용 콘텐츠",
  } as Record<string, string> : {};

  return (
    <footer className="border-t border-[#e6d8c8] bg-[#fffdf8] px-6 py-12 print:hidden">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[minmax(260px,0.55fr)_minmax(0,1.45fr)]">
        <div>
          <Image
            src="/images/ui/logos/fourfeetz-logo.png"
            alt="FourFeetz Studios"
            width={700}
            height={180}
            className="h-auto w-[260px]"
          />
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-3 text-sm font-bold text-[#6f4e37] md:justify-end lg:gap-x-3">
          {footerLinks.filter((item) => lang === "ko" || !("koreanOnly" in item && item.koreanOnly)).map((item) => (
            <Link key={`${item.href}-${item.label}`} href={lang === "ko" && item.koreanHref ? item.koreanHref : localizedHref(item.href, lang)} className="whitespace-nowrap hover:text-[#2b2119]">
              {labels[item.label] ?? item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-[#e6d8c8] pt-6 text-sm text-[#9a8775]">
        {lang === "ko" ? (
          <p className="mb-2 leading-6">
            포피츠(FourFeetz) · 대표 박민식 · 사업자등록번호 865-16-02920{showBusinessAddress ? " · 주소 경상남도 김해시 생림면 마사로 181" : ""} · Tel. 070-4284-3201 · 이메일 fourfeetzstudio@gmail.com
          </p>
        ) : null}
        © 2026 FourFeetz Studios. All rights reserved.
      </div>
    </footer>
  );
}

