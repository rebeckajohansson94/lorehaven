import CurrentlyReading from "@/components/ui/CurrentlyReading";
import TBRShelf from "@/components/features/library/TBRShelf";
import MyReviews from "@/components/features/library/MyReviews";
import HeroLibrary from "@/components/features/library/HeroLibrary";
import Divider from "@/components/ui/Divider";
import ReadShelf from "@/components/features/library/ReadShelf";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

// async because the page waits for Better Auth to check the session before anything is shown.
export default async function LibraryPage() {
  // checks on the server if someone is signed in. the cookie with the session is sent along with the request headers.
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // sends signed out users back to the home page, since My Library only shows the signed in user's own books.
  if (!session) {
    redirect("/");
  }

  return (
    <main>
      <HeroLibrary />
      <CurrentlyReading />
      <Divider />
      <TBRShelf />
      <Divider />
      <ReadShelf />
      <Divider />
      <MyReviews />
    </main>
  );
}
