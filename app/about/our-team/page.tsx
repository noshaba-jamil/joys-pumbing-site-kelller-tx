import type { Metadata } from "next";
import { plain } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { PlainView } from "@/components/Views";

const page = plain("our-team");
export const metadata: Metadata = pageMeta(page.title, page.metaDescription, "/about/our-team/");

export default function Page() {
  return <PlainView page={page} path="/about/our-team/" crumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about/" }, { label: "Our Team" }]} />;
}
