import ContentDirectory from "@/components/ContentDirectory";
import { languageAlternates } from "@/lib/localization";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "콘텐츠 전체 보기",
  description: "멍냥마음, 캐릭터, 영상, 음악, 제작 자료와 인사이트를 주제별로 찾아보세요.",
  alternates: languageAlternates("/directory", "/ko/directory"),
};

export default function Page() {
  return <ContentDirectory lang="ko" />;
}
