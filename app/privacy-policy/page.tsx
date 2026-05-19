import { PrivacyPolicyPage } from "@/views/privacy-policy-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | 3 Angels Lawn & Tree Care",
  description: "Privacy policy for 3 Angels Lawn & Tree Care.",
  canonical: "/privacy-policy",
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
