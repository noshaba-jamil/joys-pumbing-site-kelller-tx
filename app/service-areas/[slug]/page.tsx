import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations, findLocation, locationPath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { LocationView } from "@/components/Views";

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = findLocation(params.slug);
  return l ? pageMeta(l.title, l.metaDescription, locationPath(l)) : {};
}

export default function CityRoute({ params }: { params: { slug: string } }) {
  const l = findLocation(params.slug);
  if (!l) notFound();
  return <LocationView page={l} path={locationPath(l)} crumbs={[{ label: "Home", href: "/" }, { label: "Service Areas", href: "/service-areas/" }]} />;
}
