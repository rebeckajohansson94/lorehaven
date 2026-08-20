import type { Book } from "@/types/book";
import BookCard from "@/components/ui/BookCard";

type BookListProps = {
  books: Book[];
};

export default function BookList({ books }: BookListProps) {
  return (
    <div className="grid grid-cols-5 gap-4">
      {/* {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))} */}
    </div>
  );
}
