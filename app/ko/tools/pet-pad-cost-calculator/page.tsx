import PadCostPage from "@/components/pet-tools/PadCostPage";
import {languageAlternates} from "@/lib/localization";
export const metadata={
  title:"강아지 배변패드 장당 비용·월 지출 비교 계산기 | FourFeetz",
  description:"가격, 배송비, 할인과 매수를 입력하여 배변패드 장당 비용과 실제 구매액을 비교하는 무료 도구입니다. 계산 공식과 구체적인 예시를 함께 확인하세요.",
  alternates:languageAlternates("/tools/pet-pad-cost-calculator","/ko/tools/pet-pad-cost-calculator"),
};
export default function Page(){return <PadCostPage language="ko"/>}
