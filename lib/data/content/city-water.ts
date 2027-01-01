import type { ContentBlock } from "@/lib/types";

// Where each city's tap water comes from, taken from the cities' and suppliers' own published pages (checked January 1, 2027).
// Hardness figures are only given where an official report was read. Flower Mound has no figure for that reason.
// Reports come out every summer: update the figures and the page date in lib/data/updated.ts together.
const FW_REPORT = "https://www.fortworthtexas.gov/files/assets/public/v/1/water/documents/drinking-water/wqr/2025-wqr_web.pdf";
const fwCite: ContentBlock = { type: "citation", text: "Hardness figures from the", url: FW_REPORT, source: "City of Fort Worth 2025 Water Quality Report" };
const h = (text: string): ContentBlock => ({ type: "h2", text, id: "local-water" });
const p = (text: string): ContentBlock => ({ type: "p", text });
const cite = (text: string, url: string, source: string): ContentBlock => ({ type: "citation", text, url, source });

export const cityWater: Record<string, ContentBlock[]> = {
  "southlake-tx": [
    h("How hard is the water in Southlake?"),
    p("Southlake buys treated drinking water from the City of Fort Worth. The Southlake report covering 2025 lists total hardness of **108 to 150 ppm, or 6 to 9 grains per gallon**. On the U.S. Geological Survey scale that runs from moderately hard to hard."),
    p("In a big house, the amount of water used matters as much as the hardness. Six people using about 75 gallons each a day at 9 grains would put roughly 4,050 grains a day through a softener, against 2,700 for a family of four."),
    cite("Source:", "https://cityofsouthlake.com/DocumentCenter/View/47031/FY2026-Water-Quality-Report-Web?bidId=", "City of Southlake Water Quality Report, 2025 data"),
  ],
  "colleyville-tx": [
    h("Where does Colleyville's water come from?"),
    p("Colleyville is not on the same supply as Keller. The city buys treated water from the Tarrant County Water Supply Project, a plant run by the Trinity River Authority that also serves Bedford and Euless. Keller and Southlake buy from Fort Worth instead."),
    p("We did not find a hardness figure on the city's public web page. Bedford's 2025 report, which covers water from the same plant, lists one sample at 110 ppm, or about 6.4 grains per gallon. Treat that as a guide only and test at your own tap before sizing a softener."),
    cite("Supplier details from the", "https://www.colleyville.com/government/departments-m-z/public-works/water-and-wastewater", "City of Colleyville water and wastewater page"),
    cite("Sample result from the", "https://bedfordtx.gov/DocumentCenter/View/10647/2025-Bedford-Water-Quality-Report?bidId=", "City of Bedford 2025 Water Quality Report"),
  ],
  "roanoke-tx": [
    h("What is in Roanoke's water supply?"),
    p("Roanoke's published reports say the city buys surface water from Fort Worth, drawn from Eagle Mountain Lake. Fort Worth's 2025 report lists total hardness of **6 to 9 grains per gallon (108 to 150 ppm)**."),
    p("For a restaurant, that range is enough to leave scale where water is heated or evaporates, such as dish machines, steamers and coffee equipment. Check the water requirements in each equipment manual against a test taken at the building."),
    cite("Supplier details from the", "https://www.roanoketexas.gov/DocumentCenter/View/5839/2022-Annual-Water-Quality-Report", "City of Roanoke 2022 Drinking Water Quality Report"),
    fwCite,
  ],
  "westlake-tx": [
    h("How hard is Westlake's water?"),
    p("The Town of Westlake buys its water wholesale from Fort Worth. Westlake's own 2025 report lists total hardness of **108 to 150 ppm, or 6 to 9 grains per gallon**."),
    p("On a large property, work out which lines actually need soft water. Softening the house while leaving irrigation, pool fill and hose bibs on untreated water keeps the equipment smaller and uses less salt."),
    cite("Source:", "https://www.westlake-tx.org/947/Water-Quality-Reports", "Town of Westlake water quality reports"),
  ],
  "watauga-tx": [
    h("Where does Watauga get its water?"),
    p("Watauga's water changes hands before it reaches your tap. The city buys it from North Richland Hills, which in turn gets its supply from Fort Worth and the Trinity River Authority. Watauga's 2025 report lists the Fort Worth supply at **6 to 9 grains per gallon (108 to 150 ppm)**."),
    p("That is useful when pressure drops in an older house. Moderately hard water can leave scale in aerators and shower heads, which are cheap to clean or replace. If flow is still weak after that, the pipe itself becomes the more likely suspect."),
    cite("Source:", "https://www.cowtx.org/ArchiveCenter/ViewFile/Item/2033", "City of Watauga 2025 Drinking Water Quality Report"),
  ],
  "haslet-tx": [
    h("City water in Haslet: a mix of lake and well"),
    p("Haslet's 2023 water report describes two kinds of supply. The city buys treated lake water from Fort Worth, and it also runs two wells of its own, one in the Trinity aquifer and one in the Paluxy aquifer. Fort Worth's 2025 report lists its water at **6 to 9 grains per gallon**, but well water can differ."),
    p("So a neighbor's result, or a Fort Worth figure, may not match your house. That matters even more on a private well, which no city report covers. Test for hardness and iron before choosing equipment."),
    cite("Supplier details from the", "https://www.haslet.org/DocumentCenter/View/5167/2023-Annual-Drinking-Water-Quality-Report-CCR", "City of Haslet 2023 Consumer Confidence Report"),
    fwCite,
  ],
  "saginaw-tx": [
    h("Where does Saginaw's water come from?"),
    p("Saginaw does not produce its own water. The city buys it, already treated, from Fort Worth. Fort Worth's 2025 report lists total hardness of **6 to 9 grains per gallon (108 to 150 ppm)**."),
    p("If you have inherited an old softener, look at the hardness number programmed into its control. A setting far above your tested hardness makes the unit regenerate more often than it needs to, which wastes salt and water."),
    cite("Supplier details from the", "https://www.saginawtx.org/departments/public_works/water_and_wastewater/water_division.php", "City of Saginaw Water Division"),
    fwCite,
  ],
  "trophy-club-tx": [
    h("Trophy Club's water is a blend"),
    p("Water here comes from Trophy Club Municipal Utility District No. 1, not the town itself. The district says it buys roughly 80% of its water from Fort Worth and blends it with water from four wells of its own: three in the Paluxy aquifer and one in the Trinity."),
    p("Fort Worth's share was listed at **6 to 9 grains per gallon** in 2025. Because the rest comes from wells, test at your own tap before programming a softener, and check again if scale or soap behavior changes."),
    cite("Supplier details from", "https://www.tcmud.org/water-service", "Trophy Club Municipal Utility District No. 1"),
    fwCite,
  ],
  "north-richland-hills-tx": [
    h("Two suppliers serve North Richland Hills"),
    p("North Richland Hills buys water from both Fort Worth and the Trinity River Authority. Fort Worth draws on several lakes, including Eagle Mountain and Lake Worth, while the Trinity River Authority treats water from Lake Arlington. The city says it can also use wells but seldom needs to."),
    p("The city's 2025 report lists hardness of **6 to 9 grains per gallon**. In a townhome where space is tight, a small household at that level may only need a compact softener. Two people using about 75 gallons each a day at 9 grains comes to roughly 1,350 grains a day."),
    cite("Supplier details from the", "https://www.nrhtx.com/FAQ.aspx?QID=421", "City of North Richland Hills"),
    cite("Hardness figure from the", "https://nrhtx.com/DocumentCenter/View/22354/2025-Water-Quality-Report?bidId=", "North Richland Hills 2025 Water Quality Report"),
  ],
  "haltom-city-tx": [
    h("How hard is the water in Haltom City?"),
    p("Haltom City is supplied through Fort Worth's system. The city's June 2026 report, based on 2025 data, lists total hardness of **108 to 150 ppm, or 6 to 9 grains per gallon**."),
    p("If your water looks brown or rusty, hardness is not the reason. Hardness minerals leave white or chalky deposits. Rust color points to iron, often from old galvanized pipe, and a softener is not the fix for a corroded line."),
    cite("Source:", "https://www.haltomcitytx.com/DocumentCenter/View/2068/Haltom-City-Water-Quality-Report-2026---2025-Data-PDF", "Haltom City Water Quality Report, June 2026"),
  ],
  "fort-worth-alliance-tx": [
    h("How hard is the water around Alliance?"),
    p("Homes here that are on Fort Worth city water are covered by Fort Worth's own report. For 2025 it lists total hardness of **108 to 150 ppm, or 6 to 9 grains per gallon**, along with a pH of 7.8 to 8.5. Some addresses near Alliance belong to another city or water provider, so check the name on your water bill."),
    p("For a new tankless heater, compare that range with the hardness limit in the owner's manual. Many manuals state one, and they may also set how often the unit should be descaled."),
    fwCite,
  ],
  "grapevine-tx": [
    h("Grapevine has its own lake supply"),
    p("Grapevine treats water from Lake Grapevine at its own plant and also buys water from the Trinity River Authority, which draws from Lake Arlington. Keller, by contrast, buys from Fort Worth."),
    p("The city's 2024 report lists total hardness at **117 ppm (about 6.8 grains per gallon) for Grapevine's own water and 135 ppm (about 7.9 grains) for the Trinity River Authority water**. Those sit either side of the line between moderately hard and hard. For ice machines and coffee equipment, a test at the building is a better basis for choosing a filter or softener than a citywide figure."),
    cite("Source:", "https://www.grapevinetexas.gov/528/Water-Quality-Report", "City of Grapevine 2024 Annual Drinking Water Quality Report"),
  ],
  "flower-mound-tx": [
    h("Flower Mound's water is not Keller's water"),
    p("Flower Mound buys from two wholesale suppliers: the Upper Trinity Regional Water District and Dallas Water Utilities. Most of our other service cities use water from Fort Worth or the Trinity River Authority, so hardness figures for Keller should not be used for a Flower Mound home."),
    p("We have not been able to confirm a current hardness number for the town, so we do not give one here. The town's annual report and a test at your tap are the places to get it."),
    cite("Supplier details from the", "https://www.flowermound.gov/2594/Drinking-Water-Quality", "Town of Flower Mound drinking water quality page"),
  ],
  "hurst-tx": [
    h("Where does Hurst's water come from?"),
    p("Hurst says 95% to 98% of its tap water is typically bought from Fort Worth, and the rest is well water used to help meet peak demand. Fort Worth's 2025 report lists hardness of **6 to 9 grains per gallon (108 to 150 ppm)**."),
    p("The city has also told residents that the look, taste or smell of the water can change when its wells supply more. If you notice a change like that, check for city notices before assuming your plumbing is at fault."),
    cite("Supplier details from the", "https://www.hursttx.gov/about-us/departments/public-works/frequently-asked-questions", "City of Hurst Public Works"),
    fwCite,
  ],
  "bedford-tx": [
    h("How hard is the water in Bedford?"),
    p("Bedford buys Lake Arlington water treated by the Trinity River Authority and adds groundwater from two Trinity aquifer wells. In 2025 the city bought about 2.67 billion gallons and pumped about 88 million from its wells, which makes well water roughly 3% of the total."),
    p("The city's 2025 report lists total hardness at **110 ppm, or about 6.4 grains per gallon**, from one sample taken on February 27, 2025. That is moderately hard. It is enough to leave spots and some scale, but not every home at this level needs a softener."),
    cite("Source:", "https://bedfordtx.gov/DocumentCenter/View/10647/2025-Bedford-Water-Quality-Report?bidId=", "City of Bedford 2025 Water Quality Report"),
  ],
};
