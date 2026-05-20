import heroImg from "@/assets/hero-land-clearing.jpg";
import { PageHero } from "@/components/site/PageHero";
import { SITE_GALLERY_IMAGES } from "@/lib/site-images";

export function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        image={heroImg}
        title={<>Our Work Speaks <span className="text-gold">for Itself</span></>}
        subtitle="Real Central Florida properties — overgrown lots transformed, storm damage cleared, and trees brought down safely."
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3">
            {SITE_GALLERY_IMAGES.map((it, i) => (
              <figure key={it.src} className={`relative overflow-hidden rounded-sm group ${it.span ?? ""}`}>
                <img
                  src={it.src}
                  alt={it.alt}
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading={i < 8 ? "eager" : "lazy"}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
