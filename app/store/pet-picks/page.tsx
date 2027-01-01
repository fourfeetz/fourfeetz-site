import type { Metadata } from "next";
import PetPicksPage from "@/components/store/PetPicksPage";
import { englishLanguageAlternates } from "@/lib/localization";

export const metadata: Metadata = {
  title: { absolute: "Recommended Pet Supplies and Buying Guide | FourFeetz" },
  description: "Explore pet supplies for walks, daily care, play and rest, with practical buying checks and retailer links.",
  alternates: englishLanguageAlternates("/store/pet-picks", "/ko/store/pet-picks"),
};
export default function Page() { return <PetPicksPage language="en" />; }
