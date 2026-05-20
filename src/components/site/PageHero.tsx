import { Phone } from "lucide-react";
import Link from "next/link";
import type { ImageSource } from "@/lib/images";
import { imageSrc } from "@/lib/images";
import { SITE } from "@/lib/site";
import type { ReactNode } from "react";

interface PageHeroProps {
  image: ImageSource;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  bullets?: string[];
  size?: "lg" | "xl";
  showPhone?: boolean;
  imagePosition?: string;
}

export function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
  bullets,
  size = "lg",
  showPhone = true,
  imagePosition = "center",
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-x-clip ${size === "xl" ? "min-h-[88vh]" : "min-h-[60vh]"} flex items-center`}
    >
      <img
        src={imageSrc(image)}
        alt=""
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: imagePosition }}
        loading="eager"
        decoding="sync"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-ink/30 via-transparent to-forest-ink/60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl text-cream">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 text-gold uppercase text-xs tracking-[0.25em] mb-5 border border-gold/40 px-3 py-1.5 rounded-sm">
              {eyebrow}
            </div>
          )}
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg text-cream/85 max-w-2xl leading-relaxed">{subtitle}</p>
          )}
          {bullets && (
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm uppercase tracking-wider text-gold font-medium">
              {bullets.map((b, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-gold" />
                  {b}
                </span>
              ))}
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            {showPhone && (
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-3 bg-gold text-forest-ink hover:bg-gold-soft px-6 py-4 rounded-sm font-semibold shadow-gold transition-colors"
              >
                <Phone className="size-5" />
                <span className="leading-tight text-left">
                  <span className="block text-lg font-bold">{SITE.phone}</span>
                  <span className="block text-[10px] tracking-widest uppercase">Tap to Call</span>
                </span>
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-4 rounded-sm border-2 border-cream/80 text-cream hover:bg-cream hover:text-forest-ink font-semibold uppercase tracking-wider text-sm transition-colors"
            >
              Request Free Estimate
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
