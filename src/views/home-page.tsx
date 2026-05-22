import { staticSrc } from "@/lib/utils";
import { ArrowRight, Check, Phone, Trees, Scissors } from "lucide-react";
import heroImg from "@/assets/hero-tree-removal.jpg";
import { SITE_IMAGES } from "@/lib/site-images";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { SERVICES } from "@/lib/services-data";
import { AREA_LINKS, SERVICE_LINKS, SITE } from "@/lib/site";

import Link from "next/link";

const ICONS = {
  "tree-removal": Trees,
  "tree-trimming": Scissors,
} as const;

export function HomePage() {
  const featured = SERVICE_LINKS.map((l) => l.slug);

  return (
    <>
      <PageHero
        size="xl"
        eyebrow="Licensed & Insured"
        image={heroImg}
        title={
          <>
            Tree Service Plant City FL | <span className="text-gold">Removal & Trimming</span>
          </>
        }
        subtitle={`Looking for reliable, affordable tree service in Plant City, FL? ${SITE.name} provides expert tree removal, trimming, stump grinding, and emergency services throughout Plant City, Brandon, and Lakeland. Call ${SITE.phone} for a free estimate.`}
        bullets={["30+ Years Experience", "Licensed & Insured", "Free Estimates", "Emergency Service"]}
      />
      <TrustBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="text-center mb-10 max-w-2xl">
            <div className="text-gold uppercase text-xs tracking-widest mb-2">Our services</div>
            <h2 className="font-display text-4xl text-forest-deep">Tree Removal & Tree Trimming</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl w-full mx-auto">
            {featured.map((slug) => {
              const s = SERVICES[slug];
              const link = SERVICE_LINKS.find((l) => l.slug === slug)!;
              const Icon = ICONS[slug];
              return (
                <Link
                  key={slug}
                  href={link.path}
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
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="text-gold uppercase text-xs tracking-widest mb-2">About us</div>
            <h2 className="font-display text-4xl text-forest-deep mb-5">Professional Tree Service You Can Trust</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              With over 30 years of experience, Joe&apos;s Tree Service helps homeowners and businesses keep their
              properties safe, clean, and beautiful. Whether you need a hazardous tree removed or routine maintenance,
              our licensed and insured crew is ready to help.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Tree care is not just about appearance — it&apos;s about protecting your home and property. Overgrown,
              damaged, or unstable trees can pose serious risks. Our trained crew uses proper equipment and techniques
              to handle every job safely and efficiently.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {[
                { t: "30+ Years", d: "Local experience" },
                { t: "Licensed", d: "Fully insured" },
                { t: "Free Quotes", d: "Honest pricing" },
              ].map((v) => (
                <div key={v.t} className="border-l-2 border-gold pl-3">
                  <div className="font-semibold text-forest-deep text-sm uppercase tracking-wider">{v.t}</div>
                  <div className="text-xs text-muted-foreground">{v.d}</div>
                </div>
              ))}
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 bg-gold text-forest-ink px-6 py-3 rounded-sm font-semibold hover:bg-gold-soft"
            >
              <Phone className="size-5" /> Call {SITE.phone}
            </a>
          </div>
          <div className="flex flex-col gap-4 max-w-xs sm:max-w-sm w-full mx-auto lg:ml-auto lg:mr-0 lg:pl-6 xl:pl-10">
            <img
              src={SITE_IMAGES.aboutJoe}
              alt="Joe's Tree Service crew at work"
              className="w-full rounded-sm shadow-elegant aspect-[4/3] object-cover"
              loading="lazy"
            />
            <img
              src={SITE_IMAGES.heroTrimming}
              alt="Tree trimming equipment"
              className="w-full rounded-sm shadow-elegant aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-forest-band text-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">Why choose us</div>
          <h2 className="font-display text-4xl mb-10">Why Plant City Homeowners Trust Joe&apos;s Tree Service</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              ["Fully Licensed & Insured", "Peace of mind from start to finish on every job."],
              ["Experienced Local Experts", "We understand Central Florida trees and storm risks."],
              ["Fast Response Times", "Emergency and routine service when you need it."],
              ["Affordable, Upfront Pricing", "Free estimates with honest, transparent quotes."],
              ["Modern Equipment", "Safe removal near homes, fences, and power lines."],
              ["Complete Cleanup", "We leave your property clean and safe after every job."],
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

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">Service areas</div>
          <h2 className="font-display text-4xl text-forest-deep mb-3">Plant City, Brandon & Lakeland</h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            We regularly complete tree removal and trimming throughout Plant City neighborhoods including Walden Lake,
            Downtown Plant City, and Turkey Creek — plus Brandon and Lakeland.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {AREA_LINKS.map((a) => (
              <Link
                key={a.slug}
                href={a.path}
                className="group flex items-center justify-between p-4 bg-card border border-border hover:border-gold rounded-sm"
              >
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
