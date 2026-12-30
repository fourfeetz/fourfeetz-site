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
  preview?: Readonly<{ image: string; imageEn?: string; label: LocalizedText; downloadHref?: string; downloadHrefEn?: string }>;
  usage?: LocalizedText;
  id: string;
  slug: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  priceKrw: number;
  priceUsd: number;
  image: string;
  imageEn?: string;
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
  {"slug":"pet-business-content-kit","id":"3f1ff879-9a8b-4d61-a78a-e47f2c330004","category":"business","kind":"digital-download","name":{"ko":"반려동물 업체 운영·고객안내 키트","en":"Pet Business Operations & Customer Guide Kit"},"shortDescription":{"ko":"반려동물 업체 운영 기록과 고객 안내에 활용할 수 있는 한국어 편집 서식 키트입니다.","en":"Editable PDF, Word, Excel and mobile templates for pet grooming, boarding and other pet-care businesses."},"description":{"ko":"펫숍·펫호텔·미용실 등 반려동물 업체의 운영 기록과 고객 안내를 돕는 한국어 ZIP입니다. 실제 사업장 정보에 맞춰 수정해 사용하세요.","en":"An English-language ZIP of ten editable operations forms, an Excel workbook, three mobile customer information cards and six SMS/email message templates. Adapt them to your actual services, facility policies and local requirements."},"priceKrw":39000,"priceUsd":26.99,"image":"/images/store/pet-business-content-kit-cover-ko.png","includedFiles":[{"ko":"운영 서식 10종 · A4 PDF와 편집용 DOCX","en":"10 operational forms (A4 PDF and editable DOCX)"},{"ko":"Excel 운영기록 워크북 · 입력 탭 5개와 안내 탭","en":"Excel workbook with 5 entry tabs and guide tab"},{"ko":"세로형 모바일 안내 카드 3종 · 편집용 PPTX","en":"3 editable vertical mobile cards (PPTX)"},{"ko":"카카오톡 고객안내 문구 6종 · TXT","en":"6 SMS and email customer-message templates (TXT)"},{"ko":"사용 안내·이용 범위 PDF","en":"Usage and license guide (PDF)"}],"supportedModels":[],"verifiedAt":null,"saleStatus":"coming-soon","level":{"ko":"한국어 ZIP","en":"English ZIP"},"preview":{"image":"/images/store/pet-business-content-kit-cover-ko.png","downloadHref":"/downloads/store/pet-business-content-kit-preview-ko.pdf","label":{"ko":"2쪽 무료 미리보기 PDF","en":"Free 2-page English PDF preview"},"imageEn":"/images/store/pet-business-content-kit-cover-en.png","downloadHrefEn":"/downloads/store/pet-business-content-kit-preview-en.pdf"},"usage":{"ko":"업체의 자체 운영 및 고객 안내에 활용하세요. 실제 제공 서비스와 예약·운영 조건에 맞게 수정하며 서식 원본의 재판매·재배포는 허용하지 않습니다.","en":"Use at one business location for internal operations and customer communications. Adapt to actual services, policies and local requirements; do not resell or redistribute source templates."},"imageEn":"/images/store/pet-business-content-kit-cover-en.png"},
  {"slug":"pet-care-record-kit","id":"3f1ff879-9a8b-4d61-a78a-e47f2c330005","category":"care","kind":"digital-download","name":{"ko":"반려동물 돌봄 기록 키트","en":"Pet Care Record Kit"},"shortDescription":{"ko":"반려동물의 일상 돌봄을 기록하고 정리할 수 있는 한국어 자료입니다.","en":"Printable and editable pet sitter handoff, feeding, medication and daily care logs in English."},"description":{"ko":"일상 프로필, 긴급 인계, 식사·복약, 생활 습관, 일정·체크, 하루 일지, 종료 리포트를 기록하는 한국어 ZIP입니다. 의료적 판단이나 진단을 대신하지 않습니다.","en":"An English ZIP with seven forms for pet profiles, handoff, feeding and medication, habits, schedules, daily records and end-of-care reports. For organizing care information, not medical advice."},"priceKrw":9900,"priceUsd":6.99,"image":"/images/store/pet-care-record-kit-cover-ko.png","includedFiles":[{"ko":"A4 인쇄용 PDF 8쪽 · 7개 돌봄 양식","en":"8-page printable A4 PDF with seven care forms"},{"ko":"편집용 DOCX 8쪽 · 7개 양식·26개 표","en":"8-page editable DOCX with seven forms and 26 tables"},{"ko":"사용 안내 README · TXT","en":"README usage instructions (TXT)"}],"supportedModels":[],"verifiedAt":null,"saleStatus":"coming-soon","level":{"ko":"한국어 ZIP","en":"English ZIP"},"preview":{"image":"/images/store/pet-care-record-kit-cover-ko.png","downloadHref":"/downloads/store/pet-care-record-kit-preview-ko.pdf","label":{"ko":"1쪽 무료 샘플 PDF","en":"Free 1-page English PDF sample"},"imageEn":"/images/store/pet-care-record-kit-cover-en.png","downloadHrefEn":"/downloads/store/pet-care-record-kit-preview-en.pdf"},"usage":{"ko":"구매자 본인과 가족의 돌봄용이며 작성한 양식은 실제 돌봄 담당자에게 전달할 수 있습니다. 원본 양식의 재판매·공개배포·공유 및 상업적 양식 배포는 금지합니다.","en":"For personal and family pet care. Filled forms may be shared with actual caregivers. Resale, public sharing and commercial redistribution of blank templates are prohibited."},"imageEn":"/images/store/pet-care-record-kit-cover-en.png"},
  {"slug":"custom-pet-photo-album","id":"3f1ff879-9a8b-4d61-a78a-e47f2c330006","category":"custom","kind":"custom-service","name":{"ko":"반려동물 맞춤 사진 앨범","en":"Custom Pet Photo Album"},"shortDescription":{"ko":"소중한 반려동물 사진을 담은 맞춤 디지털 앨범 제작 상담입니다.","en":"Consultation for a made-to-order digital pet photo album in English."},"description":{"ko":"반려동물 1마리의 사진 6~12장과 추억 메모 2~3개, 메시지를 담아 A4 6~8쪽 디지털 PDF 앨범을 맞춤 제작합니다. 제작 범위·사진·결제 확인 후 영업일 3일 이내 첫 시안을 전달하며 수정 1회가 포함됩니다. 인쇄물이나 직접 결제는 제공하지 않습니다.","en":"A custom 6–8 page A4 digital PDF album for one pet, using 6–12 photos, 2–3 memory notes and a message. First proof within 3 business days after scope, photo and payment confirmation; one revision included. No printed copy or direct checkout."},"priceKrw":49000,"priceUsd":34.99,"image":"/images/store/custom-pet-photo-album-cover-ko.jpg","includedFiles":[{"ko":"1마리 · A4 6~8쪽 디지털 PDF 앨범","en":"One pet · 6–8 page A4 digital PDF album"},{"ko":"사진 6~12장 · 추억 메모 2~3개 및 메시지","en":"6–12 photos, 2–3 memory notes and a message"},{"ko":"자료·결제 확인 후 영업일 3일 이내 첫 시안 · 수정 1회","en":"First proof within 3 business days after confirmation · one revision"}],"supportedModels":[],"verifiedAt":null,"saleStatus":"available","level":{"ko":"디지털 앨범","en":"Digital album"},"preview":{"image":"/images/store/custom-pet-photo-album-cover-ko.jpg","downloadHref":"/downloads/store/custom-pet-photo-album-preview-ko.pdf","label":{"ko":"가상의 제작 샘플 7쪽 PDF · 실제 고객 사례 아님","en":"7-page fictional English sample PDF (not a client case)"},"imageEn":"/images/store/custom-pet-photo-album-cover-en.jpg","downloadHrefEn":"/downloads/store/custom-pet-photo-album-preview-en.pdf"},"imageEn":"/images/store/custom-pet-photo-album-cover-en.jpg"},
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

export function productImage(product: StoreProduct, language: StoreLanguage) {
  return language === "en" ? product.imageEn ?? product.image : product.image;
}

export function productPreview(product: StoreProduct, language: StoreLanguage) {
  const preview = product.preview;
  if (!preview) return null;
  return {
    image: language === "en" ? preview.imageEn ?? preview.image : preview.image,
    downloadHref: language === "en" ? preview.downloadHrefEn ?? preview.downloadHref : preview.downloadHref,
    label: preview.label[language],
  };
}
