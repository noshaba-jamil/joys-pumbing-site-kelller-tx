import type { Metadata } from "next";
import { plain } from "@/lib/pages";
import { pageMeta } from "@/lib/schema";
import { PlainView } from "@/components/Views";

const page = plain("financing-and-specials");
export const metadata: Metadata = pageMeta(page.title, page.metaDescription, "/financing-and-specials/");

export default function Page() {
  return <PlainView page={page} path="/financing-and-specials/" crumbs={[{ label: "Home", href: "/" }, { label: "Financing & Specials" }]} />;
}
