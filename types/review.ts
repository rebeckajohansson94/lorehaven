/* a review read from the database. id comes from MySQL, and username comes from Better Auth's user table. */
export type Review = {
  id: number;
  username: string;
  bookId: string;
  title: string;
  author: string;
  rating: number;
  /* null when the user only gives stars and writes no text. */
  reviewText: string | null;
};
