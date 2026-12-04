// all CRUD for the shelves in My Library. the only file that sends queries to the library_book table.

import { db } from "@/lib/db";
import type { LibraryBook, ShelfStatus } from "@/types/library";

// gets all books on the user's shelves, newest first. AS renames the columns to match the LibraryBook type.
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

// saves a book on a shelf. if it is already saved, only the status changes, so the book moves instead of being saved twice.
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

// user_id is part of the query, so users can only remove their own books.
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

// gets which shelf a book is on, or null if the user has not saved it.
export async function getLibraryBookStatus(
  userId: string,
  bookId: string,
): Promise<ShelfStatus | null> {
  const [rows] = await db.query(
    `SELECT status
     FROM library_book
     WHERE user_id = ? AND book_id = ?`,
    [userId, bookId],
  );

  // there can only be one row per user and book, because of one_book_per_user.
  const books = rows as { status: ShelfStatus }[];

  return books[0]?.status ?? null;
}
