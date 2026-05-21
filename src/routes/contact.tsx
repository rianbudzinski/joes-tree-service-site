import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-tree-removal.jpg";
import { ContactPage } from "@/views/contact-page";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact 3 Angels Lawn & Tree Care | Free Estimates | 863-452-7969" },
      {
        name: "description",
        content: `Request a free estimate for tree removal, land clearing or storm cleanup in Central Florida. Call ${SITE.phone} or submit a quote request online.`,
      },
      { property: "og:title", content: "Contact 3 Angels Lawn & Tree Care" },
      {
        property: "og:description",
        content: "Free estimates for tree and land clearing work across Central Florida.",
      },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});
