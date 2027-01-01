import type { ServicePage } from "@/lib/types";

export const servicesRest: ServicePage[] = [
  // ---------------- GAS ----------------
  {
    slug: "gas-line-installation-repair",
    group: "Gas",
    navLabel: "Gas Line Installation & Repair",
    title: "Gas Line Installation & Repair in Keller, TX",
    metaDescription:
      "Need a new gas line or a repair to an existing one in Keller, TX? James's Plumbing handles gas piping for appliances, ranges, dryers and more. Call (817) 751-7374.",
    h1: "Gas Line Installation & Repair in Keller, TX",
    intro:
      "New gas piping for ranges, dryers, fireplaces and water heaters, plus repairs to aging or damaged lines, handled with safety and local code in mind.",
    body: [
      {
        type: "p",
        text: "Natural gas is a convenient fuel, but the piping that delivers it leaves very little room for shortcuts. Whether you are adding a gas range in a kitchen remodel, moving a dryer connection, or replacing a corroded section of pipe, the work needs to be planned, pressure-tested and inspected the right way.",
      },
      { type: "h2", text: "When You Need Gas Line Work" },
      {
        type: "list",
        items: [
          "Adding a gas appliance where there is no gas stub today, such as a range, cooktop, dryer, fireplace or grill",
          "Relocating a gas connection during a remodel",
          "Replacing old or corroded gas pipe or flexible connectors",
          "Extending a line to a patio, pool heater or outdoor kitchen (see [Outdoor Gas Lines](/services/outdoor-gas-lines/))",
          "Adding a gas line for a standby generator (see [Generator Gas Hookup](/services/generator-gas-hookup/))",
        ],
      },
      { type: "h2", text: "If You Smell Gas, Stop Reading" },
      {
        type: "p",
        text: "If you smell gas, leave the building right away. Do not flip switches, use your phone inside, or try to find the source. Once you are outside and away from the structure, call your gas utility's emergency line or 911. A plumber is the right call after the area has been made safe, not before.",
      },
      { type: "h2", text: "What the Work Involves" },
      {
        type: "p",
        text: "A gas line job starts with understanding what you want to connect, how much demand the new appliance adds, and whether the existing piping can supply it. Pipe sizing matters: an undersized line can starve an appliance even when everything looks fine. From there the route is planned, the pipe is installed, and the system is tested for leaks before anything is put into service.",
      },
      {
        type: "p",
        text: "Gas work must follow Texas rules and local requirements, which commonly include permits and inspection by the city. Ask for the permit and inspection steps to be explained in your written estimate so there are no surprises.",
      },
      { type: "h2", text: "Repair or Replace?" },
      {
        type: "p",
        text: "A single damaged fitting or connector can often be repaired. Widespread corrosion, or a line that has been altered several times over the years, is usually a better candidate for replacement of the affected run. If you suspect a leak but are unsure where, [Gas Leak Detection](/services/gas-leak-detection/) explains how leaks are located.",
      },
      {
        type: "p",
        text: "Planning a kitchen or laundry upgrade? Gas rough-in is easiest before walls are closed, so it pairs well with [Kitchen Remodel Plumbing](/services/kitchen-remodel-plumbing/). Call (817) 751-7374 to talk through your project.",
      },
      { type: "h2", text: "What a proper gas line job involves" },
      { type: "list", items: [
        "Sizing the line for the total demand of the appliances it feeds",
        "Using approved piping and fittings for the application",
        "Installing a shutoff valve at each appliance",
        "Pressure testing the finished line and checking every connection",
        "Permit and inspection where required; confirm current requirements with the City of Keller",
      ] },
      { type: "p", text: "Gas work is not a do-it-yourself job. For a suspected leak see [gas leak detection](/services/gas-leak-detection/). Related work includes [water heater replacement](/services/water-heater-replacement/) and outdoor appliance hookups." },
    ],
    faqs: [
      {
        q: "Do I need a permit to add a gas line?",
        a: "In most cases, yes. Texas cities typically require a permit and inspection for new gas piping. Requirements vary by city, so ask that the permit process be covered in your estimate.",
      },
      {
        q: "Can I connect a gas appliance myself?",
        a: "Gas connections are not a good DIY project. A poor connection can leak, and a leak is a fire and safety hazard. Have gas piping done by a qualified plumber.",
      },
      {
        q: "How do I know if my gas line is big enough for a new appliance?",
        a: "The pipe size, length of the run and the total demand of all appliances on the line all matter. A plumber can calculate this before work begins.",
      },
      {
        q: "What should I do if I smell gas near a gas line or appliance?",
        a: "Leave immediately, then call your gas utility's emergency line or 911 from outside. Do not use switches or try to locate the leak yourself.",
      },
    ],
    related: [
      "/services/gas-leak-detection/",
      "/services/outdoor-gas-lines/",
      "/services/generator-gas-hookup/",
      "/services/natural-gas-propane-conversion/",
    ],
    ctaLabel: "Need Gas Line Work in Keller?",
  },
  {
    slug: "gas-leak-detection",
    group: "Gas",
    navLabel: "Gas Leak Detection",
    title: "Gas Leak Detection in Keller, TX",
    metaDescription:
      "Suspect a gas leak in your Keller, TX home? Learn the warning signs, what to do first, and how a plumber locates and repairs gas piping leaks safely.",
    h1: "Gas Leak Detection in Keller, TX",
    intro:
      "Warning signs, safe first steps, and how leaks in gas piping are located and repaired once the area is safe.",
    body: [
      {
        type: "p",
        text: "Gas leaks are a safety issue first and a plumbing issue second. The most important thing you can do is recognize the signs and get to safety. Everything else can wait.",
      },
      { type: "h2", text: "What to Do First" },
      {
        type: "list",
        items: [
          "Leave the building immediately and bring everyone, including pets, with you",
          "Do not turn lights on or off, operate switches, or start a vehicle in an attached garage",
          "From a safe distance outside, call your gas utility's emergency line or 911",
          "Do not re-enter until the utility or fire department says it is safe",
        ],
      },
      { type: "h2", text: "Common Signs of a Gas Leak" },
      {
        type: "list",
        items: [
          "A rotten-egg or sulfur smell, which is added to natural gas so leaks can be noticed",
          "A hissing or whistling sound near a gas line or appliance",
          "Dead or discolored vegetation over a buried gas line in the yard",
          "Bubbling in standing water or wet ground outside",
          "Unexplained headaches, nausea or dizziness that improve when you leave the home",
        ],
      },
      { type: "h2", text: "How Leaks Are Located After the Area Is Safe" },
      {
        type: "p",
        text: "Once the gas utility has made the situation safe, a plumber can find the source of a leak in the home's piping. Typical methods include pressure testing the system to see whether it holds, using electronic gas detectors to trace where gas is escaping, and applying a leak-detection solution to accessible fittings, where bubbling shows a leak. The goal is to pinpoint the failing joint, connector or section rather than replace more than necessary.",
      },
      { type: "h2", text: "Repairs and Follow-Up" },
      {
        type: "p",
        text: "Depending on what is found, the fix may be a tightened or replaced fitting, a new appliance connector, or replacing a corroded run of pipe. After repairs the system should be tested again before service is restored. Work must follow Texas rules and local permit requirements. For larger corrections, see [Gas Line Installation & Repair](/services/gas-line-installation-repair/).",
      },
      {
        type: "p",
        text: "Not sure whether what you smelled was gas at all? A sewer odor from a dry drain trap smells different, and [Floor Drain Service](/services/floor-drain-service/) can help with that. When in doubt about gas, treat it as gas and get out first.",
      },
      { type: "h2", text: "If you smell gas" },
      { type: "p", text: "Natural gas is given a rotten-egg smell so leaks are noticeable. Do not turn lights or switches on or off, do not use a lighter, and do not use a phone inside. Leave the house, then call your gas utility or 911 from outside. Do not go back in until you are told it is safe." },
      { type: "h2", text: "After the emergency" },
      { type: "p", text: "Gas lines and appliance connections need to be checked and repaired properly, with a pressure test to confirm the system holds. See [gas line installation and repair](/services/gas-line-installation-repair/). Signs of a possible leak include a hissing sound near a line, dead plants near a buried line and a gas meter that keeps moving with appliances off." },
    ],
    faqs: [
      {
        q: "Who do I call first if I smell gas?",
        a: "Leave the building and call your gas utility's emergency line or 911 from outside. A plumber comes after the area is safe.",
      },
      {
        q: "Can a plumber find a gas leak?",
        a: "Yes. After the utility has made things safe, a plumber can pressure test and locate leaks in the piping inside and on your property, then repair them.",
      },
      {
        q: "Is a faint gas smell still a problem?",
        a: "Yes. Even a faint or intermittent smell deserves attention. Treat it seriously and follow the same safety steps.",
      },
    ],
    related: [
      "/services/gas-line-installation-repair/",
      "/services/outdoor-gas-lines/",
      "/services/emergency-plumber/",
    ],
    ctaLabel: "Have a Gas Line Concern in Keller?",
  },
  {
    slug: "outdoor-gas-lines",
    group: "Gas",
    navLabel: "Outdoor Gas Lines",
    title: "Outdoor Gas Lines in Keller, TX",
    metaDescription:
      "Add gas to your patio, grill, fire pit or pool heater in Keller, TX. James's Plumbing installs and repairs outdoor gas lines with permits and testing in mind.",
    h1: "Outdoor Gas Lines in Keller, TX",
    intro:
      "Gas to the grill, fire pit, patio heater or pool equipment, planned so the line is protected from soil movement and weather.",
    body: [
      {
        type: "p",
        text: "North Texas backyards are built for entertaining, and many homeowners want gas for a built-in grill, fire feature, patio heater or pool heater instead of hauling propane tanks. An outdoor gas line makes that possible, but buried and exterior piping faces conditions that indoor piping does not.",
      },
      { type: "h2", text: "Common Outdoor Gas Projects" },
      {
        type: "list",
        items: [
          "Gas stub for a built-in or freestanding grill",
          "Fire pit or fire table supply",
          "Patio heaters and fireplaces",
          "Pool and spa heater connections",
          "Gas for an outdoor kitchen (see [Outdoor Kitchen Plumbing](/services/outdoor-kitchen-plumbing/))",
        ],
      },
      { type: "h2", text: "Why Outdoor Routing Needs Extra Care" },
      {
        type: "p",
        text: "Most of the Keller area sits on expansive clay soil that swells when wet and shrinks when dry. Over time that movement can stress buried pipe and fittings. Pipe material, burial depth, sleeving at transitions and where the line comes out of the ground all affect how well an outdoor line holds up. Lines also need to be kept clear of other utilities, sprinkler lines and future digging.",
      },
      { type: "h2", text: "How the Job Goes" },
      {
        type: "p",
        text: "The project begins with a walk-through: where the gas meter or existing line is, where the appliance will sit, and how much gas it uses. A route is planned, the line is installed and a pressure test is performed before the appliance is connected. Gas work must follow Texas rules and local permit and inspection requirements, so the permit steps should be part of your estimate.",
      },
      { type: "h2", text: "Planning Tips" },
      {
        type: "list",
        items: [
          "Decide where the grill or fire feature will go before the patio is poured or the landscaping is done",
          "Think about future additions so the line is sized for them",
          "Mark the route in your own records so future digging avoids it",
          "If you ever smell gas outdoors near the line, move away and call your gas utility or 911",
        ],
      },
      {
        type: "p",
        text: "For indoor work, see [Gas Line Installation & Repair](/services/gas-line-installation-repair/). To talk through a backyard project, call (817) 751-7374.",
      },
      { type: "h2", text: "What is an outdoor gas line used for?" },
      { type: "p", text: "An outdoor gas line feeds a grill, fire pit, patio heater, pool heater or generator. It needs correct sizing for the total demand, approved piping suited to burial or exposure, a shutoff valve and a pressure test. Permit and inspection rules apply, so confirm requirements with the City of Keller." },
      { type: "p", text: "For a suspected leak, see [gas leak detection](/services/gas-leak-detection/). Related work: [generator gas hookup](/services/generator-gas-hookup/), [gas line installation and repair](/services/gas-line-installation-repair/) and [outdoor kitchen plumbing](/services/outdoor-kitchen-plumbing/)." },
    ],
    faqs: [
      {
        q: "Can I run a gas line to my existing grill?",
        a: "Often yes, if the existing system can supply the added demand. A plumber checks pipe size and capacity before adding a line.",
      },
      {
        q: "Does an outdoor gas line need a permit?",
        a: "Usually. Most cities require permits and inspection for new gas piping. Ask that this be addressed in your estimate.",
      },
      {
        q: "Will clay soil damage a buried gas line?",
        a: "Soil movement can stress buried pipe if it is not installed with that in mind. Proper materials, routing and transitions help reduce the risk.",
      },
    ],
    related: [
      "/services/outdoor-kitchen-plumbing/",
      "/services/pool-spa-plumbing/",
      "/services/gas-line-installation-repair/",
    ],
    ctaLabel: "Adding Gas to Your Patio in Keller?",
  },
  {
    slug: "generator-gas-hookup",
    group: "Gas",
    navLabel: "Generator Gas Hookup",
    title: "Generator Gas Hookup in Keller, TX",
    metaDescription:
      "Standby generator coming to your Keller, TX home? James's Plumbing can plan and install the gas supply line sized to the generator's demand. Call (817) 751-7374.",
    h1: "Generator Gas Hookup in Keller, TX",
    intro:
      "The gas supply side of a standby generator installation: sizing, routing, connection and testing.",
    body: [
      {
        type: "p",
        text: "After the Texas winter storms and summer grid strain of recent years, more North Texas homeowners are adding standby generators. A generator is only as dependable as its fuel supply, and for natural gas units that means the gas piping needs to be right.",
      },
      { type: "h2", text: "Why the Gas Supply Matters" },
      {
        type: "p",
        text: "Standby generators can use a lot of gas when running at load. If the line feeding the generator is too small, or is tapped from a line that already serves a furnace, water heater and range, the generator may be starved of fuel just when you need it. Proper sizing accounts for the generator's maximum demand plus everything else on the same line.",
      },
      { type: "h2", text: "What a Hookup Typically Includes" },
      {
        type: "list",
        items: [
          "Reviewing the generator's gas requirements from the manufacturer's specifications",
          "Checking meter capacity and existing pipe size",
          "Routing a dedicated or upgraded supply line to the generator pad",
          "Using appropriate pipe, fittings and a shutoff at the connection",
          "Pressure testing before the generator is connected and started",
        ],
      },
      { type: "h2", text: "Coordination With Other Trades" },
      {
        type: "p",
        text: "A generator installation usually involves an electrician for the transfer switch and electrical connection, and sometimes a permit for the whole system. The plumber handles the gas side. Gas work must follow Texas rules and local permit requirements, and the gas utility may need to be involved if the meter has to be upgraded. Sorting out that sequence early avoids delays.",
      },
      { type: "h2", text: "Natural Gas or Propane?" },
      {
        type: "p",
        text: "Natural gas avoids refilling tanks but depends on the utility supply. Propane stores fuel on site but needs tank sizing and refills. Some units can be converted between the two; see [Natural Gas & Propane Conversion](/services/natural-gas-propane-conversion/) for what that involves.",
      },
      {
        type: "p",
        text: "For general gas piping work, see [Gas Line Installation & Repair](/services/gas-line-installation-repair/). To plan the gas supply for your generator, call (817) 751-7374.",
      },
    ],
    faqs: [
      {
        q: "Does my existing gas line have enough capacity for a generator?",
        a: "Sometimes, but often it does not once the generator's full demand is added. Pipe size, run length and total load need to be calculated.",
      },
      {
        q: "Does a plumber also install the generator?",
        a: "The gas supply line is plumbing work. The electrical connection and transfer switch are typically handled by an electrician.",
      },
      {
        q: "Will the gas utility need to be involved?",
        a: "Possibly, if the meter must be upgraded to supply the added load. Check with your gas provider early in planning.",
      },
    ],
    related: [
      "/services/gas-line-installation-repair/",
      "/services/natural-gas-propane-conversion/",
      "/services/outdoor-gas-lines/",
    ],
    ctaLabel: "Planning a Generator Hookup in Keller?",
  },
  {
    slug: "natural-gas-propane-conversion",
    group: "Gas",
    navLabel: "Natural Gas & Propane Conversion",
    title: "Natural Gas & Propane Conversion in Keller, TX",
    metaDescription:
      "Switching an appliance between natural gas and propane in Keller, TX? Learn what conversion involves, what is and is not convertible, and when to call a plumber.",
    h1: "Natural Gas & Propane Conversion in Keller, TX",
    intro:
      "What it takes to run an appliance on a different fuel, and why conversion is not always possible or advisable.",
    body: [
      {
        type: "p",
        text: "Natural gas and propane are both gaseous fuels, but they are delivered at different pressures and burn with different orifice sizes. An appliance set up for one cannot simply be plugged into the other. Conversion needs the right parts and the right adjustments.",
      },
      { type: "h2", text: "Why People Convert" },
      {
        type: "list",
        items: [
          "Moving a grill or fire feature between a natural gas stub and a propane tank",
          "Switching a generator or range to the fuel available at the property",
          "Bringing a purchased appliance, which shipped set up for one fuel, in line with your supply",
          "Homes with propane service because natural gas is not available at the street",
        ],
      },
      { type: "h2", text: "What Conversion Involves" },
      {
        type: "p",
        text: "Most appliances that can be converted do so with a manufacturer-approved conversion kit, which typically swaps orifices or adjusts the regulator and burner settings. The pressure at the appliance must match what the appliance is built for. The supply piping may also need changes, including regulators and pipe sizing, because propane and natural gas need different handling.",
      },
      { type: "h2", text: "Not Everything Can Be Converted" },
      {
        type: "p",
        text: "Some appliances are certified for only one fuel and cannot be converted at all. Others require a specific kit and instructions from the manufacturer. Check the appliance data plate and manual first, and do not try to modify burners or orifices without the correct parts. Doing so can lead to poor combustion, carbon monoxide or gas leaks.",
      },
      { type: "h2", text: "Safety and Permits" },
      {
        type: "p",
        text: "Any gas piping change must follow Texas rules and local permit requirements, and the system should be tested for leaks after the conversion. If you ever smell gas, leave the building and call your gas utility or 911 from outside.",
      },
      {
        type: "p",
        text: "Starting a project that will need new piping? See [Gas Line Installation & Repair](/services/gas-line-installation-repair/) or [Outdoor Gas Lines](/services/outdoor-gas-lines/). To find out whether your appliance is a good candidate, call (817) 751-7374.",
      },
    ],
    faqs: [
      {
        q: "Can any gas appliance be converted?",
        a: "No. Some are certified for one fuel only. Look for a manufacturer conversion kit and instructions for your exact model.",
      },
      {
        q: "Is converting an appliance a DIY job?",
        a: "It is not recommended. Incorrect parts or settings can cause unsafe combustion or leaks. Have a qualified plumber handle it.",
      },
      {
        q: "Do I need to change the piping too?",
        a: "Often the regulator and sometimes the pipe sizing must change when switching fuels. That is evaluated before the work.",
      },
    ],
    related: [
      "/services/gas-line-installation-repair/",
      "/services/outdoor-gas-lines/",
      "/services/generator-gas-hookup/",
    ],
    ctaLabel: "Need Help With a Fuel Conversion in Keller?",
  },

  // ---------------- WATER QUALITY ----------------
  {
    slug: "well-water-pumps",
    group: "Water Quality",
    navLabel: "Well Water Pumps",
    title: "Well Water Pumps in the Keller, TX Area",
    metaDescription:
      "On a private well near Keller, TX? Learn the signs of a failing well pump or pressure tank, and how treatment like softening, filtration and RO fits in.",
    h1: "Well Water Pumps Near Keller, TX",
    intro:
      "Most of Keller is on city water, but some rural-edge properties rely on private wells. Here is what to know about pumps, pressure tanks and treatment.",
    body: [
      {
        type: "p",
        text: "Most homes in Keller are served by city water. But on the rural edges of the area, and on larger acreage properties, a private well may still be the water source. If that is you, the pump and pressure system is the heart of your plumbing.",
      },
      { type: "h2", text: "Signs of a Well Pump or Pressure Problem" },
      {
        type: "list",
        items: [
          "Sputtering faucets or air spitting from fixtures",
          "Water pressure that surges, drops or cycles on and off",
          "The pump running constantly or turning on and off rapidly",
          "No water at all, or water that comes back slowly",
          "Muddy, gritty or discolored water",
          "A sudden jump in your electric bill",
        ],
      },
      { type: "h2", text: "How the System Works" },
      {
        type: "p",
        text: "A well system usually has a pump, either submersible in the well or a jet pump above ground, a pressure tank that stores water and keeps the pump from cycling constantly, a pressure switch, and the piping to the house. Rapid cycling often points to a waterlogged pressure tank or a failing switch. A pump that runs but delivers little can mean a worn pump, a drop in the water level or a leak in the line.",
      },
      { type: "h2", text: "Troubleshooting vs. Replacement" },
      {
        type: "p",
        text: "Some problems are inexpensive fixes, such as a pressure switch, tank adjustment or a cracked fitting. Others, such as pulling a submersible pump from the well, are bigger jobs. Because well work involves electricity and water together, it is best handled by a qualified professional. Ask what is within scope when you call, since well drilling and some well work are separate from plumbing.",
      },
      { type: "h2", text: "Treating Well Water" },
      {
        type: "p",
        text: "Private well water is not treated by a city, so quality is your responsibility. Hardness, iron and sediment are common concerns in many areas. Depending on test results, a [water softener](/services/water-softener-installation/), [whole-house filtration](/services/whole-house-water-filtration/) or a [reverse osmosis system](/services/reverse-osmosis/) may be appropriate. Testing the water first makes sure you are treating the actual problem.",
      },
      {
        type: "p",
        text: "Wondering whether your property's plumbing and water supply need attention? Call (817) 751-7374 to describe what you are seeing.",
      },
      { type: "h2", text: "How does a well water pump system work?" },
      { type: "p", text: "A well pump pushes water from the well into a pressure tank, and a pressure switch turns the pump on and off to keep pressure steady in the house. Submersible pumps sit down in the well, while jet pumps sit above ground. Short, frequent cycling, sputtering faucets or a loss of pressure are common warning signs." },
      { type: "h2", text: "Well water and treatment" },
      { type: "p", text: "Well water often has its own mineral and sediment issues. See [whole-house water filtration](/services/whole-house-water-filtration/), [water softener installation](/services/water-softener-installation/) and [low water pressure](/services/low-water-pressure/)." },
    ],
    faqs: [
      {
        q: "Do I need a well pump if I live in Keller?",
        a: "Most Keller homes use city water. A well pump applies only to properties with a private well, typically on larger or rural-edge lots.",
      },
      {
        q: "Why does my well pump keep turning on and off?",
        a: "Rapid cycling is often a waterlogged pressure tank, a failing pressure switch or a plumbing leak. It should be diagnosed because it shortens pump life.",
      },
      {
        q: "Should I test my well water?",
        a: "Yes. Private wells are not monitored by a city, so periodic testing helps catch hardness, sediment and other concerns.",
      },
    ],
    related: [
      "/services/water-softener-installation/",
      "/services/whole-house-water-filtration/",
      "/services/reverse-osmosis/",
      "/services/low-water-pressure/",
    ],
    ctaLabel: "Having Well Water Trouble Near Keller?",
  },

  // ---------------- OUTDOOR ----------------
  {
    slug: "backflow-testing",
    group: "Outdoor",
    navLabel: "Backflow Testing",
    title: "Backflow Testing & Prevention in Keller, TX",
    metaDescription:
      "Backflow preventers protect drinking water from contamination. Learn how testing works in Keller, TX, what is typically required, and what to ask before booking.",
    h1: "Backflow Testing in Keller, TX",
    intro:
      "What backflow assemblies do, why many need regular testing, and how to confirm the scope before you schedule.",
    body: [
      {
        type: "p",
        text: "A backflow preventer is a valve assembly that keeps water from flowing backward into the public water supply. It most often shows up on lawn irrigation systems, fire sprinkler lines, commercial buildings and pools, anywhere a potential contaminant could be drawn back into clean water.",
      },
      { type: "h2", text: "Why Testing Matters" },
      {
        type: "p",
        text: "Backflow assemblies have springs, seals and check valves that wear or foul with age. A device that looks fine from the outside can fail to close properly. Testing confirms it will do its job when pressure changes, for example during a main break or heavy use elsewhere in the system.",
      },
      { type: "h2", text: "What Is Typically Required in Texas" },
      {
        type: "p",
        text: "In Texas, certain backflow prevention assemblies generally must be tested by a qualified tester, and results are reported to the water provider. Irrigation systems commonly require annual testing. Exactly which assemblies are covered, how often, and where results go depend on your water provider and the type of property. Because rules vary, ask us to confirm testing scope for your situation before work is scheduled, and check with your water provider for its requirements.",
      },
      {
        type: "citation",
        text: "State rules on backflow prevention and testers are overseen by the",
        url: "https://www.tceq.texas.gov/",
        source: "Texas Commission on Environmental Quality",
      },
      { type: "h2", text: "Signs a Backflow Device May Need Attention" },
      {
        type: "list",
        items: [
          "Water spitting from the relief port after the irrigation runs",
          "Visible leaking, corrosion or a cracked body",
          "A notice from your water provider that testing is due",
          "Reduced pressure to irrigation zones",
          "A device damaged by a freeze or by a lawn mower or vehicle",
        ],
      },
      { type: "h2", text: "Repair and Replacement" },
      {
        type: "p",
        text: "If a device fails a test, the usual path is repair, such as replacing internal check valve parts, or replacement of the whole assembly if it is damaged or obsolete. The device is then retested. In cold weather, protecting exposed assemblies helps; see [Frozen Pipe Repair](/services/frozen-pipe-repair/) and [Yard Drainage](/services/yard-drainage/) for related outdoor concerns.",
      },
      {
        type: "p",
        text: "Property managers handling multiple buildings can also see [Property Management & HOA Plumbing](/commercial-plumbing/property-management-hoa/). Call (817) 751-7374 with questions.",
      },
      { type: "h2", text: "What is backflow, and why is it tested?" },
      { type: "p", text: "Backflow is water flowing backward through the plumbing, which can pull contaminated water into the drinking supply. A backflow preventer is a device that stops it, and many water systems require certain devices, such as those on irrigation systems, to be tested periodically. Confirm the current requirement with the City of Keller." },
      { type: "table", head: ["Device", "Typical use"], rows: [
        ["Reduced pressure zone assembly", "Higher-hazard connections"],
        ["Double check assembly", "Lower-hazard connections"],
        ["Vacuum breaker", "Hose bibs and some irrigation setups"],
      ] },
      { type: "p", text: "See also [pool and spa plumbing](/services/pool-spa-plumbing/) and [outdoor kitchen plumbing](/services/outdoor-kitchen-plumbing/), where fill lines and outdoor connections often need protection." },
    ],
    faqs: [
      {
        q: "How often does a backflow preventer need to be tested?",
        a: "Irrigation assemblies commonly require yearly testing, but requirements depend on your water provider and the assembly type. Confirm with your provider.",
      },
      {
        q: "Who is allowed to test backflow devices in Texas?",
        a: "Generally a qualified, state-recognized tester. Ask any company to confirm who will perform the test and that results will be reported as required.",
      },
      {
        q: "What happens if my backflow device fails?",
        a: "It usually needs repair or replacement and then a retest, and the water provider may need to be notified.",
      },
    ],
    related: [
      "/resources/rainwater-harvesting-hookups/",
      "/services/yard-drainage/",
      "/commercial-plumbing/property-management-hoa/",
    ],
    ctaLabel: "Need Backflow Testing in Keller?",
  },
  {
    slug: "outdoor-kitchen-plumbing",
    group: "Outdoor",
    navLabel: "Outdoor Kitchen Plumbing",
    title: "Outdoor Kitchen Plumbing in Keller, TX",
    metaDescription:
      "Planning an outdoor kitchen in Keller, TX? Water, drains and gas lines need planning before the slab and cabinets go in. James's Plumbing can help plan it.",
    h1: "Outdoor Kitchen Plumbing in Keller, TX",
    intro:
      "Water supply, drainage and gas for sinks, grills, ice makers and bars, planned before concrete and masonry make changes expensive.",
    body: [
      {
        type: "p",
        text: "An outdoor kitchen looks simple in a rendering, but the utilities behind it are real plumbing. A sink needs supply and drain. A grill needs gas. An outdoor refrigerator or ice maker may need water. Getting those lines to the right place, before the patio and cabinets are done, saves a lot of rework.",
      },
      { type: "h2", text: "What Is Commonly Needed" },
      {
        type: "list",
        items: [
          "Hot and cold water supply to a prep or bar sink",
          "A drain line with proper slope, which is the part most often forgotten",
          "Gas for a built-in grill, side burner or fire feature (see [Outdoor Gas Lines](/services/outdoor-gas-lines/))",
          "A water line for an ice maker or beverage station",
          "Shutoff valves so the system can be isolated and winterized",
        ],
      },
      { type: "h2", text: "Planning Around North Texas Weather" },
      {
        type: "p",
        text: "Winter freezes happen in this region, sometimes severely, as Winter Storm Uri showed in February 2021. Exposed outdoor supply lines need isolation valves and drain-down points, and in some designs insulation or heat protection, so a hard freeze does not split a line inside the cabinetry. Planning the shutoff and drain location up front makes seasonal prep easier.",
      },
      { type: "h2", text: "Drainage Options" },
      {
        type: "p",
        text: "Where a sink drains is a key decision. Depending on the layout, it may tie into the home's sanitary drain system, which must follow local plumbing code, or use another approved approach. Draining a sink onto the ground or into a landscape bed is generally not acceptable. A plumber can lay out a code-compliant option before the slab is poured.",
      },
      { type: "h2", text: "Timing Is Everything" },
      {
        type: "p",
        text: "The best time to involve a plumber is before concrete is poured or the cabinet base is built. Lines can be stubbed up at the right locations and tested. Changing them later may mean cutting concrete. Permits may be required for new water, drain and gas lines, so confirm that as part of the plan.",
      },
      {
        type: "p",
        text: "Also adding a pool or spa? See [Pool & Spa Plumbing](/services/pool-spa-plumbing/). To plan your outdoor kitchen utilities, call (817) 751-7374.",
      },
      { type: "h2", text: "What plumbing does an outdoor kitchen need?" },
      { type: "p", text: "An outdoor kitchen usually needs a water supply and drain for a sink, a gas line for a grill or burner, and freeze protection. Drain placement and grade matter, and a shutoff and drain-down point help protect lines in cold snaps. See [prevent frozen pipes in North Texas](/resources/prevent-frozen-pipes-north-texas/)." },
      { type: "list", items: [
        "Supply line with a shutoff and a way to drain it before freezing weather.",
        "Drain with proper slope to an approved discharge.",
        "Gas line with its own shutoff and a pressure test; see [outdoor gas lines](/services/outdoor-gas-lines/).",
        "Backflow protection where required; see [backflow testing](/services/backflow-testing/).",
      ] },
    ],
    faqs: [
      {
        q: "Can an outdoor sink drain into the yard?",
        a: "Generally no. Sink drains should connect to an approved drain system under local code. A plumber can recommend a compliant route.",
      },
      {
        q: "Will my outdoor kitchen plumbing freeze?",
        a: "Exposed lines can freeze in North Texas winters. Isolation valves, drain points and protection are designed in to reduce the risk.",
      },
      {
        q: "When should plumbing be planned in an outdoor kitchen project?",
        a: "Before the slab is poured and cabinets are built, while stub-ups are easy to place.",
      },
    ],
    related: [
      "/services/outdoor-gas-lines/",
      "/services/pool-spa-plumbing/",
      "/services/yard-drainage/",
    ],
    ctaLabel: "Planning an Outdoor Kitchen in Keller?",
  },
  {
    slug: "pool-spa-plumbing",
    group: "Outdoor",
    navLabel: "Pool & Spa Plumbing",
    title: "Pool & Spa Plumbing in Keller, TX",
    metaDescription:
      "Pool and spa plumbing in Keller, TX: fill lines, gas heater connections, drains and equipment pad hookups. See what plumbing a pool project involves.",
    h1: "Pool & Spa Plumbing in Keller, TX",
    intro:
      "The plumbing around a pool or spa that is separate from the pool builder's circulation system: water, gas and drainage.",
    body: [
      {
        type: "p",
        text: "A pool builder typically handles the pool's own circulation plumbing. The house-side connections, including a water fill line, a gas line for the heater and drainage of backwash and overflow, often sit with a plumber. Coordinating those pieces keeps a pool project on schedule.",
      },
      { type: "h2", text: "Typical Plumbing Tasks Around a Pool" },
      {
        type: "list",
        items: [
          "A dedicated water line and shutoff for filling or topping off the pool",
          "A gas line to a pool or spa heater (see [Outdoor Gas Lines](/services/outdoor-gas-lines/))",
          "Hose bibs and outdoor faucets near the equipment pad (see [Hose Bib Repair](/services/hose-bib-repair/))",
          "Drainage planning for backwash water and overflow",
          "Backflow protection where required (see [Backflow Testing](/services/backflow-testing/))",
        ],
      },
      { type: "h2", text: "Water Quality Matters More Than You Think" },
      {
        type: "p",
        text: "Hard water leaves mineral scale on pool tile, heater elements and equipment. Some homeowners who add a pool also look at water treatment for the house, since the same source water feeds both. A [water softener](/services/water-softener-installation/) treats the water for household use and does not replace pool chemistry, but it can reduce scale from household fixtures.",
      },
      { type: "h2", text: "Planning Before the Dig" },
      {
        type: "p",
        text: "Pool excavation can cross existing utility lines, and the soil here moves. Identify the location of water, sewer, gas and irrigation lines before digging, and call the utility locate service as required by law. A plumber can mark and plan the house-side tie-ins so the pool contractor knows where connections will land.",
      },
      { type: "h2", text: "Repairs on Existing Pools" },
      {
        type: "p",
        text: "For leaks suspected in the supply line to the pool, a heater gas connection problem or a drain that backs up near the equipment area, a plumber can diagnose the house-side piping. Leaks inside the pool shell or its circulation lines are generally the pool service company's area. If you are not sure which is which, call (817) 751-7374 and describe what you are seeing.",
      },
      { type: "h2", text: "How do you tell if a pool is leaking or just evaporating?" },
      { type: "p", text: "A simple bucket test compares the pool's water drop with a bucket of water placed on a step. Fill the bucket to match the pool level, mark both, and compare the drop after a day. If the pool loses noticeably more than the bucket, a leak is likely. Wet spots in the yard or constantly running makeup water are other clues." },
      { type: "p", text: "Pool plumbing also includes fill lines, drains and equipment connections that need backflow protection on the fill; see [backflow testing](/services/backflow-testing/). Underground leaks are covered in [leak detection](/services/leak-detection/)." },
    ],
    faqs: [
      {
        q: "Does a plumber or the pool builder do the plumbing?",
        a: "The pool builder generally handles the pool's circulation. Water fill lines, gas for the heater and house-side drainage often fall to a plumber.",
      },
      {
        q: "Does a pool need a backflow preventer?",
        a: "Often the fill line needs backflow protection. Requirements vary, so confirm with your water provider and the installer.",
      },
      {
        q: "Can a plumber add gas for a pool heater?",
        a: "Yes, gas piping to a heater is plumbing work and must follow Texas rules and local permit requirements.",
      },
    ],
    related: [
      "/services/outdoor-gas-lines/",
      "/services/backflow-testing/",
      "/services/outdoor-kitchen-plumbing/",
    ],
    ctaLabel: "Adding a Pool or Spa in Keller?",
  },
  {
    slug: "yard-drainage",
    group: "Outdoor",
    navLabel: "Yard Drainage",
    title: "Yard Drainage Solutions in Keller, TX",
    metaDescription:
      "Standing water in your Keller, TX yard or against the foundation? Learn how French drains, catch basins and downspout lines move water away from your home.",
    h1: "Yard Drainage in Keller, TX",
    intro:
      "Moving rain and runoff away from your foundation, patio and landscaping before it becomes a bigger problem.",
    body: [
      {
        type: "p",
        text: "North Texas weather swings between drought and heavy downpours. When a heavy rain hits clay soil that has dried and hardened, water often runs off instead of soaking in and collects wherever the ground dips. That standing water can erode landscaping, flood flower beds and, more seriously, collect near the foundation.",
      },
      { type: "h2", text: "Signs Your Yard Has a Drainage Problem" },
      {
        type: "list",
        items: [
          "Puddles that stay for a day or more after rain",
          "Soggy or mossy areas of lawn",
          "Water pooling against the foundation or garage",
          "Erosion channels or washed-out mulch",
          "Downspouts that dump water right at the wall",
          "A damp smell or moisture in a crawl space or garage",
        ],
      },
      { type: "h2", text: "Common Drainage Solutions" },
      {
        type: "list",
        items: [
          "**Downspout extensions or buried lines** to carry roof water away from the house",
          "**Catch basins and channel drains** to collect surface water at low spots",
          "**French drains**, which are perforated pipe in a gravel trench that moves groundwater",
          "**Grading corrections** so the ground slopes away from the structure",
          "**Sump or pump systems** where gravity drainage is not possible (see [Sump Pumps](/services/sump-pumps/))",
        ],
      },
      { type: "h2", text: "Why This Is Tied to Your Foundation" },
      {
        type: "p",
        text: "Expansive clay soil swells when wet and shrinks when dry. Uneven moisture around a foundation can contribute to movement, which in turn stresses the pipes under and inside the house. Keeping water moving away from the structure is one of the simpler ways to help. Read more in [Clay Soil, Foundation Shifts and Plumbing](/resources/clay-soil-foundation-shifts-and-plumbing/).",
      },
      { type: "h2", text: "Where the Water Should Go" },
      {
        type: "p",
        text: "A drainage plan needs a legal, workable outlet: a street, a swale, a storm drain where allowed, or a dry well in some cases. Sending water onto a neighbor's property is a problem, and some HOAs have drainage rules. Check requirements before work begins.",
      },
      {
        type: "p",
        text: "If you are not sure whether standing water is rain runoff or a leak, see [Leak Detection](/services/leak-detection/). Call (817) 751-7374 to talk about your yard.",
      },
      { type: "h2", text: "Is it a drainage problem or a sewer problem?" },
      { type: "p", text: "Surface drainage deals with rain and runoff on your lot, while a sewer line carries waste from your house. Pooling water after rain, soggy lawn areas and water against the foundation point to drainage. Sewage odors, slow indoor drains and backups point to the sewer line." },
      { type: "table", head: ["Symptom", "Likely cause", "Related page"], rows: [
        ["Water pools after rain", "Poor grade, downspouts or soil", "Surface drainage solutions"],
        ["Water against the foundation", "Runoff directed at the house", "[Sump pumps](/services/sump-pumps/)"],
        ["Sewage smell or indoor backups", "Sewer line problem", "[Sewer line repair](/services/sewer-line-repair/)"],
      ] },
      { type: "p", text: "North Texas clay soil holds water and moves with moisture; see [clay soil and plumbing](/resources/clay-soil-foundation-shifts-and-plumbing/)." },
    ],
    faqs: [
      {
        q: "Is a French drain right for my yard?",
        a: "It depends on how water behaves on your lot. Surface runoff, roof water and groundwater each call for different solutions.",
      },
      {
        q: "Can yard drainage hurt my foundation?",
        a: "Poor drainage can contribute to uneven soil moisture near the foundation. Directing water away helps reduce that.",
      },
      {
        q: "Do I need to check with my HOA?",
        a: "Often yes. Many HOAs have rules about grading, visible drains and where runoff may go.",
      },
    ],
    related: [
      "/services/sump-pumps/",
      "/services/ejector-pumps/",
      "/resources/clay-soil-foundation-shifts-and-plumbing/",
      "/services/leak-detection/",
    ],
    ctaLabel: "Dealing With Standing Water in Keller?",
  },
  {
    slug: "sump-pumps",
    group: "Outdoor",
    navLabel: "Sump Pumps",
    title: "Sump Pump Installation & Repair in Keller, TX",
    metaDescription:
      "Sump pump installation, repair and replacement in Keller, TX. James's Plumbing works on all brands and types. See common problems, causes and what a job involves.",
    h1: "Sump Pump Installation, Repair and Replacement in Keller, TX",
    intro:
      "James's Plumbing installs, repairs and replaces all brands and types of sump pumps. Here is what usually goes wrong, and what the work involves.",
    body: [
      {
        type: "p",
        text: "A sump pump lifts rainwater or groundwater out of a low spot that cannot drain by gravity. If yours is not keeping up, or water keeps collecting where it shouldn't, call (817) 751-7374 and describe what you see.",
      },
      { type: "h2", text: "Does Your Keller Home Need a Sump Pump?" },
      {
        type: "p",
        text: "Many do not. Most homes here sit on a slab with no basement, and surface water can often be handled by grading or a drain. A pump makes sense when water collects lower than any place it could drain to, such as:",
      },
      {
        type: "list",
        items: [
          "A crawl space under a pier and beam home that holds water after rain",
          "A below-grade garage, media room, storm shelter or storage space",
          "A yard drain or French drain with no downhill outlet",
          "A low area between the house and a slope, where runoff has nowhere to go",
        ],
      },
      {
        type: "p",
        text: "If the yard has enough fall, [yard drainage](/services/yard-drainage/) may solve it with no pump to maintain. If the water appears in dry weather, check for a [plumbing leak](/services/leak-detection/) first.",
      },
      { type: "h2", text: "Types of Sump Pumps" },
      {
        type: "table",
        head: ["Type", "How it is set up", "Points to weigh"],
        rows: [
          ["Submersible", "Pump and motor sit under water at the bottom of the pit", "Quieter and allows a covered pit, but must be lifted out for service"],
          ["Pedestal", "Motor stands on a column above the pit", "Fits a narrow pit and is easy to reach, but is louder and the motor must stay dry"],
          ["Battery backup", "A second pump in the same pit that runs if the main pump or the power fails", "Useful in storms, but the battery needs checking and eventual replacement"],
        ],
      },
      {
        type: "citation",
        text: "NDSU Extension describes the pedestal and submersible models, and battery-powered backups that share the main pump's pit.",
        url: "https://www.ag.ndsu.edu/news/newsreleases/2022/march/now-is-the-time-to-check-your-sump-pump",
        source: "North Dakota State University Extension",
      },
      { type: "h2", text: "Sump Pump Repair: Common Problems and Causes" },
      {
        type: "table",
        head: ["What you notice", "Likely causes", "Usual fix"],
        rows: [
          ["Pit is full but the pump is silent", "Tripped breaker or GFCI, stuck float, failed motor", "Restore safe power, free or replace the float, or replace the pump"],
          ["Pump hums but moves no water", "Jammed impeller, or a blocked discharge line", "Clear the impeller or the line, then retest"],
          ["Pump runs but the level does not drop", "Blocked or broken discharge pipe, check valve stuck or fitted backward, undersized pump", "Repair the pipe or valve, or fit a pump matched to the water coming in"],
          ["Pump switches on and off every few minutes", "Check valve letting water fall back, float set too close, small pit", "Replace the valve or adjust the float"],
          ["Pump never stops", "Float caught on the pit wall or cord, or water entering constantly", "Free the float, then trace where the water comes from"],
          ["Grinding or loud rattling", "Debris in the impeller, worn bearings, loose pipe", "Clean and secure it, or replace a worn pump"],
        ],
      },
      {
        type: "p",
        text: "**Stay safe:** do not step into standing water near an outlet, cord or powered pump. If you can reach the breaker without touching water, switch the pump off there. If water has already reached floors or walls, see [water damage plumbing](/services/water-damage-plumbing/).",
      },
      { type: "h2", text: "What a Sump Pump Installation Involves" },
      {
        type: "list",
        ordered: true,
        items: [
          "**Find the source.** Where the water comes from and how quickly it collects decides the pit location and pump size.",
          "**Set the basin.** The pit goes at the low point, with a firm base so the pump does not draw in mud.",
          "**Fit the pump and float.** The float needs room to rise and fall without touching the side.",
          "**Run the discharge line.** It includes a check valve and ends where water flows away from the foundation.",
          "**Confirm the power supply.** The pump needs a suitable protected outlet. If there isn't one, an electrician may need to add it.",
          "**Test with water.** The pit is filled until the pump starts, empties it and shuts off, and the joints are checked for leaks.",
        ],
      },
      { type: "h2", text: "When Is Replacement Better Than Repair?" },
      {
        type: "p",
        text: "A float, a check valve or a section of pipe can usually be replaced while keeping the pump. Replacement makes more sense when the motor has failed, the bearings are worn, the housing is badly rusted, or the pump is too small for the water it receives. The pit, valve and discharge line should be checked at the same visit, because a new pump on a blocked line will fail in the same way.",
      },
      { type: "h2", text: "Where Should the Water Go?" },
      {
        type: "p",
        text: "The outlet should carry water well clear of the house without sending it onto a neighbor's lot. This matters on [North Texas clay soil](/resources/clay-soil-foundation-shifts-and-plumbing/), which swells when wet and shrinks when dry. Do not connect a sump pump to the sewer, a cleanout or a storm drain without asking first. Check with the City of Keller, or your own city, and your HOA.",
      },
      { type: "h2", text: "What Does a Sump Pump Cost?" },
      {
        type: "p",
        text: "Our [pricing guide](/pricing/) lists a general market range of roughly $500 to $1,800. That is not a quote from James's Plumbing. Replacing a pump in a sound pit is the simpler job. Digging a new pit, a long discharge run, electrical work or a battery backup adds to it.",
      },
      { type: "h2", text: "How to Test Your Sump Pump Before Storm Season" },
      {
        type: "list",
        ordered: true,
        items: [
          "Check that the pump is plugged in and its breaker or GFCI has not tripped.",
          "Pour water slowly into the pit until the float lifts and the pump starts.",
          "Watch the level fall, and confirm the pump shuts off by itself.",
          "Go outside and check that water leaves the discharge pipe freely.",
          "Listen for water running back into the pit, which points to the check valve.",
          "If you have a backup, unplug the main pump and repeat the test.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which brands of sump pump do you work on?",
        a: "All brands and types, including submersible, pedestal and battery backup pumps. If you can, have the model number from the label ready when you call.",
      },
      {
        q: "What is the difference between a sump pump and an ejector pump?",
        a: "A sump pump moves rainwater or groundwater. An [ejector pump](/services/ejector-pumps/) moves wastewater from toilets, sinks or laundry up to the sewer. They are not interchangeable.",
      },
      {
        q: "Will a sump pump work when the power is out?",
        a: "A standard pump will not. A battery backup can run for a limited time, depending on the battery and how much water is coming in.",
      },
      {
        q: "How often should I test a sump pump?",
        a: "Test it a few times a year, and before the spring storms. A pump that sits idle for months can seize or have a stuck float without any warning.",
      },
      {
        q: "Will a sump pump fix foundation problems?",
        a: "No. It can remove water that collects near the house, but it does not repair movement that has already happened. Ask a foundation specialist or structural engineer about cracks or sloping floors.",
      },
    ],
    related: [
      "/services/yard-drainage/",
      "/services/ejector-pumps/",
      "/services/water-damage-plumbing/",
    ],
    ctaLabel: "Need a Sump Pump in Keller?",
  },
  {
    slug: "ejector-pumps",
    group: "Outdoor",
    navLabel: "Ejector Pumps",
    title: "Ejector Pump Installation & Repair in Keller, TX",
    metaDescription:
      "Ejector pumps lift wastewater from below-grade bathrooms and laundry to the sewer line. Learn the signs of failure and when to repair or replace one in Keller, TX.",
    h1: "Ejector Pumps in Keller, TX",
    intro:
      "How ejector pumps move wastewater uphill, how to spot trouble early, and what replacement involves.",
    body: [
      {
        type: "p",
        text: "When a bathroom, laundry or wet bar sits lower than the home's sewer line, gravity cannot carry the wastewater away. An ejector pump collects it in a sealed basin and lifts it up to the main drain. Unlike a sump pump, which handles groundwater, an ejector pump handles sewage and solids, so it is built differently and sealed against odors.",
      },
      { type: "h2", text: "Where They Are Used" },
      {
        type: "list",
        items: [
          "Below-grade bathrooms and finished lower levels",
          "Laundry or utility sinks below the sewer line",
          "Some detached buildings, guest houses or garage apartments",
          "Homes where the sewer line is higher than the lowest fixtures",
        ],
      },
      { type: "h2", text: "Warning Signs" },
      {
        type: "list",
        items: [
          "Sewage odors from the basin cover or nearby drains",
          "Slow-draining fixtures on the pump's line",
          "Gurgling sounds or toilets that flush weakly",
          "The pump running constantly, or an alarm sounding",
          "Sewage backing up into the lowest fixture or floor drain",
          "A pump that is noisy, hot or tripping its breaker",
        ],
      },
      { type: "h2", text: "A Sewage Issue Deserves Quick Attention" },
      {
        type: "p",
        text: "If sewage is backing up, stop using the fixtures that drain to the pump and call for help. Sewage can carry bacteria, so avoid contact and keep children and pets away. For larger overflows, see [Water Damage Plumbing](/services/water-damage-plumbing/).",
      },
      { type: "h2", text: "Repair, Replacement and Installation" },
      {
        type: "p",
        text: "Common repairs include replacing a stuck float switch, a failed check valve or a clogged impeller. A pump that has failed more than once, or is well past its expected life, is often better replaced. For new installations, the basin is set below the lowest fixture, the line is vented and routed to the sewer, and the system is tested. Venting and permits must meet Texas plumbing code and local rules. See also [Basement Bathroom Upflush](/services/basement-bathroom-upflush/) for smaller macerating systems.",
      },
      {
        type: "p",
        text: "To have an ejector pump checked, call (817) 751-7374.",
      },
      { type: "h2", text: "When do you need a sewage ejector pump?" },
      { type: "p", text: "You need a sewage ejector pump when a fixture sits below the level of the main sewer line, such as a basement bathroom. Waste cannot flow downhill to the sewer, so it drains into a sealed pit and the pump lifts it up and out. Typical signs of trouble are slow drains, odors, gurgling and a high-water alarm." },
      { type: "list", items: [
        "The pit is sealed and vented to keep sewer gas out of the living space.",
        "A check valve stops waste from flowing back into the pit.",
        "A battery backup or alarm helps if power fails or the pump stops.",
      ] },
      { type: "p", text: "See also [basement bathroom upflush systems](/services/basement-bathroom-upflush/) for an alternative approach, and [main line clog and sewer backup](/services/main-line-clog-sewer-backup/) if waste is backing up." },
    ],
    faqs: [
      {
        q: "What is the difference between a sump pump and an ejector pump?",
        a: "A sump pump removes groundwater or runoff. An ejector pump moves wastewater and solids from plumbing fixtures up to the sewer line.",
      },
      {
        q: "Why does my ejector pit smell?",
        a: "Odors often mean a poorly sealed lid, a venting issue or a failing pump. It should be inspected.",
      },
      {
        q: "Can I flush anything down a line that drains to an ejector pump?",
        a: "Avoid flushing wipes, feminine products and other non-flushables. They commonly clog impellers.",
      },
    ],
    related: [
      "/services/sump-pumps/",
      "/services/basement-bathroom-upflush/",
      "/services/water-damage-plumbing/",
    ],
    ctaLabel: "Having Ejector Pump Trouble in Keller?",
  },

  // ---------------- REMODEL & NEW BUILD ----------------
  {
    slug: "bathroom-remodel-plumbing",
    group: "Remodel & New Build",
    navLabel: "Bathroom Remodel Plumbing",
    title: "Bathroom Remodel Plumbing in Keller, TX",
    metaDescription:
      "Remodeling a bathroom in Keller, TX? Plan the plumbing first: fixture moves, new shower valves, drain layout and rough-in before tile goes down.",
    h1: "Bathroom Remodel Plumbing in Keller, TX",
    intro:
      "Rough-in, fixture changes, shower valves and drain layout, coordinated with your contractor so the walls and floors are only opened once.",
    body: [
      {
        type: "p",
        text: "A bathroom remodel is as much a plumbing project as a design project. New vanities, larger showers, soaking tubs and relocated toilets all depend on supply and drain lines that sit behind the walls and under the floor. Getting the plumbing decisions made early keeps the schedule and budget intact.",
      },
      { type: "h2", text: "Decisions to Make Before Demolition" },
      {
        type: "list",
        items: [
          "Are fixtures staying where they are, or moving? Moving a toilet or tub drain is a bigger job than swapping fixtures in place",
          "Which shower valve and trim, and does it need a diverter or multiple outlets?",
          "A freestanding tub, which needs floor-level drain and supply planning",
          "Double vanity or added sink, which needs extra supply and drain connections",
          "A bidet or bidet seat (see [Bidet Installation](/services/bidet-installation/))",
        ],
      },
      { type: "h2", text: "Slab Homes Add a Twist" },
      {
        type: "p",
        text: "Many Keller homes are built on concrete slabs, and the drain lines run beneath them. Moving a toilet, tub or shower drain on a slab means cutting into the concrete, trenching and patching, which affects cost and timeline. Sometimes a layout tweak that keeps drains close to their original locations avoids it. Raised-floor or second-story bathrooms are usually more flexible.",
      },
      { type: "h2", text: "Rough-In and Inspection" },
      {
        type: "p",
        text: "Rough-in is when new supply and drain lines are run before walls are closed. This is the moment to pressure-test and, where required, have the work inspected under a permit. Fixing a mistake later, after tile, costs far more. Ask your contractor and plumber how rough-in and inspection will be sequenced.",
      },
      { type: "h2", text: "Good Time to Fix Other Things" },
      {
        type: "p",
        text: "With walls open, it is a good moment to replace worn shutoff valves, address water pressure issues with a [pressure regulator](/services/high-water-pressure-prv/), or upgrade old supply lines. Replacing a tub with a walk-in shower? See [Tub & Shower Installation](/services/tub-shower-installation/). If accessibility is a goal, see [ADA Accessible Bathroom](/services/ada-accessible-bathroom/).",
      },
      {
        type: "p",
        text: "Call (817) 751-7374 to talk through your remodel and get plumbing included in the plan.",
      },
      { type: "h2", text: "What are the steps in bathroom remodel plumbing?" },
      { type: "p", text: "Bathroom plumbing follows a sequence: plan the fixture layout, rough in drains and supply lines, pass inspection where required, close the walls, then set the fixtures. Keeping fixtures in their existing locations is usually simpler than moving drains." },
      { type: "list", ordered: true, items: [
        "Plan the layout, including shower, tub, toilet and vanity positions.",
        "Rough in drains, vents and supply lines, and install the shower valve.",
        "Schedule the required inspection before closing walls.",
        "Install fixtures and test for leaks.",
        "Check water pressure and temperature at each fixture.",
      ] },
      { type: "p", text: "See [shower valve and showerhead](/services/shower-valve-showerhead/), [tub and shower installation](/services/tub-shower-installation/) and [toilet installation](/services/toilet-installation/)." },
    ],
    faqs: [
      {
        q: "Can I move my toilet in a remodel?",
        a: "Usually, but on a slab it means cutting the concrete to relocate the drain. Keeping it close to its original position can reduce work.",
      },
      {
        q: "Do I need a permit for bathroom remodel plumbing?",
        a: "Often yes, especially when relocating or adding lines. Check your city's requirements and ask that permits be included in the plan.",
      },
      {
        q: "When should the plumber get involved?",
        a: "During planning, before demolition and fixture orders, so the layout and rough-in are workable.",
      },
    ],
    related: [
      "/services/tub-shower-installation/",
      "/services/shower-valve-showerhead/",
      "/services/toilet-installation/",
      "/services/ada-accessible-bathroom/",
    ],
    ctaLabel: "Planning a Bathroom Remodel in Keller?",
  },
  {
    slug: "kitchen-remodel-plumbing",
    group: "Remodel & New Build",
    navLabel: "Kitchen Remodel Plumbing",
    title: "Kitchen Remodel Plumbing in Keller, TX",
    metaDescription:
      "Kitchen remodel plumbing in Keller, TX: sink and dishwasher hookups, gas for ranges, pot fillers, disposals and filtered water, planned before cabinets go in.",
    h1: "Kitchen Remodel Plumbing in Keller, TX",
    intro:
      "Sinks, dishwashers, gas ranges, pot fillers and filtered water, planned to match the new layout.",
    body: [
      {
        type: "p",
        text: "A new kitchen layout almost always changes where the plumbing needs to be. An island sink, a larger range, a pot filler over the cooktop or a beverage station each calls for new lines. Because cabinets and countertops cover the connections, the plumbing needs to be right before they go in.",
      },
      { type: "h2", text: "Plumbing Elements of a Kitchen Remodel" },
      {
        type: "list",
        items: [
          "**Sink relocation**, including drain venting, which is trickier for island sinks",
          "**Dishwasher** supply and drain connection (see [Dishwasher & Ice Maker Line Hookup](/resources/dishwasher-ice-maker-line-hookup/))",
          "**Garbage disposal** electrical and drain connections (see [Garbage Disposal](/services/garbage-disposal/))",
          "**Gas line** for a range or cooktop (see [Gas Line Installation & Repair](/services/gas-line-installation-repair/))",
          "**Pot filler** over the range (see [Pot Filler Installation](/resources/pot-filler-and-utility-sink-installation/))",
          "**Refrigerator water line** for ice and water dispensers",
          "**Filtered or RO water faucet** (see [Reverse Osmosis](/services/reverse-osmosis/))",
        ],
      },
      { type: "h2", text: "Island Sinks Need Special Planning" },
      {
        type: "p",
        text: "Putting a sink in an island means running drain and vent lines where there is no wall. On slab foundations that can involve cutting the floor. Alternatives such as an air admittance valve, where permitted by code, may help with venting. Ask early whether your design needs to change to fit the plumbing.",
      },
      { type: "h2", text: "Water Quality in the Kitchen" },
      {
        type: "p",
        text: "A remodel is a good time to think about what comes out of the faucet. Hard water can leave deposits on new faucets, dishwashers and appliances. A [water softener](/services/water-softener-installation/) and a drinking-water filter or [reverse osmosis](/services/reverse-osmosis/) tap are popular upgrades done alongside kitchen work.",
      },
      { type: "h2", text: "Coordinating the Schedule" },
      {
        type: "p",
        text: "Plumbing typically has two visits in a remodel: rough-in before walls and cabinets are finished, and finish work after countertops and appliances arrive. Permits and inspections may apply to relocated lines and gas. Share the cabinet layout and appliance specs with your plumber early.",
      },
      {
        type: "p",
        text: "To plan the plumbing for your kitchen, call (817) 751-7374.",
      },
      { type: "h2", text: "What plumbing decisions come up in a kitchen remodel?" },
      { type: "p", text: "The main decisions are where the sink and dishwasher will go, whether to add a disposal, pot filler or ice maker line, and whether the range is gas. Plumbing rough-in happens before cabinets and finishes, so decide fixture locations early." },
      { type: "table", head: ["Item", "What to settle early"], rows: [
        ["Sink", "Location, depth and faucet holes"],
        ["Dishwasher", "Supply, drain connection and air gap or high loop"],
        ["[Disposal](/services/garbage-disposal/)", "Electrical switch and drain configuration"],
        ["Pot filler or ice maker", "Water line routing; see [pot filler and utility sink guide](/resources/pot-filler-and-utility-sink-installation/)"],
        ["Gas range", "Gas line size and shutoff; see [gas line installation](/services/gas-line-installation-repair/)"],
      ] },
    ],
    faqs: [
      {
        q: "Can I add a sink to a kitchen island?",
        a: "Often yes, but drain and vent routing needs planning, especially on a slab foundation.",
      },
      {
        q: "Do I need a gas line for a new range?",
        a: "If you are installing a gas range or cooktop, it needs a gas connection sized for its load. Switching from electric to gas requires new piping.",
      },
      {
        q: "When do I schedule the plumber?",
        a: "Before cabinets are installed for rough-in, then again after countertops for finish work.",
      },
    ],
    related: [
      "/services/garbage-disposal/",
      "/services/gas-line-installation-repair/",
      "/services/reverse-osmosis/",
      "/resources/pot-filler-and-utility-sink-installation/",
    ],
    ctaLabel: "Planning a Kitchen Remodel in Keller?",
  },
  {
    slug: "new-construction-plumbing",
    group: "Remodel & New Build",
    navLabel: "New Construction Plumbing",
    title: "New Construction Plumbing in Keller, TX",
    metaDescription:
      "Building or adding on in Keller, TX? Learn how new construction plumbing is staged: underground, rough-in and finish, with inspections along the way.",
    h1: "New Construction Plumbing in Keller, TX",
    intro:
      "How plumbing is staged on a new build or addition, and what builders and homeowners should coordinate.",
    body: [
      {
        type: "p",
        text: "New construction plumbing happens in stages, each tied to a point in the building schedule. Understanding the stages helps homeowners, builders and designers make decisions at the right time instead of paying to change them later.",
      },
      { type: "h2", text: "The Three Stages" },
      {
        type: "h3",
        text: "1. Underground / Under-Slab",
      },
      {
        type: "p",
        text: "Before a slab is poured, drain and sewer lines are laid out in the ground according to the plans, and tested. Locations of toilets, tubs, showers, sinks and floor drains are effectively locked in once concrete goes over them. Moving them later means cutting concrete.",
      },
      { type: "h3", text: "2. Rough-In" },
      {
        type: "p",
        text: "With the framing up, supply lines, drain and vent piping, and gas lines are run inside walls and ceilings. Tubs and shower valves are set. This is typically pressure-tested and inspected before insulation and drywall.",
      },
      { type: "h3", text: "3. Finish / Trim-Out" },
      {
        type: "p",
        text: "After walls, cabinets and flooring are done, fixtures are installed: toilets, sinks, faucets, water heater connections, disposals and appliances. Final inspection and testing follow.",
      },
      { type: "h2", text: "Decisions Worth Making Early" },
      {
        type: "list",
        items: [
          "Water heater type and location, such as tank, [tankless](/services/tankless-water-heaters/) or [heat pump](/services/heat-pump-water-heaters/)",
          "Whole-house water treatment, including provision for a [water softener](/services/water-softener-installation/) with a drain and outlet",
          "Gas stubs for outdoor kitchens, fireplaces and generators",
          "A [recirculating pump](/services/recirculating-pumps/) for faster hot water in a larger home",
          "Pressure regulation, since new subdivisions can have high supply pressure (see [High Water Pressure in New Subdivisions](/resources/high-water-pressure-new-subdivisions/))",
        ],
      },
      { type: "h2", text: "Why Soil Matters" },
      {
        type: "p",
        text: "Expansive clay soil common in North Texas moves with moisture. Underground piping should be installed with that movement in mind, and the slab design is the engineer's responsibility, so coordinate with the builder and engineer.",
      },
      {
        type: "p",
        text: "Builders, remodelers and homeowners adding rooms can call (817) 751-7374 to discuss scope and scheduling.",
      },
      { type: "h2", text: "What are the stages of new construction plumbing?" },
      { type: "p", text: "New construction plumbing is done in stages: underground or under-slab drains, rough-in inside the framed walls, inspection, and trim-out when fixtures are set. Each stage is tied to the building schedule and to inspections." },
      { type: "list", ordered: true, items: [
        "Underground and under-slab drain and supply lines, before the concrete is poured.",
        "Rough-in of drains, vents and supply lines after framing.",
        "Inspection and pressure testing before walls are closed.",
        "Trim-out: setting fixtures, faucets, toilets and the water heater.",
        "Final inspection and a leak check.",
      ] },
      { type: "p", text: "See [under-slab pipe rerouting](/services/under-slab-pipe-rerouting/) and [water heater replacement](/services/water-heater-replacement/)." },
    ],
    faqs: [
      {
        q: "When is plumbing installed in a new build?",
        a: "In three stages: under the slab before concrete, rough-in once framing is complete, and finish after walls and cabinets.",
      },
      {
        q: "Should I plan for a water softener in a new home?",
        a: "It is much easier to include a drain and outlet location in the plans than to add them later.",
      },
      {
        q: "Are inspections required?",
        a: "Generally yes. New construction plumbing is inspected at stages under local permits.",
      },
    ],
    related: [
      "/services/bathroom-remodel-plumbing/",
      "/services/water-softener-installation/",
      "/services/tankless-water-heaters/",
      "/resources/high-water-pressure-new-subdivisions/",
    ],
    ctaLabel: "Building or Adding On in Keller?",
  },
  {
    slug: "basement-bathroom-upflush",
    group: "Remodel & New Build",
    navLabel: "Basement Bathroom Upflush",
    title: "Basement Bathroom Upflush Systems in Keller, TX",
    metaDescription:
      "Add a bathroom below the sewer line with an upflush toilet system. See how macerating systems work, where they fit and what to consider in Keller, TX.",
    h1: "Basement Bathroom Upflush Systems in Keller, TX",
    intro:
      "How upflush toilets and macerating systems let you add a bathroom where gravity drainage is not available.",
    body: [
      {
        type: "p",
        text: "Basements are not common in the Keller area, but some homes have below-grade lower levels, finished garage conversions or other spaces where the drain would sit lower than the sewer. An upflush system lets you add a toilet, sink or shower in such a space without breaking up a slab to run a gravity drain.",
      },
      { type: "h2", text: "How an Upflush System Works" },
      {
        type: "p",
        text: "An upflush toilet has a built-in macerator pump. Waste is ground into a slurry and pushed through a small-diameter discharge pipe up to the home's drain line. Some units also accept water from a nearby sink, shower or washing machine. The tank sits behind or beside the toilet, so the finished bathroom can be built with minimal floor work.",
      },
      { type: "h2", text: "Upflush vs. Ejector Pump" },
      {
        type: "list",
        items: [
          "**Upflush or macerating units** are compact, installed above the floor and suited to a single bathroom",
          "**Ejector pump systems** use an in-ground basin and handle larger loads (see [Ejector Pumps](/services/ejector-pumps/))",
          "On a slab with no basement, an ejector may require cutting concrete for the basin, while an upflush unit often does not",
        ],
      },
      { type: "h2", text: "Things to Plan For" },
      {
        type: "list",
        items: [
          "A nearby electrical outlet on a suitable circuit",
          "A vent connection or approved venting method as required by code",
          "Discharge routing to the sewer line",
          "Access for maintenance, since pumps eventually need service",
          "Local permits and inspections, which are generally required for adding a bathroom",
        ],
      },
      { type: "h2", text: "Living With One" },
      {
        type: "p",
        text: "Only flush toilet paper and waste. Wipes, feminine products and other items clog macerators and are a leading cause of failures. Use cleaners recommended by the manufacturer, since harsh chemicals can damage pump parts.",
      },
      {
        type: "p",
        text: "Thinking about adding a bathroom? Also see [Bathroom Remodel Plumbing](/services/bathroom-remodel-plumbing/) and [ADA Accessible Bathroom](/services/ada-accessible-bathroom/). Call (817) 751-7374 to see whether an upflush system fits your space.",
      },
    ],
    faqs: [
      {
        q: "Can I install a bathroom below the sewer line without cutting the slab?",
        a: "An upflush or macerating system often can be installed without trenching, because it pumps waste up and out.",
      },
      {
        q: "Do upflush toilets need a vent?",
        a: "They need to meet code for venting. Some use approved methods. A plumber can plan this.",
      },
      {
        q: "What causes upflush toilets to fail?",
        a: "Flushing non-flushable items is the most common cause, along with age and harsh chemicals.",
      },
    ],
    related: [
      "/services/ejector-pumps/",
      "/services/bathroom-remodel-plumbing/",
      "/services/toilet-installation/",
    ],
    ctaLabel: "Adding a Bathroom Below Grade in Keller?",
  },
  {
    slug: "ada-accessible-bathroom",
    group: "Remodel & New Build",
    navLabel: "ADA Accessible Bathroom",
    title: "ADA Accessible Bathroom Plumbing in Keller, TX",
    metaDescription:
      "Accessible bathroom plumbing in Keller, TX: curbless showers, comfort-height toilets, grab-bar planning and fixtures that make a bathroom easier and safer to use.",
    h1: "ADA Accessible Bathroom Plumbing in Keller, TX",
    intro:
      "Plumbing for bathrooms designed to be easier and safer to use: curbless showers, comfort-height fixtures and accessible controls.",
    body: [
      {
        type: "p",
        text: "An accessible bathroom is designed so that people of different abilities can use it safely and independently. For commercial spaces, accessibility standards apply by law. For homes, they are often a design choice that makes the space work for a family member, an aging parent or a future need.",
      },
      { type: "h2", text: "Common Accessible Plumbing Features" },
      {
        type: "list",
        items: [
          "**Curbless or low-threshold showers** with proper floor slope and drain placement",
          "**Comfort-height toilets** with adequate clearance around them",
          "**Lever-handle faucets** and easy-grip controls instead of small knobs",
          "**Handheld shower sprayers** on a slide bar",
          "**Thermostatic or pressure-balancing valves** to help prevent scalding",
          "**Wall-mounted or knee-clearance sinks** for wheelchair access",
          "Blocking in walls for grab bars, installed during rough-in",
        ],
      },
      { type: "h2", text: "Where Plumbing Makes the Difference" },
      {
        type: "p",
        text: "A curbless shower requires the drain to sit lower and the floor to slope correctly, which can mean modifying the floor structure or slab. Toilet and sink locations affect the clearances around them. These decisions are made before the walls are closed, so the plumbing plan comes first.",
      },
      { type: "h2", text: "Standards and Who They Apply To" },
      {
        type: "p",
        text: "The Americans with Disabilities Act and Texas accessibility rules set specific dimensions for public and commercial spaces. Private homes are generally not required to meet those, but many homeowners use them as guidelines. If your project is for a business, confirm the exact requirements with the designer, building official or accessibility specialist. A plumber installs to the layout and codes that apply.",
      },
      { type: "h2", text: "Planning Ahead" },
      {
        type: "p",
        text: "Many people add accessible features as part of aging in place (see [Senior & Aging-in-Place Plumbing](/services/senior-aging-in-place-plumbing/)). It is easier and less costly to plan these features during a larger remodel; see [Bathroom Remodel Plumbing](/services/bathroom-remodel-plumbing/). Medical and dental offices also have specific needs, covered under [Medical & Dental Office Plumbing](/commercial-plumbing/medical-dental-offices/).",
      },
      {
        type: "p",
        text: "To discuss an accessible bathroom project, call (817) 751-7374.",
      },
    ],
    faqs: [
      {
        q: "Does my home bathroom have to meet ADA standards?",
        a: "Generally no, since ADA standards apply to public and commercial spaces. Many homeowners still use them as design guidelines.",
      },
      {
        q: "Can a curbless shower be added to a slab home?",
        a: "Often yes, but the drain and floor slope may require modifying the slab or floor structure.",
      },
      {
        q: "What helps prevent scalding?",
        a: "Pressure-balancing or thermostatic shower valves, and a properly set water heater temperature, help limit sudden temperature changes.",
      },
    ],
    related: [
      "/services/senior-aging-in-place-plumbing/",
      "/services/bathroom-remodel-plumbing/",
      "/services/shower-valve-showerhead/",
      "/commercial-plumbing/medical-dental-offices/",
    ],
    ctaLabel: "Planning an Accessible Bathroom in Keller?",
  },

  // ---------------- INSPECTION ----------------
  {
    slug: "pre-purchase-plumbing-inspection",
    group: "Inspection",
    navLabel: "Pre-Purchase Plumbing Inspection",
    title: "Pre-Purchase Plumbing Inspection in Keller, TX",
    metaDescription:
      "Buying a home in Keller, TX? A pre-purchase plumbing inspection looks at pipes, drains, water heater and more to uncover costly surprises before closing.",
    h1: "Pre-Purchase Plumbing Inspection in Keller, TX",
    intro:
      "A closer look at the plumbing before you close, including the things a general home inspection may only flag.",
    body: [
      {
        type: "p",
        text: "A general home inspection touches on plumbing, but inspectors cannot see inside walls or underground, and they are not plumbers. A dedicated plumbing inspection digs deeper into the system that can cost the most to fix, helping you make a more informed decision before closing.",
      },
      { type: "h2", text: "What a Plumbing Inspection Typically Covers" },
      {
        type: "list",
        items: [
          "**Supply lines:** pipe material, signs of leaks, corrosion, and condition of shutoffs",
          "**Water pressure** at fixtures and the presence and condition of a pressure regulator",
          "**Water heater:** age, venting, relief valve and leak signs",
          "**Drains:** flow at fixtures and signs of slow or backed-up lines",
          "**Fixtures:** toilets, faucets, tubs and showers, checked for leaks and function",
          "**Gas piping** visible connections and appliance connectors",
          "**Hose bibs** and exterior connections",
        ],
      },
      { type: "h2", text: "Add-Ons Worth Considering" },
      {
        type: "p",
        text: "For older homes or a sewer line you cannot see, a [sewer camera inspection](/services/sewer-camera-inspection/) shows the actual condition of the main drain, including roots, belly spots and cracks. If there are signs of a hidden leak, [leak detection](/services/leak-detection/) can help.",
      },
      { type: "h2", text: "Pipe Materials to Watch For" },
      {
        type: "p",
        text: "Homes built in the 1980s and early 1990s may contain polybutylene supply pipe, which has been associated with failures. See [Polybutylene Pipe Replacement](/services/polybutylene-pipe-replacement/) and [Polybutylene Pipes in 1990s Homes](/resources/polybutylene-pipes-in-1990s-homes/). Older homes elsewhere may have galvanized pipe, which corrodes from the inside; see [Galvanized Pipe Replacement](/services/galvanized-pipe-replacement/).",
      },
      { type: "h2", text: "Using the Results" },
      {
        type: "p",
        text: "The goal is information. A report that identifies issues can be used to negotiate repairs or pricing, plan upcoming work or confirm that the plumbing is in good shape. Findings are limited to what can be seen and tested without damaging the home.",
      },
      {
        type: "p",
        text: "Selling instead of buying? See [Home Sale Plumbing Certification](/services/home-sale-plumbing-certification/). To ask about an inspection, call (817) 751-7374.",
      },
    ],
    faqs: [
      {
        q: "Is a plumbing inspection different from a home inspection?",
        a: "Yes. A general inspection covers the whole house at a high level. A plumbing inspection goes deeper into pipes, drains and equipment.",
      },
      {
        q: "Can an inspection find leaks inside walls?",
        a: "Not always. Inspections cover what is visible and testable. Hidden leaks may require specialized leak detection.",
      },
      {
        q: "Should I get a sewer camera inspection too?",
        a: "For older homes or those with mature trees, it is worth considering, since the main drain is a major potential expense.",
      },
    ],
    related: [
      "/services/sewer-camera-inspection/",
      "/services/home-sale-plumbing-certification/",
      "/services/leak-detection/",
      "/resources/polybutylene-pipes-in-1990s-homes/",
    ],
    ctaLabel: "Buying a Home in Keller?",
  },
  {
    slug: "home-sale-plumbing-certification",
    group: "Inspection",
    navLabel: "Home Sale Plumbing Certification",
    title: "Home Sale Plumbing Certification in Keller, TX",
    metaDescription:
      "Selling your Keller, TX home? A plumbing check before listing can catch issues early, address buyer concerns and smooth the path to closing.",
    h1: "Home Sale Plumbing Certification in Keller, TX",
    intro:
      "A plumbing review before you list, so problems are found and fixed on your terms instead of during negotiations.",
    body: [
      {
        type: "p",
        text: "When you sell a home, the buyer's inspector will look at the plumbing. If the report turns up leaks, an aging water heater or a slow main drain, the deal can stall or the price can drop. A plumbing review before you list lets you find and fix issues first.",
      },
      { type: "h2", text: "Why Sellers Do It" },
      {
        type: "list",
        items: [
          "Fewer surprises after the buyer's inspection",
          "Time to make repairs at your own pace, with your own choice of contractor",
          "A documented record of the plumbing's condition to share with buyers",
          "Stronger negotiating position when you know what needs fixing",
          "Peace of mind that no leak is quietly damaging the home",
        ],
      },
      { type: "h2", text: "What Gets Reviewed" },
      {
        type: "p",
        text: "A seller's review looks at the same things a buyer's inspector would: visible supply and drain lines, fixtures, shutoffs, the water heater, water pressure, hose bibs and any gas connections. Any problems found can be quoted for repair. Corrections might include replacing worn supply lines, fixing a running toilet, servicing a water heater or addressing high pressure with a [regulator](/services/high-water-pressure-prv/).",
      },
      { type: "h2", text: "About the Word “Certification”" },
      {
        type: "p",
        text: "Texas does not have a single statewide home-sale plumbing certificate that all sellers must obtain. What you receive is a written summary of the plumbing's condition and any corrections made, as of the date of the review. Check with your real estate agent about any local or lender requirements, and ask what documentation will be provided with your estimate.",
      },
      { type: "h2", text: "Common Pre-Listing Fixes" },
      {
        type: "list",
        items: [
          "Repairing leaking faucets, toilets and supply connectors",
          "Replacing old water heaters or addressing relief valve issues (see [Water Heater Replacement](/services/water-heater-replacement/))",
          "Clearing slow drains (see [Drain Cleaning](/services/drain-cleaning/))",
          "Updating a failing pressure regulator",
          "Addressing recurring leaks that may point to aging pipes (see [Repiping](/services/repiping/))",
        ],
      },
      {
        type: "p",
        text: "Buying? See [Pre-Purchase Plumbing Inspection](/services/pre-purchase-plumbing-inspection/). To schedule a pre-listing plumbing review, call (817) 751-7374.",
      },
    ],
    faqs: [
      {
        q: "Is a plumbing certification required to sell a home in Texas?",
        a: "Not as a general statewide requirement. Ask your agent and lender whether anything specific applies to your sale.",
      },
      {
        q: "Should I fix everything the review finds?",
        a: "Not necessarily. Safety and leak issues are usually worth fixing. Your agent can help weigh other items.",
      },
      {
        q: "Will the review find hidden leaks?",
        a: "It covers what can be seen and tested. Concealed leaks may require leak detection equipment.",
      },
    ],
    related: [
      "/services/pre-purchase-plumbing-inspection/",
      "/services/water-heater-replacement/",
      "/services/leak-detection/",
      "/services/drain-cleaning/",
    ],
    ctaLabel: "Selling Your Keller Home?",
  },

  // ---------------- CUSTOMER TYPES ----------------
  {
    slug: "landlord-rental-plumbing",
    group: "Customer Types",
    navLabel: "Landlord & Rental Plumbing",
    title: "Landlord & Rental Property Plumbing in Keller, TX",
    metaDescription:
      "Plumbing for landlords and rental owners in Keller, TX: tenant repairs, turnover work, water heaters, drains and preventive care that protects your property.",
    h1: "Landlord & Rental Plumbing in Keller, TX",
    intro:
      "Responsive repairs, turnover work and preventive plumbing care for single-family rentals and small multi-unit properties.",
    body: [
      {
        type: "p",
        text: "For a landlord, plumbing problems are about more than the repair. They mean tenant calls, potential damage and lost rent if a unit is unlivable. A dependable plumber who understands the properties and can handle both emergencies and routine work saves time and headaches.",
      },
      { type: "h2", text: "Common Rental Plumbing Calls" },
      {
        type: "list",
        items: [
          "Clogged drains and toilets, especially recurring ones",
          "Water heaters that fail or leak (see [Water Heater Replacement](/services/water-heater-replacement/))",
          "Running toilets and leaking faucets that inflate water bills",
          "Garbage disposal jams (see [Garbage Disposal](/services/garbage-disposal/))",
          "Leaks under sinks and at supply lines",
          "Hose bib and exterior faucet damage after a freeze",
        ],
      },
      { type: "h2", text: "Tenant Calls vs. Landlord Responsibility" },
      {
        type: "p",
        text: "Texas law places certain repair duties on landlords, including conditions that materially affect the health and safety of an ordinary tenant, and timelines and notice rules apply. Your lease and the Texas Property Code govern the details, so talk with your attorney or property association about specifics. From a plumbing standpoint, quick diagnosis helps you determine whether a call is a real defect or tenant misuse such as flushing wipes.",
      },
      { type: "h2", text: "Working With Tenants" },
      {
        type: "p",
        text: "A plumber needs access to the unit, so coordinate scheduling with the tenant and give proper notice as your lease and the law require. Clear communication about when the plumber will arrive, what was found and what was done helps keep tenants satisfied and creates a record for your files.",
      },
      { type: "h2", text: "Preventive Care Saves Money" },
      {
        type: "list",
        items: [
          "Annual water heater flushing and inspection",
          "Checking angle stops, supply lines and toilet fill valves at turnover",
          "Scoping the sewer line at older properties (see [Sewer Camera Inspection](/services/sewer-camera-inspection/))",
          "Winterizing exterior faucets before a freeze",
          "A recurring [maintenance plan](/services/maintenance-plans/) for multiple properties",
        ],
      },
      {
        type: "p",
        text: "Managing larger buildings? See [Apartment & Multifamily Plumbing](/commercial-plumbing/apartments-multifamily/). To set up service for your rental properties, call (817) 751-7374.",
      },
    ],
    faqs: [
      {
        q: "Can I schedule recurring service for multiple rentals?",
        a: "Ask about maintenance arrangements for multiple properties when you call so the scope can be discussed.",
      },
      {
        q: "Who pays for a clogged drain, the landlord or tenant?",
        a: "It depends on the cause and your lease and Texas law. Documenting what the plumber finds helps.",
      },
      {
        q: "Can a plumber work if the tenant is not home?",
        a: "Only with proper authorization and notice as required by your lease and the law. Coordinate access in advance.",
      },
    ],
    related: [
      "/services/maintenance-plans/",
      "/services/water-heater-replacement/",
      "/commercial-plumbing/apartments-multifamily/",
      "/services/drain-cleaning/",
    ],
    ctaLabel: "Need a Plumber for Your Rental?",
  },
  {
    slug: "senior-aging-in-place-plumbing",
    group: "Customer Types",
    navLabel: "Senior & Aging-in-Place Plumbing",
    title: "Senior & Aging-in-Place Plumbing in Keller, TX",
    metaDescription:
      "Plumbing upgrades that help older adults stay comfortable and safe at home in Keller, TX: walk-in showers, comfort-height toilets, anti-scald valves and more.",
    h1: "Senior & Aging-in-Place Plumbing in Keller, TX",
    intro:
      "Practical plumbing changes that make a home safer and easier to use as needs change.",
    body: [
      {
        type: "p",
        text: "Most people want to stay in their own home as long as possible. Small plumbing changes can make a big difference in safety and independence, from fixtures that are easier to use to measures that reduce slips and scalds.",
      },
      { type: "h2", text: "Upgrades That Help" },
      {
        type: "list",
        items: [
          "**Walk-in or curbless showers** to replace a high-sided tub (see [Tub & Shower Installation](/services/tub-shower-installation/))",
          "**Comfort-height toilets** that are easier to sit on and stand from (see [Toilet Installation](/services/toilet-installation/))",
          "**Lever-handle faucets** that are easier on arthritic hands (see [Faucet Repair & Installation](/services/faucet-repair-installation/))",
          "**Anti-scald or thermostatic shower valves** for steadier temperatures (see [Shower Valve & Showerhead](/services/shower-valve-showerhead/))",
          "**Handheld shower sprayers** and a place to sit while bathing",
          "**Bidet seats**, which some people find help with independence (see [Bidet Installation](/services/bidet-installation/))",
        ],
      },
      { type: "h2", text: "Water Temperature Safety" },
      {
        type: "p",
        text: "Older skin burns more easily, and reaction time can be slower. Setting the water heater to a safe temperature and using valves that guard against sudden hot or cold bursts helps prevent scalds. Ask a plumber to check the setting on your water heater and whether an anti-scald valve fits your plumbing.",
      },
      { type: "h2", text: "Fewer Surprises" },
      {
        type: "list",
        items: [
          "Leaks and slow drains get noticed and fixed before they become emergencies",
          "Old water heaters can be replaced on your timeline instead of after a failure (see [Water Heater Replacement](/services/water-heater-replacement/))",
          "Shutoff valves that work and are labeled, so anyone can stop water quickly",
          "A recurring [maintenance plan](/services/maintenance-plans/) for routine checks",
        ],
      },
      { type: "h2", text: "Planning the Project" },
      {
        type: "p",
        text: "If you are doing a larger bathroom update, see [ADA Accessible Bathroom](/services/ada-accessible-bathroom/) and [Bathroom Remodel Plumbing](/services/bathroom-remodel-plumbing/). Grab-bar blocking is best installed when walls are open. Family members often help with these decisions, and you are welcome to include them when you call.",
      },
      {
        type: "p",
        text: "To talk about changes that would help in your home, call (817) 751-7374.",
      },
    ],
    faqs: [
      {
        q: "What is the most helpful plumbing change for safety?",
        a: "Often it is replacing a high tub with a walk-in shower and adding anti-scald protection. Needs vary by person.",
      },
      {
        q: "Can a plumber install grab bars?",
        a: "Plumbers coordinate blocking in the walls during a remodel. Grab bars themselves are often installed by remodelers or handypeople.",
      },
      {
        q: "Is a comfort-height toilet worth it?",
        a: "Many people find the added height easier on the knees and hips.",
      },
    ],
    related: [
      "/services/ada-accessible-bathroom/",
      "/services/tub-shower-installation/",
      "/services/toilet-installation/",
      "/services/maintenance-plans/",
    ],
    ctaLabel: "Making Your Home Easier to Live In?",
  },
  {
    slug: "maintenance-plans",
    group: "Customer Types",
    navLabel: "Plumbing Maintenance Plans",
    title: "Plumbing Maintenance Plans in Keller, TX",
    metaDescription:
      "Preventive plumbing maintenance for Keller, TX homes and rentals: water heater flushes, softener checks, leak checks and more. Ask about a plan that fits.",
    h1: "Plumbing Maintenance Plans in Keller, TX",
    intro:
      "Regular checkups that catch small plumbing problems before they become expensive ones.",
    body: [
      {
        type: "p",
        text: "Plumbing tends to fail when it is out of sight and out of mind. A water heater that has never been flushed, a softener that has run out of salt, a slow leak under a sink: these are small things that turn into big bills. A maintenance plan puts routine care on a schedule.",
      },
      { type: "h2", text: "What a Maintenance Visit Can Cover" },
      {
        type: "list",
        items: [
          "Water heater inspection and flushing (see the [Water Heater Maintenance Checklist](/resources/water-heater-maintenance-checklist/))",
          "Checking shutoff valves, supply lines and under-sink connections",
          "Testing water pressure and the regulator",
          "Inspecting toilets for slow leaks and worn parts",
          "Checking hose bibs and outdoor connections, especially before winter",
          "Water softener checks, including salt, settings and resin condition (see [Water Softener Maintenance & Salt](/resources/water-softener-maintenance-and-salt/))",
          "Looking for early signs of drain trouble",
        ],
      },
      { type: "h2", text: "Why It Makes Sense in North Texas" },
      {
        type: "p",
        text: "Hard water, clay soil movement and the occasional hard freeze all take a toll on plumbing here. Mineral buildup shortens the life of water heaters and fixtures, and shifting soil stresses pipes and joints. Regular checks catch these effects early.",
      },
      { type: "h2", text: "Who Benefits Most" },
      {
        type: "list",
        items: [
          "Homeowners with a water softener or tankless water heater, which both need periodic attention (see [Tankless Descaling](/services/tankless-descaling/))",
          "Landlords with several properties (see [Landlord & Rental Plumbing](/services/landlord-rental-plumbing/))",
          "Older homes with aging pipes or fixtures",
          "Busy households that want plumbing off their to-do list",
          "Commercial properties that cannot afford downtime (see [Commercial Plumbing](/commercial-plumbing/))",
        ],
      },
      { type: "h2", text: "Ask What Is Included" },
      {
        type: "p",
        text: "Plan details, such as visit frequency, what is included and pricing, are set when you sign up. Ask for the scope in writing so you know exactly what is covered and what is billed separately. James's Plumbing does not publish plan prices on this page.",
      },
      {
        type: "p",
        text: "To ask about a maintenance plan for your home or property, call (817) 751-7374 or use the [contact page](/contact/).",
      },
    ],
    faqs: [
      {
        q: "How often should plumbing be inspected?",
        a: "Many homeowners benefit from a yearly check, with extra attention to the water heater and any water treatment equipment.",
      },
      {
        q: "Does a maintenance plan cover repairs?",
        a: "Scope varies. Ask for what is included and what is billed separately before you sign up.",
      },
      {
        q: "Is it worth it for a newer home?",
        a: "Newer homes can still have high water pressure, hard water effects and water heater wear, so periodic checks help.",
      },
    ],
    related: [
      "/resources/water-heater-maintenance-checklist/",
      "/resources/water-softener-maintenance-and-salt/",
      "/services/landlord-rental-plumbing/",
      "/commercial-plumbing/",
    ],
    ctaLabel: "Want a Plumbing Maintenance Plan in Keller?",
  },
];
