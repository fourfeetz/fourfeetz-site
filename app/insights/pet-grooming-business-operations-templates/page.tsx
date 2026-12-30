import SearchFocusedInsightPage from "@/components/SearchFocusedInsightPage";
import { createSearchFocusedInsightMetadata } from "@/lib/searchFocusedInsights";

export const metadata = createSearchFocusedInsightMetadata("pet-grooming-business-operations-templates", "en");
export default function Page() { return <SearchFocusedInsightPage slug="pet-grooming-business-operations-templates" language="en" />; }
