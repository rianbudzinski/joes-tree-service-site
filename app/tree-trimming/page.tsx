import { notFound } from "next/navigation";
import { ServicePage } from "@/components/site/ServicePage";
import { SERVICES } from "@/lib/services-data";
import { imageSrc } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

const SLUG = "tree-trimming" as const;
const CANONICAL = "/tree-trimming";

export async function generateMetadata() {
  const service = SERVICES[SLUG];
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    canonical: CANONICAL,
    ogTitle: service.metaTitle,
    ogDescription: service.metaDescription,
    ogImage: service.hero,
  });
}

export default function Page() {
  const service = SERVICES[SLUG];
  if (!service) notFound();

  return (
    <ServicePage
      service={{
        ...service,
        hero: imageSrc(service.hero),
        body: imageSrc(service.body),
      }}
    />
  );
}
