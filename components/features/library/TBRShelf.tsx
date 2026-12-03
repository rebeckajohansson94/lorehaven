"use client";

import Button from "@/components/ui/Button";
import ShelfBookCard from "./ShelfBookCard";
import { useLibrary } from "@/hooks/useLibrary";
import type { LibraryBook } from "@/types/library";

type TBRShelfProps = {
  books: LibraryBook[];
};

export default function TBRShelf({ books }: TBRShelfProps) {
  const { isSaving, error, saveToShelf, removeBook } = useLibrary();

  return (
    // overflow-x-clip makes the shelf end at the edges of the content.
    <section className="py-16 overflow-x-clip">
      <div className="flex items-end justify-between mb-12">
        <h2 className="text-5xl text-cream">To be read &middot; TBR</h2>

        <p className="text-beige/70">
          {books.length} {books.length === 1 ? "book" : "books"}
        </p>
      </div>

      {error && <p className="text-sm text-beige mb-4">{error}</p>}

      {/* the books, or an empty message. */}
      {books.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-16 px-3">
          {books.map((book) => (
            <ShelfBookCard
              key={book.bookId}
              book={book}
              onRemove={() => removeBook(book.bookId)}
            >
              {/* moves the book to currently reading. */}
              <Button
                variant="text"
                onClick={() => saveToShelf(book, "reading")}
                disabled={isSaving}
              >
                Start reading
              </Button>
            </ShelfBookCard>
          ))}
        </div>
      ) : (
        <p className="font-display italic text-xl text-beige text-center py-8">
          No books added to your TBR yet
        </p>
      )}
    </section>
  );
}
