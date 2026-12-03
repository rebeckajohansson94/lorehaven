"use client";

import Image from "next/image";
import Link from "next/link";
import { Diamond } from "lucide-react";
import Button from "@/components/ui/Button";
import BookCover from "@/components/ui/BookCover";
import Fireflies from "@/components/ui/Fireflies";
import { useBookSuggestion } from "@/hooks/useBookSuggestion";

export default function BookSuggestion() {
  const {
    book,
    isLoading,
    error,
    getNewBook,
    isSaving,
    saveError,
    isAdded,
    addToTbr,
  } = useBookSuggestion();

  // shown while the first book is loading, or the error if it could not be loaded.
  if (!book) {
    return (
      <section className="text-cream">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <p>{error ?? "Choosing a book for you..."}</p>
        </div>
      </section>
    );
  }

  return (
    // full width section with a soft golden glow behind the book.
    <section className="w-screen relative left-1/2 ml-[-50vw] overflow-hidden text-cream bg-[radial-gradient(ellipse_40%_50%_at_72%_50%,rgba(216,188,130,0.13),transparent_70%)]">
      {/* a faint diagonal beam of light that fades out at the top and bottom. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(115deg,transparent_35%,rgba(216,188,130,0.07)_50%,transparent_62%)] mask-[linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      />

      {/* small glowing fireflies spread over the section. */}
      <Fireflies />

      {/* a mossy branch hanging in from the right, only shown on bigger screens. */}
      <Image
        src="/images/branch.webp"
        alt=""
        aria-hidden="true"
        width={1400}
        height={368}
        className="hidden md:block absolute top-4 -right-20 w-6xl max-w-none h-auto -scale-x-100 brightness-75 pointer-events-none"
      />

      {/* the content, placed above the decoration. */}
      <div className="relative max-w-7xl mx-auto px-6 flex items-center gap-20 py-28">
        <div className="flex-1 flex flex-col gap-7">
          <div className="flex flex-col gap-1">
            <p className="font-display italic text-xl text-gold">
              Tonight&apos;s pick
            </p>
            <h2 className="text-6xl text-cream">Lorehaven suggests</h2>
          </div>

          <div className="flex flex-col gap-1">
            <Link
              href={`/book/${book.id}`}
              className="font-display italic text-4xl hover:text-gold transition-colors duration-300"
            >
              {book.title}
            </Link>
            <p className="text-beige">
              {book.author}
              {book.publishedYear && ` · ${book.publishedYear}`}
            </p>
          </div>

          {/* the description as a short quote, cut after 300 characters. */}
          <p className="font-display italic text-xl leading-relaxed text-cream/90 max-w-xl">
            &ldquo;
            {book.description.length > 300
              ? `${book.description.slice(0, 300).trim()}...`
              : book.description}
            &rdquo;
          </p>

          {/* up to four genres, each with a small gold diamond. */}
          <div className="flex flex-wrap gap-3">
            {book.categories?.slice(0, 4).map((genre) => (
              <span
                key={genre}
                className="flex items-center gap-2 px-4 py-2 border border-gold/40 bg-ink/20 text-cream text-sm"
              >
                <Diamond
                  size={8}
                  className="text-gold fill-gold"
                  aria-hidden="true"
                />
                {genre}
              </span>
            ))}
          </div>

          {/* add to TBR is disabled while saving and after the book is added. */}
          <div className="flex gap-3 mt-2">
            <Button
              variant="filled"
              onClick={addToTbr}
              disabled={isSaving || isAdded}
            >
              {isAdded ? "Added to TBR" : "Add to TBR"}
            </Button>

            <Button variant="outline" onClick={getNewBook} disabled={isLoading}>
              {isLoading ? "Choosing..." : "Show another"}
            </Button>
          </div>

          {error && <p className="text-sm">{error}</p>}
          {saveError && <p className="text-sm">{saveError}</p>}
        </div>

        <div className="w-86 shrink-0 p-2 border border-gold/60 rounded-t-full shadow-[0_30px_60px_rgba(0,0,0,0.55)]">
          <Link href={`/book/${book.id}`} className="group block">
            <BookCover
              coverUrl={book.coverUrl}
              title={book.title}
              className="border border-gold/40"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
