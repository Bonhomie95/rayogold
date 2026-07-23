"use client";

import Reveal from "@/components/Reveal";
import { SparkleIcon } from "@/components/Icons";

// Elegant category tiles. Clicking one drives the Catalog filter via a
// custom window event (see Catalog.js).
export default function CategoryBand({ categories = [], counts = {} }) {
  if (!categories.length) return null;

  function pick(name) {
    window.dispatchEvent(new CustomEvent("rg:filter", { detail: name }));
  }

  return (
    <section
      id="categories"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
    >
      <Reveal className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--gold-deep)]">
          Shop by category
        </p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold">
          Curated for every occasion
        </h2>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c._id || c.name} delay={(i % 4) * 60}>
            <button
              onClick={() => pick(c.name)}
              className="group relative flex w-full flex-col items-start overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left transition hover:-translate-y-1 hover:border-[var(--gold)]/50 hover:shadow-lg"
            >
              <span
                className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-60 blur-xl transition group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212,175,55,0.5), transparent 70%)",
                }}
              />
              <SparkleIcon className="w-5 h-5 text-[var(--gold)]" />
              <span className="mt-4 font-serif text-lg font-semibold text-[var(--foreground)]">
                {c.name}
              </span>
              <span className="mt-1 text-sm text-[var(--muted-foreground)]">
                {counts[c.name] || 0} piece{(counts[c.name] || 0) === 1 ? "" : "s"}
              </span>
              <span className="mt-3 text-sm font-medium text-[var(--gold-deep)] opacity-0 transition group-hover:opacity-100">
                Explore →
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
