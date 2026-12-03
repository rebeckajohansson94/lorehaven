// server actions for changing the signed in user's shelves: saving, moving and removing books. "use server" makes every function in this file run on the server, even when it is called from a component in the browser.
"use server";

import { revalidatePath } from "next/cache";
import { getSignedInUserId } from "@/lib/session";
import { removeLibraryBook, saveLibraryBook } from "@/services/library";
import type { LibraryBook, ShelfStatus } from "@/types/library";

// the shelves a book can be saved on. types disappear when the app runs, so a real list is needed to check what the browser sent.
const shelfStatuses: ShelfStatus[] = ["tbr", "reading", "read"];

// asks Next.js to load every page that shows the user's shelves again, so the change shows up right away.
function refreshShelfPages(bookId: string) {
  revalidatePath("/");
  revalidatePath("/library");
  revalidatePath(`/book/${bookId}`);
}

// saves a book on one of the user's shelves, or moves it if it is already saved. the query in services/library.ts uses ON DUPLICATE KEY UPDATE, so saving and moving is the same thing.
export async function saveLibraryBookAction(book: LibraryBook): Promise<void> {
  // stops here if nobody is signed in. the user id comes from the session, never from the browser, so users can only change their own shelves.
  const userId = await getSignedInUserId();

  // stops if the book is missing information or the shelf is not one of Lorehaven's shelves.
  if (
    !book.bookId ||
    !book.title ||
    !book.author ||
    !shelfStatuses.includes(book.status)
  ) {
    throw new Error("Invalid book");
  }

  await saveLibraryBook(userId, book);
  refreshShelfPages(book.bookId);
}

// removes a book from all of the user's shelves.
export async function removeLibraryBookAction(bookId: string): Promise<void> {
  const userId = await getSignedInUserId();

  if (!bookId) {
    throw new Error("Book id is required");
  }

  await removeLibraryBook(userId, bookId);
  refreshShelfPages(bookId);
}
