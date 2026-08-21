"use client";

import Button from "@/components/ui/Button";

import { tropeKeywords } from "@/lib/tropeKeywords";
import type { Trope } from "@/lib/tropeKeywords";

type SearchSectionProps = {
  searchText: string;
  setSearchText: (text: string) => void;
  selectedTropes: Trope[];
  searchByText: (text: string) => void;
  toggleTrope: (trope: Trope) => void;
};

export default function SearchSection({
  searchText,
  setSearchText,
  selectedTropes,
  searchByText,
  toggleTrope,
}: SearchSectionProps) {
  return (
    <section
      id="search"
      className="flex flex-col items-center text-center gap-6 py-16"
    >
      <h2 className="text-3xl">Find your next read</h2>

      <p className="text-sm text-gray-400">Search by title or author</p>

      <div className="flex w-full max-w-xl">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="A Court of Thorns and Roses, Sarah J. Maas..."
          className="flex-1 px-4 py-3 bg-transparent border border-gold text-white placeholder:text-gray-500"
        />

        <Button onClick={() => searchByText(searchText)}>Search</Button>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {/* checks if this trope is already selected */}
        {tropeKeywords.map((trope) => {
          const isSelected = selectedTropes.some(
            (t) => t.label === trope.label,
          );

          return (
            <Button
              key={trope.label}
              variant={isSelected ? "filled" : "outline"}
              onClick={() => toggleTrope(trope)}
            >
              {trope.label}
            </Button>
          );
        })}
      </div>
    </section>
  );
}
