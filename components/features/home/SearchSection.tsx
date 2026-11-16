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
      {/* groups the eyebrow and heading so they sit closer together. */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-gold tracking-widest uppercase">
          Search the archive
        </p>
        <h2 className="text-4xl text-gold">Find your next read</h2>
      </div>

      <p className="text-beige">Search by title or author</p>

      <div className="flex w-full max-w-xl">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="A Court of Thorns and Roses, Sarah J. Maas..."
          className="flex-1 px-4 py-3 bg-transparent border border-gold/50 text-cream placeholder:text-beige/50 focus:outline-none focus:border-gold transition-colors duration-300"
        />
        <Button onClick={() => searchByText(searchText)}>Search</Button>
      </div>

      {/* adds a thin gold line on each side of the text. */}
      <div className="flex items-center gap-4 w-full max-w-xl mt-4">
        <span className="flex-1 h-px bg-gold/30" />
        <p className="text-sm text-beige">
          Or browse the most-read books in each subgenre
        </p>
        <span className="flex-1 h-px bg-gold/30" />
      </div>

      <div className="flex w-full max-w-xl gap-3">
        {/* creates one button for each subgenre and handles its selected state. */}
        {subgenres.map((subgenre) => {
          const isSelected = selectedSubgenre?.label === subgenre.label;

          return (
            <Button
              key={subgenre.label}
              variant={isSelected ? "filled" : "outline"}
              className="flex-1 px-2!"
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
