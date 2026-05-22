import type { Metadata } from "next";
import type { ImageSource } from "@/lib/images";
import { imageSrc } from "@/lib/images";
import { SITE, SITE_OG_IMAGE } from "@/lib/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

export function absoluteUrl(path: string): string {
  if (!siteUrl) return path;
  const base = siteUrl.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export type PageSeo = {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: ImageSource;
};

function ogImageUrl(image?: ImageSource): string | undefined {
  if (!image) return undefined;
  const src = imageSrc(image);
  return src.startsWith("http") ? src : absoluteUrl(src);
}

export function buildMetadata(seo: PageSeo): Metadata {
  const canonical = seo.canonical ?? "/";
  const ogImage = ogImageUrl(seo.ogImage) ?? absoluteUrl(SITE_OG_IMAGE);

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical },
    openGraph: {
      title: seo.ogTitle ?? seo.title,
      description: seo.ogDescription ?? seo.description,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle ?? seo.title,
      description: seo.ogDescription ?? seo.description,
      images: [ogImage],
    },
  };
}

export const rootMetadata: Metadata = {
  title: {
    default: `Expert Tree Service in Plant City FL | ${SITE.name}`,
    template: `%s | ${SITE.shortName}`,
  },
  description: `Reliable tree removal, trimming, stump grinding and emergency tree service in Plant City, Brandon and Lakeland. Licensed & insured. Call ${SITE.phone}.`,
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    images: [{ url: SITE_OG_IMAGE, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    images: [SITE_OG_IMAGE],
  },
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "3008 N Maryland Ave Suite 1",
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    postalCode: "33563",
    addressCountry: "US",
  },
  openingHours: "Mo-Su 00:00-24:00",
  areaServed: ["Plant City, FL", "Brandon, FL", "Lakeland, FL"],
  url: siteUrl || undefined,
};
