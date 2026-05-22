import Link from "next/link";
import { Check, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { QuoteForm } from "@/components/site/QuoteForm";
import { Faq } from "@/components/site/Faq";
import { SERVICE_LINKS, AREA_LINKS, SITE } from "@/lib/site";
import type { AreaData } from "@/lib/areas-data";

export function AreaPage({ area, heroSrc, bodySrc }: { area: AreaData; heroSrc: string; bodySrc: string }) {
  const others = AREA_LINKS.filter((a) => a.slug !== area.slug);
  const areaLabel = area.name.replace(", FL", "");

  return (
    <>
      <PageHero
        eyebrow="Service Area"
        image={heroSrc}
        title={area.headline}
        subtitle={area.intro.slice(0, 200) + (area.intro.length > 200 ? "…" : "")}
        bullets={area.bullets}
      />
      <TrustBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_400px] gap-12 items-start">
          <article className="space-y-8">
            <div>
              <div className="text-gold uppercase text-xs tracking-widest mb-3 flex items-center gap-2">
                <MapPin className="size-4" /> {area.name}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-forest-deep mb-5">
                Your local tree crew in {areaLabel}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{area.intro}</p>
            </div>

            <img
              src={bodySrc}
              alt={`Tree service in ${area.name} — ${SITE.name}`}
              className="w-full rounded-sm shadow-elegant aspect-[16/10] object-cover"
              loading="lazy"
            />

            {area.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="font-display text-2xl sm:text-3xl text-forest-deep mb-3">{sec.heading}</h2>
                <p className="text-muted-foreground leading-relaxed">{sec.body}</p>
              </div>
            ))}

            {area.neighborhoods.length > 0 && (
              <div className="bg-cream border border-border rounded-sm p-6 sm:p-8">
                <h3 className="font-display text-xl text-forest-deep mb-4">Neighborhoods we serve</h3>
                <ul className="flex flex-wrap gap-2">
                  {area.neighborhoods.map((n) => (
                    <li
                      key={n}
                      className="px-3 py-1.5 bg-card border border-border text-sm rounded-sm"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-cream border border-border rounded-sm p-6 sm:p-8">
              <h3 className="font-display text-xl text-forest-deep mb-4">
                Services in {areaLabel}
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {SERVICE_LINKS.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.path}
                    className="flex items-center gap-2 text-sm group hover:text-forest-deep"
                  >
                    <Check className="size-4 text-gold shrink-0" />
                    <span className="group-hover:underline">{s.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-forest-deep mb-5">FAQs</h2>
              <Faq items={area.faqs} />
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 self-start">
            <QuoteForm />
            <div className="bg-forest-deep text-cream p-6 rounded-sm">
              <div className="text-gold uppercase text-xs tracking-widest mb-2">Call now</div>
              <a href={SITE.phoneHref} className="flex items-center gap-3 text-2xl font-display font-semibold hover:text-gold">
                <Phone className="size-6" /> {SITE.phone}
              </a>
              <p className="text-sm text-cream/70 mt-3">
                Free estimates in {areaLabel} and across {SITE.region}.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream border-y border-border py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-gold uppercase text-xs tracking-widest mb-2">Other areas</div>
          <h2 className="font-display text-3xl text-forest-deep mb-6">We also serve</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((a) => (
              <Link
                key={a.slug}
                href={a.path}
                className="px-4 py-2 bg-card border border-border hover:border-gold hover:text-forest-deep text-sm rounded-sm transition-colors"
              >
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
