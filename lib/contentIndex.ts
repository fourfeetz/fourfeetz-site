import { petLifeSections, petLifeGuide } from "@/lib/pet-life/sections";
import { creatorTools } from "@/lib/creator-tools/content";
import { shorts } from "@/data/shorts";
import { indexableCharacterDetails } from "@/lib/characterDetails";
import { films } from "@/lib/films";
import { insightArticles } from "@/lib/insights";
import { musicTracks } from "@/lib/music";
import { resourceDetails } from "@/lib/resourceDetails";
import { practicalResources } from "@/lib/practicalResources";

export type ContentType = "Films" | "Shorts" | "Characters" | "Insights" | "Resources" | "Music";

export type SiteContentItem = {
  title: string;
  description: string;
  titleKo?: string;
  descriptionKo?: string;
  href: string;
  type: ContentType;
  category: string;
  characters?: string[];
  tools?: string[];
  keywords?: string[];
  searchable?: boolean;
  detail?: boolean;
};

const filmContent: SiteContentItem[] = films.map((film) => ({
  title: film.title,
  description: film.description,
  href: `/works/${film.slug}`,
  type: "Films",
  category: film.category,
  characters: [film.character],
  tools: film.tools,
  keywords: ["film", film.duration, ...film.productionNotes.map((note) => `${note.label} ${note.value}`)],
  searchable: true,
  detail: true,
}));

const shortContent: SiteContentItem[] = shorts.filter((short) => !short.koreanOnly).map((short) => ({
  title: short.title,
  description: short.description,
  href: `/shorts/${short.slug}`,
  type: "Shorts",
  category: short.category,
  characters: short.characters ?? ["HARU"],
  tools: short.tools,
  keywords: [short.duration, "short film", "vertical video"],
  searchable: true,
  detail: false,
}));

const characterContent: SiteContentItem[] = indexableCharacterDetails.map((character) => ({
  title: character.name,
  description: `${character.species} — ${character.tagline}`,
  href: `/characters/${character.slug}`,
  type: "Characters",
  category: "Original Character",
  characters: [character.name],
  keywords: [character.species, ...character.personality],
  searchable: true,
  detail: true,
}));

const insightContent: SiteContentItem[] = insightArticles.map((article) => ({
  title: article.title,
  description: article.description,
  href: article.href,
  type: "Insights",
  category: article.category,
  characters: article.characters,
  tools: article.tools,
  keywords: article.keywords,
  searchable: true,
  detail: true,
}));

const resourceContent: SiteContentItem[] = [
  ...resourceDetails.map((resource) => ({
    title: resource.title,
    description: resource.description,
    href: `/resources/${resource.slug}`,
    type: "Resources" as const,
    category: resource.category,
    characters: resource.slug.includes("character") ? ["HARU"] : undefined,
    tools: resource.slug.includes("music") ? ["Suno"] : ["ChatGPT"],
    searchable: true,
    detail: true,
  })),
  ...practicalResources.map((resource) => ({
    title: resource.en.title,
    description: resource.en.description,
    href: `/resources/${resource.slug}`,
    type: "Resources" as const,
    category: resource.en.category,
    tools: ["AI Video Planning"],
    keywords: [
      ...resource.keywords,
      resource.ko.title,
      resource.ko.category,
      ...resource.ko.fields.map((field) => field.label),
    ],
    searchable: true,
    detail: true,
  })),
];

const musicContent: SiteContentItem[] = musicTracks.filter((track) => !track.koreanOnly).map((track) => ({
  title: track.title,
  description: track.description,
  href: `/music/${track.slug}`,
  type: "Music",
  category: track.category,
  characters: track.character ? [track.character] : undefined,
  tools: ["Suno"],
  searchable: false,
  detail: true,
}));

const creatorToolContent: SiteContentItem[] = creatorTools.map(tool => ({
  title: tool.en.title, description: tool.en.description, href: `/tools/${tool.slug}`, type: "Resources",
  category: "Free Creator Tools", keywords: [tool.ko.title, tool.ko.description, "calculator", "계산기", "무료"], searchable: true, detail: false,
}));

const petLifeContent: SiteContentItem[] = [
  {title:petLifeGuide.en,description:"Personalized free planning for facilities, expenses, benefits and life-stage needs.",titleKo:petLifeGuide.ko,descriptionKo:"지역·반려동물 종류·생애 단계·필요에 맞는 시설·비용·지원사업·체크리스트 연결",href:"/pet-life/guide",type:"Resources" as const,category:"Pet Life",keywords:["반려생활","맞춤 안내","반려동물","양육비"],searchable:true,detail:false},
  ...petLifeSections.map(section => ({title:section.en,description:section.enDesc,titleKo:section.ko,descriptionKo:section.koDesc,href:"/pet-life/"+section.slug,type:"Resources" as const,category:"Pet Life",keywords:[section.ko,section.koDesc,section.tagKo,section.detailKo,"반려생활","반려동물"],searchable:true,detail:false})),
  {title:"Pet Life Center",description:"Official pet benefits, local service prices and life-stage preparation.",titleKo:"반려생활 정보센터",descriptionKo:"공식 지원사업, 지역별 서비스 요금, 반려동물 생애 준비",href:"/pet-life",type:"Resources",category:"Pet Life",keywords:["반려생활","정보센터","반려동물"],searchable:true,detail:false},
  {title:"Dog Training Pad Cost Calculator",description:"Compare pad unit and purchase costs",titleKo:"배변패드 장당 비용 비교 계산기",descriptionKo:"배변패드 가격, 배송비, 한 달 사용 비용 비교",href:"/tools/pet-pad-cost-calculator",type:"Resources",category:"Pet Life",keywords:["배변패드","비용","계산기"],searchable:true,detail:false},
];

export const siteContent: SiteContentItem[] = [
  ...petLifeContent,
  ...creatorToolContent,
  ...filmContent,
  ...shortContent,
  ...characterContent,
  ...insightContent,
  ...resourceContent,
  ...musicContent,
];
export const searchableContent = siteContent.filter((item) => item.searchable);

function overlap(left: string[] = [], right: string[] = []) {
  const rightSet = new Set(right.map((value) => value.toLowerCase()));
  return left.filter((value) => rightSet.has(value.toLowerCase())).length;
}

export function getRelatedContent(pathname: string, limit = 4) {
  const current = siteContent.find((item) => item.detail && item.href === pathname);
  if (!current) return [];

  return siteContent
    .filter((item) => item.detail && item.href !== current.href)
    .map((item) => ({
      item,
      score:
        overlap(current.characters, item.characters) * 8 +
        (current.category === item.category ? 5 : 0) +
        overlap(current.tools, item.tools) * 2 +
        (current.type === item.type ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, limit)
    .map(({ item }) => item);
}
