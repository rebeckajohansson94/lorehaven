"use client";

import Link from "next/link";
import ShelfBookCard from "./ShelfBookCard";
import { useShelfActions } from "@/hooks/useShelfActions";
import type { LibraryBook } from "@/types/library";

type ReadShelfProps = {
  books: LibraryBook[];
};

export default function ReadShelf({ books }: ReadShelfProps) {
  const { error, removeBook } = useShelfActions();

  return (
    <section className="py-8">
      <h2 className="text-3xl mb-6">Read</h2>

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
              {/* the next step for a finished book is to review it, which is done on the book page */}
              <Link
                href={`/book/${book.bookId}#reviews`}
                className="text-xs text-gold underline self-center"
              >
                Write a review
              </Link>
            </ShelfBookCard>
          ))}
        </div>
      ) : (
        <p className="italic text-gray-300 text-center py-8">
          No books read yet, your story starts here
        </p>
      )}
    </section>
  );
}
