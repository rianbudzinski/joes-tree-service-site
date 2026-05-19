import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPolicyPage } from "@/views/privacy-policy-page";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | 3 Angels Lawn & Tree Care" },
      { name: "description", content: "Privacy policy for 3 Angels Lawn & Tree Care." },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: PrivacyPolicyPage,
});
