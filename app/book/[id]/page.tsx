import BookInfo from "@/components/features/book/BookInfo";
import SimilarBooks from "@/components/features/book/SimilarBooks";
import ReviewSection from "@/components/features/book/ReviewSection";
import Divider from "@/components/ui/Divider";
import { getBookById, getSimilarBooks } from "@/services/hardcover-book";
import { getLibraryBookStatus } from "@/services/library";
import {
  getAverageRating,
  getBookReviews,
  getUserReview,
} from "@/services/review";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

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

  // checks if someone is signed in, and if so, which shelf this book is on, so the shelf buttons show the right state when the page loads.
  const session = await auth.api.getSession({ headers: await headers() });
  const shelfStatus = session
    ? await getLibraryBookStatus(session.user.id, book.id)
    : null;

  // gets all reviews and Lorehaven's average rating for this book. everyone can see these, signed in or not.
  const reviews = await getBookReviews(book.id);
  const averageRating = await getAverageRating(book.id);

  // gets the signed in user's own review, so the modal can be filled in when editing. signed out users have no review.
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
