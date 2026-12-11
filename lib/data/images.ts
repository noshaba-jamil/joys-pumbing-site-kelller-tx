// All stock images are from Pexels (images.pexels.com): free for commercial use, no attribution required.
// They are generic stock photography used to illustrate each topic — never labelled as
// James's Plumbing's own team or completed work. Swap in real photos by editing this file.

export type SiteImage = { url: string; alt: string; source: string };

// Client-supplied brand artwork (served from /public/brand). The van art has the phone number and a
// "24/7 Emergency Service" line baked in (matches the confirmed emergency availability). An unverified
// badge line was removed from the artwork. Original kept outside the project.
// Home hero photo, cropped from the client's approved homepage mockup (baked-in badge/text removed).
export const heroPlumber: SiteImage = { url: "/brand/hero-plumber.jpg", alt: "Plumber in a green James's Plumbing-style uniform tightening a pipe fitting with a wrench", source: "" };

export const vanImage: SiteImage = { url: "/brand/joeys-van.jpg", alt: "James's Plumbing van design with mascot, phone number and service icons", source: "" };

function pexels(id: number, alt: string): SiteImage {
  return {
    url: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`,
    alt,
    source: `https://www.pexels.com/photo/${id}/`,
  };
}

const lib = {
  hero: pexels(29226620, "Plumber installing pipe with specialized tools"),
  emergency: pexels(32588548, "Plumber working on a pipe repair with a wrench"),
  drain: pexels(16509869, "Worker using a wrench on pipes in an indoor setting"),
  heater: pexels(7859953, "Hands adjusting a boiler system with precise instrumentation"),
  leak: pexels(35072812, "Close-up of hands repairing mechanical equipment"),
  pipes: pexels(12142829, "Interconnected gray metal pipes on a wall"),
  repipe: pexels(6419128, "Plumber installing pipe fittings"),
  fixture: pexels(8488058, "Close-up of a plumber's wrench on a wooden surface"),
  gas: pexels(27354192, "Worker welding steel pipes, showcasing safety gear"),
  filter: pexels(1029635, "A water filter system with pipes and machinery"),
  valves: pexels(29248902, "Industrial pipes with colorful valves against a wall"),
  pump: pexels(35290675, "Technician working with a water pump"),
  plumber: pexels(8486975, "Plumber wearing protective gear, ready for work indoors"),
  about: pexels(8486978, "Plumber in safety gear holding a wrench"),
  commercial: pexels(33388390, "Technician repairing equipment in a workshop setting"),
};

const byGroup: Record<string, keyof typeof lib> = {
  Emergency: "emergency",
  "Drains & Sewer": "drain",
  "Water Heaters": "heater",
  "Leaks & Pipes": "leak",
  "Fixtures & Appliances": "fixture",
  Gas: "gas",
  "Water Quality": "filter",
  "Water Softeners": "filter",
  Outdoor: "pump",
  "Remodel & New Build": "repipe",
  Inspection: "plumber",
  "Customer Types": "plumber",
  Commercial: "commercial",
};

const bySlug: Record<string, keyof typeof lib> = {
  "repiping": "repipe",
  "polybutylene-pipe-replacement": "repipe",
  "galvanized-pipe-replacement": "repipe",
  "water-line-repair": "pipes",
  "backflow-testing": "valves",
  "sewer-line-repair": "drain",
  "whole-house-water-filtration": "filter",
  "reverse-osmosis": "filter",
};

export const images = lib;
export function imageForService(slug: string, group: string): SiteImage {
  return lib[bySlug[slug] ?? byGroup[group] ?? "plumber"];
}

// Deterministic varied hero photo for pages without a topic-specific image (cities, guides, company pages).
const rotation: (keyof typeof lib)[] = ["hero", "plumber", "pipes", "repipe", "fixture", "about", "leak", "heater", "valves", "drain"];
export function heroFor(key: string): SiteImage {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return lib[rotation[h % rotation.length]];
}
