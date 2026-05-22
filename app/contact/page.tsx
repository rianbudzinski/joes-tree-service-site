import { ContactPage } from "@/views/contact-page";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: `Contact ${SITE.name} | Free Estimates | ${SITE.phone}`,
  description: `Request a free estimate for tree removal or trimming in Plant City, Brandon, and Lakeland. Call ${SITE.phone} or submit a quote request online.`,
  canonical: "/contact",
  ogTitle: `Contact ${SITE.name}`,
  ogDescription: "Free estimates for tree removal and trimming across Plant City, Brandon, and Lakeland.",
});

export default function Page() {
  return <ContactPage />;
}
