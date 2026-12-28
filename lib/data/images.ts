// Your photos live in /public/images/ as .webp files.
import { serviceAlts } from "./own-images";

export type SiteImage = { url: string; alt: string; source: string };

// Edit each alt text so it matches what the photo actually shows.
function own(name: string, alt: string): SiteImage {
  return { url: `/images/${name}.webp`, alt, source: "" };
}

export const heroPlumber: SiteImage = own("home-hero", "Plumber tightening a pipe fitting with a wrench");
export const vanImage: SiteImage = own("service-van", "James's Plumbing service van design");

const lib = {
  hero: own("plumber-at-work", "Plumber measuring a pipe with tools nearby"),
  emergency: own("emergency-plumber", "Plumber making an urgent repair under a sink"),
  drain: own("drain-sewer", "Plumber clearing a drain line outside a home"),
  heater: own("water-heater", "Plumber inspecting a tank water heater"),
  leak: own("leak-repair", "Gloved hands repairing a pipe inside a wall"),
  pipes: own("water-line", "Plumber repairing a water line in a yard"),
  repipe: own("repiping", "New water pipes being installed between wall studs"),
  fixture: own("fixtures", "Plumber installing a kitchen faucet"),
  gas: own("gas-line", "Plumber checking a gas line fitting"),
  filter: own("water-softener", "Plumber installing a water softener in a garage"),
  valves: own("backflow-valves", "Plumber testing a backflow preventer"),
  pump: own("outdoor-pump", "Plumber servicing a water pump outside a house"),
  plumber: own("plumber-at-work", "Plumber measuring a pipe with tools nearby"),
  about: own("about-plumber", "Plumber standing in a residential driveway"),
  commercial: { url: "/images/commercial.jpeg", alt: "Plumber working on pipes in a commercial kitchen", source: "" },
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
  // A page's own photo wins; otherwise the category photo is used.
  if (Object.prototype.hasOwnProperty.call(serviceAlts, slug)) {
    return { url: `/images/services/${slug}.webp`, alt: serviceAlts[slug], source: "" };
  }
  return lib[bySlug[slug] ?? byGroup[group] ?? "plumber"];
}

// Deterministic varied hero photo for pages without a topic-specific image (cities, guides, company pages).
const rotation: (keyof typeof lib)[] = ["hero", "plumber", "pipes", "repipe", "fixture", "about", "leak", "heater", "valves", "drain"];
export function heroFor(key: string): SiteImage {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return lib[rotation[h % rotation.length]];
}