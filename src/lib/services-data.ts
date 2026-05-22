import treeRemovalImg from "@/assets/hero-tree-removal.jpg";
import treeRemovalBodyImg from "@/assets/hero-storm-cleanup.jpg";
import treeTrimmingImg from "@/assets/hero-tree-trimming.jpg";
import type { ImageSource } from "@/lib/images";
import { SITE } from "@/lib/site";
import { SITE_IMAGES } from "@/lib/site-images";
import type { ServiceSlug } from "@/lib/site";

export type ServiceData = {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  bullets: string[];
  intro: string;
  whatWeDo: string[];
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  hero: ImageSource;
  body: ImageSource;
};

export const SERVICES: Record<ServiceSlug, ServiceData> = {
  "tree-removal": {
    slug: "tree-removal",
    name: "Tree Removal in Plant City, FL",
    shortName: "Tree Removal",
    tagline: "Safe, efficient, and affordable tree removal for homes and businesses throughout Plant City, Tampa, Brandon, and Lakeland.",
    metaTitle: "Tree Removal in Plant City, FL | Joe's Tree Service Inc.",
    metaDescription: `Professional tree removal in Plant City, Seffner & Valrico. Licensed & insured, 30+ years experience. Free estimates. Call ${SITE.phone}.`,
    bullets: ["30+ Years Experience", "Licensed & Insured", "Free Estimates", "Emergency Removal"],
    intro:
      "With over 30 years of experience, Joe's Tree Service provides safe and affordable tree removal in Plant City. We specialize in removing hazardous, storm-damaged, and unwanted trees of all sizes. Our licensed and insured crew uses proper equipment and techniques to complete every job safely while protecting your home and property.",
    whatWeDo: [
      "Dead or dying tree removal",
      "Leaning or structurally unstable trees",
      "Storm-damaged tree removal",
      "Large removals near homes and power lines",
      "Root damage and hazard assessments",
      "Complete debris cleanup",
      "Emergency tree removal after storms",
    ],
    sections: [
      {
        heading: "When Do You Need Tree Removal?",
        body: "You may need tree removal if the tree is dead or dying, leaning or unstable, has large cracked branches, was damaged in a storm, has roots affecting your foundation or driveway, or is too close to your home or power lines. We remove everything from small residential trees to large, high-risk removals. If you're unsure, we can evaluate the tree and recommend the safest, most cost-effective solution.",
      },
      {
        heading: "Our Tree Removal Process",
        body: "We follow a proven process: inspection and a clear upfront quote, planning the safest removal method, professional removal with controlled techniques, and thorough cleanup so your property is left safe and tidy.",
      },
      {
        heading: "How Much Does Tree Removal Cost in Plant City?",
        body: "Costs depend on tree size, location near structures or power lines, condition, and accessibility. Most tree removal jobs in the Plant City area range from $300 to $2,500+. We provide free estimates so you know what to expect before work begins.",
      },
      {
        heading: "Emergency Tree Removal",
        body: "Storms and high winds can cause trees to fall or become dangerous without warning. We provide fast emergency tree removal in Plant City and nearby areas to safely remove fallen or hazardous trees and prevent further damage.",
      },
    ],
    faqs: [
      { q: "Are you licensed and insured?", a: "Yes, we are fully licensed and insured for your protection." },
      { q: "Do you offer emergency tree removal?", a: "Yes, we provide fast emergency tree removal services in Plant City and nearby areas." },
      { q: "How long does tree removal take?", a: "Most jobs can be completed in a few hours, depending on the size and complexity of the tree." },
    ],
    hero: treeRemovalImg,
    body: treeRemovalBodyImg,
  },
  "tree-trimming": {
    slug: "tree-trimming",
    name: "Tree Trimming in Plant City, FL",
    shortName: "Tree Trimming",
    tagline: "Professional tree trimming and pruning to keep your trees healthy, safe, and looking their best.",
    metaTitle: "Tree Trimming in Plant City, FL | Tree Pruning | Joe's Tree Service",
    metaDescription: `Expert tree trimming and pruning in Plant City, Brandon & Lakeland. Licensed & insured. Free estimates. Call ${SITE.phone}.`,
    bullets: ["30+ Years Experience", "Licensed & Insured", "Storm Prep Trimming", "Free Estimates"],
    intro:
      "Regular tree trimming is essential for both safety and long-term tree health. Overgrown or weak branches can become dangerous, especially during storms. Our team handles everything from light pruning to large-scale trimming for mature trees near homes and structures. Every job is planned for safety, proper tree health, and long-lasting results.",
    whatWeDo: [
      "Structural pruning for shape and strength",
      "Canopy thinning to reduce wind resistance",
      "Deadwood and hazardous limb removal",
      "Palm tree trimming",
      "Overgrowth control near roofs and power lines",
      "Storm preparation trimming",
    ],
    sections: [
      {
        heading: "Why Tree Trimming Is Important",
        body: "Professional trimming removes dead or damaged branches, improves structure and stability, promotes healthy growth, reduces falling limb risk, and enhances your property's appearance. Proper trimming allows more sunlight and airflow, improving tree health in Florida's hot climate.",
      },
      {
        heading: "When Should You Trim Your Trees?",
        body: "You may need trimming if branches are too close to your home or roof, dead or damaged limbs are present, trees appear overgrown, or you're preparing for storm season. In Florida, trimming every 1–3 years helps keep trees healthy and reduces storm damage risk.",
      },
      {
        heading: "How Much Does Tree Trimming Cost?",
        body: "Trimming cost depends on tree size, number of trees, amount of work required, and accessibility. Most tree trimming services in Plant City typically range from $250 to $1,000+. We provide free, no-obligation estimates.",
      },
      {
        heading: "Tree Trimming for Storm Preparation",
        body: "Strong storms and hurricanes are common in the Plant City area. Proper trimming before storm season can reduce branch breakage, lower wind resistance in large trees, and help protect your home and vehicles.",
      },
    ],
    faqs: [
      { q: "How often should trees be trimmed?", a: "Most trees benefit from trimming every 1–3 years, depending on species and growth." },
      { q: "Do you offer free estimates?", a: "Yes, we provide free, no-obligation estimates for all tree trimming services." },
      { q: "Can trimming help prevent storm damage?", a: "Yes, proper trimming reduces the risk of branches breaking during storms." },
    ],
    hero: treeTrimmingImg,
    body: SITE_IMAGES.heroTrimming,
  },
};

export function getService(slug: string): ServiceData | undefined {
  return SERVICES[slug as ServiceSlug];
}
