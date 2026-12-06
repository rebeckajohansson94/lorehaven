import CurrentlyReading from "@/components/features/library/CurrentlyReading";
import TBRShelf from "@/components/features/library/TBRShelf";
import ReadShelf from "@/components/features/library/ReadShelf";
import MyReviews from "@/components/features/library/MyReviews";
import HeroLibrary from "@/components/features/library/HeroLibrary";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getLibraryBooks } from "@/services/library";
import { getUserReviews } from "@/services/review";

// async, since the page waits for the session and the database before it is shown.
export default async function LibraryPage() {
  const session = await getSession();

  // My Library only shows the signed in user's own books, so signed out users are sent home.
  if (!session) {
    redirect("/");
  }

  const books = await getLibraryBooks(session.user.id);
  const readingBooks = books.filter((book) => book.status === "reading");
  const tbrBooks = books.filter((book) => book.status === "tbr");
  const readBooks = books.filter((book) => book.status === "read");
  const reviews = await getUserReviews(session.user.id);

  // a div instead of main, since layout.tsx already wraps every page in main and a page can only have one.
  return (
    <div>
      <HeroLibrary />
      <CurrentlyReading books={readingBooks} />
      <TBRShelf books={tbrBooks} />
      <ReadShelf books={readBooks} />
      <MyReviews reviews={reviews} />
    </div>
  );
}
