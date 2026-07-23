"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import ProductForm from "@/components/admin/ProductForm";
import CategoryManager from "@/components/admin/CategoryManager";

export default function AdminDashboard() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sampleMode, setSampleMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // product or {} for new
  const [tab, setTab] = useState("products");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([
        fetch("/api/products", { cache: "no-store" }),
        fetch("/api/categories", { cache: "no-store" }),
      ]);
      const pData = await pRes.json();
      const cData = await cRes.json();
      setProducts(pData.products || []);
      setSampleMode(Boolean(pData.sampleMode));
      setCategories(cData.categories || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const counts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  async function del(p) {
    if (!confirm(`Delete "${p.name}"? This also removes its photos.`)) return;
    const res = await fetch(`/api/products/${p._id}`, { method: "DELETE" });
    if (res.ok) load();
    else {
      const d = await res.json().catch(() => ({}));
      alert(d.error || "Could not delete.");
    }
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo size={28} />
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              className="rounded-full border border-[var(--border)] px-3.5 py-2 text-xs font-medium hover:bg-[var(--muted)] sm:text-sm"
            >
              View site ↗
            </a>
            <button
              onClick={logout}
              className="rounded-full bg-[var(--foreground)] px-3.5 py-2 text-xs font-medium text-[var(--background)] sm:text-sm"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {sampleMode && (
          <div className="mb-5 rounded-2xl border border-[var(--gold)]/30 bg-[var(--blush)]/40 p-4 text-sm">
            <strong className="font-semibold">Database not connected.</strong>{" "}
            You&apos;re seeing sample data and can&apos;t save yet. Add{" "}
            <code className="rounded bg-[var(--muted)] px-1">MONGODB_URI</code> and
            your Cloudinary keys to <code>.env.local</code>, then restart.
          </div>
        )}

        {/* Tabs (mobile) */}
        <div className="mb-5 flex gap-2 sm:hidden">
          {["products", "categories"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium capitalize ${tab === t ? "bg-[var(--foreground)] text-[var(--background)]" : "border border-[var(--border)]"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Products */}
          <section className={`lg:col-span-2 ${tab === "products" ? "" : "hidden sm:block"}`}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h1 className="font-serif text-2xl font-semibold">Products</h1>
                <p className="text-sm text-[var(--muted-foreground)]">
                  {products.length} piece{products.length === 1 ? "" : "s"}
                </p>
              </div>
              <button
                onClick={() => setEditing({})}
                disabled={sampleMode}
                className="rounded-full bg-[var(--gold-deep)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
              >
                + Add piece
              </button>
            </div>

            {loading ? (
              <div className="grid gap-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-20 animate-pulse rounded-2xl bg-[var(--muted)]"
                  />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] py-16 text-center">
                <p className="font-serif text-lg font-semibold">No pieces yet</p>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Add your first gold accessory to get started.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {products.map((p) => (
                  <li
                    key={p._id}
                    className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--muted)]">
                      {p.images?.[0]?.url && (
                        <Image
                          src={p.images[0].url}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{p.name}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">
                        {p.category} · {p.images?.length || 0} photo
                        {(p.images?.length || 0) === 1 ? "" : "s"}
                        {p.featured ? " · Featured" : ""}
                      </p>
                    </div>
                    <button
                      onClick={() => setEditing(p)}
                      disabled={sampleMode}
                      className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--muted)] disabled:opacity-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => del(p)}
                      disabled={sampleMode}
                      className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Categories */}
          <aside className={tab === "categories" ? "" : "hidden sm:block"}>
            <CategoryManager
              categories={categories}
              counts={counts}
              onChange={load}
            />
          </aside>
        </div>
      </main>

      {editing && (
        <ProductForm
          product={editing._id ? editing : null}
          categories={categories}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}
    </div>
  );
}
