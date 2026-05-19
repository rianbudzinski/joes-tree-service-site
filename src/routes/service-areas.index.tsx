import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-service-areas.jpg";
import { ServiceAreasIndexPage } from "@/views/service-areas-index-page";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/service-areas/")({
  head: () => ({
    meta: [
      { title: "Service Areas | Central Florida Tree & Land Clearing | 3 Angels" },
      {
        name: "description",
        content: `Serving Avon Park, Sebring, Lake Placid, Highlands County and all of Central Florida. Call ${SITE.phone}.`,
      },
      { property: "og:title", content: "Service Areas | 3 Angels Lawn & Tree Care" },
      {
        property: "og:description",
        content: "Tree service and land clearing across Highlands County and Central Florida.",
      },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/service-areas" }],
  }),
  component: ServiceAreasIndexPage,
});
