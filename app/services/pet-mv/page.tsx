import PetMusicVideos from "@/components/PetMusicVideos";
import { englishLanguageAlternates } from "@/lib/localization";

const title = "Pet Music Videos | FourFeetz Music Videos";
const description = "Stories of dogs and cats told through music. Watch Wintering, the first FourFeetz Music Video.";

export const metadata = {
  title,
  description,
  alternates: englishLanguageAlternates("/services/pet-mv"),
  openGraph: { title, description, url: "/services/pet-mv", images: ["/pet-mv/wintering.webp"] },
};

export default function Page() {
  return <PetMusicVideos lang="en" />;
}
