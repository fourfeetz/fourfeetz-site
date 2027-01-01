import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoreProductPage from "@/components/store/StoreProductPage";
import CustomServicePage from "@/components/store/CustomServicePage";
import { customServiceSlugs, getCustomStoreService, servicePath } from "@/lib/customStoreServices";
import { languageAlternates } from "@/lib/localization";
import { getStoreProduct, storeProductSlugs } from "@/lib/store";

const searchTitles: Record<string, string> = {
  "free-pet-video-prompt": "반려동물 AI 영상 만들기 무료 PDF 가이드",
  "pet-video-starter-pack": "반려동물 AI 영상 스타터 팩 · 한영 프롬프트 3종",
  "pet-care-record-kit": "반려동물 돌봄 기록지 · 인계 양식 PDF·DOCX",
  "pet-business-content-kit": "반려동물 업체 고객관리·운영 서식 키트",
  "custom-pet-photo-album": "반려동물 맞춤 사진 앨범 · 디지털 PDF 제작",
  "pet-creator-pack": "펫 크리에이터 팩 · 5컷 AI 영상 프롬프트 20종",
};

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [...storeProductSlugs, ...customServiceSlugs].map(slug => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getCustomStoreService(slug);
  if (service) {
    const title = service.name.ko + " | FourFeetz";
    const description = service.summary.ko;
    const path = servicePath(slug, "ko");
    const image = service.cover.ko;
    return { title: { absolute: title }, description, alternates: languageAlternates(servicePath(slug,"en"),servicePath(slug,"ko")), openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: path, locale: "ko_KR", alternateLocale: ["en_US"], images: [{ url: image, alt: service.name.ko }] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
  }
  const product = getStoreProduct(slug); if (!product) return {};
  const title = `${searchTitles[slug] ?? product.name.ko} | FourFeetz`;
  const descriptions: Record<string, string> = { "pet-care-record-kit": "반려동물 돌봄 기록지 7종, 인계·식사·복약·생활일지 등 인쇄용 PDF와 편집용 DOCX. 9,900원, 무료 1쪽 PDF 샘플 확인.", "pet-business-content-kit": "펫호텔·애견미용실 등 업체용 고객관리·운영 서식 10종, Excel 기록표, 고객 안내 카드와 카카오톡 문구. 39,000원, 무료 2쪽 PDF 미리보기.", "custom-pet-photo-album": "반려동물 사진 6~12장과 추억 문구로 맞춤 제작하는 A4 6~8쪽 디지털 사진 앨범. 49,000원, 가상 제작 예시 PDF와 상담 안내." };
  const description = descriptions[slug] ?? product.shortDescription.ko; const englishPath = `/store/${slug}`; const path = `/ko/store/${slug}`;
  return { title: { absolute: title }, description, alternates: languageAlternates(englishPath, path), openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: path, locale: "ko_KR", alternateLocale: ["en_US"], images: [{ url: product.image, alt: product.name.ko }] }, twitter: { card: "summary_large_image", title, description, images: [product.image] } };
}
export default async function Page({ params }: Props) {
  const {slug} = await params;
  const service = getCustomStoreService(slug);
  if (service) return <CustomServicePage service={service} language="ko" />;
  const product = getStoreProduct(slug); if (!product) notFound();
  return <StoreProductPage product={product} language="ko" />;
}
