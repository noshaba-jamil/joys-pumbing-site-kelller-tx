// Master list of every approved page. Plain data, no imports — safe to load with node directly.
// path = canonical URL path (leading + trailing slash). label = nav label.

export type PageDef = { path: string; label: string; group?: string };

export const CORE: PageDef[] = [
  { path: "/", label: "Home" },
  { path: "/keller-tx-plumber/", label: "Keller, TX Plumber" },
  { path: "/about/", label: "About" },
  { path: "/about/our-team/", label: "Our Team" },
  { path: "/contact/", label: "Contact" },
  { path: "/pricing/", label: "Pricing" },
  { path: "/financing-and-specials/", label: "Financing & Specials" },
  { path: "/privacy-policy/", label: "Privacy Policy" },
  { path: "/terms/", label: "Terms" },
  { path: "/sitemap/", label: "Sitemap" },
];

export const PROJECTS_HUB: PageDef = { path: "/projects/", label: "Projects" };
export const SERVICES_HUB: PageDef = { path: "/services/", label: "Services" };
export const COMMERCIAL_HUB: PageDef = { path: "/commercial-plumbing/", label: "Commercial Plumbing" };
export const AREAS_HUB: PageDef = { path: "/service-areas/", label: "Service Areas" };
export const RESOURCES_HUB: PageDef = { path: "/resources/", label: "Resources" };

const s = (group: string, slug: string, label: string): PageDef => ({ path: `/services/${slug}/`, label, group });

// Water softener cluster (6 under /services/, the 7th is under /commercial-plumbing/)
export const SOFTENER: PageDef[] = [
  s("Water Softeners", "water-softener-installation", "Water Softener Installation"),
  s("Water Softeners", "water-softener-repair", "Water Softener Repair"),
  s("Water Softeners", "water-softener-replacement", "Water Softener Replacement"),
  s("Water Softeners", "salt-free-water-conditioners", "Salt-Free Water Conditioners"),
  s("Water Softeners", "whole-house-water-filtration", "Whole-House Water Filtration"),
  s("Water Softeners", "reverse-osmosis", "Reverse Osmosis Systems"),
];

export const SERVICES: PageDef[] = [
  s("Emergency", "emergency-plumber", "Emergency Plumber"),
  s("Emergency", "burst-pipe-repair", "Burst Pipe Repair"),
  s("Emergency", "frozen-pipe-repair", "Frozen Pipe Repair"),
  s("Emergency", "water-damage-plumbing", "Water Damage Plumbing"),

  s("Drains & Sewer", "drain-cleaning", "Drain Cleaning"),
  s("Drains & Sewer", "main-line-clog-sewer-backup", "Main Line Clog & Sewer Backup"),
  s("Drains & Sewer", "hydro-jetting", "Hydro Jetting"),
  s("Drains & Sewer", "sewer-camera-inspection", "Sewer Camera Inspection"),
  s("Drains & Sewer", "sewer-line-repair", "Sewer Line Repair"),
  s("Drains & Sewer", "trenchless-sewer-repair", "Trenchless Sewer Repair"),
  s("Drains & Sewer", "root-intrusion-removal", "Root Intrusion Removal"),
  s("Drains & Sewer", "floor-drain-service", "Floor Drain Service"),
  s("Drains & Sewer", "septic-to-city-sewer", "Septic to City Sewer"),
  s("Drains & Sewer", "grease-trap-cleaning", "Grease Trap Cleaning"),

  s("Water Heaters", "water-heater-repair", "Water Heater Repair"),
  s("Water Heaters", "water-heater-replacement", "Water Heater Replacement"),
  s("Water Heaters", "tankless-water-heaters", "Tankless Water Heaters"),
  s("Water Heaters", "tankless-descaling", "Tankless Descaling"),
  s("Water Heaters", "water-heater-leaking", "Leaking Water Heater"),
  s("Water Heaters", "heat-pump-water-heaters", "Heat Pump Water Heaters"),
  s("Water Heaters", "recirculating-pumps", "Recirculating Pumps"),

  s("Leaks & Pipes", "leak-detection", "Leak Detection"),
  s("Leaks & Pipes", "slab-leak-repair", "Slab Leak Repair"),
  s("Leaks & Pipes", "pipe-leak-repair", "Pipe Leak Repair"),
  s("Leaks & Pipes", "under-slab-pipe-rerouting", "Under-Slab Pipe Rerouting"),
  s("Leaks & Pipes", "repiping", "Repiping"),
  s("Leaks & Pipes", "polybutylene-pipe-replacement", "Polybutylene Pipe Replacement"),
  s("Leaks & Pipes", "galvanized-pipe-replacement", "Galvanized Pipe Replacement"),
  s("Leaks & Pipes", "copper-pinhole-leak-repair", "Copper Pinhole Leak Repair"),
  s("Leaks & Pipes", "water-line-repair", "Water Line Repair"),
  s("Leaks & Pipes", "low-water-pressure", "Low Water Pressure"),
  s("Leaks & Pipes", "high-water-pressure-prv", "High Water Pressure & PRV"),
  s("Leaks & Pipes", "water-hammer-fix", "Water Hammer Fix"),

  s("Fixtures & Appliances", "toilet-repair", "Toilet Repair"),
  s("Fixtures & Appliances", "toilet-installation", "Toilet Installation"),
  s("Fixtures & Appliances", "bidet-installation", "Bidet Installation"),
  s("Fixtures & Appliances", "faucet-repair-installation", "Faucet Repair & Installation"),
  s("Fixtures & Appliances", "shower-valve-showerhead", "Shower Valve & Showerhead"),
  s("Fixtures & Appliances", "tub-shower-installation", "Tub & Shower Installation"),
  s("Fixtures & Appliances", "garbage-disposal", "Garbage Disposal"),
  s("Fixtures & Appliances", "washing-machine-hookup", "Washing Machine Hookup"),
  s("Fixtures & Appliances", "hose-bib-repair", "Hose Bib Repair"),

  s("Gas", "gas-line-installation-repair", "Gas Line Installation & Repair"),
  s("Gas", "gas-leak-detection", "Gas Leak Detection"),
  s("Gas", "outdoor-gas-lines", "Outdoor Gas Lines"),
  s("Gas", "generator-gas-hookup", "Generator Gas Hookup"),
  s("Gas", "natural-gas-propane-conversion", "Natural Gas & Propane Conversion"),

  s("Water Quality", "well-water-pumps", "Well Water Pumps"),

  s("Outdoor", "backflow-testing", "Backflow Testing"),
  s("Outdoor", "outdoor-kitchen-plumbing", "Outdoor Kitchen Plumbing"),
  s("Outdoor", "pool-spa-plumbing", "Pool & Spa Plumbing"),
  s("Outdoor", "yard-drainage", "Yard Drainage"),
  s("Outdoor", "sump-pumps", "Sump Pumps"),
  s("Outdoor", "ejector-pumps", "Ejector Pumps"),

  s("Remodel & New Build", "bathroom-remodel-plumbing", "Bathroom Remodel Plumbing"),
  s("Remodel & New Build", "kitchen-remodel-plumbing", "Kitchen Remodel Plumbing"),
  s("Remodel & New Build", "new-construction-plumbing", "New Construction Plumbing"),
  s("Remodel & New Build", "basement-bathroom-upflush", "Basement Bathroom Upflush"),
  s("Remodel & New Build", "ada-accessible-bathroom", "ADA Accessible Bathroom"),

  s("Inspection", "pre-purchase-plumbing-inspection", "Pre-Purchase Plumbing Inspection"),
  s("Inspection", "home-sale-plumbing-certification", "Home Sale Plumbing Certification"),

  s("Customer Types", "landlord-rental-plumbing", "Landlord & Rental Plumbing"),
  s("Customer Types", "senior-aging-in-place-plumbing", "Senior & Aging-in-Place Plumbing"),
  s("Customer Types", "maintenance-plans", "Plumbing Maintenance Plans"),
];

export const COMMERCIAL: PageDef[] = [
  { path: "/commercial-plumbing/restaurant-grease-interceptors/", label: "Restaurant Grease Interceptors" },
  { path: "/commercial-plumbing/property-management-hoa/", label: "Property Management & HOA Plumbing" },
  { path: "/commercial-plumbing/apartments-multifamily/", label: "Apartment & Multifamily Plumbing" },
  { path: "/commercial-plumbing/medical-dental-offices/", label: "Medical & Dental Office Plumbing" },
  { path: "/commercial-plumbing/commercial-water-softeners/", label: "Commercial Water Softeners" },
];

// The 15 service-area cities (Keller itself is /keller-tx-plumber/ in CORE)
export const CITIES: PageDef[] = [
  ["southlake-tx", "Southlake"], ["colleyville-tx", "Colleyville"], ["roanoke-tx", "Roanoke"],
  ["westlake-tx", "Westlake"], ["watauga-tx", "Watauga"], ["haslet-tx", "Haslet"],
  ["saginaw-tx", "Saginaw"], ["trophy-club-tx", "Trophy Club"], ["north-richland-hills-tx", "North Richland Hills"],
  ["haltom-city-tx", "Haltom City"], ["fort-worth-alliance-tx", "Fort Worth Alliance"], ["grapevine-tx", "Grapevine"],
  ["flower-mound-tx", "Flower Mound"], ["hurst-tx", "Hurst"], ["bedford-tx", "Bedford"],
].map(([slug, label]) => ({ path: `/service-areas/${slug}/`, label }));

const r = (group: string, slug: string): PageDef => ({ path: `/resources/${slug}/`, label: slug, group });
export const RESOURCES: PageDef[] = [
  r("Water Softeners", "water-softener-cost-keller"),
  r("Water Softeners", "water-softener-downsides"),
  r("Water Softeners", "hard-water-in-keller"),
  r("Water Softeners", "how-to-size-a-water-softener"),
  r("Water Softeners", "salt-based-vs-salt-free-softener"),
  r("Water Softeners", "signs-you-have-hard-water"),
  r("Water Softeners", "water-softener-maintenance-and-salt"),
  r("Water Softeners", "water-softener-and-tankless-water-heater-scale"),
  r("Water Softeners", "does-a-water-softener-need-a-drain-and-power"),
  r("Water Softeners", "water-softener-vs-water-filter"),
  r("Costs", "plumber-cost-per-hour-texas"),
  r("Costs", "how-much-does-a-plumber-cost-for-3-hours"),
  r("Costs", "slab-leak-repair-cost-keller"),
  r("Costs", "water-heater-replacement-cost-keller"),
  r("Costs", "sewer-line-replacement-cost"),
  r("Keller & North Texas", "clay-soil-foundation-shifts-and-plumbing"),
  r("Keller & North Texas", "prevent-frozen-pipes-north-texas"),
  r("Keller & North Texas", "polybutylene-pipes-in-1990s-homes"),
  r("Keller & North Texas", "high-water-pressure-new-subdivisions"),
  r("Keller & North Texas", "is-keller-tx-a-wealthy-area"),
  r("Decision Guides", "how-to-find-a-good-plumber"),
  r("Decision Guides", "tank-vs-tankless-water-heater"),
  r("Decision Guides", "signs-of-a-slab-leak"),
  r("Decision Guides", "when-to-repipe-your-house"),
  r("Decision Guides", "what-to-do-when-a-pipe-bursts"),
  r("Decision Guides", "water-heater-maintenance-checklist"),
  r("Small Niches", "dishwasher-ice-maker-line-hookup"),
  r("Small Niches", "code-violation-corrections-texas"),
  r("Small Niches", "plumbing-insurance-claims"),
  r("Small Niches", "rainwater-harvesting-hookups"),
  r("Small Niches", "home-warranty-plumbing-claims"),
  r("Small Niches", "pot-filler-and-utility-sink-installation"),
  r("Small Niches", "water-heater-pilot-light-and-not-heating"),
  r("Small Niches", "running-toilet-fixes"),
];

export function allPaths(): string[] {
  return [
    ...CORE.map((p) => p.path), PROJECTS_HUB.path, SERVICES_HUB.path, COMMERCIAL_HUB.path, AREAS_HUB.path, RESOURCES_HUB.path,
    ...SOFTENER.map((p) => p.path), ...SERVICES.map((p) => p.path), ...COMMERCIAL.map((p) => p.path),
    ...CITIES.map((p) => p.path), ...RESOURCES.map((p) => p.path),
  ];
}
