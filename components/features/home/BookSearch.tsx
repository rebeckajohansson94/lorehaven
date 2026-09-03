"use client";

import { useState } from "react";
import { useSearch } from "@/hooks/useSearch";
import SearchSection from "./SearchSection";
import SearchResults from "./SearchResults";

export default function BookSearch() {
  // gets all search state and functions from the search hook.
  const search = useSearch();

  // controls how many books are currently visible.
  const [visibleCount, setVisibleCount] = useState(10);

  // shows only the number of books allowed by visibleCount.
  const visibleResults = search.results.slice(0, visibleCount);

  // shows 10 more books when the user clicks "load more".
  function loadMore() {
    setVisibleCount((prev) => prev + 10);
  }

  // clears the search results and resets visibleCount back to the initial value.
  function clearResults() {
    search.clearResults();
    setVisibleCount(10);
  }

  return (
    <>
      <SearchSection {...search} />
      <SearchResults
        results={visibleResults}
        hasMore={visibleCount < search.results.length}
        onLoadMore={loadMore}
        onClearResults={clearResults}
      />
    </>
  );
}
