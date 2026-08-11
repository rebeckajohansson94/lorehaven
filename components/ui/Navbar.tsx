import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4">
      {/* left: logo, static text */}
      <span>Lorehaven</span>

      {/* center: main nav + decorative icon */}
      <ul className="flex items-center gap-6">
        <li>
          <Link href="/">Home</Link>
        </li>

        <li>
          {/* purely decorative icon */}
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute w-10 h-10 rounded-full bg-[#c9a961] opacity-40 blur-md" />
            <div className="relative w-6 h-6 rounded-full bg-black" />
          </div>
        </li>

        <li>
          <Link href="/shelves">My Shelves</Link>
        </li>
      </ul>

      {/* right: auth area - sign in for now, will swap to an avatar circle once Better Auth is in place */}
      <button className="cursor-pointer">Sign in</button>
    </nav>
  );
}
