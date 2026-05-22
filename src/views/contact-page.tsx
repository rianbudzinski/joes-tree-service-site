import { MapPin, Phone, Clock } from "lucide-react";
import heroImg from "@/assets/hero-tree-removal.jpg";
import contactBodyImg from "@/assets/hero-about.jpg";
import { staticSrc } from "@/lib/utils";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { QuoteForm } from "@/components/site/QuoteForm";
import { SITE } from "@/lib/site";

export function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        image={heroImg}
        title={<>Request a <span className="text-gold">Free Estimate</span></>}
        subtitle="Call or fill out the form and we'll get back to you fast with honest pricing for tree removal or trimming."
      />
      <TrustBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
          <div>
            <div className="text-gold uppercase text-xs tracking-widest mb-2">Contact info</div>
            <h2 className="font-display text-4xl text-forest-deep mb-6">We&apos;re here to help</h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Based in Plant City and serving Plant City, Brandon, and Lakeland. Whether you need tree removal,
              trimming, or emergency storm cleanup, we&apos;ll give you a fair quote — no pressure, no surprises.
            </p>

            <img
              src={staticSrc(contactBodyImg)}
              alt={`${SITE.name} on a tree removal job`}
              className="mb-8 max-w-xl w-full rounded-sm shadow-elegant aspect-[16/10] object-cover"
              loading="lazy"
            />

            <div className="grid sm:grid-cols-2 gap-5 max-w-xl">
              <ContactBlock icon={Phone} label="Phone" value={SITE.phone} href={SITE.phoneHref} />
              <ContactBlock icon={MapPin} label="Address" value={SITE.address} />
              <ContactBlock icon={Clock} label="Hours" value={SITE.hours} />
            </div>

            <div className="mt-10 bg-cream border border-border rounded-sm p-6">
              <div className="text-gold uppercase text-xs tracking-widest mb-2">Emergency tree service?</div>
              <p className="text-sm text-muted-foreground mb-3">
                If a tree is on a structure or blocking your driveway, call us directly — we prioritize emergencies
                in Plant City and surrounding areas.
              </p>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 bg-forest-deep text-cream px-5 py-3 rounded-sm font-semibold"
              >
                <Phone className="size-4" /> Call {SITE.phone}
              </a>
            </div>
          </div>
          <div className="w-full self-start lg:sticky lg:top-28">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactBlock({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="bg-card border border-border rounded-sm p-5">
      <div className="flex items-center gap-2 text-gold uppercase text-xs tracking-widest mb-2">
        <Icon className="size-4" /> {label}
      </div>
      {href ? (
        <a href={href} className="font-display text-xl text-forest-deep hover:text-gold">
          {value}
        </a>
      ) : (
        <div className="font-display text-lg text-forest-deep leading-snug">{value}</div>
      )}
    </div>
  );
}
