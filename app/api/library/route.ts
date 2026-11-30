// the route for changing the signed in user's shelves in My Library: saving, moving and removing books. the buttons in the browser send their requests here, so the database is never reached directly from the browser.

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { removeLibraryBook, saveLibraryBook } from "@/services/library";
import type { LibraryBook, ShelfStatus } from "@/types/library";

// the shelves a book can be saved on. types disappear when the app runs, so a real list is needed to check what the button sent. TypeScript makes sure every word here is a valid ShelfStatus.
const shelfStatuses: ShelfStatus[] = ["tbr", "reading", "read"];

// handles POST requests to /api/library. saves a book on one of the signed in user's shelves, or moves it if it is already saved.
export async function POST(request: NextRequest) {
  // checks who is signed in, using the session cookie that the browser sends with the request.
  const session = await auth.api.getSession({ headers: request.headers });

  // only signed in users can save books.
  if (!session) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  // reads the book that the button sent in the request body.
  const book: LibraryBook = await request.json();

  // stops the request if the book is missing information or the shelf is not one of Lorehaven's shelves.
  if (
    !book.bookId ||
    !book.title ||
    !book.author ||
    !shelfStatuses.includes(book.status)
  ) {
    return NextResponse.json({ error: "Invalid book" }, { status: 400 });
  }

  try {
    // saves the book for the signed in user. the user id comes from the session, never from the request, so users can only change their own shelves.
    await saveLibraryBook(session.user.id, book);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);

    // returns a server error if the book could not be saved.
    return NextResponse.json({ error: "Could not save book" }, { status: 500 });
  }
}

// handles DELETE requests to /api/library?bookId=... and removes the book from the signed in user's shelves.
export async function DELETE(request: NextRequest) {
  // checks who is signed in, the same way as in POST.
  const session = await auth.api.getSession({ headers: request.headers });

  // only signed in users can remove books.
  if (!session) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  // gets the value after ?bookId= in the URL.
  const bookId = request.nextUrl.searchParams.get("bookId");

  // stops the request if no book id was provided.
  if (!bookId) {
    return NextResponse.json({ error: "Book id is required" }, { status: 400 });
  }

  try {
    // removes the book for the signed in user. the user id comes from the session, so users can only remove their own books.
    await removeLibraryBook(session.user.id, bookId);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);

    // returns a server error if the book could not be removed.
    return NextResponse.json(
      { error: "Could not remove book" },
      { status: 500 },
    );
  }
}
