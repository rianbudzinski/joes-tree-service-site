import type { MetadataRoute } from "next";
import { AREA_LINKS, SERVICE_LINKS } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about",
    "/services",
    "/contact",
    "/gallery",
    "/service-areas",
    "/privacy-policy",
    "/terms-of-service",
  ];

  const now = new Date();

  return [
    ...staticPaths.map((path) => ({
      url: path || "/",
      lastModified: now,
      changeFrequency: "weekly" as const,
    })),
    ...SERVICE_LINKS.map((s) => ({
      url: `/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
    })),
    ...AREA_LINKS.map((a) => ({
      url: `/service-areas/${a.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
    })),
  ];
}
