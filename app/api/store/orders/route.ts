import { validatePaidAsset } from "@/lib/store/validate-paid-asset";
import { getStoreProduct } from "@/lib/store";
import { assertSameOriginMutation, readBoundedJsonObject, storeApiResponse, storeRequestErrorResponse } from "@/lib/store/api-security";
import { getPaymentReadiness } from "@/lib/store/readiness";
import { createPendingOrder } from "@/lib/store/payment";
import { NeonOrderRepository } from "@/lib/store/neon-repository";
import { STORE_REFUND_POLICY_VERSION } from "@/lib/store/refund-policy";

export async function POST(request: Request) {
  try {
    assertSameOriginMutation(request);
  } catch (error) {
    return storeRequestErrorResponse(error);
  }

  const readiness = getPaymentReadiness();
  if (!readiness.database || !readiness.tossCheckout) return storeApiResponse("CHECKOUT_UNAVAILABLE", 503, { "Retry-After": "60" });

  let body: Record<string, unknown>;
  try {
    body = await readBoundedJsonObject(request);
  } catch (error) {
    return storeRequestErrorResponse(error);
  }
  const productSlug = typeof body.productSlug === "string" && /^[a-z0-9-]{1,100}$/.test(body.productSlug) ? body.productSlug : null;
  const locale = body.locale === "ko" ? "ko" : "en";
  const product = productSlug ? getStoreProduct(productSlug) : null;
  if (!product || product.kind !== "digital-download" || body.provider !== "TOSS" || product.priceKrw <= 0 || ((product.koreanOnly || product.category !== "creator") && locale !== "ko")) return storeApiResponse("PRODUCT_UNAVAILABLE", 409);
  const previewStarter = product.slug === "pet-video-starter-pack" && process.env.VERCEL_ENV !== "production" && readiness.tossSandbox && !readiness.paidDownload;
  if (!previewStarter && (!readiness.paidDownload || !(await validatePaidAsset(product.id, locale)))) {
    return storeApiResponse("PRODUCT_UNAVAILABLE", 409);
  }
  if (body.refundPolicyAccepted !== true || body.refundPolicyVersion !== STORE_REFUND_POLICY_VERSION) return storeApiResponse("REFUND_POLICY_CONSENT_REQUIRED", 400);

  try {
    const order = await createPendingOrder({ product: { id: product.id, slug: product.slug, price: product.priceKrw, currency: "KRW", checkoutEnabled: true }, provider: "TOSS", locale, refundPolicyAccepted: true, refundPolicyVersion: STORE_REFUND_POLICY_VERSION }, new NeonOrderRepository());
    return Response.json({ orderNumber: order.orderNumber, orderName: product.name[locale], amount: order.amount, currency: order.currency }, { status: 201, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
  } catch {
    return storeApiResponse("CHECKOUT_UNAVAILABLE", 503, { "Retry-After": "60" });
  }
}
