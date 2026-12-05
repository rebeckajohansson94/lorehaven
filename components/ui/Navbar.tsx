"use client";

import Link from "next/link";
import { useScrolled } from "@/hooks/useScrolled";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  // true when the user has scrolled down a bit, shows the pill around the navbar.
  const isScrolled = useScrolled();
  const { user, isPending, signInWithGoogle, signOut } = useAuth();

  // a link to the page you are already on does nothing, so this scrolls back to the top.
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    // fixed so the navbar follows when you scroll.
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isScrolled ? "pt-4 px-4" : "pt-0 px-0"
      }`}
    >
      {/* three equal columns keep the links in the middle of the screen. turns into a pill when scrolled. */}
      <div
        className={`grid grid-cols-3 items-center w-full border transition-all duration-500 ${
          isScrolled
            ? "px-4 py-2 rounded-full bg-night/70 backdrop-blur-md border-gold/20 shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
            : "px-8 py-6 border-transparent"
        }`}
      >
        <Link
          href="/"
          onClick={scrollToTop}
          className="justify-self-start font-display italic font-medium text-3xl text-gold drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          Lorehaven
        </Link>

        {/* center: the links with the fireflies between. the link columns are equally wide, so the fireflies always stay in the middle. */}
        <ul className="justify-self-center grid grid-cols-[1fr_auto_1fr] items-center gap-8 text-base tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          <li className="justify-self-end">
            <Link
              href="/"
              onClick={scrollToTop}
              className="hover:text-gold transition-colors duration-300"
            >
              Home
            </Link>
          </li>

          {/* three small fireflies between the links, like the ones on the rest of the page. */}
          <li aria-hidden="true" className="relative w-10 h-10">
            <span className="absolute left-2 top-5 size-1.5 rounded-full bg-gold shadow-[0_0_12px_4px_rgba(216,188,130,0.5)]" />
            <span className="absolute left-5 top-2 size-2 rounded-full bg-gold shadow-[0_0_12px_4px_rgba(216,188,130,0.5)]" />
            <span className="absolute left-7.5 top-6 size-1 rounded-full bg-gold opacity-80 shadow-[0_0_12px_4px_rgba(216,188,130,0.5)]" />
          </li>

          {/* My Library when signed in, Sign in when signed out. hidden while the login is checked, so it doesn't flicker. */}
          <li className={`justify-self-start ${isPending ? "invisible" : ""}`}>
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

        <div className="justify-self-end flex items-center gap-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          {user && (
            <>
              {user.image && (
                // no-referrer, since Google sometimes blocks profile pictures on other websites.
                <img
                  src={user.image}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full border border-gold/50 object-cover"
                />
              )}

              <button
                onClick={signOut}
                className="cursor-pointer text-base tracking-wide hover:text-gold transition-colors duration-300"
              >
                Sign out
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
