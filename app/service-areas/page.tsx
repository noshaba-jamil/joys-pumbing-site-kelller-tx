import type { Metadata } from "next";
import Link from "next/link";
import { Hero, CTABand, SectionHeading } from "@/components/Common";
import { Breadcrumbs, AreaCard } from "@/components/Content";
import { Ld } from "@/components/Views";
import { locations, locationPath, keller } from "@/lib/pages";
import { breadcrumbSchema, pageMeta, simplePageSchema } from "@/lib/schema";
import { fullAddress, SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Service Areas: Keller & 15 Nearby DFW Cities",
  "James's Plumbing serves Keller, TX and nearby cities including Southlake, Colleyville, Roanoke, Grapevine, Flower Mound and more. Call (817) 751-7374.",
  "/service-areas/"
);

export default function AreasHub() {
  return (
    <>
      <Ld data={simplePageSchema("CollectionPage", "/service-areas/", "Service Areas")} />
      <Ld data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Service Areas", href: "/service-areas/" }])} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Service Areas" }]} />
      <Hero h1="Plumbing Service Areas" subhead="Based in Keller, TX and serving 15 nearby North Texas cities with water softener installation and full-service plumbing." />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeading kicker="Home Base">Keller, Texas</SectionHeading>
        <p className="mb-4 max-w-2xl text-ink/80">
          James&rsquo;s Plumbing is located at {fullAddress}. Start with our <Link href={locationPath(keller)} className="font-semibold text-brand underline">Keller plumbing page</Link>, then find your city below.
        </p>
        <h2 className="mb-4 mt-10 font-display text-2xl font-bold tracking-tight text-navy">Nearby Cities We Serve</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {locations.map((l) => <AreaCard key={l.slug} name={l.name} href={locationPath(l)} />)}
        </div>
        <div className="mt-10 overflow-hidden rounded-xl border border-black/10">
          <iframe title={`Map of ${SITE.name} service area`} src={`https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=10&output=embed`} width="100%" height="360" loading="lazy" className="block" />
        </div>
        <p className="mt-6 text-sm text-muted">Don&rsquo;t see your city? Call {SITE.phoneDisplay} — we&rsquo;ll tell you whether we can help.</p>
      </section>
      <CTABand label="Need a Plumber Near You?" />
    </>
  );
}
