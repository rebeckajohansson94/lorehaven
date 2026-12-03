// handles all CRUD for reviews: getting, saving, editing and deleting them, and the average rating for a book. this is the only file that sends queries to the review table in MySQL.

import { db } from "@/lib/db";
import type { Review } from "@/types/review";

// the columns every review query asks for. kept in one place so all queries return the same shape as the Review type. the reviewer's name comes from Better Auth's user table through the JOIN.
const reviewColumns = `
  review.id,
  user.name AS username,
  review.book_id AS bookId,
  review.title,
  review.author,
  review.rating,
  review.review_text AS reviewText
`;

// gets all reviews for one book, newest first. shown on the book page.
export async function getBookReviews(bookId: string): Promise<Review[]> {
  const [rows] = await db.query(
    `SELECT ${reviewColumns}
     FROM review
     JOIN \`user\` ON user.id = review.user_id
     WHERE review.book_id = ?
     ORDER BY review.created_at DESC`,
    [bookId],
  );

  return rows as Review[];
}

// gets all reviews the user has written, newest first. shown in My Library.
export async function getUserReviews(userId: string): Promise<Review[]> {
  const [rows] = await db.query(
    `SELECT ${reviewColumns}
     FROM review
     JOIN \`user\` ON user.id = review.user_id
     WHERE review.user_id = ?
     ORDER BY review.created_at DESC`,
    [userId],
  );

  return rows as Review[];
}

// gets the user's own review of one book, or null if they have not reviewed it. used to fill in the modal when editing.
export async function getUserReview(
  userId: string,
  bookId: string,
): Promise<Review | null> {
  const [rows] = await db.query(
    `SELECT ${reviewColumns}
     FROM review
     JOIN \`user\` ON user.id = review.user_id
     WHERE review.user_id = ? AND review.book_id = ?`,
    [userId, bookId],
  );

  // there can only be one row per user and book because of one_review_per_user.
  const reviews = rows as Review[];

  return reviews[0] ?? null;
}

// gets Lorehaven's own average rating for a book, rounded to one decimal, or null if nobody has reviewed it yet.
export async function getAverageRating(bookId: string): Promise<number | null> {
  const [rows] = await db.query(
    `SELECT ROUND(AVG(rating), 1) AS average
     FROM review
     WHERE book_id = ?`,
    [bookId],
  );

  // MySQL sends the average back as text, for example "4.3", so it is turned into a number.
  const average = (rows as { average: string | null }[])[0]?.average;

  return average === null || average === undefined ? null : Number(average);
}

// saves a review. if the user has already reviewed the book, the rating and text are updated on the same row instead of creating a new review.
// Omit takes the Review type without id and username, since MySQL creates the id and the name already lives in the user table.
export async function saveReview(
  userId: string,
  review: Omit<Review, "id" | "username">,
): Promise<void> {
  await db.query(
    `INSERT INTO review (user_id, book_id, title, author, rating, review_text)
     VALUES (?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE rating = ?, review_text = ?`,
    [
      userId,
      review.bookId,
      review.title,
      review.author,
      review.rating,
      review.reviewText,
      review.rating,
      review.reviewText,
    ],
  );
}

// deletes the user's review of a book. user_id is part of the query, so users can only delete their own reviews.
export async function deleteReview(
  userId: string,
  bookId: string,
): Promise<void> {
  await db.query(
    `DELETE FROM review
     WHERE user_id = ? AND book_id = ?`,
    [userId, bookId],
  );
}
