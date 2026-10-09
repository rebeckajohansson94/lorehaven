import CurrentlyReading from "@/components/ui/CurrentlyReading";
import TBRShelf from "@/components/features/library/TBRShelf";
import MyReviews from "@/components/features/library/MyReviews";
import HeroLibrary from "@/components/features/library/HeroLibrary";
import Divider from "@/components/ui/Divider";
import ReadShelf from "@/components/features/library/ReadShelf";

export default function LibraryPage() {
  return (
    <main>
      <HeroLibrary />
      <CurrentlyReading />
      <Divider />
      <TBRShelf />
      <Divider />
      <ReadShelf />
      <Divider />
      <MyReviews />
    </main>
  );
}
