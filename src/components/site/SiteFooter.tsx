import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { SITE, SERVICE_LINKS, AREA_LINKS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest-ink text-cream/80">
      <div className="bg-gold text-forest-ink">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display text-2xl font-semibold">Ready to clear your property?</div>
            <div className="text-sm opacity-80">Free estimates across {SITE.region}. Call or text today.</div>
          </div>
          <a
            href={SITE.phoneHref}
            className="bg-forest-ink text-cream hover:bg-forest-deep px-7 py-4 rounded-sm font-semibold flex items-center gap-3 shadow-elegant"
          >
            <Phone className="size-5" /> Call {SITE.phone}
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="size-10 rounded-sm bg-gold text-forest-ink font-display font-bold text-lg flex items-center justify-center">3</div>
            <div className="font-display text-cream text-lg">3 Angels</div>
          </div>
          <p className="text-sm leading-relaxed mb-4">
            Family-owned tree service and land clearing crew proudly serving Avon Park, Sebring, and all of Central Florida. Built on faith, focused on service.
          </p>
          <div className="flex gap-3">
            <a aria-label="Facebook" href="#" className="size-9 bg-forest border border-forest/60 rounded-sm flex items-center justify-center hover:bg-gold hover:text-forest-ink transition-colors">
              <Facebook className="size-4" />
            </a>
            <a aria-label="Instagram" href="#" className="size-9 bg-forest border border-forest/60 rounded-sm flex items-center justify-center hover:bg-gold hover:text-forest-ink transition-colors">
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <div className="text-gold uppercase text-xs tracking-widest mb-4">Services</div>
          <ul className="space-y-2 text-sm">
            {SERVICE_LINKS.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-gold">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-gold uppercase text-xs tracking-widest mb-4">Service Areas</div>
          <ul className="space-y-2 text-sm">
            {AREA_LINKS.map((a) => (
              <li key={a.slug}>
                <Link to="/service-areas/$slug" params={{ slug: a.slug }} className="hover:text-gold">{a.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-gold uppercase text-xs tracking-widest mb-4">Contact</div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Phone className="size-4 text-gold mt-0.5" />
              <a href={SITE.phoneHref} className="hover:text-gold">{SITE.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="size-4 text-gold mt-0.5" />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold break-all">{SITE.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="size-4 text-gold mt-0.5" />
              <span>{SITE.city}, {SITE.state}</span>
            </li>
          </ul>
          <div className="mt-6 text-gold uppercase text-xs tracking-widest mb-2">Quick Links</div>
          <ul className="space-y-1.5 text-sm">
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Request Estimate</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-forest/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved. Licensed &amp; Insured.</div>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-gold">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
