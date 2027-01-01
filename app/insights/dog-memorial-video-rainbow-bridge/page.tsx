import ProductionInsightArticle from "@/components/ProductionInsightArticle";
import { createPairedEditionMetadata, englishRestoredEditions } from "@/lib/pairedInsightEditions";
const article = englishRestoredEditions["dog-memorial-video-rainbow-bridge"];
export const metadata = createPairedEditionMetadata(article, "en");
export default function Page() { return <ProductionInsightArticle article={article} />; }
