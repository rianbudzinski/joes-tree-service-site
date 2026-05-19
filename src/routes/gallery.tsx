import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-forestry-mulching.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import treeRemoval from "@/assets/hero-tree-removal.jpg";
import landClearing from "@/assets/hero-land-clearing.jpg";
import storm from "@/assets/hero-storm-cleanup.jpg";
import trim from "@/assets/hero-tree-trimming.jpg";
import brush from "@/assets/hero-brush-clearing.jpg";
import emergency from "@/assets/hero-emergency.jpg";
import crew from "@/assets/crew.jpg";
import about from "@/assets/hero-about.jpg";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Florida Tree Removal & Land Clearing Projects | 3 Angels" },
      { name: "description", content: "Photos of recent tree removal, land clearing, forestry mulching and storm cleanup projects across Avon Park, Sebring and Central Florida." },
      { property: "og:title", content: "Project Gallery | 3 Angels Lawn & Tree Care" },
      { property: "og:image", content: treeRemoval },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const ITEMS = [
  { src: treeRemoval, label: "Oak Removal — Avon Park", span: "col-span-2 row-span-2" },
  { src: g1, label: "Land Clearing — Before & After" },
  { src: landClearing, label: "Acreage Clearing — Highlands County" },
  { src: g4, label: "Forestry Mulching — Sebring" },
  { src: storm, label: "Hurricane Cleanup — Lake Placid", span: "col-span-2" },
  { src: trim, label: "Tree Trimming — Bartow" },
  { src: brush, label: "Brush Clearing — Frostproof" },
  { src: g2, label: "Dump Trailer Haul — Wauchula" },
  { src: g3, label: "Stump Grinding" },
  { src: emergency, label: "Emergency Response", span: "col-span-2" },
  { src: crew, label: "The 3 Angels Crew" },
  { src: about, label: "Florida Ranch Property" },
];

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        image={treeRemoval}
        title={<>Our Work Speaks <span className="text-gold">for Itself</span></>}
        subtitle="Real Central Florida properties — overgrown lots transformed, storm damage cleared, and trees brought down safely."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3">
            {ITEMS.map((it, i) => (
              <figure key={i} className={`relative overflow-hidden rounded-sm group ${it.span ?? ""}`}>
                <img src={it.src} alt={it.label} className="size-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-ink/85 via-forest-ink/0 to-transparent" />
                <figcaption className="absolute bottom-3 left-3 right-3 text-cream font-display text-base">{it.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
