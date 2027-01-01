export type InsightContentType = "production-record" | "production-guide" | "studio-analysis" | "tool-update";

const productionRecordSlugs = new Set([
  "animal-character-short-publishing-checklist",
  "ai-video-editing-checklist",
  "calming-dog-music-puppy-kitten-fireplace-rain",
  "cozy-retriever-kitten-sleep-short",
  "from-first-image-to-final-short",
  "haru-luna-rainy-window-ai-pet-video",
  "haru-pori-two-character-scene",
  "haru-relaxing-videos-calm-natural",
  "how-haru-was-created",
  "magiclight-seedance-2-real-production-test",
  "oli-swimming-scene-lessons",
  "turning-short-scene-into-relaxing-video",
  "why-fourfeetz-starts-animal-shorts-first-shot",
  "pet-mind-lulu-narration",
  "pet-mind-momo-english-edit",
  "pet-mind-motion-review",
  "pet-mind-retake-budget",
  "pet-mind-sweater-retake",
  "pet-mind-five-english-shorts",
  "dog-cat-comedy-short-production-notes",
  "pet-hotel-promo-video-production-notes",
  "protoface-real-production-experience",
  "seedance-2-pet-human-reference-test",
  "ai-pet-memorial-memory-film",
  "protoface-seedance-2-real-production-test",
  "protoface-multiple-ai-video-models-workflow",
  "protoface-capcut-youtube-production-workflow",
]);

const studioAnalysisSlugs = new Set([
  "best-ai-music-tools",
  "kling-ai-complete-review",
  "kling-vs-veo",
  "runway-gen45-review",
  "runway-gen-4-review",
  "veo3-complete-review",
]);

const toolUpdateSlugs = new Set([
  "adobe-firefly-agentic-studio",
  "elevenlabs-music-v2-references",
  "luma-ray-3-2-production-control",
  "runway-dev-ai-media-platform",
]);

export function isProductionRecordSlug(slug: string) {
  return productionRecordSlugs.has(slug);
}

export function classifyInsight(slug: string, group: "guides" | "news"): InsightContentType {
  if (isProductionRecordSlug(slug)) return "production-record";
  if (studioAnalysisSlugs.has(slug)) return "studio-analysis";
  if (toolUpdateSlugs.has(slug)) return "tool-update";
  return group === "news" ? "studio-analysis" : "production-guide";
}

export function isAnalysisContentType(contentType: InsightContentType) {
  return contentType === "studio-analysis" || contentType === "tool-update";
}

export const insightContentTypeLabels = {
  "production-record": {
    en: "Production Record",
    ko: "실제 제작 기록",
  },
  "production-guide": {
    en: "Production Guide",
    ko: "제작 가이드",
  },
  "studio-analysis": {
    en: "Studio Analysis",
    ko: "스튜디오 분석",
  },
  "tool-update": {
    en: "Tool Update",
    ko: "도구 업데이트",
  },
} as const;
