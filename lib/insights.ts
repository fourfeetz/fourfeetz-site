import { howHaruInsight } from "@/lib/howHaruInsight";
import type { InsightGroup } from "@/lib/insightGroups";
import { classifyInsight, isAnalysisContentType, type InsightContentType } from "@/lib/insightClassification";
import { magicLightInsight } from "@/lib/magicLightInsight";
import { newProductionGuides } from "@/lib/newProductionGuides";
import { productionInsights, type ProductionInsight } from "@/lib/productionInsights";
import { searchFocusedInsights } from "@/lib/searchFocusedInsights";
import { isPublishedContent, sortByPublishedAt, type PublishStatus } from "@/lib/publishing";
import { toolNewsInsights } from "@/lib/toolNewsInsights";
import { isKoreanInsightRedirect } from "@/lib/koreanInsightAvailability";
import { koreanMemorialInsights } from "@/lib/koreanMemorialInsights";
import { englishRestoredEditions } from "@/lib/pairedInsightEditions";

export type InsightArticle = {
  slug: string;
  group: InsightGroup;
  contentType: InsightContentType;
  hasPublishedWork: boolean;
  category: string;
  title: string;
  description: string;
  readTime: string;
  href: string;
  image: string;
  imageAlt?: Partial<Record<"en" | "ko", string>>;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  tags: string[];
  keywords: string[];
  tools?: string[];
  characters?: string[];
  publishedAt?: string;
  updatedAt?: string;
  featured?: boolean;
  publishStatus?: PublishStatus;
  listed?: boolean;
};

function fromProductionInsight(
  article: ProductionInsight & { heroFit?: "cover" | "contain"; heroPosition?: string },
  imageAlt?: InsightArticle["imageAlt"],
): InsightArticle {
  return {
    slug: article.slug,
    group: "guides",
    contentType: classifyInsight(article.slug, "guides"),
    hasPublishedWork: classifyInsight(article.slug, "guides") === "production-record",
    category: article.category,
    title: article.shortTitle,
    description: article.description,
    readTime: article.readTime,
    href: `/insights/${article.slug}`,
    image: article.hero,
    imageAlt: imageAlt ?? (article.heroAlt ? { en: article.heroAlt } : undefined),
    imageFit: article.heroFit,
    imagePosition: article.heroPosition,
    tags: article.tags,
    keywords: article.keywords,
    tools: article.tools,
    characters: article.characters,
    publishedAt: article.published,
    updatedAt: article.updated,
    featured: article.slug === "how-haru-was-created",
    publishStatus: "published",
  };
}

export const insightArticles: InsightArticle[] = [
  ...Object.values(toolNewsInsights).map((article) => ({
    slug: article.slug,
    group: "news" as const,
    contentType: classifyInsight(article.slug, "news"),
    hasPublishedWork: false,
    category: article.category,
    title: article.shortTitle,
    description: article.description,
    readTime: article.readTime,
    href: `/insights/${article.slug}`,
    image: article.hero,
    tags: article.tags,
    keywords: article.keywords,
    tools: article.tools,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    publishStatus: "published" as const,
  })),
  fromProductionInsight(magicLightInsight),
  fromProductionInsight(howHaruInsight),
  ...Object.values(englishRestoredEditions).map((article) => fromProductionInsight(article)),
  ...Object.values(newProductionGuides).map((article) =>
    fromProductionInsight(article.en, { en: article.en.heroAlt, ko: article.ko.heroAlt }),
  ),
  ...Object.values(searchFocusedInsights).map((article) =>
    fromProductionInsight(article.en, { en: article.en.heroAlt, ko: article.ko.heroAlt }),
  ),
  ...Object.values(productionInsights).map((article) => fromProductionInsight(article)),
  {
    slug: "kling-vs-veo",
    group: "guides",
    contentType: "studio-analysis",
    hasPublishedWork: false,
    category: "Tools",
    title: "Kling vs Veo",
    description: "A scene-by-scene planning comparison focused on motion realism, prompt control, continuity and production speed.",
    readTime: "12 min read",
    href: "/insights/kling-vs-veo",
    image: "/images/insights/kling-vs-veo.png",
    tags: ["Tools", "AI Video"],
    keywords: ["Kling", "Veo", "comparison"],
    tools: ["Kling AI", "Veo"],
    publishStatus: "published",
  },
  {
    slug: "runway-gen-4-review",
    group: "guides",
    contentType: "studio-analysis",
    hasPublishedWork: false,
    category: "AI Video",
    title: "Runway Gen-4 Review",
    description: "A practical review of image consistency, motion quality, camera control, and production workflow.",
    readTime: "6 min read",
    href: "/insights/runway-gen45-review",
    image: "/images/insights/runway/09_og-image.png",
    tags: ["AI Video", "Tools", "Filmmaking"],
    keywords: ["Runway", "Gen-4", "character consistency", "camera control"],
    tools: ["Runway"],
    publishStatus: "published",
    listed: false,
  },
  {
    slug: "veo3-complete-review",
    group: "guides",
    contentType: "studio-analysis",
    hasPublishedWork: false,
    category: "AI Video",
    title: "Veo 3 Complete Review",
    description: "A production-focused review of image quality, motion, prompts, and camera control.",
    readTime: "",
    href: "/insights/veo3-complete-review",
    image: "/images/insights/veo3-complete-review.png",
    tags: ["AI Video", "Tools", "Filmmaking"],
    keywords: ["Veo 3", "motion", "camera control", "review"],
    tools: ["Veo"],
    publishStatus: "published",
    listed: false,
  },
];

export function getPublishedInsightArticles(now = new Date()) {
  return sortByPublishedAt(insightArticles.filter((article) => article.listed !== false && isPublishedContent(article, now)));
}

export function getProductionRecordInsights(now = new Date()) {
  return getPublishedInsightArticles(now).filter((article) => article.contentType === "production-record");
}

export function getPublishedInsightsByGroup(group: InsightGroup, now = new Date()) {
  return getPublishedInsightArticles(now).filter((article) =>
    group === "guides" ? article.contentType === "production-guide" : isAnalysisContentType(article.contentType),
  );
}

export function getKoreanInsightArticles(now = new Date()) {
  const koreanOnlyArticles = Object.values(koreanMemorialInsights).map((article): InsightArticle => ({
    slug: article.slug,
    group: "guides",
    contentType: "production-guide",
    hasPublishedWork: false,
    category: article.category,
    title: article.shortTitle,
    description: article.description,
    readTime: article.readTime,
    href: `/ko/insights/${article.slug}`,
    image: article.hero,
    imageAlt: article.heroAlt ? { ko: article.heroAlt } : undefined,
    imageFit: article.heroFit,
    imagePosition: article.heroPosition,
    tags: article.tags,
    keywords: article.keywords,
    tools: article.tools,
    characters: article.characters,
    publishedAt: article.published,
    updatedAt: article.updated,
    publishStatus: "published",
  }));

  return sortByPublishedAt([
    ...getPublishedInsightArticles(now).filter((article) => !isKoreanInsightRedirect(article.slug) && !(article.slug in englishRestoredEditions)),
    ...koreanOnlyArticles,
  ]);
}

export function getKoreanInsightsByGroup(group: InsightGroup, now = new Date()) {
  return getKoreanInsightArticles(now).filter((article) =>
    group === "guides" ? article.contentType === "production-guide" : isAnalysisContentType(article.contentType),
  );
}

export function hasKoreanInsightGroupContent(group: InsightGroup, now = new Date()) {
  return getKoreanInsightsByGroup(group, now).length > 0;
}
