import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import heroImg from "@/assets/hero-tree-removal.jpg";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { QuoteForm } from "@/components/site/QuoteForm";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact 3 Angels Lawn & Tree Care | Free Estimates | 863-273-5509" },
      { name: "description", content: `Request a free estimate for tree removal, land clearing or storm cleanup in Central Florida. Call ${SITE.phone} or submit a quote request online.` },
      { property: "og:title", content: "Contact 3 Angels Lawn & Tree Care" },
      { property: "og:description", content: "Free estimates for tree and land clearing work across Central Florida." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        image={heroImg}
        title={<>Request a <span className="text-gold">Free Estimate</span></>}
        subtitle="Call, text, or fill out the form and we'll get back to you fast with honest pricing."
      />
      <TrustBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-12">
          <div>
            <div className="text-gold uppercase text-xs tracking-widest mb-2">Contact info</div>
            <h2 className="font-display text-4xl text-forest-deep mb-6">We're here to help</h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Based in Avon Park and serving all of Central Florida. Whether you need a single tree removed or a full acreage cleared, we'll give you a fair, written quote — no pressure, no surprises.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 max-w-xl">
              <ContactBlock icon={Phone} label="Phone" value={SITE.phone} href={SITE.phoneHref} />
              <ContactBlock icon={Mail} label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
              <ContactBlock icon={MapPin} label="Location" value="Avon Park, FL" />
              <ContactBlock icon={Clock} label="Hours" value="Mon–Sat, 7am–7pm" />
            </div>

            <div className="mt-10 bg-cream border border-border rounded-sm p-6">
              <div className="text-gold uppercase text-xs tracking-widest mb-2">Emergency tree service?</div>
              <p className="text-sm text-muted-foreground mb-3">
                If a tree is on a structure or blocking your driveway, call us directly — we prioritize emergencies across Central Florida.
              </p>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 bg-forest-deep text-cream px-5 py-3 rounded-sm font-semibold">
                <Phone className="size-4" /> Call {SITE.phone}
              </a>
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}

function ContactBlock({ icon: Icon, label, value, href }: { icon: typeof Phone; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-3 p-4 bg-card border border-border rounded-sm hover:border-gold transition-colors">
      <div className="size-10 rounded-sm bg-forest-deep text-gold flex items-center justify-center shrink-0">
        <Icon className="size-5" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="font-semibold text-forest-deep">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
