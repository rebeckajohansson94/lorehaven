"use client";

import ShelfBookCard from "./ShelfBookCard";
import { useShelfActions } from "@/hooks/useShelfActions";
import type { LibraryBook } from "@/types/library";

type TBRShelfProps = {
  books: LibraryBook[];
};

export default function TBRShelf({ books }: TBRShelfProps) {
  const { isUpdating, error, moveBook, removeBook } = useShelfActions();

  return (
    <section className="py-8">
      <h2 className="text-3xl mb-6">To be read &middot; TBR</h2>

      {error && <p className="text-sm text-gray-300 mb-4">{error}</p>}

      {/* shows the books if there are any, otherwise the empty state */}
      {books.length > 0 ? (
        <div className="grid grid-cols-5 gap-4">
          {books.map((book) => (
            <ShelfBookCard
              key={book.bookId}
              book={book}
              onRemove={() => removeBook(book.bookId)}
            >
              {/* the next step for a book on the TBR is to start reading it */}
              <button
                onClick={() => moveBook(book, "reading")}
                disabled={isUpdating}
                className="text-xs text-gold underline cursor-pointer self-center disabled:opacity-50"
              >
                Start reading
              </button>
            </ShelfBookCard>
          ))}
        </div>
      ) : (
        <p className="italic text-gray-300 text-center py-8">
          No books added to your TBR yet
        </p>
      )}
    </section>
  );
}
