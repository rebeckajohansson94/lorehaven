import Link from "next/link";
import type { Book } from "@/types/book";

type BookCardProps = {
  book: Book;
};

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link
      href={`/book/${book.id}`}
      className="flex flex-col items-center gap-2 w-full"
    >
      <div className="w-full aspect-2/3 rounded-t-full overflow-hidden bg-gray-300 border-2 border-gold">
        {book.coverUrl && (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="text-center">
        <p className="text-sm font-medium">{book.title}</p>
        <p className="text-xs text-gray-300">{book.author}</p>
      </div>
    </Link>
  );
}
