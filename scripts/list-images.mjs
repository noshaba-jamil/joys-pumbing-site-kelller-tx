// Run: node scripts/list-images.mjs   (after adding or removing photos)
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";

const alts = {
  "water-softener-installation": "Plumber installing a new water softener tank in a garage",
  "water-softener-repair": "Plumber adjusting the control valve on top of a water softener",
  "water-softener-replacement": "Old rusty water softener beside a new one being installed in a garage",
  "salt-free-water-conditioners": "Salt-free water conditioner tank mounted on a main water line",
  "whole-house-water-filtration": "Plumber changing a cartridge in a whole-house water filter system",
  "reverse-osmosis": "Plumber installing a reverse osmosis system under a kitchen sink",
  "emergency-plumber": "Plumber arriving at a front door at night carrying a tool bag",
  "burst-pipe-repair": "Plumber clamping a split copper pipe spraying water in a utility room",
  "frozen-pipe-repair": "Plumber warming a frost-covered outdoor pipe with a heat gun",
  "water-damage-plumbing": "Plumber inspecting a leaking pipe behind water-stained drywall",
  "drain-cleaning": "Plumber running a hand-held drain auger into a bathroom sink drain",
  "main-line-clog-sewer-backup": "Plumber feeding a large drain machine cable into a sewer cleanout in a yard",
  "hydro-jetting": "Plumber feeding a high-pressure water jetting hose into a sewer cleanout",
  "sewer-camera-inspection": "Plumber watching a sewer inspection camera monitor beside a cleanout",
  "sewer-line-repair": "Plumber joining new PVC sewer pipe in an open trench",
  "trenchless-sewer-repair": "Plumber preparing a pipe liner at a small excavation pit in a lawn",
  "root-intrusion-removal": "Gloved hands holding tree roots pulled from a sewer pipe",
  "floor-drain-service": "Plumber clearing a floor drain in a laundry room",
  "septic-to-city-sewer": "New PVC sewer line in a trench running from a house toward the street",
  "grease-trap-cleaning": "Technician opening a grease trap in a commercial kitchen",
  "water-heater-repair": "Plumber testing a water heater thermostat with a multimeter",
  "water-heater-replacement": "Plumber moving a new tank water heater on a hand truck beside the old one",
  "tankless-water-heaters": "Plumber installing a wall-mounted tankless water heater",
  "tankless-descaling": "Plumber flushing a tankless water heater with a small pump, hoses and bucket",
  "water-heater-leaking": "Water pooled under a tank water heater while a plumber inspects it",
  "heat-pump-water-heaters": "Plumber installing a heat pump water heater in a garage",
  "recirculating-pumps": "Plumber installing a small hot water recirculating pump on copper pipes",
  "leak-detection": "Plumber using an acoustic leak detector on a tile floor",
  "slab-leak-repair": "Plumber repairing a pipe in a square opening cut in a concrete floor",
  "pipe-leak-repair": "Gloved hands repairing a dripping copper pipe inside an open wall",
  "under-slab-pipe-rerouting": "Plumber running new PEX pipe through an attic",
  "repiping": "New red and blue PEX pipes installed between exposed wall studs",
  "polybutylene-pipe-replacement": "Plumber replacing gray polybutylene pipe with new PEX pipe",
  "galvanized-pipe-replacement": "Gloved hands holding a corroded galvanized pipe next to a new copper pipe",
  "copper-pinhole-leak-repair": "Close view of a tiny spray from a pinhole in a copper pipe being repaired",
  "water-line-repair": "Plumber repairing an underground water line in a front yard trench",
  "low-water-pressure": "Plumber checking weak water flow from a shower head",
  "high-water-pressure-prv": "Plumber installing a brass pressure reducing valve with a gauge",
  "water-hammer-fix": "Plumber installing a water hammer arrestor on a washing machine supply line",
  "toilet-repair": "Plumber adjusting the fill valve inside an open toilet tank",
  "toilet-installation": "Plumber setting a new toilet onto the floor flange in a bathroom",
  "bidet-installation": "Plumber attaching a bidet seat to a toilet",
  "faucet-repair-installation": "Plumber installing a new kitchen faucet",
  "shower-valve-showerhead": "Plumber replacing a shower valve cartridge in a tiled wall",
  "tub-shower-installation": "Plumber connecting the drain of a new bathtub",
  "garbage-disposal": "Plumber installing a garbage disposal under a kitchen sink",
  "washing-machine-hookup": "Plumber connecting washing machine hoses to wall valves",
  "hose-bib-repair": "Plumber repairing an outdoor hose faucet on a brick wall",
  "gas-line-installation-repair": "Plumber fitting a black steel gas pipe with two wrenches",
  "gas-leak-detection": "Plumber checking a gas fitting with a handheld electronic leak detector",
  "outdoor-gas-lines": "Plumber connecting a gas line to a backyard grill",
  "generator-gas-hookup": "Plumber connecting a gas line to a home standby generator",
  "natural-gas-propane-conversion": "Plumber changing the gas orifice on a kitchen range",
  "well-water-pumps": "Plumber servicing a well pump and pressure tank",
  "backflow-testing": "Plumber testing a brass backflow preventer with a gauge kit",
  "outdoor-kitchen-plumbing": "Plumber connecting a sink in an outdoor patio kitchen",
  "pool-spa-plumbing": "Plumber working on PVC pipes at pool equipment",
  "yard-drainage": "Plumber laying perforated drain pipe in a gravel trench in a yard",
  "sump-pumps": "Plumber lowering a sump pump into a sump pit",
  "ejector-pumps": "Plumber installing a sewage ejector pump into a sealed basin",
  "bathroom-remodel-plumbing": "Plumber roughing in pipes in a bathroom with open studs",
  "kitchen-remodel-plumbing": "Plumber running pipes in a kitchen under renovation",
  "new-construction-plumbing": "Plumber laying drain pipes at a new home construction site before the slab pour",
  "basement-bathroom-upflush": "Plumber installing an upflush toilet pump unit in a basement",
  "ada-accessible-bathroom": "Plumber installing a wall-hung sink in an accessible bathroom with grab bars",
  "pre-purchase-plumbing-inspection": "Plumber with a clipboard inspecting pipes under a sink in an empty house",
  "home-sale-plumbing-certification": "Plumber reviewing an inspection report with a homeowner",
  "landlord-rental-plumbing": "Plumber talking with a property owner at the door of a rental home",
  "senior-aging-in-place-plumbing": "Plumber showing an older homeowner an easy-grip lever faucet",
  "maintenance-plans": "Plumber checking a water heater while marking a maintenance checklist",
  "restaurant-grease-interceptors": "Technician servicing a grease interceptor outside a restaurant",
  "property-management-hoa": "Plumber working on a shared water manifold at a townhome community",
  "apartments-multifamily": "Plumber working on a row of water meters at an apartment building",
  "medical-dental-offices": "Plumber repairing a sink in a dental office",
  "commercial-water-softeners": "Plumber installing large twin water softener tanks in a commercial utility room"
};

mkdirSync("public/images/services", { recursive: true });
mkdirSync("lib/data", { recursive: true });
const found = readdirSync("public/images/services")
  .filter((f) => f.endsWith(".webp"))
  .map((f) => f.slice(0, -5));

const known = found.filter((s) => alts[s]);
const wrong = found.filter((s) => !alts[s]);
const missing = Object.keys(alts).filter((s) => !found.includes(s));

const map = Object.fromEntries(known.map((s) => [s, alts[s]]));
writeFileSync(
  "lib/data/own-images.ts",
  "// Generated by scripts/list-images.mjs. Do not edit by hand.\n" +
    "export const serviceAlts: Record<string, string> = " + JSON.stringify(map, null, 2) + ";\n"
);

console.log(`Using ${known.length} of ${Object.keys(alts).length} service photos.`);
if (wrong.length) console.log("Check these file names:", wrong.join(", "));
if (missing.length) console.log("Still missing:", missing.join(", "));