import { createFileRoute } from "@tanstack/react-router";
import { TermsOfServicePage } from "@/views/terms-of-service-page";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service | 3 Angels Lawn & Tree Care" },
      { name: "description", content: "Terms of service for 3 Angels Lawn & Tree Care." },
    ],
    links: [{ rel: "canonical", href: "/terms-of-service" }],
  }),
  component: TermsOfServicePage,
});
