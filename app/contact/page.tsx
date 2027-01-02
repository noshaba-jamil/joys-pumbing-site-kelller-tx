import type { Metadata } from "next";
import { Hero, SectionHeading } from "@/components/Common";
import { Breadcrumbs, ContentBlocks } from "@/components/Content";
import { SITE, fullAddress } from "@/lib/site";
import { allServicePages, services, locations } from "@/lib/pages";
import ContactForm from "@/components/ContactForm";
import { simplePageSchema, breadcrumbSchema, socialMeta } from "@/lib/schema";

const title = `Contact James's Plumbing | Keller, TX`;
const description = "Contact James's Plumbing at 132 Frank Ln, Keller, TX. Call (817) 751-7374 about a plumbing problem. Emergency plumbing is available 24/7.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact/" },
  ...socialMeta(title, description, "/contact/"),
};

export default function ContactPage() {
  const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Contact" }];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(simplePageSchema("ContactPage", "/contact/", "Contact James's Plumbing")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Contact", href: "/contact/" }])) }} />
      <Breadcrumbs items={breadcrumbItems} />
      <Hero h1="Contact Us" subhead="Call, email or fill in the form below. For an urgent problem, please call." primaryLabel="Request Service" />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:grid-cols-2">
        <div>
          <SectionHeading>Get in Touch</SectionHeading>
          <a href={`tel:${SITE.phoneTel}`} className="mb-6 flex items-center justify-center rounded-xl bg-accent px-6 py-4 text-lg font-bold text-black shadow md:hidden">Call {SITE.phoneDisplay}</a>
          <div><ContactForm services={["Water Softener Installation", ...services.map((s) => s.navLabel)]} areas={["Keller", ...locations.map((l) => l.name)]} /></div>
        </div>

        <div>
          <SectionHeading>Business Information</SectionHeading>
          <dl className="space-y-3 text-ink/90">
            <div>
              <dt className="text-sm font-semibold text-muted">Phone</dt>
              <dd>
                <a href={`tel:${SITE.phoneTel}`} className="text-brand">
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Email</dt>
              <dd>
                <a href={`mailto:${SITE.email}`} className="text-brand">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Address</dt>
              <dd>{fullAddress}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-muted">Hours</dt>
              <dd>{SITE.hoursLabel}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <h3 className="mb-2 font-display font-bold text-navy">Service Areas</h3>
            <p className="text-sm text-ink/80">
              Based in Keller, TX and serving 15 nearby cities.{" "}
              <a href="/service-areas/" className="font-medium text-brand">
                See all service areas →
              </a>
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-black/10">
            <iframe
              title={`Map of ${SITE.name}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=14&output=embed`}
              width="100%"
              height="280"
              loading="lazy"
              className="block"
            />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-14">
        <ContentBlocks
          blocks={[
            { type: "h2", text: "What should you have ready when you call?" },
            { type: "p", text: "A few details make it easier to understand the problem and plan the visit. Do not worry if you are missing some of them." },
            { type: "list", items: [
              "Your address and city.",
              "What you see, hear or smell, and when it started.",
              "Whether the water is shut off, and whether it stops the leak.",
              "For a water heater or softener: the brand, the model number and its age, if you can read the label.",
              "Photos of the problem, if it is safe to take them.",
            ] },
            { type: "h2", text: "What counts as a plumbing emergency?" },
            { type: "p", text: "Call right away for a burst pipe, a leak you cannot stop, sewage backing up or no water in the house. Shut off the main water valve first if you can reach it safely. See [emergency plumbing](/services/emergency-plumber/) for what to do while you wait." },
            { type: "p", text: "**If you smell gas,** leave the building, then call 911 and your gas company from a safe distance. Do not use light switches or phones inside." },
          ]}
        />
      </div>
    </>
  );
}
