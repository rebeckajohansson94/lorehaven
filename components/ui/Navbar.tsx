"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const isScrolled = useScrolled();
  const { user, isPending, signInWithGoogle, signOut } = useAuth();

  // a link to the page you are already on does nothing, so this scrolls back to the top.
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isScrolled ? "pt-4 px-4" : "pt-0 px-0"
      }`}
    >
      {/* on mobile the logo takes the free space, so the links end up on the right. centered links from md. */}
      <div
        className={`grid grid-cols-[1fr_auto_auto] md:grid-cols-3 items-center gap-5 md:gap-0 w-full border transition-all duration-500 ${
          isScrolled
            ? "px-4 py-2 rounded-full bg-night/70 backdrop-blur-md border-gold/20 shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
            : "px-5 py-5 md:px-8 md:py-6 border-transparent"
        }`}
      >
        <Link
          href="/"
          onClick={scrollToTop}
          className="justify-self-start font-display italic font-medium text-2xl md:text-3xl text-gold drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          Lorehaven
        </Link>

        {/* the link columns are equally wide, so the fireflies always stay in the middle. */}
        <ul className="md:justify-self-center flex gap-5 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 items-center text-base tracking-wide whitespace-nowrap drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          <li className="md:justify-self-end">
            <Link
              href="/"
              onClick={scrollToTop}
              className="hover:text-gold transition-colors duration-300"
            >
              Home
            </Link>
          </li>

          <li aria-hidden="true" className="hidden md:block relative w-10 h-10">
            <span className="absolute left-2 top-5 size-1.5 rounded-full bg-gold shadow-[0_0_12px_4px_rgba(216,188,130,0.5)]" />
            <span className="absolute left-5 top-2 size-2 rounded-full bg-gold shadow-[0_0_12px_4px_rgba(216,188,130,0.5)]" />
            <span className="absolute left-7.5 top-6 size-1 rounded-full bg-gold opacity-80 shadow-[0_0_12px_4px_rgba(216,188,130,0.5)]" />
          </li>

          {/* hidden while the login is checked, so it doesn't flicker between Sign in and My Library. */}
          <li
            className={`md:justify-self-start ${isPending ? "invisible" : ""}`}
          >
            {user ? (
              <Link
                href="/library"
                className="hover:text-gold transition-colors duration-300"
              >
                My Library
              </Link>
            ) : (
              <button
                onClick={signInWithGoogle}
                className="cursor-pointer hover:text-gold transition-colors duration-300"
              >
                Sign in
              </button>
            )}
          </li>
        </ul>

        <div className="justify-self-end flex items-center gap-3 md:gap-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          {user && (
            <>
              {user.image && (
                // Google sometimes blocks profile pictures on other websites without no-referrer.
                <img
                  src={user.image}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="hidden sm:block w-9 h-9 rounded-full border border-gold/50 object-cover"
                />
              )}

              {/* an icon on mobile, sr-only keeps the text for screen readers. */}
              <button
                onClick={signOut}
                className="cursor-pointer flex items-center text-base tracking-wide hover:text-gold transition-colors duration-300"
              >
                <LogOut aria-hidden className="size-5 md:hidden" />
                <span className="sr-only md:not-sr-only">Sign out</span>
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
