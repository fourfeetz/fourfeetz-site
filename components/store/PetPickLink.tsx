"use client";

import { trackAction } from "@/lib/commerceEvents";

type Props = { href: string; affiliate: boolean; slug: string; language: "ko" | "en"; merchant?: "coupang" | "naver" };

export function PetPickLink({ href, affiliate, slug, language, merchant = "coupang" }: Props) {
  return (
    <a href={href} target="_blank" rel={affiliate ? "sponsored noopener" : "noopener"}
      onClick={() => trackAction("pet_pick_outbound_click", { item_id: slug, merchant, affiliate, language })}
      className={"inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " + (merchant === "naver" ? "bg-[#17623d] hover:bg-[#104c30] focus-visible:ring-[#17623d]" : "bg-[#6648c7] hover:bg-[#5035aa] focus-visible:ring-[#6648c7]")}>
      {merchant === "naver" ? (language === "ko" ? "네이버 크리에이터샵 보기" : "View Naver Creator Shop") : (language === "ko" ? "쿠팡에서 상품 보기" : "View on Coupang")} <span aria-hidden="true">↗</span>
    </a>
  );
}
