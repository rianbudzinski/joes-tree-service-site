import heroImg from "@/assets/hero-tree-removal.jpg";
import { HomePage } from "@/views/home-page";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Tree Removal & Land Clearing in Central Florida | 3 Angels Lawn & Tree",
  description: `Professional tree removal, land clearing, tree trimming and storm cleanup in Avon Park, Sebring and Central Florida. Licensed & insured. Call ${SITE.phone}.`,
  canonical: "/",
  ogTitle: "Tree Removal & Land Clearing in Central Florida | 3 Angels",
  ogDescription:
    "Family-owned tree service serving Avon Park, Sebring, Lake Placid and all of Highlands County.",
  ogImage: heroImg,
});

export default function Page() {
  return <HomePage />;
}
