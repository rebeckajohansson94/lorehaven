import { useRef, useState } from "react";
import type { Subgenre } from "@/lib/subgenres";
import type { Book } from "@/types/book";

// shuffles a copy of the books to give the user a different order, without changing the original array stored in the cache.
function shuffleBooks(books: Book[]): Book[] {
  return [...books].sort(() => Math.random() - 0.5);
}

export function useSearch() {
  const [searchText, setSearchText] = useState("");
  const [selectedSubgenre, setSelectedSubgenre] = useState<Subgenre | null>(
    null,
  );
  const [results, setResults] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // stores already fetched subgenre results while the page is open. useRef keeps the data between renders without causing extra renders.
  const subgenreCache = useRef<Record<string, Book[]>>({});

  // handles a text search by sending the user's search text to Lorehaven's search api route and storing the returned books.
  async function searchByText(text: string) {
    setIsLoading(true);
    setError(null);
    setSelectedSubgenre(null);

    try {
      // creates the search parameter used in the request url.
      const params = new URLSearchParams({
        search: text.trim(),
      });

      // calls the server-side route that handles the Hardcover search.
      const res = await fetch(`/api/search?${params}`);

      if (!res.ok) {
        throw new Error("Search failed");
      }

      // converts the json response into books and stores them as results.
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

  // handles subgenre browsing and first checks if the books have already been fetched before making another api request.
  async function selectSubgenre(subgenre: Subgenre) {
    setError(null);
    setSearchText("");
    setSelectedSubgenre(subgenre);

    // looks for previously fetched books using the subgenre label as the key.
    const cachedBooks = subgenreCache.current[subgenre.label];

    if (cachedBooks) {
      // reuses and shuffles the cached books instead of calling the api again.
      setIsLoading(false);
      setResults(shuffleBooks(cachedBooks));
      return;
    }

    setIsLoading(true);

    try {
      // sends the selected subgenre label to the subgenre api route.
      const params = new URLSearchParams({
        label: subgenre.label,
      });

      const res = await fetch(`/api/subgenre?${params}`);

      if (!res.ok) {
        throw new Error("Subgenre search failed");
      }

      const books: Book[] = await res.json();

      // saves the fetched books in the cache so the same subgenre, can be reused without another api request during this session.
      subgenreCache.current[subgenre.label] = books;

      setResults(books);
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

  // resets the search and removes the visible results and selected subgenre. the subgenre cache is kept so already fetched books can still be reused.
  function clearResults() {
    setSearchText("");
    setSelectedSubgenre(null);
    setResults([]);
    setError(null);
  }

  return {
    searchText,
    setSearchText,
    selectedSubgenre,
    results,
    isLoading,
    error,
    searchByText,
    selectSubgenre,
    clearResults,
  };
}
