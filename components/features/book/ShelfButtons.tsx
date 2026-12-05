"use client";

import { Check } from "lucide-react";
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

// shown instead of a button when the book is already on that shelf, so it doesn't look like a broken button.
const statusStyle =
  "inline-flex items-center gap-2 px-7 py-3 border border-gold/40 text-gold text-base font-medium tracking-wide";

// a client component, since the buttons need clicks and hooks. the book page and BookInfo around it stay server components.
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
      <div>
        <Button variant="filled" onClick={signInWithGoogle}>
          Sign in to save this book
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* the buttons next to each other, wrapping on small screens. */}
      <div className="flex flex-wrap gap-3">
        {shelfStatus === "tbr" ? (
          <span className={statusStyle}>
            <Check size={16} aria-hidden="true" />
            On your TBR
          </span>
        ) : (
          <Button
            variant="filled"
            onClick={() => saveToShelf(shelfBook, "tbr")}
            disabled={isSaving}
          >
            Add to TBR
          </Button>
        )}

        {shelfStatus === "reading" ? (
          <span className={statusStyle}>
            <Check size={16} aria-hidden="true" />
            Currently reading
          </span>
        ) : (
          <Button
            variant="outline"
            onClick={() => saveToShelf(shelfBook, "reading")}
            disabled={isSaving}
          >
            Set as currently reading
          </Button>
        )}
      </div>

      {error && <p className="text-sm text-beige">{error}</p>}
    </div>
  );
}
