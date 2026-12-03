"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import BookCover from "@/components/ui/BookCover";
import { useLibrary } from "@/hooks/useLibrary";
import type { LibraryBook } from "@/types/library";

type CurrentlyReadingProps = {
  books: LibraryBook[];
};

// the books the user is reading right now. shown both in My Library and on the home page for signed in users.
export default function CurrentlyReading({ books }: CurrentlyReadingProps) {
  const { isSaving, error, saveToShelf, removeBook } = useLibrary();

  return (
    <section className="py-16">
      <p className="text-sm italic text-gold">Welcome back</p>
      <h2 className="text-3xl mb-6">Currently reading</h2>

      {error && <p className="text-sm text-gray-300 mb-4">{error}</p>}

      {/* shows every book the user is reading, or the empty state if there are none */}
      {books.length > 0 ? (
        <div className="flex flex-col gap-12">
          {books.map((book) => (
            <div key={book.bookId} className="flex items-center gap-12">
              <div className="w-48 shrink-0">
                <BookCover
                  coverUrl={book.coverUrl}
                  title={book.title}
                  className="border-2 border-gold"
                />
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="text-2xl">{book.title}</h3>
                <p className="italic text-gray-300 -mt-2">{book.author}</p>

                <div className="flex items-center gap-4 mt-2">
                  {/* links to the book page, where the user can see all details and write a review */}
                  <Link href={`/book/${book.bookId}`}>
                    <Button variant="filled">View details &amp; review</Button>
                  </Link>

                  {/* the next step for a book being read is to finish it */}
                  <Button
                    variant="outline"
                    onClick={() => saveToShelf(book, "read")}
                    disabled={isSaving}
                  >
                    Mark as read
                  </Button>

                  <Button
                    variant="text"
                    onClick={() => removeBook(book.bookId)}
                    disabled={isSaving}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 text-center">
          {/* an empty dashed arch, showing where the book will be */}
          <div className="w-48 aspect-2/3 rounded-t-full border-2 border-dashed border-gold/40 flex items-center justify-center">
            <span className="text-gold text-2xl">+</span>
          </div>

          <p className="italic text-gray-300">No book added yet</p>
          <p className="text-sm text-gray-300">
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
