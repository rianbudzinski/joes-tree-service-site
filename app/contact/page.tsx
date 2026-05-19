import { ContactPage } from "@/views/contact-page";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact 3 Angels Lawn & Tree Care | Free Estimates | 863-273-5509",
  description: `Request a free estimate for tree removal, land clearing or storm cleanup in Central Florida. Call ${SITE.phone} or submit a quote request online.`,
  canonical: "/contact",
  ogTitle: "Contact 3 Angels Lawn & Tree Care",
  ogDescription: "Free estimates for tree and land clearing work across Central Florida.",
});

export default function Page() {
  return <ContactPage />;
}
