import ProductionInsightArticle from "@/components/ProductionInsightArticle";
import {
  createNewProductionGuideMetadata,
  newProductionGuides,
} from "@/lib/newProductionGuides";

const slug = "extend-ai-video-scenes-google-flow";

export const metadata = {
  ...createNewProductionGuideMetadata(slug, "en"),
  title: { absolute: "How to Extend a Video in Google Flow Without a Jump Cut | FourFeetz" },
  description: "Learn how to end your first clip on a stable frame, prompt the next movement with Extend, and decide when to use a separate shot instead.",
};

export default function Page() {
  return <ProductionInsightArticle article={newProductionGuides[slug].en} />;
}
