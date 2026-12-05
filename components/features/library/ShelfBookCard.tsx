"use client";

import Link from "next/link";
import { X } from "lucide-react";
import BookCover from "@/components/ui/BookCover";
import type { LibraryBook } from "@/types/library";

type ShelfBookCardProps = {
  book: LibraryBook;
  onRemove?: () => void;
  // shows the shelf under the cover. true by default, currently reading turns it off.
  showShelf?: boolean;
  // optional content below the card, like a button or a link.
  children?: React.ReactNode;
};

export default function ShelfBookCard({
  book,
  onRemove,
  showShelf = true,
  children,
}: ShelfBookCardProps) {
  return (
    // group makes the cover, frame and title react when the card is hovered.
    <div className="group flex flex-col">
      <div className="relative">
        {onRemove && (
          // a round remove button in the corner. aria-label tells screen readers which book it removes, since it only shows an icon.
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${book.title} from your shelf`}
            className="absolute -top-3 -right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-ink/80 backdrop-blur-sm border border-gold/40 text-beige transition duration-300 hover:border-gold hover:text-gold hover:shadow-[0_0_12px_rgba(216,188,130,0.3)] cursor-pointer"
          >
            <X aria-hidden className="size-4" strokeWidth={1.5} />
          </button>
        )}

        {/* the cover in a gold frame, linking to the book page. */}
        <Link
          href={`/book/${book.bookId}`}
          className="block p-2 border border-gold/40 rounded-t-full transition duration-300 group-hover:border-gold group-hover:shadow-[0_0_30px_rgba(216,188,130,0.2)]"
        >
          <BookCover
            coverUrl={book.coverUrl}
            title={book.title}
            className="border border-gold/30"
          />
        </Link>
      </div>

      {/* the "shelf". it stretches far out to the sides and is cut off by the section, so all books in a row share one long shelf. */}
      {showShelf && (
        <div aria-hidden="true" className="relative h-3.5">
          <div className="absolute inset-y-0 left-[-100vw] right-[-100vw] border-t border-gold bg-linear-to-b from-night to-ink" />
        </div>
      )}

      <div className="flex flex-col items-center gap-1 mt-5 text-center">
        <Link
          href={`/book/${book.bookId}`}
          className="font-display italic text-xl leading-tight transition-colors duration-300 group-hover:text-gold"
        >
          {book.title}
        </Link>
        <p className="text-base text-beige/80">{book.author}</p>
      </div>

      <div className="flex flex-col items-center mt-2">{children}</div>
    </div>
  );
}
