import { prisma } from "@/lib/prisma";
import Link from "next/link";
import OrdersTable from "@/components/admin/OrdersTable";
import SettingsForm from "@/components/admin/SettingsForm";
import LogoutButton from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [orders, products, settings] = await Promise.all([
    prisma.order.findMany({
      include: { product: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.settings.findUnique({ where: { id: 1 } }),
  ]);

  const pending = orders.filter((o) => o.status === "pending");

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="label-eyebrow mb-2">Admin</p>
          <h1 className="font-display text-3xl">Dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/upload"
            className="px-5 py-2.5 rounded-md bg-gold text-ink text-sm font-medium hover:bg-gold-soft transition-colors"
          >
            + Upload new item
          </Link>
          <LogoutButton />
        </div>
      </div>

      <section className="mb-12">
        <h2 className="font-display text-xl italic mb-4">
          Pending approval{" "}
          <span className="font-mono text-sm not-italic text-gold">({pending.length})</span>
        </h2>
        <OrdersTable orders={pending} />
      </section>

      <section className="mb-12">
        <h2 className="font-display text-xl italic mb-4">All orders</h2>
        <OrdersTable orders={orders} showAll />
      </section>

      <section className="mb-12">
        <h2 className="font-display text-xl italic mb-4">
          Catalog <span className="font-mono text-sm not-italic text-paper/40">({products.length})</span>
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between border border-white/10 rounded-md p-3 text-sm"
            >
              <span className="truncate">{p.title}</span>
              <span className="font-mono text-gold shrink-0 ml-3">Rs {p.priceRs.toLocaleString()}</span>
            </div>
          ))}
          {products.length === 0 && (
            <p className="text-paper/50 text-sm">No items uploaded yet.</p>
          )}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl italic mb-4">EasyPaisa settings</h2>
        <SettingsForm settings={settings} />
      </section>
    </div>
  );
}
