import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const pages = [
  { route: "src/routes/about.tsx", view: "src/views/about-page.tsx", exportName: "AboutPage", fn: "AboutPage" },
  { route: "src/routes/contact.tsx", view: "src/views/contact-page.tsx", exportName: "ContactPage", fn: "ContactPage" },
  { route: "src/routes/gallery.tsx", view: "src/views/gallery-page.tsx", exportName: "GalleryPage", fn: "GalleryPage" },
  { route: "src/routes/service-areas.index.tsx", view: "src/views/service-areas-index-page.tsx", exportName: "ServiceAreasIndexPage", fn: "AreasIndex" },
  { route: "src/routes/privacy-policy.tsx", view: "src/views/privacy-policy-page.tsx", exportName: "PrivacyPolicyPage", fn: "PrivacyPage" },
  { route: "src/routes/terms-of-service.tsx", view: "src/views/terms-of-service-page.tsx", exportName: "TermsOfServicePage", fn: "TermsPage" },
  { route: "src/routes/index.tsx", view: "src/views/home-page.tsx", exportName: "HomePage", fn: "HomePage" },
];

function transform(src, exportName, fn) {
  const routeIdx = src.indexOf("export const Route");
  const fnIdx = src.indexOf(`function ${fn}(`);
  if (routeIdx === -1 || fnIdx === -1) {
    throw new Error(`Could not parse ${exportName}`);
  }

  let imports = src.slice(0, routeIdx);
  imports = imports.replace(/^import \{ createFileRoute(?:, Link)? \} from "@tanstack\/react-router";\r?\n/gm, "");
  imports = imports.replace(/^import \{ createFileRoute, Link \} from "@tanstack\/react-router";\r?\n/gm, "");

  const routeBlockEnd = src.indexOf("});\n\n", routeIdx);
  const middle =
    routeBlockEnd !== -1 ? src.slice(routeBlockEnd + 4, fnIdx) : "";

  let body = src.slice(fnIdx);
  body = body.replace(new RegExp(`^function ${fn}\\(`), `export function ${exportName}(`);

  let out = `${imports}import Link from "next/link";\n\n${middle}${body}`;
  out = out.replace(/<Link\s+to="\/contact"/g, '<Link href="/contact"');
  out = out.replace(/<Link\s+to="\/gallery"/g, '<Link href="/gallery"');
  out = out.replace(/<Link\s+to="\/about"/g, '<Link href="/about"');
  out = out.replace(
    /<Link key=\{(\w+)\} to="\/services\/\$slug" params=\{\{ slug: \1 \}\}/g,
    "<Link key={$1} href={`/services/${$1}`}",
  );
  out = out.replace(
    /<Link key=\{(\w+)\.slug\} to="\/services\/\$slug" params=\{\{ slug: \1\.slug \}\}/g,
    "<Link key={$1.slug} href={`/services/${$1.slug}`}",
  );
  out = out.replace(
    /<Link key=\{(\w+)\.slug\} to="\/service-areas\/\$slug" params=\{\{ slug: \1\.slug \}\}/g,
    "<Link key={$1.slug} href={`/service-areas/${$1.slug}`}",
  );
  return out;
}

for (const { route, view, exportName, fn } of pages) {
  const src = fs.readFileSync(path.join(root, route), "utf8");
  fs.writeFileSync(path.join(root, view), transform(src, exportName, fn));
  console.log("wrote", view);
}
