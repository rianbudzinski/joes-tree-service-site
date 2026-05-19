/** Public path to the full logo (Open Graph / social share image) */
export const SITE_LOGO_PATH = "/Images/three_angels_tree_logo.png";

export const SITE = {
  name: "3 Angels Lawn & Tree Care",
  shortName: "3 Angels",
  phone: "863-273-5509",
  phoneHref: "tel:18632735509",
  hours: "24/7 Sunday – Thursday",
  city: "Avon Park",
  state: "FL",
  region: "Central Florida",
  tagline: "Honest work. Clean properties. Reliable service.",
} as const;

export const PRIMARY_SERVICES = [
  "Tree Removal",
  "Land Clearing",
  "Tree Trimming",
  "Storm Cleanup",
  "Brush Clearing",
  "Forestry Mulching",
] as const;

export type ServiceSlug =
  | "tree-removal"
  | "land-clearing"
  | "tree-trimming"
  | "storm-cleanup"
  | "brush-clearing"
  | "forestry-mulching"
  | "emergency-tree-service"
  | "lawn-maintenance";

export type AreaSlug =
  | "avon-park"
  | "sebring"
  | "lake-placid"
  | "highlands-county"
  | "frostproof"
  | "wauchula"
  | "okeechobee"
  | "bartow"
  | "lakeland";

export const SERVICE_LINKS: { slug: ServiceSlug; name: string }[] = [
  { slug: "tree-removal", name: "Tree Removal" },
  { slug: "land-clearing", name: "Land Clearing" },
  { slug: "tree-trimming", name: "Tree Trimming" },
  { slug: "storm-cleanup", name: "Storm Cleanup" },
  { slug: "brush-clearing", name: "Brush Clearing" },
  { slug: "forestry-mulching", name: "Forestry Mulching" },
  { slug: "emergency-tree-service", name: "Emergency Tree Service" },
  { slug: "lawn-maintenance", name: "Lawn Maintenance" },
];

export const AREA_LINKS: { slug: AreaSlug; name: string }[] = [
  { slug: "avon-park", name: "Avon Park, FL" },
  { slug: "sebring", name: "Sebring, FL" },
  { slug: "lake-placid", name: "Lake Placid, FL" },
  { slug: "highlands-county", name: "Highlands County, FL" },
  { slug: "frostproof", name: "Frostproof, FL" },
  { slug: "wauchula", name: "Wauchula, FL" },
  { slug: "okeechobee", name: "Okeechobee, FL" },
  { slug: "bartow", name: "Bartow, FL" },
  { slug: "lakeland", name: "Lakeland, FL" },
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
