import Button from "@/components/ui/Button";
import Divider from "@/components/ui/Divider";
import GenreChips from "./GenreChips";

import type { HardcoverBookDetail } from "@/services/hardcover-book";

type BookInfoProps = {
  book: HardcoverBookDetail | null;
};

export default function BookInfo({ book }: BookInfoProps) {
  if (!book) {
    return <p>Book not found.</p>;
  }

  const author = book.contributions?.[0]?.author?.name ?? "Unknown author";

  const genres = book.cached_tags?.Genre?.map((genre) => genre.tag) ?? [];

  return (
    <section className="flex gap-12 py-16">
      <div className="w-64 shrink-0 flex flex-col gap-4">
        <div className="w-full aspect-2/3 rounded-t-full overflow-hidden bg-gray-300 border-2 border-gold">
          {book.image?.url && (
            <img
              src={book.image.url}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="flex flex-col gap-3">
          <Button variant="filled">Add to TBR</Button>
          <Button variant="outline">Set as currently reading</Button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <h1 className="text-4xl">{book.title}</h1>

        <p className="italic text-gray-300 -mt-4">{author}</p>

        <div className="flex flex-col gap-1">
          <p className="text-sm text-gray-300">No ratings from Lorehaven yet</p>

          {book.rating && (
            <p className="text-xs text-gray-300">
              Hardcover: {book.rating.toFixed(1)} ★
            </p>
          )}
        </div>

        <p className="text-sm text-gray-300">
          {book.pages && `${book.pages} pages`}
          {book.pages && book.release_year && " • "}
          {book.release_year && `Published ${book.release_year}`}
        </p>

        <Divider />

        <GenreChips genres={genres.slice(0, 4)} />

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
