import type { Metadata } from "next";
import { plain } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { PlainView } from "@/components/Views";

const page = plain("projects");
export const metadata: Metadata = pageMeta(page.title, page.metaDescription, "/projects/");

export default function Page() {
  return <PlainView page={page} path="/projects/" crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]} />;
}
