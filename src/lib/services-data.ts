import treeRemovalImg from "@/assets/hero-tree-removal.jpg";
import landClearingImg from "@/assets/hero-land-clearing.jpg";
import treeTrimmingImg from "@/assets/hero-tree-trimming.jpg";
import stormCleanupImg from "@/assets/hero-storm-cleanup.jpg";
import brushClearingImg from "@/assets/hero-brush-clearing.jpg";
import forestryMulchingImg from "@/assets/hero-forestry-mulching.jpg";
import emergencyImg from "@/assets/hero-emergency.jpg";
import lawnImg from "@/assets/hero-lawn.jpg";
import crewImg from "@/assets/crew.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import type { ImageSource } from "@/lib/images";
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
  "land-clearing": {
    slug: "land-clearing",
    name: "Land Clearing in Highlands County, FL",
    shortName: "Land Clearing",
    hero: landClearingImg,
    body: gallery1,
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
        a: "Yes. Hauling and disposal are included in most quotes unless we agree up front to leave material on-site (for example, mulched in place via forestry mulching).",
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
    body: crewImg,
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
    body: emergencyImg,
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
  "brush-clearing": {
    slug: "brush-clearing",
    name: "Brush Clearing in Central Florida",
    shortName: "Brush Clearing",
    hero: brushClearingImg,
    body: gallery3,
    tagline: "Clean up overgrown brush, palmettos, and underbrush across Highlands County.",
    metaTitle: "Brush Clearing Highlands County FL | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Brush clearing and overgrowth removal in Avon Park, Sebring, Lake Placid and Central Florida. Free estimates. Call 863-273-5509.",
    intro:
      "Florida brush gets thick fast. 3 Angels Lawn & Tree Care provides brush clearing services across Avon Park, Sebring, Lake Placid, and all of Highlands County — clearing out palmettos, scrub oak, vines, dead understory, and overgrowth that's taken over your property.",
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
        q: "Do you grind the brush in place or haul it off?",
        a: "Both — depending on what you want. We can forestry mulch in place for a natural look, or haul everything off-site for a cleaner finish.",
      },
    ],
  },
  "forestry-mulching": {
    slug: "forestry-mulching",
    name: "Forestry Mulching in Central Florida",
    shortName: "Forestry Mulching",
    hero: forestryMulchingImg,
    body: gallery4,
    tagline: "Clear land fast with no burning, no hauling — just clean ground cover.",
    metaTitle: "Forestry Mulching Central Florida | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Forestry mulching service in Avon Park, Sebring, Highlands County and Central Florida. Clear land without burning or hauling. Call 863-273-5509.",
    intro:
      "Forestry mulching is the fastest, cleanest way to clear Florida land. Instead of cutting, piling, burning, and hauling, we grind brush, palmettos, and small trees right into the ground — leaving a natural mulch layer that protects soil and suppresses regrowth. 3 Angels Lawn & Tree Care offers forestry mulching across Avon Park, Sebring, Lake Placid, and all of Central Florida.",
    bullets: ["No burning", "No hauling fees", "Erosion control", "Single-machine process"],
    sections: [
      {
        heading: "Why Forestry Mulching Works So Well in Florida",
        body:
          "Traditional land clearing in Florida means piles, burn permits, and dump fees. Forestry mulching skips all of that. A single mulching head chews through palmettos, brush, vines, and small trees up to 8 inches and leaves a 2-4 inch mulch layer behind. The mulch protects sandy Central Florida soil from erosion, holds moisture, and slows regrowth of unwanted species.",
      },
      {
        heading: "Best Uses for Forestry Mulching",
        body:
          "We use forestry mulching to open up trails through wooded acreage, clear underbrush from oak hammocks, reclaim pasture from palmetto, prep hunting land, clean up fire breaks, and clear property lines. It works especially well on rural Highlands County, Polk County, and Okeechobee County tracts where hauling fees would be brutal.",
      },
      {
        heading: "Selective Mulching to Save Mature Trees",
        body:
          "Mulching is precise — we can work around mature oaks, pines, and specimen trees, taking out only the brush and small growth underneath. The result is a parklike, walkable property that still has its canopy.",
      },
    ],
    whatWeDo: [
      "Wooded lot clearing",
      "Underbrush mulching",
      "Trail and fire break clearing",
      "Pasture reclamation",
      "Hunting land prep",
      "Selective mulching around mature trees",
    ],
    faqs: [
      {
        q: "How much does forestry mulching cost in Central Florida?",
        a: "Pricing varies with density and acreage, but most jobs in Highlands County run $1,800-$3,500 per acre. We quote every job after walking the property.",
      },
      {
        q: "Do I need a burn permit?",
        a: "No. That's one of the big advantages — there's nothing to burn. Everything stays on-site as mulch.",
      },
      {
        q: "Will the brush grow back?",
        a: "The mulch layer suppresses regrowth significantly, but Florida is Florida — some species will come back over time. Most customers re-mulch lightly every 2-4 years.",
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
  "lawn-maintenance": {
    slug: "lawn-maintenance",
    name: "Lawn Maintenance in Avon Park, FL",
    shortName: "Lawn Maintenance",
    hero: lawnImg,
    body: crewImg,
    tagline: "Mowing, edging, and cleanup for residential and rural properties.",
    metaTitle: "Lawn Maintenance Avon Park FL | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Lawn maintenance, mowing and cleanup in Avon Park, Sebring and Central Florida. Call 3 Angels Lawn & Tree Care at 863-273-5509.",
    intro:
      "Tree work is our main focus, but we also offer straightforward lawn maintenance for customers in Avon Park, Sebring, and surrounding areas — especially properties with larger lots, acreage, or rural settings where most lawn services don't want to show up.",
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
