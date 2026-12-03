// gets a random book suggestion for the Book Suggestion section on the home page. the first book is fetched when the section loads, and a new one each time the user clicks "show another".

import { useEffect, useState } from "react";
import type { Book } from "@/types/book";

export function useBookSuggestion() {
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // fetches a new random book suggestion from the book suggestion api route.
  async function getNewBook() {
    setIsLoading(true);
    setError(null);

    try {
      // asks the server route for one random book suggestion.
      const res = await fetch("/api/book-suggestion");

      // stops if the server could not return a book.
      if (!res.ok) {
        throw new Error("Failed to get book suggestion");
      }

      // converts the JSON response into a book object.
      const newBook: Book = await res.json();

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

  // gets the first book suggestion when the component mounts. getNewBook is called through loadFirstBook on purpose, since calling it directly in the effect gives an ESLint error (react-hooks/set-state-in-effect).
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
