"use client";
import { sendGAEvent } from "@next/third-parties/google";

export function trackAction(event: string, fields: Record<string, unknown> = {}) {
  try {
    sendGAEvent("event", event, {
      ...fields,
      page_location: window.location.origin + window.location.pathname,
      page_referrer: document.referrer.split(/[?#]/)[0],
    });
  } catch { /* Analytics must not interrupt checkout or inquiries. */ }
}

export async function trackPurchase(order: string, value: number, currency: "KRW" | "USD", item: string) {
  if (!order || !Number.isFinite(value) || value <= 0 || !item) return;
  try {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(order));
    const id = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
    const key = "ff:purchase:" + id;
    if (sessionStorage.getItem(key)) return;
    trackAction("purchase", { transaction_id: id, currency, value, items: [{ item_name: item, price: value, quantity: 1 }] });
    sessionStorage.setItem(key, "1");
  } catch { /* Skip tracking if secure storage or hashing is unavailable. */ }
}
