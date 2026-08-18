// type used overall in the application
export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl?: string;
  rating?: number;
  ratingsCount?: number;
  publishedYear?: number;
  pageCount?: number;
  publisher?: string;
  categories?: string[];
};
