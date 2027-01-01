import type { Metadata } from "next";
import Link from "next/link";
import { Hero, CTABand, SectionHeading } from "@/components/Common";
import { Breadcrumbs, AreaCard, ContentBlocks } from "@/components/Content";
import { Ld, Byline } from "@/components/Views";
import { locations, locationPath, keller } from "@/lib/pages";
import { breadcrumbSchema, pageMeta, simplePageSchema } from "@/lib/schema";
import { fullAddress, SITE } from "@/lib/site";
import type { ContentBlock } from "@/lib/types";

export const metadata: Metadata = pageMeta(
  "Service Areas: Keller & 15 Nearby DFW Cities",
  "James's Plumbing serves Keller and 15 nearby cities. Compare water supply and hardness by city, and see the plumbing problems common in each area.",
  "/service-areas/"
);

// Supplier and hardness facts come from lib/data/content/city-water.ts, where each source is listed. Update both together.
const localDetail: ContentBlock[] = [
  { type: "h2", text: "How does the water differ by city?", id: "water-by-city" },
  { type: "p", text: "Your city decides where your tap water comes from, and that affects scale, spots and softener settings. Most of the cities we serve use water from Fort Worth, but not all of them do." },
  { type: "table", head: ["Water supply", "Cities", "Grains per gallon"], rows: [
    ["Fort Worth", "Keller, [Southlake](/service-areas/southlake-tx/), [Westlake](/service-areas/westlake-tx/), [Roanoke](/service-areas/roanoke-tx/), [Saginaw](/service-areas/saginaw-tx/), [Haltom City](/service-areas/haltom-city-tx/) and [Alliance](/service-areas/fort-worth-alliance-tx/) homes on Fort Worth city water", "6 to 9"],
    ["Fort Worth plus local wells", "[Haslet](/service-areas/haslet-tx/), [Hurst](/service-areas/hurst-tx/), [Trophy Club](/service-areas/trophy-club-tx/)", "6 to 9 for the Fort Worth share"],
    ["Fort Worth and Trinity River Authority", "[North Richland Hills](/service-areas/north-richland-hills-tx/), and [Watauga](/service-areas/watauga-tx/), which buys from it", "6 to 9"],
    ["Trinity River Authority", "[Bedford](/service-areas/bedford-tx/) (plus two wells), [Grapevine](/service-areas/grapevine-tx/) (plus Lake Grapevine), [Colleyville](/service-areas/colleyville-tx/)", "Bedford about 6.4, Grapevine about 7 to 8, Colleyville not confirmed"],
    ["Upper Trinity Regional Water District and Dallas", "[Flower Mound](/service-areas/flower-mound-tx/)", "Not confirmed"],
  ] },
  { type: "p", text: "These figures come from city and supplier reports, and each city page names its source. Our [Keller hard water guide](/resources/hard-water-in-keller/) explains what the numbers mean. Test your own tap before buying a softener." },
  { type: "h2", text: "Which plumbing problems are common in your area?", id: "problems-by-area" },
  { type: "p", text: "The age of the house and the size of the lot often matter more than the city name." },
  { type: "list", items: [
    "**Established neighborhoods** in Watauga, Haltom City, Hurst, Bedford, North Richland Hills and Colleyville: worn supply pipes and root-damaged sewer lines are worth checking. See [repiping](/services/repiping/) and [sewer camera inspection](/services/sewer-camera-inspection/).",
    "**Newer subdivisions** in Haslet, Alliance and parts of Roanoke: high water pressure can wear out fixtures early. See [high water pressure](/services/high-water-pressure-prv/).",
    "**Large homes and lots** in Westlake, Southlake and Flower Mound: long pipe runs can mean a slow wait for hot water and more line to check for leaks. See [recirculating pumps](/services/recirculating-pumps/) and [leak detection](/services/leak-detection/).",
    "**Restaurants and other businesses** in Roanoke, Grapevine and Alliance: see [commercial plumbing](/commercial-plumbing/).",
  ] },
];

export default function AreasHub() {
  return (
    <>
      <Ld data={simplePageSchema("CollectionPage", "/service-areas/", "Service Areas")} />
      <Ld data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Service Areas", href: "/service-areas/" }])} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Service Areas" }]} />
      <Hero h1="Plumbing Service Areas" subhead="Based in Keller, TX and serving 15 nearby North Texas cities with water softener installation and full-service plumbing." />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeading kicker="Home Base">Keller, Texas</SectionHeading>
        <Byline path="/service-areas/" className="mb-4" />
        <p className="mb-4 max-w-2xl text-ink/80">
          James&rsquo;s Plumbing is located at {fullAddress}. In Keller, start on our <Link href={locationPath(keller)} className="font-semibold text-brand underline">Keller plumber homepage</Link>. Everywhere else, pick your city below.
        </p>
        <h2 className="mb-4 mt-10 font-display text-2xl font-bold tracking-tight text-navy">Nearby Cities We Serve</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {locations.map((l) => <AreaCard key={l.slug} name={l.name} href={locationPath(l)} />)}
        </div>
        <ContentBlocks blocks={localDetail} />
        <div className="mt-10 overflow-hidden rounded-xl border border-black/10">
          <iframe title={`Map of ${SITE.name} service area`} src={`https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=10&output=embed`} width="100%" height="360" loading="lazy" className="block" />
        </div>
        <p className="mt-6 text-sm text-muted">Don&rsquo;t see your city? Call {SITE.phoneDisplay} — we&rsquo;ll tell you whether we can help.</p>
      </section>
      <CTABand label="Need a Plumber Near You?" />
    </>
  );
}
