import { languageAlternates } from "@/lib/localization";
import Gallery from "@/components/PetMindGallery";
import { episodes } from "@/lib/petMind";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "멍냥마음 | 반려동물 마음 번역소",
  description: "강아지와 고양이의 몸짓에 담긴 마음을 짧은 이야기로 만나보세요.",
  alternates: languageAlternates("/services/pet-mind"),
  openGraph: {
    title: "멍냥마음 | 반려동물 마음 번역소",
    description:
      "강아지와 고양이의 몸짓에 담긴 마음을 짧은 이야기로 만나보세요.",
    url: "/ko/services/pet-mind",
    images: ["/pet-mind/ko5.webp"],
  },
};
export default async function Page() {
  const items = (await episodes())
    .filter((e) => e.published)
    .map((e) => ({ id: e.id, animal: e.animal, ...e.ko }));
  return <Gallery lang="ko" items={items} />;
}
