import BookList from "@/components/ui/BookList";
import type { Book } from "@/types/book";

type SearchResultsProps = {
  books: Book[];
};

export default function SearchResults({ books }: SearchResultsProps) {
  return <BookList books={books} />;
}
