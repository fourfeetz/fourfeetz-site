import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Check,
  FileText,
  Lightbulb,
  ListChecks,
  Download,
  PenLine,
  Play,
  Settings,
  Sparkles,
} from "lucide-react";
import { formatProductPrice, productImage, getStoreProduct, storeCategories, storeProducts, type StoreLanguage, type StoreProduct } from "@/lib/store";

import { CustomServiceCards } from "@/components/store/CustomServicePage";
import { FreeGuideDownload } from "@/components/store/StoreAnalytics";
import { canSellPaidAsset } from "@/lib/store/paid-assets";
import { getPaymentReadiness } from "@/lib/store/readiness";

const outlineButton = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#7656ee]/25 bg-white px-6 py-3 font-extrabold text-[#5137c8] shadow-sm transition hover:-translate-y-0.5 hover:border-[#7656ee]/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7656ee] focus-visible:ring-offset-2";

function statusLabel(product: StoreProduct, language: StoreLanguage) {
  if (product.kind === "custom-service") return language === "ko" ? "상담 후 제작" : "Consultation only";
  if (product.koreanOnly && language === "en") return "Korean edition only";
  if (canSellPaidAsset(product.id, language)) {
    const readiness = getPaymentReadiness();
    if (language === "ko" ? readiness.tossLive : readiness.paypalMode === "live") {
      return language === "ko" ? "판매 중" : "Available";
    }
  }
  if (product.saleStatus === "coming-soon") return language === "ko" ? "출시 예정" : "Coming soon";
  if (product.saleStatus === "preparing") return language === "ko" ? "파일 준비 중" : "Files in preparation";
  return language === "ko" ? "결제 준비 중" : "Payment setup in progress";
}

export default function StoreLandingPage({ language }: { language: StoreLanguage }) {
  const ko = language === "ko";
  const prefix = ko ? "/ko" : "";
  const freeProduct = getStoreProduct("free-pet-video-prompt")!;
  const copy = ko ? {
    eyebrow: "FOURFEETZ", title: "FourFeetz Store", subtitle: "반려생활과 홍보, 창작을 위한 상품", description: "보호자용 · 업체용 · 크리에이터용 디지털 자료와 영상 현지화, 카탈로그, PDF·엑셀 맞춤 제작을 만나보세요.",
    heroFeatures: ["보호자용 돌봄 기록", "업체용 운영 서식", "크리에이터용 자료", "맞춤 영상·문서 제작"], guideSection: "무료 PDF 입문 가이드", guideIntro: "AI 반려동물 영상 제작의 기본 흐름을 익힐 수 있는 무료 입문 자료입니다.",
    koBadge: "한국어판", enBadge: "English Version", koGuide: "AI 반려동물 영상 제작 입문 가이드 (PDF)", enGuide: "AI Pet Video Starter Guide (PDF)", koDescription: "영상 기획, 프롬프트 작성, AI 영상 생성과 편집의 기본 흐름을 한국어로 정리한 입문 PDF입니다.", enDescription: "A beginner-friendly English guide to story planning, prompt writing, AI video generation and editing.",
    guideFeatures: ["PDF 가이드", "프롬프트 예시", "단계별 제작 과정", "체크리스트와 활용 팁"], locked: "무료 PDF 다운로드", lockedNote: "한국어 무료 입문 가이드를 바로 다운로드할 수 있습니다.", packs: "카테고리별 상품", packsIntro: "상품 구성과 구매 가능 여부는 각 상세 페이지에서 확인하세요.", details: "상품 상세 보기",
    starterKicker: "Single-scene Starter", creatorKicker: "Multi-shot Creator", starterFeatures: ["범용 프롬프트 3종", "설정 가이드", "실전 예시", "문제 해결 팁"], creatorFeatures: ["장면 프롬프트 20종", "수정 프롬프트 8종", "5컷 스토리보드 4개", "제작 및 검수 작업표"],
    sample: "My Pet Story 영상 샘플", sampleDesc: "HARU와 LUNA가 함께 보내는 비 오는 저녁을 담은 FourFeetz 세로형 영상입니다. 사진 속 소중한 순간이 따뜻한 9:16 이야기로 이어지는 모습을 확인해 보세요.", sampleLabel: "HARU와 LUNA의 비 오는 저녁 My Pet Story 영상 샘플", sampleLink: "My Pet Story 자세히 보기", support: "궁금한 점이 있나요?", supportDesc: "결제, 다운로드 및 사용 방법은 스토어 지원 페이지에서 확인할 수 있습니다.", supportLink: "스토어 고객 지원", service: "맞춤 영상 제작 의뢰",
  } : {
    eyebrow: "FOURFEETZ", title: "FourFeetz Store", subtitle: "Resources for pet owners, businesses and creators", description: "Explore English digital products, video localization, catalog design and custom PDF or Excel forms.",
    heroFeatures: ["Pet care records", "Business forms", "Creator resources", "Custom video & document services"], guideSection: "Free PDF starter guides", guideIntro: "Free beginner resources for learning the basic AI pet-video workflow.",
    koBadge: "한국어판", enBadge: "English Version", koGuide: "AI 반려동물 영상 제작 입문 가이드 (PDF)", enGuide: "AI Pet Video Starter Guide (PDF)", koDescription: "A Korean introduction to planning, prompt writing, AI video generation and editing.", enDescription: "A beginner-friendly English guide to story planning, prompt writing, AI video generation and editing.",
    guideFeatures: ["PDF guide", "Prompt examples", "Step-by-step workflow", "Checklists & tips"], locked: "Download free PDF", lockedNote: "The free beginner guide is available for immediate download.", packs: "Shop by category", packsIntro: "Check the English file contents, price and availability on each product page.", details: "View product",
    starterKicker: "Single-scene Starter", creatorKicker: "Multi-shot Creator", starterFeatures: ["3 general prompts", "Setup guide", "Practical examples", "Troubleshooting tips"], creatorFeatures: ["20 shot prompts", "8 repair prompts", "4 five-shot storyboards", "Production worksheets"],
    sample: "See a My Pet Story film", sampleDesc: "Meet HARU and LUNA in a quiet rainy-evening story. This finished FourFeetz sample shows how a precious moment can become a warm 9:16 vertical film.", sampleLabel: "My Pet Story rainy-evening video featuring HARU and LUNA", sampleLink: "Explore My Pet Story", support: "Have a question?", supportDesc: "Visit Store Support for payments, downloads and usage.", supportLink: "Store support", service: "Request a custom video",
  };

  const heroIcons = [Lightbulb, PenLine, Play, Sparkles];
  const guideIcons = [FileText, Play, Settings, ListChecks];
  const guideEditions = ko
    ? [{ badge: copy.koBadge, title: copy.koGuide, description: copy.koDescription, lang: "KO" }]
    : [{ badge: copy.enBadge, title: copy.enGuide, description: copy.enDescription, lang: "EN" }];

  return <main className="overflow-hidden bg-[#fbf7f0] text-[#0c2259]">
    <section className="border-b border-[#eadfce] bg-[linear-gradient(145deg,#fffaf4,#f2e8dc)]">
      <div className="mx-auto grid max-w-7xl overflow-hidden sm:min-h-[340px] sm:grid-cols-[1.08fr_0.92fr] lg:min-h-[320px] lg:px-8">
        <div className="flex items-center px-6 py-10 sm:px-8 sm:py-8 lg:px-0 lg:pr-12"><div className="max-w-2xl">
          <p className="text-xs font-black tracking-[0.24em] text-[#313f91] sm:text-sm">{copy.eyebrow}</p><h1 className="mt-2 text-5xl font-black leading-none tracking-[-0.05em] text-[#0b2769] sm:text-5xl lg:text-6xl">{copy.title}</h1><p className="mt-4 break-keep text-lg font-extrabold text-[#132e75] sm:text-xl">{copy.subtitle}</p><p className="mt-3 max-w-xl break-keep text-sm font-medium leading-6 text-[#445b8d] sm:text-base">{copy.description}</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap">{copy.heroFeatures.map((feature, index) => { const Icon = heroIcons[index]; return <li key={feature} className="flex break-keep items-center gap-2 text-xs font-extrabold text-[#233c74] sm:text-sm"><span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#dcd9ff] bg-white/90 text-[#704cff] shadow-sm"><Icon size={17} strokeWidth={2.4} /></span>{feature}</li>; })}</ul>
        </div></div>
        <div className="relative min-h-[230px] overflow-hidden rounded-[32px] sm:min-h-full"><Image src="/images/store/digital-guides-hero.png" alt={ko ? "밝은 정원에 함께 있는 FourFeetz 반려동물 친구들" : "FourFeetz companion animals together in a bright garden"} fill priority sizes="(min-width: 640px) 46vw, 100vw" className="object-cover object-[69%_center]" /><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(242,232,220,0.24),transparent_28%)]" /></div>
      </div>
    </section>
    <nav className="mx-auto mt-6 flex max-w-7xl flex-wrap justify-center gap-3 px-5" aria-label={ko ? "상품 분류 바로가기" : "Browse categories"}>{storeCategories.map(category => <a key={category.id} href={"#category-"+category.id} className={outlineButton}>{category.label[language]}</a>)}<Link href={prefix + "/store/pet-picks"} className={outlineButton}>{ko ? "추천 반려동물 용품" : "Recommended Pet Supplies"}<ArrowRight size={16}/></Link></nav>

    <section className="relative px-5 py-20 sm:px-6 lg:px-8"><div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,#f2e8dc_0,transparent_68%)]" /><div className="relative mx-auto max-w-7xl">
      <div className="text-center"><p className="text-sm font-black uppercase tracking-[0.24em] text-[#7656ee]">Starter PDF</p><h2 className="mt-3 break-keep text-4xl font-black tracking-[-0.035em] sm:text-5xl">{copy.guideSection}</h2><p className="mx-auto mt-4 max-w-2xl break-keep leading-7 text-[#60709a]">{copy.guideIntro}</p></div>
      <div className="mt-10">{guideEditions.map(edition => <article key={edition.lang} className="overflow-hidden rounded-[28px] border border-white bg-white shadow-[0_24px_70px_rgba(58,74,135,0.13)]"><div className="grid md:min-h-[280px] md:grid-cols-[0.38fr_0.62fr]">
        <div className="relative min-h-52 overflow-hidden bg-[#f5efe4] md:min-h-full"><Image src="/images/insights/production/character-consistency-family.png" alt={edition.title} fill sizes="(min-width: 1280px) 486px, (min-width: 768px) 38vw, 100vw" className="object-cover object-center" /><div className="absolute inset-x-5 bottom-4 rounded-2xl bg-[#0c2259]/88 px-5 py-3 text-center text-white shadow-xl backdrop-blur-sm"><p className="text-[9px] font-black tracking-[0.2em]">FOURFEETZ</p><p className="mt-1 text-base font-black leading-tight">{edition.lang === "KO" ? "AI 반려동물 영상 제작 입문 가이드" : "AI Pet Video Starter Guide"}</p></div></div>
        <div className="flex flex-col justify-center p-6 sm:p-8"><span className="w-fit rounded-full bg-[#e8e2ff] px-3 py-1.5 text-xs font-black text-[#6244dc]">{edition.badge}</span><h3 className="mt-3 break-keep text-2xl font-black leading-tight tracking-[-0.025em] sm:text-3xl">{edition.title}</h3><p className="mt-3 max-w-2xl break-keep text-sm leading-6 text-[#65749a] sm:text-base">{edition.description}</p><div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">{edition.lang === "KO" ? <FreeGuideDownload language="ko" href={`/api/store/free-download/${freeProduct.slug}`} className="inline-flex min-h-11 max-w-md flex-1 items-center justify-center gap-2 rounded-xl bg-[#6751dc] px-5 font-extrabold text-white transition hover:bg-[#513ac1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6751dc] focus-visible:ring-offset-2"><Download size={18} />{ko ? "무료 PDF 다운로드" : "Download Korean PDF"}</FreeGuideDownload> : <FreeGuideDownload language="en" href={`/api/store/free-download/${freeProduct.slug}?lang=en`} className="inline-flex min-h-11 max-w-md flex-1 items-center justify-center gap-2 rounded-xl bg-[#6751dc] px-5 font-extrabold text-white transition hover:bg-[#513ac1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6751dc] focus-visible:ring-offset-2"><Download size={18} />{ko ? "영문 PDF 다운로드" : "Download free PDF"}</FreeGuideDownload>}</div><div className="mt-3 flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-medium text-[#8b96b0]">{edition.lang === "KO" ? (ko ? "한국어 무료 입문 가이드를 바로 다운로드할 수 있습니다." : "The Korean beginner guide is available now.") : (ko ? "영문 무료 입문 가이드를 바로 다운로드할 수 있습니다." : "The English beginner guide is available now.")}</p><Link href={`${prefix}/store/${freeProduct.slug}#practice`} className="text-sm font-black text-[#6244dc] underline-offset-4 hover:underline">{ko ? "무료 제작 실습 보기 →" : "Try the free practice →"}</Link></div></div>
      </div><ul className="grid grid-cols-2 border-t border-[#edf0fa] bg-[#fbfcff] sm:grid-cols-4">{copy.guideFeatures.map((feature, index) => { const Icon = guideIcons[index]; return <li key={feature} className="flex min-h-16 items-center justify-center gap-2 border-[#edf0fa] px-4 py-2 text-xs font-bold text-[#43547e] sm:border-r"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f0edff] text-[#704cff]"><Icon size={17} /></span>{feature}</li>; })}</ul></article>)}</div>
    </div></section>

    <section id="products" className="border-y border-[#eadfce] bg-[#fffdf8] px-5 py-20 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><div className="text-center"><p className="text-sm font-black uppercase tracking-[0.24em] text-[#c5642e]">Creator Store</p><h2 className="mt-3 text-4xl font-black tracking-[-0.035em] sm:text-5xl">{copy.packs}</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-[#60709a]">{copy.packsIntro}</p></div>
      <nav className="mt-8 flex flex-wrap justify-center gap-3" aria-label={ko ? "상품 분류" : "Product categories"}>{storeCategories.map(category => <a key={category.id} href={"#category-"+category.id} className={outlineButton}>{category.label[language]}</a>)}<Link href={prefix + "/store/pet-picks"} className={outlineButton}>{ko ? "추천 반려동물 용품" : "Recommended Pet Supplies"}<ArrowRight size={16}/></Link></nav>
      {storeCategories.map(category => <div id={"category-"+category.id} key={category.id} className="scroll-mt-32 mt-12"><h3 className="text-3xl font-black">{category.label[language]}</h3><div className="mt-5 grid gap-7 lg:grid-cols-2">{storeProducts.filter(product=>product.category===category.id && product.kind!=="free-download").map(product=><article key={product.slug} className="group overflow-hidden rounded-[30px] border border-[#e2e7f3] bg-white shadow-lg"><div className="relative aspect-[16/10] overflow-hidden bg-[#fffdf8]"><Image src={productImage(product,language)} alt={product.name[language]} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-contain p-3"/></div><div className="p-7"><span className="mb-3 inline-block rounded-full bg-[#4e62c9] px-4 py-2 text-sm font-black text-white">{product.level[language]}</span><div className="flex flex-wrap items-center justify-between gap-4"><span className="rounded-full bg-[#f7e9df] px-4 py-2 text-xs font-black text-[#a4441d]">{statusLabel(product,language)}</span><span className="text-2xl font-black">{formatProductPrice(product,language)}</span></div><h4 className="mt-5 text-3xl font-black">{product.name[language]}</h4><p className="mt-4 leading-7 text-[#65749a]">{product.shortDescription[language]}</p><ul className="mt-5 grid gap-3">{product.includedFiles.map(feature=><li key={feature[language]} className="flex items-center gap-2 text-sm font-bold"><Check size={14}/>{feature[language]}</li>)}</ul><Link href={`${prefix}/store/${product.slug}`} className={outlineButton+" mt-7"}>{copy.details}<ArrowRight size={18}/></Link></div></article>)}{category.id === "custom" && <CustomServiceCards language={language}/>}</div></div>)}
    </div></section>

    <section className="px-5 py-20 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_380px] lg:gap-16"><div><span className="grid size-14 place-items-center rounded-2xl bg-[#e9e4ff] text-[#6846ea]"><Play size={25} fill="currentColor" /></span><h2 className="mt-5 text-4xl font-black tracking-[-0.035em]">{copy.sample}</h2><p className="mt-5 max-w-2xl leading-8 text-[#60709a]">{copy.sampleDesc}</p><Link href={`${prefix}/services/personal-pet-video`} className={`${outlineButton} mt-7`}>{copy.sampleLink}<ArrowRight size={18} /></Link></div><div className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[28px] bg-black shadow-[0_22px_60px_rgba(32,44,89,0.2)]"><video controls playsInline preload="metadata" poster="/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp" aria-label={copy.sampleLabel} className="aspect-[9/16] h-auto w-full object-contain"><source src="/videos/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2.mp4" type="video/mp4" />{ko ? "브라우저에서 MP4 영상을 재생할 수 없습니다." : "Your browser does not support MP4 video."}</video></div></div></section>

    <section className="bg-[linear-gradient(135deg,#172d72,#6948df)] px-6 py-16 text-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center"><div><BookOpenText size={32} className="text-[#cfc5ff]" /><h2 className="mt-4 text-4xl font-black">{copy.support}</h2><p className="mt-4 max-w-2xl text-[#dce3ff]">{copy.supportDesc}</p></div><div className="flex flex-wrap gap-3"><Link href={`${prefix}/store/support`} className="inline-flex min-h-12 items-center rounded-full bg-white px-7 py-3 font-black text-[#5137c8]">{copy.supportLink}</Link><Link href={`${prefix}/refund-policy`} className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-7 py-3 font-black">{ko ? "환불정책" : "Refund policy"}</Link><Link href={`${prefix}/services#contact`} className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-7 py-3 font-black">{copy.service}</Link></div></div></section>
  </main>;
}
