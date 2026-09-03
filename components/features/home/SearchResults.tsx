import BookList from "@/components/ui/BookList";
import Button from "@/components/ui/Button";
import type { Book } from "@/types/book";

type SearchResultsProps = {
  results: Book[];
  hasMore: boolean;
  onLoadMore: () => void;
  onClearResults: () => void;
};

export default function SearchResults({
  results,
  hasMore,
  onLoadMore,
  onClearResults,
}: SearchResultsProps) {
  return (
    <>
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
