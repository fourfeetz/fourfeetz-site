import type { Metadata } from "next";
import StoreLandingPage from "@/components/store/StoreLandingPage";
import { languageAlternates } from "@/lib/localization";

const title = "반려생활·업체 운영·크리에이터 디지털 스토어 | FourFeetz";
const description = "반려동물 보호자용 돌봄 기록, 업체용 운영·고객 안내 서식, 크리에이터용 AI 영상 프롬프트와 무료 가이드, 맞춤 사진 앨범, 영상 자막·더빙, 영문 카탈로그 및 PDF·엑셀 양식 상담을 한곳에서 만나보세요.";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: languageAlternates("/store", "/ko/store"),
  openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: "/ko/store", locale: "ko_KR", alternateLocale: ["en_US"], images: [{ url: "/images/store/digital-guides-hero.png", alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/store/digital-guides-hero.png"] },
};

export default function Page() { return <StoreLandingPage language="ko" />; }
