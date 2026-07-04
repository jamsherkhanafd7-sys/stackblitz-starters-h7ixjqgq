"use client";

import { useState } from "react";
import Link from "next/link";

export default function BuyPanel({ product, easypaisaNumber, easypaisaAccountName }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("pay"); // "pay" | "submitting" | "done"
  const [form, setForm] = useState({ buyerName: "", buyerContact: "", txnId: "" });
  const [error, setError] = useState("");
  const [downloadToken, setDownloadToken] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.buyerName || !form.buyerContact || !form.txnId) {
      setError("Please fill in every field so we can verify your payment.");
      return;
    }
    setStep("submitting");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setDownloadToken(data.downloadToken);
      setStep("done");
    } catch (err) {
      setError(err.message);
      setStep("pay");
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full sm:w-auto px-8 py-3 rounded-md bg-gold text-ink font-medium hover:bg-gold-soft transition-colors"
      >
        Buy via EasyPaisa — Rs {product.priceRs.toLocaleString()}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 p-0 sm:p-6"
          onClick={() => step !== "submitting" && setOpen(false)}
        >
          <div
            className="bg-paper text-ink w-full sm:max-w-md rounded-t-xl sm:rounded-xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {step !== "done" ? (
              <>
                <p className="label-eyebrow !text-clay mb-1">Step 1 — Send payment</p>
                <h2 className="font-display text-2xl mb-4">{product.title}</h2>

                <div className="bg-paper-dim rounded-md p-4 mb-5">
                  <p className="text-sm text-ink/60 mb-1">Send exactly</p>
                  <p className="font-mono text-2xl mb-3">Rs {product.priceRs.toLocaleString()}</p>
                  <p className="text-sm text-ink/60 mb-1">To EasyPaisa number</p>
                  <p className="font-mono text-xl tracking-wide">{easypaisaNumber}</p>
                  {easypaisaAccountName && (
                    <p className="text-sm text-ink/60 mt-1">Account name: {easypaisaAccountName}</p>
                  )}
                </div>

                <p className="text-sm text-ink/70 mb-5 leading-relaxed">
                  Open your EasyPaisa app, send the amount above, then paste your
                  Transaction ID (Txn ID) below to unlock your download. We'll
                  verify it and approve your order shortly.
                </p>

                <p className="label-eyebrow !text-clay mb-3">Step 2 — Confirm your payment</p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.buyerName}
                    onChange={(e) => setForm({ ...form, buyerName: e.target.value })}
                    className="w-full rounded-md border border-ink/15 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  <input
                    type="text"
                    placeholder="Phone or email (so we can reach you)"
                    value={form.buyerContact}
                    onChange={(e) => setForm({ ...form, buyerContact: e.target.value })}
                    className="w-full rounded-md border border-ink/15 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  <input
                    type="text"
                    placeholder="EasyPaisa Transaction ID (Txn ID)"
                    value={form.txnId}
                    onChange={(e) => setForm({ ...form, txnId: e.target.value })}
                    className="w-full rounded-md border border-ink/15 bg-white px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gold"
                  />

                  {error && <p className="text-sm text-red-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={step === "submitting"}
                    className="w-full py-3 rounded-md bg-ink text-paper font-medium hover:bg-ink-light transition-colors disabled:opacity-60"
                  >
                    {step === "submitting" ? "Submitting…" : "Submit Transaction ID"}
                  </button>
                </form>
              </>
            ) : (
              <>
                <p className="label-eyebrow !text-clay mb-1">Order received</p>
                <h2 className="font-display text-2xl mb-3">Thank you, {form.buyerName.split(" ")[0]}.</h2>
                <p className="text-sm text-ink/70 leading-relaxed mb-5">
                  Your order is <strong>pending approval</strong>. Once we verify your
                  Txn ID against our EasyPaisa account, your download will unlock
                  automatically on this page — bookmark it now.
                </p>
                <Link
                  href={`/download/${downloadToken}`}
                  className="block text-center py-3 rounded-md bg-gold text-ink font-medium hover:bg-gold-soft transition-colors"
                >
                  Go to my download page
                </Link>
                <button
                  onClick={() => setOpen(false)}
                  className="w-full mt-3 py-2 text-sm text-ink/50 hover:text-ink"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
