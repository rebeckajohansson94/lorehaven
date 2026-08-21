import { useState } from "react";
import type { Trope } from "@/lib/tropeKeywords";
import type { Book } from "@/types/book";

export function useSearch() {
  const [searchText, setSearchText] = useState("");
  const [selectedTropes, setSelectedTropes] = useState<Trope[]>([]);
  const [results, setResults] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // handles a text search from the search field. it calls lorehaven's own api route, which then communicates with hardcover.
  async function searchByText(text: string) {
    setIsLoading(true);
    setError(null);

    try {
      // creates the url parameter that will be sent to /api/search, URLSearchParams also handles spaces and other URL formatting.
      const params = new URLSearchParams({
        search: text.trim(),
      });

      // sends the request to lorehaven's server-side search route, example: /api/search?search=Fourth+Wing
      const res = await fetch(`/api/search?${params}`);

      if (!res.ok) {
        throw new Error("Search failed");
      }

      // converts the json response into a book array.
      const books: Book[] = await res.json();

      // stores the returned books so the components can display them.
      setResults(books);
    } catch (err) {
      console.error(err);

      // saves a user-friendly error message for the ui.
      setError("Something went wrong while searching. Please try again.");

      // clears old results so books from the previous search are not shown.
      setResults([]);
    } finally {
      // runs whether the request succeeds or fails, so loading always stops when the search is finished.
      setIsLoading(false);
    }
  }

  // returns the search to its initial state.
  function clearResults() {
    setSearchText("");
    setSelectedTropes([]);
    setResults([]);
    setError(null);
  }

  // adds or removes a trope from the selected filters, trope filtering will later use books stored in the database.
  function toggleTrope(trope: Trope) {
    // checks if the clicked trope is already selected.
    const isSelected = selectedTropes.some((t) => t.label === trope.label);

    // if selected: removes it. if not selected: adds it to the existing array.
    const newTropes = isSelected
      ? selectedTropes.filter((t) => t.label !== trope.label)
      : [...selectedTropes, trope];

    // saves the updated trope selection in state.
    setSelectedTropes(newTropes);
  }

  // exposes the state and functions that the components need.
  return {
    searchText,
    setSearchText,
    selectedTropes,
    results,
    isLoading,
    error,
    searchByText,
    clearResults,
    toggleTrope,
  };
}
