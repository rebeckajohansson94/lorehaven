import BookList from "@/components/ui/BookList";
import type { Book } from "@/types/book";

type SimilarBooksProps = {
  books: Book[];
};

export default function SimilarBooks({ books }: SimilarBooksProps) {
  return (
    <section className="py-8">
      <p className="text-sm italic text-gold mb-3">You might also love</p>
      <h2 className="text-3xl mb-6">Similar books</h2>

      <BookList books={books} />
    </section>
  );
}
