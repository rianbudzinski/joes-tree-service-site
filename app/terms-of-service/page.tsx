import { TermsOfServicePage } from "@/views/terms-of-service-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service | 3 Angels Lawn & Tree Care",
  description: "Terms of service for 3 Angels Lawn & Tree Care.",
  canonical: "/terms-of-service",
});

export default function Page() {
  return <TermsOfServicePage />;
}
