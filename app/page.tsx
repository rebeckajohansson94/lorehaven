import Hero from "@/components/features/home/Hero";
import BookSuggestion from "@/components/features/home/BookSuggestion";
import BookSearch from "@/components/features/home/BookSearch";
import CurrentlyReading from "@/components/features/library/CurrentlyReading";
import { getLibraryBooks } from "@/services/library";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// async because the page checks who is signed in before it is shown.
export default async function Home() {
  // checks if someone is signed in, so their currently reading books can be shown on the home page.
  const session = await auth.api.getSession({ headers: await headers() });

  // gets the signed in user's books that are being read. signed out users have no books.
  const readingBooks = session
    ? (await getLibraryBooks(session.user.id)).filter(
        (book) => book.status === "reading",
      )
    : [];

  return (
    <main>
      <Hero />
      {/* only shown to signed in users, since it shows their own books */}
      {session && <CurrentlyReading books={readingBooks} />}
      <BookSearch />
      <BookSuggestion />
    </main>
  );
}
