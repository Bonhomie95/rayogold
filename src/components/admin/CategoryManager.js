"use client";

import { useState } from "react";
import { CloseIcon } from "@/components/Icons";

export default function CategoryManager({ categories, counts = {}, onChange }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  async function add(e) {
    e.preventDefault();
    setError("");
    if (!name.trim()) return;
    setBusy(true);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), order: categories.length }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Could not add category.");
      }
      setName("");
      onChange();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function saveRename(id) {
    if (!editName.trim()) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/categories/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editName.trim() }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Could not rename.");
      }
      setEditId(null);
      onChange();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    if (!confirm("Delete this category?")) return;
    setError("");
    setBusy(true);
    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Could not delete.");
      }
      onChange();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <h2 className="font-serif text-xl font-semibold">Categories</h2>
      <p className="mt-1 text-sm text-[var(--muted-foreground)]">
        Renaming a category updates every product in it. You can only delete
        empty categories.
      </p>

      <form onSubmit={add} className="mt-4 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category name"
          className="min-h-11 flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3.5 text-sm outline-none focus:border-[var(--gold)]"
        />
        <button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-[var(--foreground)] px-4 text-sm font-semibold text-[var(--background)] disabled:opacity-60"
        >
          Add
        </button>
      </form>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <ul className="mt-4 divide-y divide-[var(--border)]">
        {categories.length === 0 && (
          <li className="py-4 text-sm text-[var(--muted-foreground)]">
            No categories yet.
          </li>
        )}
        {categories.map((c) => (
          <li key={c._id} className="flex items-center gap-3 py-3">
            {editId === c._id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="min-h-10 flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none focus:border-[var(--gold)]"
                  autoFocus
                />
                <button
                  onClick={() => saveRename(c._id)}
                  className="rounded-lg bg-[var(--foreground)] px-3 py-1.5 text-xs font-semibold text-[var(--background)]"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditId(null)}
                  className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm font-medium">{c.name}</span>
                <span className="rounded-full bg-[var(--muted)] px-2.5 py-0.5 text-xs text-[var(--muted-foreground)]">
                  {counts[c.name] || 0}
                </span>
                <button
                  onClick={() => {
                    setEditId(c._id);
                    setEditName(c.name);
                  }}
                  className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs hover:bg-[var(--muted)]"
                >
                  Rename
                </button>
                <button
                  onClick={() => remove(c._id)}
                  aria-label={`Delete ${c.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-red-600 hover:bg-red-50"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
