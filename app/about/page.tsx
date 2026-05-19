import heroImg from "@/assets/hero-about.jpg";
import { AboutPage } from "@/views/about-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About 3 Angels Lawn & Tree Care | Avon Park, FL Family-Owned",
  description:
    "Family-owned, faith-driven tree service and land clearing company based in Avon Park, FL. Serving Central Florida with honest pricing and reliable work.",
  canonical: "/about",
  ogTitle: "About 3 Angels Lawn & Tree Care",
  ogDescription: "Family-owned, faith-driven tree and land clearing company in Avon Park, FL.",
  ogImage: heroImg,
});

export default function Page() {
  return <AboutPage />;
}
