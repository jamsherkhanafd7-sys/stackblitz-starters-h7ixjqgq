import { prisma } from "@/lib/prisma";
import Image from "next/image";
import { notFound } from "next/navigation";
import BuyPanel from "@/components/BuyPanel";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }) {
  const product = await prisma.product.findUnique({ where: { id: params.id } });
  if (!product) notFound();

  const settings = await prisma.settings.findUnique({ where: { id: 1 } });

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-16">
      <div className="grid md:grid-cols-2 gap-10 md:gap-14">
        <div>
          <div className="relative aspect-[4/5] bg-paper-dim rounded-md overflow-hidden shadow-plate">
            <Image
              src={product.coverImage}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {product.previewFile && (
            <a
              href={product.previewFile}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-gold hover:text-gold-soft transition-colors"
            >
              {product.type === "book" ? "Read sample pages ↗" : "View watermarked preview ↗"}
            </a>
          )}
        </div>

        <div>
          <p className="label-eyebrow mb-2">
            {product.type === "book" ? "E-Book" : "Photograph"}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl leading-tight mb-4">
            {product.title}
          </h1>
          <p className="text-paper/70 leading-relaxed whitespace-pre-line mb-6">
            {product.description}
          </p>
          <p className="font-mono text-2xl text-gold mb-8">
            Rs {product.priceRs.toLocaleString()}
          </p>

          <BuyPanel
            product={{ id: product.id, title: product.title, priceRs: product.priceRs }}
            easypaisaNumber={settings?.easypaisaNumber || "03XX-XXXXXXX"}
            easypaisaAccountName={settings?.easypaisaAccountName || ""}
          />
        </div>
      </div>
    </div>
  );
}
