import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  const pictures = products.filter((p) => p.type === "picture");
  const books = products.filter((p) => p.type === "book");

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <section className="mb-14 sm:mb-20 max-w-2xl">
        <p className="label-eyebrow mb-3">Digital Catalog</p>
        <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-4">
          Photography prints &amp; e-books,
          <br />
          <span className="italic text-gold">delivered instantly.</span>
        </h1>
        <p className="text-paper/70 leading-relaxed">
          Preview every piece before you buy. Pay securely with EasyPaisa —
          no card, no account required.
        </p>
      </section>

      {products.length === 0 && (
        <div className="border border-white/10 rounded-lg p-10 text-center text-paper/50">
          Nothing is on display yet. Check back soon.
        </div>
      )}

      {pictures.length > 0 && (
        <ShelfSection title="Photography" items={pictures} />
      )}

      {books.length > 0 && <ShelfSection title="Books" items={books} />}
    </div>
  );
}

function ShelfSection({ title, items }) {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-display text-2xl italic">{title}</h2>
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-paper/40 font-mono">{items.length} item{items.length !== 1 ? "s" : ""}</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
        {items.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
