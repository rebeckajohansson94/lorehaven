"use client";

import Link from "next/link";
import ShelfBookCard from "./ShelfBookCard";
import { useLibrary } from "@/hooks/useLibrary";
import type { LibraryBook } from "@/types/library";

type ReadShelfProps = {
  books: LibraryBook[];
};

export default function ReadShelf({ books }: ReadShelfProps) {
  const { error, removeBook } = useLibrary();

  return (
    // overflow-x-clip makes the shelf end at the edges of the content.
    <section className="py-16 overflow-x-clip">
      <div className="flex items-end justify-between mb-12">
        <h2 className="text-5xl text-cream">Read</h2>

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
              {/* goes straight to the reviews on the book page. */}
              <Link
                href={`/book/${book.bookId}#reviews`}
                className="text-base font-medium tracking-wide text-gold underline underline-offset-4 decoration-gold/50 hover:text-cream hover:decoration-cream transition duration-300"
              >
                Write a review
              </Link>
            </ShelfBookCard>
          ))}
        </div>
      ) : (
        <p className="font-display italic text-xl text-beige text-center py-8">
          No books read yet, your story starts here
        </p>
      )}
    </section>
  );
}
