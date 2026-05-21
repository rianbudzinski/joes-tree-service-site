import Link from "next/link";
import { Check, Phone, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Faq } from "@/components/site/Faq";
import { AREA_LINKS, SERVICE_LINKS, SITE } from "@/lib/site";
import type { ServiceData } from "@/lib/services-data";
import { cn } from "@/lib/utils";

export type ServicePageData = Omit<ServiceData, "hero" | "body"> & { hero: string; body: string };

export function ServicePage({ service }: { service: ServicePageData }) {
  const others = SERVICE_LINKS.filter((s) => s.slug !== service.slug).slice(0, 5);

  return (
    <>
      <PageHero
        eyebrow={service.shortName}
        image={service.hero}
        title={service.name}
        subtitle={service.tagline}
        bullets={service.bullets}
      />
      <TrustBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_400px] gap-12 items-start">
          <article className="space-y-10">
            <div>
              <div className="text-gold uppercase text-xs tracking-widest mb-3">About this service</div>
              <h2 className="font-display text-3xl sm:text-4xl text-forest-deep mb-5">
                Professional {service.shortName} You Can Count On
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{service.intro}</p>
            </div>

            <img
              src={service.body}
              alt={`${service.shortName} project — 3 Angels Lawn & Tree Care`}
              className={cn(
                "w-full rounded-sm shadow-elegant",
                service.slug === "storm-cleanup" ||
                service.slug === "brush-cutting" ||
                service.slug === "land-clearing"
                  ? "h-auto"
                  : "aspect-[16/10] object-cover object-center",
              )}
              loading="lazy"
            />

            <div className="bg-cream border border-border rounded-sm p-6 sm:p-8">
              <h3 className="font-display text-xl text-forest-deep mb-4">What we handle</h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {service.whatWeDo.map((w) => (
                  <li key={w} className="flex items-start gap-2 text-sm">
                    <Check className="size-4 text-gold mt-0.5 shrink-0" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="font-display text-2xl sm:text-3xl text-forest-deep mb-3">{sec.heading}</h2>
                <p className="text-muted-foreground leading-relaxed">{sec.body}</p>
              </div>
            ))}

            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-forest-deep mb-5">
                Frequently Asked Questions
              </h2>
              <Faq items={service.faqs} />
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 self-start">
            <QuoteForm />
            <div className="bg-forest-deep text-cream p-6 rounded-sm">
              <div className="text-gold uppercase text-xs tracking-widest mb-2">Or call us</div>
              <a href={SITE.phoneHref} className="flex items-center gap-3 text-2xl font-display font-semibold hover:text-gold">
                <Phone className="size-6" /> {SITE.phone}
              </a>
              <p className="text-sm text-cream/70 mt-3">
                We answer the phone. Real estimates from real people in {SITE.region}.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream py-16 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">Serving</div>
          <h2 className="font-display text-3xl text-forest-deep mb-6">
            {service.shortName} across Central Florida
          </h2>
          <div className="flex flex-wrap gap-2">
            {AREA_LINKS.map((a) => (
              <Link
                key={a.slug}
                href={`/service-areas/${a.slug}`}
                className="px-4 py-2 bg-card border border-border hover:border-gold hover:text-forest-deep text-sm rounded-sm transition-colors"
              >
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">More services</div>
          <h2 className="font-display text-3xl text-forest-deep mb-8">Other things we do</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="group bg-card border border-border hover:border-gold p-5 rounded-sm transition-colors"
              >
                <div className="font-display text-forest-deep group-hover:text-gold">{o.name}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  Learn more <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
