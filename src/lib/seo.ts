import type { Metadata } from "next";
import type { ImageSource } from "@/lib/images";
import { imageSrc } from "@/lib/images";
import { SITE, SITE_LOGO_PATH } from "@/lib/site";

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
  const ogImage = ogImageUrl(SITE_LOGO_PATH);

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical },
    openGraph: {
      title: seo.ogTitle ?? seo.title,
      description: seo.ogDescription ?? seo.description,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle ?? seo.title,
      description: seo.ogDescription ?? seo.description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export const rootMetadata: Metadata = {
  title: {
    default: `${SITE.name} | Tree Removal & Land Clearing in Central Florida`,
    template: `%s | ${SITE.shortName}`,
  },
  description: `Family-owned tree removal, land clearing, and storm cleanup in Avon Park, Sebring and Central Florida. Licensed & insured. Call ${SITE.phone}.`,
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: SITE_LOGO_PATH,
  },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    images: [
      {
        url: SITE_LOGO_PATH,
        alt: SITE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [SITE_LOGO_PATH],
  },
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Avon Park",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: [
    "Avon Park, FL",
    "Sebring, FL",
    "Lake Placid, FL",
    "Highlands County, FL",
    "Frostproof, FL",
    "Wauchula, FL",
    "Okeechobee, FL",
    "Bartow, FL",
    "Lakeland, FL",
  ],
};
