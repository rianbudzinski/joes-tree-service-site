import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import heroImg from "@/assets/hero-service-areas.jpg";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { CtaBand } from "@/components/site/CtaBand";
import { AREAS } from "@/lib/areas-data";
import { AREA_LINKS, SITE } from "@/lib/site";

export const Route = createFileRoute("/service-areas/")({
  head: () => ({
    meta: [
      { title: "Service Areas | Central Florida Tree & Land Clearing | 3 Angels" },
      { name: "description", content: `Serving Avon Park, Sebring, Lake Placid, Highlands County and all of Central Florida. Call ${SITE.phone}.` },
      { property: "og:title", content: "Service Areas | 3 Angels Lawn & Tree Care" },
      { property: "og:description", content: "Tree service and land clearing across Highlands County and Central Florida." },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/service-areas" }],
  }),
  component: AreasIndex,
});

function AreasIndex() {
  return (
    <>
      <PageHero
        eyebrow="Where we work"
        image={heroImg}
        title={<>Proudly Serving <span className="text-gold">Central Florida</span></>}
        subtitle="From our home base in Avon Park, we cover Highlands County, southern Polk County, Okeechobee, Hardee and surrounding communities."
      />
      <TrustBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">Local coverage</div>
          <h2 className="font-display text-4xl text-forest-deep mb-3">Cities & counties we serve</h2>
          <p className="text-muted-foreground max-w-2xl mb-10">
            Click any area below for local tree service info, FAQs, and a free estimate request.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AREA_LINKS.map((a) => {
              const area = AREAS[a.slug];
              return (
                <Link key={a.slug} to="/service-areas/$slug" params={{ slug: a.slug }} className="group bg-card border border-border hover:border-gold p-6 rounded-sm transition-colors">
                  <div className="flex items-center gap-2 text-gold uppercase text-xs tracking-widest mb-2">
                    <MapPin className="size-3.5" /> Service Area
                  </div>
                  <div className="font-display text-2xl text-forest-deep group-hover:text-gold mb-2">{a.name}</div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{area.tagline}</p>
                  <div className="text-sm font-semibold text-forest-deep group-hover:text-gold flex items-center gap-1 uppercase tracking-wider">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
