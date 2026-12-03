import { useState } from "react";
import type { Subgenre } from "@/lib/subgenres";
import type { Book } from "@/types/book";

// how many books are shown at first, and how many more are shown on each "load more".
const booksPerPage = 10;

export function useSearch() {
  const [searchText, setSearchText] = useState("");
  const [selectedSubgenre, setSelectedSubgenre] = useState<Subgenre | null>(
    null,
  );
  const [results, setResults] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // controls how many books are currently visible.
  const [visibleCount, setVisibleCount] = useState(booksPerPage);

  // fetches books from one of Lorehaven's API routes and stores them as results. shared by the text search and the subgenre cards, since both work the same way and only the url differs.
  async function fetchBooks(url: string, errorMessage: string) {
    setIsLoading(true);
    setError(null);
    // starts from the first page again for every new search.
    setVisibleCount(booksPerPage);

    try {
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(errorMessage);
      }

      // converts the JSON response into books and stores them as results.
      const books: Book[] = await res.json();
      setResults(books);
    } catch (err) {
      console.error(err);

      setError(errorMessage);
      setResults([]);
    } finally {
      // stops the loading state whether the request succeeds or fails.
      setIsLoading(false);
    }
  }

  // searches by the title or author the user typed.
  function searchByText(text: string) {
    setSelectedSubgenre(null);

    const params = new URLSearchParams({ search: text.trim() });

    fetchBooks(
      `/api/search?${params}`,
      "Something went wrong while searching. Please try again.",
    );
  }

  // gets the most-read books in the selected subgenre.
  function selectSubgenre(subgenre: Subgenre) {
    setSearchText("");
    setSelectedSubgenre(subgenre);

    const params = new URLSearchParams({ name: subgenre.name });

    fetchBooks(
      `/api/subgenre?${params}`,
      "Something went wrong while browsing this subgenre. Please try again.",
    );
  }

  // shows 10 more books when the user clicks "load more".
  function loadMore() {
    setVisibleCount((prev) => prev + booksPerPage);
  }

  // resets the search and removes the visible results and selected subgenre.
  function clearResults() {
    setSearchText("");
    setSelectedSubgenre(null);
    setResults([]);
    setError(null);
    setVisibleCount(booksPerPage);
  }

  // shows only the number of books allowed by visibleCount. slice never returns more books than there are, so fewer than 10 is fine.
  const visibleResults = results.slice(0, visibleCount);

  // true when there are more books left to show, hides the "load more" button when all books are visible.
  const hasMore = visibleCount < results.length;

  return {
    searchText,
    setSearchText,
    selectedSubgenre,
    visibleResults,
    hasMore,
    isLoading,
    error,
    searchByText,
    selectSubgenre,
    loadMore,
    clearResults,
  };
}
