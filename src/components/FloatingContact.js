"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { whatsappLink } from "@/lib/site";

// Floating WhatsApp button that appears after the hero scrolls away.
export default function FloatingContact() {
  const [show, setShow] = useState(false);
  const wa = whatsappLink();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!wa) return null;

  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={[
        "fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full px-4 py-3.5 font-medium text-white shadow-lg transition-all duration-300",
        show ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none",
      ].join(" ")}
      style={{ backgroundColor: "#25D366" }}
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span className="hidden sm:inline text-sm">Chat with us</span>
    </a>
  );
}
