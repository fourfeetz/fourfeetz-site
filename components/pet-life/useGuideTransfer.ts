"use client";
import { useEffect } from "react";
import { createGuideTransfer, parseGuideTransfer, GUIDE_TRANSFER_KEY, GUIDE_TRANSFER_TTL, type GuideTarget, type GuideTransfer } from "@/lib/pet-life/guideTransfer";
import type { GuideInput, GuideLink } from "@/lib/pet-life/navigator";

// Only selected country and area are carried to the chosen directory; never part of a URL or analytics event.
let temporary: GuideTransfer | null = null;
export function rememberGuideTransfer(target: GuideLink, input: GuideInput) {
  const value = createGuideTransfer(target,input,Date.now());
  temporary = value;
  try {
    if (value) window.sessionStorage.setItem(GUIDE_TRANSFER_KEY,JSON.stringify(value));
    else window.sessionStorage.removeItem(GUIDE_TRANSFER_KEY);
  } catch { /* same-session memory fallback */ }
  if (value) window.setTimeout(()=>{
    if (temporary?.expiresAt === value.expiresAt) temporary=null;
    try { if (window.sessionStorage.getItem(GUIDE_TRANSFER_KEY)===JSON.stringify(value)) window.sessionStorage.removeItem(GUIDE_TRANSFER_KEY); } catch { /* storage optional */ }
  },GUIDE_TRANSFER_TTL);
}

export function useGuideTransfer(target: GuideTarget | null, apply: (data: GuideTransfer) => void) {
  useEffect(()=>{
    if (!target) return;
    const timer=window.setTimeout(()=>{
      let raw=temporary?JSON.stringify(temporary):null;
      try { raw=window.sessionStorage.getItem(GUIDE_TRANSFER_KEY)??raw; } catch { /* storage optional */ }
      const data=parseGuideTransfer(raw,target,Date.now());
      if(data) {
        apply(data);
        window.setTimeout(()=>{
          if (temporary?.expiresAt===data.expiresAt) temporary=null;
          try { if (window.sessionStorage.getItem(GUIDE_TRANSFER_KEY)===raw) window.sessionStorage.removeItem(GUIDE_TRANSFER_KEY); } catch { /* storage optional */ }
        }, Math.max(0,data.expiresAt-Date.now()));
      } else if (raw) {
        try { const value=JSON.parse(raw); if (typeof value.expiresAt!=="number" || value.expiresAt<=Date.now()) window.sessionStorage.removeItem(GUIDE_TRANSFER_KEY); } catch { /* malformed or storage disabled */ }
      }
    },0);
    return ()=>window.clearTimeout(timer);
  },[target,apply]);
}
