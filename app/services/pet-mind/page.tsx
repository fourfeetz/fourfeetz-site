import { englishLanguageAlternates } from "@/lib/localization";
import Gallery from "@/components/PetMindGallery";
import { episodes } from "@/lib/petMind";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Pet Mind | Understanding Dogs & Cats",
  description:
    "Explore what dogs and cats might be telling us through head tilts, slow blinks and other everyday gestures.",
  alternates: englishLanguageAlternates("/services/pet-mind"),
  openGraph: {
    title: "Pet Mind | Understanding Dogs & Cats",
    description:
      "Explore what dogs and cats might be telling us through head tilts, slow blinks and other everyday gestures.",
    url: "/services/pet-mind",
    images: ["/pet-mind/en5.webp"],
  },
};
export default async function Page() {
  const items = (await episodes())
    .filter((e) => e.published)
    .map((e) => ({ id: e.id, animal: e.animal, ...e.en }));
  return <Gallery lang="en" items={items} />;
}
