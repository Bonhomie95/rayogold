import Reveal from "@/components/Reveal";

const steps = [
  {
    n: "01",
    title: "Browse the collection",
    body: "Explore every piece with clear photos and details — no clutter, no pressure.",
  },
  {
    n: "02",
    title: "Message us",
    body: "Found something you love? Reach out on WhatsApp, Telegram or email with one tap.",
  },
  {
    n: "03",
    title: "Agree your price",
    body: "Because gold rates move daily, we agree a fair price personally and arrange delivery.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-20"
      style={{
        background:
          "linear-gradient(180deg, transparent, rgba(244,228,230,0.35) 50%, transparent)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--gold-deep)]">
            How it works
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold">
            Simple, personal, and made for you
          </h2>
          <p className="mt-3 text-[var(--muted-foreground)]">
            Rayogold is a boutique gold experience. You choose, we chat, and we
            settle on a price together — the way fine jewellery should be sold.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="relative h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_6px_24px_-14px_rgba(28,25,23,0.25)]">
                <span className="font-serif text-4xl font-semibold text-gold-gradient">
                  {s.n}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
