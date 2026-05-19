import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-about.jpg";
import { AboutPage } from "@/views/about-page";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About 3 Angels Lawn & Tree Care | Avon Park, FL Family-Owned" },
      {
        name: "description",
        content:
          "Family-owned, faith-driven tree service and land clearing company based in Avon Park, FL. Serving Central Florida with honest pricing and reliable work.",
      },
      { property: "og:title", content: "About 3 Angels Lawn & Tree Care" },
      {
        property: "og:description",
        content: "Family-owned, faith-driven tree and land clearing company in Avon Park, FL.",
      },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});
