import { notFound } from "next/navigation";
import BookInfo from "@/components/features/book/BookInfo";
import SimilarBooks from "@/components/features/book/SimilarBooks";
import ReviewSection from "@/components/features/book/ReviewSection";
import Divider from "@/components/ui/Divider";
import { getSession } from "@/lib/session";
import { getBookById, getSimilarBooks } from "@/services/hardcover";
import { getLibraryBookStatus } from "@/services/library";
import {
  getAverageRating,
  getBookReviews,
  getUserReview,
} from "@/services/review";

type BookPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;
  const book = await getBookById(id);

  // a book that does not exist is an expected error, so Next.js shows its 404 page.
  if (!book) {
    notFound();
  }

  const similarBooks = await getSimilarBooks(book);

  // the shelf is read from the database, so the shelf buttons show the right state when the page loads.
  const session = await getSession();
  const shelfStatus = session
    ? await getLibraryBookStatus(session.user.id, book.id)
    : null;

  // everyone can see the reviews and the average rating, signed in or not.
  const reviews = await getBookReviews(book.id);
  const averageRating = await getAverageRating(book.id);

  // the user's own review fills in the modal when editing.
  const userReview = session
    ? await getUserReview(session.user.id, book.id)
    : null;

  return (
    <div>
      <BookInfo
        book={book}
        shelfStatus={shelfStatus}
        averageRating={averageRating}
      />
      <Divider />
      <SimilarBooks books={similarBooks} />
      <Divider />
      <ReviewSection
        bookId={book.id}
        title={book.title}
        author={book.author}
        reviews={reviews}
        averageRating={averageRating}
        userReview={userReview}
        isSignedIn={session !== null}
      />
    </div>
  );
}
