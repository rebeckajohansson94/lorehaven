import Divider from "@/components/ui/Divider";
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
        <div className="w-full aspect-2/3 rounded-t-full overflow-hidden bg-gray-300 border-2 border-gold">
          {book.coverUrl && (
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* the shelf buttons are a client component, since they need the browser to react to clicks */}
        <ShelfButtons book={book} shelfStatus={shelfStatus} />
      </div>

      <div className="flex flex-col gap-6">
        <h1 className="text-4xl">{book.title}</h1>

        <p className="italic text-gray-300 -mt-4">{book.author}</p>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-gray-300">
            {averageRating !== null
              ? `Lorehaven: ${averageRating} ★`
              : "No ratings from Lorehaven yet"}
          </p>

          {book.rating && (
            <p className="text-xs text-gray-300">
              Hardcover: {book.rating.toFixed(1)} ★
            </p>
          )}
        </div>

        <p className="text-sm text-gray-300">
          {book.pageCount && `${book.pageCount} pages`}
          {book.pageCount && book.publishedYear && " • "}
          {book.publishedYear && `Published ${book.publishedYear}`}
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
