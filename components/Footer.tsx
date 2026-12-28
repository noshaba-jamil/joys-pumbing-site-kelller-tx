import Link from "next/link";
import { SITE, fullAddress, socialLinks } from "@/lib/site";
import { locations, locationPath } from "@/lib/pages";
import { Logo } from "@/components/Logo";
import { FaFacebookF, FaInstagram, FaTiktok, FaPinterestP, FaYoutube, FaXTwitter } from "react-icons/fa6";
import type { IconType } from "react-icons";

const socialIcons: Record<string, IconType> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  pinterest: FaPinterestP,
  youtube: FaYoutube,
  x: FaXTwitter,
};

const softenerLinks: [string, string][] = [
  ["Water Softener Installation", "/services/water-softener-installation/"],
  ["Water Softener Repair", "/services/water-softener-repair/"],
  ["Water Softener Replacement", "/services/water-softener-replacement/"],
  ["Salt-Free Water Conditioners", "/services/salt-free-water-conditioners/"],
  ["Whole-House Water Filtration", "/services/whole-house-water-filtration/"],
  ["Reverse Osmosis Systems", "/services/reverse-osmosis/"],
  ["Commercial Water Softeners", "/commercial-plumbing/commercial-water-softeners/"],
];

const topServices: [string, string][] = [
  ["Water Heater Repair", "/services/water-heater-repair/"],
  ["Water Heater Replacement", "/services/water-heater-replacement/"],
  ["Slab Leak Repair", "/services/slab-leak-repair/"],
  ["Pipe Leak Repair", "/services/pipe-leak-repair/"],
  ["Kitchen Plumbing", "/services/faucet-repair-installation/"],
  ["Emergency Plumber", "/services/emergency-plumber/"],
  ["Commercial Plumbing", "/commercial-plumbing/"],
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
          <p className="text-sm leading-relaxed text-white/60">Water treatment and softener services, plus residential and commercial plumbing in Keller, TX.</p>
          <address className="mt-4 text-sm not-italic text-white/70">
            <strong className="text-white">{SITE.name}</strong>
            <br />
            {SITE.legalName}
            <br />
            {fullAddress}
            <br />
            <a href={`tel:${SITE.phoneTel}`} className="font-bold text-accent hover:underline">{SITE.phoneDisplay}</a>
            <br />
            <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
          </address>
          {socialLinks.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-3">
              {socialLinks.map((x) => {
                const SocialIcon = socialIcons[x.key];
                return (
                  <li key={x.key}>
                    <a href={x.url} rel="me noopener" target="_blank" aria-label={x.label} title={x.label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-accent hover:bg-accent hover:text-black">
                      {SocialIcon ? <SocialIcon className="h-4 w-4" aria-hidden="true" /> : x.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent">Water Treatment</p>
          <ul className="space-y-2 text-sm">
            {softenerLinks.map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
            <li><Link href={SITE.quotePath} className="font-semibold text-accent hover:underline">Request a Water Treatment Estimate</Link></li>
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
            <li><Link href="/" className="font-semibold text-white hover:underline">Keller</Link></li>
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
          <p>© {new Date().getFullYear()} {SITE.name}. Keller, TX.</p>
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