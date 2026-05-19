import { createFileRoute, notFound } from "@tanstack/react-router";
import { AreaPage } from "@/components/site/AreaPage";
import { AREAS } from "@/lib/areas-data";
import heroImg from "@/assets/hero-service-areas.jpg";
import bodyImg from "@/assets/hero-land-clearing.jpg";
import { imageSrc } from "@/lib/images";
import type { AreaSlug } from "@/lib/site";

export const Route = createFileRoute("/service-areas/$slug")({
  loader: ({ params }) => {
    const slug = params.slug as AreaSlug;
    const area = AREAS[slug];
    if (!area) throw notFound();
    return { area };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const a = loaderData.area;
    return {
      meta: [
        { title: a.metaTitle },
        { name: "description", content: a.metaDescription },
        { property: "og:title", content: a.metaTitle },
        { property: "og:description", content: a.metaDescription },
        { property: "og:url", content: `/service-areas/${a.slug}` },
      ],
      links: [{ rel: "canonical", href: `/service-areas/${a.slug}` }],
    };
  },
  component: AreaRoute,
});

function AreaRoute() {
  const { area } = Route.useLoaderData();
  return <AreaPage area={area} heroSrc={imageSrc(heroImg)} bodySrc={imageSrc(bodyImg)} />;
}
