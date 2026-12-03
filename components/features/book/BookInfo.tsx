import { Star } from "lucide-react";
import Divider from "@/components/ui/Divider";
import BookCover from "@/components/ui/BookCover";
import GenreChips from "./GenreChips";
import ShelfButtons from "./ShelfButtons";
import type { Book } from "@/types/book";
import type { ShelfStatus } from "@/types/library";

type BookInfoProps = {
  book: Book;
  shelfStatus: ShelfStatus | null;
  // Lorehaven's own average rating, or null if nobody has reviewed the book yet.
  averageRating: number | null;
};

export default function BookInfo({
  book,
  shelfStatus,
  averageRating,
}: BookInfoProps) {
  return (
    <section className="flex gap-12 py-16">
      <div className="w-64 shrink-0 flex flex-col gap-4">
        <BookCover
          coverUrl={book.coverUrl}
          title={book.title}
          className="border-2 border-gold"
        />

        {/* the shelf buttons are a client component, since they need the browser to react to clicks */}
        <ShelfButtons book={book} shelfStatus={shelfStatus} />
      </div>

      <div className="flex flex-col gap-6">
        <h1 className="text-4xl">{book.title}</h1>

        <p className="italic text-gray-300 -mt-4">{book.author}</p>

        <div className="flex flex-col gap-1">
          {/* the star sits next to the number, so flex and gap keep them on one line with a small space. */}
          <p className="flex items-center gap-1 text-sm text-gray-300">
            {averageRating !== null ? (
              <>
                Lorehaven: {averageRating}
                <Star aria-hidden className="size-3.5 text-gold fill-gold" />
              </>
            ) : (
              "No ratings from Lorehaven yet"
            )}
          </p>

          {/* ? : null instead of &&, since && would show a 0 on the page if a number is 0. */}
          {book.rating ? (
            <p className="flex items-center gap-1 text-xs text-gray-300">
              Hardcover: {book.rating.toFixed(1)}
              <Star aria-hidden className="size-3 text-gold fill-gold" />
            </p>
          ) : null}
        </div>

        <p className="text-sm text-gray-300">
          {book.pageCount ? `${book.pageCount} pages` : null}
          {book.pageCount && book.publishedYear ? " • " : null}
          {book.publishedYear ? `Published ${book.publishedYear}` : null}
        </p>

        <Divider />

        <GenreChips genres={book.categories?.slice(0, 4) ?? []} />

        <div className="mt-4">
          <h2 className="text-xs text-beige tracking-widest uppercase mb-4">
            About this book
          </h2>

          <p className="text-sm text-gray-300 leading-6 max-w-2xl">
            {book.description}
          </p>
        </div>
      </div>
    </section>
  );
}
