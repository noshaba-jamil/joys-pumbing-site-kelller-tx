import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Common";
import { Breadcrumbs } from "@/components/Content";
import { pageMeta } from "@/lib/schema";
import { CORE, PROJECTS_HUB, SERVICES_HUB, COMMERCIAL_HUB, AREAS_HUB, RESOURCES_HUB } from "@/lib/data/slugs";
import { softener, services, commercial, locations, resources, resourceCategories, servicePath, commercialPath, locationPath } from "@/lib/pages";

export const metadata: Metadata = pageMeta("Sitemap", "Every page on the James's Plumbing website in one place: water softener, plumbing services, commercial work, Keller area cities and guides.", "/sitemap/");

function Group({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <section className="mb-10">
      <h2 className="mb-3 border-b-2 border-accent pb-1 font-display text-2xl font-bold tracking-tight text-navy">{title}</h2>
      <ul className="grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="text-brand hover:underline">{l.label}</Link></li>
        ))}
      </ul>
    </section>
  );
}

export default function SitemapPage() {
  const core = [...CORE.filter((p) => p.path !== "/sitemap/" && p.path !== "/keller-tx-plumber/"), PROJECTS_HUB].map((p) => ({ href: p.path, label: p.label }));
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
      <Hero h1="Sitemap" subhead="Every page on the site, organized by section." />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Group title="Main Pages" links={core} />
        <Group title="Water Softeners" links={[...softener.map((s) => ({ href: servicePath(s), label: s.navLabel })), { href: "/commercial-plumbing/commercial-water-softeners/", label: "Commercial Water Softeners" }]} />
        <Group title="Services" links={[{ href: SERVICES_HUB.path, label: "All Services" }, ...services.map((s) => ({ href: servicePath(s), label: s.navLabel }))]} />
        <Group title="Commercial" links={[{ href: COMMERCIAL_HUB.path, label: "Commercial Plumbing" }, ...commercial.map((s) => ({ href: commercialPath(s), label: s.navLabel }))]} />
        <Group title="Service Areas" links={[{ href: AREAS_HUB.path, label: "All Service Areas" }, { href: "/keller-tx-plumber/", label: "Keller, TX" }, ...locations.map((l) => ({ href: locationPath(l), label: l.name }))]} />
        <Group title="Resources" links={[{ href: RESOURCES_HUB.path, label: "All Resources" }, ...resourceCategories.flatMap((c) => resources.filter((r) => r.category === c).map((r) => ({ href: `/resources/${r.slug}/`, label: r.title })))]} />
      </div>
    </>
  );
}
