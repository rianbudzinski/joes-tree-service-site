import heroImg from "@/assets/hero-tree-removal.jpg";
import { ServicesIndexPage } from "@/views/services-index-page";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Tree & Land Services | Central Florida | 3 Angels Lawn & Tree Care",
  description: `Tree removal, land clearing, trimming, storm cleanup, forestry mulching and more in ${SITE.region}. Licensed & insured. Call ${SITE.phone}.`,
  canonical: "/services",
  ogTitle: "Tree & Land Services | 3 Angels Lawn & Tree Care",
  ogDescription: "Full-service tree care and land clearing for Avon Park, Sebring, and all of Central Florida.",
  ogImage: heroImg,
});

export default function Page() {
  return <ServicesIndexPage />;
}
