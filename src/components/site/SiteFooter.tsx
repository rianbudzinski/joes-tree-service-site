import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import { SITE, SERVICE_LINKS, AREA_LINKS } from "@/lib/site";

function FooterLinkList({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <div className="text-gold uppercase text-xs tracking-widest mb-4">{title}</div>
      <ul className="space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-gold transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const companyLinks = [
    { href: "/", label: "Home" },
    { href: "/contact", label: "Contact" },
  ] as const;

  return (
    <footer className="bg-forest-ink text-cream/80">
      <div className="bg-gold text-forest-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <div className="font-display text-2xl font-semibold">Need affordable tree service?</div>
            <div className="text-sm opacity-80">
              Free estimates across {SITE.region}. Call {SITE.phone} today.
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={SITE.phoneHref}
              className="bg-forest-ink text-cream hover:bg-forest-deep px-7 py-4 rounded-sm font-semibold flex items-center gap-3 shadow-elegant"
            >
              <Phone className="size-5" /> Call {SITE.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center px-7 py-4 rounded-sm border-2 border-forest-ink/80 text-forest-ink hover:bg-forest-ink hover:text-cream font-semibold uppercase tracking-wider text-sm transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="inline-block mb-4 font-display text-2xl text-cream font-semibold hover:text-gold transition-colors"
            >
              {SITE.name}
            </Link>
            <p className="text-sm leading-relaxed max-w-md">
              With over {SITE.experience} of experience, Joe&apos;s Tree Service helps homeowners and businesses in
              Plant City, Brandon, and Lakeland keep properties safe, clean, and beautiful. Licensed and insured.
            </p>
            <a
              href={SITE.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm font-medium hover:text-gold transition-colors"
            >
              Follow on X →
            </a>
          </div>

          <div className="lg:col-span-2">
            <FooterLinkList title="Services" links={SERVICE_LINKS.map((s) => ({ href: s.path, label: s.name }))} />
          </div>

          <div className="lg:col-span-2">
            <FooterLinkList
              title="Service Areas"
              links={AREA_LINKS.map((a) => ({ href: a.path, label: a.name.replace(", FL", "") }))}
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <div className="text-gold uppercase text-xs tracking-widest mb-4">Contact</div>
            <ul className="space-y-3 text-sm mb-6">
              <li className="flex items-start gap-2.5">
                <Phone className="size-4 text-gold mt-0.5 shrink-0" />
                <a href={SITE.phoneHref} className="font-semibold text-cream hover:text-gold transition-colors">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 text-gold mt-0.5 shrink-0" />
                <span className="leading-relaxed">{SITE.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="size-4 text-gold mt-0.5 shrink-0" />
                <span>{SITE.hours}</span>
              </li>
            </ul>
            <FooterLinkList title="Company" links={companyLinks} />
          </div>
        </div>
      </div>

      <div className="border-t border-forest/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved. Licensed &amp; Insured.
          </div>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
