import type { Metadata } from "next";
import StoreLandingPage from "@/components/store/StoreLandingPage";
import { englishLanguageAlternates } from "@/lib/localization";

const title = "Pet Care, Business & Creator Digital Store | FourFeetz";
const description = "Browse pet care records, pet-business operations resources, AI video prompt packs, free guides, custom photo albums, Korean video localization, English catalog design and fillable PDF or Excel consultations.";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: englishLanguageAlternates("/store", "/ko/store"),
  openGraph: { type: "website", siteName: "FourFeetz Studios", title, description, url: "/store", images: [{ url: "/images/store/digital-guides-hero.png", alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/store/digital-guides-hero.png"] },
};

export default function Page() { return <StoreLandingPage language="en" />; }
