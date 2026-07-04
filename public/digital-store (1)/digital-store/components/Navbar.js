import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-white/10 sticky top-0 z-40 backdrop-blur bg-ink/90">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-display italic text-xl sm:text-2xl tracking-tight">
          The Plate &amp; Page
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-gold transition-colors">
            Catalog
          </Link>
          <Link
            href="/admin/login"
            className="text-paper/50 hover:text-gold transition-colors text-xs label-eyebrow"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
