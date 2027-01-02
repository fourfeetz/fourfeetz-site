import { petLifePaths } from "@/lib/pet-life/sections";
import { regionalVetPaths } from "@/lib/pet-life/regionalVets";
import { episodes } from "@/lib/petMind";
import { notes } from "@/lib/petMindNotes";
import { mediaUrl } from "@/lib/videoStructuredData";
import { koreanShortTitles, koreanShortDescriptions, koreanFilmDescriptions } from "@/lib/koreanContent";
import { toolSlugs } from "@/lib/creator-tools/calculations";
import type { MetadataRoute } from "next";
import { shorts } from "@/data/shorts";
import { films } from "@/lib/films";
import { musicTracks } from "@/lib/music";
import { indexableCharacterDetails } from "@/lib/characterDetails";
import { getPublishedInsightArticles, hasKoreanInsightGroupContent } from "@/lib/insights";
import { resourceDetails } from "@/lib/resourceDetails";
import { practicalResources } from "@/lib/practicalResources";
import { petServiceSlugs } from "@/lib/petBusinessServices";
import { isKoreanInsightRedirect } from "@/lib/koreanInsightAvailability";
import { NEWS_PUBLIC } from "@/lib/news-visibility";
import { getNewsArticles } from "@/lib/news";
import { loadEnglishNewsTranslations } from "@/lib/news-english";
import { koreanMemorialInsights } from "@/lib/koreanMemorialInsights";
import { storeProductSlugs } from "@/lib/store";
import { customServiceSlugs } from "@/lib/customStoreServices";
import { listPublicPosts } from "@/lib/blog/repository";
const allPetLifePaths = [...petLifePaths, ...regionalVetPaths];
const baseUrl="https://fourfeetz.com";
const routes=["/en",...allPetLifePaths,"/directory","/about","/characters",...indexableCharacterDetails.map(c=>`/characters/${c.slug}`),"/contact","/editorial-policy","/videos","/insights","/insights/guides","/insights/news","/news","/music","/privacy","/refund-policy","/resources","/services","/services/personal-pet-video","/services/pet-memorial-video","/services/pet-celebration-video","/services/pet-mind","/services/pet-mv","/store","/store/pet-picks","/store/support",...[...storeProductSlugs,...customServiceSlugs].map(slug=>`/store/${slug}`),"/terms","/tools","/tools/pet-pad-cost-calculator","/tools/pet-monthly-budget-calculator","/tools/pet-food-price-calculator",...toolSlugs.map(slug=>`/tools/${slug}`),...resourceDetails.map(r=>`/resources/${r.slug}`),...practicalResources.map(r=>`/resources/${r.slug}`)];
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const publishedInsights=getPublishedInsightArticles();
 const newsArticles=NEWS_PUBLIC?getNewsArticles():[];
 const englishNews=loadEnglishNewsTranslations(newsArticles);
 const pairedPaths=new Map<string,string>([["/en","/ko"],...allPetLifePaths.map(p=>[p,`/ko${p}`] as const),["/directory","/ko/directory"],["/contact","/ko/contact"],["/editorial-policy","/ko/editorial-policy"],["/privacy","/ko/privacy"],["/refund-policy","/ko/refund-policy"],["/terms","/ko/terms"],["/services","/ko/services"],["/services/personal-pet-video","/ko/services/personal-pet-video"],["/services/pet-memorial-video","/ko/services/pet-memorial-video"],["/services/pet-celebration-video","/ko/services/pet-celebration-video"],["/services/pet-mind","/ko/services/pet-mind"],["/services/pet-mv","/ko/services/pet-mv"],["/store","/ko/store"],["/store/pet-picks","/ko/store/pet-picks"],["/store/support","/ko/store/support"],...[...storeProductSlugs,...customServiceSlugs].map(slug=>[`/store/${slug}`,`/ko/store/${slug}`] as const),["/about","/ko/about"],["/videos","/ko/videos"],["/characters","/ko/characters"],["/music","/ko/music"],["/insights","/ko/insights"],["/news","/ko/news"],["/insights/guides","/ko/insights/guides"],...(hasKoreanInsightGroupContent("news")?[["/insights/news","/ko/insights/news"]] as const:[]),["/resources","/ko/resources"],["/tools","/ko/tools"],["/tools/pet-pad-cost-calculator","/ko/tools/pet-pad-cost-calculator"],["/tools/pet-monthly-budget-calculator","/ko/tools/pet-monthly-budget-calculator"],["/tools/pet-food-price-calculator","/ko/tools/pet-food-price-calculator"],...toolSlugs.map(slug=>[`/tools/${slug}`,`/ko/tools/${slug}`] as const),...films.map(i=>[`/works/${i.slug}`,`/ko/films/${i.slug}`] as const),...shorts.filter(i=>!i.koreanOnly).map(i=>[`/shorts/${i.slug}`,`/ko/shorts/${i.slug}`] as const),...indexableCharacterDetails.map(i=>[`/characters/${i.slug}`,`/ko/characters/${i.slug}`] as const),...musicTracks.filter(i=>!i.koreanOnly).map(i=>[`/music/${i.slug}`,`/ko/music/${i.slug}`] as const),...publishedInsights.filter(i=>!isKoreanInsightRedirect(i.slug)).map(i=>[i.href,`/ko/insights/${i.slug}`] as const),...resourceDetails.map(i=>[`/resources/${i.slug}`,`/ko/resources/${i.slug}`] as const),...practicalResources.map(i=>[`/resources/${i.slug}`,`/ko/resources/${i.slug}`] as const)]);
 const al=(en:string,ko:string)=>({en:`${baseUrl}${en}`,ko:`${baseUrl}${ko}`,"x-default":`${baseUrl}${ko}`});
 const staticPages=routes.map(route=>({url:`${baseUrl}${route}`,changeFrequency:route==="/en"?("weekly" as const):("monthly" as const),priority:route==="/en"?0.9:route.split("/").filter(Boolean).length===1?0.8:0.7,...(pairedPaths.has(route)?{alternates:{languages:al(route,pairedPaths.get(route)!)}}:{})}));
 const insightPages=publishedInsights.map(a=>({url:`${baseUrl}${a.href}`,lastModified:a.updatedAt??a.publishedAt,changeFrequency:"monthly" as const,priority:0.8,...(!isKoreanInsightRedirect(a.slug)?{alternates:{languages:al(a.href,`/ko/insights/${a.slug}`)}}:{})}));
 const musicPages=musicTracks.filter(t=>!t.koreanOnly).map(t=>({url:`${baseUrl}/music/${t.slug}`,changeFrequency:"monthly" as const,priority:0.7,alternates:{languages:al(`/music/${t.slug}`,`/ko/music/${t.slug}`)}}));
 const koreanOnlyMusicPages=musicTracks.filter(t=>t.koreanOnly).map(t=>({url:`${baseUrl}/ko/music/${t.slug}`,lastModified:t.updatedAt??t.publishedAt,changeFrequency:"monthly" as const,priority:0.7}));
 const videoText=(value:string)=>value.replace(/&(?!(?:#\d+|#x[\dA-Fa-f]+|amp|lt|gt|quot|apos);)/g,"&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;");
 const video=(title:string,thumbnail:string,description:string,content:string,publicationDate:string)=>[{title:videoText(title),thumbnail_loc:`${baseUrl}${thumbnail}`,description:videoText(description),content_loc:mediaUrl(content),publication_date:publicationDate}];
 const filmPages=films.map(f=>({url:`${baseUrl}/works/${f.slug}`,lastModified:f.updatedAt??f.publishedAt,changeFrequency:"monthly" as const,priority:0.7,alternates:{languages:al(`/works/${f.slug}`,`/ko/films/${f.slug}`)},videos:video(f.title,f.thumbnail,f.description,f.video,(f.uploadDate??f.publishedAt)!)}));
 const shortPages=shorts.filter(s=>!s.koreanOnly).map(s=>({url:`${baseUrl}/shorts/${s.slug}`,lastModified:s.updatedAt??s.publishedAt,changeFrequency:"monthly" as const,priority:0.7,alternates:{languages:al(`/shorts/${s.slug}`,`/ko/shorts/${s.slug}`)},...(s.poster?{videos:video(s.title,s.poster,s.description,s.video,(s.uploadDate??s.publishedAt)!)}:{})}));
 const localizedVideos = new Map<string, ReturnType<typeof video>>();
 for (const s of shorts) {
   const published = s.uploadDate ?? s.publishedAt;
   if (!s.koreanOnly && s.poster && published) {
     localizedVideos.set("/ko/shorts/" + s.slug, video(koreanShortTitles[s.slug] ?? s.title, s.poster, koreanShortDescriptions[s.slug] ?? s.description, s.video, published));
   }
 }
 for (const film of films) {
   const published = film.uploadDate ?? film.publishedAt;
   if (published) localizedVideos.set("/ko/films/" + film.slug, video(film.title, film.thumbnail, koreanFilmDescriptions[film.slug] ?? film.description, film.video, published));
 }
 const koreanPages=[...new Set(pairedPaths.values())].map(k=>{const e=[...pairedPaths.entries()].find(([,v])=>v===k)?.[0]??"";const i=k.startsWith("/ko/insights/")?publishedInsights.find(x=>`/ko/insights/${x.slug}`===k):undefined;return{url:`${baseUrl}${k}`,videos:localizedVideos.get(k),...(i?.updatedAt||i?.publishedAt?{lastModified:i.updatedAt??i.publishedAt}:{}),changeFrequency:k==="/ko"?("weekly" as const):("monthly" as const),priority:k==="/ko"?1:k.startsWith("/ko/insights/")?0.8:k.split("/").filter(Boolean).length===2?0.8:0.7,alternates:{languages:al(e,k)}}});
 const koreanOnlyServicePages=petServiceSlugs.filter(slug=>slug!=="personal-pet-video").map(slug=>({url:`${baseUrl}/ko/services/${slug}`,lastModified:"2026-08-17",changeFrequency:"monthly" as const,priority:slug==="pet-video"?0.8:0.7}));
 const catMemorialPage={url:`${baseUrl}/ko/shorts/cat-memorial-video`,lastModified:"2026-11-03",changeFrequency:"monthly" as const,priority:0.8,images:[`${baseUrl}/images/shorts/cat-memorial/cat-in-pink-flower-field.png`,`${baseUrl}/images/shorts/cat-memorial/cat-with-guardian.png`],videos:video("고양이 추모영상 | 다시 만날 그날까지","/images/shorts/cat-memorial/cat-in-pink-flower-field.png","따뜻한 햇살과 꽃길 속에서 평화롭게 다시 만나는 순간을 담은 고양이 추모영상입니다.","/videos/shorts/cat-memorial/cat-memorial-video.mp4","2026-11-03T21:35:00+09:00")};
 const koreanOnlyInsightPages=Object.values(koreanMemorialInsights).filter(article => !pairedPaths.has(`/insights/${article.slug}`)).map(article=>({url:`${baseUrl}/ko/insights/${article.slug}`,lastModified:article.updated,changeFrequency:"monthly" as const,priority:0.8}));
 const cmsInsightPages=(await listPublicPosts()).filter(article => !isKoreanInsightRedirect(article.slug) && !pairedPaths.has(`/insights/${article.slug}`)).map(article=>({url:`${baseUrl}/ko/insights/${article.slug}`,lastModified:article.updatedAt,changeFrequency:"monthly" as const,priority:0.8}));
 const newsPages=[...newsArticles.flatMap(article=>{const alternates=englishNews.has(article.slug)?{alternates:{languages:al(`/news/${article.slug}`,`/ko/news/${article.slug}`)}}:{};return[{url:`${baseUrl}/ko/news/${article.slug}`,lastModified:article.updatedAt??article.publishedAt,changeFrequency:"weekly" as const,priority:0.7,...alternates},...(englishNews.has(article.slug)?[{url:`${baseUrl}/news/${article.slug}`,lastModified:article.updatedAt??article.publishedAt,changeFrequency:"weekly" as const,priority:0.7,...alternates}]:[])]})];
 const stories=(await episodes()).filter(e=>e.published && notes[e.id-1]).flatMap(e=>{
   const path="/services/pet-mind/ep"+e.id;
   return [path,"/ko"+path].map(p=>({url:baseUrl+p,alternates:{languages:al(path,"/ko"+path)}}));
 });
 const candidates=[...stories,...staticPages,...insightPages,...filmPages,...shortPages,...musicPages,...koreanPages,...koreanOnlyMusicPages,...koreanOnlyServicePages,catMemorialPage,...koreanOnlyInsightPages,...cmsInsightPages,...newsPages];
 const pages = Array.from(new Map(candidates.map(page => [page.url, page] as const)).values());
 return NEWS_PUBLIC ? pages : pages.filter(({ url }) => url !== `${baseUrl}/news` && url !== `${baseUrl}/ko/news`);
}
