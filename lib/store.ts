export type StoreLanguage = "en" | "ko";
export type StoreCategory = "care" | "business" | "creator" | "custom";
export type StoreKind = "free-download" | "digital-download" | "custom-service";
export const storeCategories: readonly { id: StoreCategory; label: LocalizedText }[] = [
  { id: "care", label: { ko: "보호자용", en: "For pet owners" } },
  { id: "business", label: { ko: "업체용", en: "For pet businesses" } },
  { id: "creator", label: { ko: "크리에이터용", en: "For creators" } },
  { id: "custom", label: { ko: "맞춤제작", en: "Custom services" } },
];
export type StoreSaleStatus = "preparing" | "coming-soon" | "available";

type LocalizedText = Readonly<Record<StoreLanguage, string>>;

export type StoreProduct = Readonly<{
  category: StoreCategory;
  kind: StoreKind;
  koreanOnly?: boolean;
  preview?: Readonly<{ image: string; label: LocalizedText }>;
  id: string;
  slug: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  priceKrw: number;
  priceUsd: number;
  image: string;
  sampleVideo?: Readonly<{ src: string; poster: string; label: LocalizedText }>;
  includedFiles: readonly LocalizedText[];
  supportedModels: readonly Readonly<{ name: string; verification: "not-verified" | "verified" }>[];
  verifiedAt: string | null;
  saleStatus: StoreSaleStatus;
  level: LocalizedText;
  freeAsset?: Readonly<{ filename: string; mimeType: "application/pdf"; version: string }>;
}>;

export const storeProducts: readonly StoreProduct[] = [
  {
    id: "3f1ff879-9a8b-4d61-a78a-e47f2c330001",
    slug: "free-pet-video-prompt",
    category: "creator", kind: "free-download",
    name: { en: "AI Pet Video Starter Guide", ko: "무료 반려동물 AI 영상 입문 가이드" },
    shortDescription: {
      en: "A free beginner guide with a ready-to-use prompt, production steps and a final checklist.",
      ko: "첫 영상을 위한 기본 프롬프트, 단계별 제작 순서와 체크리스트를 담은 무료 입문 가이드입니다.",
    },
    description: {
      en: "Learn the essentials of AI pet-video creation, from choosing a photo and writing a prompt to generation, editing and final review.",
      ko: "AI 반려동물 영상의 기본 개념부터 사진 선택, 프롬프트 입력, 생성·편집 순서와 완성 체크까지 익히는 한국어 입문 자료입니다.",
    },
    priceKrw: 0,
    priceUsd: 0,
    image: "/images/store/digital-guides-hero.png",
    includedFiles: [{ en: "English PDF starter guide", ko: "한국어 PDF 입문 가이드" }],
    supportedModels: [{ name: "AI video generators", verification: "not-verified" }],
    verifiedAt: null,
    saleStatus: "available",
    level: { en: "Beginner", ko: "초급" },
    freeAsset: { filename: "free-pet-video-prompt-v1.pdf", mimeType: "application/pdf", version: "3.0" },
  },
  {
    id: "3f1ff879-9a8b-4d61-a78a-e47f2c330002",
    slug: "pet-video-starter-pack",
    category: "creator", kind: "digital-download",
    name: { en: "Pet Video Starter Pack", ko: "반려동물 영상 스타터 팩" },
    shortDescription: {
      en: "Practice three reusable pet-video scenes with a setup guide and troubleshooting checklist.",
      ko: "사진으로 짧은 반려동물 영상 한 장면씩 만드는 연습용 프롬프트 3종과 설정·오류 수정 가이드입니다.",
    },
    description: {
      en: "Start with one pet photo and practice one scene at a time. Three reusable prompts, suggested settings and review steps help you learn before attempting a longer story.",
      ko: "반려동물 사진 한 장으로 시작해 짧은 장면부터 직접 연습하세요. 재사용 가능한 프롬프트 3종과 권장 설정, 결과 검수·수정 방법을 함께 익히는 입문용 PDF입니다.",
    },
    priceKrw: 9900,
    priceUsd: 6.99,
    image: "/images/store/pet-video-starter-pack.png",
    sampleVideo: {
      src: "/videos/shorts/cozy-retriever-kitten/cozy-retriever-kitten-sleep-short.mp4",
      poster: "/images/shorts/cozy-retriever-kitten/cozy-retriever-kitten-poster.png",
      label: { en: "Example of the type of pet video the guide discusses", ko: "가이드에서 다루는 반려동물 영상 유형 예시" },
    },
    includedFiles: [
      { en: "Three general-purpose prompts", ko: "범용 프롬프트 3종 (한국어·영어)" },
      { en: "PDF usage guide", ko: "프롬프트 구조·권장 설정·단계별 제작 가이드" },
      { en: "Settings and troubleshooting guide", ko: "실전 예시·문제 해결·체크리스트·활용 팁" },
    ],
    supportedModels: [{ name: "AI video generators", verification: "not-verified" }],
    verifiedAt: null,
    saleStatus: "available",
    level: { en: "Beginner · Intermediate", ko: "초급 · 중급" },
  },
  {
    id: "3f1ff879-9a8b-4d61-a78a-e47f2c330003",
    slug: "pet-creator-pack",
    category: "creator", kind: "digital-download",
    name: { en: "Pet Creator Pack", ko: "펫 크리에이터 팩" },
    shortDescription: {
      en: "Four five-shot projects with 20 shot prompts, eight repair prompts, and continuity worksheets.",
      ko: "5컷 프로젝트 4개, 장면 프롬프트 20종, 수정 프롬프트 8종과 제작 작업표를 담았습니다.",
    },
    description: {
      en: "Plan four 18–30 second stories, rather than isolated clips. The 37-page PDF includes four illustrated five-shot storyboards, 20 shot prompts, eight repair prompts and production worksheets to help review continuity and fix errors.",
      ko: "한 장면이 아닌 18~30초 스토리 영상 4개를 설계해 보세요. 37쪽 PDF에 5컷 스토리보드 4개, 장면 프롬프트 20종, 오류 수정 프롬프트 8종과 제작·검수 작업표를 담았습니다.",
    },
    priceKrw: 29000,
    priceUsd: 19.99,
    image: "/images/store/pet-creator-pack.png",
    includedFiles: [
      { en: "20 shot prompts and 8 repair prompts", ko: "장면 프롬프트 20종과 수정 프롬프트 8종" },
      { en: "37-page PDF with 20 reference stills", ko: "예시 이미지 20장을 담은 37쪽 PDF" },
      { en: "Editing and troubleshooting notes", ko: "편집 및 문제 해결 가이드" },
    ],
    supportedModels: [{ name: "AI video generators", verification: "not-verified" }],
    verifiedAt: null,
    saleStatus: "coming-soon",
    level: { en: "Intermediate", ko: "중급" },
  },
  {"slug":"pet-business-content-kit","id":"3f1ff879-9a8b-4d61-a78a-e47f2c330004","category":"business","kind":"digital-download","koreanOnly":true,"name":{"ko":"반려동물 업체 홍보 콘텐츠 키트","en":"Pet Business Content Kit (Korean edition)"},"shortDescription":{"ko":"반려동물 업체가 홍보 콘텐츠를 기획하고 게시할 때 활용하는 한국어 자료입니다.","en":"Korean-language planning resources for pet-business promotions."},"description":{"ko":"업체의 실제 서비스와 고객이 궁금해하는 정보를 정리하고, 홍보 콘텐츠 기획에 활용할 수 있는 디지털 자료입니다. 판매 시작 전 파일 구성과 사용 안내를 확인합니다.","en":"A Korean-language digital planning kit for pet businesses. The contents and instructions will be confirmed before sale; an English edition is not available."},"priceKrw":39000,"priceUsd":0,"image":"/images/services/pet-grooming-hotel-cover.webp","includedFiles":[],"supportedModels":[],"verifiedAt":null,"saleStatus":"coming-soon","level":{"ko":"한국어 ZIP","en":"Korean ZIP"}},
  {"slug":"pet-care-record-kit","id":"3f1ff879-9a8b-4d61-a78a-e47f2c330005","category":"care","kind":"digital-download","koreanOnly":true,"name":{"ko":"반려동물 돌봄 기록 키트","en":"Pet Care Record Kit (Korean edition)"},"shortDescription":{"ko":"반려동물의 일상 돌봄을 기록하고 정리할 수 있는 한국어 자료입니다.","en":"Korean-language resources for organizing everyday pet-care records."},"description":{"ko":"반려동물의 생활 기록을 한곳에 정리하기 위한 자료입니다. 의료적 판단이나 진단을 대신하지 않습니다. 판매 시작 전 파일 구성과 사용 안내를 확인합니다.","en":"Resources for organizing everyday care records, not a substitute for veterinary care. Contents will be confirmed before sale; no English edition is available."},"priceKrw":9900,"priceUsd":0,"image":"/images/services/puppy-birthday-surprise-poster.jpg","includedFiles":[],"supportedModels":[],"verifiedAt":null,"saleStatus":"coming-soon","level":{"ko":"한국어 ZIP","en":"Korean ZIP"}},
  {"slug":"custom-pet-photo-album","id":"3f1ff879-9a8b-4d61-a78a-e47f2c330006","category":"custom","kind":"custom-service","koreanOnly":true,"name":{"ko":"반려동물 맞춤 사진 앨범","en":"Custom Pet Photo Album (Korean service)"},"shortDescription":{"ko":"소중한 반려동물 사진을 담은 맞춤 디지털 앨범 제작 상담입니다.","en":"Consultation for a made-to-order digital pet photo album."},"description":{"ko":"사진과 원하는 분위기, 제작 범위, 납품 일정과 파일 형식을 상담에서 먼저 확정합니다. 49,000원 기준 상품이며 직접 결제하거나 이 페이지에서 사진을 제출하지 않습니다.","en":"A consultation-based Korean service priced at KRW 49,000. Scope, format and delivery are agreed before payment. Do not submit photos on this page."},"priceKrw":49000,"priceUsd":0,"image":"/images/services/pet-memorial-0914-cover.jpg","includedFiles":[{"ko":"협의 후 맞춤 디지털 앨범 제작","en":"Custom digital album, subject to agreed scope"}],"supportedModels":[],"verifiedAt":null,"saleStatus":"available","level":{"ko":"상담 후 제작","en":"Made to order"}},
] as const;

export const storeProductSlugs = storeProducts.map((product) => product.slug);

export function getStoreProduct(slug: string) {
  return storeProducts.find((product) => product.slug === slug);
}
export function getStoreProductById(id: string) {
  return storeProducts.find((product) => product.id === id);
}
export function formatStorePrice(priceKrw: number, language: StoreLanguage, priceUsd?: number) {
  if (priceKrw === 0) return language === "ko" ? "무료" : "Free";
  if (language === "en" && typeof priceUsd === "number") {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(priceUsd);
  }
  return new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW", maximumFractionDigits: 0 }).format(priceKrw);
}


export function formatProductPrice(product: StoreProduct, language: StoreLanguage) {
  return formatStorePrice(product.priceKrw, language, product.koreanOnly ? undefined : product.priceUsd);
}
