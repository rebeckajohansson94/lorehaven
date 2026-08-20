import { useState } from "react";
import { getFantasyBooks } from "@/services/api";
import type { Trope } from "@/lib/tropeKeywords";
import type { Book } from "@/types/book";

export function useSearch() {
  const [searchText, setSearchText] = useState("");
  const [selectedTropes, setSelectedTropes] = useState<Trope[]>([]);
  const [results, setResults] = useState<Book[]>([]);
  const [desiredCount, setDesiredCount] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // searches for books using the current search text and selected tropes. the requested count can be increased when loading more results.
  async function search(count = desiredCount) {
    setIsLoading(true);
    setError(null);

    try {
      const books = await getFantasyBooks(count, searchText, selectedTropes);
      setResults(books);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while searching. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  // increases the requested number of books by 10 and performs the search again with the new amount.
  function loadMore() {
    const newCount = desiredCount + 10;
    setDesiredCount(newCount);
    search(newCount);
  }

  // resets the search state back to its initial values.
  function clearResults() {
    setSearchText("");
    setSelectedTropes([]);
    setResults([]);
    setDesiredCount(10);
    setError(null);
  }

  return {
    searchText,
    setSearchText,
    selectedTropes,
    setSelectedTropes,
    results,
    isLoading,
    error,
    search,
    loadMore,
    clearResults,
  };
}
