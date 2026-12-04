"use client";

import { useSearch } from "@/hooks/useSearch";
import SearchSection from "./SearchSection";
import SearchResults from "./SearchResults";

export default function BookSearch() {
  const search = useSearch();

  return (
    <>
      <SearchSection {...search} />
      <SearchResults
        heading={
          search.selectedSubgenre
            ? `Most-read in ${search.selectedSubgenre.name}`
            : "Search results"
        }
        results={search.visibleResults}
        isLoading={search.isLoading}
        error={search.error}
        hasMore={search.hasMore}
        onLoadMore={search.loadMore}
        onClearResults={search.clearResults}
      />
    </>
  );
}
