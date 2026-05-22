"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { SITE, SERVICE_LINKS, AREA_LINKS } from "@/lib/site";

function navLinkClass(pathname: string, href: string, exact?: boolean) {
  const active = exact
    ? pathname === href
    : pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  return active
    ? "text-gold border-b-2 border-gold pb-0.5 text-sm font-medium uppercase tracking-wider whitespace-nowrap"
    : "text-cream/85 hover:text-gold text-sm font-medium uppercase tracking-wider whitespace-nowrap";
}

function dropdownNavClass(pathname: string, paths: string[]) {
  const active = paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  return active
    ? "text-gold border-b-2 border-gold pb-0.5 text-sm font-medium uppercase tracking-wider whitespace-nowrap flex items-center gap-1"
    : "text-cream/85 hover:text-gold text-sm font-medium uppercase tracking-wider whitespace-nowrap flex items-center gap-1";
}

function BrandMark() {
  return (
    <span className="font-display text-lg sm:text-xl lg:text-2xl text-cream font-semibold tracking-tight leading-tight">
      {SITE.name}
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);

  const servicePaths = SERVICE_LINKS.map((s) => s.path);
  const areaPaths = AREA_LINKS.map((a) => a.path);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setAreasOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      setServicesOpen(false);
      setAreasOpen(false);
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full overflow-x-clip bg-forest-ink/95 backdrop-blur border-b border-forest/40">
      <div className="mx-auto max-w-7xl w-full min-w-0 px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-6 xl:gap-8 py-4 min-h-[5.5rem]">
          <Link href="/" className="shrink-0 self-center" aria-label={`${SITE.name} home`}>
            <BrandMark />
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 xl:gap-x-6 gap-y-2 relative z-[60] min-w-0">
            <Link href="/" className={navLinkClass(pathname, "/", true)}>
              Home
            </Link>

            <div className="relative group">
              <span className={dropdownNavClass(pathname, servicePaths)}>
                Service
                <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </span>
              <div
                className="absolute left-1/2 -translate-x-1/2 top-full z-[70] w-56 pt-2 hidden group-hover:block"
                role="menu"
              >
                <div className="bg-forest-deep border border-forest rounded-sm shadow-elegant py-2">
                  {SERVICE_LINKS.map((s) => (
                    <Link
                      key={s.slug}
                      href={s.path}
                      role="menuitem"
                      className="block px-4 py-2 text-sm text-cream/85 hover:bg-forest hover:text-gold"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative group">
              <span className={dropdownNavClass(pathname, areaPaths)}>
                Areas
                <ChevronDown className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </span>
              <div
                className="absolute left-1/2 -translate-x-1/2 top-full z-[70] w-56 pt-2 hidden group-hover:block"
                role="menu"
              >
                <div className="bg-forest-deep border border-forest rounded-sm shadow-elegant py-2">
                  {AREA_LINKS.map((a) => (
                    <Link
                      key={a.slug}
                      href={a.path}
                      role="menuitem"
                      className="block px-4 py-2 text-sm text-cream/85 hover:bg-forest hover:text-gold"
                    >
                      {a.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/contact" className={navLinkClass(pathname, "/contact")}>
              Contact
            </Link>
          </nav>

          <a
            href={SITE.phoneHref}
            className="shrink-0 self-center inline-flex items-center gap-2 bg-gold hover:bg-gold-soft text-forest-ink px-4 xl:px-5 py-2.5 rounded-sm font-semibold transition-colors shadow-gold whitespace-nowrap text-sm xl:text-base"
          >
            <Phone className="size-4 shrink-0" />
            <span className="font-bold">{SITE.phone}</span>
          </a>
        </div>

        <div className="lg:hidden grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 min-h-[4.5rem]">
          <Link
            href="/"
            className="min-w-0 justify-self-start flex justify-start items-center"
            aria-label={`${SITE.name} home`}
          >
            <BrandMark />
          </Link>
          <button
            type="button"
            className="shrink-0 inline-flex items-center justify-center size-11 rounded-sm border border-cream/25 bg-forest-deep text-cream hover:bg-forest hover:border-gold/50 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="lg:hidden bg-forest-deep border-t border-forest max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
        >
          <nav className="px-4 py-4 flex flex-col">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="py-3 text-cream/90 hover:text-gold border-b border-forest text-sm uppercase tracking-wider"
            >
              Home
            </Link>

            <div className="border-b border-forest">
              <button
                type="button"
                className="flex w-full items-center justify-between py-3 text-cream/90 hover:text-gold text-sm uppercase tracking-wider"
                onClick={() => setAreasOpen((v) => !v)}
                aria-expanded={areasOpen}
              >
                Areas
                <ChevronDown
                  className={`size-4 shrink-0 transition-transform duration-200 ${areasOpen ? "rotate-180" : ""}`}
                />
              </button>
              {areasOpen &&
                AREA_LINKS.map((a) => (
                  <Link
                    key={a.slug}
                    href={a.path}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 pl-2 text-cream/80 text-sm hover:text-gold"
                  >
                    {a.name}
                  </Link>
                ))}
            </div>

            <div className="border-b border-forest">
              <button
                type="button"
                className="flex w-full items-center justify-between py-3 text-cream/90 hover:text-gold text-sm uppercase tracking-wider"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
              >
                Service
                <ChevronDown
                  className={`size-4 shrink-0 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {servicesOpen &&
                SERVICE_LINKS.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.path}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 pl-2 text-cream/80 text-sm hover:text-gold"
                  >
                    {s.name}
                  </Link>
                ))}
            </div>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="py-3 text-cream/90 hover:text-gold border-b border-forest text-sm uppercase tracking-wider"
            >
              Contact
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
