"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { useNextObsession } from "@/hooks/useNextObsession";

export default function BookSuggestion() {
  const { book, isLoading, error, getNewBook } = useNextObsession();

  // shows a loading message while the first book suggestion is being fetched.
  if (isLoading && !book) {
    return (
      <section className="w-screen relative left-1/2 ml-[-50vw] bg-burgundy text-cream">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p>Choosing your next obsession...</p>
        </div>
      </section>
    );
  }

  // shows an error message if the first book suggestion could not be loaded.
  if (error && !book) {
    return (
      <section className="w-screen relative left-1/2 ml-[-50vw] bg-burgundy text-cream">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p>{error}</p>
        </div>
      </section>
    );
  }

  // waits until a book exists before rendering the suggestion.
  if (!book) {
    return null;
  }
  const description = book.description ?? "";
  return (
    <section className="w-screen relative left-1/2 ml-[-50vw] bg-burgundy text-cream">
      <div className="max-w-6xl mx-auto px-6 flex items-center gap-20 py-24">
        <div className="flex-1 flex flex-col gap-6">
          {/* eyebrow and heading grouped so they sit closer together */}
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gold tracking-widest uppercase">
              The archive has chosen for you
            </p>

            <h2 className="text-4xl text-gold">Your next obsession</h2>
          </div>

          {/* the chosen book's title and author, the title links to the book page */}
          <div>
            <Link
              href={`/book/${book.id}`}
              className="text-2xl font-medium hover:text-gold transition-colors duration-300"
            >
              {book.title}
            </Link>
            <p className="text-beige">
              {book.author_names?.[0] ?? "Unknown author"}
            </p>
          </div>

          <p className="text-cream/90 italic">
            &quot;
            {description.length > 450
              ? `${description.slice(0, 450).trim()}...`
              : description}
            &quot;
          </p>

          <div className="flex flex-wrap gap-3">
            {book.genres?.slice(0, 4).map((genre) => (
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

        {/* outer frame with a thin gold line, relative so the flowers can be placed around it */}
        <div className="relative w-80 shrink-0 p-2 border border-gold rounded-t-full">
          {/* the cover itself, links to the book page */}
          <Link
            href={`/book/${book.id}`}
            className="group block w-full aspect-2/3 rounded-t-full overflow-hidden bg-night border border-gold/50"
          >
            {book.image?.url && (
              <img
                src={book.image.url}
                alt={book.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
          </Link>

          {/* decorative flowers around the frame */}
          <Image
            src="/images/flowers/cosmos.webp"
            alt=""
            aria-hidden="true"
            width={347}
            height={304}
            className="absolute w-24 h-auto -right-8 top-12 rotate-12 drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] pointer-events-none"
          />
          <Image
            src="/images/flowers/ranunculus.webp"
            alt=""
            aria-hidden="true"
            width={800}
            height={734}
            className="absolute w-36 h-auto -left-24 -bottom-14 brightness-90 drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] pointer-events-none"
          />
          <Image
            src="/images/flowers/peony.webp"
            alt=""
            aria-hidden="true"
            width={764}
            height={800}
            className="absolute w-20 h-auto -right-12 -bottom-8 -scale-x-100 brightness-90 drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}
