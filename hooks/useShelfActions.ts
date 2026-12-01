// lets the shelves in My Library move and remove books. like useLibrary, it never talks to the database itself, it sends the changes to the /api/library route.

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { LibraryBook, ShelfStatus } from "@/types/library";

export function useShelfActions() {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // moves a book to another shelf. the route saves the new status, and ON DUPLICATE KEY UPDATE changes it on the same row.
  async function moveBook(book: LibraryBook, status: ShelfStatus) {
    setIsUpdating(true);
    setError(null);

    try {
      const res = await fetch("/api/library", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...book, status }),
      });

      if (!res.ok) {
        throw new Error("Could not move book");
      }

      // asks the server to load My Library again, so the book shows up on its new shelf.
      router.refresh();
    } catch (err) {
      console.error(err);

      setError("Something went wrong while moving the book. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  }

  // removes a book from all of the user's shelves.
  async function removeBook(bookId: string) {
    setIsUpdating(true);
    setError(null);

    try {
      const params = new URLSearchParams({ bookId });

      const res = await fetch(`/api/library?${params}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Could not remove book");
      }

      // asks the server to load My Library again, so the book disappears from the shelf.
      router.refresh();
    } catch (err) {
      console.error(err);

      setError(
        "Something went wrong while removing the book. Please try again.",
      );
    } finally {
      setIsUpdating(false);
    }
  }

  return {
    isUpdating,
    error,
    moveBook,
    removeBook,
  };
}
