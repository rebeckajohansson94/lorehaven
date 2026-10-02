"use client";

import Button from "@/components/ui/Button";
import { useNextObsession } from "@/hooks/useNextObsession";

export default function BookSuggestion() {
  const { book, isLoading, error, getNewBook } = useNextObsession();

  // shows a loading message while the first book suggestion is being fetched.
  if (isLoading && !book) {
    return (
      <section className="w-screen relative left-1/2 ml-[-50vw] bg-beige text-black">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p>Choosing your next obsession...</p>
        </div>
      </section>
    );
  }

  // shows an error message if the first book suggestion could not be loaded.
  if (error && !book) {
    return (
      <section className="w-screen relative left-1/2 ml-[-50vw] bg-beige text-black">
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
    <section className="w-screen relative left-1/2 ml-[-50vw] bg-beige text-black">
      <div className="max-w-6xl mx-auto px-6 flex items-center gap-16 py-20">
        <div className="flex-1 flex flex-col gap-6">
          <p className="text-sm font-medium text-gold-dark tracking-widest uppercase">
            The archive has chosen for you
          </p>

          <h2 className="text-4xl">Your next obsession</h2>

          <p className="text-gray-700 italic">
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
                className="px-4 py-2 border border-gold-dark text-gold-dark font-medium text-sm"
              >
                {genre}
              </span>
            ))}
          </div>

          <div className="flex gap-3 my-5">
            <Button variant="filled" className="bg-gold-dark! text-white!">
              Add to TBR
            </Button>

            <Button
              variant="outline"
              className="border-gold-dark! text-gold-dark! font-medium"
              onClick={getNewBook}
              disabled={isLoading}
            >
              {isLoading ? "Choosing..." : "Show another"}
            </Button>
          </div>

          {error && <p className="text-sm">{error}</p>}
        </div>

        <div className="flex flex-col items-center w-50">
          <div className="w-full aspect-2/3 rounded-t-full overflow-hidden bg-gray-300 border-2 border-gold mb-1">
            {book.image?.url && (
              <img
                src={book.image.url}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="text-center">
            <p className="font-medium">{book.title}</p>
            <p className="text-sm text-gray-600">
              {book.author_names?.[0] ?? "Unknown author"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
