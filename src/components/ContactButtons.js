"use client";

import {
  contactChannels,
  enquiryChannels,
  socialChannels,
} from "@/lib/site";
import { channelMeta } from "@/components/Icons";

/**
 * Renders contact buttons.
 * variant: "solid" (filled/pills) | "row" (compact icon circles)
 * only: "all" (default) | "enquiry" (WhatsApp/Telegram/Email/Call) | "social"
 */
export default function ContactButtons({
  productName,
  variant = "solid",
  only = "all",
  className = "",
}) {
  const channels =
    only === "enquiry"
      ? enquiryChannels(productName)
      : only === "social"
        ? socialChannels()
        : contactChannels(productName);

  if (channels.length === 0) {
    return (
      <p className={`text-sm text-[var(--muted-foreground)] ${className}`}>
        {only === "social"
          ? "Follow us — links coming soon."
          : "Contact details coming soon."}
      </p>
    );
  }

  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {channels.map(({ key, href }) => {
        const meta = channelMeta[key];
        const Icon = meta.Icon;
        const external = href.startsWith("http");
        const isPrimary = key === "whatsapp";

        if (variant === "row") {
          return (
            <a
              key={key}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={`${meta.label}${productName ? ` — enquire about ${productName}` : ""}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition hover:-translate-y-0.5 hover:shadow-md"
              style={{ color: meta.color }}
              title={meta.label}
            >
              <Icon className="w-5 h-5" />
            </a>
          );
        }

        return (
          <a
            key={key}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={`${meta.label}${productName ? ` — enquire about ${productName}` : ""}`}
            className={[
              "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition active:scale-[0.98]",
              isPrimary
                ? "text-white shadow-sm hover:shadow-md hover:-translate-y-0.5"
                : "border border-[var(--border)] bg-[var(--surface)] hover:-translate-y-0.5 hover:shadow-sm",
            ].join(" ")}
            style={
              isPrimary
                ? { backgroundColor: meta.color }
                : { color: meta.color }
            }
          >
            <Icon className="w-4.5 h-4.5" />
            <span className={isPrimary ? "text-white" : "text-[var(--foreground)]"}>
              {meta.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}
