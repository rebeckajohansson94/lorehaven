import Image from "next/image";
import { Diamond } from "lucide-react";
import BookCover from "@/components/ui/BookCover";
import Fireflies from "@/components/ui/Fireflies";
import StarRating from "@/components/ui/StarRating";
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
    // space at the top for the navbar, and a soft golden glow behind the cover.
    <section className="relative pt-36 pb-24 bg-[radial-gradient(ellipse_30%_40%_at_15%_30%,rgba(216,188,130,0.12),transparent_70%)]">
      {/* a screen wide strip at the top with the rose branch and fireflies, only on bigger screens. */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-0 left-1/2 w-screen h-128 -translate-x-1/2 pointer-events-none"
      >
        <Fireflies />

        <Image
          src="/images/rose-branch.webp"
          alt=""
          width={1400}
          height={429}
          className="absolute top-16 -left-16 w-6xl max-w-none h-auto brightness-75"
        />
      </div>

      {/* the cover on the left, and everything about the book and the shelf buttons on the right. */}
      <div className="flex flex-col md:flex-row md:items-start gap-12 md:gap-16">
        <div className="relative w-64 md:w-72 mx-auto md:mx-0 shrink-0 p-2 border border-gold/60 rounded-t-full shadow-[0_30px_60px_rgba(0,0,0,0.55)]">
          <BookCover
            coverUrl={book.coverUrl}
            title={book.title}
            className="border border-gold/40"
          />
        </div>

        {/* placed above the branch, with a dark shadow so the text is readable on top of it. */}
        <div className="relative flex flex-col gap-8 md:pt-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          <div className="flex flex-col gap-3">
            <h1 className="text-6xl md:text-7xl leading-none text-cream">
              {book.title}
            </h1>
            <p className="font-display italic text-2xl text-beige">
              {book.author}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-cream">
              {averageRating !== null ? (
                <span className="flex items-center gap-2">
                  <StarRating rating={averageRating} />
                  {averageRating} on Lorehaven
                </span>
              ) : (
                <span>No ratings from Lorehaven yet</span>
              )}

              {/* ? : null instead of &&, since && would show a 0 on the page if a number is 0. a small gold diamond separates the two ratings. */}
              {book.rating ? (
                <>
                  <Diamond
                    size={8}
                    className="text-gold fill-gold"
                    aria-hidden="true"
                  />
                  <span>{book.rating.toFixed(1)} on Hardcover</span>
                </>
              ) : null}
            </div>

            <p className="text-beige">
              {book.pageCount ? `${book.pageCount} pages` : null}
              {book.pageCount && book.publishedYear ? " · " : null}
              {book.publishedYear ? `Published ${book.publishedYear}` : null}
            </p>
          </div>

          <GenreChips genres={book.categories?.slice(0, 4) ?? []} />

          {/* the shelf buttons are a client component, since they need the browser to react to clicks. */}
          <ShelfButtons book={book} shelfStatus={shelfStatus} />
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-20 max-w-4xl">
        <h2 className="font-display italic text-2xl text-gold">
          About this book
        </h2>
        <p className="text-lg leading-relaxed text-cream/90">
          {book.description}
        </p>
      </div>
    </section>
  );
}
