import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { StickyMobileBar } from "@/components/Common";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import Analytics from "@/components/Analytics";
import { SITE } from "@/lib/site";
import { servicesMenu, softenerMenu, locations, locationPath } from "@/lib/pages";
import { rootSchemaGraph } from "@/lib/schema";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Poppins({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Plumber in Keller, TX | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description: "Water softener installation and full-service residential and commercial plumbing in Keller, TX and nearby DFW cities.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="font-body">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(rootSchemaGraph()) }} />
        <AnnouncementBar />
        <Header servicesMenu={servicesMenu} softenerMenu={softenerMenu} areas={locations.map((l) => ({ path: locationPath(l), label: l.name }))} />
        <main className="pb-16 md:pb-0">{children}</main>
        <Footer />
        <StickyMobileBar />
        <Analytics />
      </body>
    </html>
  );
}
