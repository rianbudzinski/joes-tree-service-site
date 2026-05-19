import { staticSrc } from "@/lib/utils";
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

export function GalleryPage() {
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
                <img src={staticSrc(it.src)} alt="" className="size-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
