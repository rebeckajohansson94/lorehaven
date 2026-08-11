import { getFantasyBooks } from "@/services/api";
import BookList from "@/components/ui/BookList";

export default async function Test2Page() {
  const books = await getFantasyBooks(10);

  return (
    <div className="flex flex-col gap-10">
      <BookList books={books} />

      <h1>test data</h1>
      {books.map((book) => (
        <div key={book.id}>
          <p className="font-medium">{book.title}</p>
          <p>{book.description}</p>
          <p>
            {book.rating
              ? `⭐ ${book.rating.toFixed(1)} (${book.ratingsCount ?? 0})`
              : "Inget Google Books-betyg"}
          </p>
        </div>
      ))}
    </div>
  );
}
