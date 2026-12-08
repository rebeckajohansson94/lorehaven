// shows the given number of items (perPage) at first, and the same amount again each time "load more" is clicked. used by the search results, the reviews and My Reviews.

import { useState } from "react";

// T stands for any type of list, so the same hook works for both books and reviews.
export function usePagination<T>(items: T[], perPage: number) {
  const [visibleCount, setVisibleCount] = useState(perPage);

  // slice never returns more items than there are, so a short list is fine.
  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  function loadMore() {
    setVisibleCount((prev) => prev + perPage);
  }

  // starts from the first page again, for example after a new search.
  function reset() {
    setVisibleCount(perPage);
  }

  return { visibleItems, hasMore, loadMore, reset };
}
