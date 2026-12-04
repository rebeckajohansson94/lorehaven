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

  // saves a book on a shelf, or moves it if it is already saved. returns true if it worked, so a component can show that the book was added.
  async function saveToShelf(
    book: Omit<LibraryBook, "status">,
    status: ShelfStatus,
  ): Promise<boolean> {
    setIsSaving(true);
    setError(null);

    try {
      const result = await saveLibraryBookAction({ ...book, status });

      // expected errors come back as an answer from the action, for example when the user is not signed in.
      if (result.error) {
        setError(result.error);
        return false;
      }

      return true;
    } catch (err) {
      // only unexpected errors end up here, for example if the database or the internet stops working.
      console.error(err);
      setError("Something went wrong while saving the book. Please try again.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  // removes a book from the user's shelves.
  async function removeBook(bookId: string) {
    setIsSaving(true);
    setError(null);

    try {
      const result = await removeLibraryBookAction(bookId);

      if (result.error) {
        setError(result.error);
      }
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
