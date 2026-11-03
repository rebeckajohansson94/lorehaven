import { useEffect, useState } from "react";

// returns true when the page has been scrolled further down than the given distance (in pixels).
export function useScrolled(distance = 50) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // checks how far the page is scrolled
    function handleScroll() {
      setIsScrolled(window.scrollY > distance);
    }

    // runs once on load too, in case the page is already scrolled after a refresh
    handleScroll();
    window.addEventListener("scroll", handleScroll);

    // removes the listener when the component using the hook is removed from the page
    return () => window.removeEventListener("scroll", handleScroll);
  }, [distance]);

  return isScrolled;
}
