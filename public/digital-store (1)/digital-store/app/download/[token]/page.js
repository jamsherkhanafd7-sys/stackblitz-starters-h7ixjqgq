import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function DownloadPage({ params }) {
  const order = await prisma.order.findUnique({
    where: { downloadToken: params.token },
    include: { product: true },
  });

  if (!order) notFound();

  return (
    <div className="max-w-lg mx-auto px-5 sm:px-8 py-16 sm:py-24 text-center">
      <p className="label-eyebrow mb-2">Order Status</p>
      <h1 className="font-display text-3xl mb-6">{order.product.title}</h1>

      {order.status === "pending" && (
        <StatusCard tone="pending">
          <p className="mb-2">Your order is still pending approval.</p>
          <p className="text-sm text-paper/60">
            We're verifying Txn ID <span className="font-mono">{order.txnId}</span> against
            our EasyPaisa account. Refresh this page after a while — your
            download will unlock here automatically once approved.
          </p>
        </StatusCard>
      )}

      {order.status === "rejected" && (
        <StatusCard tone="rejected">
          <p className="mb-2">We couldn't verify this payment.</p>
          <p className="text-sm text-paper/60">
            If you believe this is a mistake, please contact us with your Txn ID:{" "}
            <span className="font-mono">{order.txnId}</span>.
          </p>
        </StatusCard>
      )}

      {order.status === "approved" && (
        <StatusCard tone="approved">
          <p className="mb-5">Payment verified — your download is ready.</p>
          <a
            href={`/api/download/${order.downloadToken}`}
            className="inline-block px-8 py-3 rounded-md bg-gold text-ink font-medium hover:bg-gold-soft transition-colors"
          >
            Download {order.product.type === "book" ? "E-Book" : "Full-Resolution Photo"}
          </a>
        </StatusCard>
      )}
    </div>
  );
}

function StatusCard({ tone, children }) {
  const border =
    tone === "approved" ? "border-gold/40" : tone === "rejected" ? "border-red-500/30" : "border-white/10";
  return (
    <div className={`border ${border} rounded-lg p-6 sm:p-8 bg-white/5`}>
      {children}
    </div>
  );
}
