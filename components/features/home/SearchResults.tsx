import BookList from "@/components/ui/BookList";
import Button from "@/components/ui/Button";
import type { Book } from "@/types/book";

type SearchResultsProps = {
  results: Book[];
  hasMore: boolean;
  onLoadMore: () => void;
};

export default function SearchResults({
  results,
  hasMore,
  onLoadMore,
}: SearchResultsProps) {
  return (
    <>
      <BookList books={results} />
      {hasMore && (
        <div className="flex justify-center mt-8">
          <Button variant="outline" onClick={onLoadMore}>
            Load more
          </Button>
        </div>
      )}
    </>
  );
}
