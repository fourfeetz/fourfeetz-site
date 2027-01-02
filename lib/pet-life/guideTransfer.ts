import { countries, type GuideInput, type GuideLink } from "./navigator.ts";

export type GuideTarget = "emergency" | "facilities" | "funerals" | "benefits";
export type GuideTransfer = { target: GuideTarget; country: GuideInput["country"]; area: string; expiresAt: number };
export const GUIDE_TRANSFER_TTL = 120_000;
const targets = new Set<GuideLink>(["emergency", "facilities", "funerals", "benefits"]);
export const GUIDE_TRANSFER_KEY = "fourfeetz:guide-transfer:v1";

export function createGuideTransfer(target: GuideLink, input: GuideInput, now: number): GuideTransfer | null {
  if (!targets.has(target)) return null;
  return { target: target as GuideTarget, country: input.country, area: input.area.trim().replace(/[\u0000-\u001f\u007f]/g, " ").slice(0,100), expiresAt: now + GUIDE_TRANSFER_TTL };
}
export function parseGuideTransfer(raw: string | null, target: GuideTarget, now: number): GuideTransfer | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as Partial<GuideTransfer>;
    if (p.target !== target || typeof p.country !== "string" || !Object.hasOwn(countries,p.country) || typeof p.area !== "string" || p.area.length > 100 || /[\u0000-\u001f\u007f]/.test(p.area) || typeof p.expiresAt !== "number" || !Number.isFinite(p.expiresAt) || p.expiresAt <= now || p.expiresAt > now + GUIDE_TRANSFER_TTL) return null;
    return {target,country:p.country,area:p.area,expiresAt:p.expiresAt} as GuideTransfer;
  } catch { return null; }
}
export function directoryCountry(country: GuideTransfer["country"]): "kr"|"us"|"uk"|"ca"|"au"|"jp"|"all" {
  return country === "gb" ? "uk" : country === "other" ? "all" : country;
}
export function overseasCountryLabel(country: GuideTransfer["country"]): string {
  return country === "kr" || country === "other" ? "all" : countries[country].en;
}
export function transferMapArea(data: GuideTransfer): string {
  return data.country === "kr" || data.country === "other" ? data.area : [data.area,countries[data.country].en].filter(Boolean).join(" ").slice(0,100);
}
