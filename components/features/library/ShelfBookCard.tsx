"use client";

import { X } from "lucide-react";
import BookCard from "@/components/ui/BookCard";
import type { LibraryBook } from "@/types/library";

type ShelfBookCardProps = {
  book: LibraryBook;
  onRemove?: () => void;
  // optional content below the card, for example a "start reading" button.
  children?: React.ReactNode;
};

// a book card on one of the shelves in My Library, with a remove button in the corner and room for a button or link below.
export default function ShelfBookCard({
  book,
  onRemove,
  children,
}: ShelfBookCardProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        {onRemove && (
          // aria-label tells screen readers which book the button removes, since the button only shows an icon.
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${book.title} from your shelf`}
            className="absolute -top-2 -right-2 z-10 w-6 h-6 flex items-center justify-center bg-black border border-gold text-gold hover:text-cream transition-colors cursor-pointer"
          >
            <X aria-hidden className="size-3.5" />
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
