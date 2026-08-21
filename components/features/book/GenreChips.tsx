type GenreChipsProps = {
  genres?: string[];
};

export default function GenreChips({ genres = [] }: GenreChipsProps) {
  if (genres.length === 0) {
    return null;
  }

  return (
    <section className="py-2">
      <h2 className="text-xs text-beige tracking-widest uppercase mb-4">
        Genres & themes
      </h2>

      <div className="flex flex-wrap gap-3">
        {genres.map((genre) => (
          <span
            key={genre}
            className="px-3 py-1.5 border border-gold text-gold text-xs tracking-wide uppercase"
          >
            {genre}
          </span>
        ))}
      </div>
    </section>
  );
}
