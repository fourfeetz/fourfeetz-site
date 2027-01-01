import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoreProductPage from "@/components/store/StoreProductPage";
import CustomServicePage from "@/components/store/CustomServicePage";
import { customServiceSlugs, getCustomStoreService, servicePath } from "@/lib/customStoreServices";
import { englishLanguageAlternates } from "@/lib/localization";
import { getStoreProduct, productImage, storeProductSlugs } from "@/lib/store";

const searchTitles: Record<string, string> = {
  "free-pet-video-prompt": "Free AI Pet Video Guide & Starter Prompt (PDF)",
  "pet-video-starter-pack": "AI Pet Video Starter Pack with 3 Prompts",
  "pet-creator-pack": "Pet Creator Pack with 20 AI Video Shot Prompts",
  "pet-care-record-kit": "Printable Pet Care Log & Sitter Handoff Templates (PDF, Word)",
  "pet-business-content-kit": "Pet Grooming & Boarding Business Forms (PDF, Word, Excel)",
  "custom-pet-photo-album": "Custom Pet Photo Album | Digital Memory Book",
};

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [...storeProductSlugs, ...customServiceSlugs].map(slug => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getCustomStoreService(slug);
  if (service) {
    const title = service.name.en + " | FourFeetz";
    const description = service.summary.en;
    const path = servicePath(slug, "en");
    const image = service.cover.en;
    return { title: { absolute: title }, description, alternates: englishLanguageAlternates(servicePath(slug,"en"),servicePath(slug,"ko")), openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: path, locale: "en_US", alternateLocale: ["ko_KR"], images: [{ url: image, alt: service.name.en }] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
  }
  const product = getStoreProduct(slug); if (!product) return {};
  const title = `${searchTitles[slug] ?? product.name.en} | FourFeetz`;
  const description = product.shortDescription.en; const path = `/store/${slug}`;
  return { title: { absolute: title }, description, alternates: englishLanguageAlternates(path, `/ko${path}`), openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: path, images: [{ url: productImage(product, "en"), alt: product.name.en }] }, twitter: { card: "summary_large_image", title, description, images: [productImage(product, "en")] } };
}
export default async function Page({ params }: Props) {
  const {slug} = await params;
  const service = getCustomStoreService(slug);
  if (service) return <CustomServicePage service={service} language="en" />;
  const product = getStoreProduct(slug); if (!product) notFound();
  return <StoreProductPage product={product} language="en" />;
}
