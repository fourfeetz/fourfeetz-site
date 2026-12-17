import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoreProductPage from "@/components/store/StoreProductPage";
import { englishLanguageAlternates } from "@/lib/localization";
import { getStoreProduct, storeProductSlugs } from "@/lib/store";

const searchTitles: Record<string, string> = {
  "free-pet-video-prompt": "Free AI Pet Video Guide & Starter Prompt (PDF)",
  "pet-video-starter-pack": "AI Pet Video Starter Pack with 3 Prompts",
  "pet-creator-pack": "Pet Creator Pack with 20 AI Video Shot Prompts",
};

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return storeProductSlugs.map(slug => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const product = getStoreProduct(slug); if (!product) return {};
  const title = `${searchTitles[slug] ?? product.name.en} | FourFeetz`;
  const description = product.shortDescription.en; const path = `/store/${slug}`;
  return { title: { absolute: title }, description, alternates: englishLanguageAlternates(path, `/ko${path}`), openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: path, images: [{ url: product.image, alt: product.name.en }] }, twitter: { card: "summary_large_image", title, description, images: [product.image] } };
}
export default async function Page({ params }: Props) { const product = getStoreProduct((await params).slug); if (!product) notFound(); return <StoreProductPage product={product} language="en" />; }
