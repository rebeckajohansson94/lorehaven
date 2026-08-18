import BookList from "@/components/ui/BookList";
import type { Book } from "@/types/book";

// placeholder data
const placeholderBooks: Book[] = [
  { id: "1", title: "Book title", author: "Author", description: "" },
  { id: "2", title: "Book title", author: "Author", description: "" },
  { id: "3", title: "Book title", author: "Author", description: "" },
  { id: "4", title: "Book title", author: "Author", description: "" },
  { id: "5", title: "Book title", author: "Author", description: "" },
];

export default function SimilarBooks() {
  return (
    <section className="py-8">
      <p className="text-sm italic text-gold mb-3">You might also love</p>
      <h2 className="text-3xl mb-6">Similar books</h2>

      <BookList books={placeholderBooks} />
    </section>
  );
}
