import type { Metadata } from "next";
import { plain } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { PlainView } from "@/components/Views";

const page = plain("terms");
export const metadata: Metadata = pageMeta(page.title, page.metaDescription, "/terms/");

export default function Page() {
  return <PlainView page={page} path="/terms/" crumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]} />;
}
