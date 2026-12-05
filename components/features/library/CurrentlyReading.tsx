"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import ShelfBookCard from "@/components/features/library/ShelfBookCard";
import { useLibrary } from "@/hooks/useLibrary";
import type { LibraryBook } from "@/types/library";

type CurrentlyReadingProps = {
  books: LibraryBook[];
};

// the books the user is reading right now, shown in My Library and on the home page.
export default function CurrentlyReading({ books }: CurrentlyReadingProps) {
  const { isSaving, error, saveToShelf, removeBook } = useLibrary();

  return (
    <section className="flex flex-col items-center gap-14 py-24">
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="font-display italic text-2xl md:text-3xl text-gold">
          Welcome back
        </p>
        <h2 className="text-5xl md:text-6xl text-cream">Currently reading</h2>
      </div>

      {error && <p className="text-sm text-beige">{error}</p>}

      {/* the books, or an empty state if there are none. */}
      {books.length > 0 ? (
        // centered, and more books line up next to each other.
        <div className="flex flex-wrap justify-center gap-12">
          {books.map((book) => (
            // the same card as on the shelves, but without the shelf.
            <div key={book.bookId} className="w-60">
              <ShelfBookCard
                book={book}
                onRemove={() => removeBook(book.bookId)}
                showShelf={false}
              >
                <div className="flex flex-col items-center gap-3 mt-2">
                  {/* goes straight to the reviews on the book page. */}
                  <Link href={`/book/${book.bookId}#reviews`}>
                    <Button variant="filled">Write a review</Button>
                  </Link>

                  {/* moves the book to the read shelf. */}
                  <Button
                    variant="text"
                    onClick={() => saveToShelf(book, "read")}
                    disabled={isSaving}
                  >
                    Mark as read
                  </Button>
                </div>
              </ShelfBookCard>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 text-center">
          {/* an empty dashed arch where a book will be. */}
          <div className="w-48 aspect-2/3 rounded-t-full border-2 border-dashed border-gold/40 flex items-center justify-center">
            <span className="text-gold text-2xl">+</span>
          </div>

          <p className="font-display italic text-xl text-beige">
            No book added yet
          </p>
          <p className="text-sm text-beige">
            Search for a book and set it as currently reading
          </p>
          <Link href="/#search">
            <Button variant="outline" className="mt-2">
              Search for a book
            </Button>
          </Link>
        </div>
      )}
    </section>
  );
}
