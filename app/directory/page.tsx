import ContentDirectory from "@/components/ContentDirectory";
import { englishLanguageAlternates } from "@/lib/localization";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Content directory",
  description: "Explore FourFeetz films, Pet Mind episodes, characters, music, tools and production guides by topic.",
  alternates: englishLanguageAlternates("/directory", "/ko/directory"),
};

export default function Page() {
  return <ContentDirectory lang="en" />;
}
