import heroImg from "@/assets/hero-service-areas.jpg";
import { ServiceAreasIndexPage } from "@/views/service-areas-index-page";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Service Areas | Central Florida Tree & Land Clearing | 3 Angels",
  description: `Serving Avon Park, Sebring, Lake Placid, Highlands County and all of Central Florida. Call ${SITE.phone}.`,
  canonical: "/service-areas",
  ogTitle: "Service Areas | 3 Angels Lawn & Tree Care",
  ogDescription: "Tree service and land clearing across Highlands County and Central Florida.",
  ogImage: heroImg,
});

export default function Page() {
  return <ServiceAreasIndexPage />;
}
