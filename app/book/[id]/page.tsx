import BookInfo from "@/components/features/book/BookInfo";
import SimilarBooks from "@/components/features/book/SimilarBooks";
import ReviewSection from "@/components/features/book/ReviewSection";
import Divider from "@/components/ui/Divider";
import { getBookById, getSimilarBooks } from "@/services/hardcover-book";

type BookPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;

  // gets the selected book from Hardcover.
  const book = await getBookById(id);

  // stops here if no book was found.
  if (!book) {
    return <p>Book not found.</p>;
  }

  // gets four similar books based on one of the book's genres.
  const similarBooks = await getSimilarBooks(book);

  return (
    <div>
      <BookInfo book={book} />
      <Divider />
      <SimilarBooks books={similarBooks} />
      <Divider />
      <ReviewSection />
    </div>
  );
}
