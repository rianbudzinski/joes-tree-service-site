import { createFileRoute } from "@tanstack/react-router";
import treeRemoval from "@/assets/hero-tree-removal.jpg";
import { GalleryPage } from "@/views/gallery-page";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Florida Tree Removal & Land Clearing Projects | 3 Angels" },
      {
        name: "description",
        content:
          "Photos of recent tree removal, land clearing, forestry mulching and storm cleanup projects across Avon Park, Sebring and Central Florida.",
      },
      { property: "og:title", content: "Project Gallery | 3 Angels Lawn & Tree Care" },
      { property: "og:image", content: treeRemoval },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});
