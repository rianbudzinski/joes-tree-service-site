import treeRemoval from "@/assets/hero-tree-removal.jpg";
import { GalleryPage } from "@/views/gallery-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery | Florida Tree Removal & Land Clearing Projects | 3 Angels",
  description:
    "Photos of recent tree removal, land clearing, forestry mulching and storm cleanup projects across Avon Park, Sebring and Central Florida.",
  canonical: "/gallery",
  ogTitle: "Project Gallery | 3 Angels Lawn & Tree Care",
  ogImage: treeRemoval,
});

export default function Page() {
  return <GalleryPage />;
}
