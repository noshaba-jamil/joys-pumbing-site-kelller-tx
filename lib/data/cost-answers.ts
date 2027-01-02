// "How much does it cost?" section for service pages. Ranges come from the tables in core.ts (the /pricing/ page), so edit prices there only.
import type { ContentBlock, ServicePage } from "@/lib/types";
import { corePages } from "@/lib/data/content/core";

// How each job reads in a sentence: "How much does ___ cost in the Keller area?"
const jobs: Record<string, string> = {
  "water-softener-repair": "water softener repair",
  "water-softener-replacement": "water softener replacement",
  "salt-free-water-conditioners": "a salt-free water conditioner",
  "whole-house-water-filtration": "whole-house water filtration",
  "reverse-osmosis": "a reverse osmosis drinking water system",
  "water-heater-repair": "water heater repair",
  "water-heater-replacement": "a standard 40 to 50 gallon water heater replacement",
  "tankless-water-heaters": "a gas tankless water heater",
  "heat-pump-water-heaters": "a heat pump water heater",
  "tankless-descaling": "tankless water heater descaling",
  "recirculating-pumps": "a recirculating pump",
  "water-heater-leaking": "finding the cause of a water heater leak",
  "drain-cleaning": "cleaning a single drain",
  "main-line-clog-sewer-backup": "clearing a main line clog",
  "hydro-jetting": "hydro jetting",
  "sewer-camera-inspection": "a sewer camera inspection",
  "root-intrusion-removal": "sewer root removal",
  "sewer-line-repair": "a sewer line spot repair",
  "trenchless-sewer-repair": "trenchless sewer lining",
  "floor-drain-service": "floor drain service",
  "septic-to-city-sewer": "a septic to city sewer connection",
  "grease-trap-cleaning": "grease trap cleaning",
  "leak-detection": "leak detection",
  "slab-leak-repair": "a slab leak spot repair",
  "under-slab-pipe-rerouting": "under-slab pipe rerouting",
  repiping: "repiping a whole house",
  "polybutylene-pipe-replacement": "polybutylene pipe replacement",
  "galvanized-pipe-replacement": "galvanized pipe replacement",
  "copper-pinhole-leak-repair": "copper pinhole leak repair",
  "water-line-repair": "water line repair",
  "burst-pipe-repair": "burst pipe repair",
  "frozen-pipe-repair": "frozen pipe repair",
  "low-water-pressure": "finding the cause of low water pressure",
  "high-water-pressure-prv": "installing or replacing a pressure reducing valve",
  "water-hammer-fix": "fixing water hammer",
  "toilet-repair": "toilet repair",
  "toilet-installation": "toilet installation",
  "bidet-installation": "bidet installation",
  "faucet-repair-installation": "faucet repair or installation",
  "shower-valve-showerhead": "shower valve or showerhead work",
  "tub-shower-installation": "tub or shower installation",
  "garbage-disposal": "garbage disposal repair or installation",
  "washing-machine-hookup": "a washing machine hookup",
  "hose-bib-repair": "hose bib repair",
  "gas-line-installation-repair": "gas line installation or repair",
  "gas-leak-detection": "gas leak detection",
  "outdoor-gas-lines": "an outdoor gas line",
  "generator-gas-hookup": "a generator gas hookup",
  "natural-gas-propane-conversion": "a natural gas or propane conversion",
  "backflow-testing": "backflow testing",
  "sump-pumps": "a sump pump",
  "ejector-pumps": "an ejector pump",
  "yard-drainage": "yard drainage work",
  "well-water-pumps": "a well water pump",
  "outdoor-kitchen-plumbing": "outdoor kitchen plumbing",
  "pool-spa-plumbing": "pool or spa plumbing",
  "bathroom-remodel-plumbing": "bathroom remodel plumbing",
  "kitchen-remodel-plumbing": "kitchen remodel plumbing",
  "pre-purchase-plumbing-inspection": "a pre-purchase plumbing inspection",
};

const ranges: Record<string, { range: string; drivers: string }> = {};
for (const block of corePages.pricing.body) {
  if (block.type !== "table") continue;
  for (const [job, range, drivers] of block.rows) {
    const slug = job.match(/\]\(\/services\/([a-z-]+)\/\)/)?.[1];
    if (slug) ranges[slug] = { range, drivers };
  }
}

const capital = (s: string) => s[0].toUpperCase() + s.slice(1);

// Empty when the service has no price row, or when the page already has its own cost section.
export function costBlocks(page: ServicePage): ContentBlock[] {
  const job = jobs[page.slug];
  const price = ranges[page.slug];
  if (!job || !price || page.body.some((b) => b.type === "h2" && /\b(cost|price)/i.test(b.text))) return [];
  const range = price.range.replace(/^(Roughly|Often) /, "about ").replace(/\+$/, " or more");
  const drivers = price.drivers.replace(/^Cause: /, "");
  return [
    { type: "h2", text: `How much does ${job} cost in the Keller area?`, id: "typical-cost" },
    { type: "p", text: `**${capital(job)} commonly costs ${range}.** What moves the price: ${/^[A-Z][a-z]/.test(drivers) ? drivers[0].toLowerCase() + drivers.slice(1) : drivers}. This is a general North Texas estimate, not a quote from James's Plumbing. Compare other jobs on our [pricing page](/pricing/).` },
  ];
}
