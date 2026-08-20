import { useState } from "react";
import type { Trope } from "@/lib/tropeKeywords";
import type { Book } from "@/types/book";

export function useSearch() {
  const [searchText, setSearchText] = useState("");
  const [selectedTropes, setSelectedTropes] = useState<Trope[]>([]);
  const [results, setResults] = useState<Book[]>([]);
  const [desiredCount, setDesiredCount] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // sends the current search values to the server-side search route and stores the returned books
  async function search(count = desiredCount) {
    setIsLoading(true);
    setError(null);

    try {
      // builds the URL parameters for search text, result count and selected tropes.
      const params = new URLSearchParams({
        search: searchText,
        count: String(count), // URL params are always strings, so the number is converted
      });

      // adds each selected trope name to the URL parameters.
      selectedTropes.forEach((trope) => params.append("trope", trope.label));

      // calls Lorehaven's own server-side route instead of Google Books directly, since this hook runs client-side and must never expose the Google Books API key
      const res = await fetch(`/api/search?${params}`);

      if (!res.ok) {
        throw new Error("Search failed");
      }

      const books: Book[] = await res.json();

      setResults(books);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while searching. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  // requests 10 more books using the same search and trope filters.
  function loadMore() {
    const newCount = desiredCount + 10;

    // saves the new count for later, but also sends it directly to search(), since the saved value isn't ready to use right away
    setDesiredCount(newCount);
    search(newCount);
  }

  // clears the current search and returns the hook to its initial state.
  function clearResults() {
    setSearchText("");
    setSelectedTropes([]);
    setResults([]);
    setDesiredCount(10);
    setError(null);
  }

  // exposes only what components actually need.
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
