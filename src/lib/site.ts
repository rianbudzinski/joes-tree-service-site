/** Default OG / share image */
export const SITE_OG_IMAGE = "/Images/Joes-Tree-Service-300x225.jpg";

export const SITE = {
  name: "Joe's Tree Service",
  shortName: "Joe's Tree Service",
  phone: "813-452-4910",
  phoneHref: "tel:18134524910",
  hours: "Open 24 Hours",
  city: "Plant City",
  state: "FL",
  region: "Plant City, Brandon & Lakeland",
  tagline: "Affordable, professional tree service you can trust.",
  address: "3008 N Maryland Ave Suite 1, Plant City, FL 33563",
  experience: "30+ years",
  social: {
    x: "https://x.com/JoesTreeServic4",
  },
} as const;

export type ServiceSlug = "tree-removal" | "tree-trimming";

export type AreaSlug = "plant-city" | "brandon" | "lakeland";

/** Paths match joestreeservice.net for SEO continuity */
export const SERVICE_LINKS: { slug: ServiceSlug; name: string; path: string }[] = [
  { slug: "tree-removal", name: "Tree Removal", path: "/tree-removal" },
  { slug: "tree-trimming", name: "Tree Trimming", path: "/tree-trimming" },
];

export const AREA_LINKS: { slug: AreaSlug; name: string; path: string }[] = [
  { slug: "plant-city", name: "Plant City, FL", path: "/tree-service-company-plant-city" },
  { slug: "brandon", name: "Brandon, FL", path: "/tree-service-tree-removal-brandon" },
  { slug: "lakeland", name: "Lakeland, FL", path: "/tree-service-tree-removal-lakeland-fl" },
];

export const FOOTER_MAIN_LINKS = [
  { href: "/", label: "Home" },
  { href: "/tree-removal", label: "Tree Removal" },
  { href: "/tree-trimming", label: "Tree Trimming" },
  { href: "/tree-service-company-plant-city", label: "Plant City" },
  { href: "/tree-service-tree-removal-brandon", label: "Brandon" },
  { href: "/tree-service-tree-removal-lakeland-fl", label: "Lakeland" },
  { href: "/contact", label: "Contact" },
] as const;
