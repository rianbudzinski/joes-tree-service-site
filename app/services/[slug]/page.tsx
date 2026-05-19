import { notFound } from "next/navigation";
import { ServicePage } from "@/components/site/ServicePage";
import { SERVICES } from "@/lib/services-data";
import { imageSrc } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { SERVICE_LINKS, type ServiceSlug } from "@/lib/site";

export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICE_LINKS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    canonical: `/services/${service.slug}`,
    ogTitle: service.metaTitle,
    ogDescription: service.metaDescription,
    ogImage: service.hero,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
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
