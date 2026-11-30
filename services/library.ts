// handles all CRUD for the user's shelves in My Library: getting, saving, moving and removing books. this is the only file that sends queries to the library_book table in MySQL.

import { db } from "@/lib/db";
import type { LibraryBook } from "@/types/library";

// gets all books on the user's shelves, newest first. AS renames the columns so they match the LibraryBook type.
export async function getLibraryBooks(userId: string): Promise<LibraryBook[]> {
  const [rows] = await db.query(
    `SELECT book_id AS bookId, title, author, cover_url AS coverUrl, status
     FROM library_book
     WHERE user_id = ?
     ORDER BY created_at DESC`,
    [userId],
  );

  return rows as LibraryBook[];
}

// saves a book on one of the user's shelves. if the user has already saved the book, only the status is changed, so the book moves to the new shelf instead of being saved twice.
export async function saveLibraryBook(
  userId: string,
  book: LibraryBook,
): Promise<void> {
  await db.query(
    `INSERT INTO library_book (user_id, book_id, status, title, author, cover_url)
     VALUES (?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE status = ?`,
    [
      userId,
      book.bookId,
      book.status,
      book.title,
      book.author,
      book.coverUrl ?? null,
      book.status,
    ],
  );
}

// removes a book from the user's shelves. user_id is part of the query, so users can only remove their own books.
export async function removeLibraryBook(
  userId: string,
  bookId: string,
): Promise<void> {
  await db.query(
    `DELETE FROM library_book
     WHERE user_id = ? AND book_id = ?`,
    [userId, bookId],
  );
}
