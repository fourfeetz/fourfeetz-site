import SearchFocusedInsightPage from "@/components/SearchFocusedInsightPage";
import { createSearchFocusedInsightMetadata } from "@/lib/searchFocusedInsights";

export const metadata = createSearchFocusedInsightMetadata("pet-sitter-checklist-care-log", "en");
export default function Page() { return <SearchFocusedInsightPage slug="pet-sitter-checklist-care-log" language="en" />; }
