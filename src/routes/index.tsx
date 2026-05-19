import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-tree-removal.jpg";
import { HomePage } from "@/views/home-page";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tree Removal & Land Clearing in Central Florida | 3 Angels Lawn & Tree" },
      {
        name: "description",
        content: `Professional tree removal, land clearing, tree trimming and storm cleanup in Avon Park, Sebring and Central Florida. Licensed & insured. Call ${SITE.phone}.`,
      },
      { property: "og:title", content: "Tree Removal & Land Clearing in Central Florida | 3 Angels" },
      {
        property: "og:description",
        content: "Family-owned tree service serving Avon Park, Sebring, Lake Placid and all of Highlands County.",
      },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});
