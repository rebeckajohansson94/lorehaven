"use client";

import { useEffect, useRef } from "react";
import { useSearch } from "@/hooks/useSearch";
import SearchSection from "./SearchSection";
import SearchResults from "./SearchResults";

export default function BookSearch() {
  const search = useSearch();
  const resultsRef = useRef<HTMLDivElement>(null);

  // scrolls down to the results when a search starts, so the user sees that something happens.
  useEffect(() => {
    if (search.isLoading) {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [search.isLoading]);

  return (
    <>
      <SearchSection {...search} />

      {/* scroll-mt keeps the results from hiding under the navbar. */}
      <div ref={resultsRef} className="scroll-mt-30">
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
      </div>
    </>
  );
}
