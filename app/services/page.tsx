import type { Metadata } from "next";
import Link from "next/link";
import { Hero, CTABand, SectionHeading } from "@/components/Common";
import { Breadcrumbs, ServiceCard } from "@/components/Content";
import { Ld } from "@/components/Views";
import { softener, services, servicePath, commercial, commercialPath } from "@/lib/pages";
import { breadcrumbSchema, pageMeta, simplePageSchema } from "@/lib/schema";
import { images } from "@/lib/data/images";

export const metadata: Metadata = pageMeta(
  "Plumbing Services in Keller, TX",
  "Water softener installation, drains and sewer, water heaters, leaks and pipes, gas, fixtures and more from James's Plumbing in Keller, TX. Call (817) 751-7374.",
  "/services/"
);

const groups = ["Emergency", "Drains & Sewer", "Water Heaters", "Leaks & Pipes", "Fixtures & Appliances", "Gas", "Water Quality", "Outdoor", "Remodel & New Build", "Inspection", "Customer Types"];
const groupTitles: Record<string, string> = { Inspection: "Inspections", "Customer Types": "Landlords, Seniors & Maintenance Plans" };

export default function ServicesHub() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Services" }];
  return (
    <>
      <Ld data={simplePageSchema("CollectionPage", "/services/", "Plumbing Services in Keller, TX")} />
      <Ld data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }])} />
      <Breadcrumbs items={crumbs} />
      <Hero
        h1="Plumbing Services in Keller, TX"
        subhead="Water softener installation is our lead service, backed by full-service residential and commercial plumbing for Keller and nearby DFW cities."
        image={images.hero}
        softener
      />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeading kicker="Lead Service">Water Softeners & Water Quality</SectionHeading>
        <p className="mb-6 max-w-2xl text-ink/80">
          Hard water leaves scale in pipes, water heaters and fixtures. Start with <Link href="/services/water-softener-installation/" className="font-semibold text-brand underline">water softener installation</Link>, then choose the right system.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {softener.map((s) => <ServiceCard key={s.slug} service={s} href={servicePath(s)} />)}
          {commercial.filter((c) => c.slug === "commercial-water-softeners").map((s) => <ServiceCard key={s.slug} service={s} href={commercialPath(s)} />)}
        </div>
      </section>
      <section className="bg-surface py-14">
        <div className="mx-auto max-w-6xl px-4">
          {groups.map((g) => {
            const list = services.filter((s) => s.group === g);
            if (!list.length) return null;
            return (
              <div key={g} className="mb-12 last:mb-0">
                <h2 className="mb-4 border-b-2 border-accent pb-2 font-display text-2xl font-bold tracking-tight text-navy">{groupTitles[g] ?? g}</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((s) => <ServiceCard key={s.slug} service={s} href={servicePath(s)} />)}
                </div>
              </div>
            );
          })}
          <p className="mt-10 text-ink/80">
            Looking for business plumbing? See <Link href="/commercial-plumbing/" className="font-semibold text-brand underline">commercial plumbing</Link>.
          </p>
        </div>
      </section>
      <CTABand label="Not Sure Which Service You Need?" />
    </>
  );
}
