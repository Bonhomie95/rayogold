"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, CloseIcon } from "@/components/Icons";
import ContactButtons from "@/components/ContactButtons";

export default function ProductModal({ product, onClose }) {
  const [idx, setIdx] = useState(0);
  const images = product?.images || [];
  const count = images.length;

  const next = useCallback(() => setIdx((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIdx((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    setIdx(0);
  }, [product]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [next, prev, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="absolute inset-0 bg-[#1c1917]/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[var(--surface)] shadow-2xl animate-[reveal-up_0.35s_cubic-bezier(0.22,1,0.36,1)]">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)]/90 text-[var(--foreground)] shadow-md transition hover:bg-[var(--muted)]"
        >
          <CloseIcon />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Gallery */}
          <div className="relative">
            <div className="relative aspect-square md:aspect-auto md:h-full min-h-[18rem] bg-[var(--muted)]">
              {images[idx]?.url && (
                <Image
                  src={images[idx].url}
                  alt={`${product.name} — image ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              )}

              {count > 1 && (
                <>
                  <button
                    onClick={prev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)]/90 text-[var(--foreground)] shadow-md hover:bg-[var(--surface)]"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)]/90 text-[var(--foreground)] shadow-md hover:bg-[var(--surface)]"
                  >
                    <ChevronRight />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {images.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 rounded-full transition-all ${i === idx ? "w-5 bg-[var(--gold)]" : "w-1.5 bg-white/70"}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {count > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar p-3">
                {images.map((im, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    aria-label={`Show image ${i + 1}`}
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition ${i === idx ? "border-[var(--gold)]" : "border-transparent opacity-70 hover:opacity-100"}`}
                  >
                    <Image
                      src={im.url}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--gold-deep)]">
              {product.category}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold leading-tight">
              {product.name}
            </h2>

            {product.description && (
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted-foreground)]">
                {product.description}
              </p>
            )}

            <div className="mt-6 rounded-2xl border border-[var(--gold)]/25 bg-[var(--blush)]/40 p-4">
              <p className="text-sm font-medium text-[var(--foreground)]">
                Love this piece?
              </p>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                Message us to check availability and agree a price — gold rates
                change daily, so every price is personal.
              </p>
            </div>

            <div className="mt-5">
              <ContactButtons productName={product.name} />
            </div>

            <p className="mt-auto pt-6 text-xs text-[var(--muted-foreground)]">
              Your enquiry opens a chat with the product name ready to send.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
