import { useRef, useState } from "react";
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

  // stores already fetched subgenre results while the page is open. useRef keeps the data between renders without causing extra renders.
  const subgenreCache = useRef<Record<string, Book[]>>({});

  // handles a text search by sending the user's search text to Lorehaven's search API route and storing the returned books.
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

  // handles subgenre browsing and first checks if the books have already been fetched before making another API request.
  async function selectSubgenre(subgenre: Subgenre) {
    setError(null);
    setSearchText("");
    setSelectedSubgenre(subgenre);
    // starts from the first page again when a new subgenre is selected.
    setVisibleCount(booksPerPage);

    // looks for previously fetched books using the subgenre label as the key.
    const cachedBooks = subgenreCache.current[subgenre.label];

    if (cachedBooks) {
      // reuses the cached books instead of calling the API again. the books keep the same shuffled order while the page is open.
      setIsLoading(false);
      setResults(cachedBooks);
      return;
    }

    setIsLoading(true);

    try {
      // sends the selected subgenre label to the subgenre API route.
      const params = new URLSearchParams({
        label: subgenre.label,
      });

      const res = await fetch(`/api/subgenre?${params}`);

      if (!res.ok) {
        throw new Error("Subgenre search failed");
      }

      const books: Book[] = await res.json();

      // shuffles the fetched books once so the most popular books are not always displayed in exactly the same order.
      const shuffledBooks = [...books].sort(() => Math.random() - 0.5);

      // saves the shuffled books in the cache. if the same subgenre is selected again, the cached order is reused instead of shuffling again or making another API request.
      subgenreCache.current[subgenre.label] = shuffledBooks;

      setResults(shuffledBooks);
    } catch (err) {
      console.error(err);

      setError(
        "Something went wrong while browsing this subgenre. Please try again.",
      );

      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  // shows 10 more books when the user clicks "load more".
  function loadMore() {
    setVisibleCount((prev) => prev + booksPerPage);
  }

  // resets the search and removes the visible results and selected subgenre. the subgenre cache is kept so already fetched books can still be reused.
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
