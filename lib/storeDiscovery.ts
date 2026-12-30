import type { StoreLanguage, StoreProduct } from "./store.ts";

export const featuredStoreProducts = [
  { slug: "pet-care-record-kit", guide: "pet-sitter-checklist-care-log", guideLabel: { ko: "펫시터 체크리스트 작성법", en: "Pet sitter checklist guide" } },
  { slug: "pet-business-content-kit", guide: "pet-grooming-business-operations-templates", guideLabel: { ko: "업체 고객관리·운영 서식 가이드", en: "Pet business operations guide" } },
  { slug: "custom-pet-photo-album", guide: "pet-memorial-photo-album-or-video", guideLabel: { ko: "추모 앨범과 영상 비교", en: "Memorial album vs video guide" } },
] as const;

export function getStoreProductGuide(slug: string, language: StoreLanguage) {
  const item = featuredStoreProducts.find(entry => entry.slug === slug);
  return item ? { href: `${language === "ko" ? "/ko" : ""}/insights/${item.guide}`, label: item.guideLabel[language] } : null;
}

const base = "https://fourfeetz.com";

export function storeProductJsonLd(product: StoreProduct, language: StoreLanguage, image: string, liveCheckout: boolean) {
  const ko = language === "ko";
  const storeUrl = base + (ko ? "/ko/store" : "/store");
  const url = `${storeUrl}/${product.slug}`;
  const currency = ko ? "KRW" : "USD";
  const price = ko ? product.priceKrw : product.priceUsd;
  const seller = { "@type": "Organization", name: "FourFeetz Studios", url: base };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ko ? "홈" : "Home", item: base + (ko ? "/ko" : "/en") },
      { "@type": "ListItem", position: 2, name: ko ? "스토어" : "Store", item: storeUrl },
      { "@type": "ListItem", position: 3, name: product.name[language], item: url },
    ],
  };
  const common = { "@id": url + "#item", name: product.name[language], description: product.description[language], image: new URL(image, base).href, url };
  const offer = { "@type": "Offer", url, priceCurrency: currency, price, seller };
  const item = product.kind === "custom-service"
    ? { "@type": "Service", ...common, serviceType: ko ? "반려동물 맞춤 디지털 사진 앨범 제작 상담" : "Custom digital pet photo album consultation", provider: seller, offers: offer }
    : { "@type": "Product", ...common, sku: product.slug, brand: { "@type": "Brand", name: "FourFeetz Studios" }, offers: { ...offer, availability: `https://schema.org/${liveCheckout ? "InStock" : "OutOfStock"}` } };
  return { "@context": "https://schema.org", "@graph": [breadcrumb, item] };
}
