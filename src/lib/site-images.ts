/** Customer photos in /public/Images (served at /Images/...) */

export const IMAGES_DIR = "/Images";

const GALLERY_FILES = [
  "3_angels_tree_tree_brush.jpg",
  "3_angels_tree_tree_removal_1.jpg",
  "3_angels_tree_tree_removal_2.jpg",
  "3_angels_tree_tree_removal_3.jpg",
  "3_angels_tree_tree_removal_4.jpg",
  "3_angels_tree_tree_removal_5.jpg",
  "3_angels_tree_tree_removal_after.jpg",
  "3_angels_tree_tree_removal_after_2.jpg",
  "3_angels_tree_tree_removal_after_3.jpg",
  "3_angels_tree_tree_removal_before.jpg",
  "3_angels_tree_tree_removal_before_2.jpg",
  "3_angels_tree_tree_removal_before_3.jpg",
  "3_angels_tree_tree_removal_bushes.jpg",
  "3_angels_tree_tree_removal_climbing_tree.jpg",
  "3_angels_tree_tree_removal_climbing_tree_2.jpg",
  "3_angels_tree_tree_removal_cut_wood.jpg",
  "3_angels_tree_tree_removal_emergency.jpg",
  "3_angels_tree_tree_removal_front_yard_after_1.jpg",
  "3_angels_tree_tree_removal_front_yard_after_2.jpg",
  "3_angels_tree_tree_removal_landcaping.jpg",
  "3_angels_tree_tree_removal_landscaping.jpg",
  "3_angels_tree_tree_removal_landscaping_2.jpg",
  "3_angels_tree_tree_removal_landscaping_tree_removal.jpg",
  "3_angels_tree_tree_removal_landscaping_tree_removal_2.jpg",
  "3_angels_tree_tree_removal_mulching.jpg",
  "3_angels_tree_tree_removal_possible_hero.jpg",
  "3_angels_tree_tree_removal_side_yard_work.jpg",
  "3_angels_tree_tree_removal_stumps.jpg",
  "3_angels_tree_tree_removal_stumps_2.jpg",
  "3_angels_tree_tree_removal_stumps_3.jpg",
  "3_angels_tree_tree_removal_stumps_hero.jpg",
  "3_angels_tree_tree_removal_trimming.jpg",
  "3_angels_tree_tree_removal_trimming_after.jpg",
  "3_angels_tree_tree_removal_trimming_before.jpg",
] as const;

function labelFromFilename(file: string): string {
  return file
    .replace(/^3_angels_tree_/, "")
    .replace(/\.(jpe?g|png|webp)$/i, "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function publicImage(file: string): string {
  return `${IMAGES_DIR}/${file}`;
}

export type SiteGalleryImage = { src: string; alt: string; span?: string };

export const SITE_GALLERY_IMAGES: SiteGalleryImage[] = GALLERY_FILES.map((file, i) => ({
  src: publicImage(file),
  alt: `3 Angels Lawn & Tree Care — ${labelFromFilename(file)}`,
  ...(i === 0 ? { span: "col-span-2 row-span-2" } : {}),
}));

/** In-page body photos (not heroes or per-service body slots in services-data) */
export const SITE_BODY_IMAGES = {
  homeAboutBefore: publicImage("3_angels_tree_before_tree_removal_landscaping_tree_removal_2.jpg"),
  homeAboutAfter: publicImage("3_angels_tree_after_tree_removal_landscaping_2.jpg"),
  aboutCrew: publicImage("3_angels_tree_tree_removal_climbing_tree.jpg"),
  contactPhoto: publicImage("3_angels_tree_tree_removal_climbing_tree_2.jpg"),
} as const;

/** Service page heroes from /public/Images */
export const SERVICE_HERO_IMAGES = {
  stumpGrinding: publicImage("stump_grinding_hero_new.jpg"),
  brushCutting: publicImage("brush_cutting_hero.png"),
} as const;

/** Service page in-content photos */
export const SERVICE_BODY_IMAGES = {
  landClearing: publicImage("3_angels_tree_tree_removal_after_3.jpg"),
  treeTrimming: publicImage("3_angels_tree_tree_removal_trimming_after.jpg"),
  lawnCare: publicImage("3_angels_tree_tree_removal_bushes.jpg"),
  stumpGrinding: publicImage("3_angels_tree_tree_removal_stumps.jpg"),
  stormCleanup: publicImage("3_angels_tree_tree_removal_emergency.jpg"),
  brushCutting: publicImage("brush_cutting_main_body.jpg"),
} as const;
