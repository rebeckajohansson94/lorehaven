"use client";

import { useSearch } from "@/hooks/useSearch";
import SearchSection from "./SearchSection";
import SearchResults from "./SearchResults";

export default function BookSearch() {
  // gets all search state and functions from the search hook.
  const search = useSearch();

  return (
    <>
      <SearchSection {...search} />
      <SearchResults
        heading={
          search.selectedSubgenre
            ? `Most-read in ${search.selectedSubgenre.label}`
            : "Search results"
        }
        results={search.visibleResults}
        hasMore={search.hasMore}
        onLoadMore={search.loadMore}
        onClearResults={search.clearResults}
      />
    </>
  );
}
