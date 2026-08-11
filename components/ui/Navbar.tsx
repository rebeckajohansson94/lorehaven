import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <ul className="flex">
        <li className="p-3">Lorehaven</li>
        <li className="p-3 cursor-pointer">
          <Link href="/">Home</Link>
        </li>
        <li className="p-3">
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Light behind the moon */}
            <div className="absolute w-10 h-10 rounded-full bg-[#c9a961] opacity-40 blur-md" />
            {/* Moon */}
            <div className="relative w-6 h-6 rounded-full bg-black" />
          </div>
        </li>
        <li className="p-3 cursor-pointer">
          <Link href="/shelves">My Shelves</Link>
        </li>
        <li className="p-3 cursor-pointer">
          <button>Sign in</button>
        </li>
      </ul>
    </nav>
  );
}
