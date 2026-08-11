import { getFantasyBooks } from "@/services/api";

// test data page
export default async function Test2Page() {
  const books = await getFantasyBooks(10);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <h1>{books.length} books with useful description</h1>

      {books.map((book) => (
        <div key={book.id} style={{ display: "flex", gap: "1rem" }}>
          {book.coverUrl && (
            <img
              src={book.coverUrl}
              alt={book.title}
              width={120}
              height={180}
              loading="lazy"
            />
          )}

          <div>
            <h2>{book.title}</h2>
            <p>{book.author}</p>
            <p>{book.description}</p>

            <p>
              {book.rating
                ? `⭐ ${book.rating.toFixed(1)} (${book.ratingsCount ?? 0})`
                : "No Google Books rating yet"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
