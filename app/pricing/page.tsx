import type { Metadata } from "next";
import { plain } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { PlainView } from "@/components/Views";

const page = plain("pricing");
export const metadata: Metadata = pageMeta(page.title, page.metaDescription, "/pricing/");

export default function Page() {
  return <PlainView page={page} path="/pricing/" crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />;
}
