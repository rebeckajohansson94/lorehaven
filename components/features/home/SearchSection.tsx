import Button from "@/components/ui/Button";

// placeholder tropes - will come from a shared list once trope-matching logic exists
const placeholderTropes = [
  "All",
  "Fae",
  "Dragons",
  "Romance",
  "Epic quest",
  "War",
  "Werewolves",
  "Vampires",
  "Trials",
  "Adventure",
];

export default function SearchSection() {
  return (
    <section
      id="search"
      className="flex flex-col items-center text-center gap-6 py-16"
    >
      <h2 className="text-3xl">Find your next read</h2>
      <p className="text-sm text-gray-400">Search by title, author, or trope</p>

      <div className="flex w-full max-w-xl">
        <input
          type="text"
          placeholder="A Court of Thorns and Roses, enemies to lovers, fae..."
          className="flex-1 px-4 py-3 bg-transparent border border-gold text-white placeholder:text-gray-500"
        />
        <Button>Search</Button>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {placeholderTropes.map((trope) => (
          <Button key={trope}>{trope}</Button>
        ))}
      </div>
    </section>
  );
}
