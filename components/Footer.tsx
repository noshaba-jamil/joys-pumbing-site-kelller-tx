import Link from "next/link";
import { SITE, fullAddress, socialLinks } from "@/lib/site";
import { softener, locations, locationPath, keller } from "@/lib/pages";
import { Logo } from "@/components/Logo";

const topServices: [string, string][] = [
  ["Emergency Plumber", "/services/emergency-plumber/"],
  ["Drain Cleaning", "/services/drain-cleaning/"],
  ["Water Heater Repair", "/services/water-heater-repair/"],
  ["Water Heater Replacement", "/services/water-heater-replacement/"],
  ["Leak Detection", "/services/leak-detection/"],
  ["Slab Leak Repair", "/services/slab-leak-repair/"],
  ["Repiping", "/services/repiping/"],
  ["Sewer Line Repair", "/services/sewer-line-repair/"],
  ["Commercial Plumbing", "/commercial-plumbing/"],
  ["Restaurant Grease Interceptors", "/commercial-plumbing/restaurant-grease-interceptors/"],
  ["Property Management & HOA", "/commercial-plumbing/property-management-hoa/"],
  ["Apartments & Multifamily", "/commercial-plumbing/apartments-multifamily/"],
  ["Medical & Dental Offices", "/commercial-plumbing/medical-dental-offices/"],
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <div className="mb-4">
            <Logo plate className="h-14 w-auto" />
          </div>
          <p className="mb-2 text-sm font-semibold text-accent">{SITE.tagline}</p>
          <p className="text-sm leading-relaxed text-white/60">Water softener installation and full-service residential and commercial plumbing in Keller, TX and nearby cities.</p>
          <address className="mt-4 text-sm not-italic text-white/70">
            {SITE.legalName}
            <br />
            {fullAddress}
            <br />
            <a href={`tel:${SITE.phoneTel}`} className="font-bold text-accent hover:underline">{SITE.phoneDisplay}</a>
            <br />
            <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
          </address>
          {socialLinks.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {socialLinks.map((x) => (
                <li key={x.key}><a href={x.url} rel="me noopener" target="_blank" className="hover:text-white">{x.label}</a></li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent">Water Softeners</p>
          <ul className="space-y-2 text-sm">
            {softener.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}/`} className="hover:text-white">{s.navLabel}</Link></li>
            ))}
            <li><Link href="/commercial-plumbing/commercial-water-softeners/" className="hover:text-white">Commercial Water Softeners</Link></li>
            <li><Link href={SITE.quotePath} className="font-semibold text-accent hover:underline">Get a Softener Estimate</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent">Services</p>
          <ul className="space-y-2 text-sm">
            {topServices.map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
            <li><Link href="/services/" className="font-bold hover:text-white">All services →</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent">Service Areas</p>
          <ul className="grid grid-cols-1 gap-2 text-sm">
            <li><Link href={locationPath(keller)} className="font-semibold text-white hover:underline">Keller</Link></li>
            {locations.map((l) => (
              <li key={l.slug}><Link href={locationPath(l)} className="hover:text-white">{l.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent">Company</p>
          <ul className="space-y-2 text-sm">
            {[["About", "/about/"], ["Our Team", "/about/our-team/"], ["Projects", "/projects/"], ["Pricing", "/pricing/"], ["Financing & Specials", "/financing-and-specials/"], ["Resources", "/resources/"], ["Contact", "/contact/"]].map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.legalName}. Serving Keller, TX and the surrounding area.</p>
          <p className="flex gap-4">
            <Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms/" className="hover:text-white">Terms</Link>
            <Link href="/sitemap/" className="hover:text-white">Sitemap</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
