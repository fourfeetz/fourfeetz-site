import PetMusicVideos from "@/components/PetMusicVideos";
import { languageAlternates } from "@/lib/localization";

const title = "멍냥뮤비 | FourFeetz Music Videos";
const description = "노래 한 곡에 담은 강아지와 고양이의 이야기. 첫 번째 뮤직비디오 〈겨울나기〉를 만나보세요.";

export const metadata = {
  title,
  description,
  alternates: languageAlternates("/services/pet-mv"),
  openGraph: { title, description, url: "/ko/services/pet-mv", images: ["/pet-mv/wintering.webp"] },
};

export default function Page() {
  return <PetMusicVideos lang="ko" />;
}
