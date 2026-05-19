import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { SITE, SERVICE_LINKS } from "@/lib/site";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/service-areas", label: "Service Areas" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-forest-ink/95 backdrop-blur border-b border-forest/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="size-11 rounded-sm bg-gold flex items-center justify-center font-display text-forest-ink font-bold text-xl shadow-gold">
              3
            </div>
            <div className="leading-tight">
              <div className="text-cream font-display text-lg font-semibold tracking-wide">
                3 ANGELS
              </div>
              <div className="text-gold text-[10px] tracking-[0.2em] uppercase">
                Lawn &amp; Tree Care
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV.slice(0, 1).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-cream/85 hover:text-gold text-sm font-medium uppercase tracking-wider"
                activeProps={{ className: "text-gold border-b-2 border-gold pb-1" }}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="text-cream/85 hover:text-gold text-sm font-medium uppercase tracking-wider flex items-center gap-1">
                Services <ChevronDown className="size-3.5" />
              </button>
              {servicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64">
                  <div className="bg-forest-deep border border-forest rounded-sm shadow-elegant py-2">
                    {SERVICE_LINKS.map((s) => (
                      <Link
                        key={s.slug}
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="block px-4 py-2 text-sm text-cream/85 hover:bg-forest hover:text-gold"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {NAV.slice(1).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-cream/85 hover:text-gold text-sm font-medium uppercase tracking-wider"
                activeProps={{ className: "text-gold border-b-2 border-gold pb-1" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <a
            href={SITE.phoneHref}
            className="hidden md:flex items-center gap-3 bg-gold hover:bg-gold-soft text-forest-ink px-5 py-3 rounded-sm font-semibold transition-colors shadow-gold"
          >
            <Phone className="size-5" />
            <div className="leading-tight text-left">
              <div className="text-base font-bold">{SITE.phone}</div>
              <div className="text-[10px] tracking-widest uppercase">Tap to Call</div>
            </div>
          </a>

          <button
            className="lg:hidden text-cream p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-forest-deep border-t border-forest">
          <nav className="px-4 py-4 flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3 text-cream/90 hover:text-gold border-b border-forest text-sm uppercase tracking-wider"
              >
                {n.label}
              </Link>
            ))}
            <div className="py-3 border-b border-forest">
              <div className="text-gold text-xs uppercase tracking-widest mb-2">Services</div>
              {SERVICE_LINKS.map((s) => (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-cream/80 text-sm"
                >
                  {s.name}
                </Link>
              ))}
            </div>
            <a
              href={SITE.phoneHref}
              className="mt-4 flex items-center justify-center gap-2 bg-gold text-forest-ink py-3 rounded-sm font-semibold"
            >
              <Phone className="size-5" /> {SITE.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
