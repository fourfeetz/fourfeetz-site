"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { trackAction } from "@/lib/commerceEvents";

export function StoreView({ slug, language, price, currency }: { slug: string; language: string; price: number; currency: "KRW" | "USD" }) {
  const last = useRef("");
  useEffect(() => {
    const key = slug + ":" + language;
    if (last.current === key) return;
    last.current = key;
    trackAction("view_item", { currency, value: price, items: [{ item_id: slug, price }], language });
  }, [slug, language, price, currency]);
  return null;
}

export function FreeGuideDownload({ href, language, className, children }: { href: string; language: string; className: string; children: ReactNode }) {
  return <a href={href} className={className} onClick={() => trackAction("free_guide_download_click", { item_id: "free-pet-video-prompt", language })}>{children}</a>;
}

export function StorePreviewDownload({href, slug, language, className, children}: {href: string; slug: string; language: string; className: string; children: ReactNode}) {
  return <a href={href} className={className} onClick={() => trackAction("store_preview_download_click", {item_id: slug, language})}>{children}</a>;
}
