import type { Metadata } from "next";
import PetPicksPage from "@/components/store/PetPicksPage";
import { languageAlternates } from "@/lib/localization";

export const metadata: Metadata = {
  title: { absolute: "추천 반려동물 용품 | 포피츠 쇼핑 가이드" },
  description: "강아지 산책용품, 배변패드, 고양이 스크래쳐와 휴식용품 구매 전 확인할 점과 쿠팡 상품 링크.",
  alternates: languageAlternates("/store/pet-picks", "/ko/store/pet-picks"),
};
export default function Page() { return <PetPicksPage language="ko" />; }
