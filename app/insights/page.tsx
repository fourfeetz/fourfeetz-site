import type { Metadata } from "next";
import InsightsHub from "@/components/InsightsHub";
import { englishLanguageAlternates } from "@/lib/localization";

export const metadata: Metadata = {
  title: { absolute: "Pet Care, Business & AI Video Insights | FourFeetz" },
  description: "Practical pet care and business templates, pet memorial guides, published FourFeetz production notes, AI video guides and tool analysis.",
  alternates: englishLanguageAlternates("/insights", "/ko/insights"),
  openGraph: { title: "Pet Care, Business & AI Video Insights | FourFeetz", description: "Practical pet care and business templates, pet memorial guides, published FourFeetz production notes, AI video guides and tool analysis.", url: "https://fourfeetz.com/insights", images: ["/images/insights-hero-v2.png"] },
  twitter: { card: "summary_large_image", title: "Pet Care, Business & AI Video Insights | FourFeetz", description: "Practical pet care and business templates, pet memorial guides, published FourFeetz production notes and AI video guides.", images: ["/images/insights-hero-v2.png"] },
};

export default function Page() {
  return <InsightsHub language="en" />;
}
