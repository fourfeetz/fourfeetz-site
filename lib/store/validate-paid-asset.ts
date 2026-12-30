import { get } from "@vercel/blob";
import { canSellPaidAsset, getPaidAsset } from "./paid-assets";
import type { StoreLanguage } from "../store";
export async function validatePaidAsset(productId: string, locale: StoreLanguage): Promise<boolean> {
  if (!canSellPaidAsset(productId, locale)) return false;
  const asset = getPaidAsset(productId, locale);
  if (!asset) return false;
  // Existing PDFs keep their established checkout workflow. ZIPs require successful private retrieval and MIME/size verification before order creation.
  if (asset.mimeType === "application/pdf") return true;
  try {
    const blob = await get(asset.pathname, { access: "private" });
    if (!blob || blob.statusCode !== 200) return false;
    const valid = blob.blob.contentType === asset.mimeType && blob.blob.size > 0;
    await blob.stream.cancel();
    return valid;
  } catch { return false; }
}
