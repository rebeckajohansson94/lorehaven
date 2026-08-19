import CurrentlyReading from "@/components/ui/CurrentlyReading";
import TBRShelf from "@/components/features/shelves/TBRShelf";
import MyReviews from "@/components/features/shelves/MyReviews";
import HeroShelves from "@/components/features/shelves/HeroShelves";
import Divider from "@/components/ui/Divider";
import ReadShelf from "@/components/features/shelves/ReadShelf";

export default function ShelvesPage() {
  return (
    <main>
      <HeroShelves />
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
