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

  // handles a text search by sending the users search text to Lorehavens search API route and storing the returned books.
  async function searchByText(text: string) {
    setIsLoading(true);
    setError(null);
    setSelectedSubgenre(null);
    // starts from the first page again for every new search.
    setVisibleCount(booksPerPage);

    try {
      // creates the search parameter used in the request URL.
      const params = new URLSearchParams({
        search: text.trim(),
      });

      // calls the server-side route that handles the Hardcover search.
      const res = await fetch(`/api/search?${params}`);

      if (!res.ok) {
        throw new Error("Search failed");
      }

      // converts the JSON response into books and stores them as results.
      const books: Book[] = await res.json();
      setResults(books);
    } catch (err) {
      console.error(err);

      setError("Something went wrong while searching. Please try again.");
      setResults([]);
    } finally {
      // stops the loading state whether the request succeeds or fails.
      setIsLoading(false);
    }
  }

  // handles subgenre browsing by fetching the most-read books in the selected subgenre.
  async function selectSubgenre(subgenre: Subgenre) {
    setIsLoading(true);
    setError(null);
    setSearchText("");
    setSelectedSubgenre(subgenre);
    // starts from the first page again when a new subgenre is selected.
    setVisibleCount(booksPerPage);

    try {
      // sends the selected subgenre label to the subgenre API route.
      const params = new URLSearchParams({
        label: subgenre.label,
      });

      const res = await fetch(`/api/subgenre?${params}`);

      if (!res.ok) {
        throw new Error("Subgenre search failed");
      }

      // the books are already sorted by Hardcover, with the most-read books first.
      const books: Book[] = await res.json();
      setResults(books);
    } catch (err) {
      console.error(err);

      setError(
        "Something went wrong while browsing this subgenre. Please try again.",
      );

      setResults([]);
    } finally {
      // stops the loading state whether the request succeeds or fails.
      setIsLoading(false);
    }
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
