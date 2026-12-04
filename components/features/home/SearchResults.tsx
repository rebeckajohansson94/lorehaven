import BookList from "@/components/ui/BookList";
import Button from "@/components/ui/Button";
import type { Book } from "@/types/book";

type SearchResultsProps = {
  heading: string;
  results: Book[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  onLoadMore: () => void;
  onClearResults: () => void;
};

// shows one thing at a time: loading, an error, nothing or the books.
export default function SearchResults({
  heading,
  results,
  isLoading,
  error,
  hasMore,
  onLoadMore,
  onClearResults,
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <p className="text-center italic text-beige pb-24">
        Searching the archive...
      </p>
    );
  }

  if (error) {
    return <p className="text-center text-beige pb-24">{error}</p>;
  }

  if (results.length === 0) {
    return null;
  }

  return (
    <div className="pb-24">
      <h3 className="text-3xl text-gold text-center mb-8">{heading}</h3>
      <BookList books={results} />

      <div className="flex justify-center gap-4 mt-8">
        {hasMore && (
          <Button variant="outline" onClick={onLoadMore}>
            Load more
          </Button>
        )}
        <Button variant="outline" onClick={onClearResults}>
          Clear results
        </Button>
      </div>
    </div>
  );
}
