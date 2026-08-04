import CurrentlyReading from "@/components/ui/CurrentlyReading";
import TBRShelf from "@/components/features/shelves/TBRShelf";
import MyReviews from "@/components/features/shelves/MyReviews";

export default function ShelvesPage() {
  return (
    <main>
      <h1>My Shelves</h1>
      <CurrentlyReading />
      <TBRShelf />
      <MyReviews />
    </main>
  );
}
