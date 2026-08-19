"use client";

import ShelfBookCard from "./ShelfBookCard";
import Button from "@/components/ui/Button";
import type { Book } from "@/types/book";

// placeholder - will be replaced by the user's real TBR list later
const placeholderTBR: Book[] = [
  { id: "1", title: "Book title", author: "Author name", description: "" },
  { id: "2", title: "Book title", author: "Author name", description: "" },
  { id: "3", title: "Book title", author: "Author name", description: "" },
  { id: "4", title: "Book title", author: "Author name", description: "" },
];

export default function TBRShelf() {
  return (
    <section className="py-8">
      <h2 className="text-3xl mb-6">To be read &middot; TBR</h2>

      {/* filled state - shown when the user has books on their TBR */}
      <div className="grid grid-cols-5 gap-4">
        {placeholderTBR.map((book) => (
          <ShelfBookCard key={book.id} book={book} onRemove={() => {}}>
            <button className="text-xs text-gold underline cursor-pointer self-center">
              Mark as read
            </button>
          </ShelfBookCard>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <Button variant="outline">Show more</Button>
      </div>

      {/* empty state - shown when the TBR list is empty */}
      <p className="italic text-gray-300 text-center py-8">
        No books added to your TBR yet
      </p>
    </section>
  );
}
