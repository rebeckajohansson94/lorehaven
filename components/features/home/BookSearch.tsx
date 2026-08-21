"use client";

import { useSearch } from "@/hooks/useSearch";
import SearchSection from "./SearchSection";
import SearchResults from "./SearchResults";

export default function BookSearch() {
  const search = useSearch();

  return (
    <>
      <SearchSection
        searchText={search.searchText}
        setSearchText={search.setSearchText}
        selectedTropes={search.selectedTropes}
        searchByText={search.searchByText}
        toggleTrope={search.toggleTrope}
      />
      <SearchResults results={search.results} />
    </>
  );
}
