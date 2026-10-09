"use client";

import ShelfBookCard from "./ShelfBookCard";
import Button from "@/components/ui/Button";
import type { Book } from "@/types/book";

// placeholder - will be replaced by the user's real Read list later
const placeholderRead: Book[] = [
  { id: "1", title: "Book title", author: "Author name", description: "" },
  { id: "2", title: "Book title", author: "Author name", description: "" },
  { id: "3", title: "Book title", author: "Author name", description: "" },
  { id: "4", title: "Book title", author: "Author name", description: "" },
];

export default function ReadShelf() {
  return (
    <section className="py-8">
      <h2 className="text-3xl mb-6">Read</h2>
      {/* filled state - shown when the user has finished books */}
      <div className="grid grid-cols-5 gap-4">
        {placeholderRead.map((book) => (
          <ShelfBookCard key={book.id} book={book} onRemove={() => {}}>
            <button className="text-xs text-gold underline cursor-pointer self-center">
              Write a review
            </button>
          </ShelfBookCard>
        ))}
      </div>
      <div className="flex justify-center mt-8">
        <Button variant="outline">Show more</Button>
      </div>
      {/* empty state - shown when no books have been marked as read yet */}
      <p className="italic text-gray-300 text-center py-8">
        No books read yet, your story starts here
      </p>
    </section>
  );
}
