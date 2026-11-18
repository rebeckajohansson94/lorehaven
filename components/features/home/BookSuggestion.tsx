"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { useBookSuggestion } from "@/hooks/useBookSuggestion";

export default function BookSuggestion() {
  const { book, isLoading, error, getNewBook } = useBookSuggestion();

  // shows a loading message while the first book suggestion is being fetched.
  if (isLoading && !book) {
    return (
      <section className="w-screen relative left-1/2 ml-[-50vw] bg-burgundy text-cream">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <p>Choosing a book for you...</p>
        </div>
      </section>
    );
  }

  // shows an error message if the first book suggestion could not be loaded.
  if (error && !book) {
    return (
      <section className="w-screen relative left-1/2 ml-[-50vw] bg-burgundy text-cream">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <p>{error}</p>
        </div>
      </section>
    );
  }

  // waits until a book exists before rendering the suggestion.
  if (!book) {
    return null;
  }
  return (
    // overflow-hidden cuts off the large flowers at the edges of the section.
    <section className="w-screen relative left-1/2 ml-[-50vw] overflow-hidden bg-burgundy text-cream">
      {/* thin gold lines at the top and bottom that fade out towards the sides. */}
      <div className="absolute inset-x-0 top-0 h-px z-20 bg-linear-to-r from-transparent via-gold/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px z-20 bg-linear-to-r from-transparent via-gold/50 to-transparent" />

      {/* large dimmed flowers growing in from the edges of the section. */}
      <Image
        src="/images/flowers/ranunculus.webp"
        alt=""
        aria-hidden="true"
        width={800}
        height={734}
        className="absolute w-md h-auto -left-40 -top-36 rotate-160 brightness-40 pointer-events-none"
      />
      <Image
        src="/images/flowers/peony.webp"
        alt=""
        aria-hidden="true"
        width={764}
        height={800}
        className="absolute w-152 h-auto -right-16 -bottom-48 -scale-x-100 -rotate-12 brightness-40 pointer-events-none"
      />

      {/* relative and z-10 keep the content above the flowers. */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 flex items-center gap-20 py-24">
        <div className="flex-1 flex flex-col gap-6">
          {/* eyebrow and heading grouped so they sit closer together */}
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gold tracking-widest uppercase">
              The archive has chosen for you
            </p>

            <h2 className="text-5xl text-gold">Lorehaven suggests</h2>
          </div>

          {/* the chosen book's title and author, the title links to the book page */}
          <div>
            <Link
              href={`/book/${book.id}`}
              className="text-3xl font-medium hover:text-gold transition-colors duration-300"
            >
              {book.title}
            </Link>
            <p className="text-beige">{book.author}</p>
          </div>

          {/* max-w-2xl keeps the lines from getting too long to read comfortably */}
          <p className="text-cream/90 italic max-w-2xl">
            &quot;
            {book.description.length > 450
              ? `${book.description.slice(0, 450).trim()}...`
              : book.description}
            &quot;
          </p>

          <div className="flex flex-wrap gap-3">
            {book.categories?.slice(0, 4).map((genre) => (
              <span
                key={genre}
                className="px-4 py-2 border border-gold/50 text-cream text-sm"
              >
                {genre}
              </span>
            ))}
          </div>

          <div className="flex gap-3 mt-2">
            <Button variant="filled">Add to TBR</Button>

            <Button variant="outline" onClick={getNewBook} disabled={isLoading}>
              {isLoading ? "Choosing..." : "Show another"}
            </Button>
          </div>

          {error && <p className="text-sm">{error}</p>}
        </div>

        {/* outer frame with a thin gold line and a soft shadow, so the book looks like it stands in front of the flowers */}
        <div className="w-86 shrink-0 p-2 border border-gold rounded-t-full shadow-[0_30px_60px_rgba(0,0,0,0.55)]">
          {/* the cover itself, links to the book page */}
          <Link
            href={`/book/${book.id}`}
            className="group block w-full aspect-2/3 rounded-t-full overflow-hidden bg-night border border-gold/50"
          >
            {book.coverUrl && (
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
          </Link>
        </div>
      </div>
    </section>
  );
}
