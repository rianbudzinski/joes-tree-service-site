import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { localBusinessJsonLd, rootMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata = rootMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <div className="min-h-screen flex flex-col overflow-x-clip w-full">
          <SiteHeader />
          <main className="flex-1 min-w-0 overflow-x-clip">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
