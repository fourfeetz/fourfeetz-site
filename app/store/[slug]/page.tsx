import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoreProductPage from "@/components/store/StoreProductPage";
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
export function generateStaticParams() { return storeProductSlugs.map(slug => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const product = getStoreProduct(slug); if (!product) return {};
  const title = `${searchTitles[slug] ?? product.name.en} | FourFeetz`;
  const description = product.shortDescription.en; const path = `/store/${slug}`;
  return { title: { absolute: title }, description, alternates: englishLanguageAlternates(path, `/ko${path}`), openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: path, images: [{ url: productImage(product, "en"), alt: product.name.en }] }, twitter: { card: "summary_large_image", title, description, images: [productImage(product, "en")] } };
}
export default async function Page({ params }: Props) { const product = getStoreProduct((await params).slug); if (!product) notFound(); return <StoreProductPage product={product} language="en" />; }
