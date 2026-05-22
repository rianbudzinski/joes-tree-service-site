import heroImg from "@/assets/hero-tree-removal.jpg";
import { HomePage } from "@/views/home-page";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Expert Tree Service in Plant City FL | Tree Removal and Trimming",
  description: `Reliable, affordable tree service in Plant City, FL — tree removal, trimming, stump grinding and emergency services. Licensed & insured. Call ${SITE.phone}.`,
  canonical: "/",
  ogTitle: `Tree Service Plant City FL | ${SITE.name}`,
  ogDescription:
    "Expert tree removal, tree trimming, stump grinding, and emergency tree services throughout Plant City, Brandon, and Lakeland.",
  ogImage: heroImg,
});

export default function Page() {
  return <HomePage />;
}
