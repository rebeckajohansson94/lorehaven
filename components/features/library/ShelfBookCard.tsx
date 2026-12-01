"use client";

import BookCard from "@/components/ui/BookCard";
import type { LibraryBook } from "@/types/library";

type ShelfBookCardProps = {
  book: LibraryBook;
  onRemove?: () => void;
  children?: React.ReactNode; // optional content below the card, for example: a "write a review" link
};

export default function ShelfBookCard({
  book,
  onRemove,
  children,
}: ShelfBookCardProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        {onRemove && (
          <button
            onClick={onRemove}
            className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center bg-black border border-gold text-gold text-xs cursor-pointer"
          >
            ✕
          </button>
        )}

        {/* books from the shelves have bookId instead of id, so it is passed on as id for the link to the book page */}
        <BookCard
          book={{
            id: book.bookId,
            title: book.title,
            author: book.author,
            coverUrl: book.coverUrl,
          }}
        />
      </div>

      {children}
    </div>
  );
}
