import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group block bg-paper text-ink rounded-md overflow-hidden shadow-plate hover:-translate-y-1 transition-transform duration-200"
    >
      <div className="relative aspect-[4/5] bg-paper-dim overflow-hidden">
        <Image
          src={product.coverImage}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-3 sm:p-4">
        <p className="label-eyebrow !text-clay mb-1">
          {product.type === "book" ? "E-Book" : "Photograph"}
        </p>
        <h3 className="font-display text-base sm:text-lg leading-snug line-clamp-2">
          {product.title}
        </h3>
        <p className="mt-2 font-mono text-sm text-clay">Rs {product.priceRs.toLocaleString()}</p>
      </div>
    </Link>
  );
}
