import BookList from "@/components/ui/BookList";
import type { Book } from "@/types/book";

type SimilarBooksProps = {
  books: Book[];
};

export default function SimilarBooks({ books }: SimilarBooksProps) {
  return (
    <section className="flex flex-col gap-12 py-16">
      <div className="flex flex-col gap-1">
        <p className="font-display italic text-2xl text-gold">
          You might also love
        </p>
        <h2 className="text-5xl md:text-6xl text-cream">Similar books</h2>
      </div>

      <BookList books={books} />
    </section>
  );
}
