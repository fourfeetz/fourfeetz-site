import { listPublicPosts } from "@/lib/blog/repository";
import { getKoreanInsightArticles } from "@/lib/insights";
import { localizeInsightArticle } from "@/lib/insightLocalization";

export const dynamic = "force-dynamic";
const base = "https://fourfeetz.com";
const escapeXml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export async function GET() {
  const articles = getKoreanInsightArticles().map(article => {
    const ko = localizeInsightArticle(article, "ko");
    return { slug: article.slug, title: ko.title, description: ko.description, date: article.publishedAt };
  });
  const posts = (await listPublicPosts()).map(p => ({
    slug: p.slug, title: p.title, description: p.summary, date: p.publishedAt,
  }));
  const items = Array.from(new Map([...articles, ...posts].map(i => [i.slug, i])).values())
    .sort((a,b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .slice(0,30).map(i => {
      const url = base + "/ko/insights/" + encodeURIComponent(i.slug);
      const time = Date.parse(i.date ?? "");
      return `<item><title>${escapeXml(i.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeXml(i.description)}</description>${Number.isFinite(time) ? "<pubDate>" + new Date(time).toUTCString() + "</pubDate>" : ""}</item>`;
    });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>FourFeetz 인사이트</title><link>${base}/ko/insights</link>
<atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml"/>
<description>반려동물 영상 제작 사례와 AI 영상 편집 가이드</description><language>ko</language>
${items.join("\n")}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, s-maxage=900" } });
}
