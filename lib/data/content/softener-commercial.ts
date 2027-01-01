import { approved } from "./approved.ts";
import type { ServicePage } from "@/lib/types";

const softenerPages_RAW: ServicePage[] = [
  // ---------------------------------------------------------------- MONEY PAGE
  {
    slug: "water-softener-installation",
    group: "Water Softeners",
    navLabel: "Water Softener Installation",
    title: "Water Softener Installation in Keller, TX",
    metaDescription:
      "Water softener installation in Keller, TX for homes with hard water. Sizing, bypass, drain and power done right, with a written estimate. Call James's Plumbing.",
    h1: "Water Softener Installation in Keller, TX",
    intro:
      "Hard water leaves scale on fixtures, shortens the life of water heaters and dries out skin and hair. James's Plumbing sizes, plumbs and installs water softeners for Keller homes, starting with your water hardness and household size.",
    body: [
      {
        type: "p",
        text: "If you live in Keller or anywhere nearby in North Texas, there is a good chance you have already noticed what hard water does. White crust builds up around faucets and showerheads, glass shower doors never quite look clean, and soap seems to take twice as much effort to rinse away. A properly sized, professionally installed water softener is the most direct fix, and installation is the core of what James's Plumbing does.",
      },
      {
        type: "p",
        text: "This page walks through how to recognize hard water, how a softener actually works, what goes into sizing one, what the installation involves and what to expect on the day. If you would rather skip the reading, you can call **(817) 751-7374** and talk it through.",
      },

      { type: "h2", text: "Signs You Have Hard Water" },
      {
        type: "p",
        text: "Water is called hard when it carries a high amount of dissolved calcium and magnesium. Those minerals are harmless to drink, but they react with soap, form scale when water is heated and leave deposits wherever water evaporates. Most households notice a pattern of symptoms long before they think about the water itself:",
      },
      {
        type: "list",
        items: [
          "White or chalky crust around faucets, showerheads and the base of the kitchen sink",
          "Spots and film on glassware and dishes even after a full dishwasher cycle",
          "Soap and shampoo that do not lather well, and a slick feeling that is hard to rinse off",
          "Dry, itchy skin and dull, brittle hair after showering",
          "Laundry that feels stiff and fades faster than it should",
          "Low flow from showerheads and aerators that clog with mineral flakes",
          "A water heater that rumbles, pops or takes longer to produce hot water",
          "Visible scale inside kettles, coffee makers and humidifiers",
        ],
      },
      {
        type: "p",
        text: "For a longer checklist, see [signs you have hard water](/resources/signs-you-have-hard-water/). For background on the water in our area, read [hard water in Keller](/resources/hard-water-in-keller/). Your city publishes an annual water quality report, and it is worth a look, but the only way to know what is coming out of your own tap is to test it.",
      },

      { type: "h2", text: "How a Water Softener Works" },
      {
        type: "p",
        text: "A traditional salt-based softener uses a process called ion exchange. The system has two tanks. The mineral tank holds thousands of tiny resin beads that carry a charge, and those beads are coated with sodium ions. As hard water flows through the resin, calcium and magnesium are attracted to the beads and swap places with sodium. The water that leaves the tank is soft, meaning the scale-forming minerals have been removed.",
      },
      {
        type: "p",
        text: "Eventually the resin fills up with the minerals it has collected and needs to be recharged. That is the job of the second tank, the brine tank, which holds salt and water. During regeneration the control valve flushes a strong salt solution through the resin. The sodium in the brine pushes the calcium and magnesium off the beads, and the minerals are rinsed down the drain along with the brine. The resin is then ready to soften again. A modern metered valve tracks how much water you use and starts regeneration only when it is needed, usually overnight when nobody is using water.",
      },
      {
        type: "p",
        text: "Softeners do not filter out chlorine, sediment or other contaminants, and they are not a drinking water purifier. If your concern goes beyond hardness, look at [whole-house water filtration](/services/whole-house-water-filtration/) or a [reverse osmosis system](/services/reverse-osmosis/) as a companion. We cover the differences in [water softener vs. water filter](/resources/water-softener-vs-water-filter/).",
      },

      { type: "h2", text: "Sizing a Softener for Your Home" },
      {
        type: "p",
        text: "Sizing comes down to three numbers. The first is your water hardness, measured in grains per gallon. The second is the number of people in the home, since water use scales with household size. The third is how much water you typically use and how many bathrooms, appliances and outdoor taps are on the line. Multiply daily gallons by hardness and you get the grains of hardness your system has to remove each day, which tells us the capacity and regeneration frequency that make sense. Flow rate matters as well, because a house with several bathrooms running at once needs a valve and tank that can keep up without a big pressure drop.",
      },
      {
        type: "p",
        text: "This is exactly why we begin with a test rather than a guess. You can read the full method in [how to size a water softener](/resources/how-to-size-a-water-softener/).",
      },

      { type: "h2", text: "Salt-Based Softener or Salt-Free Conditioner?" },
      {
        type: "p",
        text: "These two products are often lumped together, but they do different things. A salt-based softener truly removes hardness minerals from the water. A salt-free conditioner, sometimes called a descaler, changes the form of the minerals so they are less likely to stick to surfaces as scale. The minerals stay in the water. For homes that want the full softening effect, including the slick feel of soft water, better lathering and the strongest protection for appliances, salt-based softening is the standard choice. Salt-free conditioning appeals to households that want to avoid salt and drain discharge, and that are comfortable with scale reduction rather than elimination.",
      },
      {
        type: "p",
        text: "We lay out the trade-offs in [salt-based vs. salt-free softener](/resources/salt-based-vs-salt-free-softener/) and install both types. If salt-free sounds like a better fit, see [salt-free water conditioners](/services/salt-free-water-conditioners/).",
      },

      { type: "h2", text: "What Water Softener Installation Involves" },
      {
        type: "p",
        text: "A softener installation is more than setting a tank in the garage. It is a plumbing job that ties into your main water line, and the details determine how well the system performs and how long it lasts.",
      },
      {
        type: "h3",
        text: "Choosing the location",
      },
      {
        type: "p",
        text: "Softeners are usually installed on the main water line where it enters the house, often in a garage, utility room or a protected spot near the water heater. The location needs room for the tanks and for refilling salt, a nearby drain for regeneration discharge and a standard electrical outlet. In North Texas, where freezing weather can hit hard, an unprotected outdoor install is rarely a good idea. See [prevent frozen pipes in North Texas](/resources/prevent-frozen-pipes-north-texas/) for why.",
      },
      {
        type: "h3",
        text: "Bypass valves and outdoor taps",
      },
      {
        type: "p",
        text: "A bypass valve lets the system be isolated for service without shutting off water to the whole house. We also look at how your plumbing is laid out so that hose bibs and irrigation lines can stay on untreated water. Softened water is wasted on lawns, so those lines are normally plumbed ahead of the softener.",
      },
      {
        type: "h3",
        text: "Drain and overflow connections",
      },
      {
        type: "p",
        text: "Every softener needs a way to discharge brine and rinse water during regeneration, and a safe overflow path for the brine tank. The drain connection has to be made with the proper air gap or equivalent protection so wastewater can never siphon back into the system. Whether your home has a standpipe, a floor drain or a laundry connection nearby affects how the drain line is run. Our guide on [whether a softener needs a drain and power](/resources/does-a-water-softener-need-a-drain-and-power/) explains the requirements in more detail.",
      },
      {
        type: "h3",
        text: "Protecting the water heater and fixtures",
      },
      {
        type: "p",
        text: "Soft water protects the water heater only if it actually reaches it, so the softener is placed upstream of the heater. For homes with a [tankless water heater](/services/tankless-water-heaters/), softened water slows the scale that can clog the heat exchanger, and it can reduce how often you need [tankless descaling](/services/tankless-descaling/). We cover the connection in [water softener and tankless water heater scale](/resources/water-softener-and-tankless-water-heater-scale/).",
      },
      {
        type: "h3",
        text: "Permits and code",
      },
      {
        type: "p",
        text: "Plumbing work in Texas is regulated, and requirements can vary by city. Depending on your location, a softener installation may call for a permit or inspection, and the work should follow the plumbing code that applies where you live. Part of our job is to handle those details so you do not have to chase them. If you are comparing installers, it is reasonable to ask who is doing the work and how permits are handled.",
      },

      { type: "h2", text: "What to Expect on Install Day" },
      {
        type: "p",
        text: "We start by confirming the plan with you: where the system goes, how the lines will run and where the drain connection will be made. Water to the house is shut off for the connection work, so it helps to let the household know ahead of time. We then set the tanks, cut into the main line, install the bypass, connect the brine and drain lines and load the system with resin water and salt. After that we flush the system, restore water, check every connection for leaks, program the valve and run a regeneration to confirm everything works.",
      },
      {
        type: "p",
        text: "Before we finish, we show you how to add salt, how to use the bypass and what normal operation looks like. You should leave knowing what the display means and who to call if something seems off. If you ever need help later, we also handle [water softener repair](/services/water-softener-repair/) and [replacement](/services/water-softener-replacement/).",
      },

      { type: "h2", text: "Maintenance and Salt" },
      {
        type: "p",
        text: "A softener is low maintenance, but it is not no maintenance. The brine tank needs salt, and it is worth checking it every month or so and keeping the level above the water line. Salt can form a crust or bridge over time, which stops the system from making brine, so a quick look inside now and then catches it early. Read [water softener maintenance and salt](/resources/water-softener-maintenance-and-salt/) for a practical schedule and tips on choosing salt.",
      },

      { type: "h2", text: "What Affects the Cost of a Water Softener Installation" },
      {
        type: "p",
        text: "There is no single price for a softener installation, because the job depends on the equipment and on the house. The main cost factors are the capacity and type of system you choose, the complexity of the plumbing at your install location, the distance to the drain and electrical outlet, whether outdoor lines need to be separated, whether the existing plumbing needs updating to accept the new connections and whether you want add-ons such as a pre-filter or a reverse osmosis drinking tap. We do not publish a one-size-fits-all number here. For general ranges and a breakdown of what drives them, see [water softener cost in Keller](/resources/water-softener-cost-keller/).",
      },

      { type: "h2", text: "Benefits You Can Expect" },
      {
        type: "list",
        items: [
          "Less scale on faucets, showerheads, glass and tile, so cleaning gets easier",
          "Appliances such as the dishwasher, washing machine and water heater are protected from mineral buildup",
          "Better lather, so you use less soap, shampoo and detergent",
          "Softer-feeling skin and hair for many people, and softer laundry",
          "Better flow over time because aerators and showerheads clog less often",
          "A water heater that is less likely to rumble or lose efficiency to scale",
        ],
      },
      {
        type: "p",
        text: "These are the general benefits of softened water. Results depend on how hard your water is to begin with and on how the system is sized and set up, which is why testing and sizing come first.",
      },

      { type: "h2", text: "Are There Downsides to a Water Softener?" },
      {
        type: "p",
        text: "Yes. A salt-based softener means buying salt, using some water for regeneration, adding a small amount of sodium and having a drain, power and space for the unit. Many homes with hard water still find the tradeoff worthwhile. Read the full list in [the downsides of a water softener](/resources/water-softener-downsides/), and see [what a softener costs in Keller](/resources/water-softener-cost-keller/) and [how to size one for a 2,000 sq ft house or any other home](/resources/how-to-size-a-water-softener/).",
      },

      { type: "h2", text: "How Hard Is Your Water?", id: "water-hardness" },
      {
        type: "p",
        text: "Hardness is measured in grains per gallon, and it is the number a softener is sized around. You can get a rough idea from your city's annual water quality report or a home test kit, and your plumber will confirm it when sizing a system. Knowing the number takes the guesswork out of the decision: you find out whether you actually need a softener and, if you do, what size makes sense.",
      },
      {
        type: "p",
        text: "If your water turns out to be on the softer side, a softener may not be worth the cost. If it is hard enough to cause the scale and wear described above, call and ask what fits your home. Salt-free conditioners and filtration are different treatments from a softener, so confirm with us what we handle.",
      },
      {
        type: "p",
        text: "Ready to talk it through? Call **(817) 751-7374** and ask about a water softener for your home.",
      },

      { type: "h2", text: "Serving Keller and Nearby Communities" },
      {
        type: "p",
        text: "We install softeners for homes in Keller and throughout the nearby cities on our [service areas](/service-areas/) list, including [Southlake](/service-areas/southlake-tx/), [Colleyville](/service-areas/colleyville-tx/), [Roanoke](/service-areas/roanoke-tx/) and [Flower Mound](/service-areas/flower-mound-tx/). Each city has its own housing mix and water conditions, so we look at your specific home rather than applying a template. Business owners can also look at [commercial water softeners](/commercial-plumbing/commercial-water-softeners/).",
      },
    ],
    faqs: [
      {
        q: "Do I really need a water softener in Keller?",
        a: "Not every home does, which is why we start by looking at your actual water hardness. If your water is hard enough to cause visible scale, spotting on dishes or appliance wear, a softener is usually worth considering. If the test shows modest hardness, you may be fine without one.",
      },
      {
        q: "How long does a water softener installation take?",
        a: "Many standard installations can be completed in part of a day, but it depends on the location, the layout of your plumbing and whether any pipe modifications are needed. We will give you a realistic idea when we look at the install location.",
      },
      {
        q: "Will I need a permit for a water softener?",
        a: "Requirements vary by city and by the scope of the work. We follow the plumbing code that applies where you live and handle any permit or inspection requirements that come with the job.",
      },
      {
        q: "Does a water softener need a drain and an electrical outlet?",
        a: "Yes. A salt-based softener needs a drain for regeneration water, an overflow path for the brine tank and a standard outlet for the control valve. See our guide on [drain and power requirements](/resources/does-a-water-softener-need-a-drain-and-power/).",
      },
      {
        q: "Will softened water affect my irrigation and outdoor taps?",
        a: "We typically plumb outdoor lines ahead of the softener so you are not spending softened water and salt on your lawn. We confirm the layout with you before we start.",
      },
      {
        q: "How often do I need to add salt?",
        a: "It depends on the size of the system, your water hardness and how much water your household uses. Checking the brine tank monthly is a good habit. See [water softener maintenance and salt](/resources/water-softener-maintenance-and-salt/).",
      },
      {
        q: "Is softened water safe to drink?",
        a: "A softener adds a small amount of sodium in exchange for hardness minerals. Many people drink softened water without concern, but if you are on a sodium-restricted diet, talk to your doctor. A [reverse osmosis](/services/reverse-osmosis/) tap is a common companion for drinking water.",
      },
      {
        q: "What is the downside of a water softener?",
        a: "Ongoing salt, some regeneration water, added sodium, and a drain, power and space requirement. Whether it is worth it depends on how hard your water is. See [water softener downsides](/resources/water-softener-downsides/).",
      },
      {
        q: "How much does a water softener cost in Texas?",
        a: "It depends on capacity, valve type and installation layout, so there is no single statewide price. General market ranges and what drives them are in our [water softener cost guide](/resources/water-softener-cost-keller/). Call (817) 751-7374 to talk through your home.",
      },
      {
        q: "What size softener does a 2,000 sq ft house need?",
        a: "Square footage alone does not decide it. Occupants, daily water use and measured hardness do. See [how to size a water softener](/resources/how-to-size-a-water-softener/).",
      },
      {
        q: "What is the first step to get a softener quote for my home?",
        a: "Call (817) 751-7374 or use the [contact page](/contact/), tell us about your home and what you are seeing, and we will go over the next steps with you.",
      },
    ],
    related: [
      "/services/water-softener-repair/",
      "/services/water-softener-replacement/",
      "/services/salt-free-water-conditioners/",
      "/services/whole-house-water-filtration/",
      "/services/reverse-osmosis/",
      "/resources/water-softener-cost-keller/",
      "/resources/water-softener-downsides/",
    ],
    ctaLabel: "Ready for a Water Softener in Keller?",
  },

  // ---------------------------------------------------------------- REPAIR
  {
    slug: "water-softener-repair",
    group: "Water Softeners",
    navLabel: "Water Softener Repair",
    title: "Water Softener Repair in Keller, TX",
    metaDescription:
      "Water softener not working? James's Plumbing diagnoses and repairs salt-based softeners in Keller, TX: salt bridges, bad valves, resin problems and leaks. Call today.",
    h1: "Water Softener Repair in Keller, TX",
    intro:
      "Scale is back, the water feels hard again or the unit is leaking onto the garage floor. We find out what failed and tell you plainly whether it is worth fixing.",
    body: [
      {
        type: "p",
        text: "A softener does its job quietly, so you often do not realize it has stopped working until the symptoms of hard water return. The good news is that most softener problems come from a short list of causes, and many of them are repairable without replacing the whole system.",
      },
      { type: "h2", text: "Signs Your Softener Needs Repair" },
      {
        type: "list",
        items: [
          "Spots, film and scale are coming back on fixtures and glassware",
          "Soap stops lathering and your skin feels dry again after showers",
          "The brine tank is full of salt, but the water is still hard",
          "The tank is overfull with water, or salt is sitting in a hard, crusty layer",
          "The control head is blank, flashing an error or stuck mid-cycle",
          "You hear water running to the drain constantly",
          "Water is leaking from the valve, tanks or fittings",
          "Water has a salty taste or a drop in pressure after the softener",
        ],
      },
      { type: "h2", text: "Common Causes We Find" },
      {
        type: "p",
        text: "**Salt bridges and mushing.** Salt can harden into a crust above the water line, leaving a hollow space underneath. The system then cannot make brine, so the resin is never recharged even though the tank looks full of salt. Mushing, where salt turns into a sludge at the bottom, causes similar trouble and can clog the brine system.",
      },
      {
        type: "p",
        text: "**Clogged injector or screen.** The injector draws brine into the resin tank. Sediment and mineral buildup can block it, which leaves the resin partly recharged or not at all.",
      },
      {
        type: "p",
        text: "**Control valve or electronics failure.** A bad timer, stuck piston, failed motor or worn seals can stop regeneration or send the system into an endless cycle. A power loss can also scramble the programming, so the first check is often as simple as the transformer and outlet.",
      },
      {
        type: "p",
        text: "**Exhausted resin.** Resin beads wear out over time, particularly when exposed to chlorine or heavy iron. When the resin is spent, regeneration no longer produces soft water, and the fix is a resin replacement or a new tank.",
      },
      {
        type: "p",
        text: "**Wrong settings.** If the hardness setting or capacity does not match your water and household, the unit may regenerate too late. After a change in water use, such as a larger family or a new bathroom, the system may simply be undersized.",
      },
      { type: "h2", text: "How We Approach a Softener Repair" },
      {
        type: "p",
        text: "We start with the basics: power, settings, bypass position and the condition of the salt. Other common checks are the brine system, drain line and valve. If the problem is a part, the repair depends on what failed. If the system is old, undersized or worn out, it may be worth comparing repair with [replacement](/services/water-softener-replacement/).",
      },
      { type: "h2", text: "Repair or Replace?" },
      {
        type: "p",
        text: "Valves, injectors, seals and electronics are often worth repairing. A leaking tank, badly worn resin or a unit that no longer fits your household may point toward replacement. The age and condition of the equipment, availability of parts and how well the unit has served you all matter. Call and describe the unit so we can talk through repair or replacement.",
      },
      {
        type: "p",
        text: "Prevention helps too. Our guide on [water softener maintenance and salt](/resources/water-softener-maintenance-and-salt/) covers how to avoid salt bridges and keep the system healthy. If you are not sure whether you still have hard water, see [signs you have hard water](/resources/signs-you-have-hard-water/) and [water softener installation](/services/water-softener-installation/).",
      },
      {
        type: "p",
        text: "Call **(817) 751-7374** to describe what your softener is doing, and we will take it from there.",
      },
    ],
    faqs: [
      {
        q: "Why is my softener full of salt but my water is still hard?",
        a: "A salt bridge or a mushy salt layer is a common cause. The salt looks full, but there is no brine being made. Other possibilities include a clogged injector, a valve problem or exhausted resin.",
      },
      {
        q: "How do I know if my softener is actually working?",
        a: "A water hardness test before and after the unit is the reliable way. Visible scale and spotting returning are signs it is not.",
      },
      {
        q: "Can you repair a softener you did not install?",
        a: "In many cases yes. We start with a diagnosis and tell you whether repair makes sense for that equipment.",
      },
      {
        q: "Is a leaking softener an emergency?",
        a: "Water on the floor deserves quick attention. Switch the unit to bypass or shut off the water to it if you can do so safely, then call us.",
      },
    ],
    related: [
      "/services/water-softener-replacement/",
      "/services/water-softener-installation/",
      "/resources/water-softener-maintenance-and-salt/",
      "/services/whole-house-water-filtration/",
    ],
    ctaLabel: "Softener Not Working in Keller?",
  },

  // ---------------------------------------------------------------- REPLACEMENT
  {
    slug: "water-softener-replacement",
    group: "Water Softeners",
    navLabel: "Water Softener Replacement",
    title: "Water Softener Replacement in Keller, TX",
    metaDescription:
      "Time to replace an old water softener in Keller, TX? James's Plumbing removes the old unit, right-sizes a new one and installs it. Call for an estimate.",
    h1: "Water Softener Replacement in Keller, TX",
    intro:
      "An old, undersized or failing softener costs you in salt, water and scale. We help you decide when to replace it and install the right unit in its place.",
    body: [
      {
        type: "p",
        text: "Water softeners last a long time, but not forever. Eventually the resin wears out, the tank corrodes or the valve becomes unreliable, and the cost of keeping it going starts to outweigh the benefit. Replacement is also the right move when your household has changed or when your old unit was never sized properly to begin with.",
      },
      { type: "h2", text: "When Replacement Makes Sense" },
      {
        type: "list",
        items: [
          "The unit is old and repairs keep adding up",
          "Water is hard even after the valve, injector and salt have been checked",
          "The resin tank or brine tank is cracked, corroded or leaking",
          "Salt and water use have crept up because the unit regenerates too often",
          "The household has grown, or you added bathrooms and appliances, and the unit can no longer keep up",
          "Parts for the existing model are hard to find",
          "You want to move to a more efficient, metered system",
        ],
      },
      { type: "h2", text: "What Replacement Involves" },
      {
        type: "p",
        text: "Because the plumbing connections are already there, replacement can be more straightforward than a first-time install, but it is still worth doing carefully. We confirm your current water hardness, review how your household uses water and recommend a capacity that fits. We then shut off water, remove the old tanks and valve and dispose of them, and connect the new system. Along the way we look at the existing bypass, drain line, air gap and fittings, because older installations often have shortcuts or worn parts that are better corrected while everything is open.",
      },
      {
        type: "p",
        text: "We program the new valve, flush the system, check for leaks and run a regeneration before we leave. You will get a walk-through on salt, settings and what normal operation looks like.",
      },
      { type: "h2", text: "Choosing What Comes Next" },
      {
        type: "p",
        text: "Replacement is a good moment to rethink the setup. Some homeowners stay with a salt-based softener. Others look at a [salt-free conditioner](/services/salt-free-water-conditioners/), or add [whole-house filtration](/services/whole-house-water-filtration/) or a [reverse osmosis](/services/reverse-osmosis/) drinking tap. The right choice depends on what you want the water to do. See [salt-based vs. salt-free softener](/resources/salt-based-vs-salt-free-softener/) for the comparison, and [how to size a water softener](/resources/how-to-size-a-water-softener/) if you want to understand the sizing decision.",
      },
      { type: "h2", text: "Cost Considerations" },
      {
        type: "p",
        text: "The cost of replacement depends mostly on the equipment you choose and on how much work the existing plumbing needs. Call to discuss your equipment and plumbing. For general guidance, see [water softener cost in Keller](/resources/water-softener-cost-keller/).",
      },
      {
        type: "p",
        text: "Not sure whether to repair or replace? Start with [water softener repair](/services/water-softener-repair/) for a diagnosis, or read the [installation page](/services/water-softener-installation/). Call **(817) 751-7374**.",
      },
      { type: "h2", text: "Signs your softener may need replacing" },
      { type: "list", items: [
        "Hard water signs return even though the tank has salt: spotty dishes, scale, dry skin",
        "The valve or control head fails or leaks repeatedly",
        "The tank is cracked or corroded",
        "The unit is old and repair costs keep adding up",
        "Your household or water use has changed and the unit is the wrong size",
      ] },
      { type: "p", text: "Resin beads gradually wear out and lose capacity. Before replacing, check basics such as salt level, bridging and the bypass valve, and read [water softener maintenance and salt](/resources/water-softener-maintenance-and-salt/). A [repair](/services/water-softener-repair/) can be right for a young unit. Replacement is a chance to resize; see [how to size a water softener](/resources/how-to-size-a-water-softener/)." },
    ],
    faqs: [
      {
        q: "How long does a water softener last?",
        a: "It depends on the equipment, your water and how well it has been maintained. Many last well over a decade, but resin and valves wear, and some units need attention sooner. Condition matters more than a calendar date.",
      },
      {
        q: "Can I reuse my existing bypass and plumbing?",
        a: "Sometimes. Worn or outdated connections may need to be replaced when a new unit is connected. Call and describe your setup.",
      },
      {
        q: "Will you haul away the old softener?",
        a: "We can remove the old unit as part of the replacement. Confirm this when you request your estimate.",
      },
      {
        q: "Should I size the new unit the same as the old one?",
        a: "Not automatically. Your household and water use may have changed, and the old unit may have been oversized or undersized. We size from your hardness test and usage.",
      },
    ],
    related: [
      "/services/water-softener-repair/",
      "/services/water-softener-installation/",
      "/services/salt-free-water-conditioners/",
      "/resources/how-to-size-a-water-softener/",
    ],
    ctaLabel: "Ready to Replace Your Softener?",
  },

  // ---------------------------------------------------------------- SALT-FREE
  {
    slug: "salt-free-water-conditioners",
    group: "Water Softeners",
    navLabel: "Salt-Free Water Conditioners",
    title: "Salt-Free Water Conditioners in Keller, TX",
    metaDescription:
      "Salt-free water conditioners in Keller, TX reduce scale without salt or brine drain discharge. Learn how they differ from softeners and whether one fits your home.",
    h1: "Salt-Free Water Conditioners in Keller, TX",
    intro:
      "A salt-free conditioner reduces scale buildup without salt, brine or a regeneration cycle. It works differently from a softener, and it is not the right answer for every home.",
    body: [
      {
        type: "p",
        text: "If you want to deal with hard water but do not want to buy salt, run a drain line or add sodium to your water, a salt-free conditioner may be worth a look. It is a different tool from a traditional softener, and it helps to understand exactly what it does before you choose.",
      },
      { type: "h2", text: "How a Salt-Free Conditioner Works" },
      {
        type: "p",
        text: "Most salt-free systems use a media that causes calcium and magnesium to form tiny crystals that do not readily stick to pipes, heating elements and fixtures. This is often called template-assisted crystallization. Others use different physical or chemical approaches, and results vary by product. The key point is that the hardness minerals remain in the water. They are changed so they are less likely to form scale. Nothing is removed, which is why these are often called conditioners or descalers rather than softeners.",
      },
      { type: "h2", text: "What to Expect, and What Not to" },
      {
        type: "list",
        items: [
          "Less scale on fixtures, heating elements and inside pipes and appliances",
          "No salt to buy, no brine tank and no regeneration discharge to the drain",
          "No added sodium, and no electrical power needed for many models",
          "Water does not feel slick like softened water, and soap lathering is not improved the way it is with a softener",
          "Spotting on glass and dishes may still occur because the minerals are still present",
          "Performance depends on water chemistry, flow rate and the product used",
        ],
      },
      { type: "h2", text: "Who Is a Good Fit" },
      {
        type: "p",
        text: "Salt-free conditioning tends to suit households that mainly want to protect water heaters, tankless units and plumbing from scale, that want low maintenance, or that live where salt discharge is discouraged. It is less suited to homeowners who want the full soft water experience, with easier-lathering soap, spot-free glass and noticeably softer feeling skin and laundry. For that, a salt-based system remains the standard. See [salt-based vs. salt-free softener](/resources/salt-based-vs-salt-free-softener/) for a side-by-side comparison.",
      },
      { type: "h2", text: "Installation and Sizing" },
      {
        type: "p",
        text: "Conditioners go on the main water line, usually near where the water enters the home, and they are sized mainly to your peak flow rate rather than to hardness capacity. Our process is similar to a softener installation: we look at the plumbing layout, choose a location, install a bypass, connect to the line and flush the system. We also tell you about maintenance, such as periodic media replacement.",
      },
      {
        type: "p",
        text: "If scale on a [tankless water heater](/services/tankless-water-heaters/) is your main worry, a conditioner is one option, and a softener is another. Read [water softener and tankless water heater scale](/resources/water-softener-and-tankless-water-heater-scale/) to see how they compare. Find out your water hardness first, then talk to us about [water softener installation](/services/water-softener-installation/) and which approach fits your results. Call **(817) 751-7374**.",
      },
      { type: "h2", text: "How salt-free conditioners work" },
      { type: "p", text: "Most salt-free conditioners use a process such as template-assisted crystallization to change how hardness minerals form scale. They do not remove calcium and magnesium, so water is not softened in the traditional sense. Results depend on the water and the system, and they do not regenerate, use salt or send brine to a drain." },
      { type: "h2", text: "Salt-free or salt-based?" },
      { type: "table", head: ["", "Salt-based softener", "Salt-free conditioner"], rows: [
        ["Removes hardness minerals", "Yes", "No, changes how scale forms"],
        ["Uses salt and regeneration water", "Yes", "No"],
        ["Typical goal", "Soft-feeling water and less scale", "Scale reduction without salt"],
      ] },
      { type: "p", text: "See [salt-based vs salt-free softeners](/resources/salt-based-vs-salt-free-softener/) and [water softener downsides](/resources/water-softener-downsides/) to decide." },
    ],
    faqs: [
      {
        q: "Does a salt-free conditioner remove hardness?",
        a: "No. It changes how the minerals behave so they are less likely to form scale, but the calcium and magnesium stay in the water.",
      },
      {
        q: "Will my water feel soft?",
        a: "Not in the way softened water does. If you want the slick feel and improved lathering, a salt-based softener is a better match.",
      },
      {
        q: "Does it need electricity or a drain?",
        a: "Many salt-free systems need neither, which is part of the appeal. It depends on the model.",
      },
      {
        q: "Can I add a conditioner to an existing system?",
        a: "Usually you would choose either a conditioner or a softener for scale control, but conditioners can be paired with filtration. We can advise based on your setup.",
      },
    ],
    related: [
      "/services/water-softener-installation/",
      "/resources/salt-based-vs-salt-free-softener/",
      "/services/whole-house-water-filtration/",
      "/services/tankless-water-heaters/",
    ],
    ctaLabel: "Curious About Salt-Free for Your Home?",
  },

  // ---------------------------------------------------------------- FILTRATION
  {
    slug: "whole-house-water-filtration",
    group: "Water Softeners",
    navLabel: "Whole-House Water Filtration",
    title: "Whole-House Water Filtration in Keller, TX",
    metaDescription:
      "Whole-house water filtration in Keller, TX for chlorine taste, sediment and odor at every tap. James's Plumbing installs systems that pair with a softener.",
    h1: "Whole-House Water Filtration in Keller, TX",
    intro:
      "A whole-house filter treats water at the point it enters your home, so every faucet, shower and appliance gets cleaner-tasting, better-smelling water.",
    body: [
      {
        type: "p",
        text: "Hardness is only one thing people notice about their water. Others notice a chlorine smell, a gritty residue, a musty odor or a taste they would rather not have. A whole-house filtration system is installed on the main line and treats all the water that comes into the home, not just the water at one tap.",
      },
      { type: "h2", text: "What Whole-House Filters Can Address" },
      {
        type: "list",
        items: [
          "Chlorine and chloramine taste and odor, depending on the media used",
          "Sediment, sand and particles that clog aerators and fixtures",
          "Some taste and odor problems in tap water",
          "Certain organic compounds, depending on the filter type",
          "Protection for downstream equipment such as softeners, water heaters and appliances",
        ],
      },
      {
        type: "p",
        text: "What a filter removes depends on the media and the product, so we start by asking what you want to fix. Filtration does not remove hardness minerals. If scale is a concern, you need a softener or conditioner, not a filter alone.",
      },
      { type: "h2", text: "Common System Types" },
      {
        type: "p",
        text: "**Sediment filters** catch particles and are often installed first to protect other equipment. **Carbon filters** use activated carbon to reduce chlorine and improve taste and odor. **Multi-stage systems** combine these in a single setup. Some homeowners add ultraviolet treatment or other specialized stages for particular concerns. Different filters do different jobs, and none does everything. Where product claims are certified, the NSF mark can help you compare.",
      },
      {
        type: "citation",
        text: "For information on how treatment products are tested and certified, see",
        url: "https://www.nsf.org/",
        source: "NSF",
      },
      { type: "h2", text: "Filter, Softener or Both?" },
      {
        type: "p",
        text: "A filter and a softener solve different problems, and many homes benefit from both. A sediment or carbon filter placed ahead of a softener can protect the resin and extend its life, particularly where chlorine is present. Read [water softener vs. water filter](/resources/water-softener-vs-water-filter/) for a clear breakdown. If drinking water is the priority, a [reverse osmosis system](/services/reverse-osmosis/) at the kitchen sink adds a final polishing step.",
      },
      { type: "h2", text: "Installation and Upkeep" },
      {
        type: "p",
        text: "We install the filter on the main line with a bypass and isolation valves, in a location with room for cartridge changes. Filters need regular maintenance. Cartridges clog and media is exhausted, and a neglected filter can restrict flow or stop doing its job. We will explain the replacement schedule for the system you choose. For homes that want complete treatment, we can build a plan around [water softener installation](/services/water-softener-installation/) and filtration together, and it starts with a [water hardness test](/resources/hard-water-in-keller/). Call **(817) 751-7374**.",
      },
      { type: "h2", text: "What a whole-house filter does and does not do" },
      { type: "table", head: ["Stage", "Typically removes", "Does not"], rows: [
        ["Sediment filter", "Sand, silt and rust particles", "Dissolved minerals or chemicals"],
        ["Carbon filter", "Chlorine taste and odor, some organic compounds", "Hardness minerals"],
        ["[Water softener](/services/water-softener-installation/)", "Hardness (calcium and magnesium)", "Chlorine or sediment"],
      ] },
      { type: "p", text: "A filter and a softener solve different problems, which is why homes often use both. See [water softener vs water filter](/resources/water-softener-vs-water-filter/). For drinking-water polishing at one tap, see [reverse osmosis](/services/reverse-osmosis/). Cartridges need regular replacement, and a clogged one lowers pressure." },
    ],
    faqs: [
      {
        q: "Will a whole-house filter soften my water?",
        a: "No. Filters remove particles and certain contaminants. Softening requires ion exchange or conditioning.",
      },
      {
        q: "Will it reduce my water pressure?",
        a: "A properly sized filter in good condition should not noticeably reduce pressure. A clogged cartridge can, which is why sizing and maintenance matter.",
      },
      {
        q: "How often are the filters changed?",
        a: "It depends on the type of filter and your water. Some cartridges are changed every few months, and other media lasts longer. We will give you a schedule for the system you choose.",
      },
      {
        q: "Is a whole-house filter the same as reverse osmosis?",
        a: "No. Whole-house systems treat all water coming in. Reverse osmosis is usually a point-of-use system for drinking and cooking water.",
      },
    ],
    related: [
      "/services/water-softener-installation/",
      "/services/reverse-osmosis/",
      "/resources/water-softener-vs-water-filter/",
      "/services/salt-free-water-conditioners/",
    ],
    ctaLabel: "Want Cleaner Water at Every Tap?",
  },

  // ---------------------------------------------------------------- RO
  {
    slug: "reverse-osmosis",
    group: "Water Softeners",
    navLabel: "Reverse Osmosis Systems",
    title: "Reverse Osmosis Systems in Keller, TX",
    metaDescription:
      "Reverse osmosis drinking water systems installed in Keller, TX. Under-sink RO for cleaner drinking and cooking water, and a great companion to a water softener.",
    h1: "Reverse Osmosis Systems in Keller, TX",
    intro:
      "An under-sink reverse osmosis system gives you a dedicated tap of highly filtered water for drinking, cooking and ice, and works well alongside a softener.",
    body: [
      {
        type: "p",
        text: "Reverse osmosis, or RO, is a point-of-use filtration method. Water is forced through a semi-permeable membrane that rejects a large share of dissolved solids, along with other contaminants. The system is usually installed under the kitchen sink with its own small faucet, and it treats the water you actually drink and cook with.",
      },
      { type: "h2", text: "How an RO System Works" },
      {
        type: "p",
        text: "Most residential RO units have several stages. A sediment pre-filter catches particles. A carbon pre-filter reduces chlorine, which can damage the membrane. The RO membrane then removes dissolved minerals and many other impurities. Treated water is held in a small storage tank, and a post-filter polishes it before it reaches the faucet. The rejected water carries the concentrated impurities to the drain, so RO systems need a drain connection, usually tied into the sink drain with an air gap.",
      },
      { type: "h2", text: "Why Pair RO With a Softener" },
      {
        type: "p",
        text: "A softener is designed to protect plumbing and appliances, and it gives you softer water at every tap. It is not intended as a drinking water treatment system. RO handles the other end of the job. The membrane lasts longer when the water feeding it is soft, since hardness minerals are what clog and scale RO membranes. Together, they give you scale protection for the whole house and a high-quality drinking tap. See [water softener installation](/services/water-softener-installation/) for the whole-house side.",
      },
      { type: "h2", text: "Good Reasons to Add RO" },
      {
        type: "list",
        items: [
          "You want better-tasting drinking and cooking water without bottled water",
          "You are on a softener and want a low-mineral tap for drinking",
          "You make ice or use an ice maker and want cleaner water for it (see our [ice maker line hookup guide](/resources/dishwasher-ice-maker-line-hookup/))",
          "You have particular concerns about contaminants and want an extra barrier at the tap",
          "You use water for coffee, tea or other drinks where taste matters",
        ],
      },
      { type: "h2", text: "What to Know Before You Buy" },
      {
        type: "p",
        text: "RO systems waste some water to the drain, and the storage tank holds a limited supply, so they are best for drinking and cooking rather than whole-house use. Membranes and filters need regular replacement, and a neglected system can stop performing. If you want a system that is certified for specific contaminant claims, look for NSF certification on the model you choose. We will go through the options with you, install the unit, make the drain and faucet connections and check everything for leaks.",
      },
      {
        type: "p",
        text: "If you are also considering a filter for the whole house, read about [whole-house water filtration](/services/whole-house-water-filtration/). For help choosing the best combination for your home, start with a [water hardness test](/resources/hard-water-in-keller/) or call **(817) 751-7374**.",
      },
      { type: "h2", text: "How reverse osmosis works" },
      { type: "p", text: "Water is pushed through a semipermeable membrane that holds back dissolved solids. Most under-sink systems also include sediment and carbon pre-filters, a storage tank and a dedicated faucet. The membrane rejects the concentrated water to the drain, so these systems use a small amount of extra water." },
      { type: "h2", text: "Reverse osmosis and a softener together" },
      { type: "p", text: "They do different jobs. A [softener](/services/water-softener-installation/) protects pipes and appliances from hardness for the whole house. Reverse osmosis treats drinking and cooking water at one tap. Softened water can also reduce scale on an RO membrane, and RO is a common pairing for homes worried about the sodium added by softening; see [water softener downsides](/resources/water-softener-downsides/). Filters and membranes need scheduled changes." },
    ],
    faqs: [
      {
        q: "Does RO need a drain connection?",
        a: "Yes. Reverse osmosis systems send rejected water to the drain, so a connection to the sink drain is part of the installation.",
      },
      {
        q: "Will RO make my whole house water soft?",
        a: "No. It is a point-of-use system for a single tap. For whole-house softening, you need a softener.",
      },
      {
        q: "How often do filters and membranes need replacing?",
        a: "Pre- and post-filters are typically changed more often than the membrane. The schedule depends on the system and your water, and we will give you the guidance for your model.",
      },
      {
        q: "Can RO be connected to my refrigerator?",
        a: "Often yes, with a proper line from the RO system. We can discuss the options during the visit.",
      },
    ],
    related: [
      "/services/water-softener-installation/",
      "/services/whole-house-water-filtration/",
      "/resources/water-softener-vs-water-filter/",
      "/resources/dishwasher-ice-maker-line-hookup/",
    ],
    ctaLabel: "Interested in an RO Drinking Tap?",
  },
];


export const commercialHub: ServicePage = {
  slug: "",
  group: "Commercial",
  navLabel: "Commercial Plumbing",
  locked: true,
  title: "Commercial Plumbing in Keller, TX",
  metaDescription:
    "Need commercial plumbing in Keller, TX? James's Plumbing serves businesses, property managers and HOAs. Call (817) 751-7374.",
  h1: "Commercial Plumbing in Keller, TX",
  intro:
    "James's Plumbing provides commercial plumbing in Keller, TX, for businesses, property managers, HOAs and apartment communities. Call (817) 751-7374.",
  body: [
    { type: "p", text: "A plumbing problem in a commercial building can disrupt employees, tenants and customers. James's Plumbing handles repairs and installation, from single fixtures to shared plumbing systems." },
    { type: "h2", text: "Commercial Plumbing Services We Provide" },
    { type: "table", head: ["Service", "What it is for"], rows: [
      ["Commercial plumbing repairs and installation", "Business properties and shared systems"],
      ["Water heaters and restroom fixtures", "Hot water, toilets, sinks and faucets"],
      ["Grease interceptors and grease traps", "Restaurants and commercial kitchens"],
      ["Drain and sewer lines", "Hydro jetting, camera inspection and repair"],
      ["Backflow testing", "Commercial and irrigation assemblies"],
      ["Water softeners", "Installation, replacement, repair and maintenance"],
      ["Tenant improvements", "Plumbing for commercial build-outs"],
      ["Maintenance plans", "Planned care for commercial properties"],
    ] },
    { type: "h2", text: "Property Management, HOA and Multifamily Plumbing" },
    { type: "p", text: "Managed properties have units, common areas and shared lines, so one problem can affect many residents. See [property management and HOA plumbing](/commercial-plumbing/property-management-hoa/) and [apartment and multifamily plumbing](/commercial-plumbing/apartments-multifamily/)." },
    { type: "h2", text: "Restaurants and Commercial Kitchens" },
    { type: "p", text: "Kitchen drains carry grease and food waste. We work on [restaurant grease interceptors](/commercial-plumbing/restaurant-grease-interceptors/), [grease trap cleaning](/services/grease-trap-cleaning/) and kitchen drain problems." },
    { type: "h2", text: "Medical Offices and Other Buildings" },
    { type: "p", text: "For clinics and dental practices, see [medical and dental office plumbing](/commercial-plumbing/medical-dental-offices/). We also serve offices, retail and other commercial buildings, including water heater, restroom fixture and tenant improvement plumbing." },
    { type: "h2", text: "Commercial Drain and Sewer Services" },
    { type: "p", text: "Backups and slow drains can stop business. Depending on the problem, we use [hydro jetting](/services/hydro-jetting/), a [sewer camera inspection](/services/sewer-camera-inspection/) or [sewer line repair](/services/sewer-line-repair/)." },
    { type: "h2", text: "Water Softeners, Backflow Testing and Maintenance" },
    { type: "p", text: "Learn about [commercial water softener services](/commercial-plumbing/commercial-water-softeners/), [backflow testing](/services/backflow-testing/) and [plumbing maintenance plans](/services/maintenance-plans/)." },
    { type: "h2", text: "How to Request Commercial Plumbing Service" },
    { type: "list", ordered: true, items: [
      "**Property.** Share the address and type of building.",
      "**Problem.** Say which fixture or system is affected.",
      "**Affected area.** One unit, a shared area or the whole building.",
      "**Access.** Operating hours, tenant access and building rules.",
      "**Call (817) 751-7374** to discuss the next step.",
    ] },
    { type: "p", text: "Regular appointments are Monday to Friday, 8 a.m. to 5 p.m. [Emergency plumbing](/services/emergency-plumber/) is available 24/7." },
    { type: "h2", text: "Serving Keller and Nearby North Texas Cities" },
    { type: "p", text: "James's Plumbing is based in Keller and also serves Southlake, Colleyville, Roanoke, Westlake, Watauga, Haslet, Saginaw, Trophy Club, North Richland Hills, Haltom City, Fort Worth Alliance, Grapevine, Flower Mound, Hurst and Bedford. See our [service areas](/service-areas/)." },
  ],
  faqs: [
    { q: "Do you provide commercial plumbing in Keller, TX?", a: "Yes. James's Plumbing serves businesses, property managers, HOAs and apartment communities in Keller and nearby cities." },
    { q: "Can you work with property managers and HOAs?", a: "Yes. We handle plumbing for individual units, common areas and shared systems." },
    { q: "Do you service commercial water heaters and restrooms?", a: "Yes. We work on commercial water heaters, toilets, sinks and faucets." },
    { q: "Do you offer commercial maintenance plans?", a: "Yes. Call (817) 751-7374 to discuss what your property needs." },
    { q: "Is emergency service available for businesses?", a: "Yes. Emergency plumbing is available 24/7. Call (817) 751-7374 to describe the problem." },
    { q: "How do I get a quote for a commercial job?", a: "Call and describe the property and the problem. The price depends on the building and the work involved." },
  ],
  related: [],
  ctaLabel: "Request Commercial Plumbing Service",
};

export const commercialPages: ServicePage[] = [
  {
    slug: "restaurant-grease-interceptors",
    group: "Commercial",
    navLabel: "Restaurant Grease Interceptors",
    title: "Restaurant Grease Interceptors in Keller, TX",
    metaDescription:
      "Grease interceptor service, repair and installation for Keller, TX restaurants. Keep kitchen drains flowing and avoid backups and compliance headaches.",
    h1: "Restaurant Grease Interceptors in Keller, TX",
    intro:
      "A neglected grease interceptor is one of the fastest ways to shut down a kitchen. We help restaurants keep their interceptors and kitchen drains working.",
    body: [
      {
        type: "p",
        text: "Every commercial kitchen sends fats, oils and grease down the drain. A grease interceptor, or grease trap, catches that material before it reaches the sewer. When it is maintained, you hardly notice it. When it is ignored, it becomes the source of slow drains, foul odors, sewage backups in the kitchen and violations from the utility or the health department.",
      },
      { type: "h2", text: "Signs of Trouble" },
      {
        type: "list",
        items: [
          "Slow-draining floor drains, prep sinks or dish pit sinks",
          "Foul odors near the kitchen drains or the interceptor lid",
          "Grease visible on the surface or backing up into fixtures",
          "Backups that return soon after a line is cleared",
          "A notice or inspection finding related to grease",
        ],
      },
      { type: "h2", text: "What We Do" },
      {
        type: "p",
        text: "We assess the interceptor and the lines serving it, and we recommend what the system needs. Depending on the situation, that can include [grease trap cleaning](/services/grease-trap-cleaning/), repair of baffles, lids and inlet or outlet connections, [hydro jetting](/services/hydro-jetting/) of the kitchen lines to clear built-up grease and, where the existing equipment is undersized or failing, replacement or installation of a new interceptor. A [sewer camera inspection](/services/sewer-camera-inspection/) can confirm what is happening in the line beyond the interceptor.",
      },
      { type: "h2", text: "Keeping Up With Requirements" },
      {
        type: "p",
        text: "Cities and utilities set their own rules for grease interceptor sizing, cleaning frequency and recordkeeping, and the requirements differ from one municipality to another. Check with your city or utility about what applies to your location, and keep your service records. We can help you understand what your system needs on the plumbing side and work with you on a cleaning and inspection routine.",
      },
      {
        type: "p",
        text: "Prevention is the cheapest fix. Train staff to scrape plates before washing, keep fryer oil out of the drains and avoid running hot water to flush grease away, since it only moves the problem down the line. For a broader view of commercial work, see [commercial plumbing](/commercial-plumbing/). If you need help now, call **(817) 751-7374**.",
      },
    ],
    faqs: [
      {
        q: "What is the difference between a grease trap and a grease interceptor?",
        a: "The terms are often used interchangeably. In general, a grease trap is a smaller unit installed inside, while an interceptor usually refers to a larger, often underground, unit. Both separate grease from wastewater.",
      },
      {
        q: "How often should a grease interceptor be cleaned?",
        a: "It depends on the size of the unit, the volume of your kitchen and local rules. Check your city or utility's requirements, and base the schedule on how quickly your interceptor fills.",
      },
      {
        q: "Can grease problems cause sewer backups?",
        a: "Yes. Grease that passes the interceptor or accumulates in the kitchen lines can clog pipes and cause backups.",
      },
      {
        q: "Do you install new interceptors?",
        a: "We can discuss installation and replacement where your existing system is failing or undersized.",
      },
    ],
    related: [
      "/services/grease-trap-cleaning/",
      "/services/hydro-jetting/",
      "/services/sewer-camera-inspection/",
      "/commercial-plumbing/",
    ],
    ctaLabel: "Kitchen Drains Backing Up?",
  },

  {
    slug: "property-management-hoa",
    group: "Commercial",
    navLabel: "Property Management & HOA Plumbing",
    locked: true,
    title: "Property Management & HOA Plumbing in Keller",
    metaDescription:
      "Need plumbing for a managed property or HOA in Keller, TX? James's Plumbing provides commercial plumbing services. Call (817) 751-7374.",
    h1: "Property Management and HOA Plumbing in Keller, TX",
    intro:
      "James's Plumbing provides commercial plumbing services in Keller, TX, and nearby North Texas cities for property managers, homeowners associations and managed properties. For a common-area restroom, a shared drain line, a water heater or recurring maintenance, call (817) 751-7374.",
    body: [
      { type: "p", text: "Property managers and HOA boards often coordinate plumbing work across shared systems, common areas and individual properties, with residents, budgets and approvals to consider." },
      { type: "h2", text: "Common Plumbing Needs for Managed Properties" },
      {
        type: "list",
        items: [
          "Common-area restroom repairs and fixture replacement",
          "Commercial [backflow testing](/services/backflow-testing/)",
          "Water heater service and [replacement](/services/water-heater-replacement/)",
          "[Drain cleaning](/services/drain-cleaning/) for recurring drainage problems",
          "[Hydro jetting](/services/hydro-jetting/) for suitable drain and sewer lines",
          "[Sewer camera inspections](/services/sewer-camera-inspection/) and [sewer line repairs](/services/sewer-line-repair/)",
          "[Commercial water softener](/commercial-plumbing/commercial-water-softeners/) installation, repair, replacement and maintenance",
          "[Yard drainage](/services/yard-drainage/) problems on common grounds",
          "Clubhouse and [pool plumbing](/services/pool-spa-plumbing/)",
          "Repairs during rental turnovers, see [landlord and rental plumbing](/services/landlord-rental-plumbing/)",
        ],
      },
      { type: "p", text: "The right service depends on the property, the affected plumbing system and the condition of the equipment." },
      { type: "h2", text: "Communication and Work Documentation" },
      { type: "p", text: "When plumbing work affects shared spaces, residents or property budgets, management needs clear information. Knowing the reported problem, the affected area and the work performed helps you update residents and plan future maintenance. Ask what documentation is available for the work and what follow-up is recommended." },
      { type: "h2", text: "Planning Ahead With Commercial Plumbing Maintenance" },
      { type: "p", text: "Planned maintenance can help you find developing problems before they cause larger disruptions. Depending on the property, this may include backflow testing, drain and sewer maintenance, water heater service and attention to recurring problems. James's Plumbing offers commercial [maintenance plans](/services/maintenance-plans/)." },
      { type: "h2", text: "How to Request Plumbing Service for a Managed Property" },
      { type: "p", text: "Before calling, have this information ready:" },
      {
        type: "list",
        ordered: true,
        items: [
          "The property address and affected building or common area",
          "What is wrong and when it started",
          "Any affected units, shared systems or fixtures",
          "Access requirements and shutoff locations, if known",
          "Any approval or documentation requirements",
        ],
      },
      { type: "p", text: "Call **(817) 751-7374** or visit our [contact page](/contact/). For a problem that can't wait, see [emergency plumbing](/services/emergency-plumber/). For individual units and shared building lines, see [apartment and multifamily plumbing](/commercial-plumbing/apartments-multifamily/)." },
    ],
    faqs: [
      {
        q: "Do you provide plumbing services for HOA communities?",
        a: "Yes. James's Plumbing provides commercial plumbing services for property managers and HOA communities in Keller, TX, including common-area plumbing, backflow testing, drain and sewer service, water heaters and commercial water softeners.",
      },
      {
        q: "Can you provide estimates for HOA board approval?",
        a: "Call (817) 751-7374 to discuss the property and ask what estimate and documentation options are available for your approval process.",
      },
      {
        q: "Do you provide backflow testing for managed properties?",
        a: "Yes. Commercial backflow testing is one of our services. Contact us to discuss the assembly and testing requirements at your property.",
      },
      {
        q: "Can you help plan plumbing maintenance for a managed property?",
        a: "Yes. James's Plumbing offers commercial plumbing maintenance plans. Contact us to discuss your property's plumbing systems and maintenance needs.",
      },
      {
        q: "Do you work with apartment communities and multifamily properties?",
        a: "Yes. See our apartment and multifamily plumbing page for problems in individual units, shared systems and common areas.",
      },
    ],
    related: [
      "/commercial-plumbing/",
      "/commercial-plumbing/apartments-multifamily/",
      "/services/backflow-testing/",
      "/services/maintenance-plans/",
      "/services/landlord-rental-plumbing/",
    ],
    ctaLabel: "Managing a Property in Keller?",
  },

  {
    slug: "apartments-multifamily",
    group: "Commercial",
    navLabel: "Apartment & Multifamily Plumbing",
    locked: true,
    title: "Apartment & Multifamily Plumbing Contractor, Keller TX",
    metaDescription:
      "Need apartment plumbing in Keller, TX? James's Plumbing serves apartment communities and multifamily properties. Call (817) 751-7374.",
    h1: "Apartment and Multifamily Plumbing in Keller, TX",
    intro:
      "James's Plumbing provides apartment and multifamily plumbing services in Keller, TX, and nearby North Texas cities, for problems in individual units, shared systems and common areas. Call (817) 751-7374.",
    body: [
      { type: "p", text: "In a multifamily building, one plumbing problem can affect several units. Shared drain lines, central equipment and occupied homes make the work different from a single house." },
      { type: "h2", text: "Apartment Plumbing Problems We Handle" },
      { type: "table", head: ["What you notice", "What may be involved"], rows: [
        ["Clogs that keep coming back", "A blockage or buildup in one unit's line or a shared line"],
        ["Water showing in a unit below", "A fixture, supply line, drain line or connection"],
        ["No hot water", "An individual or shared water heater"],
        ["Sewage backing up downstairs", "A blockage in a branch, shared or sewer line"],
        ["Dripping faucets or running toilets", "A worn fixture part or connection"],
      ] },
      { type: "h2", text: "Units, Shared Systems and Common Areas" },
      { type: "p", text: "**Individual units** can have toilet, faucet, shower, supply line or drain problems that need access to that apartment." },
      { type: "p", text: "**Shared systems** serve several units, so one drain or water line problem may need coordination with property management." },
      { type: "p", text: "**Common areas** such as shared restrooms and laundry rooms need working fixtures and drainage." },
      { type: "h2", text: "Services for Apartment Properties" },
      { type: "list", items: [
        "Toilet, faucet, sink and shower repairs, including unit turns",
        "Commercial water heater service",
        "[Hydro jetting](/services/hydro-jetting/) for buildup in drain lines",
        "[Sewer camera inspection](/services/sewer-camera-inspection/) and [sewer line repair](/services/sewer-line-repair/)",
        "[Backflow testing](/services/backflow-testing/)",
        "[Commercial water softeners](/commercial-plumbing/commercial-water-softeners/) for hard water scale",
        "[Plumbing maintenance plans](/services/maintenance-plans/)",
      ] },
      { type: "h2", text: "Apartment Plumbing Maintenance" },
      { type: "p", text: "Fixtures, water heaters and drains in apartment buildings get heavy use. James's Plumbing offers [plumbing maintenance plans](/services/maintenance-plans/) for commercial properties. Tell us about recurring problems and equipment concerns at your community." },
      { type: "h2", text: "Working Around Residents" },
      { type: "p", text: "Water shutoffs and unit entry need to be coordinated with management and residents. Tell us your access rules and the hours that work best." },
      { type: "h2", text: "What to Tell Us When You Call" },
      { type: "list", ordered: true, items: [
        "**Property.** Address and number of buildings involved.",
        "**Units.** Which units or shared areas are affected.",
        "**Problem.** What residents or staff have noticed, and since when.",
        "**Access.** Who can let us in and where the shutoffs are, if you know.",
      ] },
      { type: "p", text: "Regular appointments are Monday to Friday, 8 a.m. to 5 p.m. [Emergency plumbing](/services/emergency-plumber/) is available 24/7. Call **(817) 751-7374**." },
    ],
    faqs: [
      { q: "Do you work with apartment communities in Keller?", a: "Yes. James's Plumbing serves apartment and multifamily properties in Keller and nearby North Texas cities." },
      { q: "Can you work on multiple units in one visit?", a: "It depends on the work and access. Tell us what you need when you call." },
      { q: "Do you handle sewer backups in multifamily buildings?", a: "Yes. James's Plumbing provides hydro jetting and sewer camera inspections. The right approach depends on the condition and location of the blockage." },
      { q: "Can you do plumbing for unit turns?", a: "Yes. Toilet, faucet, sink and shower work is part of what we do." },
      { q: "Do you provide plumbing maintenance for apartment communities?", a: "Yes. James's Plumbing offers plumbing maintenance plans for commercial properties. Call (817) 751-7374 to discuss your community." },
      { q: "Is emergency service available?", a: "Yes. Emergency plumbing is available 24/7. Call (817) 751-7374." },
    ],
    related: [
      "/commercial-plumbing/",
      "/commercial-plumbing/property-management-hoa/",
      "/services/hydro-jetting/",
      "/services/sewer-camera-inspection/",
      "/commercial-plumbing/commercial-water-softeners/",
    ],
    ctaLabel: "Plumbing Problem in Your Building?",
  },

  {
    slug: "medical-dental-offices",
    group: "Commercial",
    navLabel: "Medical & Dental Office Plumbing",
    title: "Medical & Dental Office Plumbing in Keller, TX",
    metaDescription:
      "Plumbing for medical and dental offices in Keller, TX: restrooms, sinks, water heaters, drains and water quality. Minimal disruption to your schedule.",
    h1: "Medical and Dental Office Plumbing in Keller, TX",
    intro:
      "Clinics and dental offices depend on reliable water and drains. We handle plumbing with attention to patient areas and your appointment schedule.",
    body: [
      {
        type: "p",
        text: "In a medical or dental office, a plumbing problem is more than a repair. Hand sinks, restrooms, treatment rooms and sterilization areas all depend on dependable water and drains, and patients notice when something is off. Downtime means rescheduled appointments, so it helps to have a plumber who plans around your practice.",
      },
      { type: "h2", text: "Plumbing Needs in Healthcare Offices" },
      {
        type: "list",
        items: [
          "Hand sink and treatment room sink repair or replacement",
          "Restroom fixtures, including ADA-accessible fixtures (see [ADA accessible bathroom plumbing](/services/ada-accessible-bathroom/))",
          "Water heater repair and replacement so hot water is available when needed",
          "Drain cleaning and slow-drain troubleshooting",
          "Tenant improvement and buildout plumbing for new or reconfigured suites",
          "Leak detection and repair in occupied suites",
          "Backflow assemblies and testing where applicable (see [backflow testing](/services/backflow-testing/))",
        ],
      },
      { type: "h2", text: "Water Quality in Clinical Settings" },
      {
        type: "p",
        text: "Hard water causes scale on fixtures and inside equipment such as water heaters and dishwashers, and it can shorten the life of plumbing components. Offices also sometimes have specific water requirements for particular equipment. We can look at softening and filtration for the building's supply, see [commercial water softeners](/commercial-plumbing/commercial-water-softeners/) and [whole-house water filtration](/services/whole-house-water-filtration/). If your equipment has manufacturer water requirements, bring them to the conversation so the plumbing can be designed to meet them.",
      },
      { type: "h2", text: "Scheduling Around Patients" },
      {
        type: "p",
        text: "When possible, we schedule work around your appointments, and we can discuss early, late or off-hours scheduling for jobs that need a shutoff. Tell us which rooms are critical and when the office is occupied. We keep work areas clean and protect finished surfaces. Compliance with healthcare facility standards is the responsibility of the practice, so tell us about any requirements that apply so we can plan accordingly.",
      },
      {
        type: "p",
        text: "For ongoing support, a [maintenance plan](/services/maintenance-plans/) can reduce surprises. See our overview of [commercial plumbing](/commercial-plumbing/) or call **(817) 751-7374** to discuss your office.",
      },
    ],
    faqs: [
      {
        q: "Can you work outside of patient hours?",
        a: "We can discuss scheduling that fits your practice. Let us know your constraints when you call.",
      },
      {
        q: "Do you handle ADA-accessible restroom plumbing?",
        a: "Yes. See our ADA accessible bathroom page for how we approach accessible fixtures and layouts.",
      },
      {
        q: "Can you help with a suite buildout?",
        a: "Yes. We can handle plumbing for tenant improvements, including sinks, restrooms and water supply to equipment.",
      },
      {
        q: "Can you install water treatment for dental equipment?",
        a: "We can look at water softening and filtration for the building. For equipment with specific water requirements, share the manufacturer's specifications with us.",
      },
    ],
    related: [
      "/commercial-plumbing/",
      "/services/ada-accessible-bathroom/",
      "/commercial-plumbing/commercial-water-softeners/",
      "/services/water-heater-repair/",
    ],
    ctaLabel: "Plumbing Help for Your Practice?",
  },

  {
    slug: "commercial-water-softeners",
    group: "Commercial",
    navLabel: "Commercial Water Softeners",
    locked: true,
    title: "Commercial Water Softeners in Keller, TX",
    metaDescription:
      "Need commercial water softener service in Keller, TX? James's Plumbing provides installation, replacement, repair and maintenance. Call (817) 751-7374.",
    h1: "Commercial Water Softeners in Keller, TX",
    intro:
      "James's Plumbing provides commercial water softener service in Keller, TX: installation, replacement, repair and maintenance for business properties. Call (817) 751-7374.",
    body: [
      { type: "h2", text: "How Hard Water Affects Commercial Properties" },
      { type: "p", text: "Hard water can leave mineral scale in water heaters, dishwashers, ice machines, coffee equipment and laundry systems. Scale can reduce efficiency and add to maintenance. A commercial softener reduces the hardness minerals and can help limit that buildup." },
      { type: "h2", text: "Businesses That May Benefit From Commercial Water Softening" },
      { type: "table", head: ["Property", "Equipment often affected"], rows: [
        ["Restaurants and cafes", "Dishwashers, water heaters, ice and coffee equipment"],
        ["Apartments and multifamily", "Central water heaters and shared plumbing"],
        ["Medical and dental offices", "Water heaters, fixtures and equipment that calls for softened water"],
        ["Salons and spas", "Water heaters, wash stations and fixtures"],
        ["Offices, retail and hospitality", "Water heaters, restrooms and fixtures"],
      ] },
      { type: "p", text: "For specialized equipment, follow the manufacturer's water quality requirements. A softener reduces hardness only. It does not make water sterile. See [apartment plumbing](/commercial-plumbing/apartments-multifamily/) and [medical office plumbing](/commercial-plumbing/medical-dental-offices/)." },
      { type: "h2", text: "How Commercial Softener Systems Work" },
      { type: "p", text: "Water passes through resin that exchanges hardness minerals for sodium or potassium. The system then regenerates the resin with salt brine. Commercial systems are chosen for higher flow and daily demand, so they may use larger tanks and valves." },
      { type: "p", text: "Some use two tanks that alternate between service and regeneration. This can help keep softened water available while one tank regenerates. Whether it suits a building depends on demand and the equipment." },
      { type: "h2", text: "Choosing the Right System" },
      { type: "list", items: [
        "**Water hardness** of the incoming supply",
        "**Daily water use** of the business",
        "**Peak flow**, when many fixtures and machines run at once",
        "**Equipment** that needs softened water",
        "**Space** for tanks and salt storage",
        "**Drain and plumbing** connections for regeneration",
      ] },
      { type: "h2", text: "Commercial Water Softener Installation" },
      { type: "list", ordered: true, items: [
        "**Discussing your building.** We review your water use, equipment and the problems you have noticed.",
        "**Checking the site.** We consider space, plumbing connections, drainage and installation requirements.",
        "**Selecting the system.** Capacity and layout should match the building's water demand.",
        "**Installation and checks.** We connect the system and check for leaks and proper operation.",
      ] },
      { type: "p", text: "We review which lines or equipment should receive untreated water, based on your layout. If the job needs a plumbing permit, we apply for it." },
      { type: "h2", text: "Commercial Water Softener Replacement" },
      { type: "p", text: "Replacement may make more sense than another repair when the system is too small for current demand, breaks down repeatedly, has a damaged tank or needs parts that are hard to get. We look at the current setup and your water use before suggesting a new system." },
      { type: "h2", text: "Commercial Water Softener Repair" },
      { type: "p", text: "A commercial softener may need inspection when you notice changes like these:" },
      { type: "list", items: [
        "Scale or hard water returning",
        "Unexpected changes in salt use",
        "Water around the unit or too much water in the brine tank",
        "Constant running to the drain",
        "An error code on the control valve or an unexpected change in water pressure",
      ] },
      { type: "h2", text: "Commercial Water Softener Maintenance" },
      { type: "p", text: "Commercial softeners need periodic maintenance to keep working reliably. Needs depend on the system design, water conditions, daily use and the manufacturer's recommendations. James's Plumbing provides commercial water softener maintenance in Keller, TX." },
      { type: "h2", text: "Keller Water Information" },
      { type: "p", text: "The City of Keller publishes water quality reports about its public supply. Hardness at your building should still be tested." },
      { type: "citation", text: "Read the", url: "https://cityofkeller.com/services/public-works/environmental-services/water-quality-reports", source: "City of Keller water quality reports" },
      { type: "p", text: "James's Plumbing is based in Keller and serves nearby North Texas cities. Call to confirm commercial water softener service at your property." },
      { type: "p", text: "For other business services see [commercial plumbing](/commercial-plumbing/). For a home, see [water softener installation](/services/water-softener-installation/), [repair](/services/water-softener-repair/) or [replacement](/services/water-softener-replacement/)." },
    ],
    faqs: [
      { q: "Do you repair and maintain existing commercial softeners?", a: "Yes. James's Plumbing installs, replaces, repairs and maintains commercial water softeners in Keller, TX." },
      { q: "What size commercial softener do I need?", a: "It depends on water hardness, daily water use and peak flow. Call to talk through your building." },
      { q: "How is a commercial softener different from a home softener?", a: "It is chosen for the building's water demand, peak flow and equipment. It may use larger tanks or more than one tank." },
      { q: "Does every business need a water softener?", a: "No. It depends on water hardness, water use and the equipment connected to the supply." },
      { q: "Can we keep water running during regeneration?", a: "Some systems use two tanks that alternate between service and regeneration. This can help keep softened water available, depending on your water demand and the system." },
      { q: "How much does a commercial system cost?", a: "Cost depends on the size and type of system and on the site. Call (817) 751-7374 to discuss your property." },
    ],
    related: [
      "/commercial-plumbing/",
      "/services/water-softener-installation/",
      "/services/water-softener-repair/",
      "/services/water-softener-replacement/",
    ],
    ctaLabel: "Request Commercial Water Softener Service",
  },
];

export const softenerPages: ServicePage[] = [...softenerPages_RAW.map((p) => approved[p.slug] ?? p)];