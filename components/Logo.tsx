import Image from "next/image";
import { SITE } from "@/lib/site";

// Approved logo (mascot + wordmark), from /public/brand/joeys-logo.png.
// Header: transparent PNG on white. Footer: use `plate` so it sits on a white rounded plate (dark artwork).
export function Logo({ className = "h-14 w-auto", plate = false, priority = false }: { className?: string; plate?: boolean; priority?: boolean }) {
  const img = (
    <Image
      src="/brand/joeys-logo.png"
      alt={`${SITE.name} — plumbing in Keller, TX`}
      width={900}
      height={338}
      sizes="200px"
      loading={priority ? "eager" : "lazy"}
      className={`shrink-0 object-contain ${className}`}
    />
  );
  return plate ? <span className="inline-block rounded-2xl bg-white px-4 py-2 shadow-md">{img}</span> : img;
}