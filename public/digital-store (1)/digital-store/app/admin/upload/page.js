"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const router = useRouter();
  const [type, setType] = useState("picture");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priceRs, setPriceRs] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [fullFile, setFullFile] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title || !description || !priceRs || !coverImage || !fullFile) {
      setError("Please fill in every required field.");
      return;
    }

    setSaving(true);
    const formData = new FormData();
    formData.append("type", type);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("priceRs", priceRs);
    formData.append("coverImage", coverImage);
    if (previewFile) formData.append("previewFile", previewFile);
    formData.append("fullFile", fullFile);

    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Upload failed.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <p className="label-eyebrow mb-2">Admin</p>
      <h1 className="font-display text-3xl mb-8">Upload a new item</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs text-paper/50 mb-1">Type</label>
          <div className="flex gap-3">
            {["picture", "book"].map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setType(t)}
                className={`px-4 py-2 rounded-md text-sm capitalize border ${
                  type === t
                    ? "bg-gold text-ink border-gold"
                    : "border-white/15 hover:bg-white/10"
                }`}
              >
                {t === "picture" ? "Photograph" : "E-Book"}
              </button>
            ))}
          </div>
        </div>

        <Field label="Title">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </Field>

        <Field label="Description">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </Field>

        <Field label="Price in PKR (Rs)">
          <input
            type="number"
            min="1"
            value={priceRs}
            onChange={(e) => setPriceRs(e.target.value)}
            className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-gold"
          />
        </Field>

        <Field label="Cover / thumbnail image (shown in catalog)">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setCoverImage(e.target.files[0])}
            className="w-full text-sm"
          />
        </Field>

        <Field
          label={
            type === "book"
              ? "Sample pages PDF (optional — visitors can read before buying)"
              : "Watermarked / low-res preview image (optional)"
          }
        >
          <input
            type="file"
            accept={type === "book" ? "application/pdf" : "image/*"}
            onChange={(e) => setPreviewFile(e.target.files[0])}
            className="w-full text-sm"
          />
        </Field>

        <Field label={type === "book" ? "Full e-book file (PDF)" : "Full high-resolution image"}>
          <input
            type="file"
            accept={type === "book" ? "application/pdf" : "image/*"}
            onChange={(e) => setFullFile(e.target.files[0])}
            className="w-full text-sm"
          />
        </Field>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="w-full py-3 rounded-md bg-gold text-ink font-medium hover:bg-gold-soft transition-colors disabled:opacity-60"
        >
          {saving ? "Uploading…" : "Publish item"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs text-paper/50 mb-1">{label}</label>
      {children}
    </div>
  );
}
