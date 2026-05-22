import { AreaPage } from "@/components/site/AreaPage";
import { AREAS } from "@/lib/areas-data";
import { imageSrc } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

const SLUG = "lakeland" as const;
const CANONICAL = "/tree-service-tree-removal-lakeland-fl";

export async function generateMetadata() {
  const area = AREAS[SLUG];
  return buildMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    canonical: CANONICAL,
    ogTitle: area.metaTitle,
    ogDescription: area.metaDescription,
    ogImage: area.hero,
  });
}

export default function Page() {
  const area = AREAS[SLUG];
  return (
    <AreaPage
      area={area}
      heroSrc={imageSrc(area.hero)}
      bodySrc={imageSrc(area.body)}
    />
  );
}
