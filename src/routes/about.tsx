import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import heroImg from "@/assets/hero-about.jpg";
import crewImg from "@/assets/crew.jpg";
import { PageHero } from "@/components/site/PageHero";
import { TrustBar } from "@/components/site/TrustBar";
import { CtaBand } from "@/components/site/CtaBand";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About 3 Angels Lawn & Tree Care | Avon Park, FL Family-Owned" },
      { name: "description", content: "Family-owned, faith-driven tree service and land clearing company based in Avon Park, FL. Serving Central Florida with honest pricing and reliable work." },
      { property: "og:title", content: "About 3 Angels Lawn & Tree Care" },
      { property: "og:description", content: "Family-owned, faith-driven tree and land clearing company in Avon Park, FL." },
      { property: "og:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        image={heroImg}
        title={<>Built on Faith. <span className="text-gold">Focused on Service.</span></>}
        subtitle="A family-owned Central Florida tree and land clearing company that treats every property like our own."
      />
      <TrustBar />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <div className="text-gold uppercase text-xs tracking-widest">Our story</div>
            <h2 className="font-display text-4xl text-forest-deep">A Local Florida Crew You Can Count On</h2>
            <p>
              3 Angels Lawn & Tree Care was founded right here in Avon Park, FL on a simple idea: do honest work, treat people fairly, and clean up after yourself. We're a family-owned business, faith-driven and customer-first, and we've built our reputation one job at a time across Highlands County and the rest of Central Florida.
            </p>
            <p>
              Tree work and land clearing aren't easy. Florida storms knock down giants, sandy soil grows palmettos overnight, and bad weather makes everything harder. Our crew shows up with the right equipment — bucket trucks, climbing gear, tractors, skid steers, dump trailers, and forestry mulchers — and the right attitude to get the job done safely and cleanly.
            </p>
            <p>
              When we quote a job, you get the price in writing. When we say we'll be there, we're there. When we leave, your property looks better than when we showed up. That's the whole job.
            </p>

            <div className="pt-4 grid sm:grid-cols-2 gap-3">
              {[
                "Hard work and honest pricing",
                "Reliability you can build a schedule around",
                "Professional, well-maintained equipment",
                "Safety-first crew and methods",
                "Family-owned, locally based",
                "Customer satisfaction guaranteed",
              ].map((v) => (
                <div key={v} className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="size-4 text-gold mt-0.5 shrink-0" /> {v}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <img src={crewImg} alt="3 Angels Lawn & Tree Care crew" className="rounded-sm shadow-elegant w-full aspect-[4/3] object-cover" loading="lazy" />
            <div className="bg-forest-deep text-cream p-6 rounded-sm">
              <div className="text-gold uppercase text-xs tracking-widest mb-2">Our promise</div>
              <p className="font-display text-2xl mb-2">"We treat every property like it's our own."</p>
              <p className="text-cream/70 text-sm">— The 3 Angels family</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand heading={`Ready to work with a local crew you can trust?`} subtext={`Call ${SITE.phone} or request a free estimate online.`} />
    </>
  );
}
