// lets components save books on the user's shelves. the hook never talks to the database itself, it sends the book to the /api/library route and keeps track of saving and errors.

import { useState } from "react";
import type { Book } from "@/types/book";
import type { ShelfStatus } from "@/types/library";

// initialStatus is the shelf the book is already on when the page loads, so the buttons show the right state from the start.
export function useLibrary(initialStatus: ShelfStatus | null = null) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // the shelf the book is on, so the buttons can show it. starts with the status from the database and changes when the user saves the book.
  const [savedStatus, setSavedStatus] = useState<ShelfStatus | null>(
    initialStatus,
  );

  // sends the book to Lorehaven's library route, which saves it on the chosen shelf for the signed in user.
  async function saveToShelf(book: Book, status: ShelfStatus) {
    setIsSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/library", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // only the information the library_book table needs is sent. the user id is never sent, the route gets it from the session.
        body: JSON.stringify({
          bookId: book.id,
          title: book.title,
          author: book.author,
          coverUrl: book.coverUrl,
          status,
        }),
      });

      if (!res.ok) {
        throw new Error("Could not save book");
      }

      setSavedStatus(status);
    } catch (err) {
      console.error(err);

      setError("Something went wrong while saving the book. Please try again.");
    } finally {
      // stops the saving state whether the request succeeds or fails.
      setIsSaving(false);
    }
  }

  return {
    isSaving,
    error,
    savedStatus,
    saveToShelf,
  };
}
