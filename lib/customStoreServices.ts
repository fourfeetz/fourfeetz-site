import type { StoreLanguage } from "./store.ts";

type Copy = Readonly<Record<StoreLanguage, string>>;
export type ServicePackage = Readonly<{
  id: "standard" | "deluxe" | "premium";
  priceKrw: number;
  days: number;
  name: Copy;
  scope: Copy;
  deliverables: readonly Copy[];
}>;
export type CustomStoreService = Readonly<{
  slug: string;
  name: Copy;
  summary: Copy;
  description: Copy;
  audience: Copy;
  cover: Copy;
  examples: readonly string[];
  highlights: readonly Copy[];
  preparation: readonly Copy[];
  boundaries: readonly Copy[];
  packages: readonly [ServicePackage, ServicePackage, ServicePackage];
}>;

const assets = "/images/store/custom-services";
const copy = (ko: string, en: string): Copy => ({ ko, en });
export const customStoreServices: readonly CustomStoreService[] = [
  {
    slug: "video-localization",
    name: copy("한국어 홍보영상 영문 자막·AI 더빙", "Korean Video English Subtitles & AI Dubbing"),
    summary: copy("기존 한국어 영상을 영문 자막 또는 AI 영어 더빙으로 현지화합니다.", "Localize your existing Korean promotional video with English subtitles or AI English narration."),
    description: copy("제품 소개, 기업 홍보, 쇼츠, 온라인 강의 등 한국어 원본 영상을 해외 고객이 이해하기 쉽게 바꿔드립니다. 원본 화면을 유지하며 의미와 브랜드명, 수치, 타이밍, 자막 가독성을 확인합니다.", "Make an existing Korean product video, promotional clip, short or online lesson accessible to English-speaking audiences. We retain the supplied footage and check meaning, brand names, figures, timing and subtitle readability."),
    audience: copy("해외 고객용 영상이 필요한 제조사, 쇼핑몰, 브랜드, 콘텐츠 크리에이터", "Manufacturers, retailers, brands and creators preparing existing Korean videos for international audiences"),
    cover: copy(assets + "/video-ko.jpg", assets + "/video-en.jpg"),
    examples: [assets + "/video-detail-01-ko.jpg", assets + "/video-detail-02-ko.jpg"],
    highlights: [copy("영문 번역 자막 · MP4 + SRT", "English subtitles · MP4 + SRT"), copy("상업 이용 가능한 AI 영어 더빙 선택", "Optional commercially usable AI English narration"), copy("원본 영상 활용 · 경미한 수정 1회", "Existing footage · one minor revision")],
    preparation: [copy("사용 권한이 있는 원본 MP4 및 음원", "Original MP4 and audio that you are authorized to use"), copy("한국어 대본(있는 경우), 고유명사·브랜드 표기", "Korean script if available, preferred spelling of brand and proper names"), copy("사용 목적, 영상 길이, 원하는 톤", "Intended use, duration and desired tone")],
    boundaries: [copy("AI 보조 번역 및 합성 음성을 사용합니다. 공인·전문 번역이나 성우 녹음은 포함하지 않습니다.", "Uses AI-assisted translation and synthetic speech; certified or specialist translation and human voice recording are not included."), copy("신규 영상 생성·촬영, 입 모양 맞춤(립싱크), 복잡한 음성 분리는 포함하지 않습니다. 기존 삽입 문구 제거는 상담 시 확인합니다.", "New video generation, filming, lip-sync and complex audio separation are not included. Removal of burned-in text must be discussed first."), copy("원본 교체, 새 대본, 다른 언어 및 추가 길이는 별도 협의합니다.", "Source replacement, a new script, additional languages or extra duration require a separate agreement.")],
    packages: [
      { id:"standard", priceKrw:12000, days:2, name:copy("영문 자막", "English subtitles"), scope:copy("1분 이내", "Up to 1 minute"), deliverables:[copy("한국어 → 영문 번역 자막", "Korean-to-English translated subtitles"),copy("자막 삽입 MP4 + SRT", "Captioned MP4 + SRT")] },
      { id:"deluxe", priceKrw:22000, days:3, name:copy("영문 자막 + 더빙", "Subtitles + dubbing"), scope:copy("1분 이내", "Up to 1 minute"),deliverables:[copy("영문 자막 + AI 영어 더빙", "English subtitles + AI English dubbing"),copy("상업 이용 가능한 AI 음성 · MP4 + SRT", "Commercially usable AI voice · MP4 + SRT")] },
      { id:"premium", priceKrw:39000, days:4, name:copy("2분 영문 현지화", "Two-minute localization"), scope:copy("2분 이내", "Up to 2 minutes"),deliverables:[copy("영문 자막 + AI 영어 더빙 · MP4 + SRT", "English subtitles + AI English dubbing · MP4 + SRT"),copy("영문 제목·설명문", "English title and description")] }
    ]
  },
  {
    slug: "english-catalog-design",
    name: copy("한글 제품 카탈로그 영문 번역·디자인", "English Product Catalog Translation & Design"),
    summary: copy("한글 제품 자료를 해외 바이어용 영문 카탈로그로 편집합니다.", "Turn your Korean product materials into an English catalog for international buyers."),
    description: copy("제공하신 제품 사진, 특징, 규격, 수치를 바탕으로 자연스러운 영어 문구와 읽기 쉬운 제품 소개 레이아웃을 구성합니다. 수출 상담, 해외 전시회 및 바이어 미팅에 활용할 수 있는 디지털 자료입니다.", "Create an accessible English product presentation from the photos, features, specifications and figures you supply. A digital catalog designed for export inquiries, trade shows or buyer meetings."),
    audience: copy("수출을 시작하는 소규모 제조사, 쇼핑몰, 제품 브랜드", "Small manufacturers, retailers and product brands preparing for international sales"),
    cover: copy(assets + "/catalog-ko.jpg", assets + "/catalog-en.jpg"),
    examples: [assets + "/catalog-detail-01-ko.jpg", assets + "/catalog-detail-02-ko.jpg", assets + "/catalog-detail-03-ko.jpg"],
    highlights: [copy("한글 자료 → 영문 번역 및 레이아웃 정리", "Korean materials → English translation and layout"),copy("PDF + 편집 가능한 PPTX", "PDF + editable PPTX"),copy("페이지 수별 3단계 선택 · 경미한 수정 1회", "Three page-count tiers · one minor revision")],
    preparation:[copy("기존 카탈로그, 제품 설명과 규격·수치", "Existing catalog, product descriptions, specifications and figures"),copy("사용 권한이 있는 고해상도 제품 사진·로고", "Authorized high-resolution product photos and logo"),copy("브랜드 표기, 희망 스타일, 용도", "Brand spelling, desired style and intended use")],
    boundaries:[copy("고객 제공 정보를 바탕으로 작업하며 실제 사양·수치·인증은 고객이 최종 확인합니다.", "We work from supplied information; clients must verify all specifications, figures and certifications."),copy("AI 보조 번역을 사용합니다. 제품 주장이나 인증을 임의 생성하지 않으며 공인·전문 번역은 포함하지 않습니다.", "Uses AI-assisted translation. We do not invent product claims or certifications; certified or specialist translation is not included."),copy("실물 인쇄·배송, 신규 촬영, 복잡한 도면·일러스트 제작 및 전면 디자인 변경은 제외합니다.", "Physical printing and shipping, new photography, complex technical drawings or illustrations, and full redesigns are excluded.")],
    packages:[
      { id:"standard", priceKrw:19000, days:2, name:copy("1페이지 카탈로그", "One-page catalog"), scope:copy("1페이지", "1 page"), deliverables:[copy("영문 번역·레이아웃 디자인", "English translation & layout"),copy("PDF + 편집 가능한 PPTX", "PDF + editable PPTX")]},
      { id:"deluxe", priceKrw:49000, days:3, name:copy("3페이지 카탈로그", "Three-page catalog"), scope:copy("최대 3페이지", "Up to 3 pages"), deliverables:[copy("영문 번역·동일 스타일 디자인", "English translation & consistent design"),copy("PDF + 편집 가능한 PPTX", "PDF + editable PPTX")]},
      { id:"premium", priceKrw:89000, days:5, name:copy("6페이지 카탈로그", "Six-page catalog"), scope:copy("최대 6페이지", "Up to 6 pages"), deliverables:[copy("영문 번역·동일 스타일 디자인", "English translation & consistent design"),copy("PDF + 편집 가능한 PPTX", "PDF + editable PPTX")]}
    ]
  },
  {
    slug: "fillable-pdf-excel",
    name: copy("입력 가능한 PDF·엑셀 맞춤 양식 제작", "Custom Fillable PDF & Excel Forms"),
    summary: copy("종이 업무 양식을 화면에서 직접 입력할 수 있는 디지털 양식으로 제작합니다.", "Convert paper work forms into digital documents you can type into and save."),
    description: copy("점검표, 신청서, 체크리스트, 상담 기록지 등 반복 사용하는 문서의 가독성과 항목을 정리하고 입력·저장할 수 있는 PDF 또는 Excel 양식을 제작합니다. 필요한 항목과 화면 환경을 확인해 작업합니다.", "Create digital versions of checklists, applications, inspection logs or consultation records that you can fill in and save. We organize fields and check input and saving in a compatible environment."),
    audience: copy("반복 기록·점검·접수 업무를 간소화하려는 개인 및 소규모 업체", "Individuals and small businesses simplifying recurring recordkeeping, inspections or intake"),
    cover: copy(assets + "/forms-ko.jpg", assets + "/forms-en.jpg"),
    examples: [assets + "/forms-detail-01-ko.jpg", assets + "/forms-detail-02-ko.jpg"],
    highlights:[copy("PDF 텍스트 입력란·체크박스", "PDF text fields and checkboxes"),copy("Excel 입력표 및 간단한 합계·체크 선택", "Optional Excel entry sheet and simple total/check formulas"),copy("경미한 수정 1회", "One minor revision")],
    preparation:[copy("사용 권한이 있는 원본 PDF·사진·문서 또는 항목 목록", "Authorized PDF, photo, document or list of fields"),copy("원하는 입력 항목·페이지 수와 필요한 계산 방식", "Desired fields, page count and simple calculations needed"),copy("주로 사용하는 PDF 리더와 엑셀 환경", "PDF reader and Excel environment you plan to use")],
    boundaries:[copy("PDF 리더·브라우저·앱의 지원 기능은 다를 수 있으므로 호환 환경에서의 입력·저장을 확인합니다.", "PDF reader, browser and app support varies; we check filling and saving in a compatible reader."),copy("매크로, ERP 연동, 복잡한 자동화·보안·전자서명 기능, 이미 서명된 공식 문서 수정은 포함하지 않습니다.", "Macros, ERP integration, complex automation, security, electronic signatures and editing signed official documents are excluded."),copy("새 필드·페이지 추가, 다른 원본 교체, 복잡한 수식은 별도 상담합니다.", "New fields, extra pages, replacement source files or complex formulas require separate discussion.")],
    packages:[
      {id:"standard",priceKrw:9000,days:2,name:copy("입력형 PDF","Fillable PDF"),scope:copy("1페이지 · 최대 8개 입력 항목","1 page · up to 8 fields"),deliverables:[copy("텍스트 입력란·체크박스 등","Text fields, checkboxes and similar fields"),copy("입력형 PDF","Fillable PDF")]},
      {id:"deluxe",priceKrw:19000,days:3,name:copy("PDF + 엑셀 양식","PDF + Excel form"),scope:copy("1페이지","1 page"),deliverables:[copy("입력형 PDF","Fillable PDF"),copy("해당 양식의 간단한 Excel 입력표","Matching simple Excel entry sheet")]},
      {id:"premium",priceKrw:39000,days:5,name:copy("PDF + 엑셀 수식","PDF + Excel formulas"),scope:copy("최대 2페이지","Up to 2 pages"),deliverables:[copy("입력형 PDF + 대응 Excel 입력표","Fillable PDF + matching Excel entry sheet"),copy("합계·체크 등 단순 수식","Simple totals and check formulas")]}
    ]
  }
];

export const customServiceSlugs = customStoreServices.map(service => service.slug);
export const getCustomStoreService = (slug: string) => customStoreServices.find(service => service.slug === slug);
export const servicePath = (slug: string, language: StoreLanguage) => (language === "ko" ? "/ko" : "") + "/store/" + slug;
export const servicePrice = (price: number, language: StoreLanguage) => language === "ko" ? price.toLocaleString("ko-KR") + "원" : "KRW " + price.toLocaleString("en-US");

export function customServiceJsonLd(service: CustomStoreService, language: StoreLanguage) {
  const base = "https://fourfeetz.com";
  const url = base + servicePath(service.slug, language);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#service",
    name: service.name[language],
    serviceType: service.name[language],
    description: service.description[language],
    image: base + service.cover[language],
    url,
    provider: { "@type": "Organization", name: "FourFeetz Studios", url: base },
    offers: service.packages.map(pkg => ({
      "@type": "Offer",
      name: pkg.name[language],
      description: pkg.scope[language] + " · " + pkg.deliverables.map(item=>item[language]).join(" · "),
      priceCurrency: "KRW",
      price: pkg.priceKrw,
      url: url + "#packages",
    })),
  };
}
