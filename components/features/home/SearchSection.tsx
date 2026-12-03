"use client";

import { Search } from "lucide-react";
import Button from "@/components/ui/Button";
import Fireflies from "@/components/ui/Fireflies";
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
    <section id="search" className="flex flex-col gap-14 pt-12 pb-24">
      {/* heading on the left and search field on the right, stacked on small screens. */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div className="flex flex-col gap-1">
          <p className="font-display italic text-xl text-gold">
            Search the archive
          </p>
          <h2 className="text-5xl md:text-6xl text-cream">
            Find your next read
          </h2>
        </div>

        {/* the search field and button in one frame. */}
        <div className="flex items-center w-full md:max-w-lg p-2 border border-gold/40 bg-ink/40 focus-within:border-gold transition-colors duration-300">
          <Search size={18} className="ml-3 text-beige/60" aria-hidden="true" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by title or author"
            aria-label="Search by title or author"
            className="flex-1 px-3 py-2 bg-transparent text-cream placeholder:text-beige/60 focus:outline-none"
          />
          <Button variant="filled" onClick={() => searchByText(searchText)}>
            Search
          </Button>
        </div>
      </div>

      {/* the text with a fading gold line on each side. */}
      <div className="flex items-center gap-6">
        <span className="flex-1 h-px bg-linear-to-r from-transparent to-gold/40" />
        <p className="font-display italic text-xl text-beige">
          or browse the most-read books in each subgenre
        </p>
        <span className="flex-1 h-px bg-linear-to-l from-transparent to-gold/40" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {/* one arch for each subgenre. clicking the selected arch again clears the results. */}
        {subgenres.map((subgenre) => {
          const isSelected = selectedSubgenre?.name === subgenre.name;

          return (
            <button
              key={subgenre.name}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                if (isSelected) {
                  clearResults();
                } else {
                  selectSubgenre(subgenre);
                }
              }}
              className="group cursor-pointer"
            >
              {/* the outer arch frame, gold when selected. */}
              <div
                className={`p-2 rounded-t-full border transition duration-300 ${
                  isSelected
                    ? "border-gold shadow-[0_0_40px_rgba(216,188,130,0.25)]"
                    : "border-gold/30 group-hover:border-gold/70"
                }`}
              >
                {/* the inner arch with a warm light from the bottom, stronger when selected. */}
                <div
                  className={`relative overflow-hidden flex items-center justify-center aspect-4/5 px-4 rounded-t-full border border-gold/15 bg-ink transition duration-500 ${
                    isSelected
                      ? "bg-[radial-gradient(ellipse_85%_55%_at_50%_100%,rgba(216,188,130,0.32),transparent_70%)]"
                      : "bg-[radial-gradient(ellipse_85%_55%_at_50%_100%,rgba(216,188,130,0.16),transparent_70%)]"
                  }`}
                >
                  {/* fireflies on hover, always shown on the selected arch. */}
                  <Fireflies
                    className={
                      isSelected
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }
                  />

                  {/* the name placed above the fireflies. */}
                  <span
                    className={`relative font-display italic text-3xl md:text-4xl leading-tight text-center transition duration-300 ${
                      isSelected
                        ? "text-gold drop-shadow-[0_0_16px_rgba(216,188,130,0.5)]"
                        : "text-cream group-hover:text-gold"
                    }`}
                  >
                    {subgenre.name}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
