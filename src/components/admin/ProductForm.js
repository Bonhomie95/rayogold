"use client";

import { useState } from "react";
import ImageUploader from "@/components/admin/ImageUploader";
import { CloseIcon } from "@/components/Icons";

const empty = {
  name: "",
  category: "",
  description: "",
  images: [],
  featured: false,
};

export default function ProductForm({ product, categories, onClose, onSaved }) {
  const editing = Boolean(product?._id);
  const [form, setForm] = useState(() => ({
    ...empty,
    ...product,
    images: product?.images || [],
  }));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function set(key, val) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  async function submit(e) {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.category.trim()) {
      setError("Name and category are required.");
      return;
    }
    if (form.images.length === 0) {
      setError("Please add at least one image.");
      return;
    }

    setSaving(true);
    try {
      const url = editing ? `/api/products/${product._id}` : "/api/products";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          category: form.category.trim(),
          description: form.description.trim(),
          images: form.images,
          featured: form.featured,
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Could not save.");
      }
      onSaved();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0 bg-[#1c1917]/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg max-h-[94vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--surface)] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold">
            {editing ? "Edit piece" : "Add a piece"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--muted)]"
          >
            <CloseIcon />
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <Field label="Name" required>
            <input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="input"
              placeholder="e.g. Aurelia Chain Necklace"
              required
            />
          </Field>

          <Field label="Category" required>
            <input
              list="rg-categories"
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              className="input"
              placeholder="Choose or type a category"
              required
            />
            <datalist id="rg-categories">
              {categories.map((c) => (
                <option key={c._id || c.name} value={c.name} />
              ))}
            </datalist>
          </Field>

          <Field label="Description" hint="Optional">
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              className="input resize-none"
              placeholder="A short note about this piece (optional)"
            />
          </Field>

          <Field label="Images" required>
            <ImageUploader
              value={form.images}
              onChange={(imgs) => set("images", imgs)}
            />
          </Field>

          <label className="flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set("featured", e.target.checked)}
              className="h-4 w-4 accent-[var(--gold)]"
            />
            Mark as featured (shows a badge on the card)
          </label>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-medium hover:bg-[var(--muted)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 rounded-xl bg-[var(--foreground)] px-4 py-3 text-sm font-semibold text-[var(--background)] transition hover:opacity-95 disabled:opacity-60"
            >
              {saving ? "Saving…" : editing ? "Save changes" : "Add piece"}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .input {
          width: 100%;
          min-height: 44px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--background);
          padding: 10px 14px;
          font-size: 14px;
          outline: none;
        }
        .input:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(184, 134, 11, 0.18);
        }
      `}</style>
    </div>
  );
}

function Field({ label, required, hint, children }) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-[var(--foreground)]">
        {label}
        {required && <span className="text-[var(--gold-deep)]">*</span>}
        {hint && (
          <span className="text-xs font-normal text-[var(--muted-foreground)]">
            {hint}
          </span>
        )}
      </label>
      {children}
    </div>
  );
}
