// Page-level enrichments applied to every non-locked service page: step-by-step guidance, verified data points
// with cited sources, and FAQ answers long enough to stand alone as direct answers (20-60 words).
// Only facts verified against the cited source belong in `groupFacts`.
import type { FAQItem, ContentBlock } from "@/lib/types";

export type GroupSteps = { lead: string; steps: string[] };
const CALL = "Call (817) 751-7374 and describe what you see, hear or smell so the problem can be sized up.";

export const groupSteps: Record<string, GroupSteps> = {
  Emergency: {
    lead: "In a plumbing emergency, stop the water or gas source first, make the area safe, and then call. These steps limit damage while you wait for help, and they apply to most urgent plumbing problems at home or at a business.",
    steps: ["Shut off the main water valve, or the gas valve if you smell gas.", "Switch off power to wet areas only if you can reach the panel without standing in water.", CALL, "Move valuables and take photos of any damage for insurance.", "Keep people and pets away from standing water or sewage."],
  },
  "Drains & Sewer": {
    lead: "For a slow or blocked drain, work from the simplest check to the most serious one. If more than one fixture is affected, the blockage is likely in a shared line and plunging will not fix it.",
    steps: ["Note which fixtures are slow or backing up; one fixture points to a local clog, several point to the main line.", "Stop running water, including the washing machine and dishwasher.", "Avoid mixing chemical drain cleaners; they can be dangerous and complicate repair.", CALL, "After the blockage is cleared, ask whether a camera inspection is advisable to find the cause."],
  },
  "Water Heaters": {
    lead: "When a water heater misbehaves, make it safe first, then identify the symptom. Leaks, no hot water and unusual noises each point to different causes, so the first few steps below keep you safe while you gather clues.",
    steps: ["If water is leaking, keep away from wet electrical equipment and do not touch switches or controls in a wet area. Close the cold supply valve only if you can reach it safely. If you smell gas, leave and call 911 or your gas utility from outside.", "Note the symptom: no hot water, lukewarm water, noise, leak or odor.", "Do not remove access panels or attempt electrical or gas system checks.", CALL, "Keep the model label details handy, such as capacity and fuel type."],
  },
  "Leaks & Pipes": {
    lead: "To confirm and contain a leak, find the shutoff, check the meter and limit damage. A quick meter test tells you whether water is escaping somewhere in the system, even when nothing is visibly wet.",
    steps: ["Turn off the water at the fixture's stop valve, or at the main if the source is unknown.", "Read the water meter, avoid using water for two hours, and read it again; movement suggests a leak, as the EPA advises.", "Look for damp spots, stains, warm floor areas or the sound of running water.", CALL, "Dry the area and photograph any damage."],
  },
  "Fixtures & Appliances": {
    lead: "Most fixture problems start with a small leak or a worn part. Close the stop valve first, then describe the fixture and the symptom so the right parts and tools are ready.",
    steps: ["Close the fixture's stop valve under the sink, behind the toilet or at the appliance.", "Note the make, model and the exact symptom: drip, weak flow, noise or poor drainage.", "Place a towel or bucket to protect the cabinet or floor.", CALL, "Avoid forcing corroded valves, which can break and make the leak larger."],
  },
  Gas: {
    lead: "With any gas concern, safety comes before everything else. If you smell gas, leave the building and call from outside; never switch lights or use a phone near the odor.",
    steps: ["If you smell gas, leave immediately and call your gas utility or 911 from outside.", "Do not use switches, lighters or phones inside the building.", "For planned work, note every gas appliance and where each one sits.", CALL, "Expect a pressure test and permit and inspection checks where required."],
  },
  "Water Quality": {
    lead: "Good water treatment starts with knowing what is in your water. Test first, then choose equipment that matches the problem, since softeners, filters and reverse osmosis solve different issues.",
    steps: ["Note the symptoms: scale, spotting, taste, odor, stains or low pressure.", "Test hardness and any other concern of interest.", "Read the City of Keller's water quality report for context.", CALL, "Compare equipment options against your results before choosing."],
  },
  Outdoor: {
    lead: "Outdoor plumbing problems are often seasonal or weather-related. Locate the shutoff for the affected line first, then describe the symptom and where it appears.",
    steps: ["Find and close the shutoff for the affected line.", "Note where water pools, drains slowly or where the fixture fails.", "Photograph the area, including any nearby trees or grade changes.", CALL, "Keep the area clear of heavy equipment until it has been checked."],
  },
  "Remodel & New Build": {
    lead: "Plumbing for remodels and new construction goes smoothly when fixture locations and the schedule are settled early. Gather your plans and fixture choices before the call.",
    steps: ["List the fixtures and appliances involved and their desired locations.", "Gather plans, measurements and any fixture spec sheets.", CALL, "Confirm permit and inspection needs for the scope of work.", "Coordinate the plumbing schedule with other trades."],
  },
  Inspection: {
    lead: "An inspection is most useful when you know what you want answered. Decide whether the goal is a pending sale, a recurring problem or general peace of mind, and say so on the call.",
    steps: ["Decide what you need to know: leaks, drains, sewer, water heater or the whole system.", "Locate access points such as cleanouts, the water heater and shutoff valves.", CALL, "Ask for what will be inspected and how findings are reported.", "Keep the report for future repairs or for the sale."],
  },
  "Customer Types": {
    lead: "Property owners and managers get the most from plumbing service when problems are described clearly and access is arranged ahead of time. Gather the basics before you call.",
    steps: ["Note the property address and the unit or area affected.", "Describe the symptom and when it started.", CALL, "Arrange access with tenants or staff.", "Ask how work and follow-up will be documented."],
  },
  Commercial: {
    lead: "For a business, plumbing problems are also operating problems. Share the address, the affected area and any access limits on the first call so the right work can be planned around your hours.",
    steps: ["Note the property address, the area affected and when the problem started.", "Identify the shutoff valves for the affected area and the building's main.", CALL, "Arrange access, including after-hours entry if needed.", "Ask how work, permits and follow-up will be documented."],
  },
  "Water Softeners": {
    lead: "A good softener decision starts with your water and your household, not the equipment. Test hardness, estimate daily water use, then size and place the unit.",
    steps: ["Test your water hardness at the tap.", "Count occupants and estimate daily water use.", "Locate the main water line, a drain and a power outlet near the proposed spot.", CALL, "Compare capacity, valve type and install layout before deciding."],
  },
};

export type Fact = { text: string; cites: { text: string; url: string; source: string }[] };
const LEAKS: Fact = {
  text: "The U.S. EPA estimates that the average household's leaks waste more than 9,300 gallons of water per year, and about 9 percent of homes have leaks that waste 50 gallons or more per day.",
  cites: [{ text: "Leak statistics and the meter and dye tests come from the", url: "https://www.epa.gov/watersense/fix-leak-week", source: "U.S. EPA WaterSense, Fix a Leak Week" }],
};
const HEAT: Fact = {
  text: "The U.S. Department of Energy says water heating accounts for about 18% of a home's energy use, so an inefficient or failing unit shows up on the utility bill.",
  cites: [{ text: "Energy figure from the", url: "https://www.energy.gov/index.php/energysaver/heat-and-cool/water-heating", source: "U.S. Department of Energy, Energy Saver" }],
};
const WATER: Fact = {
  text: "The U.S. Geological Survey classes water above 120 mg/L hardness as hard and above 180 mg/L as very hard. The City of Keller publishes its water quality reports online.",
  cites: [
    { text: "Hardness classes from the", url: "https://www.usgs.gov/special-topic/water-science-school/science/hardness-water", source: "U.S. Geological Survey, Water Science School" },
    { text: "Local reports are on the", url: "https://cityofkeller.com/services/public-works/environmental-services/water-quality-reports", source: "City of Keller Water Quality Reports page" },
  ],
};
const SEWER: Fact = {
  text: "Blockages are among the causes the U.S. EPA lists for sanitary sewer overflows, which it estimates at no fewer than 23,000 to 75,000 per year nationwide, not counting sewage backups into buildings.",
  cites: [{ text: "The estimate is from the", url: "https://www.epa.gov/npdes/sanitary-sewer-overflows-ssos", source: "U.S. EPA, Sanitary Sewer Overflows" }],
};
const GAS: Fact = {
  text: "The Railroad Commission of Texas says natural gas smells similar to rotten eggs, and that anyone who smells it should leave the area immediately and use a phone from another location, without turning lights or appliances on or off.",
  cites: [{ text: "Safety guidance from the", url: "https://www.rrc.texas.gov/media/c3eprnwz/gasleakspubliceducation.pdf", source: "Railroad Commission of Texas, gas leak public education" }],
};
const OUTDOOR: Fact = {
  text: "The U.S. EPA reports that outdoor water use accounts for more than 30 percent of total household water use on average, and as much as 60 percent in arid regions, so outdoor leaks and drainage problems matter.",
  cites: [{ text: "Figures from the", url: "https://www.epa.gov/watersense/statistics-and-facts", source: "U.S. EPA WaterSense, Statistics and Facts" }],
};
const TOILET: Fact = {
  text: "The U.S. EPA says replacing an old toilet with a WaterSense labeled model, which uses 1.28 gallons per flush or less, can save nearly 13,000 gallons of water per year for a home, which is a useful figure to consider when planning a remodel.",
  cites: [{ text: "Savings figure from the", url: "https://www.epa.gov/watersense/residential-toilets", source: "U.S. EPA WaterSense, Residential Toilets" }],
};
export const groupFacts: Record<string, Fact> = {
  Emergency: LEAKS, "Leaks & Pipes": LEAKS, "Fixtures & Appliances": LEAKS, Inspection: LEAKS, "Customer Types": LEAKS,
  "Water Heaters": HEAT, "Water Softeners": WATER, "Water Quality": WATER,
  "Drains & Sewer": SEWER, Gas: GAS, Outdoor: OUTDOOR, "Remodel & New Build": TOILET,
};

export const factBlocks = (f: Fact): ContentBlock[] => [
  { type: "p", text: f.text },
  ...f.cites.map((c) => ({ type: "citation" as const, text: c.text, url: c.url, source: c.source })),
];

// Default related paths for city pages, which have no `related` list of their own.
export const cityRelated = ["/services/water-softener-installation/", "/services/emergency-plumber/", "/resources/hard-water-in-keller/", "/services/drain-cleaning/", "/services/water-heater-repair/"];

const words = (s: string) => s.trim().split(/\s+/).length;
const LEADS = ["For more detail, see", "Related reading:", "You can also read"];

// Lengthen answers under 20 words with a genuinely useful internal link so each one can stand alone as a direct answer.
export function enrichFaqs(faqs: FAQItem[], related: string[], self: string, label: (p: string) => string | undefined): FAQItem[] {
  return faqs.map((f, i) => {
    if (words(f.a) >= 20) return f;
    let a = f.a.trim();
    const cands = related.filter((p) => p !== self && !a.includes(p) && label(p));
    for (let k = 0; k < cands.length && words(a) < 20; k++) {
      const sep = /[.!?]$/.test(a) ? " " : ". ";
      a = `${a}${sep}${LEADS[(i + k) % LEADS.length]} [${label(cands[k])}](${cands[k]}).`;
    }
    return { ...f, a };
  });
}