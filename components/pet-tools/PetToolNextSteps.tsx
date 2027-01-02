"use client";

import Link from "next/link";
import { useState } from "react";
import { trackAction } from "@/lib/commerceEvents";
import { nextStepPath, petToolNextSteps, type PetToolKind, type ToolDestination, type ToolLanguage } from "@/lib/pet-tools/nextSteps";

const labels: Record<ToolDestination, Record<ToolLanguage, string>> = {
  "pad-comparison": { ko: "국내 배변패드와 구매 조건 비교", en: "Compare Korean pad listings" },
  "care-preview": { ko: "무료 돌봄 기록 샘플 (PDF)", en: "Free pet care record sample (PDF)" },
  "care-kit": { ko: "전체 돌봄 기록 키트 보기 (유료)", en: "View complete paid care record kit" },
  "food-calculator": { ko: "사료 비용도 계산하기 (무료)", en: "Calculate food costs (free)" },
  "budget-calculator": { ko: "월 양육비에 반영하기 (무료)", en: "Plan monthly care costs (free)" },
};

export default function PetToolNextSteps({ kind, language, koreanShoppingAvailable = false }: {
  kind: PetToolKind;
  language: ToolLanguage;
  koreanShoppingAvailable?: boolean;
}) {
  const ko = language === "ko";
  const [shoppingInKorea, setShoppingInKorea] = useState(false);
  const canOfferKoreanShopping = ko && koreanShoppingAvailable && kind !== "food";
  const steps = petToolNextSteps(kind, language, canOfferKoreanShopping && shoppingInKorea);
  const explanation = kind === "food"
    ? (ko ? "월 소비 비용을 양육비 계산기에 반영하고, 현재 급여량과 식사 기록은 무료 샘플에 정리해 보세요. 이 자료는 사료나 급여량 변경을 권하지 않습니다." : "Add the monthly consumption cost to your budget and record your existing feeding routine with the free sample. These resources do not recommend dietary changes.")
    : kind === "pad"
      ? (ko ? "비교 결과를 월간 예산에 반영하고, 돌봄 기록 샘플로 생활 루틴을 정리해 보세요." : "Use your comparison in a monthly budget and organize your daily care routine with a free sample.")
      : (ko ? "사료 단가와 구매 주기를 따로 비교하거나 무료 돌봄 기록 샘플로 일상 관리 내용을 정리해 보세요." : "Compare food unit prices and pack duration, or organize daily care information using the free record sample.");
  const linkClass = "inline-flex min-h-11 items-center rounded-xl border border-[#b8cabc] bg-white px-4 py-3 text-sm font-bold text-[#286142] hover:underline focus-visible:outline-2 focus-visible:outline-[#286142]";
  return (
    <aside className="mt-6 rounded-2xl border border-[#c8dfcf] bg-[#f1f8f2] p-4 sm:p-5" aria-label={ko ? "계산 후 다음 단계" : "Next steps after calculating"}>
      <h3 className="text-lg font-black text-[#213e30]">{ko ? "계산 결과를 이렇게 활용하세요" : "Put your calculation to use"}</h3>
      <p className="mt-2 text-sm leading-7 text-[#52655a]">{explanation}</p>
      {canOfferKoreanShopping && (
        <label className="mt-4 flex cursor-pointer items-start gap-2 text-sm font-bold text-[#344c40]">
          <input type="checkbox" checked={shoppingInKorea} onChange={e=>setShoppingInKorea(e.target.checked)} className="mt-1 size-4 shrink-0 accent-[#286142]"/>
          <span>한국 내 판매 배변패드도 비교하고 싶어요 (선택)</span>
        </label>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {steps.map(destination => {
          const href = nextStepPath(destination, language);
          // Only fixed identifiers; never send entered prices, quantities, or location.
          const onClick = () => trackAction("pet_tool_next_step_click", { tool: kind, destination, language });
          return destination === "care-preview"
            ? <a key={destination} href={href} className={linkClass} onClick={onClick}>{labels[destination][language]} →</a>
            : <Link key={destination} href={href} className={linkClass} onClick={onClick}>{labels[destination][language]} →</Link>;
        })}
      </div>
      {canOfferKoreanShopping && shoppingInKorea && (
        <p className="mt-3 text-xs leading-6 text-[#52655a]">국내 상품 비교에는 제휴 광고 링크가 포함되며, 링크를 통한 구매 시 일정액의 수수료를 제공받을 수 있습니다. 가격·재고·배송비는 판매처에서 확인하세요. 계산 결과와 상품 추천은 별개입니다.</p>
      )}
      <p className="mt-3 text-xs leading-6 text-[#52655a]">{ko ? "무료 샘플과 계산기만 이용해도 됩니다. 전체 키트 구매는 선택이며 계산 결과에는 영향을 주지 않습니다." : "You can use just the free sample and calculators. The complete kit is optional and does not affect your results."}</p>
    </aside>
  );
}
