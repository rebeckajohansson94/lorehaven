import Hero from "@/components/features/home/Hero";
import BookSuggestion from "@/components/features/home/BookSuggestion";
import SearchSection from "@/components/features/home/SearchSection";
import SearchResults from "@/components/features/home/SearchResults";
import CurrentlyReading from "@/components/ui/CurrentlyReading";

export default function Home() {
  return (
    <main>
      <Hero />
      <SearchSection />
      <SearchResults />
      <CurrentlyReading />
      <BookSuggestion />
    </main>
  );
}
