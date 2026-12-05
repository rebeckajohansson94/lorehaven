import Link from "next/link";
import BookCover from "@/components/ui/BookCover";

type BookCardProps = {
  // only the fields the card shows, so books from both Hardcover and the shelves can use it.
  book: {
    id: string;
    title: string;
    author: string;
    coverUrl?: string;
  };
};

export default function BookCard({ book }: BookCardProps) {
  return (
    // group makes the cover, frame and title react when the card is hovered.
    <Link
      href={`/book/${book.id}`}
      className="group flex flex-col items-center gap-4 w-full"
    >
      {/* the cover in a gold frame that glows on hover. */}
      <div className="w-full p-2 border border-gold/40 rounded-t-full shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition duration-300 group-hover:border-gold group-hover:shadow-[0_0_30px_rgba(216,188,130,0.2)]">
        <BookCover
          coverUrl={book.coverUrl}
          title={book.title}
          className="border border-gold/30"
        />
      </div>

      <div className="flex flex-col gap-1 text-center">
        <p className="font-display italic text-xl leading-tight transition-colors duration-300 group-hover:text-gold">
          {book.title}
        </p>
        <p className="text-base text-beige/80">{book.author}</p>
      </div>
    </Link>
  );
}
