import ProductionInsightArticle from "@/components/ProductionInsightArticle";
import { createNewProductionGuideMetadata, newProductionGuides } from "@/lib/newProductionGuides";

const slug = "pet-mind-momo-english-edit";

export const metadata = createNewProductionGuideMetadata(slug, "ko");

export default function Page() {
  return <ProductionInsightArticle article={newProductionGuides[slug].ko} language="ko" />;
}
