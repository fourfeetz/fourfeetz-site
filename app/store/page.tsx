import type { Metadata } from "next";
import StoreLandingPage from "@/components/store/StoreLandingPage";
import { englishLanguageAlternates } from "@/lib/localization";

const title = "AI Pet Video Prompts & Free PDF Guide | FourFeetz";
const description = "Turn a dog or cat photo into an AI video. Start with a free PDF guide, then compare three starter prompts with the Creator Pack’s four five-shot projects.";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: englishLanguageAlternates("/store", "/ko/store"),
  openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: "/store", images: [{ url: "/images/store/digital-guides-hero.png", alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/store/digital-guides-hero.png"] },
};

export default function Page() { return <StoreLandingPage language="en" />; }
