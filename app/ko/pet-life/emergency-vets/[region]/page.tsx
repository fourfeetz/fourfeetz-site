import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RegionalVetGuide, { regionalVetMetadata } from "@/components/pet-life/RegionalVetGuide";
import { isRegionalVetSlug, regionalVetSlugs } from "@/lib/pet-life/regionalVets";

type Props = { params: Promise<{ region: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return regionalVetSlugs.map((region) => ({ region }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  if (!isRegionalVetSlug(region)) notFound();
  return regionalVetMetadata(region, "ko");
}
export default async function Page({ params }: Props) {
  const { region } = await params;
  if (!isRegionalVetSlug(region)) notFound();
  return <RegionalVetGuide region={region} language="ko" />;
}
