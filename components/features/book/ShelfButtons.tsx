"use client";

import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { useLibrary } from "@/hooks/useLibrary";
import type { Book } from "@/types/book";
import type { ShelfStatus } from "@/types/library";

type ShelfButtonsProps = {
  book: Book;
  shelfStatus: ShelfStatus | null;
};

// the buttons that save a book on the user's shelves. a separate client component, since buttons need the browser while the rest of the book page is rendered on the server.
export default function ShelfButtons({ book, shelfStatus }: ShelfButtonsProps) {
  const { user, isPending, signInWithGoogle } = useAuth();
  const { isSaving, error, savedStatus, saveToShelf } = useLibrary(shelfStatus);

  // shows nothing while Better Auth is still checking the session, so the buttons don't flicker between "Sign in" and the shelf buttons.
  if (isPending) {
    return null;
  }

  // books are saved per user, so signed out users are asked to sign in first.
  if (!user) {
    return (
      <Button variant="filled" onClick={signInWithGoogle}>
        Sign in to save this book
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* disabled while saving, and when the book is already on that shelf */}
      <Button
        variant="filled"
        onClick={() => saveToShelf(book, "tbr")}
        disabled={isSaving || savedStatus === "tbr"}
      >
        {savedStatus === "tbr" ? "On your TBR" : "Add to TBR"}
      </Button>

      <Button
        variant="outline"
        onClick={() => saveToShelf(book, "reading")}
        disabled={isSaving || savedStatus === "reading"}
      >
        {savedStatus === "reading"
          ? "Currently reading"
          : "Set as currently reading"}
      </Button>

      {error && <p className="text-sm text-gray-300">{error}</p>}
    </div>
  );
}
