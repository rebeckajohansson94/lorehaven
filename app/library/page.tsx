import CurrentlyReading from "@/components/features/library/CurrentlyReading";
import TBRShelf from "@/components/features/library/TBRShelf";
import ReadShelf from "@/components/features/library/ReadShelf";
import MyReviews from "@/components/features/library/MyReviews";
import HeroLibrary from "@/components/features/library/HeroLibrary";
import Divider from "@/components/ui/Divider";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getLibraryBooks } from "@/services/library";
import { getUserReviews } from "@/services/review";

// async because the page waits for Better Auth to check the session before anything is shown.
export default async function LibraryPage() {
  // checks on the server if someone is signed in.
  const session = await getSession();

  // sends signed out users back to the home page, since My Library only shows the signed in user's own books.
  if (!session) {
    redirect("/");
  }

  // gets all books on the user's shelves from the database, newest first.
  const books = await getLibraryBooks(session.user.id);

  // splits the books into the three shelves using their status.
  const readingBooks = books.filter((book) => book.status === "reading");
  const tbrBooks = books.filter((book) => book.status === "tbr");
  const readBooks = books.filter((book) => book.status === "read");

  // gets all reviews the user has written, newest first.
  const reviews = await getUserReviews(session.user.id);

  // a div instead of main, since layout.tsx already wraps every page in main and a page can only have one.
  return (
    <div>
      <HeroLibrary />
      <CurrentlyReading books={readingBooks} />
      <Divider />
      <TBRShelf books={tbrBooks} />
      <Divider />
      <ReadShelf books={readBooks} />
      <Divider />
      <MyReviews reviews={reviews} />
    </div>
  );
}
