import { Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

export function CtaBand({ heading, subtext }: { heading?: string; subtext?: string }) {
  return (
    <section className="bg-forest-band text-cream py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl mb-3">
            {heading ?? "Need help with your property?"}
          </h2>
          <p className="text-cream/80 max-w-2xl">
            {subtext ??
              `Call or text ${SITE.phone} for a free, honest estimate anywhere in ${SITE.region}. We answer the phone and we show up on time.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-3 bg-gold text-forest-ink hover:bg-gold-soft px-6 py-4 rounded-sm font-semibold shadow-gold"
          >
            <Phone className="size-5" />
            {SITE.phone}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center px-6 py-4 rounded-sm border-2 border-cream/70 text-cream hover:bg-cream hover:text-forest-ink font-semibold uppercase tracking-wider text-sm"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
