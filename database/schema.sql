-- the shelves in My Library. one row per book a user has saved, and status tells which shelf the book is on.
CREATE TABLE library_book (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  book_id VARCHAR(50) NOT NULL,
  status ENUM('tbr', 'reading', 'read') NOT NULL,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  cover_url TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- a user can only have the same book once. moving it to another shelf changes status on the same row.
  UNIQUE KEY one_book_per_user (user_id, book_id),
  -- connects each row to a user in Better Auth's user table. if the user is deleted, their saved books are deleted too.
  FOREIGN KEY (user_id) REFERENCES `user`(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;