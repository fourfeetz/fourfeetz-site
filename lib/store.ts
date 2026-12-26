export type StoreLanguage = "en" | "ko";
export type StoreSaleStatus = "preparing" | "coming-soon" | "available";

type LocalizedText = Readonly<Record<StoreLanguage, string>>;

export type StoreProduct = Readonly<{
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
    name: { en: "Pet Creator Pack", ko: "펫 크리에이터 팩" },
    shortDescription: {
      en: "Four five-shot projects with 20 shot prompts, eight repair prompts, and continuity worksheets.",
      ko: "5컷 프로젝트 4개, 장면 프롬프트 20종, 수정 프롬프트 8종과 제작 작업표를 담았습니다.",
    },
    description: {
      en: "Plan four 18–30 second stories, rather than isolated clips. The 37-page PDF includes four illustrated five-shot storyboards, 20 shot prompts, eight repair prompts and production worksheets to help review continuity and fix errors.",
      ko: "한 장면이 아닌 18~30초 스토리 영상 4개를 설계해 보세요. 37쪽 PDF에 5컷 스토리보드 4개, 장면 프롬프트 20종, 오류 수정 프롬프트 8종과 제작·검수 작업표를 담았습니다.",
    },
    priceKrw: 49000,
    priceUsd: 34.99,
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

