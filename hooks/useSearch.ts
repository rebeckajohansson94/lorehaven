// searches books by title or author, or browses the most-read books in a subgenre.

import { useState } from "react";
import { usePagination } from "@/hooks/usePagination";
import type { Subgenre } from "@/lib/subgenres";
import type { Book } from "@/types/book";

export function useSearch() {
  const [searchText, setSearchText] = useState("");
  const [selectedSubgenre, setSelectedSubgenre] = useState<Subgenre | null>(
    null,
  );
  const [results, setResults] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // shows 10 books at a time.
  const pagination = usePagination(results, 10);

  // shared by the text search and the subgenre cards, since only the url and the error message differ.
  async function fetchBooks(url: string, errorMessage: string) {
    setIsLoading(true);
    setError(null);
    // every new search starts from the first page.
    pagination.reset();

    try {
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(errorMessage);
      }

      const books: Book[] = await res.json();
      setResults(books);
    } catch (err) {
      console.error(err);
      setError(errorMessage);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  function searchByText(text: string) {
    setSelectedSubgenre(null);

    const params = new URLSearchParams({ search: text.trim() });

    fetchBooks(
      `/api/search?${params}`,
      "Something went wrong while searching. Please try again.",
    );
  }

  function selectSubgenre(subgenre: Subgenre) {
    setSearchText("");
    setSelectedSubgenre(subgenre);

    const params = new URLSearchParams({ name: subgenre.name });

    fetchBooks(
      `/api/subgenre?${params}`,
      "Something went wrong while browsing this subgenre. Please try again.",
    );
  }

  // empties the search and the results.
  function clearResults() {
    setSearchText("");
    setSelectedSubgenre(null);
    setResults([]);
    setError(null);
    pagination.reset();
  }

  return {
    searchText,
    setSearchText,
    selectedSubgenre,
    visibleResults: pagination.visibleItems,
    hasMore: pagination.hasMore,
    loadMore: pagination.loadMore,
    isLoading,
    error,
    searchByText,
    selectSubgenre,
    clearResults,
  };
}
