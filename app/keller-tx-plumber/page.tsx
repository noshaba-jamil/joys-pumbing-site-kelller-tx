import type { Metadata } from "next";
import { keller, locationPath } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { LocationView } from "@/components/Views";

export const metadata: Metadata = pageMeta(keller.title, keller.metaDescription, locationPath(keller));

export default function KellerPage() {
  return <LocationView page={keller} path={locationPath(keller)} crumbs={[{ label: "Home", href: "/" }]} />;
}
