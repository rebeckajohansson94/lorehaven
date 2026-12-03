// gets a random book suggestion for the home page, a new one on "show another", and adds it to the user's TBR.

import { useEffect, useState } from "react";
import type { Book } from "@/types/book";
import { useAuth } from "@/hooks/useAuth";
import { useLibrary } from "@/hooks/useLibrary";

export function useBookSuggestion() {
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, signInWithGoogle } = useAuth();
  const { isSaving, error: saveError, savedBookId, saveToShelf } = useLibrary();
  // true when the shown book was just added. a new suggestion has another id, so it resets by itself.
  const isAdded = book !== null && savedBookId === book.id;

  // fetches a new random book from the api route.
  async function getNewBook() {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/book-suggestion");

      if (!res.ok) {
        throw new Error("Failed to get book suggestion");
      }

      const newBook: Book = await res.json();
      setBook(newBook);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while getting a book suggestion.");
    } finally {
      // runs whether it worked or not, so the loading always stops.
      setIsLoading(false);
    }
  }

  // signed out users are asked to sign in first, signed in users get the book saved on their TBR.
  function addToTbr() {
    if (!user || !book) {
      signInWithGoogle();
      return;
    }

    // books from Hardcover use id, but the shelves use bookId, so the book is reshaped.
    saveToShelf(
      {
        bookId: book.id,
        title: book.title,
        author: book.author,
        coverUrl: book.coverUrl,
      },
      "tbr",
    );
  }

  // fetches a book suggestion when the page loads.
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
    isSaving,
    saveError,
    isAdded,
    addToTbr,
  };
}
