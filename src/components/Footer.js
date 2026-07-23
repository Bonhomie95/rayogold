import Logo from "@/components/Logo";
import ContactButtons from "@/components/ContactButtons";
import { site } from "@/lib/site";

const links = [
  { href: "#collection", label: "Collection" },
  { href: "#categories", label: "Categories" },
  { href: "#about", label: "How it works" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Logo size={32} />
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted-foreground)]">
              {site.tagline} Message us anytime to reserve a piece or ask for
              something special.
            </p>
            <div className="mt-5 space-y-3">
              <div>
                <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--muted-foreground)]">
                  Message us
                </p>
                <ContactButtons productName={null} only="enquiry" variant="row" />
              </div>
              <div>
                <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--muted-foreground)]">
                  Follow us
                </p>
                <ContactButtons productName={null} only="social" variant="row" />
              </div>
            </div>
          </div>

          <nav className="flex flex-col gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.15em] text-[var(--gold-deep)]">
              Explore
            </span>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="gold-rule my-8" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-[var(--muted-foreground)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Prices agreed personally — gold rates change daily.</p>
        </div>
      </div>
    </footer>
  );
}
