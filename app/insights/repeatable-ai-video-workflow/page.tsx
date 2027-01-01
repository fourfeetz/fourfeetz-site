import { createPairedEditionMetadata } from "@/lib/pairedInsightEditions";
import ProductionInsightArticle from "@/components/ProductionInsightArticle";
import { getProductionInsight } from "@/lib/productionInsights";

const slug = "repeatable-ai-video-workflow" as const;
export const metadata = createPairedEditionMetadata(getProductionInsight(slug), "en");
export default function Page() { return <ProductionInsightArticle article={getProductionInsight(slug)} />; }
