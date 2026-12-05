import type { Metadata } from "next";
import { plain } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { PlainView } from "@/components/Views";

const page = plain("privacy-policy");
export const metadata: Metadata = pageMeta(page.title, page.metaDescription, "/privacy-policy/");

export default function Page() {
  return <PlainView page={page} path="/privacy-policy/" crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />;
}
