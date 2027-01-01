import { createPairedEditionMetadata } from "@/lib/pairedInsightEditions";
import ProductionInsightArticle from "@/components/ProductionInsightArticle";
import { howHaruInsight } from "@/lib/howHaruInsight";

export const metadata = createPairedEditionMetadata(howHaruInsight, "en");

export default function Page() {
  return <ProductionInsightArticle article={howHaruInsight} />;
}
