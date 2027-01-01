import PetVideoExercise from "@/components/insights/PetVideoExercise";
import Image from "next/image";
import Link from "next/link";
import type { ProductionInsight, ProductionInsightSection } from "@/lib/productionInsights";
import { classifyInsight, isProductionRecordSlug } from "@/lib/insightClassification";
import PetVideoArticleCta from "@/components/insights/PetVideoArticleCta";

const siteUrl = "https://fourfeetz.com";
type ArticleLanguage = "en" | "ko";
type RenderableProductionInsight = ProductionInsight & {
  heroAlt?: string;
  heroCaption?: string;
  heroFit?: "cover" | "contain";
  heroPosition?: string;
};

const relatedResourceMap: Record<string, { slug: string; en: string; ko: string }[]> = {
  "ai-storyboarding-guide": [
    { slug: "ai-video-shot-list-template", en: "AI Video Shot List Template", ko: "AI 영상 샷 리스트 템플릿" },
  ],
  "extend-ai-video-scenes-google-flow": [
    { slug: "first-shot-image-review-checklist", en: "First Shot Image Review Checklist", ko: "First Shot 이미지 검토 체크리스트" },
    { slug: "ai-video-continuity-checklist", en: "AI Video Continuity Checklist", ko: "AI 영상 장면 연속성 체크리스트" },
  ],
  "image-to-video-prompts": [
    { slug: "ai-video-prompt-simplification-worksheet", en: "AI Video Prompt Simplification Worksheet", ko: "AI 영상 프롬프트 단순화 워크시트" },
  ],
  "common-ai-video-generation-failures": [
    { slug: "ai-video-error-review-sheet", en: "AI Video Error Review Sheet", ko: "AI 영상 생성 오류 검토표" },
  ],
  "create-ai-shorts-9-16-from-start": [
    { slug: "shorts-publishing-checklist", en: "Shorts Publishing Checklist", ko: "쇼츠 업로드 전 최종 점검표" },
  ],
  "seamless-loops-relaxing-ai-videos": [
    { slug: "long-form-relaxing-video-planning-sheet", en: "Long-Form Relaxing Video Planning Sheet", ko: "롱폼 힐링 영상 기획표" },
  ],
  "repeatable-ai-video-workflow": [
    { slug: "ai-video-asset-organization-guide", en: "AI Video Asset Organization Guide", ko: "AI 영상 제작 파일 정리 가이드" },
  ],
};

const videoUploadDatePattern = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(Z|([+-])(\d{2}):(\d{2}))$/;

function validateVideoUploadDate(uploadDate: string): string {
  const match = videoUploadDatePattern.exec(uploadDate);

  if (!match) {
    throw new Error(`Invalid VideoObject.uploadDate: ${uploadDate}`);
  }

  const [, year, month, day, hour, minute, second, , , offsetHour, offsetMinute] = match;
  const parts = [year, month, day, hour, minute, second].map(Number);
  const [numericYear, numericMonth, numericDay, numericHour, numericMinute, numericSecond] = parts;
  const calendarDate = new Date(Date.UTC(numericYear, numericMonth - 1, numericDay, numericHour, numericMinute, numericSecond));
  const validCalendarDate = calendarDate.getUTCFullYear() === numericYear
    && calendarDate.getUTCMonth() === numericMonth - 1
    && calendarDate.getUTCDate() === numericDay
    && calendarDate.getUTCHours() === numericHour
    && calendarDate.getUTCMinutes() === numericMinute
    && calendarDate.getUTCSeconds() === numericSecond;
  const validOffset = offsetHour === undefined
    || (Number(offsetHour) <= 14 && Number(offsetMinute) <= 59 && (offsetHour !== "14" || offsetMinute === "00"));

  if (!validCalendarDate || !validOffset || Number.isNaN(Date.parse(uploadDate))) {
    throw new Error(`Invalid VideoObject.uploadDate: ${uploadDate}`);
  }

  return uploadDate;
}

const articleLabels = {
  en: {
    home: "Home", insights: "Insights", guides: "Production Guides", analysis: "Studio Analysis",
    productionNotes: "FourFeetz production notes", fromStudio: "From the studio",
    educationalExample: "Educational example · not our proprietary master prompt",
    viewFullSize: "View full size", viewFullSizeLabel: "View full-size image",
    updated: "Updated", contents: "Table of contents", verdict: "Quick verdict",
    record: "Production Record", recordBasis: "Based on original FourFeetz project frames, test clips, and published work.",
    faqTitle: "Questions creators ask us", continue: "Continue in the HARU world",
    allGuides: "All Production Guides →", allAnalysis: "All Studio Analysis →",
  },
  ko: {
    home: "홈", insights: "인사이트", guides: "제작 가이드", analysis: "스튜디오 분석",
    productionNotes: "FourFeetz 제작 노트", fromStudio: "스튜디오 노트",
    educationalExample: "교육용 예시 · 비공개 마스터 프롬프트가 아닙니다",
    viewFullSize: "원본 크기로 보기", viewFullSizeLabel: "원본 크기 이미지 보기",
    updated: "업데이트", contents: "목차", verdict: "핵심 정리",
    record: "실제 제작 기록", recordBasis: "실제 프로젝트 프레임, 테스트 영상 및 공개된 FourFeetz 결과물을 바탕으로 작성했습니다.",
    faqTitle: "자주 묻는 질문", continue: "관련 제작 가이드",
    allGuides: "제작 가이드 전체 보기 →", allAnalysis: "스튜디오 분석 전체 보기 →",
  },
} as const;

function JsonLd({ value }: { value: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />;
}

function ProductionDiagram({ type, language }: { type: NonNullable<ProductionInsightSection["visual"]>; language: ArticleLanguage }) {
  const items = type === "consistency"
    ? ["Silhouette", "Face", "Fur", "Collar", "Scale", "Behavior"]
    : type === "camera"
      ? ["Wide · World", "Medium · Action", "Close · Feeling"]
      : type === "timeline"
        ? ["Vision", "Design", "Motion", "Edit", "Publish"]
        : ["Brief", "Reference", "Test", "Review", "Finish"];

  return (
    <figure className="my-9 rounded-[28px] border border-[#dfcfbd] bg-[#2b2119] p-6 text-white shadow-xl shadow-[#6f4e37]/10 md:p-8">
      <figcaption className="text-xs font-black uppercase tracking-[0.22em] text-[#e5bd91]">
        {language === "ko"
          ? type === "camera" ? "카메라 거리 도표" : type === "consistency" ? "캐릭터 점검 도표" : "제작 과정 도표"
          : type === "camera" ? "Camera distance diagram" : type === "consistency" ? "Character review diagram" : "Production workflow diagram"}
      </figcaption>
      <div className={`mt-6 grid gap-3 ${items.length >= 5 ? "md:grid-cols-5" : "md:grid-cols-3"}`}>
        {items.map((item, index) => (
          <div key={item} className="relative rounded-2xl border border-white/15 bg-white/10 px-4 py-5 text-center text-sm font-black uppercase tracking-[0.12em]">
            <span className="mb-2 block text-[10px] text-[#e5bd91]">0{index + 1}</span>
            {item}
            {index < items.length - 1 ? <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-[#e5bd91] md:block">→</span> : null}
          </div>
        ))}
      </div>
    </figure>
  );
}

function ArticleSection({ section, language }: { section: ProductionInsightSection; language: ArticleLanguage }) {
  const labels = articleLabels[language];
  const renderParagraph = (paragraph: string) => {
    const links = section.links?.filter(({ text }) => paragraph.includes(text)) ?? [];
    if (!links.length) return paragraph;

    const pattern = new RegExp(`(${links.map(({ text }) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
    return paragraph.split(pattern).map((part, index) => {
      const link = links.find(({ text }) => text === part);
      return link
        ? <Link key={`${part}-${index}`} href={link.href} className="font-bold text-[#6f4e37] underline decoration-[#c8a98c] underline-offset-4">{part}</Link>
        : part;
    });
  };
  return (
    <section id={section.id} className="scroll-mt-28 border-t border-[#eadfce] py-12 first:border-t-0 first:pt-0 md:py-16">
      <p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">{labels.productionNotes}</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-[#2b2119] md:text-5xl">{section.title}</h2>
      <div className="mt-7 space-y-6 text-lg leading-8 text-[#665a50]">
        {section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 72)}>{renderParagraph(paragraph)}</p>)}
      </div>
      {section.steps ? (
        <ol className="my-9 grid gap-3">
          {section.steps.map((step, index) => (
            <li key={step} className="grid grid-cols-[40px_1fr] gap-4 rounded-2xl border border-[#eadfce] bg-white p-5 text-base leading-7 text-[#665a50] shadow-sm">
              <span className="grid size-10 place-items-center rounded-full bg-[#6f4e37] text-sm font-black text-white">{index + 1}</span>
              <span className="self-center">{step}</span>
            </li>
          ))}
        </ol>
      ) : null}
      {section.bullets ? (
        <ul className="my-9 space-y-3 rounded-[28px] border border-[#eadfce] bg-white p-6 shadow-sm md:p-8">
          {section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-base leading-7 text-[#665a50]"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[#a67c52]" />{bullet}</li>)}
        </ul>
      ) : null}
      {section.note ? (
        <aside className="my-9 rounded-[28px] border border-[#d8c3ad] bg-white p-6 shadow-sm md:p-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">{labels.fromStudio}</p>
          <p className="mt-4 text-lg font-bold leading-8 text-[#2b2119]">{section.note}</p>
        </aside>
      ) : null}
      {section.prompt ? (
        <div className="my-9 rounded-[28px] border border-[#d8c3ad] bg-[#2b2119] p-6 shadow-xl md:p-8">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#e5bd91]">{labels.educationalExample}</p>
          <pre className="mt-5 overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-7 text-[#fff8ef]"><code>{section.prompt}</code></pre>
        </div>
      ) : null}
      {section.visual ? <ProductionDiagram type={section.visual} language={language} /> : null}
      {section.videos ? (
        <div className={`my-9 grid gap-5 ${section.videos.length > 1 ? "md:grid-cols-2" : ""}`}>
          {section.videos.map((video) => (
            <figure key={video.src}>
              <div className={`overflow-hidden rounded-[26px] border border-[#d8c3ad] bg-black shadow-xl shadow-[#6f4e37]/10 ${video.presentation === "portrait" ? "mx-auto max-w-md" : ""}`}>
                <video src={video.src} poster={video.poster} controls playsInline preload="metadata" aria-label={video.title} className={`${video.presentation === "portrait" ? "aspect-[9/16] object-contain" : "aspect-video object-cover"} h-auto w-full`} />
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-[#76685d]">{video.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
      {section.audio ? (
        <figure className="my-9 rounded-[26px] border border-[#d8c3ad] bg-white p-6 shadow-sm md:p-8">
          <figcaption>
            <strong className="block text-xl text-[#2b2119]">{section.audio.title}</strong>
            <span className="mt-2 block leading-7 text-[#76685d]">{section.audio.description}</span>
          </figcaption>
          <audio controls preload="metadata" className="mt-5 block w-full max-w-full" aria-label={section.audio.title}>
            <source src={section.audio.src} type="audio/mpeg" />
          </audio>
        </figure>
      ) : null}
      {section.images ? (
        <div className={`my-9 grid gap-5 ${section.images.length > 1 ? "md:grid-cols-2" : ""}`}>
          {section.images.map((image, index) => (
            <figure key={`${image.src}-${index}`} className={section.images!.length === 3 && index === 0 ? "md:col-span-2" : ""}>
              <div className={`relative w-full max-w-full overflow-hidden rounded-[26px] border border-[#eadfce] ${image.fit === "contain" ? "bg-white" : "bg-[#eadfce]"} ${image.presentation === "portrait" ? "h-[min(72vh,760px)]" : image.aspect === "video" ? "aspect-video" : image.aspect === "landscape" ? "aspect-[3/2]" : "aspect-[4/3]"}`}>
                <a href={image.src} target="_blank" rel="noreferrer" aria-label={`${labels.viewFullSizeLabel}: ${image.alt}`} className="group relative block h-full w-full">
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 760px" className={`${image.fit === "contain" ? "object-contain" : "object-cover"} ${image.presentation === "portrait" ? "" : "transition duration-300 group-hover:scale-[1.01]"}`} style={{ objectPosition: image.position ?? "50% 50%" }} />
                  <span className="absolute bottom-3 right-3 rounded-full border border-white/70 bg-[#2b2119]/85 px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-white shadow-lg backdrop-blur-sm">{labels.viewFullSize}</span>
                </a>
              </div>
              <figcaption className="mt-3 text-sm leading-6 text-[#76685d]">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
      {section.table ? (
        <div className="my-9 overflow-hidden rounded-[28px] border border-[#d8c3ad] bg-white shadow-sm">
          <h3 className="px-6 pt-6 text-xl font-black text-[#2b2119] md:px-8 md:pt-8">{section.table.title}</h3>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead className="bg-[#f2e8dc] text-[#2b2119]"><tr>{section.table.headers.map((header) => <th key={header} className="px-6 py-4 font-black">{header}</th>)}</tr></thead>
              <tbody>{section.table.rows.map((row) => <tr key={row.join("-")} className="border-t border-[#eadfce]">{row.map((cell) => <td key={cell} className="px-6 py-4 leading-6 text-[#665a50]">{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function SecondaryAffiliateCta({
  cta,
  language,
}: {
  cta: NonNullable<ProductionInsight["secondaryCta"]>;
  language: ArticleLanguage;
}) {
  return (
    <aside className="my-12 rounded-[28px] border border-[#d8c3ad] bg-[#fffaf4] p-6 shadow-sm md:p-8">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-[#a67c52]">
        {language === "ko" ? "제휴 링크 안내" : "Affiliate link"}
      </p>
      <p className="mt-4 text-lg font-bold leading-8 text-[#2b2119]">{cta.description}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={cta.href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="inline-flex min-h-12 items-center rounded-full bg-[#6f4e37] px-6 py-3 font-black text-white transition hover:bg-[#543b2c]"
        >
          {cta.label}
        </a>
        <span className="rounded-full border border-[#d8c3ad] bg-white px-4 py-3 text-sm font-black text-[#6f4e37]">
          {language === "ko" ? "쿠폰" : "Coupon"}: {cta.coupon}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#76685d]">{cta.disclosure}</p>
    </aside>
  );
}

export default function ProductionInsightArticle({
  article,
  language = "en",
}: {
  article: RenderableProductionInsight;
  language?: ArticleLanguage;
}) {
  const isKorean = language === "ko";
  const isProductionRecord = isProductionRecordSlug(article.slug);
  const contentType = classifyInsight(article.slug, "guides");
  const isStudioAnalysis = contentType === "studio-analysis";
  const labels = articleLabels[language];
  const exerciseLink = [
    { slugs: ["ai-pet-video-production-cost-guide", "pet-mind-lulu-narration", "repeatable-ai-video-workflow", "why-ai-video-production-fails"], tool: "ai-video-cost-calculator", label: isKorean ? "재생성 횟수에 따른 크레딧 비용 비교하기" : "Compare credit costs for different retry counts" },
    { slugs: ["create-ai-shorts-9-16-from-start", "reframing-16-9-guide", "ai-storyboarding-guide"], tool: "aspect-ratio-calculator", label: isKorean ? "세로로 잘랐을 때 남는 화면 계산하기" : "Calculate how much of the frame survives a vertical crop" },
    { slugs: ["animal-character-short-publishing-checklist", "pet-mind-momo-english-edit"], tool: "video-file-size-calculator", label: isKorean ? "내보내기 전 영상 용량 계산하기" : "Estimate the file size before export" },
  ].find(item => item.slugs.includes(article.slug));
  const homePath = isKorean ? "/ko" : "/en";
  const insightsPath = isKorean ? "/ko/insights" : "/insights";
  const guidesPath = `${insightsPath}?group=guides`;
  const analysisPath = `${insightsPath}?group=news`;
  const listingPath = isProductionRecord ? `${insightsPath}?group=records` : isStudioAnalysis ? analysisPath : guidesPath;
  const listingLabel = isProductionRecord ? labels.record : isStudioAnalysis ? labels.analysis : labels.guides;
  const canonical = `${siteUrl}${isKorean ? "/ko" : ""}/insights/${article.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: new URL(article.hero, siteUrl).href,
    datePublished: article.published,
    dateModified: article.updated,
    mainEntityOfPage: canonical,
    ...(article.heroAlt ? { inLanguage: isKorean ? "ko-KR" : "en-US" } : {}),
    author: { "@type": "Organization", name: "FourFeetz Studios", url: siteUrl },
    publisher: { "@type": "Organization", name: "FourFeetz Studios", url: siteUrl },
    keywords: article.keywords.join(", "),
    about: article.tags,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: labels.home, item: `${siteUrl}${homePath}` },
      { "@type": "ListItem", position: 2, name: labels.insights, item: `${siteUrl}${insightsPath}` },
      { "@type": "ListItem", position: 3, name: listingLabel, item: `${siteUrl}${listingPath}` },
      { "@type": "ListItem", position: 4, name: article.shortTitle, item: canonical },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
  const videoSchema = article.featuredVideo ? {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: article.featuredVideo.name,
    description: article.featuredVideo.description,
    thumbnailUrl: [`${siteUrl}${article.featuredVideo.thumbnailUrl}`],
    contentUrl: `${siteUrl}${article.featuredVideo.contentUrl}`,
    duration: article.featuredVideo.duration,
    uploadDate: validateVideoUploadDate(article.featuredVideo.uploadDate),
    inLanguage: isKorean ? "ko-KR" : "en-US",
    isPartOf: { "@type": "Article", "@id": canonical },
  } : undefined;
  const defaultRelated = article.related ?? [
    { label: "Related Film", title: "HARU: First Journey", href: "/works/haru-first-journey" },
    { label: "Related Shorts", title: "HARU Shorts", href: "/videos?type=shorts" },
    { label: "Related Music", title: "The Sound of HARU", href: "/music" },
    { label: "Related Character", title: "Meet HARU", href: "/characters/haru" },
  ];
  const resourceRelated = (relatedResourceMap[article.slug] ?? []).map((item) => ({
    label: isKorean ? "관련 리소스" : "Related Resource",
    title: isKorean ? item.ko : item.en,
    href: `${isKorean ? "/ko" : ""}/resources/${item.slug}`,
  }));
  const related = [...resourceRelated, ...defaultRelated].slice(0, 4);

  return (
    <main className="bg-[#fffdf8]">
      <JsonLd value={articleSchema} />
      <JsonLd value={breadcrumbSchema} />
      <JsonLd value={faqSchema} />
      {videoSchema ? <JsonLd value={videoSchema} /> : null}
      <article>
        <header className="mx-auto max-w-5xl px-6 pb-12 pt-16 md:pb-16 md:pt-24">
          <nav aria-label={isKorean ? "경로" : "Breadcrumb"} className="text-sm font-bold text-[#8a7768]"><Link href={homePath} className="hover:text-[#6f4e37]">{labels.home}</Link><span className="px-2">/</span><Link href={insightsPath} className="hover:text-[#6f4e37]">{labels.insights}</Link><span className="px-2">/</span><Link href={listingPath} className="hover:text-[#6f4e37]">{listingLabel}</Link><span className="px-2">/</span><span>{article.shortTitle}</span></nav>
          <p className="mt-10 text-xs font-black uppercase tracking-[0.28em] text-[#a67c52]">{article.eyebrow} · {article.category}</p>
          <h1 className="mt-5 text-5xl font-black leading-[1.02] tracking-[-0.045em] text-[#2b2119] md:text-7xl">{article.title}</h1>
          <p className="mt-7 max-w-4xl text-xl leading-9 text-[#665a50]">{article.description}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-black text-[#6f4e37]">
            <span className="rounded-full border border-[#d8c3ad] bg-white px-4 py-2">{article.readTime}</span>
            <span className="rounded-full border border-[#d8c3ad] bg-white px-4 py-2">{labels.updated} {article.updated}</span>
            <span className="rounded-full border border-[#d8c3ad] bg-white px-4 py-2">FourFeetz Studios</span>
          </div>
          {isProductionRecord ? (
            <div className="mt-7 rounded-[24px] border border-[#d8c3ad] bg-white p-5 shadow-sm md:flex md:items-center md:gap-6 md:p-6">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#a67c52]">{labels.record}</p>
              <div className="mt-3 md:mt-0">
                <Link href={isKorean ? "/ko/about" : "/about"} className="font-black text-[#2b2119] underline decoration-[#d8c3ad] underline-offset-4">FourFeetz Studios</Link>
                <p className="mt-2 leading-7 text-[#76685d]">{article.recordBasis ?? labels.recordBasis}</p>
              </div>
            </div>
          ) : <p className="mt-7 inline-flex rounded-full border border-[#d8c3ad] bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#6f4e37]">{listingLabel}</p>}
          <figure className={`mt-10 overflow-hidden rounded-[32px] border border-[#eadfce] shadow-2xl shadow-[#6f4e37]/10 ${article.heroFit === "contain" ? "bg-white" : "bg-[#eadfce]"}`}>
            <Image src={article.hero} alt={article.heroAlt ?? `${article.shortTitle} hero artwork featuring the HARU production world`} width={1600} height={900} priority className={`aspect-video h-auto w-full ${article.heroFit === "contain" ? "object-contain" : "object-cover"}`} style={{ objectPosition: article.heroPosition ?? "50% 50%" }} />
            {article.heroCaption ? <figcaption className="border-t border-[#eadfce] bg-white px-5 py-4 text-sm leading-6 text-[#76685d] md:px-6">{article.heroCaption}</figcaption> : null}
          </figure>
        </header>

        {article.leadVideo ? (
          <section className="mx-auto max-w-5xl px-6 pb-16">
            <p className="max-w-4xl text-lg leading-8 text-[#665a50]">{article.leadVideo.intro}</p>
            <figure className="mt-7">
              <div className={`overflow-hidden rounded-[28px] border border-[#d8c3ad] bg-black shadow-xl shadow-[#6f4e37]/10 ${article.leadVideo.presentation === "portrait" ? "mx-auto max-w-md" : ""}`}>
                <video src={article.leadVideo.src} poster={article.leadVideo.poster} controls playsInline preload="metadata" aria-label={article.leadVideo.title} className={`${article.leadVideo.presentation === "portrait" ? "aspect-[9/16] object-contain" : "aspect-video object-cover"} h-auto w-full`} />
              </div>
              <figcaption className="mt-4 text-sm leading-6 text-[#76685d]">{article.leadVideo.caption}</figcaption>
            </figure>
          </section>
        ) : null}

        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-24 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="hidden lg:block"><div className="sticky top-28 rounded-[24px] border border-[#eadfce] bg-white p-5 shadow-sm"><p className="text-xs font-black uppercase tracking-[0.2em] text-[#a67c52]">{labels.contents}</p><nav className="mt-4 grid gap-1">{article.sections.map((section) => <a key={section.id} href={`#${section.id}`} className="rounded-xl px-3 py-2 text-sm font-bold leading-5 text-[#76685d] hover:bg-[#f2e8dc] hover:text-[#2b2119]">{section.title}</a>)}<a href="#faq" className="rounded-xl px-3 py-2 text-sm font-bold text-[#76685d] hover:bg-[#f2e8dc] hover:text-[#2b2119]">FAQ</a></nav></div></aside>
          <div className="min-w-0">
            <section className="mb-12 rounded-[30px] border border-[#d8c3ad] bg-[#f2e8dc] p-7 md:p-9"><p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">{labels.verdict}</p><p className="mt-4 text-xl font-bold leading-9 text-[#2b2119] md:text-2xl">{article.verdict}</p></section>
            {article.sections.map((section, index) => (
              <div key={section.id}>
                <ArticleSection section={section} language={language} />
                {article.secondaryCta && article.secondaryCta.href !== article.serviceCta?.href && index === Math.floor(article.sections.length / 2) - 1
                  ? <SecondaryAffiliateCta cta={article.secondaryCta} language={language} />
                  : null}
              </div>
            ))}
            {exerciseLink && <Link className="my-6 block rounded-xl bg-[#f2e8dc] p-5 font-bold underline" href={`${isKorean ? "/ko" : ""}/tools/${exerciseLink.tool}`}>{exerciseLink.label} →</Link>}
            {!isKorean && <PetVideoExercise slug={article.slug} />}
            {["pet-mind-sweater-retake", "pet-mind-lulu-narration", "pet-mind-momo-english-edit", "ai-storyboarding-guide", "character-consistency-guide", "image-to-video-prompts", "common-ai-video-generation-failures"].includes(article.slug) && (
              <aside className="my-8 rounded-3xl border border-[#eadfce] bg-[#fbf7f0] p-6">
                <h2 className="text-xl font-black">{isKorean ? "직접 반려동물 AI 영상을 만들어 보세요" : "Try creating your own AI pet video"}</h2>
                <p className="mt-3 leading-7 text-[#76685d]">{isKorean ? "무료 사진 기반 실습을 먼저 따라 해보고, 여러 컷의 스토리가 필요하다면 5컷 프로젝트 4개를 담은 크리에이터 팩을 비교해 보세요." : "Start with the free photo-to-video exercise, then compare the Creator Pack with four five-shot projects if you want to build longer stories."}</p>
                <div className="mt-4 flex flex-wrap gap-4 font-bold underline underline-offset-4">
                  <Link href={`${isKorean ? "/ko" : ""}/store/free-pet-video-prompt#practice`}>{isKorean ? "무료 실습 보기" : "Try the free exercise"}</Link>
                  <Link href={`${isKorean ? "/ko" : ""}/store/pet-creator-pack`}>{isKorean ? "크리에이터 팩 보기" : "Explore the Creator Pack"}</Link>
                </div>
              </aside>
            )}
            <section id="faq" className="scroll-mt-28 border-t border-[#eadfce] py-16"><p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">FAQ</p><h2 className="mt-3 text-3xl font-black text-[#2b2119] md:text-5xl">{labels.faqTitle}</h2><div className="mt-8 space-y-3">{article.faqs.map((faq) => <details key={faq.question} className="rounded-2xl border border-[#eadfce] bg-white p-5"><summary className="cursor-pointer font-black text-[#2b2119]">{faq.question}</summary><p className="mt-4 leading-7 text-[#665a50]">{faq.answer}</p></details>)}</div></section>
          </div>
        </div>

        <section className="border-t border-[#eadfce] bg-[#f2e8dc]/65 px-6 py-16"><div className="mx-auto max-w-6xl"><div className="flex flex-wrap items-end justify-between gap-4"><p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">{labels.continue}</p><Link href={listingPath} className="font-black text-[#6f4e37]">{isProductionRecord ? `${labels.record} →` : isStudioAnalysis ? labels.allAnalysis : labels.allGuides}</Link></div><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map((item) => <Link key={item.href} href={item.href} className="rounded-[24px] border border-[#dfcfbd] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="text-xs font-black uppercase tracking-[0.16em] text-[#a67c52]">{item.label}</span><strong className="mt-3 block text-lg text-[#2b2119]">{item.title}</strong></Link>)}</div></div></section>
        {article.serviceCta ? <PetVideoArticleCta cta={article.serviceCta} language={language} /> : null}
      </article>
    </main>
  );
}
