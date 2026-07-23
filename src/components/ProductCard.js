"use client";

import Image from "next/image";
import { useRef } from "react";
import { SparkleIcon } from "@/components/Icons";

export default function ProductCard({ product, onOpen, priority = false }) {
  const ref = useRef(null);
  const cover = product.images?.[0]?.url;
  const extra = (product.images?.length || 0) - 1;

  // Subtle 3D tilt following the cursor (pointer devices only).
  function handleMove(e) {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
  }
  function reset() {
    const el = ref.current;
    if (el) el.style.transform = "";
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(product)}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 rounded-3xl"
      aria-label={`View ${product.name}`}
    >
      <div
        ref={ref}
        className="tilt-card overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_6px_24px_-12px_rgba(28,25,23,0.25)] group-hover:shadow-[0_28px_50px_-24px_rgba(139,105,20,0.5)]"
      >
        <div className="relative aspect-4/5 overflow-hidden bg-[var(--muted)]">
          {cover ? (
            <Image
              src={cover}
              alt={product.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[var(--muted-foreground)]">
              No image
            </div>
          )}

          {product.featured && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#1c1917]/85 px-2.5 py-1 text-[11px] font-medium text-[var(--gold-bright)] backdrop-blur">
              <SparkleIcon className="w-3 h-3" />
              Featured
            </span>
          )}
          {extra > 0 && (
            <span className="absolute right-3 top-3 rounded-full bg-black/45 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
              +{extra}
            </span>
          )}

          {/* gold shimmer sweep on hover */}
          <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </div>

        <div className="p-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--gold-deep)]">
            {product.category}
          </p>
          <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[var(--foreground)]">
            {product.name}
          </h3>
          {product.description ? (
            <p className="mt-1 line-clamp-2 text-sm text-[var(--muted-foreground)]">
              {product.description}
            </p>
          ) : (
            <p className="mt-1 text-sm text-[var(--gold-deep)]">Tap to enquire →</p>
          )}
        </div>
      </div>
    </button>
  );
}
