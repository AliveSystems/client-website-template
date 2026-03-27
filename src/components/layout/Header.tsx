// Site header — replace [COMPANY_NAME] and nav links as needed
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold">[COMPANY_NAME]</Link>
      <nav className="flex gap-6 text-sm font-medium text-gray-600">
        <Link href="/services">Services</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
