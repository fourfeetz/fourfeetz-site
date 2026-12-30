import SearchFocusedInsightPage from "@/components/SearchFocusedInsightPage";
import { createSearchFocusedInsightMetadata } from "@/lib/searchFocusedInsights";

export const metadata = createSearchFocusedInsightMetadata("pet-memorial-photo-album-or-video", "en");
export default function Page() { return <SearchFocusedInsightPage slug="pet-memorial-photo-album-or-video" language="en" />; }
