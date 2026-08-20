import type { Trope } from "./tropeKeywords";
import type { Book } from "@/types/book";

// converts the description to lowercase, then for each selected trope, checks if any of its keywords appear in the description, the book only matches if every trope finds at least one keyword match.
export function matchesSelectedTropes(
  description: string,
  selectedTropes: Trope[],
): boolean {
  const lowerDescription = description.toLowerCase();
  return selectedTropes.every((trope) =>
    trope.keywords.some((keyword) => lowerDescription.includes(keyword)),
  );
}

// filters out books whose descriptions don't match all selected tropes.
export function filterBooksByTropes(
  books: Book[],
  selectedTropes: Trope[],
): Book[] {
  return books.filter((book) =>
    matchesSelectedTropes(book.description, selectedTropes),
  );
}
