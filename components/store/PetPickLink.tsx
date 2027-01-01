"use client";

import { trackAction } from "@/lib/commerceEvents";

type Props = { href: string; affiliate: boolean; slug: string; language: "ko" | "en" };

export function PetPickLink({ href, affiliate, slug, language }: Props) {
  return (
    <a href={href} target="_blank" rel={affiliate ? "sponsored noopener" : "noopener"}
      onClick={() => trackAction("pet_pick_outbound_click", { item_id: slug, merchant: "coupang", affiliate, language })}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#6648c7] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#5035aa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6648c7] focus-visible:ring-offset-2">
      {language === "ko" ? "쿠팡에서 상품 보기" : "View on Coupang"} <span aria-hidden="true">↗</span>
    </a>
  );
}
