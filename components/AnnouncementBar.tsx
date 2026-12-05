import { SITE } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="bg-dark text-sm text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-1 px-4 py-2 md:justify-between">
        <p className="font-medium">
          {SITE.is24_7 ? "Emergency Plumbing Available 24/7" : "Water softener installation & full-service plumbing in Keller, TX"}
        </p>
        <p className="hidden text-white/80 md:block">Serving Keller and 15 nearby North Texas cities</p>
        <a href={`tel:${SITE.phoneTel}`} className="font-semibold text-accent hover:underline">
          Call {SITE.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
