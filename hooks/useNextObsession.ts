import { useEffect, useState } from "react";
import type { HardcoverBook } from "@/services/hardcover-search";

export function useNextObsession() {
  const [book, setBook] = useState<HardcoverBook | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // fetches a new random book suggestion from the Next Obsession api route.
  async function getNewBook() {
    setIsLoading(true);
    setError(null);

    try {
      // asks the server route for one random book suggestion.
      const res = await fetch("/api/next-obsession");

      // stops if the server could not return a book.
      if (!res.ok) {
        throw new Error("Failed to get book suggestion");
      }

      // converts the JSON response into a book object.
      const newBook: HardcoverBook = await res.json();

      // saves the book so the component can display it.
      setBook(newBook);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while getting a book suggestion.");
    } finally {
      // stops the loading state whether the request succeeded or failed.
      setIsLoading(false);
    }
  }

  // gets the first book suggestion when the component mounts.
  useEffect(() => {
    async function loadFirstBook() {
      await getNewBook();
    }

    loadFirstBook();
  }, []);

  return {
    book,
    isLoading,
    error,
    getNewBook,
  };
}
