import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import { SiteLogo } from "@/components/site/SiteLogo";
import { SITE, FOOTER_MAIN_LINKS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest-ink text-cream/80">
      <div className="bg-gold text-forest-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display text-2xl font-semibold">Need help with your Florida property?</div>
            <div className="text-sm opacity-80">
              Free estimates across {SITE.region}. Call or text {SITE.phone} today.
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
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

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link href="/" className="inline-block mb-5" aria-label={`${SITE.name} home`}>
            <SiteLogo variant="footer" />
          </Link>
          <p className="text-sm leading-relaxed">
            Family-owned tree service and land clearing crew proudly serving Avon Park, Sebring, and all of
            Central Florida. Built on faith, focused on service.
          </p>
        </div>

        <div>
          <div className="text-gold uppercase text-xs tracking-widest mb-4">Pages</div>
          <ul className="space-y-2 text-sm">
            {FOOTER_MAIN_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-gold uppercase text-xs tracking-widest mb-4">Contact</div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="size-4 text-gold mt-0.5 shrink-0" />
              <a href={SITE.phoneHref} className="hover:text-gold">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="size-4 text-gold mt-0.5 shrink-0" />
              <span>
                {SITE.city}, {SITE.state}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="size-4 text-gold mt-0.5 shrink-0" />
              <span>{SITE.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-forest/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <div>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved. Licensed &amp; Insured.
          </div>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-gold">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
