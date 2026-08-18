const placeholderTropes = [
  "Fae",
  "Enemies to lovers",
  "Vampires",
  "Deadly trials",
  "Quest",
];

export default function TropeChips() {
  return (
    <section className="py-2">
      <h2 className="text-xs text-beige tracking-widest uppercase mb-4">
        Tropes in this book
      </h2>

      <div className="flex flex-wrap gap-3">
        {placeholderTropes.map((trope) => (
          <span
            key={trope}
            className="px-3 py-1.5 border border-gold text-gold text-xs tracking-wide uppercase"
          >
            {trope}
          </span>
        ))}
      </div>
    </section>
  );
}
