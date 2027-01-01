import ProductionInsightArticle from "@/components/ProductionInsightArticle";
import { createPairedEditionMetadata, englishRestoredEditions } from "@/lib/pairedInsightEditions";
const article = englishRestoredEditions["ai-video-editing-checklist"];
export const metadata = createPairedEditionMetadata(article, "en");
export default function Page() { return <ProductionInsightArticle article={article} />; }
