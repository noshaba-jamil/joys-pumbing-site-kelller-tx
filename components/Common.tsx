import { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { SiteImage, images } from "@/lib/data/images";
import { Reveal } from "@/components/Reveal";

export function Hero({
  eyebrow,
  h1,
  subhead,
  primaryLabel = "Request Service",
  secondaryHref = "/contact/",
  urgent = false,
  image = images.hero,
  softener = false,
  chips,
}: {
  eyebrow?: string;
  h1: string;
  subhead: string;
  primaryLabel?: string;
  secondaryHref?: string;
  urgent?: boolean;
  image?: SiteImage;
  softener?: boolean;
  chips?: string[]; // "Line one|Line two"
}) {
  // Highlight the place/tail of the headline in bright green (e.g. "...in [Keller, TX]").
  const idx = h1.lastIndexOf(" in ");
  const lead = idx > 0 ? h1.slice(0, idx + 4) : h1;
  const tail = idx > 0 ? h1.slice(idx + 4) : "";
  const btn = "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-bold uppercase tracking-wide shadow-lg transition hover:brightness-95";
  return (
    <section className="relative isolate overflow-hidden bg-dark text-white">
      {/* Photo sits on the right and fades into the dark green on the left (full-bleed behind text on mobile) */}
      <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[64%]">
        <Image src={image.url} alt={image.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 64vw, 100vw" className="object-cover object-[50%_30%]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-dark/80 lg:bg-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dark via-dark/70 to-transparent lg:via-dark/55 lg:from-[36%]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-dark/50 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 md:pb-24 md:pt-16 lg:min-h-[470px]">
        <Reveal>
          <div className="max-w-xl">
            {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#4ade80]">{eyebrow}</p>}
            <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight md:text-5xl">
              {lead}
              {tail && <span className="text-[#4ade80]">{tail}</span>}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 md:text-lg">{subhead}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={`tel:${SITE.phoneTel}`} className={`${btn} ${urgent ? "bg-red-600 text-white" : "bg-accent text-black"}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.9 21 3 13.1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1l-2.2 2.3Z" stroke="currentColor" strokeWidth="2" /></svg>
                Call Now
              </a>
              <Link href={softener ? SITE.quotePath : secondaryHref} className={`${btn} hidden border-2 border-white/70 text-white hover:bg-white hover:text-ink md:inline-flex`}>
                {softener ? "Get a Softener Estimate" : primaryLabel} <span aria-hidden="true">→</span>
              </Link>
            </div>
            {chips && (
              <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-4 text-sm sm:flex sm:flex-wrap sm:items-stretch sm:gap-x-0 sm:gap-y-3">
                {chips.map((c, i) => {
                  const [l1, l2] = c.split("|");
                  return (
                    <li key={c} className={`flex items-center gap-2.5 sm:pr-5 ${i > 0 ? "sm:border-l sm:border-white/25 sm:pl-5" : ""}`}>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-fresh/30 text-[#4ade80]">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 2.9 8.2 7 10 4.1-1.8 7-5.5 7-10V6l-7-3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                      <span className="font-semibold leading-tight text-white">{l1}{l2 && <><br />{l2}</>}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SectionHeading({ children, kicker }: { children: ReactNode; kicker?: string }) {
  return (
    <div className="mb-6">
      {kicker && <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-copper">{kicker}</p>}
      <h2 className="font-display text-3xl font-bold tracking-tight text-navy md:text-4xl">{children}</h2>
    </div>
  );
}

export function CTABand({ label, text = SITE.tagline }: { label: string; text?: string }) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight md:text-4xl">{label}</h2>
          <p className="mt-2 max-w-xl text-white/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`tel:${SITE.phoneTel}`} className="rounded-xl bg-accent px-6 py-3.5 font-semibold text-black transition hover:brightness-95">
            Call Now — {SITE.phoneDisplay}
          </a>
          <Link href="/contact/" className="hidden rounded-xl border-2 border-white/40 px-6 py-3.5 md:inline-block font-semibold text-white transition hover:bg-white hover:text-ink">
            Request Service
          </Link>
        </div>
      </div>
    </section>
  );
}

// Sticky on mobile: call only (no request form on mobile)
export function StickyMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 text-center text-base font-bold shadow-[0_-2px_12px_rgba(0,0,0,0.25)] md:hidden">
      <a href={`tel:${SITE.phoneTel}`} className="block bg-accent py-4 text-black">
        Call Now: {SITE.phoneDisplay}
      </a>
    </div>
  );
}

// Subtle decorative water-ripple rings (pure SVG, no baked-in text).
function WaterAccent() {
  return (
    <svg className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] opacity-[0.08]" viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <circle cx="200" cy="200" r="60" stroke="white" strokeWidth="6" />
      <circle cx="200" cy="200" r="110" stroke="white" strokeWidth="5" />
      <circle cx="200" cy="200" r="160" stroke="white" strokeWidth="4" />
      <circle cx="200" cy="200" r="195" stroke="white" strokeWidth="3" />
    </svg>
  );
}