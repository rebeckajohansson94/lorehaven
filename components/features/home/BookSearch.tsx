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
        results={search.visibleResults}
        hasMore={search.hasMore}
        onLoadMore={search.loadMore}
        onClearResults={search.clearResults}
      />
    </>
  );
}
