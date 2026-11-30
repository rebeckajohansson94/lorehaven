// the three shelves in My Library. the same words are used in the status column of the library_book table.
export type ShelfStatus = "tbr" | "reading" | "read";

// a book saved on one of the user's shelves, the way the rest of the app uses it.
export type LibraryBook = {
  bookId: string;
  title: string;
  author: string;
  coverUrl?: string;
  status: ShelfStatus;
};
