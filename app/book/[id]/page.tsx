import BookInfo from "@/components/features/book/BookInfo";
import TropeChips from "@/components/features/book/TropeChips";
import SimilarBooks from "@/components/features/book/SimilarBooks";
import ReviewSection from "@/components/features/book/ReviewSection";
import Divider from "@/components/ui/Divider";

type BookPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;

  return (
    <div>
      <BookInfo />
      <Divider />
      <SimilarBooks />
      <Divider />
      <ReviewSection />
    </div>
  );
}
