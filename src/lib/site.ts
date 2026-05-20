/** Public path to the full logo (Open Graph / social share image) */
export const SITE_LOGO_PATH = "/Images/three_angels_tree_logo.png";

export const SITE = {
  name: "3 Angels Lawn & Tree Care",
  shortName: "3 Angels",
  phone: "863-273-5509",
  phoneHref: "tel:18632735509",
  hours: "Sunday - Thursday",
  city: "Avon Park",
  state: "FL",
  region: "Central Florida",
  tagline: "Honest work. Clean properties. Reliable service.",
} as const;

export const PRIMARY_SERVICES = [
  "Tree Removal",
  "Stump Grinding",
  "Land Clearing",
  "Tree Trimming",
  "Storm Cleanup",
  "Brush Cutting",
] as const;

export type ServiceSlug =
  | "tree-removal"
  | "stump-grinding"
  | "land-clearing"
  | "tree-trimming"
  | "storm-cleanup"
  | "brush-cutting"
  | "emergency-tree-service"
  | "lawn-care";

export type AreaSlug =
  | "avon-park"
  | "sebring"
  | "lake-placid"
  | "highlands-county"
  | "frostproof";

export const SERVICE_LINKS: { slug: ServiceSlug; name: string }[] = [
  { slug: "tree-removal", name: "Tree Removal" },
  { slug: "stump-grinding", name: "Stump Grinding" },
  { slug: "land-clearing", name: "Land Clearing" },
  { slug: "tree-trimming", name: "Tree Trimming" },
  { slug: "storm-cleanup", name: "Storm Cleanup" },
  { slug: "brush-cutting", name: "Brush Cutting" },
  { slug: "emergency-tree-service", name: "Emergency Tree Service" },
  { slug: "lawn-care", name: "Lawn Care" },
];

export const AREA_LINKS: { slug: AreaSlug; name: string }[] = [
  { slug: "avon-park", name: "Avon Park, FL" },
  { slug: "sebring", name: "Sebring, FL" },
  { slug: "lake-placid", name: "Lake Placid, FL" },
  { slug: "highlands-county", name: "Highlands County, FL" },
  { slug: "frostproof", name: "Frostproof, FL" },
];

/** Main site pages linked from the footer */
export const FOOTER_MAIN_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;
