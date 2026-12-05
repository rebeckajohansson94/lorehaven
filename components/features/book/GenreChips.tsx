import { Diamond } from "lucide-react";

type GenreChipsProps = {
  genres?: string[];
};

export default function GenreChips({ genres = [] }: GenreChipsProps) {
  if (genres.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-display italic text-2xl text-gold">Genres</h2>

      {/* each genre with a small gold diamond. */}
      <div className="flex flex-wrap gap-3">
        {genres.map((genre) => (
          <span
            key={genre}
            className="flex items-center gap-2 px-4 py-2 border border-gold/40 bg-ink/20 text-cream text-sm"
          >
            <Diamond
              size={8}
              className="text-gold fill-gold"
              aria-hidden="true"
            />
            {genre}
          </span>
        ))}
      </div>
    </div>
  );
}
