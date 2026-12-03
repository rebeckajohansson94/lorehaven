// lets components save, move and remove books on the shelves. it calls the server actions in actions/library.ts and keeps track of saving and errors.

import { useState } from "react";
import {
  removeLibraryBookAction,
  saveLibraryBookAction,
} from "@/actions/library";
import type { LibraryBook, ShelfStatus } from "@/types/library";

export function useLibrary() {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // the id of the last saved book, so a component can show "Added to TBR".
  const [savedBookId, setSavedBookId] = useState<string | null>(null);

  // saves a book on a shelf, or moves it if it is already saved. Omit means the book without its status, since the status is sent separately.
  async function saveToShelf(
    book: Omit<LibraryBook, "status">,
    status: ShelfStatus,
  ) {
    setIsSaving(true);
    setError(null);

    try {
      await saveLibraryBookAction({ ...book, status });

      // only set when the save worked, so "added" is never shown for a book that failed.
      setSavedBookId(book.bookId);
    } catch (err) {
      console.error(err);

      setError("Something went wrong while saving the book. Please try again.");
    } finally {
      // runs whether it worked or not, so the saving always stops.
      setIsSaving(false);
    }
  }

  // removes a book from the user's shelves.
  async function removeBook(bookId: string) {
    setIsSaving(true);
    setError(null);

    try {
      await removeLibraryBookAction(bookId);
    } catch (err) {
      console.error(err);

      setError(
        "Something went wrong while removing the book. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return {
    isSaving,
    error,
    savedBookId,
    saveToShelf,
    removeBook,
  };
}
