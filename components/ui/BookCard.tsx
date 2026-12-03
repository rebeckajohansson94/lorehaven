import Link from "next/link";
import BookCover from "@/components/ui/BookCover";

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
    // group lets the cover zoom in and the title turn gold when the whole card is hovered.
    <Link
      href={`/book/${book.id}`}
      className="group flex flex-col items-center gap-2 w-full"
    >
      {/* outer frame with a thin gold line around the cover */}
      <div className="w-full p-2 border border-gold rounded-t-full">
        <BookCover
          coverUrl={book.coverUrl}
          title={book.title}
          className="border border-gold/50"
        />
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
