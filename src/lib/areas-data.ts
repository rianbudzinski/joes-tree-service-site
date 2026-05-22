import heroAreas from "@/assets/hero-service-areas.jpg";
import heroRemoval from "@/assets/hero-tree-removal.jpg";
import heroTrimming from "@/assets/hero-tree-trimming.jpg";
import plantCityBodyImg from "@/assets/gallery-2.jpg";
import brandonBodyImg from "@/assets/hero-lawn.jpg";
import type { ImageSource } from "@/lib/images";
import { SITE } from "@/lib/site";
import { SITE_IMAGES } from "@/lib/site-images";
import type { AreaSlug } from "@/lib/site";

export type AreaData = {
  slug: AreaSlug;
  name: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  bullets: string[];
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  neighborhoods: string[];
  hero: ImageSource;
  body: ImageSource;
};

export const AREAS: Record<AreaSlug, AreaData> = {
  "plant-city": {
    slug: "plant-city",
    name: "Plant City, FL",
    headline: "Tree Service in Plant City, FL",
    metaTitle: "Tree Service Company Plant City | Joe's Tree Service",
    metaDescription: `Trusted tree service in Plant City — removal, trimming, stump grinding & emergency work. Licensed & insured. Free estimates. Call ${SITE.phone}.`,
    intro:
      "Looking for dependable tree service in Plant City, FL? Joe's Tree Service provides professional tree removal, trimming, stump grinding, and emergency services for homes and businesses throughout the Plant City area. With over 30 years of experience, we understand Central Florida's storm damage, fast-growing limbs, and root issues.",
    bullets: ["30+ Years Experience", "Licensed & Insured", "Free Estimates", "Fast Response"],
    sections: [
      {
        heading: "Tree Services We Provide in Plant City",
        body: "We offer complete tree care in Plant City, including tree removal, trimming and pruning, stump grinding, emergency removal after storms, and land clearing for residential and commercial projects. Our team handles everything from small residential jobs to large, complex removals near power lines.",
      },
      {
        heading: "Affordable Tree Service in Plant City",
        body: "We provide affordable tree service in Plant City without sacrificing quality or safety. Every job is evaluated individually for fair, transparent pricing.",
      },
      {
        heading: "Storm Preparation & Emergency Service",
        body: "Plant City sees strong storms and hurricanes. Trees that aren't maintained can become dangerous in high winds. We help by removing weak limbs, reducing canopy weight, and improving structure for better wind resistance. We also respond quickly after storms.",
      },
      {
        heading: "Recent Tree Work in Plant City",
        body: "We regularly complete jobs across the area — removing storm-damaged oaks, trimming large trees near homes in Walden Lake, clearing hazardous branches near power lines, and emergency removal after hurricanes and summer storms.",
      },
    ],
    faqs: [
      { q: "Do you provide tree service throughout Plant City?", a: "Yes, we serve all neighborhoods and surrounding areas." },
      { q: "Are you licensed and insured?", a: "Yes, we are fully licensed and insured for your protection." },
      { q: "Do you offer emergency tree service in Plant City?", a: "Yes, we provide fast emergency response for storm damage and hazardous trees." },
    ],
    neighborhoods: ["Downtown Plant City", "Walden Lake", "Turkey Creek", "Seffner", "Valrico", "Hopewell"],
    hero: heroAreas,
    body: plantCityBodyImg,
  },
  brandon: {
    slug: "brandon",
    name: "Brandon, FL",
    headline: "Tree Service in Brandon",
    metaTitle: "Tree Service Brandon | Tree Removal Brandon | Joe's Tree Service",
    metaDescription: `Top-rated tree service and tree removal in Brandon, FL. Licensed & insured. Free estimates. Call ${SITE.phone}.`,
    intro:
      "In need of affordable tree service in Brandon, Florida? Joe's Tree Service is a top-rated tree service company with excellent prices and a crew with years of experience in tree trimming and tree removals. Whether you need routine maintenance, emergency storm cleanup, or tree removal, we're equipped and ready to help.",
    bullets: ["Licensed & Insured", "Free Estimates", "Next-Day Service Available", "30+ Years Experience"],
    sections: [
      {
        heading: "Tree Removal in Brandon",
        body: "As a leading provider of tree removal services in Brandon, we follow strict safety standards to remove trees efficiently and cost-effectively — from permits to debris disposal. We also offer stump grinding, trimming, pruning, and emergency tree removal with exceptional customer service.",
      },
      {
        heading: "Professional Tree Care You Can Trust",
        body: "We stay current with industry standards and use professional equipment so every job is completed safely. Safety is our number one priority, and we're fully licensed and insured so you have peace of mind when you work with us.",
      },
    ],
    faqs: [
      { q: "Do you serve all of Brandon?", a: "Yes, we regularly provide tree service throughout Brandon and nearby Hillsborough County areas." },
      { q: "Do you offer free estimates?", a: "Yes — call today for a free estimate on tree removal or trimming." },
    ],
    neighborhoods: ["Brandon", "Valrico", "Riverview", "Seffner"],
    hero: heroRemoval,
    body: brandonBodyImg,
  },
  lakeland: {
    slug: "lakeland",
    name: "Lakeland, FL",
    headline: "Tree Service Lakeland",
    metaTitle: "Tree Service in Lakeland Florida - Tree Removal - Joe's Tree Service",
    metaDescription: `Top-rated tree service and tree removal in Lakeland, FL. Licensed & insured, 30+ years experience. Free estimates. Call ${SITE.phone}.`,
    intro:
      "In need of tree service in Lakeland, Florida? Joe's Tree Service is a top-rated tree service company in Lakeland and surrounding areas. Our expert crew has extensive knowledge in safe, efficient care for trees of all sizes — trimming, removal, stump grinding, and emergency services.",
    bullets: ["30+ Years in the Area", "Licensed & Insured", "Residential & Commercial", "Free Estimates"],
    sections: [
      {
        heading: "Tree Removal in Lakeland",
        body: "Professional tree removal in Lakeland uses proper equipment including cranes and specialized safety gear for trees of any size. Cuttings and debris are disposed of properly. We're familiar with local regulations and can advise when permits may be required before removal.",
      },
      {
        heading: "Complete Tree Care",
        body: "From routine maintenance and storm damage cleanup to emergency removal, we minimize impact on your landscape while keeping safety our top priority. Contact us today to schedule a consultation.",
      },
    ],
    faqs: [
      { q: "Are you licensed and insured in Lakeland?", a: "Yes, we are fully licensed and insured." },
      { q: "What services do you offer in Lakeland?", a: "Tree removal, trimming, stump grinding, and emergency tree service." },
    ],
    neighborhoods: ["Downtown Lakeland", "South Lakeland", "North Lakeland", "Polk County"],
    hero: heroTrimming,
    body: SITE_IMAGES.heroTrimming,
  },
};

export function getArea(slug: string): AreaData | undefined {
  return AREAS[slug as AreaSlug];
}
