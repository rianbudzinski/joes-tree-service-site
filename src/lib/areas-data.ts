import type { AreaSlug } from "./site";
import type { FaqItem } from "@/components/site/Faq";

export interface AreaData {
  slug: AreaSlug;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  intro: string;
  paragraphs: string[];
  topServices: string[];
  faqs: FaqItem[];
}

const baseServices = [
  "Tree Removal",
  "Land Clearing",
  "Tree Trimming",
  "Storm Cleanup",
  "Brush Clearing",
  "Forestry Mulching",
];

export const AREAS: Record<AreaSlug, AreaData> = {
  "avon-park": {
    slug: "avon-park",
    name: "Avon Park, FL",
    shortName: "Avon Park",
    tagline: "Our home base — and the place we know best.",
    metaTitle: "Tree Service Avon Park FL | Land Clearing | 3 Angels Lawn & Tree",
    metaDescription:
      "Local tree removal, land clearing and storm cleanup in Avon Park, FL. Family-owned and based right here. Free estimates. Call 863-273-5509.",
    intro:
      "3 Angels Lawn & Tree Care is based in Avon Park, Florida — this is our hometown, and we treat every Avon Park property like our own.",
    paragraphs: [
      "From the historic homes on Lake Verona to the citrus groves and ranch land outside town, Avon Park has some of the most beautiful (and most overgrown) property in Highlands County. We've been clearing lots, removing storm-damaged oaks, trimming heritage trees, and hauling brush from one end of town to the other.",
      "Because we live here, we can usually be on your Avon Park property within a day or two of your call — and for true emergencies, often the same day. We know the city codes, we know the burn restrictions, and we've worked with most of the local builders and ranchers in the area.",
      "Whether you're a homeowner near downtown, a snowbird at one of the lake communities, a rancher off County Road 64, or a property manager handling a vacant lot, give us a call. We'll come out, walk the property with you, and give you an honest written quote.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "Are you really based in Avon Park?",
        a: "Yes — 3 Angels is locally owned and based in Avon Park, FL. You'll see our trucks around town all the time.",
      },
      {
        q: "Do you handle small jobs in Avon Park?",
        a: "Absolutely. A single tree, a fence-line clean-up, an overgrown lot — we treat every job like it matters, because it does.",
      },
    ],
  },
  sebring: {
    slug: "sebring",
    name: "Sebring, FL",
    shortName: "Sebring",
    tagline: "Trusted tree service and land clearing across Sebring and Lake Jackson.",
    metaTitle: "Tree Service Sebring FL | Land Clearing & Storm Cleanup | 3 Angels",
    metaDescription:
      "Professional tree removal, trimming, and land clearing in Sebring, FL. Locally owned. Free estimates. Call 3 Angels at 863-273-5509.",
    intro:
      "Sebring is just up the road from our shop, and we work jobs there nearly every week. From historic Circle homes to lakefront properties on Lake Jackson and Lake Sebring, we handle it all.",
    paragraphs: [
      "Sebring's mature oaks and pines are beautiful — and they need real care. We trim heritage oaks, remove storm-damaged trees, and clear overgrown lots throughout the city and surrounding Highlands County. After every named storm, we're in Sebring hauling debris and removing fallen trees for homeowners and HOAs.",
      "On the rural side, we clear acreage, reclaim pastures, and run forestry mulching jobs out toward Highlands Hammock and the ranch land south and west of town. If you've got a property you need cleaned up, we've got the equipment and the crew.",
      "Call 3 Angels Lawn & Tree Care for free, honest estimates anywhere in Sebring.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "Do you serve all of Sebring?",
        a: "Yes — from Sun 'n Lake to the Sebring Parkway, downtown to the south side, plus the ranch land surrounding the city.",
      },
    ],
  },
  "lake-placid": {
    slug: "lake-placid",
    name: "Lake Placid, FL",
    shortName: "Lake Placid",
    tagline: "The Town of Murals — and a town we work in constantly.",
    metaTitle: "Tree Service Lake Placid FL | 3 Angels Lawn & Tree Care",
    metaDescription:
      "Tree removal, trimming, land clearing, and storm cleanup in Lake Placid, FL. Free estimates. Call 863-273-5509.",
    intro:
      "Lake Placid sits in the heart of Florida's lakes country, and that means lots of beautiful oaks, palms, and pines — and lots of tree work. 3 Angels Lawn & Tree Care serves Lake Placid homeowners, ranchers, and property managers year-round.",
    paragraphs: [
      "We handle everything from lakefront tree trimming to clearing rural acreage out toward Lake June and Lake Istokpoga. The sandy soil and frequent summer storms mean trees come down regularly, and we're often called for emergency removals after thunderstorm season.",
      "If you've got an overgrown lot, fence line, or pasture in Lake Placid that needs to be reclaimed, forestry mulching and brush clearing are two of our most popular services here — fast, clean, and far cheaper than hauling load after load to a transfer station.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "How quickly can you get to Lake Placid?",
        a: "Usually within a day or two for estimates, and faster for emergencies. Call 863-273-5509.",
      },
    ],
  },
  "highlands-county": {
    slug: "highlands-county",
    name: "Highlands County, FL",
    shortName: "Highlands County",
    tagline: "Full-county tree service and land clearing.",
    metaTitle: "Tree Service Highlands County FL | Land Clearing | 3 Angels",
    metaDescription:
      "Highlands County's local tree removal, land clearing, and forestry mulching crew. Avon Park, Sebring, Lake Placid. Call 863-273-5509.",
    intro:
      "Highlands County is home — Avon Park, Sebring, Lake Placid, and every dirt road in between. 3 Angels Lawn & Tree Care covers the entire county for tree removal, trimming, land clearing, brush clearing, forestry mulching, and storm cleanup.",
    paragraphs: [
      "Highlands County has some of the most varied property in Central Florida — citrus groves, cattle ranches, lakefront homes, retirement communities, and miles of rural acreage. We've worked all of it. Our equipment is sized for real Florida property: bucket truck for residential tree work, tractors and skid steers for acreage, dump trailers to haul, and forestry mulchers when burning and hauling don't make sense.",
      "If you own property anywhere in Highlands County and need tree work or clearing done, we're the local crew to call. Licensed, insured, and honest.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "Do you cover all of Highlands County?",
        a: "Yes — Avon Park, Sebring, Lake Placid, Lorida, Venus, and everywhere in between.",
      },
    ],
  },
  frostproof: {
    slug: "frostproof",
    name: "Frostproof, FL",
    shortName: "Frostproof",
    tagline: "Polk County's citrus belt — and a community we proudly serve.",
    metaTitle: "Tree Service Frostproof FL | Land Clearing | 3 Angels",
    metaDescription:
      "Tree removal, land clearing, and forestry mulching in Frostproof, FL. Free estimates. Call 863-273-5509.",
    intro:
      "Frostproof sits right at the edge of our service area in southern Polk County, and we work there regularly. Citrus, ranch land, and beautiful oak hammocks — Frostproof has it all.",
    paragraphs: [
      "We handle tree removal, trimming, and brush clearing for homeowners across Frostproof, plus larger acreage clearing for ranchers and grove owners. After hurricanes, we're often hauling debris in the Frostproof area as part of our Central Florida storm response.",
      "Need land cleared for a new build, an old citrus block reclaimed, or a fence line opened up? Give us a call.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "Do you serve Polk County?",
        a: "Yes — Frostproof, Bartow, Lakeland, and surrounding southern Polk County areas.",
      },
    ],
  },
  wauchula: {
    slug: "wauchula",
    name: "Wauchula, FL",
    shortName: "Wauchula",
    tagline: "Hardee County's ranch country — and tree country.",
    metaTitle: "Tree Service Wauchula FL | Land Clearing | 3 Angels",
    metaDescription:
      "Tree removal, land clearing, brush clearing and forestry mulching in Wauchula, FL. Call 863-273-5509.",
    intro:
      "Wauchula and the rest of Hardee County are right in our backyard. We serve homeowners, ranchers, and grove owners across Wauchula with the same honest pricing and reliable service we bring to every job in Central Florida.",
    paragraphs: [
      "Hardee County is real Florida ranch country — palmettos, scrub oaks, and acreage that needs the kind of equipment we run. Forestry mulching and land clearing are big sellers in Wauchula because the haul fees from a normal clearing job add up fast on bigger tracts.",
      "Call 3 Angels Lawn & Tree Care for free estimates on tree, brush, and clearing work anywhere in Wauchula.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "How far out into Hardee County do you go?",
        a: "Most of it — give us a call and we'll let you know.",
      },
    ],
  },
  okeechobee: {
    slug: "okeechobee",
    name: "Okeechobee, FL",
    shortName: "Okeechobee",
    tagline: "Lake country tree service and ranch land clearing.",
    metaTitle: "Tree Service Okeechobee FL | Land Clearing | 3 Angels",
    metaDescription:
      "Tree removal, land clearing and storm cleanup in Okeechobee, FL. Free estimates from 3 Angels Lawn & Tree Care. Call 863-273-5509.",
    intro:
      "Okeechobee County is ranch country and lake country — and that means big trees, big properties, and big jobs. 3 Angels Lawn & Tree Care serves Okeechobee with the full range of tree and land clearing services.",
    paragraphs: [
      "Whether you've got a single oak hanging over a house, a fence line buried in palmetto, or pasture acreage that needs to be reclaimed, we have the right equipment for the job. Storm cleanup is a regular call here after summer thunderstorms and hurricane season.",
      "Call us for free estimates anywhere in Okeechobee County.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "Do you do work near Lake Okeechobee?",
        a: "Yes — we serve properties throughout Okeechobee County including near the lake.",
      },
    ],
  },
  bartow: {
    slug: "bartow",
    name: "Bartow, FL",
    shortName: "Bartow",
    tagline: "Polk County seat — historic oaks and growing neighborhoods.",
    metaTitle: "Tree Service Bartow FL | Tree Removal & Trimming | 3 Angels",
    metaDescription:
      "Tree removal, trimming, and land clearing in Bartow, FL. Free estimates. Call 3 Angels at 863-273-5509.",
    intro:
      "Bartow's historic neighborhoods are packed with beautiful old oaks — and that's exactly the kind of tree work we love. 3 Angels Lawn & Tree Care serves Bartow homeowners with professional trimming, removal, and storm prep.",
    paragraphs: [
      "We handle everything from gentle deadwood removal on heritage oaks to full removals of hazardous trees in tight residential settings. Bartow's mature canopy means a lot of careful, climber-and-bucket-truck work — and that's what we do.",
      "Outside the city, we also clear acreage and run brush clearing across surrounding Polk County. Call for a free estimate any time.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "Can you handle big oaks in tight neighborhoods?",
        a: "Yes — that's where careful rigging and an experienced crew matter most. We've removed many large oaks in tight Bartow lots without damage.",
      },
    ],
  },
  lakeland: {
    slug: "lakeland",
    name: "Lakeland, FL",
    shortName: "Lakeland",
    tagline: "Lakeland tree service, trimming, and land clearing.",
    metaTitle: "Tree Service Lakeland FL | Tree Removal | 3 Angels Lawn & Tree",
    metaDescription:
      "Tree removal, tree trimming, and land clearing in Lakeland, FL. Honest pricing, fast response. Call 863-273-5509.",
    intro:
      "Lakeland is one of the larger cities in our Central Florida service area, and we make the trip regularly for tree and land clearing work. 3 Angels Lawn & Tree Care brings the same honest, family-owned approach to Lakeland that we bring to every property.",
    paragraphs: [
      "From residential tree removal in established Lakeland neighborhoods to brush clearing and lot prep on the city's edges, we handle a wide range of work here. Many of our Lakeland jobs come from referrals — once we've worked for one neighbor, we usually end up working for several.",
      "Call us for free estimates anywhere in Lakeland and surrounding Polk County.",
    ],
    topServices: baseServices,
    faqs: [
      {
        q: "How often are you in Lakeland?",
        a: "Regularly. We're happy to schedule estimates and work in Lakeland and the surrounding Polk County area.",
      },
    ],
  },
};
