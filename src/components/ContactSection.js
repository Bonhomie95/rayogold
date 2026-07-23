import Reveal from "@/components/Reveal";
import ContactButtons from "@/components/ContactButtons";
import { Mark } from "@/components/Logo";
import { socialChannels } from "@/lib/site";
import { channelMeta } from "@/components/Icons";

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <Reveal>
        <div
          className="relative overflow-hidden rounded-[2rem] px-6 py-14 sm:px-14 sm:py-16 text-center"
          style={{
            background:
              "radial-gradient(120% 120% at 80% 0%, rgba(212,175,55,0.22), transparent 55%), #1c1917",
          }}
        >
          <div className="mx-auto mb-6 w-fit animate-float">
            <Mark size={56} />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--background)]">
            Let&apos;s talk gold
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-[#d9d2c8]">
            Tell us what caught your eye, or ask us to source something special.
            We reply personally and agree your price based on the day&apos;s gold
            rate.
          </p>

          <div className="mt-8 flex justify-center">
            <ContactButtons
              productName={null}
              only="enquiry"
              className="justify-center"
            />
          </div>

          <FollowUs />
        </div>
      </Reveal>
    </section>
  );
}

// "Follow us" social row — only renders when at least one social is configured.
function FollowUs() {
  const socials = socialChannels();
  if (socials.length === 0) return null;
  return (
    <div className="mt-10">
      <div className="mx-auto mb-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] text-[#c9c0b3]">
        <span className="h-px w-8 bg-[#4a4038]" />
        Follow us
        <span className="h-px w-8 bg-[#4a4038]" />
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {socials.map(({ key, href }) => {
          const meta = channelMeta[key];
          const Icon = meta.Icon;
          return (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={meta.label}
              title={meta.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#4a4038] bg-white/5 text-[var(--background)] transition hover:-translate-y-0.5 hover:border-[var(--gold)] hover:text-[var(--gold-light)]"
            >
              <Icon className="w-5 h-5" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
