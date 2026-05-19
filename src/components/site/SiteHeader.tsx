"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { SiteLogo } from "@/components/site/SiteLogo";
import { SITE, SERVICE_LINKS } from "@/lib/site";

const NAV = [
  { href: "/", label: "Home", exact: true },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

function navLinkClass(pathname: string, href: string, exact?: boolean) {
  const active = exact
    ? pathname === href
    : pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  return active
    ? "text-gold border-b-2 border-gold pb-0.5 text-sm font-medium uppercase tracking-wider whitespace-nowrap"
    : "text-cream/85 hover:text-gold text-sm font-medium uppercase tracking-wider whitespace-nowrap";
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [servicesOpen]);

  return (
    <header className="sticky top-0 z-50 bg-forest-ink/95 backdrop-blur border-b border-forest/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-6 xl:gap-8 py-4 min-h-[5.5rem]">
          <Link href="/" className="shrink-0 self-center" aria-label={`${SITE.name} home`}>
            <SiteLogo variant="header" />
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 xl:gap-x-6 gap-y-2 relative z-[60] min-w-0">
            {NAV.slice(0, 1).map((n) => (
              <Link key={n.href} href={n.href} className={navLinkClass(pathname, n.href, n.exact)}>
                {n.label}
              </Link>
            ))}
            <div ref={servicesRef} className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((v) => !v)}
                className="text-cream/85 hover:text-gold text-sm font-medium uppercase tracking-wider flex items-center gap-1 whitespace-nowrap"
              >
                Services
                <ChevronDown className={`size-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full z-[70] w-64 pt-1">
                  <div className="bg-forest-deep border border-forest rounded-sm shadow-elegant py-2 max-h-[70vh] overflow-y-auto">
                    {SERVICE_LINKS.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block px-4 py-2 text-sm text-cream/85 hover:bg-forest hover:text-gold"
                        onClick={() => setServicesOpen(false)}
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {NAV.slice(1).map((n) => (
              <Link key={n.href} href={n.href} className={navLinkClass(pathname, n.href, n.exact)}>
                {n.label}
              </Link>
            ))}
          </nav>

          <a
            href={SITE.phoneHref}
            className="shrink-0 self-center inline-flex items-center gap-2 bg-gold hover:bg-gold-soft text-forest-ink px-4 xl:px-5 py-2.5 rounded-sm font-semibold transition-colors shadow-gold whitespace-nowrap text-sm xl:text-base"
          >
            <Phone className="size-4 shrink-0" />
            <span className="font-bold">{SITE.phone}</span>
          </a>
        </div>

        <div className="lg:hidden flex items-center justify-between gap-3 py-3 min-h-[4.5rem]">
          <Link href="/" className="shrink-0 min-w-0" aria-label={`${SITE.name} home`}>
            <SiteLogo variant="header" />
          </Link>
          <button
            type="button"
            className="shrink-0 text-cream p-2"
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
                key={n.href}
                href={n.href}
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
                  href={`/services/${s.slug}`}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-cream/80 text-sm"
                >
                  {s.name}
                </Link>
              ))}
            </div>
            <Link
              href="/gallery"
              onClick={() => setOpen(false)}
              className="py-3 text-cream/90 hover:text-gold border-b border-forest text-sm uppercase tracking-wider"
            >
              Gallery
            </Link>
            <a
              href={SITE.phoneHref}
              className="mt-4 flex items-center justify-center gap-2 bg-gold text-forest-ink py-3 rounded-sm font-semibold whitespace-nowrap"
            >
              <Phone className="size-5" /> {SITE.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
