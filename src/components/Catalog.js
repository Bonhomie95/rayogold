"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import Reveal from "@/components/Reveal";

export default function Catalog({ products = [], categories = [] }) {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const catNames = useMemo(
    () => ["All", ...categories.map((c) => c.name)],
    [categories]
  );

  // Allow the Categories band to drive the filter.
  useEffect(() => {
    function onFilter(e) {
      const name = e.detail;
      if (name) {
        setActive(name);
        document
          .getElementById("collection")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    }
    window.addEventListener("rg:filter", onFilter);
    return () => window.removeEventListener("rg:filter", onFilter);
  }, []);

  const filtered = useMemo(() => {
    if (active === "All") return products;
    return products.filter((p) => p.category === active);
  }, [active, products]);

  return (
    <section id="collection" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <Reveal className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--gold-deep)]">
          The Collection
        </p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold">
          Find your next favourite piece
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[var(--muted-foreground)]">
          Browse by category, then tap any piece to see more photos and message
          us to reserve it.
        </p>
      </Reveal>

      {/* Filter chips */}
      <div className="mt-8 flex gap-2 overflow-x-auto no-scrollbar pb-1 sm:justify-center">
        {catNames.map((name) => {
          const isActive = active === name;
          return (
            <button
              key={name}
              onClick={() => setActive(name)}
              className={[
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-[var(--foreground)] text-[var(--background)] shadow-sm"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--gold)]/40",
              ].join(" ")}
            >
              {name}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {filtered.map((p, i) => (
            <Reveal key={p._id} delay={(i % 4) * 60}>
              <ProductCard product={p} onOpen={setSelected} priority={i < 4} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] py-16 text-center">
          <p className="font-serif text-xl font-semibold">Nothing here yet</p>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            New pieces in this category are coming soon.
          </p>
        </div>
      )}

      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
