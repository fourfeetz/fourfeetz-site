import Image from "next/image";
import Link from "next/link";
import HeroIllustrationCard from "@/components/HeroIllustrationCard";
import InsightCard from "@/components/insights/InsightCard";
import InsightsFilter from "@/components/insights/InsightsFilter";
import { insightGroups, type InsightGroup, type InsightLanguage } from "@/lib/insightGroups";
import { isAnalysisContentType } from "@/lib/insightClassification";
import { localizeInsightArticles } from "@/lib/insightLocalization";
import { getKoreanInsightArticles, getPublishedInsightArticles } from "@/lib/insights";
import { getEnglishInsightPath, isKoreanInsightRedirect } from "@/lib/koreanInsightAvailability";
import { listPublicPosts } from "@/lib/blog/repository";
import { publicBlogPostToInsightArticle } from "@/lib/blog/insightAdapter";
import { sortByPublishedAt } from "@/lib/publishing";
import { featuredStoreProducts } from "@/lib/storeDiscovery";

const siteUrl = "https://fourfeetz.com";

export default async function InsightsHub({ language = "en" }: { language?: InsightLanguage }) {
  const isKorean = language === "ko";
  const publishedArticles = getPublishedInsightArticles();
  const cmsPosts = isKorean ? await listPublicPosts() : [];
  const cmsArticles = cmsPosts.map(publicBlogPostToInsightArticle);
  const visibleArticles = isKorean ? [...getKoreanInsightArticles(), ...cmsArticles] : publishedArticles;
  const articles = sortByPublishedAt(
    isKorean ? localizeInsightArticles(getKoreanInsightArticles(), language).concat(cmsArticles) : localizeInsightArticles(visibleArticles, language),
  );
  const englishOnlyArticles = isKorean
    ? publishedArticles.filter((article) => isKoreanInsightRedirect(article.slug)).slice(0, 6)
    : [];
  const hubPath = isKorean ? "/ko/insights" : "/insights";
  const intro = isKorean
    ? "반려동물 돌봄·업체 운영·추모 기록의 실용 가이드와 FourFeetz 공개 작품의 실제 제작 기록, AI 영상 제작 방법 및 도구 분석을 확인하세요."
    : "Explore practical guides for pet care, pet business operations and memorial keepsakes alongside real FourFeetz production notes, AI video guides and clearly separated tool analysis.";
  const categoryOrder: InsightGroup[] = ["guides", "news"];
  const visibleCategories = categoryOrder
    .map((group) => ({
      group,
      count: visibleArticles.filter((article) =>
        group === "news" ? isAnalysisContentType(article.contentType) : article.contentType === "production-guide",
      ).length,
    }))
    .filter(({ count }) => count > 0);
  const practicalFeatured = featuredStoreProducts.map(({guide})=>articles.find(article=>article.slug===guide)).filter((article): article is NonNullable<typeof article>=>Boolean(article));
  const protofaceFeaturedSlugs = [
    "protoface-multiple-ai-video-models-workflow",
    "protoface-capcut-youtube-production-workflow",
  ];
  const featured = articles.find((article) => article.slug === "how-haru-was-created")
    ?? articles.find(
      (article) =>
        article.contentType === "production-record" && !protofaceFeaturedSlugs.includes(article.slug),
    );
  const protofaceFeatured = protofaceFeaturedSlugs
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: isKorean ? "인사이트" : "Insights",
    description: intro,
    url: `${siteUrl}${hubPath}`,
    inLanguage: isKorean ? "ko-KR" : "en-US",
    hasPart: [
      {
        "@type": "CollectionPage",
        name: isKorean ? "실제 제작 기록" : "Real Production Notes",
        url: `${siteUrl}${hubPath}?group=records`,
      },
      ...visibleCategories.map(({ group }) => ({
        "@type": "CollectionPage",
        name: group === "news"
          ? (isKorean ? "스튜디오 분석 / 도구 업데이트" : "Studio Analysis / Tool Updates")
          : insightGroups[group][language].label,
        url: `${siteUrl}${hubPath}?group=${group}`,
      })),
    ],
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}${isKorean ? `/ko/insights/${article.slug}` : article.href}`,
        name: article.title,
      })),
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c") }}
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[0.92fr_0.88fr] md:items-center md:py-20">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#a67c52]">
            {isKorean ? "FourFeetz 크리에이터 지식 허브" : "Creator Knowledge Hub"}
          </p>
          <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight text-[#2b2119] md:text-7xl">
            {isKorean ? "인사이트" : "Insights"}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#76685d]">{intro}</p>
        </div>
        <HeroIllustrationCard
          src="/images/insights-hero-v2.png"
          alt={isKorean ? "FourFeetz AI 영상 인사이트 라이브러리" : "Editorial research tools for FourFeetz creative knowledge"}
          priority
        />
      </section>

      {practicalFeatured.length ? <section aria-labelledby="practical-insights-heading" className="border-y border-[#eadfce] bg-white px-6 py-12"><div className="mx-auto max-w-7xl"><p className="text-xs font-black uppercase tracking-[.22em] text-[#a67c52]">Practical Guides</p><h2 id="practical-insights-heading" className="mt-2 text-3xl font-black text-[#2b2119] md:text-4xl">{isKorean ? "보호자·업체를 위한 실용 가이드" : "Practical guides for pet owners and businesses"}</h2><p className="mt-3 leading-7 text-[#76685d]">{isKorean ? "돌봄 인계, 업체 운영 서식, 사진과 영상으로 간직하는 추억을 직접 정리하는 방법입니다." : "Start with care handoffs, customer records or choosing how to preserve your pet’s memories."}</p><div className="mt-6 grid gap-5 md:grid-cols-3">{practicalFeatured.map(article=><InsightCard key={article.slug} article={article} language={language}/>)}</div></div></section> : null}

      <section className="border-y border-[#eadfce] bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-[#a67c52]">
            {isKorean ? "콘텐츠 분류" : "Explore by Category"}
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <Link
              href={`${hubPath}?group=records`}
              className="rounded-[36px] border border-[#d8c3ad] bg-[#6f4e37] p-8 text-white shadow-xl shadow-[#6f4e37]/15 transition duration-200 hover:-translate-y-[3px] hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52] md:p-10"
            >
              <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white">
                {isKorean ? "실제 프로젝트 근거" : "Original project evidence"}
              </span>
              <h2 className="mt-6 text-3xl font-black md:text-4xl">{isKorean ? "실제 제작 기록" : "Real Production Notes"}</h2>
              <p className="mt-4 leading-8 text-[#f4e8da]">
                {isKorean
                  ? "공개 영상, 실제 프레임, 발생한 문제와 채택·수정·거절 판단이 함께 남아 있는 FourFeetz 프로젝트 기록입니다."
                  : "Published work, real project frames, visible problems, and the decisions to accept, revise or reject a result."}
              </p>
              <p className="mt-7 font-black">
                {isKorean
                  ? `${articles.filter((article) => article.contentType === "production-record").length}개 기록 보기 →`
                  : `Explore ${articles.filter((article) => article.contentType === "production-record").length} records →`}
              </p>
            </Link>
            {visibleCategories.map(({ group, count }, index) => {
              const content = insightGroups[group][language];
              const isAnalysis = group === "news";
              const label = isAnalysis
                ? (isKorean ? "스튜디오 분석 / 도구 업데이트" : "Studio Analysis / Tool Updates")
                : content.label;
              const description = isAnalysis
                ? (isKorean ? "실제 사용 범위와 확인된 발표를 구분하고, 미검증 기능은 다음 테스트 항목으로 남기는 FourFeetz 도구 분석입니다." : "FourFeetz tool analysis that separates documented studio use, confirmed announcements, and the production questions still requiring a test.")
                : content.description;
              return (
                <Link
                  key={group}
                  href={`${hubPath}?group=${group}`}
                  className={`rounded-[36px] border border-[#eadfce] p-8 transition duration-200 hover:-translate-y-[3px] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37] md:p-10 ${
                    index === 0 ? "bg-[#fffaf4] shadow-lg shadow-[#6f4e37]/10" : "bg-white shadow-sm"
                  }`}
                >
                  <span className="inline-flex rounded-full bg-[#6f4e37] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white">
                    {content.badge}
                  </span>
                  <h2 className="mt-6 text-3xl font-black text-[#2b2119] md:text-4xl">{label}</h2>
                  <p className="mt-4 leading-8 text-[#76685d]">{description}</p>
                  <p className="mt-7 font-black text-[#6f4e37]">
                    {isKorean ? `${count}개 글 보기 →` : `Explore ${count} articles →`}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {protofaceFeatured.length ? (
        <section className="border-b border-[#eadfce] bg-[#fffaf4] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#a67c52]">
              {isKorean ? "추천 제작 경험" : "Featured Production Experience"}
            </p>
            <h2 className="mt-3 max-w-4xl text-3xl font-black text-[#2b2119] md:text-5xl">
              {isKorean ? "Protoface 실제 제작 과정" : "Real Protoface Production Workflows"}
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[#76685d]">
              {isKorean
                ? "여러 AI 영상 모델을 선택한 과정과 생성 결과를 CapCut 편집·YouTube 게시까지 연결한 실제 제작 기록입니다."
                : "Two first-hand records covering model selection and the path from generated footage to CapCut editing and YouTube publishing."}
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {protofaceFeatured.map((article) => <InsightCard key={article.slug} article={article} language={language} />)}
            </div>
          </div>
        </section>
      ) : null}

      {featured ? (
        <section className="px-6 py-16 md:py-20">
          <Link
            href={isKorean ? `/ko/insights/${featured.slug}` : featured.href}
            className="mx-auto grid max-w-7xl gap-8 rounded-[40px] border border-[#eadfce] bg-[#fffdf8] p-8 shadow-xl shadow-[#6f4e37]/10 transition duration-200 hover:-translate-y-[3px] hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37] md:grid-cols-[minmax(0,3fr)_minmax(260px,2fr)] md:items-center md:p-10 lg:gap-10 lg:p-12"
          >
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-[#a67c52]">
                {isKorean ? "추천 실제 제작 기록" : "Featured Production Record"}
              </p>
              <h2 className="mt-4 max-w-4xl text-4xl font-black text-[#2b2119] md:text-5xl">{featured.title}</h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[#76685d]">{featured.description}</p>
              <span className="mt-8 inline-flex rounded-full bg-[#6f4e37] px-7 py-4 font-black text-white">
                {isKorean ? "글 읽기" : "Read Article"}
              </span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-[#d8c3ad] bg-[#f2e8dc] shadow-lg shadow-[#6f4e37]/10 md:h-full md:min-h-[260px] md:max-h-[320px] md:aspect-auto">
              <Image
                src={featured.image}
                alt={featured.imageAlt?.[language] ?? featured.title}
                fill
                sizes="(min-width:1280px)36vw,(min-width:768px)40vw,100vw"
                className={featured.imageFit === "contain" ? "object-contain" : "object-cover"}
                style={{ objectPosition: featured.imagePosition ?? "50% 50%" }}
              />
            </div>
          </Link>
        </section>
      ) : null}

      <section className="px-6 pb-12">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#eadfce] bg-white p-7">
          <h2 className="text-xl font-black text-[#2b2119]">{isKorean ? "제작 경험과 일반 가이드를 구분해 읽어주세요" : "How to read these records and guides"}</h2>
          <p className="mt-4 max-w-4xl leading-8 text-[#76685d]">{isKorean ? "제작 기록에서는 연결된 완성 작품과 공개 프레임을 먼저 확인해 주세요. 작업지는 그 기록을 내 프로젝트에 적용하기 위한 교육용 자료이며 원본 제작 로그가 아닙니다. 도구 분석과 업데이트는 직접 검증한 제작 경험과 구분해서 제공합니다." : "Start with the linked finished work and public frames in each production record. Worksheets are educational tools for applying a method to your own project, not original production logs. Tool analysis and updates are presented separately from first-hand production records."}</p>
          <div className="mt-5 flex flex-wrap gap-5 font-bold text-[#6f4e37]">
            <Link className="underline underline-offset-4" href={isKorean ? "/ko/about" : "/about"}>{isKorean ? "제작·운영 주체 확인" : "About the studio"}</Link>
            <Link className="underline underline-offset-4" href={isKorean ? "/ko/contact" : "/contact"}>{isKorean ? "콘텐츠 오류 정정 요청" : "Request a content correction"}</Link>
          </div>
        </div>
      </section>
      <InsightsFilter articles={articles} language={language} />
      {isKorean && englishOnlyArticles.length ? (
        <section className="border-t border-[#eadfce] bg-[#fffaf4] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-[#a67c52]">영문 제공 글</p>
            <h2 className="mt-3 text-3xl font-black text-[#2b2119] md:text-5xl">영문으로 제공되는 제작 가이드</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#76685d]">다음 글은 현재 영문 전체 본문으로 제공됩니다.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {englishOnlyArticles.map((article) => (
                <Link key={article.slug} href={getEnglishInsightPath(article.slug)} hrefLang="en" className="rounded-3xl border border-[#eadfce] bg-white p-6 shadow-sm transition hover:-translate-y-[3px] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37]">
                  <span className="inline-flex rounded-full bg-[#2b2119] px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-white">EN · 영문</span>
                  <h3 className="mt-4 text-xl font-black leading-tight text-[#2b2119]">{article.title}</h3>
                  <span className="mt-5 inline-flex font-black text-[#6f4e37]">영문 원문 읽기 →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
