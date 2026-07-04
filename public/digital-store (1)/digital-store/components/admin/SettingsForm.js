"use client";

import { useState } from "react";

export default function SettingsForm({ settings }) {
  const [number, setNumber] = useState(settings?.easypaisaNumber || "");
  const [name, setName] = useState(settings?.easypaisaAccountName || "");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ easypaisaNumber: number, easypaisaAccountName: name }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm space-y-3">
      <div>
        <label className="block text-xs text-paper/50 mb-1">EasyPaisa phone number</label>
        <input
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="03XX-XXXXXXX"
          className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gold"
        />
      </div>
      <div>
        <label className="block text-xs text-paper/50 mb-1">Account name (optional)</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name as shown on EasyPaisa"
          className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
        />
      </div>
      <button
        type="submit"
        disabled={saving}
        className="px-6 py-2.5 rounded-md bg-gold text-ink text-sm font-medium hover:bg-gold-soft disabled:opacity-60"
      >
        {saving ? "Saving…" : "Save"}
      </button>
      {saved && <p className="text-sm text-green-400">Saved.</p>}
    </form>
  );
}
