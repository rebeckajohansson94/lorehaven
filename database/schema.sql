/* the shelves in My Library. one row per book a user has saved, and status tells which shelf the book is on. */
CREATE TABLE library_book (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  book_id VARCHAR(50) NOT NULL,
  status ENUM('tbr', 'reading', 'read') NOT NULL,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  cover_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  /* a user can only have the same book once. moving it to another shelf changes status on the same row. */
  UNIQUE KEY one_book_per_user (user_id, book_id),
  /* connects each row to a user in Better Auth's user table. if the user is deleted, their saved books are deleted too. */
  FOREIGN KEY (user_id) REFERENCES `user`(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

/* the reviews users write. one row per review, and a user can only review the same book once. */
CREATE TABLE review (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  book_id VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  /* the star rating from 1 to 5. CHECK stops any other number from being saved. */
  rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  /* the written review is optional, so a user can rate a book without writing anything. */
  review_text TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  /* a user can only have one review per book. writing again updates the same row. */
  UNIQUE KEY one_review_per_user (user_id, book_id),
  /* connects each review to a user in Better Auth's user table. if the user is deleted, their reviews are deleted too. */
  FOREIGN KEY (user_id) REFERENCES `user`(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;