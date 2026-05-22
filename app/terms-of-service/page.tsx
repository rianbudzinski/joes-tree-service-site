import { TermsOfServicePage } from "@/views/terms-of-service-page";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: `Terms of Service | ${SITE.name}`,
  description: `Terms of service for ${SITE.name}.`,
  canonical: "/terms-of-service",
});

export default function Page() {
  return <TermsOfServicePage />;
}
