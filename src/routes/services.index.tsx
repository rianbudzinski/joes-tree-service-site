import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-tree-removal.jpg";
import { ServicesIndexPage } from "@/views/services-index-page";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Tree & Land Services | Central Florida | 3 Angels Lawn & Tree Care" },
      {
        name: "description",
        content: `Tree removal, land clearing, trimming, storm cleanup, forestry mulching and more in ${SITE.region}. Licensed & insured. Call ${SITE.phone}.`,
      },
      { property: "og:title", content: "Tree & Land Services | 3 Angels Lawn & Tree Care" },
      {
        property: "og:description",
        content: "Full-service tree care and land clearing for Avon Park, Sebring, and all of Central Florida.",
      },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesIndexPage,
});
