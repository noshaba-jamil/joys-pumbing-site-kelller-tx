import Image from "next/image";
import type { Metadata } from "next";
import { Hero, SectionHeading, CTABand } from "@/components/Common";
import { Breadcrumbs, ContentBlocks } from "@/components/Content";
import { Icon } from "@/components/Icon";
import { SITE, fullAddress } from "@/lib/site";
import { simplePageSchema, breadcrumbSchema, socialMeta } from "@/lib/schema";
import { images, vanImage } from "@/lib/data/images";
import { Ld, Byline } from "@/components/Views";

const title = "About James's Plumbing | Keller, TX Plumber";
const description = "James's Plumbing is a Keller, TX plumber focused on water softener installation, clear diagnosis and straightforward recommendations.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about/" },
  ...socialMeta(title, description, "/about/"),
};

export default function AboutPage() {
  const values = [
    {
      icon: "wrench",
      title: "Diagnose Before Recommending",
      body: "The actual cause gets identified before deciding on repair, replacement, or a specific service — not a generic default.",
    },
    {
      icon: "pin",
      title: "Genuinely Local",
      body: "Based in Keller, TX and focused on Keller and nearby North Texas cities.",
    },
    {
      icon: "shield",
      title: "Plain, Direct Communication",
      body: "Options are explained clearly — repair vs. replace, what a service actually involves — so the decision is an informed one.",
    },
    {
      icon: "home",
      title: "Residential & Commercial",
      body: "The same attention to diagnosis and communication applies whether it's a home or a business.",
    },
    {
      icon: "droplet",
      title: "Water Quality Know-How",
      body: "Water softener installation is our lead service, sized to fit your home and your water.",
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(simplePageSchema("AboutPage", "/about/", "About James's Plumbing")) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ label: "Home", href: "/" }, { label: "About", href: "/about/" }])) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <Hero
        h1={`About ${SITE.name}`}
        subhead="Water softener installation and full-service plumbing from Keller, TX."
        primaryLabel="Request Service"
        image={images.about}
      />

      <div className="mx-auto max-w-4xl px-4 py-12">
        <Byline path="/about/" />
        <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-xl">
          <Image src={vanImage.url} alt={vanImage.alt} fill sizes="(min-width: 896px) 860px, 95vw" className="object-cover" />
        </div>
        <p className="mb-8 max-w-prose leading-relaxed text-ink/90">
          {SITE.legalName}, doing business as {SITE.name}, serves homeowners and businesses in Keller, TX with water softener installation and plumbing covering repairs, emergencies, drains and sewer lines, water heaters, leak detection, and more. The approach is
          straightforward: identify the actual problem, explain the real options, and get the appropriate service
          scheduled.
        </p>

        <SectionHeading kicker="Our Values">What Guides the Work</SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-black/10 bg-white p-6">
              <Icon name={v.icon} className="h-7 w-7 text-brand" />
              <h3 className="mt-3 font-display font-bold text-navy">{v.title}</h3>
              <p className="mt-1 text-sm text-muted">{v.body}</p>
            </div>
          ))}
        </div>

        <ContentBlocks
          blocks={[
            { type: "h2", text: "Where does James's Plumbing work?" },
            { type: "p", text: `James's Plumbing is based at ${fullAddress}. It serves Keller and 15 nearby areas, including Southlake, Colleyville, Roanoke, Watauga, Grapevine and north Fort Worth. See [all service areas](/service-areas/) for the full list and the water supply in each city.` },
            { type: "h2", text: "When can you get help?" },
            { type: "p", text: `${SITE.hoursLabel} Call ${SITE.phoneDisplay} for anything urgent, such as a burst pipe or a sewer backup.` },
            { type: "h2", text: "What work does James's Plumbing do?" },
            { type: "list", items: [
              "**Water treatment:** [water softener installation](/services/water-softener-installation/), filtration and reverse osmosis.",
              "**Water heaters:** [repair](/services/water-heater-repair/), [replacement](/services/water-heater-replacement/) and tankless units.",
              "**Leaks and pipes:** [leak detection](/services/leak-detection/), [slab leaks](/services/slab-leak-repair/) and repiping.",
              "**Drains and sewer:** [drain cleaning](/services/drain-cleaning/), camera inspection and [sewer line repair](/services/sewer-line-repair/).",
              "**Businesses:** [commercial plumbing](/commercial-plumbing/) for restaurants, offices and apartments.",
            ] },
          ]}
        />

        <p className="mt-8 max-w-prose text-sm text-muted">
          Meet the <a href="/about/our-team/" className="font-medium text-brand">team</a>, see our <a href="/projects/" className="font-medium text-brand">projects</a>, <a href="/pricing/" className="font-medium text-brand">pricing</a> or <a href="/resources/" className="font-medium text-brand">resources</a>.
        </p>
        <p className="mt-4 max-w-prose text-sm text-muted">
          Service areas, current offerings, and other business details are kept up to date on the{" "}
          <a href="/service-areas/" className="font-medium text-brand">
            service areas
          </a>{" "}
          and{" "}
          <a href="/pricing/" className="font-medium text-brand">
            pricing
          </a>{" "}
          pages.
        </p>
      </div>

      <CTABand label="Have a Plumbing Question?" />
    </>
  );
}
