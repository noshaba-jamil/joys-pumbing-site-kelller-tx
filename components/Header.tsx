"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/site";
import type { MenuLink } from "@/lib/pages"; // types only: importing values would send every page's text to the browser
import { Logo } from "@/components/Logo";

type Open = null | "services" | "softeners" | "areas";

type HeaderProps = { servicesMenu: { title: string; links: MenuLink[] }[]; softenerMenu: MenuLink[]; areas: MenuLink[] };

export default function Header({ servicesMenu, softenerMenu, areas }: HeaderProps) {
  const [open, setOpen] = useState<Open>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<Open>(null);
  const pathname = usePathname() || "/";
  const close = () => {
    setMobileOpen(false);
    setOpen(null);
  };
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkCls = (href: string) =>
    `whitespace-nowrap border-b-2 py-2 transition hover:text-brand ${active(href) ? "border-fresh text-brand" : "border-transparent"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center" onClick={close} aria-label={`${SITE.name} home`}>
          <Logo className="h-12 w-auto md:h-14" priority />
        </Link>

        {/* Desktop nav — only from 1280px so nothing ever wraps */}
        <nav className="hidden items-center gap-5 text-[15px] font-medium text-ink xl:flex" onMouseLeave={() => setOpen(null)}>
          <Link href="/" className={linkCls("/")}>Home</Link>

          <div className="static" onMouseEnter={() => setOpen("services")}>
            <Link href="/services/" onClick={close} className={`flex items-center gap-1 ${linkCls("/services/")}`} aria-expanded={open === "services"}>
              Services <Chevron />
            </Link>
            {open === "services" && (
              <div className="absolute inset-x-0 top-full max-h-[calc(100vh-96px)] overflow-y-auto overscroll-contain border-b border-black/10 bg-white shadow-xl">
                <div className="mx-auto grid max-w-7xl grid-cols-5 gap-x-8 gap-y-5 px-4 py-5">
                  {servicesMenu.map((group) => (
                    <div key={group.title}>
                      <p className="mb-2 border-b-2 border-accent pb-1 text-xs font-bold uppercase tracking-wider text-navy">{group.title}</p>
                      <ul className="space-y-1">
                        {group.links.map((l) => (
                          <li key={l.path}>
                            <Link href={l.path} onClick={close} className="text-[13px] text-ink/80 hover:text-brand">{l.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="sticky bottom-0 border-t border-black/5 bg-surface py-2.5 text-center">
                  <Link href="/services/" onClick={close} className="text-sm font-semibold text-brand">View all services →</Link>
                </div>
              </div>
            )}
          </div>

          <div className="relative" onMouseEnter={() => setOpen("softeners")}>
            <Link href="/services/water-softener-installation/" className={`flex items-center gap-1 ${linkCls("/services/water-softener")}`} onClick={close}>
              Water Treatment <Chevron />
            </Link>
            {open === "softeners" && (
              <div className="absolute left-0 top-full w-72 rounded-b-2xl border border-black/10 bg-white p-5 shadow-xl">
                <ul className="space-y-2">
                  {softenerMenu.map((l) => (
                    <li key={l.path}><Link href={l.path} onClick={close} className="text-sm text-ink hover:text-brand">{l.label}</Link></li>
                  ))}
                </ul>
                <Link href={SITE.quotePath} onClick={close} className="mt-4 block rounded-xl bg-accent px-4 py-2.5 text-center text-sm font-semibold text-black">
                  Request a Water Treatment Estimate
                </Link>
              </div>
            )}
          </div>

          <div className="relative" onMouseEnter={() => setOpen("areas")}>
            <Link href="/service-areas/" className={`flex items-center gap-1 ${linkCls("/service-areas/")}`} onClick={close}>
              Service Areas <Chevron />
            </Link>
            {open === "areas" && (
              <div className="absolute left-0 top-full w-[440px] rounded-b-2xl border border-black/10 bg-white p-5 shadow-xl">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <Link href="/" onClick={close} className="text-sm font-semibold text-navy hover:text-brand">Keller (home base)</Link>
                  {areas.map((l) => (
                    <Link key={l.path} href={l.path} onClick={close} className="text-sm text-ink hover:text-brand">{l.label}</Link>
                  ))}
                </div>
                <Link href="/service-areas/" onClick={close} className="mt-3 block border-t border-black/10 pt-3 text-sm font-semibold text-brand">See all service areas →</Link>
              </div>
            )}
          </div>

          <Link href="/pricing/" className={linkCls("/pricing/")}>Pricing</Link>
          <Link href="/about/" className={linkCls("/about/")}>About</Link>
          <Link href="/resources/" className={linkCls("/resources/")}>Resources</Link>
          <Link href="/contact/" className={linkCls("/contact/")}>Contact</Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/contact/" className="hidden whitespace-nowrap rounded-xl border-2 border-navy px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white 2xl:inline-block">
            Request Service
          </Link>
          <a href={`tel:${SITE.phoneTel}`} className="hidden items-center gap-2.5 whitespace-nowrap rounded-xl bg-accent px-4 py-2 text-black shadow-md transition hover:brightness-95 sm:flex">
            <PhoneIcon />
            <span className="leading-tight">
              <span className="block text-base font-bold">{SITE.phoneDisplay}</span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider">Call Now</span>
            </span>
          </a>
          <a href={`tel:${SITE.phoneTel}`} aria-label={`Call ${SITE.name}`} className="rounded-xl bg-accent p-2.5 text-black sm:hidden">
            <PhoneIcon />
          </a>
          <button className="rounded-xl border border-black/15 p-2.5 xl:hidden" aria-label="Open menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((v) => !v)}>
            <BurgerIcon open={mobileOpen} />
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-black/10 bg-white xl:hidden">
          <nav className="mx-auto max-w-6xl px-4 py-4 text-base">
            <Link href="/" className="block py-3 font-semibold text-ink" onClick={close}>Home</Link>

            <Accordion label="Services" open={mobileSection === "services"} onToggle={() => setMobileSection(mobileSection === "services" ? null : "services")}>
              {servicesMenu.map((group) => (
                <div key={group.title} className="mb-4">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-brand">{group.title}</p>
                  {group.links.map((l) => (
                    <Link key={l.path} href={l.path} className="block py-1.5 text-ink" onClick={close}>{l.label}</Link>
                  ))}
                </div>
              ))}
              <Link href="/services/" className="block py-1.5 font-semibold text-brand" onClick={close}>View all services →</Link>
            </Accordion>

            <Accordion label="Water Treatment" open={mobileSection === "softeners"} onToggle={() => setMobileSection(mobileSection === "softeners" ? null : "softeners")}>
              {softenerMenu.map((l) => (
                <Link key={l.path} href={l.path} className="block py-1.5 text-ink" onClick={close}>{l.label}</Link>
              ))}
              <Link href={SITE.quotePath} className="mt-2 block font-semibold text-brand" onClick={close}>Request a Water Treatment Estimate →</Link>
            </Accordion>

            <Accordion label="Service Areas" open={mobileSection === "areas"} onToggle={() => setMobileSection(mobileSection === "areas" ? null : "areas")}>
              <Link href="/" className="block py-1.5 font-semibold text-ink" onClick={close}>Keller (home base)</Link>
              {areas.map((l) => (
                <Link key={l.path} href={l.path} className="block py-1.5 text-ink" onClick={close}>{l.label}</Link>
              ))}
              <Link href="/service-areas/" className="block py-1.5 font-semibold text-brand" onClick={close}>See all service areas →</Link>
            </Accordion>

            {[["Pricing", "/pricing/"], ["About", "/about/"], ["Resources", "/resources/"], ["Contact", "/contact/"]].map(([label, href]) => (
              <Link key={href} href={href} className="block py-3 font-semibold text-ink" onClick={close}>{label}</Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function Accordion({ label, open, onToggle, children }: { label: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <>
      <button className="flex w-full items-center justify-between py-3 font-semibold text-ink" onClick={onToggle} aria-expanded={open}>
        {label} <Chevron rotated={open} />
      </button>
      {open && <div className="mb-2 pl-3">{children}</div>}
    </>
  );
}

function Chevron({ rotated = false }: { rotated?: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" className={`transition-transform ${rotated ? "rotate-180" : ""}`} aria-hidden="true">
      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.9 21 3 13.1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.3 0 .7-.2 1l-2.2 2.3Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" stroke="#1F2937" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="#1F2937" strokeWidth="1.8" strokeLinecap="round" />
      )}
    </svg>
  );
}