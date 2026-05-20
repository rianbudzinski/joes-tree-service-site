import { staticSrc } from "@/lib/utils";
import { ArrowRight, Check, Phone, Trees, Shovel, Scissors, Zap, Sprout, CircleDot } from "lucide-react";
import heroImg from "@/assets/hero-tree-removal.jpg";
import { SITE_BODY_IMAGES } from "@/lib/site-images";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { SERVICES } from "@/lib/services-data";
import { AREA_LINKS, SITE } from "@/lib/site";

import Link from "next/link";

const ICONS: Record<string, typeof Trees> = {
  "tree-removal": Trees,
  "stump-grinding": CircleDot,
  "land-clearing": Shovel,
  "tree-trimming": Scissors,
  "storm-cleanup": Zap,
  "brush-cutting": Sprout,
};

export function HomePage() {
  const featured = ["tree-removal","stump-grinding","land-clearing","tree-trimming","storm-cleanup","brush-cutting"] as const;

  return (
    <>
      <PageHero
        size="xl"
        eyebrow="Licensed & Insured"
        image={heroImg}
        title={<>Professional Tree Removal & <span className="text-gold">Land Clearing</span> in Central Florida</>}
        subtitle={`Honest work, reliable crews, and clean properties — proudly serving Avon Park, Sebring and all of Highlands County. Call or text ${SITE.phone} for a free estimate today.`}
        bullets={["Tree Removal", "Land Clearing", "Storm Cleanup", "Brush Cutting"]}
      />
      <TrustBar />

      {/* Services grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="text-gold uppercase text-xs tracking-widest mb-2">What we do</div>
              <h2 className="font-display text-4xl text-forest-deep">Services We Offer</h2>
            </div>
            <Link href="/services" className="text-sm uppercase tracking-wider font-semibold text-forest-deep hover:text-gold flex items-center gap-1">
              All Services <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((slug) => {
              const s = SERVICES[slug];
              const Icon = ICONS[slug] ?? Trees;
              return (
                <Link key={slug} href={`/services/${slug}`} className="group relative overflow-hidden rounded-sm bg-card border border-border hover:border-gold transition-colors">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={staticSrc(s.hero)} alt={s.shortName} className="size-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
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
        </div>
      </section>

      {/* About */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-gold uppercase text-xs tracking-widest mb-2">About 3 Angels</div>
            <h2 className="font-display text-4xl text-forest-deep mb-5">
              Built on Faith. <br/>Focused on Service.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              3 Angels Lawn & Tree Care is a family-owned company built on hard work, honesty, and a commitment to doing the job right. We treat every property like it's our own — and every customer like family.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Based in Avon Park, FL, we've spent years serving Highlands County and the surrounding Central Florida communities with reliable tree care, land clearing, and storm response.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {[
                { t: "Faith Driven", d: "Built on integrity" },
                { t: "Family Owned", d: "Local Florida crew" },
                { t: "Customer First", d: "Your satisfaction" },
              ].map((v) => (
                <div key={v.t} className="border-l-2 border-gold pl-3">
                  <div className="font-semibold text-forest-deep text-sm uppercase tracking-wider">{v.t}</div>
                  <div className="text-xs text-muted-foreground">{v.d}</div>
                </div>
              ))}
            </div>
            <Link href="/about" className="inline-flex items-center gap-1 text-forest-deep font-semibold hover:text-gold uppercase tracking-wider text-sm">
              Read our story <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-xl lg:max-w-none mx-auto w-full">
            <figure className="relative overflow-hidden rounded-sm shadow-elegant">
              <span className="absolute top-3 left-3 z-10 bg-forest-ink/90 text-cream text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-sm">
                Before
              </span>
              <img
                src={SITE_BODY_IMAGES.homeAboutBefore}
                alt="Backyard before tree removal and landscaping — leaning pine tree"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
            </figure>
            <figure className="relative overflow-hidden rounded-sm shadow-elegant">
              <span className="absolute top-3 left-3 z-10 bg-gold text-forest-ink text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-sm">
                After
              </span>
              <img
                src={SITE_BODY_IMAGES.homeAboutAfter}
                alt="Same backyard after tree removal and cleanup"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-forest-band text-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">Why Choose Us</div>
          <h2 className="font-display text-4xl mb-10">The Local Florida Tree Crew You Can Trust</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              ["Fast Response Times", "We answer the phone and show up when we say we will — including emergencies."],
              ["Professional Equipment", "Bucket trucks, tractors, skid steers, dump trailers and mulchers for any job size."],
              ["Safety Focused", "Licensed, insured, and trained crews who put safety first on every property."],
              ["Honest, Fair Pricing", "Free written estimates. No high-pressure sales. No surprise add-ons."],
              ["Experienced Crew", "Years of Central Florida tree, land clearing, and storm response under our belt."],
              ["Local Florida Experts", "We live here. We know Avon Park, Sebring, and Highlands County like home."],
            ].map(([t, d]) => (
              <div key={t} className="border border-forest p-6 rounded-sm bg-forest-ink/40">
                <div className="size-10 rounded-sm bg-gold text-forest-ink flex items-center justify-center mb-4">
                  <Check className="size-5" />
                </div>
                <div className="font-display text-xl mb-2">{t}</div>
                <div className="text-sm text-cream/75 leading-relaxed">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">Service Areas</div>
          <h2 className="font-display text-4xl text-forest-deep mb-3">Proudly Serving Central Florida</h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            Based in Avon Park, we cover Highlands County and surrounding communities — from the ranch country south to the citrus belt north.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {AREA_LINKS.map((a) => (
              <Link key={a.slug} href={`/service-areas/${a.slug}`} className="group flex items-center justify-between p-4 bg-card border border-border hover:border-gold rounded-sm">
                <span className="font-display text-lg text-forest-deep group-hover:text-gold">{a.name}</span>
                <ArrowRight className="size-4 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
