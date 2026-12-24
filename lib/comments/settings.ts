import { getPublicPost } from "@/lib/blog/repository";
import { getLegacyCommentsEnabled } from "@/lib/comments/repository";
import { isInsightGroup } from "@/lib/insightGroups";
import { insightArticles } from "@/lib/insights";
import { isPublishedContent } from "@/lib/publishing";

export async function getQuestionSettings(path: string): Promise<{ enabled: boolean; cms: boolean } | null> {
  if (!/^\/(?:ko\/)?insights\/[a-z0-9-]+$/.test(path)) return null;
  const slug = path.split("/").pop()!;
  if (isInsightGroup(slug)) return null;
  const cms = path.startsWith("/ko/") ? await getPublicPost(slug) : null;
  if (cms) return { enabled: cms.commentsEnabled, cms: true };
  if (!insightArticles.some((article) => article.slug === slug && isPublishedContent(article, new Date()))) return null;
  return { enabled: await getLegacyCommentsEnabled(path), cms: false };
}
