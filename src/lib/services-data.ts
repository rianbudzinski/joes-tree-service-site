import treeRemovalImg from "@/assets/hero-tree-removal.jpg";
import landClearingImg from "@/assets/hero-land-clearing.jpg";
import treeTrimmingImg from "@/assets/hero-tree-trimming.jpg";
import stormCleanupImg from "@/assets/hero-storm-cleanup.jpg";
import brushClearingImg from "@/assets/hero-brush-clearing.jpg";
import emergencyImg from "@/assets/hero-emergency.jpg";
import lawnImg from "@/assets/hero-lawn.jpg";
import crewImg from "@/assets/crew.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import type { ImageSource } from "@/lib/images";
import { SERVICE_BODY_IMAGES, SERVICE_HERO_IMAGES } from "@/lib/site-images";
import type { ServiceSlug } from "./site";
import type { FaqItem } from "@/components/site/Faq";

export interface ServiceData {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  hero: ImageSource;
  /** In-content photo — distinct from hero when possible */
  body: ImageSource;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  bullets: string[];
  sections: { heading: string; body: string }[];
  whatWeDo: string[];
  faqs: FaqItem[];
}

export const SERVICES: Record<ServiceSlug, ServiceData> = {
  "tree-removal": {
    slug: "tree-removal",
    name: "Tree Removal in Central Florida",
    shortName: "Tree Removal",
    hero: treeRemovalImg,
    body: gallery2,
    tagline: "Safe, professional removal of hazardous and unwanted trees across Highlands County.",
    metaTitle: "Tree Removal Avon Park FL | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Licensed and insured tree removal in Avon Park, Sebring, Lake Placid and all of Central Florida. Free estimates, fast response. Call 863-273-5509.",
    intro:
      "3 Angels Lawn & Tree Care provides safe, professional tree removal across Avon Park, Sebring, Lake Placid, and the rest of Highlands County. Whether you have a dead oak threatening your home, a leaning pine after a Florida storm, or a row of overgrown trees you simply want gone, our crew has the equipment and experience to take it down cleanly — and clean up after.",
    bullets: ["Licensed & insured", "Bucket truck & climbers", "Same-week service", "Free written estimates"],
    sections: [
      {
        heading: "Why Central Florida Property Owners Choose Us for Tree Removal",
        body:
          "Florida is hard on trees. Hurricane winds, lightning strikes, root rot, and decades of growth in sandy soil all leave Avon Park and Highlands County homeowners with trees that need to come down. We've removed everything from massive live oaks draped in Spanish moss to pine clusters on rural acreage. Every removal starts with an honest, on-site evaluation: we walk the property with you, point out hazards, talk through access, and give you a fair written quote — no high-pressure sales, no surprise add-ons.",
      },
      {
        heading: "Hazardous, Storm-Damaged & Dead Tree Removal",
        body:
          "Dead or dying trees in Florida become hazards fast. We safely remove leaners over houses, split trunks, hurricane-damaged oaks, and trees encroaching on power lines or fences. Our crew uses proper rigging, bucket trucks, and climbers so the tree comes down in pieces — not on your roof. We're fully insured, so you're protected from the moment we pull onto your driveway.",
      },
      {
        heading: "Stump Removal & Full Cleanup Included",
        body:
          "A real tree removal job ends with a clean property — not a stump and a pile of limbs. We offer stump grinding as part of the job, haul every limb off-site with our dump trailers, and rake the work area before we leave. When we drive off, your yard looks better than when we showed up.",
      },
    ],
    whatWeDo: [
      "Large oak and pine removal",
      "Hazardous and leaning trees",
      "Storm-damaged tree removal",
      "Tree removal near homes and fences",
      "Stump grinding",
      "Lot and acreage clearing",
    ],
    faqs: [
      {
        q: "How much does tree removal cost in Avon Park, FL?",
        a: "Most residential tree removals in Highlands County run between $400 and $2,500 depending on size, location, access, and whether stump grinding is included. We give every customer a free, written estimate before any work starts — no obligation.",
      },
      {
        q: "Are you licensed and insured?",
        a: "Yes. 3 Angels Lawn & Tree Care carries full liability and workers' compensation insurance. We can email a current certificate of insurance before the job if you'd like.",
      },
      {
        q: "Do you remove the stump too?",
        a: "We offer stump grinding as an add-on to any removal. Grinding leaves a clean, mulch-filled hole that can be raked level and grassed over.",
      },
      {
        q: "How fast can you remove a tree after a storm?",
        a: "For emergency tree removal in Central Florida we do our best to respond same-day or next-day. Call us directly at 863-273-5509 if a tree is on a structure or blocking access.",
      },
    ],
  },
  "stump-grinding": {
    slug: "stump-grinding",
    name: "Stump Grinding in Central Florida",
    shortName: "Stump Grinding",
    hero: SERVICE_HERO_IMAGES.stumpGrinding,
    body: SERVICE_BODY_IMAGES.stumpGrinding,
    tagline: "Grind stumps below grade so you can mow, plant, or build without tripping hazards.",
    metaTitle: "Stump Grinding Avon Park FL | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Professional stump grinding in Avon Park, Sebring, Lake Placid and Central Florida. Residential and commercial. Free estimates. Call 863-273-5509.",
    intro:
      "Old stumps are more than an eyesore — they're tripping hazards, mower killers, and magnets for ants and termites in Florida soil. 3 Angels Lawn & Tree Care provides professional stump grinding across Avon Park, Sebring, Lake Placid, and all of Highlands County. Whether you had a tree removed years ago or need a fresh stump ground the same day as a removal, our grinder chews stumps down below grade so you can rake, seed, sod, or build.",
    bullets: ["Below-grade grinding", "Any stump size", "Same-day with removal", "Free estimates"],
    sections: [
      {
        heading: "Why Grind Stumps Instead of Leaving Them?",
        body:
          "In Central Florida, leftover stumps rot slowly in sandy soil and keep sprouting suckers from the root ball. They wreck mower decks, make yard work miserable, and take up space you could use for landscaping, a shed, or a driveway extension. Stump grinding is the fastest way to reclaim that ground — one visit, one machine, and the stump is gone.",
      },
      {
        heading: "Residential & Commercial Stump Grinding",
        body:
          "We grind single yard stumps after DIY removals, rows of pines cleared for a fence line, oak stumps in front yards, and commercial stumps on lots being prepped in Avon Park and Sebring. Our equipment fits through most gates when access is tight, and we protect driveways, irrigation, and nearby plants with proper setup.",
      },
      {
        heading: "Stump Grinding With Tree Removal — or Standalone",
        body:
          "Many customers bundle stump grinding with our tree removal so the job is finished in one trip. Already have a stump from an old job? We'll grind it standalone — you don't have to hire us for the original removal. We haul excess grindings when needed and leave a clean, level mulch bed you can rake out and grass over.",
      },
    ],
    whatWeDo: [
      "Single stump grinding",
      "Multiple stumps on one property",
      "Stump grinding after tree removal",
      "Oak, pine, and palm stump grinding",
      "Stump grinding for fence and shed pads",
      "Root chase and surface root grinding",
    ],
    faqs: [
      {
        q: "How much does stump grinding cost in Avon Park?",
        a: "Most residential stumps in Highlands County run $150–$400 depending on diameter, species, access, and how many stumps you have. Multi-stump and commercial jobs are priced on-site. We always provide a free estimate before work starts.",
      },
      {
        q: "How deep do you grind?",
        a: "We typically grind 6–12 inches below grade — enough to cover with soil and sod. If you're pouring concrete or need deeper grinding, tell us when you call and we'll plan accordingly.",
      },
      {
        q: "Can you grind a stump near my house or pool?",
        a: "Yes, with proper setup and technique. We work carefully around foundations, pools, septic lids, and irrigation — flag anything buried on your property before we arrive.",
      },
      {
        q: "Do you remove the wood chips?",
        a: "Grindings can stay on-site as mulch for filling the hole, or we can haul them off for an additional fee. Most homeowners keep some chips to level the area, then top with soil and sod.",
      },
    ],
  },
  "land-clearing": {
    slug: "land-clearing",
    name: "Land Clearing in Highlands County, FL",
    shortName: "Land Clearing",
    hero: landClearingImg,
    body: SERVICE_BODY_IMAGES.landClearing,
    tagline: "From small residential lots to large acreage tracts — we clear it all.",
    metaTitle: "Land Clearing Highlands County FL | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Professional land clearing in Avon Park, Sebring, Lake Placid and Central Florida. Lot clearing, brush removal, site prep. Free estimates. 863-273-5509.",
    intro:
      "If you've got Florida land you can't walk through, we'll clear it. 3 Angels Lawn & Tree Care handles land clearing across Highlands County, Polk County, and surrounding Central Florida — from quarter-acre residential lots being prepped for a new home to multi-acre pasture and ranch tracts choked with palmetto, scrub oak, and overgrown brush.",
    bullets: ["Small lots to large acreage", "Tractor & skid steer", "Hauling included", "Honest acreage pricing"],
    sections: [
      {
        heading: "Lot Clearing for New Construction in Central Florida",
        body:
          "Building in Avon Park, Sebring, or Lake Placid? We clear residential and commercial lots down to grade so your builder can stake out and start work. We remove trees, stumps, brush, palmettos, and old fencing, and we haul every bit of it off-site. Need site prep, fill, or grading touched up? Just ask — we work with local builders and excavators across Highlands County all the time.",
      },
      {
        heading: "Acreage, Pasture & Ranch Clearing",
        body:
          "Central Florida ranch property gets overgrown fast. We clear fence lines, reclaim pastures lost to scrub palms and brush, open up wooded acreage for hunting or recreation, and prep pasture for cattle and horses. Our equipment — tractors with brush hogs, skid steers with grapples, mulching attachments, and dump trailers — is sized for real Florida acreage, not city yards.",
      },
      {
        heading: "Underbrush & Selective Clearing",
        body:
          "Want to keep your mature oaks and just clean out the mess underneath? Selective clearing is one of our specialties. We can remove brush, palmettos, vines, and dead understory while protecting the trees you love — leaving a parklike landscape under your Florida oak canopy.",
      },
    ],
    whatWeDo: [
      "Residential & commercial lot clearing",
      "Acreage & pasture clearing",
      "Fence line clearing",
      "Underbrush & selective clearing",
      "Site prep for new builds",
      "Hauling and disposal included",
    ],
    faqs: [
      {
        q: "How much does land clearing cost per acre in Central Florida?",
        a: "Per-acre pricing in Highlands County typically runs from about $1,500 to $5,000 depending on tree density, terrain, access, and how much hauling is involved. We walk every property before quoting so the price you get is the price you pay.",
      },
      {
        q: "Do you haul everything off-site?",
        a: "Yes. Hauling and disposal are included in most quotes unless we agree up front to leave material on-site.",
      },
      {
        q: "Can you clear land with mature trees I want to keep?",
        a: "Absolutely. Selective clearing is one of our specialties — we'll preserve mature oaks, pines, or specimen trees while removing everything else.",
      },
    ],
  },
  "tree-trimming": {
    slug: "tree-trimming",
    name: "Tree Trimming & Pruning in Avon Park, FL",
    shortName: "Tree Trimming",
    hero: treeTrimmingImg,
    body: SERVICE_BODY_IMAGES.treeTrimming,
    tagline: "Improve the health, safety, and appearance of your Florida trees.",
    metaTitle: "Tree Trimming Avon Park FL | Pruning Service | 3 Angels",
    metaDescription:
      "Expert tree trimming and pruning in Avon Park, Sebring and Central Florida. Crown thinning, deadwood removal, hurricane prep. Call 863-273-5509.",
    intro:
      "Healthy Florida trees need regular trimming. 3 Angels Lawn & Tree Care provides professional tree trimming and pruning across Avon Park, Sebring, Lake Placid, and all of Highlands County — from gentle deadwood removal on heritage oaks to full canopy reduction and hurricane prep.",
    bullets: ["Climbers & bucket truck", "Hurricane prep", "Deadwood removal", "Crown thinning"],
    sections: [
      {
        heading: "Hurricane & Storm Prep Pruning",
        body:
          "Central Florida storm season is no joke. Properly trimmed trees are dramatically less likely to drop branches, split, or come down on your house. We thin canopies to let wind pass through, remove deadwood, and shorten over-extended limbs. The best time to storm-prep your trees is before a named storm is on the radar.",
      },
      {
        heading: "Oak, Palm & Specimen Tree Care",
        body:
          "From massive moss-draped live oaks to queen palms and citrus, we know how to prune Florida trees the right way. We never top trees, we never spike a tree we're not removing, and we follow proper cuts so your tree heals quickly and keeps its shape.",
      },
      {
        heading: "Clearance & View Trimming",
        body:
          "Branches over your roof, scraping your truck, blocking your view of the lake, or rubbing power lines? We handle clearance trimming for homes, driveways, pastures, and commercial properties across Highlands County.",
      },
    ],
    whatWeDo: [
      "Crown thinning and reduction",
      "Deadwood and hazard limb removal",
      "Hurricane prep pruning",
      "Palm tree trimming",
      "Clearance trimming for roofs and driveways",
      "Young tree training and structural pruning",
    ],
    faqs: [
      {
        q: "How often should Florida oaks be trimmed?",
        a: "Most mature live oaks in Central Florida benefit from a light pruning every 3-5 years, with deadwood inspection annually before hurricane season.",
      },
      {
        q: "Do you trim palm trees?",
        a: "Yes — we trim sabal palms, queen palms, royal palms, and other species common in Highlands County. We trim to industry standards and never over-prune (no 'hurricane cuts').",
      },
      {
        q: "Will trimming hurt my tree?",
        a: "Done correctly, no — proper pruning improves a tree's health, structure, and storm resistance. We use clean, sharp tools and proper cuts, and we never top trees.",
      },
    ],
  },
  "storm-cleanup": {
    slug: "storm-cleanup",
    name: "Storm Cleanup & Hurricane Debris Removal",
    shortName: "Storm Cleanup",
    hero: stormCleanupImg,
    body: SERVICE_BODY_IMAGES.stormCleanup,
    tagline: "Fast, reliable storm response across Avon Park and Central Florida.",
    metaTitle: "Storm Cleanup Sebring FL | Hurricane Debris Removal | 3 Angels",
    metaDescription:
      "Hurricane and storm cleanup in Avon Park, Sebring, Lake Placid, Okeechobee and Central Florida. Fallen tree removal, debris hauling. Call 863-273-5509.",
    intro:
      "When a Florida storm rolls through Highlands County, we roll out. 3 Angels Lawn & Tree Care handles emergency storm cleanup, fallen tree removal, and hurricane debris hauling across Avon Park, Sebring, Lake Placid, Okeechobee, and the rest of Central Florida.",
    bullets: ["Emergency response", "Fallen tree removal", "Debris hauling", "Insurance claim friendly"],
    sections: [
      {
        heading: "Trees on Houses, Sheds, Vehicles & Fences",
        body:
          "If a tree is on your home or blocking your driveway after a storm, call us first. We have the equipment — bucket truck, cranes (when needed), heavy chainsaws, and a strong crew — to remove fallen trees safely without making the damage worse. We document the work for insurance and can coordinate with your adjuster.",
      },
      {
        heading: "Yard, Lot & Acreage Cleanup",
        body:
          "After a hurricane, even properties without major damage are buried in limbs, leaves, palmetto fronds, and brush. We bring in dump trailers and crews to clean up entire yards and acreage tracts — top to bottom, hauled off-site.",
      },
      {
        heading: "Roadside, HOA & Commercial Cleanup",
        body:
          "We also work with HOAs, property managers, ranches, and commercial properties on large-scale storm recovery throughout Central Florida. If you've got a lot to clear in a hurry, we have the equipment and the crew.",
      },
    ],
    whatWeDo: [
      "Emergency fallen tree removal",
      "Trees on homes, sheds, and vehicles",
      "Yard and lot debris cleanup",
      "Acreage storm cleanup",
      "HOA and commercial response",
      "Insurance documentation",
    ],
    faqs: [
      {
        q: "Do you work with insurance companies?",
        a: "Yes. We document all storm work with photos and itemized invoices that work for insurance claims, and we can speak directly with your adjuster if helpful.",
      },
      {
        q: "How fast can you respond after a hurricane?",
        a: "We prioritize emergencies — trees on homes, blocked driveways, and safety hazards first. Call 863-273-5509 and we'll get out as fast as conditions allow.",
      },
    ],
  },
  "brush-cutting": {
    slug: "brush-cutting",
    name: "Brush Cutting in Central Florida",
    shortName: "Brush Cutting",
    hero: brushClearingImg,
    body: gallery3,
    tagline: "Cut and clear overgrown brush, palmettos, and underbrush across Highlands County.",
    metaTitle: "Brush Cutting Highlands County FL | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Brush cutting and overgrowth removal in Avon Park, Sebring, Lake Placid and Central Florida. Free estimates. Call 863-273-5509.",
    intro:
      "Florida brush gets thick fast. 3 Angels Lawn & Tree Care provides brush cutting services across Avon Park, Sebring, Lake Placid, and all of Highlands County — cutting out palmettos, scrub oak, vines, dead understory, and overgrowth that's taken over your property.",
    bullets: ["Palmetto removal", "Fence line clearing", "Hauling included", "Pasture reclamation"],
    sections: [
      {
        heading: "Palmetto, Scrub Oak & Underbrush Removal",
        body:
          "Saw palmettos and Florida scrub take over abandoned land in just a few seasons. We bring in tractors, brush hogs, skid steers, and grapples to clear it out — and dump trailers to haul it off so you're left with a clean, usable property.",
      },
      {
        heading: "Fence Line & Property Line Clearing",
        body:
          "Lost your fence in a wall of brush? We clear fence lines and property lines so you can re-fence, inspect, or just see your neighbors again. Common on ranch and pasture properties throughout Highlands County and Okeechobee County.",
      },
      {
        heading: "Defensible Space & Fire Prevention",
        body:
          "Central Florida wildfire season is real. We clear defensible space around homes, barns, and outbuildings to reduce fuel and keep fire from reaching your structures.",
      },
    ],
    whatWeDo: [
      "Palmetto and scrub removal",
      "Overgrown lot cleanup",
      "Fence line clearing",
      "Pasture reclamation",
      "Defensible space clearing",
      "Hauling and disposal",
    ],
    faqs: [
      {
        q: "Can you clear an overgrown lot I haven't touched in years?",
        a: "That's most of what we do. We've cleared lots that haven't been touched in a decade or more across Central Florida.",
      },
      {
        q: "Do you cut and haul everything off-site?",
        a: "Yes — we cut brush and overgrowth, then haul it off for a clean finish. We'll walk the property with you and quote the job up front.",
      },
    ],
  },
  "emergency-tree-service": {
    slug: "emergency-tree-service",
    name: "Emergency Tree Service in Central Florida",
    shortName: "Emergency Tree Service",
    hero: emergencyImg,
    body: stormCleanupImg,
    tagline: "Tree down? Branch on the house? Call us — we answer the phone.",
    metaTitle: "Emergency Tree Service Avon Park FL | 24/7 | 3 Angels",
    metaDescription:
      "Emergency tree service in Avon Park, Sebring, Highlands County and Central Florida. Fallen trees, storm damage, hazards. Call 863-273-5509 now.",
    intro:
      "If a tree is on your house, blocking your driveway, or threatening to fall, call 3 Angels Lawn & Tree Care right now at 863-273-5509. We provide emergency tree service across Avon Park, Sebring, Lake Placid, and all of Highlands County — fast response, proper equipment, and insurance-friendly documentation.",
    bullets: ["Call 863-273-5509", "Fast response", "Trees on structures", "Insurance documentation"],
    sections: [
      {
        heading: "When You Need Us Right Now",
        body:
          "Florida emergencies don't wait for business hours. Hurricanes, summer thunderstorms, lightning strikes, root failures — we get the call all the time. When you call us, you get a real person, not a voicemail tree, and we'll let you know honestly how fast we can be there.",
      },
      {
        heading: "Trees on Homes, Cars, Sheds & Fences",
        body:
          "Removing a tree that's already fallen on a structure is more dangerous than a normal removal — wrong cut and you make the damage worse. We use rigging, cranes when needed, and careful planning to lift the tree off cleanly. We document everything for your insurance claim.",
      },
    ],
    whatWeDo: [
      "Trees on houses, roofs, and structures",
      "Trees blocking driveways and roads",
      "Hazard tree assessment",
      "Storm-damaged tree removal",
      "Power line clearance (residential side)",
      "Insurance documentation and adjuster coordination",
    ],
    faqs: [
      {
        q: "Are you available after hours?",
        a: "We do our best to respond to true emergencies (tree on a structure, blocked egress) outside normal hours. Call 863-273-5509 and we'll let you know what we can do.",
      },
      {
        q: "What should I do before you arrive?",
        a: "Stay away from the tree, especially if it's near power lines. If there's any chance lines are involved, call your utility first. Don't try to cut a fallen tree under tension — it can spring violently.",
      },
    ],
  },
  "lawn-care": {
    slug: "lawn-care",
    name: "Lawn Care in Avon Park, FL",
    shortName: "Lawn Care",
    hero: lawnImg,
    body: SERVICE_BODY_IMAGES.lawnCare,
    tagline: "Mowing, edging, and cleanup for residential and rural properties.",
    metaTitle: "Lawn Care Avon Park FL | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Lawn care, mowing and cleanup in Avon Park, Sebring and Central Florida. Call 3 Angels Lawn & Tree Care at 863-273-5509.",
    intro:
      "Tree work is our main focus, but we also offer straightforward lawn care for customers in Avon Park, Sebring, and surrounding areas — especially properties with larger lots, acreage, or rural settings where most lawn services don't want to show up.",
    bullets: ["Mowing & edging", "Cleanup hauling", "Acreage friendly", "Honest pricing"],
    sections: [
      {
        heading: "Mowing, Edging & Yard Cleanup",
        body:
          "We handle mowing, edging, weed eating, blowing, and full yard cleanup. We're not the right fit for tiny city lots with weekly cookie-cutter service, but if you've got a bigger Highlands County property that needs to be taken care of properly, give us a call.",
      },
    ],
    whatWeDo: [
      "Mowing and edging",
      "Yard cleanup and debris hauling",
      "Acreage and rural lot maintenance",
      "Seasonal cleanups",
    ],
    faqs: [
      {
        q: "Do you offer weekly lawn service?",
        a: "We handle ongoing maintenance for select customers, but our main focus is tree, land clearing, and cleanup work. Give us a call and we'll let you know if we're a good fit.",
      },
    ],
  },
};
