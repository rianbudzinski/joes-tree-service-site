import { PrivacyPolicyPage } from "@/views/privacy-policy-page";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: `Privacy Policy | ${SITE.name}`,
  description: `Privacy policy for ${SITE.name}.`,
  canonical: "/privacy-policy",
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
