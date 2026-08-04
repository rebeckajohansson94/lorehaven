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
          <div className="w-6 h-6 rounded-full bg-gray-300" />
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
