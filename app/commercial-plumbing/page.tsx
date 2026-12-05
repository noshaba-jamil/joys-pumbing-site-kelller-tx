import type { Metadata } from "next";
import { commercialHub, commercial, commercialPath } from "@/lib/pages";
import { ServiceView } from "@/components/Views";
import { ServiceCard } from "@/components/Content";
import { SectionHeading } from "@/components/Common";
import { pageMeta } from "@/lib/schema";

export const metadata: Metadata = pageMeta(commercialHub.title, commercialHub.metaDescription, "/commercial-plumbing/");

export default function CommercialHub() {
  const crumbs = [{ label: "Home", href: "/" }];
  return (
    <>
      <ServiceView page={{ ...commercialHub, navLabel: "Commercial Plumbing" }} path="/commercial-plumbing/" crumbs={crumbs} />
      <section className="bg-surface py-14">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading kicker="Commercial">Commercial Plumbing Services</SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commercial.map((s) => <ServiceCard key={s.slug} service={s} href={commercialPath(s)} />)}
          </div>
        </div>
      </section>
    </>
  );
}
