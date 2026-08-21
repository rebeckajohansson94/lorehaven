import Hero from "@/components/features/home/Hero";
import BookSuggestion from "@/components/features/home/BookSuggestion";
import BookSearch from "@/components/features/home/BookSearch";
import CurrentlyReading from "@/components/ui/CurrentlyReading";

export default function Home() {
  return (
    <main>
      <Hero />
      <BookSearch />
      <CurrentlyReading />
      <BookSuggestion />
    </main>
  );
}
