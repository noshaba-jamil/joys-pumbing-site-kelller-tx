import type { PlainPage } from "@/lib/types";

export const corePages: Record<string, PlainPage> = {
  pricing: {
    title: "Plumbing Prices in Keller, TX: Cost Ranges by Service",
    metaDescription:
      "Typical plumbing cost ranges in Keller and North Texas: drains, water heaters, softeners, slab leaks, sewer, gas and more. General estimates, not quotes.",
    h1: "Plumbing Pricing in Keller, TX",
    intro:
      "Most plumbing jobs in Keller and the DFW area fall inside a predictable range. This page lists typical local ranges for each service so you can budget, then explains what moves a job to the low or high end.",
    body: [
      {
        type: "p",
        text: "**Quick answer:** in Keller and the rest of North Texas, a basic plumbing repair or service call commonly runs about $75 to $200 per hour of labor plus parts, a standard water heater replacement about $1,200 to $2,800, a water softener installed about $800 to $4,000, and a slab leak repair about $1,500 to $6,000. Sewer and repipe projects reach well into the thousands. Details for every service are below.",
      },
      {
        type: "note",
        text: "Every dollar figure on this page is a general market range for Texas and the DFW area, last reviewed December 2026. These are not quotes or fixed rates from James's Plumbing. A real price depends on your home, access, materials and permits, and is only known once the problem has been assessed.",
      },
      { type: "h2", text: "How Plumbing Is Priced in North Texas" },
      {
        type: "p",
        text: "Plumbers price in one of two ways. Small repairs and diagnostics are usually billed by time, so a broad labor range of about $75 to $200 per hour is common across the DFW area, sometimes with a separate trip or service fee. Larger jobs such as a water heater swap, repipe or sewer repair are normally quoted as a flat project price once the scope is known. Read the full breakdown in [plumber cost per hour in Texas](/resources/plumber-cost-per-hour-texas/) and [what a 3-hour plumbing visit can cost](/resources/how-much-does-a-plumber-cost-for-3-hours/).",
      },
      {
        type: "table",
        head: ["Job type", "Typical local range", "What moves the price"],
        rows: [
          ["Service call or diagnostic", "Roughly $75 to $200", "Company size, trip fee, time of day"],
          ["Hourly labor", "Roughly $75 to $200 per hour", "Complexity, crawlspace or attic access"],
          ["Small repair with parts", "Roughly $150 to $450", "Part cost, number of fixtures"],
          ["Permit, when required", "Roughly $0 to $100+", "City and job type"],
        ],
      },
      { type: "h2", text: "Water Softener and Water Quality Prices" },
      {
        type: "p",
        text: "North Texas water is commonly hard, so softeners are one of the most requested upgrades here. A full budget has three parts: equipment, installation and ongoing salt and service. See the full guide to [water softener cost](/resources/water-softener-cost-keller/) and the [water softener installation](/services/water-softener-installation/) page.",
      },
      {
        type: "table",
        head: ["Service", "Typical local range", "What moves the price"],
        rows: [
          ["Water softener equipment", "Roughly $500 to $2,500+", "Capacity, valve type, brand tier"],
          ["Softener installation labor", "Roughly $300 to $1,500+", "Distance to drain and power, pipe material"],
          ["Softener installed, total", "Roughly $800 to $4,000", "Home size, hardness, bypass and extras"],
          ["Softener salt and upkeep", "Roughly $100 to $300 per year", "Household size, water use"],
          ["[Softener repair](/services/water-softener-repair/)", "Roughly $100 to $600", "Valve, controller or resin issue"],
          ["[Softener replacement](/services/water-softener-replacement/)", "Roughly $800 to $4,000", "Removal of old unit, new sizing"],
          ["[Salt-free conditioner](/services/salt-free-water-conditioners/)", "Roughly $600 to $3,000", "Media type, home size"],
          ["[Whole-house filtration](/services/whole-house-water-filtration/)", "Roughly $800 to $3,500", "Filter stages, flow rate"],
          ["[Reverse osmosis](/services/reverse-osmosis/) drinking tap", "Roughly $300 to $1,500", "Stages, tank, faucet and drain tie-in"],
        ],
      },
      { type: "h2", text: "Water Heater Prices" },
      {
        type: "p",
        text: "Water heater cost swings with tank size, fuel type and whether venting or gas piping must change. See [water heater replacement cost in Keller](/resources/water-heater-replacement-cost-keller/) for the full breakdown.",
      },
      {
        type: "table",
        head: ["Service", "Typical local range", "What moves the price"],
        rows: [
          ["[Water heater repair](/services/water-heater-repair/)", "Roughly $150 to $600", "Element, thermostat, gas valve or anode"],
          ["[Replacement](/services/water-heater-replacement/), 40 to 50 gal tank", "Roughly $1,200 to $2,800", "Gas or electric, location, code updates"],
          ["Larger or high-efficiency tank", "Roughly $2,000 to $4,000+", "Capacity, efficiency rating"],
          ["[Tankless](/services/tankless-water-heaters/) (gas)", "Roughly $3,000 to $6,500+", "Venting, gas line size, water treatment"],
          ["[Heat pump water heater](/services/heat-pump-water-heaters/)", "Roughly $2,500 to $5,500+", "Space, airflow, electrical"],
          ["[Tankless descaling](/services/tankless-descaling/)", "Roughly $150 to $400", "Scale buildup, isolation valves"],
          ["[Recirculating pump](/services/recirculating-pumps/)", "Roughly $400 to $1,500", "Pump type, return line"],
          ["[Leaking water heater](/services/water-heater-leaking/) diagnosis", "Roughly $75 to $250", "Whether a fitting or the tank itself is leaking"],
        ],
      },
      { type: "h2", text: "Drain, Sewer and Main Line Prices" },
      {
        type: "p",
        text: "Clearing a drain is a small job. Repairing the sewer line is a project. A camera inspection shows which one you have. See [sewer line replacement cost](/resources/sewer-line-replacement-cost/) for more.",
      },
      {
        type: "table",
        head: ["Service", "Typical local range", "What moves the price"],
        rows: [
          ["[Drain cleaning](/services/drain-cleaning/), single fixture", "Roughly $125 to $400", "Access, clog severity"],
          ["[Main line clog or backup](/services/main-line-clog-sewer-backup/)", "Roughly $200 to $800", "Cleanout access, line length"],
          ["[Hydro jetting](/services/hydro-jetting/)", "Roughly $350 to $900", "Line length and diameter, buildup"],
          ["[Sewer camera inspection](/services/sewer-camera-inspection/)", "Roughly $150 to $500", "Line length, report and recording"],
          ["[Root removal](/services/root-intrusion-removal/)", "Roughly $200 to $800", "Root density, repeat service"],
          ["[Sewer line repair](/services/sewer-line-repair/), spot dig", "Roughly $1,500 to $5,000+", "Depth, surface restoration"],
          ["[Trenchless lining](/services/trenchless-sewer-repair/)", "Roughly $4,000 to $12,000+", "Length, diameter, access points"],
          ["Trenchless pipe bursting", "Roughly $6,000 to $15,000+", "Length and depth"],
          ["Full open-trench replacement", "Roughly $5,000 to $20,000+", "Long runs, deep or collapsed pipe"],
          ["[Floor drain service](/services/floor-drain-service/)", "Roughly $150 to $500", "Blockage, trap condition"],
          ["[Septic to city sewer](/services/septic-to-city-sewer/)", "Roughly $5,000 to $20,000+", "Distance to main, permits, tap fees"],
          ["[Grease trap cleaning](/services/grease-trap-cleaning/)", "Roughly $200 to $700", "Trap size, frequency"],
        ],
      },
      { type: "h2", text: "Leak, Pipe and Water Pressure Prices" },
      {
        type: "p",
        text: "Find the leak first, then choose the repair. For the full decision path, see [slab leak repair cost in Keller](/resources/slab-leak-repair-cost-keller/).",
      },
      {
        type: "table",
        head: ["Service", "Typical local range", "What moves the price"],
        rows: [
          ["[Leak detection](/services/leak-detection/)", "Roughly $150 to $600", "Method used, how hard the leak is to find"],
          ["[Slab leak repair](/services/slab-leak-repair/), spot repair", "Roughly $1,500 to $4,500+", "Depth, flooring, one accessible leak"],
          ["[Under-slab pipe rerouting](/services/under-slab-pipe-rerouting/)", "Roughly $2,000 to $6,000+", "Run length, wall and ceiling access"],
          ["[Repiping](/services/repiping/), whole house", "Often $4,000 to $10,000+", "Home size, number of fixtures, repair of drywall"],
          ["[Polybutylene replacement](/services/polybutylene-pipe-replacement/)", "Roughly $3,000 to $10,000+", "Home size, access"],
          ["[Galvanized replacement](/services/galvanized-pipe-replacement/)", "Roughly $3,000 to $10,000+", "Home size, access"],
          ["[Copper pinhole leak repair](/services/copper-pinhole-leak-repair/)", "Roughly $200 to $900 per repair", "Number of leaks, access"],
          ["[Water line repair](/services/water-line-repair/)", "Roughly $500 to $3,500", "Length, depth, yard or driveway restoration"],
          ["[Burst pipe repair](/services/burst-pipe-repair/)", "Roughly $200 to $1,500", "Location, pipe type, access"],
          ["[Frozen pipe repair](/services/frozen-pipe-repair/)", "Roughly $150 to $1,200", "Thawing only or pipe replacement"],
          ["[Low water pressure](/services/low-water-pressure/) diagnosis", "Roughly $100 to $500", "Cause: valve, regulator, line or buildup"],
          ["[PRV install or replace](/services/high-water-pressure-prv/)", "Roughly $300 to $900", "Valve size, location"],
          ["[Water hammer fix](/services/water-hammer-fix/)", "Roughly $150 to $600", "Arrestors, pressure, strapping"],
        ],
      },
      { type: "h2", text: "Fixture and Appliance Prices" },
      {
        type: "table",
        head: ["Service", "Typical local range", "What moves the price"],
        rows: [
          ["[Toilet repair](/services/toilet-repair/)", "Roughly $100 to $350", "Fill valve, flapper or wax ring"],
          ["[Toilet installation](/services/toilet-installation/)", "Roughly $250 to $800", "Fixture cost, flange condition"],
          ["[Bidet installation](/services/bidet-installation/)", "Roughly $150 to $600", "Type, outlet and supply access"],
          ["[Faucet repair or install](/services/faucet-repair-installation/)", "Roughly $150 to $500", "Fixture quality, supply lines"],
          ["[Shower valve or showerhead](/services/shower-valve-showerhead/)", "Roughly $150 to $900", "Valve behind the wall or not"],
          ["[Tub or shower installation](/services/tub-shower-installation/)", "Roughly $1,500 to $6,000+", "Surround, drain relocation"],
          ["[Garbage disposal](/services/garbage-disposal/)", "Roughly $200 to $600", "Horsepower, electrical"],
          ["[Washing machine hookup](/services/washing-machine-hookup/)", "Roughly $100 to $400", "Valves, box and drain"],
          ["[Hose bib repair](/services/hose-bib-repair/)", "Roughly $100 to $350", "Frost-proof type, wall access"],
        ],
      },
      { type: "h2", text: "Gas Line Prices" },
      {
        type: "table",
        head: ["Service", "Typical local range", "What moves the price"],
        rows: [
          ["[Gas line install or repair](/services/gas-line-installation-repair/)", "Roughly $300 to $2,000+", "Run length, appliance count, permit"],
          ["[Gas leak detection](/services/gas-leak-detection/)", "Roughly $100 to $400", "Testing method, size of system"],
          ["[Outdoor gas lines](/services/outdoor-gas-lines/)", "Roughly $400 to $2,500", "Trenching, grill, fire pit or heater"],
          ["[Generator gas hookup](/services/generator-gas-hookup/)", "Roughly $500 to $2,500", "Line sizing, distance from meter"],
          ["[Natural gas and propane conversion](/services/natural-gas-propane-conversion/)", "Roughly $150 to $600 per appliance", "Appliance type, conversion kit"],
        ],
      },
      { type: "h2", text: "Outdoor, Pump and Remodel Plumbing Prices" },
      {
        type: "table",
        head: ["Service", "Typical local range", "What moves the price"],
        rows: [
          ["[Backflow testing](/services/backflow-testing/)", "Roughly $75 to $250", "Device count, report filing"],
          ["[Sump pump](/services/sump-pumps/)", "Roughly $500 to $1,800", "Pump type, discharge line"],
          ["[Ejector pump](/services/ejector-pumps/)", "Roughly $1,500 to $4,500", "Basin, venting, depth"],
          ["[Yard drainage](/services/yard-drainage/)", "Roughly $500 to $5,000+", "Length, grading, surface restoration"],
          ["[Well water pump](/services/well-water-pumps/)", "Roughly $800 to $3,500", "Pump depth, pressure tank"],
          ["[Outdoor kitchen plumbing](/services/outdoor-kitchen-plumbing/)", "Roughly $500 to $3,500", "Sink, gas, drain run"],
          ["[Pool and spa plumbing](/services/pool-spa-plumbing/)", "Roughly $300 to $3,000", "Repair vs new run"],
          ["[Bathroom remodel plumbing](/services/bathroom-remodel-plumbing/)", "Roughly $1,500 to $8,000", "Fixtures moved, drain and vent changes"],
          ["[Kitchen remodel plumbing](/services/kitchen-remodel-plumbing/)", "Roughly $800 to $4,500", "Sink and appliance relocation"],
          ["[Pre-purchase plumbing inspection](/services/pre-purchase-plumbing-inspection/)", "Roughly $150 to $500", "Home size, camera add-on"],
        ],
      },
      { type: "h2", text: "What Pushes a Price Up or Down" },
      {
        type: "list",
        items: [
          "**Scope.** Replacing one valve is different from re-running a supply line. A good estimate says exactly what is and isn't included.",
          "**Access.** Slab foundations, crawlspaces, tight attics and finished walls add labor.",
          "**Materials.** Pipe type, fixture grade and equipment brand tier change the total.",
          "**Permits and code.** Water heaters, gas, sewer and repipe work may need a permit through the city.",
          "**Timing.** Evening, weekend and urgent calls can cost more at many companies. James's Plumbing has no extra charge for emergency service, including nights, weekends and holidays. The repair itself is still charged.",
        ],
      },
      { type: "h2", text: "How to Read a Plumbing Estimate" },
      {
        type: "p",
        text: "A useful estimate describes the work in plain words, names the major materials or equipment, and says what happens if something unexpected turns up once walls or floors are opened. If a line item is unclear, ask. You should know what you are agreeing to before any work begins.",
      },
      { type: "h2", text: "How to Compare Quotes Fairly" },
      {
        type: "list",
        items: [
          "Compare the same scope. A low quote may leave out parts, permits or cleanup.",
          "Ask what is included: materials, disposal, permit, restoration and any written warranty on parts and labor.",
          "Ask for a written estimate with the scope spelled out. Our guide on [how to find a good plumber](/resources/how-to-find-a-good-plumber/) explains how.",
          "Be cautious of a price far below the others. It may leave out work you will pay for later.",
        ],
      },
      {
        type: "p",
        text: "Larger projects like repiping or a new water heater may be easier to budget with financing. See [financing and specials](/financing-and-specials/). When you are ready for a real number for your home, [contact James's Plumbing](/contact/) or call (817) 751-7374.",
      },
    ],
    faqs: [
      {
        q: "How much does a plumber cost in Keller, TX?",
        a: "Across North Texas, plumbers commonly charge about $75 to $200 per hour for labor, plus parts and sometimes a service fee. Larger jobs are quoted as a flat price. These are general market ranges, not James's Plumbing rates.",
      },
      {
        q: "How much does a water softener cost to install in North Texas?",
        a: "A softener installed commonly totals about $800 to $4,000 depending on capacity, valve type and the plumbing changes needed. Salt and upkeep add roughly $100 to $300 per year.",
      },
      {
        q: "How much does it cost to replace a water heater in Keller?",
        a: "A standard 40 to 50 gallon tank replacement commonly runs about $1,200 to $2,800. Tankless units run roughly $3,000 to $6,500 or more because venting and gas lines may change.",
      },
      {
        q: "How much does slab leak repair cost?",
        a: "A spot repair through the slab commonly runs about $1,500 to $4,500, rerouting overhead about $2,000 to $6,000, and a whole-house repipe often several thousand dollars up to $10,000 or more. Leak detection adds roughly $150 to $600.",
      },
      {
        q: "How much does sewer line repair cost?",
        a: "Cleaning or root removal is commonly $200 to $800. Spot repairs run about $1,500 to $5,000, trenchless lining $4,000 to $12,000 or more, and full replacement $5,000 to $20,000 or more, depending on length and depth.",
      },
      {
        q: "Can you quote a price over the phone?",
        a: "Some simple jobs can be ballparked by phone, but many problems cannot be priced until someone sees the pipe, fixture or equipment. Access, materials and existing plumbing condition change the scope.",
      },
      {
        q: "Does an emergency call cost more?",
        a: "Not for emergency service at James's Plumbing. There is no extra charge for nights, weekends or holidays. The repair itself is still charged and depends on the work, so ask about the price before it starts. Some other companies do charge more, so ask when you call around.",
      },
      {
        q: "How do I know a plumbing quote is fair?",
        a: "Compare the same scope between quotes, ask what is included, and get the scope in writing. Our guide on [how to find a good plumber](/resources/how-to-find-a-good-plumber/) walks through it.",
      },
    ],
    related: ["/financing-and-specials/", "/services/water-softener-installation/", "/resources/how-to-find-a-good-plumber/", "/services/"],
  },

  "financing-and-specials": {
    title: "Plumbing Financing & Specials in Keller, TX",
    metaDescription:
      "Planning a repipe, water heater, or water softener? Learn what to ask about financing and how to get current specials from James's Plumbing in Keller, TX.",
    h1: "Financing & Specials",
    intro:
      "Bigger plumbing projects are easier to plan for when you know your options. Current financing and specials are confirmed directly, so you get accurate information.",
    body: [
      {
        type: "p",
        text: "Some plumbing jobs are a surprise expense: a failed water heater, a slab leak, a sewer line that needs replacing. Others are planned upgrades, like a water softener or a whole-house repipe. Either way, it helps to know your payment options before you decide.",
      },
      { type: "h2", text: "Current Options and Specials" },
      {
        type: "p",
        text: "We don't post financing terms or promotional offers on this page because they can change and we'd rather give you current, accurate details. Call [(817) 751-7374](/contact/) or email plumberkellerjp@gmail.com and ask what financing options and specials are available for your project.",
      },
      { type: "h2", text: "Jobs People Commonly Plan Financing For" },
      {
        type: "list",
        items: [
          "[Repiping](/services/repiping/) a home with failing pipes",
          "[Water heater replacement](/services/water-heater-replacement/) or a switch to a [tankless unit](/services/tankless-water-heaters/)",
          "[Water softener installation](/services/water-softener-installation/) or [whole-house filtration](/services/whole-house-water-filtration/)",
          "[Sewer line repair](/services/sewer-line-repair/) or [trenchless replacement](/services/trenchless-sewer-repair/)",
          "[Slab leak repair](/services/slab-leak-repair/) and pipe rerouting",
        ],
      },
      { type: "h2", text: "What to Ask About Any Financing Offer" },
      {
        type: "list",
        items: [
          "What is the interest rate, and does it change after a promotional period?",
          "Are there fees to open, service, or pay off the loan early?",
          "What is the total amount I'll pay over the full term?",
          "Does the monthly payment include everything in the written estimate?",
          "Does approval require a credit check, and what does that mean for my credit?",
        ],
      },
      {
        type: "p",
        text: "Get the answers in writing, and compare them with other options such as a personal loan, a credit card, or savings. Our [pricing page](/pricing/) explains how to read an estimate so you know exactly what you'd be financing.",
      },
      { type: "h2", text: "Water Softener Estimates" },
      {
        type: "p",
        text: "Water softener installation is our lead service. Ask for a written estimate, and read the [water softener installation page](/services/water-softener-installation/) to see what a job involves and what drives the price.",
      },
    ],
    faqs: [
      {
        q: "Do you offer financing?",
        a: "Call or email to ask about current financing options for your project. We confirm details directly rather than posting terms that may be out of date.",
      },
      {
        q: "Are there specials right now?",
        a: "Specials change, so the quickest way to find out is to call (817) 751-7374 or email plumberkellerjp@gmail.com.",
      },
      {
        q: "How do I get a written water softener estimate?",
        a: "Call (817) 751-7374 or use the [contact page](/contact/). Read [how to size a water softener](/resources/how-to-size-a-water-softener/) first if you want to know what we will ask about.",
      },
      {
        q: "Should I finance a repair or replace instead?",
        a: "It depends on the age and condition of what you have. Read our guides on [when to repipe](/resources/when-to-repipe-your-house/) and [tank vs tankless water heaters](/resources/tank-vs-tankless-water-heater/) to weigh the options.",
      },
    ],
    related: ["/pricing/", "/services/water-softener-installation/", "/services/repiping/"],
  },

  "privacy-policy": {
    title: "Privacy Policy",
    metaDescription:
      "How James's Plumbing collects, uses, and protects information shared through this website, by phone, and by email.",
    h1: "Privacy Policy",
    intro:
      "This policy explains what information James's Plumbing collects when you use this website or contact us, and how we use it.",
    body: [
      {
        type: "p",
        text: "This website is operated by Joeys Plumbing Service, LLC, doing business as James's Plumbing (\"we,\" \"us,\" or \"our\"), 132 Frank Ln, Keller, TX 76248. By using this site or contacting us, you agree to the practices described here.",
      },
      { type: "h2", text: "Information We Collect" },
      {
        type: "list",
        items: [
          "**Information you give us.** When you use a contact or request form, call, or email us, you may share your name, phone number, email address, service address, and a description of your plumbing problem.",
          "**Information collected automatically.** Like most websites, we may receive basic technical information such as your browser type, device, pages visited, and approximate location based on your IP address.",
          "**Cookies and similar technologies.** We may use cookies and analytics tools, such as Google Analytics, to understand how the site is used, including clicks on our phone number, and to improve it. You can control cookies through your browser settings.",
        ],
      },
      { type: "h2", text: "How We Use Information" },
      {
        type: "list",
        items: [
          "To respond to your questions and requests and schedule service.",
          "To prepare estimates and carry out the work you ask for.",
          "To follow up about work we've done or an inquiry you've made.",
          "To maintain, secure, and improve this website.",
          "To comply with legal obligations.",
        ],
      },
      { type: "h2", text: "How We Share Information" },
      {
        type: "p",
        text: "We do not sell your personal information. We may share it with service providers who help us operate the website or our business, such as hosting, email, or scheduling tools, and only as needed to provide those services. We may also disclose information if required by law or to protect our rights, property, or safety.",
      },
      { type: "h2", text: "Text Messages and Calls" },
      {
        type: "p",
        text: "If you give us your phone number, we may call or text you about your request or appointment. You can ask us to stop at any time.",
      },
      { type: "h2", text: "Data Retention and Security" },
      {
        type: "p",
        text: "We keep information only as long as it's reasonably needed for the purposes above or as the law requires. We take reasonable steps to protect it, but no method of transmission or storage over the internet is completely secure.",
      },
      { type: "h2", text: "Third-Party Links" },
      {
        type: "p",
        text: "This site may link to other websites, such as government agencies or maps. We aren't responsible for their privacy practices.",
      },
      { type: "h2", text: "Children's Privacy" },
      {
        type: "p",
        text: "This website is intended for adults seeking plumbing services. We do not knowingly collect personal information from children.",
      },
      { type: "h2", text: "Your Choices and Requests" },
      {
        type: "p",
        text: "You can ask to access, correct, or delete the personal information we hold about you by emailing plumberkellerjp@gmail.com or calling (817) 751-7374. We'll respond as required by applicable law.",
      },
      { type: "h2", text: "Changes to This Policy" },
      {
        type: "p",
        text: "We may update this policy from time to time. The latest version will always be posted on this page. Questions? See our [contact page](/contact/) or review our [terms](/terms/).",
      },
    ],
  },

  terms: {
    title: "Terms of Use",
    metaDescription:
      "Terms of use for the James's Plumbing website, including informational content, estimates, and limitation of liability.",
    h1: "Terms of Use",
    intro:
      "These terms govern your use of this website. Please read them before using the site or relying on its content.",
    body: [
      {
        type: "p",
        text: "This website is provided by Joeys Plumbing Service, LLC, doing business as James's Plumbing, 132 Frank Ln, Keller, TX 76248. By using it, you agree to these terms. If you don't agree, please don't use the site.",
      },
      { type: "h2", text: "Informational Content Only" },
      {
        type: "p",
        text: "The articles, guides, cost discussions, and service descriptions on this site are general information. They are not professional advice for your specific situation, and they are not a substitute for an on-site inspection by a qualified plumber. Plumbing, gas, and electrical work can be dangerous. Never attempt work you aren't qualified to do, and call for help if you smell gas.",
      },
      { type: "h2", text: "Estimates and Pricing" },
      {
        type: "p",
        text: "Any cost ranges on this site are general market information, not quotes from James's Plumbing. A price for your job is only valid when provided to you as a written estimate. Actual cost depends on conditions found on site, materials, scope, and other factors.",
      },
      { type: "h2", text: "No Warranty on Website Content" },
      {
        type: "p",
        text: "We try to keep this site accurate and current, but we make no warranty that the content is complete, up to date, or error-free. The site and its content are provided \"as is\" and \"as available.\"",
      },
      { type: "h2", text: "Service Agreements" },
      {
        type: "p",
        text: "Plumbing work is governed by the estimate, work order, or agreement you and James's Plumbing sign or approve for that job, not by this website. If something on the site conflicts with that document, the document controls.",
      },
      { type: "h2", text: "Intellectual Property" },
      {
        type: "p",
        text: "The text, graphics, logos, and layout of this website belong to Joeys Plumbing Service, LLC or its content providers. You may view and print pages for personal, non-commercial use, but may not copy, republish, or modify the content without written permission.",
      },
      { type: "h2", text: "Acceptable Use" },
      {
        type: "p",
        text: "Don't use this site in a way that is unlawful, harmful, or disruptive, such as submitting false information, attempting to gain unauthorized access, or interfering with how the site works.",
      },
      { type: "h2", text: "Limitation of Liability" },
      {
        type: "p",
        text: "To the fullest extent permitted by law, Joeys Plumbing Service, LLC and its owners and employees are not liable for any indirect, incidental, or consequential damages arising from your use of, or reliance on, this website or its content.",
      },
      { type: "h2", text: "Third-Party Links" },
      {
        type: "p",
        text: "Links to other websites are provided for convenience. We don't control or endorse them and aren't responsible for their content.",
      },
      { type: "h2", text: "Governing Law" },
      {
        type: "p",
        text: "These terms are governed by the laws of the State of Texas, without regard to conflict-of-law rules. Any dispute related to this website will be handled in the state or federal courts located in Tarrant County, Texas.",
      },
      { type: "h2", text: "Changes and Contact" },
      {
        type: "p",
        text: "We may update these terms at any time by posting a new version here. Questions? Email plumberkellerjp@gmail.com, call (817) 751-7374, or see our [privacy policy](/privacy-policy/) and [contact page](/contact/).",
      },
    ],
  },

  "our-team": {
    title: "Our Team & What to Expect From a Plumber",
    metaDescription:
      "James's Plumbing in Keller, TX: what to expect when a plumber arrives at your home, and the questions worth asking any plumber before work begins.",
    h1: "Our Team",
    intro:
      "You're inviting someone into your home, so you should know who they are and that they're qualified. Here's what to expect, and how to check any plumber.",
    body: [
      {
        type: "p",
        text: "James's Plumbing is a Keller-based plumbing company serving homeowners and businesses across northeast Tarrant County and nearby DFW cities. Here's what you can count on when any plumber, from us or anyone else, arrives at your door.",
      },
      { type: "h2", text: "What You Should Expect When a Plumber Arrives" },
      {
        type: "list",
        items: [
          "They tell you who they are and which company they represent.",
          "They listen to the problem before proposing a fix.",
          "They explain your options in plain language, including whether a repair makes sense or replacement is the better call.",
          "They give you a written estimate before beginning work beyond the initial diagnosis.",
          "They protect your floors and belongings and clean up after themselves.",
        ],
      },
      { type: "h2", text: "About James's Plumbing" },
      {
        type: "p",
        text: "James's Plumbing operates from 132 Frank Ln in Keller, TX. Water softener installation is our lead service, and we also handle residential and commercial plumbing across Keller and nearby cities. You can reach us any time at (817) 751-7374 or through the [contact page](/contact/), and read more [about our company](/about/).",
      },
      { type: "h2", text: "Questions Worth Asking Any Plumber" },
      {
        type: "list",
        items: [
          "Who will be doing the work, and how will they be introduced?",
          "Will you provide a written estimate that spells out the scope?",
          "Is a permit needed, and who handles it?",
          "What happens if you find something unexpected?",
        ],
      },
      {
        type: "p",
        text: "For more on choosing a plumber, read [how to find a good plumber](/resources/how-to-find-a-good-plumber/). To talk to us directly, call (817) 751-7374 or visit our [contact page](/contact/). You can also learn more [about James's Plumbing](/about/) or look at our [services](/services/).",
      },
    ],
    faqs: [
      {
        q: "Can I ask who will be coming to my home?",
        a: "Yes. When you schedule, ask who will arrive and what to expect.",
      },
      {
        q: "What should I have ready when I call a plumber?",
        a: "Describe what you see, hear or smell, where it is happening, and when it started. Photos help. If water is spreading, shut off the main valve first.",
      },
    ],
    related: ["/about/", "/resources/how-to-find-a-good-plumber/", "/contact/"],
  },

  projects: {
    title: "Plumbing Projects in Keller, TX",
    metaDescription:
      "See the kinds of plumbing projects James's Plumbing takes on in Keller, TX, from water softeners to repipes, and what a project write-up covers.",
    h1: "Plumbing Projects",
    intro:
      "A look at the types of work we do around Keller and nearby cities, and what each kind of project involves.",
    body: [
      {
        type: "p",
        text: "Homeowners often want to see what a job actually involves before they call. Below you'll find the kinds of work James's Plumbing takes on, with links to the service pages that explain each one in detail.",
      },
      { type: "h2", text: "What Every Plumbing Project Involves" },
      {
        type: "list",
        items: [
          "**The problem.** What the homeowner noticed and what was causing it.",
          "**The approach.** The options considered, what was chosen, and why.",
          "**The outcome.** What was done and how the system works afterward.",
        ],
      },
      { type: "h2", text: "Types of Work We Take On" },
      {
        type: "list",
        items: [
          "**Water softeners and water quality.** [Water softener installation](/services/water-softener-installation/), [replacement](/services/water-softener-replacement/), [whole-house filtration](/services/whole-house-water-filtration/), and [reverse osmosis](/services/reverse-osmosis/).",
          "**Water heaters.** [Replacement](/services/water-heater-replacement/), [tankless installs](/services/tankless-water-heaters/), and [repair](/services/water-heater-repair/).",
          "**Pipes.** [Repiping](/services/repiping/), [polybutylene replacement](/services/polybutylene-pipe-replacement/), and [slab leak repair](/services/slab-leak-repair/).",
          "**Drains and sewer.** [Hydro jetting](/services/hydro-jetting/), [camera inspection](/services/sewer-camera-inspection/), and [sewer line repair](/services/sewer-line-repair/).",
          "**Remodels and new builds.** [Bathroom](/services/bathroom-remodel-plumbing/) and [kitchen](/services/kitchen-remodel-plumbing/) remodel plumbing, plus [new construction](/services/new-construction-plumbing/).",
          "**Commercial.** [Restaurants](/commercial-plumbing/restaurant-grease-interceptors/), [property management and HOAs](/commercial-plumbing/property-management-hoa/), and [medical offices](/commercial-plumbing/medical-dental-offices/).",
        ],
      },
      { type: "h2", text: "How a Plumbing Project Works" },
      {
        type: "list",
        items: [
          "**Describe the problem.** Call with what you see, hear or smell, and photos if you have them.",
          "**Diagnose.** The cause is confirmed before a repair is proposed, using tools such as a sewer camera or leak detection where the job calls for it.",
          "**Written estimate.** The scope, materials and any permit are spelled out so you can compare options before work starts.",
          "**Complete the work.** The repair or installation is done, tested, and the work area cleaned up.",
        ],
      },
      { type: "h2", text: "Ask About a Similar Job" },
      {
        type: "p",
        text: "If you're planning something and want to know what it involves, we're happy to talk it through. Call (817) 751-7374 or use the [contact page](/contact/) and describe your project. For budgeting help, see our [pricing page](/pricing/) and [financing and specials](/financing-and-specials/).",
      },
      {
        type: "p",
        text: "We serve Keller and nearby cities listed on the [service areas](/service-areas/) page.",
      },
    ],
    related: ["/services/", "/service-areas/", "/contact/"],
  },
};