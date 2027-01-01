import ProductionInsightArticle from "@/components/ProductionInsightArticle";
import { createPairedEditionMetadata, koreanRestoredEditions } from "@/lib/pairedInsightEditions";
const article = koreanRestoredEditions["google-flow-complete-guide"];
export const metadata = createPairedEditionMetadata(article, "ko");
export default function Page() { return <ProductionInsightArticle article={article} language="ko" />; }
