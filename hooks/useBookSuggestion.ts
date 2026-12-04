// gets a random book suggestion for the home page, a new one on "show another", and lets the user add it to their TBR.

import { useEffect, useState } from "react";
import type { Book } from "@/types/book";
import { useAuth } from "@/hooks/useAuth";
import { useLibrary } from "@/hooks/useLibrary";

export function useBookSuggestion() {
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // true when the book that is shown has been added to the TBR.
  const [isAdded, setIsAdded] = useState(false);
  const { user, signInWithGoogle } = useAuth();
  const { isSaving, error: saveError, saveToShelf } = useLibrary();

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
      // a new book has not been added yet.
      setIsAdded(false);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while getting a book suggestion.");
    } finally {
      setIsLoading(false);
    }
  }

  // saves the book on the TBR. signed out users are asked to sign in first.
  async function addToTbr() {
    if (!book) {
      return;
    }

    if (!user) {
      signInWithGoogle();
      return;
    }

    // books from Hardcover use id, but the shelves use bookId, so the book is reshaped.
    const added = await saveToShelf(
      {
        bookId: book.id,
        title: book.title,
        author: book.author,
        coverUrl: book.coverUrl,
      },
      "tbr",
    );

    if (added) {
      setIsAdded(true);
    }
  }

  // fetches the first book when the page loads. loadFirstBook is needed, since calling getNewBook directly here gives an ESLint error.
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
