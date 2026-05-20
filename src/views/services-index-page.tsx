import { staticSrc } from "@/lib/utils";
import { ArrowRight, Trees, Shovel, Scissors, Zap, Sprout, Leaf, CircleDot } from "lucide-react";
import heroImg from "@/assets/hero-tree-removal.jpg";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { SERVICES } from "@/lib/services-data";
import { SERVICE_LINKS, SITE } from "@/lib/site";
import { SITE_BODY_IMAGES } from "@/lib/site-images";
import Link from "next/link";

const ICONS: Record<string, typeof Trees> = {
  "tree-removal": Trees,
  "stump-grinding": CircleDot,
  "land-clearing": Shovel,
  "tree-trimming": Scissors,
  "storm-cleanup": Zap,
  "brush-cutting": Sprout,
  "emergency-tree-service": Zap,
  "lawn-care": Leaf,
};

export function ServicesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        image={heroImg}
        title={
          <>
            Tree & Land Services in <span className="text-gold">Central Florida</span>
          </>
        }
        subtitle={`Licensed, insured crews for tree removal, land clearing, storm response, and more — serving ${SITE.region} from our home base in Avon Park.`}
        bullets={["Free estimates", "Licensed & insured", "Fast response", "Honest pricing"]}
      />
      <TrustBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">Our services</div>
          <h2 className="font-display text-4xl text-forest-deep mb-3">Everything we offer</h2>
          <p className="text-muted-foreground max-w-2xl mb-10">
            Select a service below to learn what we handle, see FAQs, and request a free estimate.
          </p>

          <img
            src={SITE_BODY_IMAGES.servicesOverview}
            alt="Completed tree and landscaping work in Central Florida"
            className="mb-10 w-full max-w-4xl rounded-sm shadow-elegant aspect-[16/10] object-cover"
            loading="lazy"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_LINKS.map(({ slug }) => {
              const s = SERVICES[slug];
              const Icon = ICONS[slug] ?? Trees;
              return (
                <Link
                  key={slug}
                  href={`/services/${slug}`}
                  className="group relative overflow-hidden rounded-sm bg-card border border-border hover:border-gold transition-colors"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={staticSrc(s.hero)}
                      alt={s.shortName}
                      className="size-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-ink/90 via-forest-ink/20 to-transparent" />
                    <div className="absolute top-4 left-4 size-12 rounded-sm bg-gold/95 flex items-center justify-center">
                      <Icon className="size-6 text-forest-ink" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="font-display text-cream text-2xl">{s.shortName}</div>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{s.tagline}</p>
                    <div className="mt-4 text-sm font-semibold text-forest-deep group-hover:text-gold flex items-center gap-1 uppercase tracking-wider">
                      Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-forest-deep text-cream hover:bg-forest-ink px-6 py-4 rounded-sm font-semibold uppercase tracking-wider text-sm"
            >
              Request a free estimate <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
