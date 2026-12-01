import BookList from "@/components/ui/BookList";
import Button from "@/components/ui/Button";
import type { Book } from "@/types/book";

type SearchResultsProps = {
  heading: string;
  results: Book[];
  hasMore: boolean;
  onLoadMore: () => void;
  onClearResults: () => void;
};

export default function SearchResults({
  heading,
  results,
  hasMore,
  onLoadMore,
  onClearResults,
}: SearchResultsProps) {
  return (
    <>
      {/* tells the user what the list shows, so it is clear even after scrolling past the subgenre cards. */}
      {results.length > 0 && (
        <h3 className="text-3xl text-gold text-center mb-8">{heading}</h3>
      )}
      <BookList books={results} />
      <div className="flex justify-center gap-4 mt-8">
        {hasMore && (
          <Button variant="outline" onClick={onLoadMore}>
            Load more
          </Button>
        )}
        {results.length > 0 && (
          <Button variant="outline" onClick={onClearResults}>
            Clear results
          </Button>
        )}
      </div>
    </>
  );
}
