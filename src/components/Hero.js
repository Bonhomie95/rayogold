import { Mark } from "@/components/Logo";
import { SparkleIcon, WhatsAppIcon } from "@/components/Icons";
import { whatsappLink, site } from "@/lib/site";

// Lightweight "3D" hero: a rotating conic-gradient gold ring (metallic sheen)
// with a floating faceted gem inside. Pure CSS — no WebGL, fast on mobile.
export default function Hero({ productCount = 0 }) {
  const wa = whatsappLink();

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 90% at 80% 0%, rgba(212,175,55,0.14), transparent 55%), radial-gradient(90% 70% at 0% 20%, rgba(244,228,230,0.5), transparent 60%)",
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 lg:grid-cols-2">
        {/* Copy */}
        <div className="reveal in-view text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/30 bg-[var(--surface)]/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[var(--gold-deep)] backdrop-blur">
            <SparkleIcon className="w-3.5 h-3.5" />
            Handpicked gold, delivered with love
          </span>

          <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight">
            Timeless gold,
            <br />
            <span className="shimmer">chosen for you.</span>
          </h1>

          <p className="mx-auto lg:mx-0 mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-[var(--muted-foreground)]">
            {site.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3.5 text-sm font-semibold text-[var(--background)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Browse the collection
            </a>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4" style={{ color: "#25D366" }} />
                Chat on WhatsApp
              </a>
            )}
          </div>

          <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-[var(--muted-foreground)]">
            <div>
              <span className="font-serif text-2xl font-semibold text-[var(--foreground)]">
                {productCount > 0 ? `${productCount}+` : "New"}
              </span>
              <span className="ml-2">pieces</span>
            </div>
            <div className="h-8 w-px bg-[var(--border)]" />
            <div className="max-w-[15rem] text-left leading-snug">
              Prices are agreed personally — because gold moves daily.
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="relative flex items-center justify-center">
          <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-[26rem] lg:w-[26rem]">
            {/* soft glow */}
            <div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(212,175,55,0.4), transparent 65%)",
              }}
            />
            {/* rotating metallic ring */}
            <div
              className="absolute inset-4 rounded-full animate-spin-slow"
              style={{
                background:
                  "conic-gradient(from 0deg, #8b6914, #f7e7a6, #b8860b, #fffbe9, #a9791c, #d4af37, #8b6914)",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 18px), #000 calc(100% - 17px))",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 18px), #000 calc(100% - 17px))",
                boxShadow: "0 30px 60px -20px rgba(139,105,20,0.5)",
              }}
            />
            {/* inner ring, counter-spin for depth */}
            <div
              className="absolute inset-16 rounded-full animate-spin-slow"
              style={{
                animationDirection: "reverse",
                animationDuration: "30s",
                background:
                  "conic-gradient(from 180deg, #b8860b, #fffbe9, #8b6914, #d4af37, #b8860b)",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 8px), #000 calc(100% - 7px))",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 8px), #000 calc(100% - 7px))",
              }}
            />
            {/* floating gem */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-float">
                <Mark size={110} className="drop-shadow-[0_18px_30px_rgba(139,105,20,0.45)]" />
              </div>
            </div>
            {/* sparkles */}
            <SparkleIcon className="absolute right-6 top-8 w-6 h-6 text-[var(--gold-light)] animate-sparkle" />
            <SparkleIcon className="absolute left-4 bottom-12 w-4 h-4 text-[var(--gold)] animate-sparkle" />
            <SparkleIcon className="absolute left-16 top-4 w-3 h-3 text-[var(--gold-light)] animate-sparkle" />
          </div>
        </div>
      </div>

      <div className="gold-rule mx-auto max-w-7xl" />
    </section>
  );
}
