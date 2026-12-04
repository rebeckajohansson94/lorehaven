// all CRUD for reviews, and the average rating for a book. the only file that sends queries to the review table.

import { db } from "@/lib/db";
import type { Review } from "@/types/review";

// kept in one place, so every review query returns the same shape as the Review type. the reviewer's name comes from the user table through the JOIN.
const reviewColumns = `
  review.id,
  user.name AS username,
  review.book_id AS bookId,
  review.title,
  review.author,
  review.rating,
  review.review_text AS reviewText
`;

// all reviews for one book, newest first. shown on the book page.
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

// all reviews the user has written, newest first. shown in My Library.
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

// the user's own review of a book, or null. fills in the modal when editing.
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

  // there can only be one row per user and book, because of one_review_per_user.
  const reviews = rows as Review[];

  return reviews[0] ?? null;
}

// Lorehaven's own average rating, rounded to one decimal, or null if nobody has reviewed the book yet.
export async function getAverageRating(bookId: string): Promise<number | null> {
  const [rows] = await db.query(
    `SELECT ROUND(AVG(rating), 1) AS average
     FROM review
     WHERE book_id = ?`,
    [bookId],
  );

  // MySQL sends the average back as text, for example "4.3", so it is turned into a number.
  const average = (rows as { average: string | null }[])[0]?.average;

  return average ? Number(average) : null;
}

// if the user has already reviewed the book, the same row is updated instead of creating a new review.
// Omit removes id and username, since MySQL creates the id and the name lives in the user table.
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

// user_id is part of the query, so users can only delete their own reviews.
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
