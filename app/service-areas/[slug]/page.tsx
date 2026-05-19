import { notFound } from "next/navigation";
import { AreaPage } from "@/components/site/AreaPage";
import { AREAS } from "@/lib/areas-data";
import { imageSrc } from "@/lib/images";
import heroImg from "@/assets/hero-service-areas.jpg";
import bodyImg from "@/assets/hero-land-clearing.jpg";
import { buildMetadata } from "@/lib/seo";
import { AREA_LINKS, type AreaSlug } from "@/lib/site";

export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return AREA_LINKS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const area = AREAS[slug as AreaSlug];
  if (!area) return {};
  return buildMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    canonical: `/service-areas/${area.slug}`,
    ogTitle: area.metaTitle,
    ogDescription: area.metaDescription,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const area = AREAS[slug as AreaSlug];
  if (!area) notFound();

  return <AreaPage area={area} heroSrc={imageSrc(heroImg)} bodySrc={imageSrc(bodyImg)} />;
}
