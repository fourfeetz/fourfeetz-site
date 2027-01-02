import { shorts } from "@/data/shorts";
import { petLifeSections, petLifeGuide } from "@/lib/pet-life/sections";
import { films } from "@/lib/films";
import { musicTracks } from "@/lib/music";
import { indexableCharacterDetails } from "@/lib/characterDetails";
import { resourceDetails } from "@/lib/resourceDetails";
import { practicalResources } from "@/lib/practicalResources";
import { koreanResourceTitles, koreanShortTitles } from "@/lib/koreanContent";
import { getKoreanInsightArticles, getPublishedInsightArticles } from "@/lib/insights";
import { isKoreanInsightRedirect } from "@/lib/koreanInsightAvailability";
import { localizeInsightArticle } from "@/lib/insightLocalization";
import { listPublicPosts } from "@/lib/blog/repository";
import { episodes } from "@/lib/petMind";
import { notes } from "@/lib/petMindNotes";

type Entry = [string, string];

export default async function ContentDirectory({ lang }: { lang: "ko" | "en" }) {
  const ko = lang === "ko";
  const prefix = ko ? "/ko" : "";
  const [stories, posts] = await Promise.all([episodes(), ko ? listPublicPosts() : Promise.resolve([])]);
  const guides = ko ? getKoreanInsightArticles() : getPublishedInsightArticles();
  const sections: [string, Entry[]][] = [
    [ko ? "멍냥마음" : "Pet Mind", stories.filter(e => e.published && notes[e.id - 1]).map(e =>
      ["/services/pet-mind/ep" + e.id, notes[e.id - 1][lang][0]])],
    [ko ? "반려생활 정보" : "Pet Life", [
      ["/pet-life", ko ? "반려생활 정보센터" : "Pet Life Center"],
      ...[...petLifeSections,petLifeGuide].map((section): Entry=>["/pet-life/"+section.slug,ko?section.ko:section.en]),
    ]],
    [ko ? "영상 제작과 서비스" : "Video services", [
      ["/services", ko ? "제작 서비스 안내" : "All services"],
      ["/services/personal-pet-video", ko ? "반려동물 영상" : "Personal pet videos"],
      ["/services/pet-memorial-video", ko ? "추모 영상" : "Memorial videos"],
      ["/services/pet-celebration-video", ko ? "기념일 영상" : "Celebration videos"],
      ["/services/pet-mind", ko ? "멍냥마음 전체 보기" : "All Pet Mind episodes"],
      ["/services/pet-mv", ko ? "멍냥뮤비" : "Pet music videos"],
      ...(ko ? [["/services/pet-products", "반려동물 용품 홍보"], ["/services/veterinary", "동물병원 홍보"], ["/services/pet-video", "반려동물 업체 영상"]] as Entry[] : [])
    ]],
    [ko ? "캐릭터" : "Characters", indexableCharacterDetails.map(c => ["/characters/" + c.slug, c.name])],
    [ko ? "단편과 휴식 영상" : "Films and relaxation", films.map(f => [(ko ? "/films/" : "/works/") + f.slug, ko ? f.koreanTitle ?? f.title : f.title])],
    [ko ? "쇼츠" : "Shorts", shorts.filter(s => !s.koreanOnly || (ko && s.slug === "cat-memorial-video")).map(s => ["/shorts/" + s.slug, ko ? koreanShortTitles[s.slug] ?? s.title : s.title])],
    [ko ? "음악" : "Music", musicTracks.filter(t => t.publishStatus !== "draft" && (ko || !t.koreanOnly)).map(t => ["/music/" + t.slug, ko ? t.koreanTitle ?? t.title : t.title])],
    [ko ? "무료 도구" : "Tools", [
      ["/tools/aspect-ratio-calculator", ko ? "화면 비율 계산기" : "Aspect ratio calculator"],
      ["/tools/video-file-size-calculator", ko ? "영상 용량 계산기" : "Video file size calculator"],
      ["/tools/ai-video-cost-calculator", ko ? "AI 영상 비용 계산기" : "AI video cost calculator"],
      ["/tools/pet-pad-cost-calculator", ko ? "배변패드 비용 계산기" : "Pet pad cost calculator"]
    ]],
    [ko ? "제작 자료" : "Resources", [
      ...resourceDetails.map((r): Entry => ["/resources/" + r.slug, ko ? koreanResourceTitles[r.slug] ?? r.title : r.title]),
      ...practicalResources.map((r): Entry => ["/resources/" + r.slug, r[lang].title])
    ]],
    [ko ? "인사이트" : "Insights", [
      ...guides.map((a): Entry => ["/insights/" + a.slug, ko && !a.href.startsWith("/ko/") ? localizeInsightArticle(a, "ko").title : a.title]),
      ...posts.filter(a => !isKoreanInsightRedirect(a.slug)).map((a): Entry => ["/insights/" + a.slug, a.title])
    ]]
  ];
  return (
    <main className="mx-auto max-w-7xl px-6 py-14 text-[#332319]">
      <h1 className="text-4xl font-black">{ko ? "콘텐츠 전체 보기" : "Content directory"}</h1>
      <nav className="my-8 flex flex-wrap gap-3" aria-label={ko ? "분류 바로가기" : "Jump to category"}>
        {sections.map(([label, items], i) => items.length > 0 && <a key={label} href={"#group-" + i} className="rounded-full bg-[#f6ede2] px-4 py-2 font-bold hover:underline">{label}</a>)}
      </nav>
      {sections.map(([label, items], i) => items.length > 0 && (
        <section key={label} id={"group-" + i} className="scroll-mt-28 border-t border-[#e6d8c8] py-8">
          <h2 className="mb-4 text-2xl font-bold">{label}</h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from(new Map(items)).map(([path, title]) => (
              <li key={path}><a className="block py-1 text-[#704e35] underline underline-offset-4 hover:text-black" href={prefix + path}>{title}</a></li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
