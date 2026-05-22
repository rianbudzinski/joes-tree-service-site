/** Images in /public/Images and bundled @/assets */

export const IMAGES_DIR = "/Images";

export function publicImage(file: string): string {
  return `${IMAGES_DIR}/${file}`;
}

export const SITE_IMAGES = {
  og: publicImage("Joes-Tree-Service-300x225.jpg"),
  heroHome: publicImage("treeservice-300x240.jpg"),
  heroTrimming: publicImage("tree-trimming-equipment.jpg"),
  aboutJoe: publicImage("Joes-Tree-Service-300x225.jpg"),
  contactPhoto: publicImage("Joes-Tree-Service-300x225.jpg"),
} as const;

export type GalleryImage = { src: string; alt: string; span?: string };

export const SITE_GALLERY_IMAGES: GalleryImage[] = [
  { src: publicImage("Joes-Tree-Service-300x225.jpg"), alt: "Joe's Tree Service crew", span: "col-span-2 row-span-2" },
  { src: publicImage("tree-trimming-equipment.jpg"), alt: "Tree trimming equipment" },
  { src: publicImage("treeservice-300x240.jpg"), alt: "Tree service in Plant City" },
  { src: publicImage("3_angels_tree_tree_removal_1.jpg"), alt: "Tree removal project" },
  { src: publicImage("3_angels_tree_tree_removal_after.jpg"), alt: "After tree removal cleanup" },
  { src: publicImage("3_angels_tree_tree_removal_trimming_after.jpg"), alt: "After tree trimming" },
];

/** Legacy view shims — prefer SITE_IMAGES in new code */
export const SITE_BODY_IMAGES = {
  aboutCrew: SITE_IMAGES.aboutJoe,
  contactPhoto: SITE_IMAGES.contactPhoto,
  homeAboutBefore: publicImage("3_angels_tree_before_tree_removal_landscaping_tree_removal_2.jpg"),
  homeAboutAfter: publicImage("3_angels_tree_after_tree_removal_landscaping_2.jpg"),
} as const;
