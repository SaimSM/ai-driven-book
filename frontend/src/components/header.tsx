// frontend/src/components/header.tsx
import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-background border-b border-border p-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold">
        AI-Native Book
      </Link>
      <nav aria-label="Main navigation">
        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="hover:text-primary">Home</Link>
          </li>
          <li>
            <Link href="/book" className="hover:text-primary">Book</Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-primary">About</Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-primary">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
