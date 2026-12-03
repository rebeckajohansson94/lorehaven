// lets components save, move and remove books on the user's shelves. the hook never talks to the database itself, it calls the server actions in actions/library.ts and keeps track of saving and errors.

import { useState } from "react";
import {
  removeLibraryBookAction,
  saveLibraryBookAction,
} from "@/actions/library";
import type { LibraryBook, ShelfStatus } from "@/types/library";

export function useLibrary() {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // saves a book on a shelf, or moves it there if it is already saved. used both by the shelf buttons on the book page and by the buttons on the shelves.
  async function saveToShelf(
    book: Omit<LibraryBook, "status">,
    status: ShelfStatus,
  ) {
    setIsSaving(true);
    setError(null);

    try {
      await saveLibraryBookAction({ ...book, status });
    } catch (err) {
      console.error(err);

      setError("Something went wrong while saving the book. Please try again.");
    } finally {
      // stops the saving state whether the book was saved or not.
      setIsSaving(false);
    }
  }

  // removes a book from all of the user's shelves.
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
    saveToShelf,
    removeBook,
  };
}
