"use client";

import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { useLibrary } from "@/hooks/useLibrary";
import type { Book } from "@/types/book";
import type { ShelfStatus } from "@/types/library";

type ShelfButtonsProps = {
  book: Book;
  // read from the database by the book page, and updated by itself after saving.
  shelfStatus: ShelfStatus | null;
};

// a separate client component, since buttons need the browser while the rest of the book page runs on the server.
export default function ShelfButtons({ book, shelfStatus }: ShelfButtonsProps) {
  const { user, isPending, signInWithGoogle } = useAuth();
  const { isSaving, error, saveToShelf } = useLibrary();

  // books from Hardcover use id, but the shelves use bookId.
  const shelfBook = {
    bookId: book.id,
    title: book.title,
    author: book.author,
    coverUrl: book.coverUrl,
  };

  // shows nothing while the session is checked, so the buttons don't flicker.
  if (isPending) {
    return null;
  }

  if (!user) {
    return (
      <Button variant="filled" onClick={signInWithGoogle}>
        Sign in to save this book
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* disabled while saving, and when the book is already on that shelf. */}
      <Button
        variant="filled"
        onClick={() => saveToShelf(shelfBook, "tbr")}
        disabled={isSaving || shelfStatus === "tbr"}
      >
        {shelfStatus === "tbr" ? "On your TBR" : "Add to TBR"}
      </Button>

      <Button
        variant="outline"
        onClick={() => saveToShelf(shelfBook, "reading")}
        disabled={isSaving || shelfStatus === "reading"}
      >
        {shelfStatus === "reading"
          ? "Currently reading"
          : "Set as currently reading"}
      </Button>

      {error && <p className="text-sm text-gray-300">{error}</p>}
    </div>
  );
}
