import BookList from "@/components/ui/BookList";
import type { Book } from "@/types/book";

type SearchResultsProps = {
  results: Book[];
};

export default function SearchResults({ results }: SearchResultsProps) {
  return <BookList books={results} />;
}
