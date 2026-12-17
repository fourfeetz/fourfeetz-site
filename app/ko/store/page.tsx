import type { Metadata } from "next";
import StoreLandingPage from "@/components/store/StoreLandingPage";
import { languageAlternates } from "@/lib/localization";

const title = "반려동물 AI 영상 프롬프트와 무료 PDF 가이드 | FourFeetz";
const description = "강아지와 고양이 사진으로 첫 AI 영상을 만들어 보세요. 무료 PDF 입문 가이드부터 한영 프롬프트 3종이 담긴 스타터 팩, 5컷 영상용 크리에이터 팩까지 구성과 예시를 비교할 수 있습니다.";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: languageAlternates("/store", "/ko/store"),
  openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: "/ko/store", locale: "ko_KR", alternateLocale: ["en_US"], images: [{ url: "/images/store/digital-guides-hero.png", alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/store/digital-guides-hero.png"] },
};

export default function Page() { return <StoreLandingPage language="ko" />; }
