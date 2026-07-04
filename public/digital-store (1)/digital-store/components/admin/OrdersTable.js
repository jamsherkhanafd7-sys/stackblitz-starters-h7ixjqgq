"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OrdersTable({ orders, showAll }) {
  const [busyId, setBusyId] = useState(null);
  const router = useRouter();

  async function setStatus(id, status) {
    setBusyId(id);
    await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setBusyId(null);
    router.refresh();
  }

  if (orders.length === 0) {
    return <p className="text-paper/50 text-sm">No orders here.</p>;
  }

  return (
    <div className="overflow-x-auto border border-white/10 rounded-md">
      <table className="w-full text-sm">
        <thead className="bg-white/5 text-left text-paper/50">
          <tr>
            <th className="p-3 font-normal">Item</th>
            <th className="p-3 font-normal">Buyer</th>
            <th className="p-3 font-normal">Txn ID</th>
            <th className="p-3 font-normal">Status</th>
            {showAll ? null : <th className="p-3 font-normal">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t border-white/10">
              <td className="p-3">{order.product?.title || "Deleted item"}</td>
              <td className="p-3">
                <div>{order.buyerName}</div>
                <div className="text-paper/40 text-xs">{order.buyerContact}</div>
              </td>
              <td className="p-3 font-mono">{order.txnId}</td>
              <td className="p-3">
                <StatusPill status={order.status} />
              </td>
              {showAll ? null : (
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      disabled={busyId === order.id}
                      onClick={() => setStatus(order.id, "approved")}
                      className="px-3 py-1.5 rounded bg-gold text-ink text-xs font-medium hover:bg-gold-soft disabled:opacity-50"
                    >
                      Approve
                    </button>
                    <button
                      disabled={busyId === order.id}
                      onClick={() => setStatus(order.id, "rejected")}
                      className="px-3 py-1.5 rounded border border-white/20 text-xs hover:bg-white/10 disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusPill({ status }) {
  const styles = {
    pending: "bg-yellow-500/15 text-yellow-300",
    approved: "bg-green-500/15 text-green-300",
    rejected: "bg-red-500/15 text-red-300",
  };
  return (
    <span className={`px-2 py-1 rounded text-xs capitalize ${styles[status]}`}>{status}</span>
  );
}
