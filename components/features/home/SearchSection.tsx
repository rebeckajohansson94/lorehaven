"use client";

import Button from "@/components/ui/Button";
import { subgenres } from "@/lib/subgenres";
import type { Subgenre } from "@/lib/subgenres";

type SearchSectionProps = {
  searchText: string;
  setSearchText: (text: string) => void;
  selectedSubgenre: Subgenre | null;
  searchByText: (text: string) => void;
  selectSubgenre: (subgenre: Subgenre) => void;
  clearResults: () => void;
};

export default function SearchSection({
  searchText,
  setSearchText,
  selectedSubgenre,
  searchByText,
  selectSubgenre,
  clearResults,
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

      <p className="text-sm text-gray-400">
        Or browse the most-read books in each subgenre
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {/* creates one button for each subgenre and handles its selected state. */}
        {subgenres.map((subgenre) => {
          const isSelected = selectedSubgenre?.label === subgenre.label;

          return (
            <Button
              key={subgenre.label}
              variant={isSelected ? "filled" : "outline"}
              onClick={() => {
                if (isSelected) {
                  clearResults();
                } else {
                  selectSubgenre(subgenre);
                }
              }}
            >
              {subgenre.label}
            </Button>
          );
        })}
      </div>
    </section>
  );
}
