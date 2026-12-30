export type InsightGroup = "guides" | "news";
export type InsightLanguage = "en" | "ko";

export const insightGroups = {
  guides: {
    en: {
      label: "Practical & Production Guides",
      badge: "Guide",
      title: "Pet Care, Business & AI Video Guides | FourFeetz",
      description: "Practical pet care and business resources, memorial planning, plus AI animation planning, continuity, editing and publishing guides.",
    },
    ko: {
      label: "실용·제작 가이드",
      badge: "가이드",
      title: "반려동물 돌봄·업체 운영·AI 영상 제작 가이드 | FourFeetz",
      description: "돌봄 인계, 업체 운영과 추모 기록을 위한 실용 자료 및 FourFeetz의 AI 영상 기획·편집·제작 방법을 확인하세요.",
    },
  },
  news: {
    en: {
      label: "Studio Analysis / Tool Updates",
      badge: "Studio Analysis",
      title: "Studio Analysis & AI Tool Updates | FourFeetz",
      description: "Production-focused reviews and tool updates that separate documented studio use, confirmed announcements, and questions that still require testing.",
    },
    ko: {
      label: "스튜디오 분석 / 도구 업데이트",
      badge: "스튜디오 분석",
      title: "스튜디오 분석과 AI 도구 업데이트 | FourFeetz",
      description: "기록된 실제 사용, 확인된 외부 발표와 앞으로 테스트할 질문을 구분해 제작 관점에서 분석합니다.",
    },
  },
} as const;

export function isInsightGroup(value: string): value is InsightGroup {
  return value === "guides" || value === "news";
}
