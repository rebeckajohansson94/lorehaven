"use client";

import Link from "next/link";
import { useScrolled } from "@/hooks/useScrolled";

export default function Navbar() {
  // true when the user has scrolled down a bit, used to show the pill around the navbar
  const isScrolled = useScrolled();

  // scrolls back to the top, since a link to the page you're already on doesn't do anything by itself
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    // fixed so the navbar follows when you scroll
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isScrolled ? "pt-4 px-4" : "pt-0 px-0"
      }`}
    >
      {/* the padding changes together with the nav's padding, so the links stay in the same place when the pill appears */}
      <div
        className={`flex items-center justify-between w-full border transition-all duration-500 ${
          isScrolled
            ? "px-4 py-2 rounded-full bg-night/70 backdrop-blur-md border-gold/20 shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
            : "px-8 py-6 border-transparent"
        }`}
      >
        {/* left: logo, links back to the home page */}
        <Link
          href="/"
          onClick={scrollToTop}
          className="font-display italic font-medium text-3xl text-gold drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          Lorehaven
        </Link>

        {/* center: main nav + decorative moon */}
        <ul className="flex items-center gap-8 text-sm tracking-wide">
          <li>
            <Link
              href="/"
              onClick={scrollToTop}
              className="hover:text-gold transition-colors duration-300"
            >
              Home
            </Link>
          </li>

          <li aria-hidden="true">
            {/* purely decorative glowing moon */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute w-14 h-14 rounded-full bg-gold/40 blur-lg" />
              <div className="relative w-7 h-7 rounded-full bg-linear-to-br from-cream to-gold shadow-[0_0_24px_rgba(201,169,97,0.7)]" />
            </div>
          </li>

          <li>
            <Link
              href="/library"
              className="hover:text-gold transition-colors duration-300"
            >
              My Library
            </Link>
          </li>
        </ul>

        {/* right: auth area, sign in for now, will swap to an avatar circle once Better Auth is in place */}
        <button className="cursor-pointer text-sm tracking-wide text-gold hover:text-cream transition-colors duration-300">
          Sign in
        </button>
      </div>
    </nav>
  );
}
