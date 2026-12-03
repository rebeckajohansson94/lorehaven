// Lorehaven's own book type, used everywhere in the app. books from Hardcover are turned into this shape in services/hardcover.ts.
export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl?: string;
  rating?: number;
  publishedYear?: number;
  pageCount?: number;
  categories?: string[];
};
