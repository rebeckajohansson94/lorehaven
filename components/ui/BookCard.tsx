import Link from "next/link";

type BookCardProps = {
  // only the fields the card shows, so both books from Hardcover and books from the shelves can use it.
  book: {
    id: string;
    title: string;
    author: string;
    coverUrl?: string;
  };
};
export default function BookCard({ book }: BookCardProps) {
  return (
    <Link
      href={`/book/${book.id}`}
      className="group flex flex-col items-center gap-2 w-full"
    >
      {/* outer frame with a thin gold line */}
      <div className="w-full p-2 border border-gold rounded-t-full">
        {/* the cover itself, zooms in a little on hover */}
        <div className="w-full aspect-2/3 rounded-t-full overflow-hidden bg-night border border-gold/50">
          {book.coverUrl && (
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </div>
      </div>

      <div className="text-center">
        <p className="font-medium transition-colors duration-300 group-hover:text-gold">
          {book.title}
        </p>
        <p className="text-sm text-beige">{book.author}</p>
      </div>
    </Link>
  );
}
