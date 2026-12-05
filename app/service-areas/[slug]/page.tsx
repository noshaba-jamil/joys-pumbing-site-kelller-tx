import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations, findLocation, locationPath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { LocationView } from "@/components/Views";

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = findLocation(slug);
  return l ? pageMeta(l.title, l.metaDescription, locationPath(l)) : {};
}

export default async function CityRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = findLocation(slug);
  if (!l) notFound();
  return <LocationView page={l} path={locationPath(l)} crumbs={[{ label: "Home", href: "/" }, { label: "Service Areas", href: "/service-areas/" }]} />;
}