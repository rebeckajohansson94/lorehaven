import BookInfo from "@/components/features/book/BookInfo";
import SimilarBooks from "@/components/features/book/SimilarBooks";
import ReviewSection from "@/components/features/book/ReviewSection";
import Divider from "@/components/ui/Divider";
import { getBookById } from "@/services/hardcover-book";

type BookPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;

  const book = await getBookById(id);

  console.log(book);

  return (
    <div>
      <BookInfo book={book} />
      <Divider />
      <SimilarBooks />
      <Divider />
      <ReviewSection />
    </div>
  );
}
