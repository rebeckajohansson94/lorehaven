// server actions for saving, moving and removing books on the user's shelves. "use server" makes them run on the server, even when they are called from the browser.
"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/session";
import { removeLibraryBook, saveLibraryBook } from "@/services/library";
import type { ActionResult } from "@/types/action";
import type { LibraryBook, ShelfStatus } from "@/types/library";

// types disappear when the app runs, so a real list is needed to check the shelf the browser sent.
const shelfStatuses: ShelfStatus[] = ["tbr", "reading", "read"];

// loads the pages that show the shelves again, so the change shows up right away.
function refreshShelfPages(bookId: string) {
  revalidatePath("/");
  revalidatePath("/library");
  revalidatePath(`/book/${bookId}`);
}

// saves a book on a shelf, or moves it if it is already saved, since the query uses ON DUPLICATE KEY UPDATE.
export async function saveLibraryBookAction(
  book: LibraryBook,
): Promise<ActionResult> {
  const session = await getSession();

  // expected errors are returned as an answer instead of thrown, as Next.js recommends.
  if (!session) {
    return { error: "Please sign in to save books." };
  }

  if (
    !book.bookId ||
    !book.title ||
    !book.author ||
    !shelfStatuses.includes(book.status)
  ) {
    return { error: "This book could not be saved." };
  }

  // the user id comes from the session, never from the browser, so users can only change their own shelves.
  await saveLibraryBook(session.user.id, book);
  refreshShelfPages(book.bookId);

  return {};
}

// removes a book from the user's shelves.
export async function removeLibraryBookAction(
  bookId: string,
): Promise<ActionResult> {
  const session = await getSession();

  if (!session) {
    return { error: "Please sign in to change your shelves." };
  }

  if (!bookId) {
    return { error: "This book could not be removed." };
  }

  await removeLibraryBook(session.user.id, bookId);
  refreshShelfPages(bookId);

  return {};
}
